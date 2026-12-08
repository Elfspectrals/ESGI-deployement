const test = require('node:test');
const assert = require('node:assert');
const path = require('node:path');

// APP_DIR=dist pour tester le build, src par défaut
const appDir = process.env.APP_DIR || 'src';
const { add } = require(path.join(__dirname, '..', appDir, 'index'));

test('add returns the sum of two numbers', () => {
  assert.strictEqual(add(2, 3), 5);
});
