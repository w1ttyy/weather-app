import { svg, cloud } from "./parts.js";

const flake = (x, y) => `<circle cx="${x}" cy="${y}" r="1.5" fill="currentColor"/>`;

export default svg(`${cloud(0, -8)}
${flake(22, 46)}${flake(32, 48)}${flake(42, 46)}
${flake(27, 55)}${flake(37, 55)}`);
