import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installWay } from '../js/install.js';

const IOS = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko)';
const way = (ua, more = {}) => installWay({ ua, touch: true, standalone: false, ...more });

test('the install steps fit the browser the link was opened in', () => {
  assert.equal(way(`${IOS} Version/26.0 Mobile/15E148 Safari/604.1`), 'ios');
  assert.equal(way(`${IOS} CriOS/140.0 Mobile/15E148 Safari/604.1`), 'ios');
  assert.equal(way('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Safari/605.1.15'), 'ios', 'iPad');
  assert.equal(way('Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36'), 'android');
});
test('inside another app there is nothing to install with', () => {
  assert.equal(way(`${IOS} Mobile/15E148 Instagram 400.0.0`), 'inapp');
  assert.equal(way(`${IOS} Mobile/15E148 [FBAN/MessengerLiteForiOS;FBAV/500.0]`), 'inapp');
  assert.equal(way('Mozilla/5.0 (Linux; Android 15; Pixel 9; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/140.0.0.0 Mobile Safari/537.36'), 'inapp');
});
test('the installed app and computers go straight to the app', () => {
  assert.equal(way(`${IOS} Mobile/15E148`, { standalone: true }), null);
  assert.equal(way('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Safari/605.1.15', { touch: false }), null);
  assert.equal(way('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36', { touch: false }), null);
});
