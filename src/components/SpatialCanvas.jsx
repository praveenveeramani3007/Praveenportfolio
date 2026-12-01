import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const SpatialCanvas = ({ theme = 'dark', isHome = true }) => {
  const mountRef = useRef(null);
  const stateRef = useRef({ theme, isHome });

  useEffect(() => {
    stateRef.current = { theme, isHome };
  }, [theme, isHome]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return undefined;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 8.5);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(5, 6, 7);
    scene.add(keyLight);

    const blueLight = new THREE.PointLight(0x0a84ff, 6, 22);
    blueLight.position.set(-4, 3, 4);
    scene.add(blueLight);

    const cyanLight = new THREE.PointLight(0x5ac8fa, 5, 22);
    cyanLight.position.set(4, -2.5, 4);
    scene.add(cyanLight);

    const indigoLight = new THREE.PointLight(0x5e5ce6, 4.5, 20);
    indigoLight.position.set(0, -4, -3);
    scene.add(indigoLight);

    // Central Spatial Assembly
    const assembly = new THREE.Group();
    scene.add(assembly);

    const coreGeo = new THREE.IcosahedronGeometry(1.05, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      metalness: 0.72,
      roughness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      iridescence: 0.85,
      iridescenceIOR: 1.4,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    assembly.add(coreMesh);

    // Precision Wireframe Lattice Shell
    const latticeGeo = new THREE.IcosahedronGeometry(1.24, 1);
    const latticeMat = new THREE.MeshBasicMaterial({
      color: 0x5ac8fa,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const latticeMesh = new THREE.Mesh(latticeGeo, latticeMat);
    assembly.add(latticeMesh);

    // Sculpted TorusKnot Orbital Ribbon
    const knotGeo = new THREE.TorusKnotGeometry(1.68, 0.036, 200, 24, 2, 3);
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: 0x0a84ff,
      metalness: 0.88,
      roughness: 0.18,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.85,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    assembly.add(knotMesh);

    // 3 Precision Gyroscopic Titanium Rings
    const ringConfigs = [
      { radius: 2.15, tube: 0.015, rx: 0.95, ry: 0.35, color: 0x5ac8fa, opacity: 0.45 },
      { radius: 2.48, tube: 0.012, rx: -0.65, ry: 0.85, color: 0x5e5ce6, opacity: 0.35 },
      { radius: 2.82, tube: 0.01, rx: 0.32, ry: -0.95, color: 0xffffff, opacity: 0.22 },
    ];

    const rings = ringConfigs.map((cfg) => {
      const geo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 16, 120);
      const mat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: cfg.opacity,
      });
      const ring = new THREE.Mesh(geo, mat);
      ring.rotation.set(cfg.rx, cfg.ry, 0);

      // Orbital satellite node on each ring
      const nodeGeo = new THREE.SphereGeometry(0.055, 16, 16);
      const nodeMat = new THREE.MeshBasicMaterial({ color: cfg.color });
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      node.position.set(cfg.radius, 0, 0);
      ring.add(node);

      assembly.add(ring);
      return { ring, geo, mat, nodeGeo, nodeMat };
    });

    // 3D Depth Particle Field
    const particleCount = 420;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const palette = [
      new THREE.Color(0x0a84ff),
      new THREE.Color(0x5ac8fa),
      new THREE.Color(0x5e5ce6),
      new THREE.Color(0xe5e7eb),
    ];

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 24;
      positions[i3 + 1] = (Math.random() - 0.5) * 16;
      positions[i3 + 2] = (Math.random() - 0.5) * 14 - 2;

      const c = palette[i % palette.length];
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.052,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Interactive Pointer & Scroll State
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let scrollFactor = 0;

    const handlePointerMove = (e) => {
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(document.body.scrollHeight - window.innerHeight, 1);
      scrollFactor = Math.min(window.scrollY / maxScroll, 1);
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let frameId;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      pointer.x += (pointer.targetX - pointer.x) * 0.045;
      pointer.y += (pointer.targetY - pointer.y) * 0.045;

      const { theme: currentTheme, isHome: homeRoute } = stateRef.current;
      const isLight = currentTheme === 'light';
      const isDesktop = window.innerWidth > 1024;

      // Adapt materials smoothly for Dark Titanium vs Studio Silver
      coreMat.color.setHex(isLight ? 0xdbeafe : 0x0f172a);
      latticeMat.opacity = isLight ? 0.14 : 0.24;
      particleMat.opacity = isLight ? 0.35 : 0.72;
      particleMat.blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;

      // Smooth spatial placement based on route
      const targetPosX = homeRoute && isDesktop ? 2.15 : 0;
      const targetPosY = homeRoute ? 0.1 - scrollFactor * 0.8 : 0.2 - scrollFactor * 0.5;
      const targetPosZ = homeRoute ? 0 : -2.6;
      const targetScale = homeRoute ? (isDesktop ? 1.0 : 0.78) : 0.72;

      assembly.position.x += (targetPosX + pointer.x * 0.35 - assembly.position.x) * 0.05;
      assembly.position.y += (targetPosY + pointer.y * 0.25 - assembly.position.y) * 0.05;
      assembly.position.z += (targetPosZ - assembly.position.z) * 0.05;
      assembly.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.05);

      coreMesh.rotation.y = elapsed * 0.28 + pointer.x * 0.4;
      coreMesh.rotation.x = elapsed * 0.18 + pointer.y * 0.3;

      latticeMesh.rotation.y = -elapsed * 0.22;
      latticeMesh.rotation.z = elapsed * 0.15;

      knotMesh.rotation.x = elapsed * 0.16 + scrollFactor * 1.2;
      knotMesh.rotation.y = elapsed * 0.24;

      rings[0].ring.rotation.z = elapsed * 0.35;
      rings[1].ring.rotation.z = -elapsed * 0.26;
      rings[2].ring.rotation.z = elapsed * 0.18;

      particles.rotation.y = elapsed * 0.025 + pointer.x * 0.08;
      particles.rotation.x = pointer.y * 0.06 - scrollFactor * 0.25;

      camera.position.x += (pointer.x * 0.32 - camera.position.x) * 0.04;
      camera.position.y += (pointer.y * 0.22 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);

      coreGeo.dispose();
      coreMat.dispose();
      latticeGeo.dispose();
      latticeMat.dispose();
      knotGeo.dispose();
      knotMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      rings.forEach(({ geo, mat, nodeGeo, nodeMat }) => {
        geo.dispose();
        mat.dispose();
        nodeGeo.dispose();
        nodeMat.dispose();
      });

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="spatial-canvas-wrap" aria-hidden="true" />;
};

export default SpatialCanvas;
