export const ports = [
  { name: 'Shanghai', lat: 31.23, lon: 121.47 },
  { name: 'Singapore', lat: 1.29, lon: 103.85 },
  { name: 'Hong Kong', lat: 22.3, lon: 114.17 },
  { name: 'Sydney', lat: -33.87, lon: 151.21 },
  { name: 'Melbourne', lat: -37.81, lon: 144.96 },
  { name: 'Brisbane', lat: -27.47, lon: 153.03 },
  { name: 'Los Angeles', lat: 33.74, lon: -118.27 },
  { name: 'New York', lat: 40.68, lon: -74.04 },
  { name: 'Rotterdam', lat: 51.95, lon: 4.14 },
  { name: 'Hamburg', lat: 53.54, lon: 9.97 },
  { name: 'Dubai', lat: 24.99, lon: 55.06 },
  { name: 'Durban', lat: -29.87, lon: 31.03 },
  { name: 'Santos', lat: -23.96, lon: -46.3 },
  { name: 'Vancouver', lat: 49.29, lon: -123.11 },
  { name: 'Auckland', lat: -36.84, lon: 174.77 },
] as const

// Illustrative connections, not a statement of Whale's shipping services.
export const routes = [
  [0, 3],
  [1, 4],
  [2, 5],
  [0, 6],
  [6, 13],
  [6, 7],
  [7, 8],
  [8, 9],
  [8, 10],
  [10, 1],
  [1, 11],
  [11, 12],
  [12, 7],
  [3, 14],
  [14, 6],
  [9, 0],
] as const
// Land points derived from Natural Earth 1:110m land, public domain.
// https://www.naturalearthdata.com/about/terms-of-use/
