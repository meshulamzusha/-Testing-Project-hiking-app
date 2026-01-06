import test, { describe } from 'node:test';
import assert from 'node:assert';
import { kmToMeters } from './distanceUtils.js';

describe('kmToMeters function', () => {

    test('should convert positive numbers correctly', () => {
        assert.strictEqual(kmToMeters(1), 1000);
        assert.strictEqual(kmToMeters(0.5), 500);
    });

    test('should return 0 when input is 0', () => {
        assert.strictEqual(kmToMeters(0), 0);
    });

    describe('error handling', async (t) => {
        test('should throw an error for non-number types', () => {
            assert.throws(() => kmToMeters("10"), {
                message: 'type of km must be number'
            });
        });

        test('should throw an error for negative numbers', () => {
            assert.throws(() => kmToMeters(-1), {
                message: 'km must be grater then 0'
            });
        });
    });
});


