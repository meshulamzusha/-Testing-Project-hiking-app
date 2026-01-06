import test from "node:test";
import assert from "node:assert";
import { isSafeToHike } from "./utils.js";


test('isSafeToHike function', (t) => {
    t.test('should return true if temperature is between 0 and 35 and windSpeed is below 50', () => {
        assert.strictEqual(isSafeToHike(28, 25), true);
    })

    t.test('should return false if temperature is below 0 or above 35 or windSpeed is above 50', () => {
        assert.strictEqual(isSafeToHike(28, 65), false);
        assert.strictEqual(isSafeToHike(-5, 40), false);
        assert.strictEqual(isSafeToHike(42, 49), false);
    })
})