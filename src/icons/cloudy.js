import { svg, cloud, behindCloud } from "./parts.js";

// A smaller cloud peeking from behind a bigger one
export default svg(behindCloud(cloud(24, 4, 0.6), 0, 6));
