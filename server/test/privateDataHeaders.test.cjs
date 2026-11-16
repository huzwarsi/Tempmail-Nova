const { test } = require('node:test');
const assert = require('node:assert/strict');
const middleware = require('../src/middleware/privateDataHeaders');

test('all API responses receive noindex/no-store without changing their body or status', () => {
  for (const route of ['/inbox/random', '/email/inbox/example', '/email/message/example', '/email/attachment/example', '/auth/me']) {
    const headers = {};
    let passed = false;
    const res = { set(name, value) { headers[name] = value; } };
    middleware({ path: route }, res, () => { passed = true; });
    assert.equal(headers['X-Robots-Tag'], 'noindex, nofollow, noarchive');
    assert.equal(headers['Cache-Control'], 'private, no-store');
    assert.equal(passed, true);
  }
});
