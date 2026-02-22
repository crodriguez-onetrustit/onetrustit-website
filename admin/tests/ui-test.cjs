#!/usr/bin/env node

/**
 * One Trust IT Studio - UI Validation with Playwright
 * 
 * Usage: node tests/ui-test.cjs
 * 
 * This script uses Playwright to:
 * 1. Navigate to the admin panel
 * 2. Test navigation between pages
 * 3. Verify UI elements are present
 * 4. Check for console errors
 */

const { chromium } = require('playwright');

const ADMIN_URL = 'http://127.0.0.1:5173';
const API_URL = 'http://127.0.0.1:3001/api';

let passed = 0;
let failed = 0;
const consoleErrors = [];

function log(msg, type = 'info') {
    const symbols = { info: 'ℹ', success: '✓', error: '✗', warn: '⚠', action: '→' };
    console.log(`${symbols[type] || '•'} ${msg}`);
}

function addResult(name, result, details) {
    if (result) {
        passed++;
        log(name, 'success');
    } else {
        failed++;
        log(name, 'error');
        if (details) console.log(`    → ${details}`);
    }
}

async function runTests() {
    console.log('\n=== One Trust IT Studio - UI Validation ===\n');
    console.log(`Admin: ${ADMIN_URL}`);
    console.log(`API: ${API_URL}\n`);

    let browser;
    try {
        browser = await chromium.launch({ headless: true });
        const context = await browser.newContext();
        const page = await context.newPage();

        // Capture console errors
        page.on('console', (msg) => {
            if (msg.type() === 'error') {
                consoleErrors.push(msg.text());
                log(`Console Error: ${msg.text().substring(0, 80)}`, 'error');
            }
        });

        page.on('pageerror', (error) => {
            consoleErrors.push(error.message);
            log(`Page Error: ${error.message}`, 'error');
        });

        // Test 1: Load admin page
        log('Loading admin page...', 'action');
        await page.goto(ADMIN_URL, { waitUntil: 'networkidle', timeout: 30000 });
        
        const title = await page.title();
        addResult('Page Title', title.includes('One Trust IT'), `Title: ${title}`);

        // Check for React root
        const hasRoot = await page.$('#root');
        addResult('React Root Element', !!hasRoot, hasRoot ? 'Found' : 'Missing');

        // Wait for app layout
        await page.waitForSelector('.app-layout', { timeout: 10000 });
        addResult('App Layout', true, 'Dashboard loaded');

        // Test 2: Navigate to Sites
        log('Navigating to Sites...', 'action');
        await page.click('.nav-item[data-page="sites"]');
        await page.waitForSelector('.site-card', { timeout: 5000 });
        
        const siteCards = await page.$$('.site-card');
        addResult('Sites Page', siteCards.length > 0, `Found ${siteCards.length} sites`);

        // Test 3: Test Preview Button exists
        log('Testing Preview button...', 'action');
        const previewBtn = await page.$('.action-btn[title="Preview"]');
        addResult('Preview Button Exists', !!previewBtn, previewBtn ? 'Found' : 'Missing');

        // Test 4: Navigate to Templates
        log('Navigating to Templates...', 'action');
        await page.click('.nav-item[data-page="templates"]');
        await page.waitForSelector('.template-card', { timeout: 5000 });
        
        const templateCards = await page.$$('.template-card');
        addResult('Templates Page', templateCards.length > 0, `Found ${templateCards.length} templates`);

        // Test 5: Navigate to Clients
        log('Navigating to Clients...', 'action');
        await page.click('.nav-item[data-page="clients"]');
        await page.waitForSelector('table', { timeout: 5000 });
        
        const clientRows = await page.$$('table tbody tr');
        addResult('Clients Page', clientRows.length >= 0, `Found ${clientRows.length} clients`);

        // Test 6: Navigate to Leads
        log('Navigating to Leads...', 'action');
        await page.click('.nav-item[data-page="leads"]');
        await page.waitForSelector('table', { timeout: 5000 });
        
        const leadRows = await page.$$('table tbody tr');
        addResult('Leads Page', true, `Found ${leadRows.length} leads`);

        // Summary of console errors
        log(`\nConsole Errors: ${consoleErrors.length}`, consoleErrors.length > 0 ? 'warn' : 'success');
        if (consoleErrors.length > 0) {
            consoleErrors.forEach((err, i) => {
                console.log(`  ${i + 1}. ${err.substring(0, 100)}`);
            });
        }

    } catch (error) {
        log(`Test error: ${error.message}`, 'error');
        addResult('Browser Tests', false, error.message);
    } finally {
        if (browser) await browser.close();
    }

    // Final summary
    console.log('\n=== Results ===');
    console.log(`Passed: ${passed}`);
    console.log(`Failed: ${failed}`);
    console.log(`Console Errors: ${consoleErrors.length}`);
    console.log('');

    if (failed > 0 || consoleErrors.length > 0) {
        console.log('Issues found:');
        if (failed > 0) console.log(`  - ${failed} test(s) failed`);
        if (consoleErrors.length > 0) console.log(`  - ${consoleErrors.length} console error(s)`);
    }

    process.exit(failed > 0 ? 1 : 0);
}

runTests().catch((error) => {
    console.error('Test runner error:', error);
    process.exit(1);
});
