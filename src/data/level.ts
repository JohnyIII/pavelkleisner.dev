// Celé roky v produkci od ledna 2017 (start u DataLite). Počítá se při buildu, takže číslo každý rok naroste samo.
const START = Date.UTC(2017, 0, 1);
const YEAR = 365.2425 * 24 * 3600 * 1000;

export const level = Math.floor((Date.now() - START) / YEAR);
