export function isSafeToHike(temperature, windSpeed) {
    let safe = true;
    
    if (temperature < 0 || temperature > 35 || windSpeed > 60) {
        safe = false
    }

    return safe
}