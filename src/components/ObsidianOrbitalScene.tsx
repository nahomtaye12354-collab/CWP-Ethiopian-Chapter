import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface ObsidianOrbitalSceneProps {
  className?: string;
}

const _pointerTarget = { x: 0, y: 0 };

/**
 * Interactive Three.js WebGL ambient centerpiece:
 * - Composite multi-part Ethiopian tibeb-inspired nested diamond gyroscope
 *   in brushed burnished gold, anodized obsidian struts, and electric-lime wireframe core.
 * - Undulating twin-peak Adwa-echoing topographic wireframe horizon beneath.
 * - Floating golden & lime particle field reacting smoothly to pointer & scroll.
 */
export function ObsidianOrbitalScene({ className = '' }: ObsidianOrbitalSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container || typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return;

    const isSoftwareGl = (() => {
      const probe = document.createElement('canvas').getContext('webgl2');
      if (!probe) return true;
      const ext = probe.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
      const gpu = String(probe.getParameter(param));
      probe.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x080a08, 0.055);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 120);
    camera.position.set(0, 0.55, 11.2);

    // Balanced warm/cool studio lighting rig
    const hemi = new THREE.HemisphereLight(0xf6e6be, 0x101812, 0.75);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffdfb0, 2.2);
    keyLight.position.set(6, 7, 8);
    scene.add(keyLight);

    const limeRim = new THREE.PointLight(0xc8ff2e, 5.5, 22, 1.6);
    limeRim.position.set(-4.5, 2.2, 4.5);
    scene.add(limeRim);

    const goldBack = new THREE.PointLight(0xe2b659, 4.5, 24, 1.6);
    goldBack.position.set(4.5, -1.2, -3.5);
    scene.add(goldBack);

    // Shared materials (varied roughness & metalness across adjacent parts)
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xe2b659,
      metalness: 0.92,
      roughness: 0.22,
    });
    const obsidianMat = new THREE.MeshStandardMaterial({
      color: 0x151a15,
      metalness: 0.65,
      roughness: 0.52,
    });
    const limeWireMat = new THREE.LineBasicMaterial({
      color: 0xc8ff2e,
      transparent: true,
      opacity: 0.5,
    });
    const goldWireMat = new THREE.LineBasicMaterial({
      color: 0xe2b659,
      transparent: true,
      opacity: 0.42,
    });

    // Composite sacred tibeb-inspired architectural gyroscope (8 coordinated parts)
    const sculpture = new THREE.Group();
    sculpture.position.set(0, 0.2, -0.8);
    scene.add(sculpture);

    // 1. Outer brushed gold orbital gimbal ring
    const outerRingGeo = new THREE.TorusGeometry(3.45, 0.032, 16, 8);
    const outerRing = new THREE.Mesh(outerRingGeo, goldMat);
    outerRing.rotation.z = Math.PI / 8;
    sculpture.add(outerRing);

    // 2. Secondary tilted obsidian structural ring
    const midRingGeo = new THREE.TorusGeometry(2.75, 0.048, 14, 4);
    const midRing = new THREE.Mesh(midRingGeo, obsidianMat);
    midRing.rotation.x = Math.PI * 0.18;
    midRing.rotation.y = Math.PI * 0.25;
    sculpture.add(midRing);

    // 3. Electric-lime nested diamond wireframe cage
    const outerOctGeo = new THREE.OctahedronGeometry(2.35, 0);
    const outerOctEdges = new THREE.EdgesGeometry(outerOctGeo);
    const outerOctWire = new THREE.LineSegments(outerOctEdges, limeWireMat);
    sculpture.add(outerOctWire);

    // 4. Inner burnished gold diamond frame
    const innerOctGeo = new THREE.OctahedronGeometry(1.42, 0);
    const innerOctEdges = new THREE.EdgesGeometry(innerOctGeo);
    const innerOctWire = new THREE.LineSegments(innerOctEdges, goldWireMat);
    sculpture.add(innerOctWire);

    // 5. Innermost faceted obsidian core
    const coreGeo = new THREE.OctahedronGeometry(0.68, 0);
    const coreMesh = new THREE.Mesh(coreGeo, obsidianMat);
    sculpture.add(coreMesh);

    // 6. Cardinal diamond nodes along outer gimbal ring
    const nodeGeo = new THREE.OctahedronGeometry(0.11, 0);
    const nodes = new THREE.Group();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      const n = new THREE.Mesh(nodeGeo, i % 2 === 0 ? goldMat : obsidianMat);
      n.position.set(Math.cos(a) * 3.45, Math.sin(a) * 3.45, 0);
      nodes.add(n);
    }
    outerRing.add(nodes);

    // 7. Delicate tilted meridian halo
    const haloGeo = new THREE.TorusGeometry(4.25, 0.012, 8, 96);
    const halo = new THREE.Mesh(haloGeo, new THREE.MeshBasicMaterial({
      color: 0xe2b659,
      transparent: true,
      opacity: 0.24,
    }));
    halo.rotation.x = Math.PI * 0.42;
    halo.rotation.y = -0.22;
    sculpture.add(halo);

    // 8. Twin-peak Adwa-echoing topographic wireframe terrain horizon
    const terrainW = 36;
    const terrainD = 18;
    const segX = 42;
    const segZ = 20;
    const terrainGeo = new THREE.PlaneGeometry(terrainW, terrainD, segX, segZ);
    terrainGeo.rotateX(-Math.PI / 2);
    const tPos = terrainGeo.attributes.position as THREE.BufferAttribute;
    const baseHeights = new Float32Array(tPos.count);

    for (let i = 0; i < tPos.count; i++) {
      const x = tPos.getX(i);
      const z = tPos.getZ(i);
      const nx = x / (terrainW * 0.5);
      const peakA = Math.exp(-Math.pow((nx + 0.34) / 0.22, 2)) * 2.15;
      const peakB = Math.exp(-Math.pow((nx - 0.32) / 0.25, 2)) * 2.45;
      const ridge = Math.sin(x * 0.45) * 0.35 + Math.cos(z * 0.5) * 0.25;
      const y = (peakA + peakB + ridge) * (1 - Math.abs(z) / (terrainD * 0.75)) * 0.58;
      baseHeights[i] = y;
      tPos.setY(i, y);
    }
    terrainGeo.computeVertexNormals();

    const terrainMat = new THREE.MeshBasicMaterial({
      color: 0xe2b659,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    });
    const terrain = new THREE.Mesh(terrainGeo, terrainMat);
    terrain.position.set(0, -3.55, -7.2);
    scene.add(terrain);

    // Subtle luminous particle field (deterministic pseudo-random positions)
    const pCount = 160;
    const pPositions = new Float32Array(pCount * 3);
    const pColors = new Float32Array(pCount * 3);
    const limeColor = new THREE.Color(0xc8ff2e);
    const goldColor = new THREE.Color(0xe2b659);
    for (let i = 0; i < pCount; i++) {
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const s3 = Math.sin(i * 45.164) * 43758.5453;
      const r1 = s1 - Math.floor(s1);
      const r2 = s2 - Math.floor(s2);
      const r3 = s3 - Math.floor(s3);
      pPositions[i * 3] = (r1 - 0.5) * 24;
      pPositions[i * 3 + 1] = (r2 - 0.5) * 11;
      pPositions[i * 3 + 2] = -r3 * 14 + 2.5;
      const c = i % 3 === 0 ? limeColor : goldColor;
      pColors[i * 3] = c.r;
      pColors[i * 3 + 1] = c.g;
      pColors[i * 3 + 2] = c.b;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.08,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    const onPointerMove = (e: PointerEvent) => {
      _pointerTarget.x = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      _pointerTarget.y = -(e.clientY / Math.max(window.innerHeight, 1)) * 2 + 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let scrollFrac = 0;
    const onScroll = () => {
      scrollFrac = Math.min(1.2, window.scrollY / Math.max(window.innerHeight, 1));
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const onResize = () => {
      const nw = container.clientWidth || window.innerWidth;
      const nh = container.clientHeight || window.innerHeight;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', onResize);

    // Zero-GC animation loop with software-WebGL afterDraw pacing
    let frameId = 0;
    let disposed = false;
    const startTime = performance.now();
    let lastTime = startTime;
    let curPointerX = 0;
    let curPointerY = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 6);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 85);
        }
      };
      frameId = window.setTimeout(poll, 6);
    }

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) * 0.001));
      lastTime = now;
      const elapsed = (now - startTime) * 0.001;

      curPointerX = THREE.MathUtils.damp(curPointerX, _pointerTarget.x, 3.2, dt);
      curPointerY = THREE.MathUtils.damp(curPointerY, _pointerTarget.y, 3.2, dt);

      // Gentle alive rotations reacting to mouse & scroll
      outerRing.rotation.z = Math.PI / 8 + elapsed * 0.08;
      outerRing.rotation.y = curPointerX * 0.25;
      midRing.rotation.x = Math.PI * 0.18 + elapsed * 0.11 + curPointerY * 0.2;
      midRing.rotation.y = Math.PI * 0.25 - elapsed * 0.09;
      outerOctWire.rotation.y = elapsed * 0.14 + curPointerX * 0.35;
      outerOctWire.rotation.x = curPointerY * 0.22 + scrollFrac * 0.4;
      innerOctWire.rotation.y = -elapsed * 0.22;
      innerOctWire.rotation.z = elapsed * 0.12;
      coreMesh.rotation.x = elapsed * 0.26;
      coreMesh.rotation.y = -elapsed * 0.18;
      halo.rotation.z = -elapsed * 0.05;

      sculpture.position.x = THREE.MathUtils.damp(
        sculpture.position.x,
        curPointerX * 0.48,
        3,
        dt,
      );
      sculpture.position.y = THREE.MathUtils.damp(
        sculpture.position.y,
        0.2 + curPointerY * 0.28 + Math.sin(elapsed * 0.7) * 0.12 - scrollFrac * 1.4,
        3,
        dt,
      );

      // Subtle living wave across Adwa-inspired topographic ridges
      for (let i = 0; i < tPos.count; i++) {
        const x = tPos.getX(i);
        const z = tPos.getZ(i);
        const wave = Math.sin(x * 0.35 + elapsed * 0.55) * 0.14 + Math.cos(z * 0.4 - elapsed * 0.4) * 0.1;
        tPos.setY(i, baseHeights[i] + wave);
      }
      tPos.needsUpdate = true;

      particles.rotation.y = elapsed * 0.02 + curPointerX * 0.06;
      particles.position.y = -scrollFrac * 0.8;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      outerRingGeo.dispose();
      midRingGeo.dispose();
      outerOctGeo.dispose();
      outerOctEdges.dispose();
      innerOctGeo.dispose();
      innerOctEdges.dispose();
      coreGeo.dispose();
      nodeGeo.dispose();
      haloGeo.dispose();
      terrainGeo.dispose();
      pGeo.dispose();
      goldMat.dispose();
      obsidianMat.dispose();
      limeWireMat.dispose();
      goldWireMat.dispose();
      terrainMat.dispose();
      pMat.dispose();
      (halo.material as THREE.Material).dispose();
      if (scene.environment) scene.environment.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    />
  );
}
