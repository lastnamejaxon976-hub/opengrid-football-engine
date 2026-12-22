
import * as THREE from "three";
import "./style.css";

const app = document.querySelector<HTMLDivElement>("#app")!;

const scene = new THREE.Scene();
scene.background = new THREE.Color("#8799aa");

const camera = new THREE.PerspectiveCamera(
  65,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

camera.position.set(0, 12, 20);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
app.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xffffff, 0x334433, 2));

const sunlight = new THREE.DirectionalLight(0xffffff, 3);
sunlight.position.set(-10, 20, 10);
sunlight.castShadow = true;
scene.add(sunlight);

// Football field
const field = new THREE.Mesh(
  new THREE.PlaneGeometry(53.3, 100),
  new THREE.MeshStandardMaterial({ color: "#287a39" })
);
field.rotation.x = -Math.PI / 2;
field.receiveShadow = true;
scene.add(field);

// Yard lines
for (let z = -45; z <= 45; z += 5) {
  const line = new THREE.Mesh(
    new THREE.BoxGeometry(53.3, 0.035, 0.12),
    new THREE.MeshBasicMaterial({ color: "#ffffff" })
  );
  line.position.set(0, 0.03, z);
  scene.add(line);
}

// Center field logo
const circle = new THREE.Mesh(
  new THREE.RingGeometry(3, 3.15, 64),
  new THREE.MeshBasicMaterial({ color: "#ffffff", side: THREE.DoubleSide })
);
circle.rotation.x = -Math.PI / 2;
circle.position.y = 0.05;
scene.add(circle);

// Player
const player = new THREE.Group();

const body = new THREE.Mesh(
  new THREE.CapsuleGeometry(0.55, 1.1, 4, 8),
  new THREE.MeshStandardMaterial({ color: "#183f9b" })
);
body.position.y = 1.25;
body.castShadow = true;
player.add(body);

player.position.set(0, 0, 10);
scene.add(player);

// Football
const football = new THREE.Mesh(
  new THREE.SphereGeometry(0.22, 16, 12),
  new THREE.MeshStandardMaterial({ color: "#75401f" })
);
football.scale.set(1.5, 0.8, 0.8);
football.position.set(2, 1, 0);
scene.add(football);

// Controls
const keys: Record<string, boolean> = {};

window.addEventListener("keydown", e => keys[e.key.toLowerCase()] = true);
window.addEventListener("keyup", e => keys[e.key.toLowerCase()] = false);

function animate() {
  requestAnimationFrame(animate);

  const speed = 0.13;

  if (keys["w"]) player.position.z -= speed;
  if (keys["s"]) player.position.z += speed;
  if (keys["a"]) player.position.x -= speed;
  if (keys["d"]) player.position.x += speed;

  player.position.x = THREE.MathUtils.clamp(player.position.x, -25, 25);
  player.position.z = THREE.MathUtils.clamp(player.position.z, -49, 49);

  renderer.render(scene, camera);
}

animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
