import assert from 'node:assert/strict';
import { compareProductBytes } from './verify-product-tags.mjs';

const [app, standalone] = process.argv.slice(2);
assert(app && standalone, 'Supply Receiz and offline verifier checkout paths');
compareProductBytes(app, standalone);
console.log('Verified pinned commits, trees, release records, applications, assets and browser evidence. Tag verification remains separate.');
