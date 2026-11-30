import test from 'node:test';
import assert from 'node:assert/strict';
import { moods, products, expressionSuggestion } from '../src/moods.js';
import { handleRequest } from '../server.mjs';

test('exactly three complete UI states with valid product selections', () => {
  assert.deepEqual(Object.keys(moods).sort(), ['happy', 'neutral', 'sad']);
  for (const m of Object.values(moods)) {
    assert.ok(m.title && m.description && m.cta && m.layout);
    assert.ok(products.some(p => p.id === m.featured));
    assert.ok(m.order.every(id => products.some(p => p.id === id)));
  }
  assert.equal(moods.sad.order.length, 1);
  assert.equal(moods.happy.featured, 'sol');
});
test('uncertain and unsupported expressions never force a theme', () => {
  assert.equal(expressionSuggestion(null), null);
  assert.equal(expressionSuggestion({ happy: 0.4, neutral: 0.3, sad: 0.3 }), null);
  assert.equal(expressionSuggestion({ angry: 0.9, happy: 0.1 }), null);
  assert.equal(expressionSuggestion({ happy: 0.7, disgusted: 0.9 }), null);
  assert.equal(expressionSuggestion({ neutral: NaN }), null);
  assert.deepEqual(expressionSuggestion({ happy: 0.8, sad: 0.1, neutral: 0.1 }), { mood: 'happy', score: 0.8 });
});
test('static server serves the app and blocks non-public files', async () => {
  async function request(url) {
    const response = { status: 0, body: '', headers: {}, writeHead(status, headers = {}) { this.status = status; this.headers = headers; return this; }, end(body = '') { this.body = body.toString(); return this; } };
    await handleRequest({ url }, response);
    return response;
  }
    for (const path of ['/', '/styles.css', '/src/app.js', '/src/camera.js', '/src/moods.js', '/src/watch.js', '/favicon.svg']) {
      const response = await request(path);
      assert.equal(response.status, 200, path);
      assert.ok(response.body.length > 20);
      assert.equal(response.headers['X-Content-Type-Options'], 'nosniff');
    }
    assert.equal((await request('/.git/config')).status, 403);
    assert.equal((await request('/server.mjs')).status, 403);
    assert.equal((await request('/does-not-exist.js')).status, 404);
});
