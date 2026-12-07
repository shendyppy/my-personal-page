import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

const JAKARTA = { lat: -6.2, lon: 106.85 };

/** A point on the unit sphere, in the same frame as SphereGeometry's equirectangular UVs. */
export const latLonToVector = (lat: number, lon: number) => {
  const phi = ((lon + 180) / 360) * Math.PI * 2;
  const la = (lat * Math.PI) / 180;
  return new THREE.Vector3(-Math.cos(phi) * Math.cos(la), Math.sin(la), Math.sin(phi) * Math.cos(la));
};

/**
 * Where the Sun is overhead right now.
 * ponytail: ignores the equation of time (up to ~4° of longitude); add it if the terminator ever needs to be exact.
 */
export const subsolarPoint = (date: Date) => {
  const start = Date.UTC(date.getUTCFullYear(), 0, 0);
  const day = (date.getTime() - start) / 86_400_000;
  const lat = -23.44 * Math.cos(((2 * Math.PI) / 365) * (day + 10));
  const hours = date.getUTCHours() + date.getUTCMinutes() / 60;
  const lon = ((((12 - hours) * 15 + 180) % 360) + 360) % 360 - 180;
  return { lat, lon };
};

const vertexShader = /* glsl */ `
  varying vec2 vUv; varying vec3 vN; varying vec3 vWN; varying vec3 vView;
  void main() {
    vUv = uv;
    vN = normal; // object space: the Sun is fixed to the geography
    vWN = normalize(mat3(modelMatrix) * normal); // world space: the rim faces the camera
    vec4 world = modelMatrix * vec4(position, 1.0);
    vView = normalize(cameraPosition - world.xyz);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

/* Day map where the Sun is up, city lights past dusk, a soft terminator and a pale rim of atmosphere. */
const fragmentShader = /* glsl */ `
  uniform sampler2D uDay; uniform sampler2D uNight; uniform vec3 uSun;
  varying vec2 vUv; varying vec3 vN; varying vec3 vWN; varying vec3 vView;
  void main() {
    vec3 n = normalize(vN);
    float mu = dot(n, uSun);
    float day = smoothstep(-0.12, 0.18, mu);
    vec3 dayTex = texture2D(uDay, vUv).rgb;
    vec3 col = dayTex * (0.35 + 0.75 * max(mu, 0.0));
    // Moonlight: the day map, dim and blue, under the city lights, so the land still reads on the dark side.
    vec3 night = texture2D(uNight, vUv).rgb * vec3(1.0, 0.85, 0.6) * 1.6 + dayTex * vec3(0.26, 0.31, 0.42) + vec3(0.03, 0.04, 0.08);
    col = mix(night, col, day);
    float rim = pow(1.0 - max(dot(normalize(vWN), normalize(vView)), 0.0), 3.0);
    col += vec3(0.62, 0.74, 1.0) * rim * (0.25 + 0.6 * day);
    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;

/** Mounts the globe into `host` and returns a cleanup function. */
export const mountGlobe = (host: HTMLElement, reducedMotion: boolean, onReady?: () => void) => {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 0, 4.4);

  const loader = new THREE.TextureLoader(new THREE.LoadingManager(onReady));
  const load = (url: string) => {
    const t = loader.load(url);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    return t;
  };
  const day = load("/assets/earth/day-2k.webp");
  const night = load("/assets/earth/night-2k.webp");
  const sun = subsolarPoint(new Date());

  const geometry = new THREE.SphereGeometry(1, 96, 48);
  const material = new THREE.ShaderMaterial({
    uniforms: { uDay: { value: day }, uNight: { value: night }, uSun: { value: latLonToVector(sun.lat, sun.lon) } },
    vertexShader,
    fragmentShader,
  });
  const earth = new THREE.Group();
  earth.add(new THREE.Mesh(geometry, material));

  const pinGeometry = new THREE.SphereGeometry(0.022, 16, 16);
  const pinMaterial = new THREE.MeshBasicMaterial({ color: "#b23a26" });
  const jakarta = latLonToVector(JAKARTA.lat, JAKARTA.lon);
  const pin = new THREE.Mesh(pinGeometry, pinMaterial);
  pin.position.copy(jakarta).multiplyScalar(1.01);
  earth.add(pin);
  // Start with Jakarta facing the viewer, tipped slightly so the southern hemisphere shows.
  earth.rotation.set(0.25, Math.atan2(-jakarta.x, jakarta.z), 0);
  scene.add(earth);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enablePan = false;
  controls.enableZoom = false;
  controls.enableDamping = true;
  controls.autoRotate = !reducedMotion;
  controls.autoRotateSpeed = 0.5;

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = host;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  const sizer = new ResizeObserver(resize);
  sizer.observe(host);
  resize();

  const draw = () => {
    controls.update();
    renderer.render(scene, camera);
  };
  // Only spend frames while the globe is on screen.
  const watcher = new IntersectionObserver(([entry]) => renderer.setAnimationLoop(entry.isIntersecting ? draw : null));
  watcher.observe(host);

  return () => {
    watcher.disconnect();
    sizer.disconnect();
    renderer.setAnimationLoop(null);
    controls.dispose();
    [geometry, pinGeometry, material, pinMaterial, day, night].forEach((r) => r.dispose());
    renderer.dispose();
    renderer.domElement.remove();
  };
};
