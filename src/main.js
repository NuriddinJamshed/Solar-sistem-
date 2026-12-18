import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { planets } from './planets.js';   // our planet data from the other file

// ---------- Scene, camera, renderer (same as lesson 1) ----------
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 2000);
camera.position.set(0, 40, 70);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;   // smooth, slightly "floaty" rotation

// ---------- Light ----------
scene.add(new THREE.PointLight(0xffffff, 3, 0, 0));   // the Sun's light
scene.add(new THREE.AmbientLight(0xffffff, 0.15));    // soft light everywhere

// ---------- Sun ----------
const sun = new THREE.Mesh(
  new THREE.SphereGeometry(3.5, 64, 64),
  new THREE.MeshBasicMaterial({ color: 0xffcc00 })
);
scene.add(sun);

// ---------- Stars: thousands of tiny dots far away ----------
function createStars(count) {
  const positions = [];
  for (let i = 0; i < count; i++) {
    // pick a random direction, then push it far out (300–600 units)
    const point = new THREE.Vector3().randomDirection().multiplyScalar(300 + Math.random() * 300);
    positions.push(point.x, point.y, point.z);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3)); // 3 numbers = one x,y,z point
  return new THREE.Points(geometry, new THREE.PointsMaterial({ color: 0xffffff, size: 1 }));
}
scene.add(createStars(5000));

// ---------- Orbit line: a faint circle showing a planet's path ----------
function createOrbitLine(radius) {
  const curve = new THREE.EllipseCurve(0, 0, radius, radius);       // a circle, in 2D
  const points = curve.getPoints(128).map(p => new THREE.Vector3(p.x, 0, p.y)); // lay it flat
  return new THREE.LineLoop(
    new THREE.BufferGeometry().setFromPoints(points),
    new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.15 })
  );
}

// ---------- Planets: one loop builds all 8 from the data ----------
const planetObjects = [];   // keeps each planet's 3D mesh together with its data

for (const data of planets) {
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(data.size, 48, 48),
    new THREE.MeshStandardMaterial({ color: data.color })
  );

  if (data.hasRing) {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(data.size * 1.4, data.size * 2.3, 64),
      new THREE.MeshBasicMaterial({ color: 0xcdb98a, side: THREE.DoubleSide, transparent: true, opacity: 0.7 })
    );
    ring.rotation.x = Math.PI / 2.3;   // tilt the ring
    mesh.add(ring);                    // child of the planet, so it moves with it
  }

  scene.add(mesh);
  scene.add(createOrbitLine(data.distance));

  // random starting angle so the planets aren't all in a straight line
  planetObjects.push({ data, mesh, startAngle: Math.random() * Math.PI * 2 });
}

// ---------- Animation loop ----------
const clock = new THREE.Clock();

function animate() {
  const time = clock.getElapsedTime();

  for (const { data, mesh, startAngle } of planetObjects) {
    const angle = startAngle + time * data.speed * 0.3;
    mesh.position.x = Math.cos(angle) * data.distance;
    mesh.position.z = Math.sin(angle) * data.distance;
    mesh.rotation.y += 0.01;   // spin on its own axis
  }

  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}
animate();

// ---------- Resize ----------
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
