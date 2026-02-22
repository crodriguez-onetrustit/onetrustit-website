#!/usr/bin/env node

/**
 * One Trust IT Studio - Quick Validation Tests
 */

const http = require('http');

const ADMIN_URL = 'http://127.0.0.1:5173';
const API_URL = 'http://127.0.0.1:3001/api';

let passed = 0;
let failed = 0;

function log(msg, type = 'info') {
    const symbols = { info: 'ℹ', success: '✓', error: '✗', warn: '⚠' };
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

function httpGet(url) {
    return new Promise((resolve, reject) => {
        // Force IPv4 by parsing hostname
        const urlObj = new URL(url);
        const options = {
            hostname: urlObj.hostname,
            port: urlObj.port ? parseInt(urlObj.port, 10) : undefined,
            path: urlObj.pathname,
            method: 'GET',
            timeout: 5000,
            family: 4 // Force IPv4
        };
        
        const req = http.request(options, (res) => {
            let data = Buffer.alloc(0);
            res.on('data', (chunk) => { data = Buffer.concat([data, chunk]); });
            res.on('end', () => resolve({ status: res.statusCode, data: data.toString() }));
        });
        req.on('error', reject);
        req.on('timeout', () => { req.destroy(); reject(new Error('Timeout')); });
        req.end();
    });
}

async function runTests() {
    console.log('\n=== One Trust IT Studio - Validation Tests ===\n');
    console.log(`API: ${API_URL}`);
    console.log(`Admin: ${ADMIN_URL}\n`);
    
    // Test API Health
    try {
        const res = await httpGet(`${API_URL}/health`);
        try {
            const data = JSON.parse(res.data);
            addResult('API Health', data.status === 'ok', `DB: ${data.database}`);
        } catch (e) {
            addResult('API Health', false, `Got: ${res.data.substring(0, 80)}...`);
        }
    } catch (e) {
        addResult('API Health', false, e.message);
    }

    // Test API Stats
    try {
        const res = await httpGet(`${API_URL}/stats`);
        try {
            const data = JSON.parse(res.data);
            addResult('API Stats', typeof data.liveSites === 'number', 
                `Sites: ${data.liveSites}, Clients: ${data.clients}, Leads: ${data.leads}`);
        } catch (e) {
            addResult('API Stats', false, `Got: ${res.data.substring(0, 80)}...`);
        }
    } catch (e) {
        addResult('API Stats', false, e.message);
    }

    // Test API Sites
    try {
        const res = await httpGet(`${API_URL}/sites`);
        try {
            const data = JSON.parse(res.data);
            addResult('API Sites', Array.isArray(data) && data.length > 0, `Found ${data.length} sites`);
            data.forEach(site => {
                console.log(`  - ${site.name} (${site.url}) [${site.status}]`);
            });
        } catch (e) {
            addResult('API Sites', false, `Got: ${res.data.substring(0, 80)}...`);
        }
    } catch (e) {
        addResult('API Sites', false, e.message);
    }

    // Test API Clients
    try {
        const res = await httpGet(`${API_URL}/clients`);
        try {
            const data = JSON.parse(res.data);
            addResult('API Clients', Array.isArray(data) && data.length > 0, `Found ${data.length} clients`);
            data.forEach(client => {
                console.log(`  - ${client.name} (${client.company})`);
            });
        } catch (e) {
            addResult('API Clients', false, `Got: ${res.data.substring(0, 80)}...`);
        }
    } catch (e) {
        addResult('API Clients', false, e.message);
    }

    // Test Frontend
    try {
        const res = await httpGet(ADMIN_URL);
        const hasRoot = res.data.includes('id="root"');
        const hasReact = res.data.includes('react');
        addResult('Frontend Loads', hasRoot && hasReact, `Status: ${res.status}`);
    } catch (e) {
        addResult('Frontend Loads', false, e.message);
    }

    console.log(`\n=== Results ===`);
    console.log(`Passed: ${passed}`);
    console.log(`Failed: ${failed}`);
    console.log(`Total:  ${passed + failed}`);
    console.log('');

    process.exit(failed > 0 ? 1 : 0);
}

runTests().catch(e => {
    console.error('Error:', e.message);
    process.exit(1);
});
