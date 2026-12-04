const COMPASS_DIRECTIONS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];

// 360° / 8 directions = 45° per direction; % 8 wraps 338°–360° back to "N"
function degreesToCompass(degrees) {
  return COMPASS_DIRECTIONS[Math.round(degrees / 45) % 8];
}

export { degreesToCompass };
