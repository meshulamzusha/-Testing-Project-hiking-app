export function kmToMeters(km) {
    if (typeof km != 'number') {
        throw new Error("type of km must be number");
    }

    if (km === 0) {
        return 0
    }

    if (km < 0) {
        throw new Error("km must be grater then 0");
    }

    return km * 1000
}