import test, { describe } from 'node:test';
import assert from 'node:assert';
import { caloriesBurned } from './calories.js';

describe('caloriesBurned function', () => {
    test('should calculate and return calories burned', () => {
        assert.strictEqual(caloriesBurned(80, 5), 414.4);
        assert.strictEqual(caloriesBurned(90.25, 5.3), 495.5);
    })

    test('should return 0 when distance is 0', () => {
        assert.strictEqual(caloriesBurned(80, 0), 0);
    })

    describe('Error handling', () => {
        test('should throw an error when the distanceInKn argument type is not number', () => {
            assert.throws(() => caloriesBurned(75, "5"), {
                message: "type of km must be number"
            })
        })

        test('should throw an error when the weightInKg argument type is not number', () => {
            assert.throws(() => caloriesBurned('60', 4), {
                message: "type of kg must be number"
            })
        })

        test('should throw error if km is negative', () => {
            assert.throws(() => caloriesBurned(85, -1), {
                message: "km must be grater then 0"
            })
        })

        test('should throw error if kg is negative', () => {
            assert.throws(() => caloriesBurned(-50, 1), {
                message: "kg must be grater then 0"
            })
        })
    })
})