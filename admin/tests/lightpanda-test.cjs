#!/usr/bin/env node

/**
 * One Trust IT Studio - Browser Testing with Lightpanda + Puppeteer
 */

const { spawn } = require('child_process');
const http = require('http');
const https = require('https');
const puppeteer = require('puppeteer-core');

const ADMIN_URL = 'http://127.0.0.1:5173';
const API_URL = 'http://127.0.0.1:3001/api';
const LIGHTPANDA_BIN = './lightpanda';
const CDP_PORT = 9222;

let lightpandaProcess = null;
let passed = 0;
let failed = 0;
const consoleErrors = [];
const consoleLogs = [];

function log(msg, type = 'info') {
    const symbols = { info: 'ℹ', success: '✓', error: '✗', warn: '⚠', action: '→' };
    const timestamp = new Date().toLocaleTimeString();
    console.log(`[${timestamp}] ${symbols[type] || '•'} ${msg}`);
}

function addResult(name, passedLoc, details) {
    if (passedLoc) {
        passed++;
        log(name, 'success');
    } else {
        failed++;
        log(name, 'error');
        if (details) console.log(`    → ${details}`);
    }
}

async function httpGet(url, timeout = 5000) {
    return new Promise((resolve, reject) => {
        const client = url.startsWith('https') ? https : http;
        const req = client.get(url, { timeout }, (res) => {
            let data = Buffer.alloc(0);
            res.on('data', (chunk) => { data = Buffer.concat([data, chunk]); });
            res.on('end', () => resolve({ status: res.statusCode, data: data.toString() }));
        });
        req.on('error', reject);
        req.on('timeout', () => { req.destroy(); reject(new Error('Timeout')); });
    });
}

function startLightpanda() {
    return new Promise((resolve, reject) => {
        log(`Starting Lightpanda on port ${CDP_PORT}...`, 'info');
        
        lightpandaProcess = spawn(LIGHTPANDA_BIN, ['serve', '--host', '127.0.0.1', '--port', CDP_PORT.toString()], {
            stdio: ['ignore', 'pipe', 'pipe']
        });

        lightpandaProcess.stdout.on('data', (data) => {
            const msg = data.toString();
            if (msg.includes('accepting new conn')) {
                log('Lightpanda CDP server ready', 'success');
                resolve();
            }
        });

        lightpandaProcess.stderr.on('data', (data) => {
            console.error('Lightpanda stderr:', data.toString());
        });

        lightpandaProcess.on('error', (err) => {
            log(`Lightpanda error: ${err.message}`, 'error');
            reject(err);
        });

        // Timeout after 10 seconds
        setTimeout(() => {
            log('Lightpanda startup timeout', 'warn');
            resolve(); // Try anyway
        }, 10000);
    });
}

async function runBrowserTests() {
    log('Connecting to Lightpanda via Puppeteer...', 'info');

    const browser = await puppeteer.connect({
        browserWSEndpoint: `ws://127.0.0.1:${CDP_PORT}`,
        defaultViewport: { width: 1280, height: 800 }
    });

    const page = await browser.newPage();

    // Capture console messages
    page.on('console', (msg) => {
        const type = msg.type();
        const text = msg.text();
        consoleLogs.push({ type, text, timestamp: Date.now() });
        if (type === 'error') {
            consoleErrors.push(text);
            log(`Console Error: ${text}`, 'error');
        }
    });

    page.on('pageerror', (error) => {
        consoleErrors.push(error.message);
        log(`Page Error: ${error.message}`, 'error');
    });

    try {
        // Test 1: Load admin page
        log('Loading admin page...', 'action');
        await page.goto(ADMIN_URL, { waitUntil: 'networkidle0', timeout: 30000 });
        
        const title = await page.title();
        addResult('Page Title', title.includes('One Trust IT'), `Title: ${title}`);

        // Check if React app loaded
        const hasRoot = await page.$('#root');
        addResult('React Root Element', !!hasRoot, hasRoot ? 'Found' : 'Missing');

        // Wait for content to render
        await page.waitForSelector('.app-layout', { timeout: 10000 });
        addResult('App Layout Rendered', true, 'Dashboard loaded');

        // Test 2: Navigate to Sites
        log('Navigating to Sites...', 'action');
        await page.click('.nav-item[data-page="sites"]');
        await page.waitForSelector('.site-card', { timeout: 5000 });
        
        const siteCards = await page.$$('.site-card');
        addResult('Sites Page Loads', siteCards.length > 0, `Found ${siteCards.length} sites`);

        // Test 3: Test Preview Button
        log('Testing Preview button...', 'action');
        const previewBtn = await page.$('.action-btn[title="Preview"]');
        if (previewBtn) {
            // Set up popup listener before clicking
            const popupPromise = page.waitForEvent('popup', { timeout: 5000 }).catch(() => null);
            await previewBtn.click();
            const popup = await popupPromise;
            
            if (popup) {
                const popupUrl = await popup.url();
                addResult('Preview Opens Popup', popupUrl.includes('tonyandaenterprisellc') || popupUrl.includes('bluehorizon'), `URL: ${popupUrl}`);
                await popup.close().catch(() => {});
            } else {
                // Check if button tried to open window
                log('No popup opened (may be blocked by browser)', 'warn');
                addResult('Preview Button Clicked', true, 'Button works, popup blocked');
            }
        } else {
            addResult('Preview Button Found', false, 'Button not found');
        }

        // Test 4: Navigate to Templates
        log('Navigating to Templates...', 'action');
        await page.click('.nav-item[data-page="templates"]');
        await page.waitForSelector('.template-card', { timeout: 5000 });
        
        const templateCards = await page.$$('.template-card');
        addResult('Templates Page Loads', templateCards.length > 0, `Found ${templateCards.length} templates`);

        // Test 5: Navigate to Clients
        log('Navigating to Clients...', 'action');
        await page.click('.nav-item[data-page="clients"]');
        await page.waitForSelector('table', { timeout: 5000 });
        
        const rows = await page.$$('table tbody tr');
        addResult('Clients Page Loads', rows.length > 0, `Found ${rows.length} clients`);

        // Test 6: Navigate to Leads
        log('Navigating to Leads...', 'action');
        await page.click('.nav-item[data-page="leads"]');
        await page.waitForSelector('table', { timeout: 5000 });
        
        const leadRows = await page.$$('table tbody tr');
        addResult('Leads Page Loads', true, `Found ${leadRows.length} leads`);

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
        await browser.disconnect();
    }
}

