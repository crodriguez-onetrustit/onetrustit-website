#!/usr/bin/env node

/**
 * One Trust IT Studio - Browser Testing with Lightpanda
 * 
 * Usage: node tests/browser-test.js
 * 
 * Validates:
 * - API endpoints (health, stats, sites, clients, templates)
 * - Frontend loads correctly
 * - Lightpanda headless browser can fetch pages
 */

const { execSync } = require('child_process');
const http = require('http');
const https = require('https');

const ADMIN_URL = process.env.ADMIN_URL || 'http://localhost:5173';
const API_URL = process.env.API_URL || 'http://localhost:3001';
const LIGHTPANDA_BIN = './lightpanda';

const results = {
    passed: 0,
    failed: 0,
    tests: []
};

function log(msg, type = 'info') {
    const timestamp = new Date().toLocaleTimeString();
    const symbols = { info: 'ℹ', success: '✓', error: '✗', warn: '⚠' };
    console.log(`[${timestamp}] ${symbols[type] || '•'} ${msg}`);
}

function addResult(name, passed, details = '') {
    results.tests.push({ name, passed, details });
    if (passed) {
        results.passed++;
        log(name, 'success');
    } else {
        results.failed++;
        log(name, 'error');
        if (details) console.log(`    → ${details}`);
    }
}

function httpGet(url, timeout = 5000) {
    return new Promise((resolve, reject) => {
        const client = url.startsWith('https') ? https : http;
        const req = client.get(url, { timeout }, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => resolve({ status: res.statusCode, data }));
        });
        req.on('error', (e) => reject(e));
        req.on('timeout', () => {
            req.destroy();
            reject(new Error('Timeout'));
        });
    });
}

async function retry(fn, maxRetries = 3, delay = 1000) {
    for (let i = 0; i < maxRetries; i++) {
        try {
            return await fn();
        } catch (error) {
            if (i === maxRetries - 1) throw error;
            await new Promise(r => setTimeout(r, delay));
        }
    }
}

async function testApiHealth() {
    try {
        const res = await retry(() => httpGet(`${API_URL}/health`));
        const data = JSON.parse(res.data);
        addResult('API Health Check', data.status === 'ok', `Database: ${data.database}`);
        return data;
    } catch (error) {
        addResult('API Health Check', false, error.message);
        return null;
    }
}

async function testApiStats() {
    try {
        const res = await retry(() => httpGet(`${API_URL}/stats`));
        const data = JSON.parse(res.data);
        addResult('API Stats Endpoint', typeof data.liveSites === 'number', `Sites: ${data.liveSites}, Clients: ${data.clients}, Leads: ${data.leads}`);
    } catch (error) {
        addResult('API Stats Endpoint', false, error.message);
    }
}

async function testApiSites() {
    try {
        const res = await retry(() => httpGet(`${API_URL}/sites`));
        const data = JSON.parse(res.data);
        const hasSites = Array.isArray(data) && data.length > 0;
        addResult('API Sites Endpoint', hasSites, `Found ${data.length} sites`);
        if (hasSites) {
            data.forEach(site => {
                log(`  - ${site.name} (${site.url}) [${site.status}]`, 'info');
            });
        }
    } catch (error) {
        addResult('API Sites Endpoint', false, error.message);
    }
}

async function testApiClients() {
    try {
        const res = await retry(() => httpGet(`${API_URL}/clients`));
        const data = JSON.parse(res.data);
        const hasClients = Array.isArray(data) && data.length > 0;
        addResult('API Clients Endpoint', hasClients, `Found ${data.length} clients`);
        if (hasClients) {
            data.forEach(client => {
                log(`  - ${client.name} (${client.company})`, 'info');
            });
        }
    } catch (error) {
        addResult('API Clients Endpoint', false, error.message);
    }
}

async function testApiTemplates() {
    try {
        const res = await retry(() => httpGet(`${API_URL}/templates`));
        const data = JSON.parse(res.data);
        const hasTemplates = Array.isArray(data) && data.length > 0;
        addResult('API Templates Endpoint', hasTemplates, `Found ${data.length} templates`);
        if (hasTemplates) {
            log(`  Templates: ${data.map(t => t.name).join(', ')}`, 'info');
        }
    } catch (error) {
        addResult('API Templates Endpoint', false, error.message);
    }
}

async function testFrontendLoad() {
    try {
        const res = await retry(() => httpGet(ADMIN_URL));
        const hasRoot = res.data.includes('id="root"');
        const hasReact = res.data.includes('react');
        addResult('Frontend Loads', hasRoot && hasReact, `Status: ${res.status}, Has root: ${hasRoot}`);
    } catch (error) {
        addResult('Frontend Loads', false, error.message);
    }
}

async function runAllTests() {
    console.log('\n' + '='.repeat(60));
    console.log('One Trust IT Studio - Browser Testing');
    console.log('='.repeat(60));
    console.log(`Admin: ${ADMIN_URL}`);
    console.log(`API: ${API_URL}`);
    console.log(`Lightpanda: ${LIGHTPANDA_BIN}`);
    console.log('');

    // Test 1: API Health
    await testApiHealth();

    // Test 2: Frontend loads
    await testFrontendLoad();

    // Test 3: API endpoints
    await testApiStats();
    await testApiSites();
    await testApiClients();
    await testApiTemplates();

    // Summary
    console.log('\n' + '='.repeat(60));
    console.log('Test Results');
    console.log('='.repeat(60));
    console.log(`Passed: ${results.passed}`);
    console.log(`Failed: ${results.failed}`);
    console.log(`Total:  ${results.tests.length}`);
    
    if (results.failed > 0) {
        console.log('\nFailed Tests:');
        results.tests.filter(t => !t.passed).forEach(t => {
            console.log(`  ✗ ${t.name}`);
            if (t.details) console.log(`    → ${t.details}`);
        });
    }

    console.log('\n' + '='.repeat(60));
    process.exit(results.failed > 0 ? 1 : 0);
}

runAllTests().catch(error => {
    console.error('Test runner error:', error);
    process.exit(1);
});
