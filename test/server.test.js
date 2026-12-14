const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');

let server;

test('BMI Calculator server responds successfully', async () => {
    server = spawn(process.execPath, ['server.js'], {
        env: { ...process.env, PORT: '3101' },
        stdio: 'ignore'
    });

    let response;

    for (let i = 0; i < 30; i++) {
        try {
            response = await fetch('http://localhost:3101');
            break;
        } catch {
            await new Promise(resolve => setTimeout(resolve, 200));
        }
    }

    assert.ok(response, 'Server did not start');
    assert.equal(response.status, 200);

    const html = await response.text();
    assert.match(html, /BMI/i);
});

after(() => {
    if (server) server.kill();
});
