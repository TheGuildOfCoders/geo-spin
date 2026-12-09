import test from 'node:test';
import assert from 'node:assert/strict';
import {readFavorites,toggleDestination} from '../src/favorites/storage.js';
test('saves trimmed destinations',()=>assert.deepEqual(toggleDestination([],' Tokyo '),['Tokyo']));
test('removes case-insensitive matches',()=>assert.deepEqual(toggleDestination(['Tokyo','Paris'],'tokyo'),['Paris']));
test('ignores empty destination',()=>assert.deepEqual(toggleDestination(['Tokyo'],' '),['Tokyo']));
test('handles corrupt storage',()=>assert.deepEqual(readFavorites({getItem:()=>'{bad'}),[]));
test('normalizes duplicate and invalid entries',()=>assert.deepEqual(readFavorites({getItem:()=>JSON.stringify(['Tokyo','tokyo',null,'','Paris'])}),['tokyo','Paris']));
