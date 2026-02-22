#!/usr/bin/env python3
"""
One Trust IT Studio - Browser Testing with Lightpanda

This script:
1. Starts Lightpanda CDP server
2. Connects with Playwright Python
3. Tests UI interactions and navigation
4. Validates console for errors

Usage:
    source venv/bin/activate
    python test_dashboard_lightpanda.py

Or run from the project root:
    ./admin/venv/bin/python ./admin/tests/test_dashboard_lightpanda.py
"""

import asyncio
import subprocess
import sys
import time
from playwright.async_api import async_playwright

# Configuration
ADMIN_URL = "http://127.0.0.1:5173"
API_URL = "http://127.0.0.1:3001/api"
LIGHTPANDA_BIN = "./lightpanda"
CDP_PORT = 9222

passed = 0
failed = 0
console_errors = []


def log(message, level="info"):
    """Log a message with a colored prefix."""
    symbols = {
        "info": "ℹ",
        "success": "✓",
        "error": "✗",
        "warn": "⚠",
        "action": "→",
    }
    symbol = symbols.get(level, "•")
    print(f"{symbol} {message}")


def add_result(name, result, details=""):
    """Record a test result."""
    global passed, failed
    if result:
        passed += 1
        log(name, "success")
    else:
        failed += 1
        log(name, "error")
        if details:
            print(f"    → {details}")


async def start_lightpanda():
    """Start Lightpanda CDP server."""
    log(f"Starting Lightpanda on port {CDP_PORT}...", "info")
    try:
        process = subprocess.Popen(
            [LIGHTPANDA_BIN, "serve", "--host", "127.0.0.1", "--port", str(CDP_PORT)],
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
        )
        # Wait for server to be ready
        time.sleep(3)
        log("Lightpanda CDP server started", "success")
        return process
    except Exception as e:
        log(f"Failed to start Lightpanda: {e}", "error")
        return None


async def test_navigation(page):
    """Test navigation between pages."""
    global console_errors

    # Test 1: Load admin page
    log("Loading admin page...", "action")
    await page.goto(ADMIN_URL, wait_until="networkidle", timeout=30000)

    title = await page.title()
    add_result("Page Title", "One Trust IT" in title, f"Title: {title}")

    # Check for React root
    root = await page.query_selector("#root")
    add_result("React Root Element", root is not None, "Found" if root else "Missing")

    # Wait for app layout
    await page.wait_for_selector(".app-layout", timeout=10000)
    add_result("App Layout", True, "Dashboard loaded")

    # Test 2: Navigate to Sites
    log("Navigating to Sites...", "action")
    await page.click('.nav-item[data-page="sites"]')
    await page.wait_for_selector(".site-card", timeout=5000)

    site_cards = await page.query_selector_all(".site-card")
    add_result("Sites Page", len(site_cards) > 0, f"Found {len(site_cards)} sites")

    # Test 3: Check Preview button
    log("Checking Preview button...", "action")
    preview_btn = await page.query_selector('.action-btn[title="Preview"]')
    add_result(
        "Preview Button", preview_btn is not None, "Found" if preview_btn else "Missing"
    )

    # Test 4: Navigate to Templates
    log("Navigating to Templates...", "action")
    await page.click('.nav-item[data-page="templates"]')
    await page.wait_for_selector(".template-card", timeout=5000)

    template_cards = await page.query_selector_all(".template-card")
    add_result(
        "Templates Page",
        len(template_cards) > 0,
        f"Found {len(template_cards)} templates",
    )

    # Test 5: Navigate to Clients
    log("Navigating to Clients...", "action")
    await page.click('.nav-item[data-page="clients"]')
    await page.wait_for_selector("table", timeout=5000)

    client_rows = await page.query_selector_all("table tbody tr")
    add_result("Clients Page", True, f"Found {len(client_rows)} clients")

    # Test 6: Navigate to Leads
    log("Navigating to Leads...", "action")
    await page.click('.nav-item[data-page="leads"]')
    await page.wait_for_selector("table", timeout=5000)

    lead_rows = await page.query_selector_all("table tbody tr")
    add_result("Leads Page", True, f"Found {len(lead_rows)} leads")


async def run_tests():
    """Run all browser tests."""
    global console_errors

    log("Connecting to Lightpanda via Playwright...", "info")

    async with async_playwright() as p:
        # Connect to Lightpanda CDP server
        browser = await p.chromium.connect_over_cdp(
            endpoint_url=f"ws://127.0.0.1:{CDP_PORT}", timeout=30000
        )

        context = await browser.new_context()
        page = await context.new_page()

        # Capture console messages
        def handle_console(msg):
            if msg.type == "error":
                console_errors.append(msg.text)
                log(f"Console Error: {msg.text[:80]}", "error")

        page.on("console", handle_console)
        page.on("pageerror", lambda err: console_errors.append(str(err)))

        try:
            await test_navigation(page)
        except Exception as e:
            log(f"Test error: {e}", "error")
            add_result("Browser Tests", False, str(e))
        finally:
            await browser.close()

    # Summary of console errors
    log(
        f"\nConsole Errors: {len(console_errors)}",
        "warn" if console_errors else "success",
    )
    if console_errors:
        for i, err in enumerate(console_errors[:5], 1):
            print(f"  {i}. {err[:100]}")


def print_summary():
    """Print test summary."""
    log("\n=== Test Results ===")
    log(f"Passed: {passed}")
    log(f"Failed: {failed}")
    log(f"Console Errors: {len(console_errors)}")
    log("=" * 30)

    if failed > 0 or console_errors:
        log("\nIssues found:")
        if failed > 0:
            log(f"  - {failed} test(s) failed", "error")
        if console_errors:
            log(f"  - {len(console_errors)} console error(s)", "warn")


async def main():
    """Main entry point."""
    print("\n" + "=" * 60)
    print("One Trust IT Studio - Lightpanda Browser Tests")
    print("=" * 60)
    print(f"Admin: {ADMIN_URL}")
    print(f"API: {API_URL}")
    print(f"Lightpanda: {LIGHTPANDA_BIN}")
    print("")

    # Start Lightpanda
    lightpanda_process = await start_lightpanda()

    try:
        # Run tests
        await run_tests()
    finally:
        # Stop Lightpanda
        if lightpanda_process:
            log("Stopping Lightpanda...", "info")
            lightpanda_process.terminate()
            lightpanda_process.wait()

    # Print summary
    print_summary()

    # Exit with appropriate code
    sys.exit(1 if failed > 0 else 0)


if __name__ == "__main__":
    asyncio.run(main())
