export function  caloriesBurned(weightInKg, distanceInKm) {
    if (typeof distanceInKm != 'number') {
        throw new Error("type of km must be number");
    }

    if (distanceInKm === 0) {
        return 0
    }

    if (distanceInKm < 0) {
        throw new Error("km must be grater then 0");
    }

    if (typeof weightInKg != 'number') {
        throw new Error("type of kg must be number");
    }

    if (weightInKg <= 0) {
        throw new Error("kg must be grater then 0");
    }

    const calories = weightInKg * distanceInKm * 1.036;
    return Number(calories.toFixed(1))
}