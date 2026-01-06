import test, { describe } from "node:test";
import assert from "node:assert";
import { isSafeToHike } from "./utils.js";


describe('isSafeToHike function', () => {
    test('should return true if temperature is between 0 and 35 and windSpeed is not grater than 60', () => {
        assert.strictEqual(isSafeToHike(28, 25), true);
        assert.strictEqual(isSafeToHike(31, 60), true);
    })

    test('should return false if temperature is below 0 or above 35 or windSpeed is above 60', () => {
        assert.strictEqual(isSafeToHike(28, 65), false);
        assert.strictEqual(isSafeToHike(-5, 40), false);
        assert.strictEqual(isSafeToHike(42, 61), false);
    })
})