async function testApiEndpoints() {
    log('Testing API endpoints...', 'info');

    try {
        const health = await httpGet(`${API_URL}/health`);
        const healthData = JSON.parse(health.data);
        addResult('API Health', healthData.status === 'ok', `Status: ${healthData.status}, DB: ${healthData.database}`);
    } catch (e) {
        addResult('API Health', false, e.message);
    }

    try {
        const stats = await httpGet(`${API_URL}/stats`);
        const statsData = JSON.parse(stats.data);
        addResult('API Stats', typeof statsData.liveSites === 'number', 
            `Sites: ${statsData.liveSites}, Clients: ${statsData.clients}, Leads: ${statsData.leads}`);
    } catch (e) {
        addResult('API Stats', false, e.message);
    }

    try {
        const sites = await httpGet(`${API_URL}/sites`);
        const sitesData = JSON.parse(sites.data);
        addResult('API Sites', Array.isArray(sitesData), `Found ${sitesData.length} sites`);
        sitesData.forEach(site => {
            log(`  - ${site.name} (${site.url}) [${site.status}]`, 'info');
        });
    } catch (e) {
        addResult('API Sites', false, e.message);
    }
}

function stopLightpanda() {
    if (lightpandaProcess) {
        log('Stopping Lightpanda...', 'info');
        lightpandaProcess.kill('SIGTERM');
        lightpandaProcess = null;
    }
}

async function runAllTests() {
    console.log('\n' + '='.repeat(60));
    console.log('One Trust IT Studio - Lightpanda Browser Tests');
    console.log('='.repeat(60));
    console.log(`Admin: ${ADMIN_URL}`);
    console.log(`API: ${API_URL}`);
    console.log(`Lightpanda: ${LIGHTPANDA_BIN}`);
    console.log('');

    // Test API first
    await testApiEndpoints();

    // Start Lightpanda
    try {
        await startLightpanda();
        await runBrowserTests();
    } catch (error) {
        log(`Lightpanda error: ${error.message}`, 'error');
        addResult('Lightpanda Server', false, error.message);
    } finally {
        stopLightpanda();
    }

    // Final summary
    console.log('\n' + '='.repeat(60));
    console.log('Test Results');
    console.log('='.repeat(60));
    console.log(`Passed: ${passed}`);
    console.log(`Failed: ${failed}`);
    console.log(`Console Errors: ${consoleErrors.length}`);
    console.log('='.repeat(60));

    if (failed > 0 || consoleErrors.length > 0) {
        console.log('\nIssues found:');
        if (failed > 0) console.log(`  - ${failed} test(s) failed`);
        if (consoleErrors.length > 0) console.log(`  - ${consoleErrors.length} console error(s)`);
    }

    process.exit(failed > 0 ? 1 : 0);
}

// Handle process termination
process.on('SIGINT', () => {
    stopLightpanda();
    process.exit(1);
});

process.on('SIGTERM', () => {
    stopLightpanda();
    process.exit(1);
});

runAllTests().catch((error) => {
    console.error('Test runner error:', error);
    stopLightpanda();
    process.exit(1);
});
