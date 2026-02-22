#!/usr/bin/env node

const http = require('http');

const API_URL = 'http://localhost:3001';

async function httpGet(url) {
    return new Promise((resolve, reject) => {
        const req = http.get(url, { timeout: 5000 }, (res) => {
            let data = Buffer.alloc(0);
            res.on('data', (chunk) => {
                data = Buffer.concat([data, chunk]);
            });
            res.on('end', () => {
                resolve({ status: res.statusCode, data: data.toString() });
            });
        });
        req.on('error', reject);
        req.on('timeout', () => {
            req.destroy();
            reject(new Error('Timeout'));
        });
    });
}

async function test() {
    console.log('Testing API Health...');
    const res = await httpGet(`${API_URL}/health`);
    console.log('Status:', res.status);
    console.log('Data:', res.data);
    try {
        const parsed = JSON.parse(res.data);
        console.log('Parsed:', parsed);
        console.log('Test PASSED');
    } catch (e) {
        console.log('Test FAILED:', e.message);
    }
}

test().catch(e => console.error('Error:', e.message));
