import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const NODE_NAMES = {
  steering: ['steering_ok'], speedometer: ['speedook'], tachometer: ['tahook'],
  headlights: ['lights', 'lights_glass_2'], wheels: ['wheel_rf','wheel_lf','wheel_rb','wheel_lb']
};

export async function loadCar(scene, onProgress) {
  const loader = new GLTFLoader();
  const gltf = await new Promise((resolve, reject) => loader.load('/car.glb', resolve, onProgress, reject));
  const model = gltf.scene;
  model.name = 'BMW_540i';
  model.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(model);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const scale = 4.75 / Math.max(size.x, size.z);
  model.scale.setScalar(scale);
  model.position.set(-center.x * scale, -box.min.y * scale, -center.z * scale);
  const rig = new THREE.Group();
  rig.name = 'vehicleRig';
  rig.add(model);
  scene.add(rig);
  const nodes = {};
  model.traverse(o => {
    if (!o.name) return;
    for (const [key, names] of Object.entries(NODE_NAMES)) if (names.includes(o.name)) {
      if (!nodes[key]) nodes[key] = [];
      nodes[key].push(o);
    }
    if (o.isMesh) {
      o.castShadow = true; o.receiveShadow = true;
      if (o.material) for (const m of (Array.isArray(o.material) ? o.material : [o.material])) {
        m.envMapIntensity = 1.15;
        if (m.roughness !== undefined) m.roughness = Math.min(.92, Math.max(.12, m.roughness));
      }
    }
  });
  const bounds = new THREE.Box3().setFromObject(rig);
  return { rig, model, nodes, bounds, dimensions: bounds.getSize(new THREE.Vector3()) };
}

export function animateCar(car, state, dt) {
  const steer = Math.max(-1, Math.min(1, state.steer));
  for (const wheel of car.nodes.wheels || []) {
    if (/wheel_r[fl]/.test(wheel.name)) wheel.rotation.y = -steer * .38;
    wheel.rotation.x -= state.speed * dt * .22;
  }
  for (const wheel of car.nodes.steering || []) wheel.rotation.z = -steer * .48;
}