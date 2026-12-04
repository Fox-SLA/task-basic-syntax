const romanValues = {
    I: 1,
    V: 5,
    X: 10,
    L: 50,
    C: 100,
    D: 500,
    M: 1000,
};

export function romanToInteger(str) {
    let total = 0;
    let next = 0;

    for (let i = str.length - 1; i >= 0; i--) {
        const value = romanValues[str[i]];
        total += value < next ? -value : value;
        next = value;
    }

    return total;
}
