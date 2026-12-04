// Shared building blocks for the weather icons. Each icon module in this
// folder default-exports a finished <svg> string built from these parts.

function svg(body) {
  return `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
}

const CLOUD_PATH = "M18 46a9 9 0 0 1 1-18a13 13 0 0 1 25-3a11 11 0 0 1 2 21z";

function cloud(dx = 0, dy = 0, scale = 1) {
  return `<path transform="translate(${dx} ${dy}) scale(${scale})" d="${CLOUD_PATH}"/>`;
}

function sun(cx, cy, r) {
  let rays = "";
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    const x1 = cx + Math.cos(angle) * (r + 5);
    const y1 = cy + Math.sin(angle) * (r + 5);
    const x2 = cx + Math.cos(angle) * (r + 10);
    const y2 = cy + Math.sin(angle) * (r + 10);
    rays += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`;
  }
  return `<circle cx="${cx}" cy="${cy}" r="${r}"/>${rays}`;
}

// Crescent: an outer circle arc closed by a smaller inner arc
function moon(cx, cy, r) {
  const top = `${cx + r * 0.5} ${cy - r * 0.87}`;
  const bottom = `${cx + r * 0.5} ${cy + r * 0.87}`;
  return `<path d="M${top}A${r} ${r} 0 1 0 ${bottom}A${r * 0.85} ${r * 0.85} 0 0 1 ${top}z"/>`;
}

// Sun or moon peeking from behind a cloud: the cloud shape is cut out of
// the background body with a mask so their lines don't cross.
function behindCloud(body, dx, dy) {
  return `<mask id="cloud-cutout"><rect width="64" height="64" fill="#fff"/><path transform="translate(${dx} ${dy})" d="${CLOUD_PATH}" fill="#000" stroke="#000" stroke-width="8"/></mask>
<g mask="url(#cloud-cutout)">${body}</g>${cloud(dx, dy)}`;
}

export { svg, cloud, sun, moon, behindCloud };
