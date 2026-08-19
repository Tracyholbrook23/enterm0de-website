"use client";

import { useEffect, useId, useRef, useState } from "react";

const THREE_VERSION = "0.160.1";
const THREE_URL = `https://esm.sh/three@${THREE_VERSION}`;
const GLTF_LOADER_URL = `https://esm.sh/three@${THREE_VERSION}/examples/jsm/loaders/GLTFLoader.js`;
const GLB_URL = "/images/lightning-bolt.glb";

type BoltContainer = HTMLDivElement & { __boltCleanup?: () => void };

/**
 * Renders `public/images/lightning-bolt.glb` (the 3D model pulled from
 * Claude design) as an interactive, glowing hero centerpiece: slow
 * auto-rotation, a gentle cursor-parallax tilt (same "reacts to your
 * mouse" language as DimensionCard/TiltChip elsewhere on the site), gold/
 * voltage point lights with an occasional flicker echoing the
 * ElectricField lightning strikes, and a soft additive glow behind it.
 *
 * There is no three.js/react-three-fiber npm dependency in this repo, and
 * this session has no shell access to add one. Instead, the actual
 * rendering code is injected as a real `<script type="module">` tag that
 * imports three.js + GLTFLoader from esm.sh at runtime in the browser.
 * That sidesteps Next's bundler (webpack or Turbopack) entirely — the
 * script body is just a string as far as the build is concerned, so it
 * can't break `next build`/`tsc`. If the CDN or model fails to load (no
 * network, ad-blocker, etc.) the container just stays invisible instead
 * of showing a broken box.
 */
export default function LightningBolt3D({
  className,
}: {
  className?: string;
}) {
  const rawId = useId().replace(/[^a-zA-Z0-9-]/g, "");
  const containerId = `lightning-bolt-3d-${rawId}`;
  const containerRef = useRef<BoltContainer | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof window === "undefined") return;

    const handleLoaded = () => setStatus("ready");
    const handleError = () => setStatus("error");
    container.addEventListener("bolt-loaded", handleLoaded);
    container.addEventListener("bolt-error", handleError);

    const script = document.createElement("script");
    script.type = "module";
    script.text = buildScript(containerId, GLB_URL);
    document.body.appendChild(script);

    return () => {
      container.removeEventListener("bolt-loaded", handleLoaded);
      container.removeEventListener("bolt-error", handleError);
      container.__boltCleanup?.();
      script.remove();
    };
  }, [containerId]);

  return (
    <div
      ref={containerRef}
      id={containerId}
      aria-hidden="true"
      className={className}
      style={{
        width: "100%",
        height: "100%",
        opacity: status === "ready" ? 1 : 0,
        transition: "opacity 1.1s ease",
      }}
    />
  );
}

function buildScript(containerId: string, glbUrl: string) {
  return `
import * as THREE from "${THREE_URL}";
import { GLTFLoader } from "${GLTF_LOADER_URL}";

(function () {
  var container = document.getElementById("${containerId}");
  if (!container) return;

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0.1, 6.5);

  var renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  if (THREE.SRGBColorSpace) renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.setClearColor(0x000000, 0);
  renderer.domElement.style.width = "100%";
  renderer.domElement.style.height = "100%";
  renderer.domElement.style.display = "block";
  container.appendChild(renderer.domElement);

  scene.add(new THREE.AmbientLight(0x3a3020, 0.45));

  var key = new THREE.PointLight(0xf5d90a, 70, 20, 2);
  key.position.set(2.6, 2.8, 3.6);
  scene.add(key);

  var fillLight = new THREE.PointLight(0xd9a900, 14, 20, 2);
  fillLight.position.set(-2.4, -1.6, 2.8);
  scene.add(fillLight);

  var rim = new THREE.PointLight(0xfff6d0, 20, 20, 2);
  rim.position.set(-1.6, 2.4, -3.2);
  scene.add(rim);

  var group = new THREE.Group();
  scene.add(group);

  var loader = new GLTFLoader();
  loader.load(
    "${glbUrl}",
    function (gltf) {
      var bolt = gltf.scene;

      var box = new THREE.Box3().setFromObject(bolt);
      var size = new THREE.Vector3();
      box.getSize(size);
      var center = new THREE.Vector3();
      box.getCenter(center);
      bolt.position.sub(center);
      var maxDim = Math.max(size.x, size.y, size.z) || 1;
      bolt.scale.setScalar(2.1 / maxDim);

      bolt.traverse(function (child) {
        if (child.isMesh && child.material) {
          var mats = Array.isArray(child.material) ? child.material : [child.material];
          mats.forEach(function (mat) {
            if ("emissive" in mat) {
              mat.emissive = new THREE.Color(0xf5d90a);
              mat.emissiveIntensity = 0.12;
            }
            if ("metalness" in mat) mat.metalness = 0.55;
            if ("roughness" in mat) mat.roughness = 0.35;
          });
        }
      });

      group.add(bolt);
      container.dispatchEvent(new CustomEvent("bolt-loaded"));
    },
    undefined,
    function () {
      container.dispatchEvent(new CustomEvent("bolt-error"));
    }
  );

  function resize() {
    var w = container.clientWidth || 1;
    var h = container.clientHeight || 1;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  resize();
  var ro = new ResizeObserver(resize);
  ro.observe(container);

  var targetRY = 0, targetRX = 0, curRY = 0, curRX = 0;
  function onPointerMove(e) {
    var mx = e.clientX / window.innerWidth - 0.5;
    var my = e.clientY / window.innerHeight - 0.5;
    targetRY = mx * 0.5;
    targetRX = -my * 0.3;
  }
  window.addEventListener("pointermove", onPointerMove);

  var running = true;
  var raf = 0;
  var clock = new THREE.Clock();
  var flashTimer = 2;

  function animate() {
    if (!running) return;
    raf = requestAnimationFrame(animate);
    var dt = Math.min(clock.getDelta(), 0.1);
    var t = clock.getElapsedTime();

    curRX += (targetRX - curRX) * 0.05;
    curRY += (targetRY - curRY) * 0.05;
    group.rotation.x = curRX + Math.sin(t * 0.35) * 0.06;
    group.rotation.y = t * 0.22 + curRY;
    group.position.y = Math.sin(t * 0.6) * 0.12;

    flashTimer -= dt;
    if (flashTimer <= 0) {
      flashTimer = 2.2 + Math.random() * 3.2;
      key.intensity = 95;
    }
    key.intensity += (55 - key.intensity) * 0.06;

    renderer.render(scene, camera);
  }
  animate();

  container.__boltCleanup = function () {
    running = false;
    cancelAnimationFrame(raf);
    window.removeEventListener("pointermove", onPointerMove);
    ro.disconnect();
    scene.traverse(function (obj) {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        var mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach(function (m) {
          if (m.map) m.map.dispose();
          m.dispose();
        });
      }
    });
    renderer.dispose();
    if (renderer.domElement && renderer.domElement.parentNode === container) {
      container.removeChild(renderer.domElement);
    }
  };
})();
`;
}
