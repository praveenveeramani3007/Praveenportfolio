import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const SpatialCanvas = ({ theme = 'dark' }) => {
  const mountRef = useRef(null);
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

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
      50,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 1.2, 10);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    // Lighting for silky Apple-style specular surface
    const ambient = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
    keyLight.position.set(4, 8, 6);
    scene.add(keyLight);

    const blueLight = new THREE.PointLight(0x0a84ff, 12, 32);
    blueLight.position.set(-5, 3, 4);
    scene.add(blueLight);

    const indigoLight = new THREE.PointLight(0x5e5ce6, 10, 30);
    indigoLight.position.set(5, -2, 3);
    scene.add(indigoLight);

    // Flowing 3D Spatial Wave Ribbon (smooth organic mesh, zero jagged edges)
    const segX = 72;
    const segY = 40;
    const planeGeo = new THREE.PlaneGeometry(24, 14, segX, segY);
    const basePositions = new Float32Array(planeGeo.attributes.position.array);

    const planeMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b1224,
      metalness: 0.65,
      roughness: 0.25,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
      transparent: true,
      opacity: 0.48,
      side: THREE.DoubleSide,
    });

    const waveMesh = new THREE.Mesh(planeGeo, planeMat);
    waveMesh.rotation.x = -Math.PI * 0.34;
    waveMesh.position.set(0, -1.8, -2.5);
    scene.add(waveMesh);

    // Softly glowing 3D ambient dust field
    const count = 240;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [
      new THREE.Color(0x0a84ff),
      new THREE.Color(0x5ac8fa),
      new THREE.Color(0xbf5af2),
      new THREE.Color(0xffffff),
    ];

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 22;
      positions[i3 + 1] = (Math.random() - 0.5) * 14;
      positions[i3 + 2] = (Math.random() - 0.5) * 10 - 2;
      const c = palette[i % palette.length];
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const starMat = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let scrollY = 0;

    const onPointerMove = (e) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onScroll = () => {
      const max = Math.max(document.body.scrollHeight - window.innerHeight, 1);
      scrollY = Math.min(window.scrollY / max, 1);
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let frameId;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;

      const isLight = themeRef.current === 'light';
      planeMat.color.setHex(isLight ? 0xe0edff : 0x0a1022);
      planeMat.opacity = isLight ? 0.32 : 0.52;
      starMat.opacity = isLight ? 0.25 : 0.55;
      starMat.blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;

      const posAttr = planeGeo.attributes.position;
      const arr = posAttr.array;
      for (let i = 0; i < arr.length; i += 3) {
        const bx = basePositions[i];
        const by = basePositions[i + 1];
        const wave1 = Math.sin(bx * 0.32 + t * 0.65) * 0.65;
        const wave2 = Math.cos(by * 0.42 + t * 0.5) * 0.45;
        arr[i + 2] = wave1 + wave2;
      }
      posAttr.needsUpdate = true;
      planeGeo.computeVertexNormals();

      waveMesh.rotation.z = pointer.x * 0.06;
      stars.rotation.y = t * 0.015 + pointer.x * 0.06;
      stars.rotation.x = pointer.y * 0.04 - scrollY * 0.15;

      blueLight.position.x = -4 + pointer.x * 3;
      blueLight.position.y = 3 + pointer.y * 2;

      camera.position.x += (pointer.x * 0.45 - camera.position.x) * 0.035;
      camera.position.y += (1.2 + pointer.y * 0.3 - scrollY * 0.5 - camera.position.y) * 0.035;
      camera.lookAt(0, -0.3, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      planeGeo.dispose();
      planeMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="spatial-canvas-wrap" aria-hidden="true" />;
};

export default SpatialCanvas;
