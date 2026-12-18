// Planet DATA only — no 3D code here.
// In step 2 this list moves to the backend, and the server will send it to the browser.
//
// Not to real scale: real distances are so huge the planets would be invisible dots.
//   size     = radius of the ball
//   distance = how far from the Sun
//   speed    = how fast it orbits (inner planets are faster, like in reality)

export const planets = [
  { name: 'Mercury', color: 0xa8a8a8, size: 0.4,  distance: 6,  speed: 1.6  },
  { name: 'Venus',   color: 0xe8c27a, size: 0.9,  distance: 8.5, speed: 1.2 },
  { name: 'Earth',   color: 0x2a6cff, size: 1.0,  distance: 11, speed: 1.0  },
  { name: 'Mars',    color: 0xd1492e, size: 0.55, distance: 14, speed: 0.8  },
  { name: 'Jupiter', color: 0xd8a878, size: 2.5,  distance: 20, speed: 0.45 },
  { name: 'Saturn',  color: 0xe6d29a, size: 2.1,  distance: 27, speed: 0.33, hasRing: true },
  { name: 'Uranus',  color: 0x9fe3e8, size: 1.5,  distance: 34, speed: 0.23 },
  { name: 'Neptune', color: 0x4466ff, size: 1.45, distance: 40, speed: 0.18 },
];
