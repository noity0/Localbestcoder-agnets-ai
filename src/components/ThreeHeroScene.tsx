import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface ThreeHeroSceneProps {
  onAgentClick?: (agentName: string) => void;
}

export const ThreeHeroScene: React.FC<ThreeHeroSceneProps> = ({ onAgentClick }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hoveredAgent, setHoveredAgent] = useState<string | null>(null);
  const [isInteracting, setIsInteracting] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Detect software WebGL per Three.js guidelines
    const isSoftwareGl = (() => {
      const gl = document.createElement('canvas').getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 500;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isSoftwareGl ? 1 : 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    container.appendChild(renderer.domElement);

    // 2. Lighting Rig
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const primaryLight = new THREE.PointLight(0x10b981, 4, 20);
    primaryLight.position.set(4, 3, 4);
    scene.add(primaryLight);

    const goldBossLight = new THREE.PointLight(0xf59e0b, 5, 25);
    goldBossLight.position.set(-4, -3, 3);
    scene.add(goldBossLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 2);
    rimLight.position.set(0, 5, -5);
    scene.add(rimLight);

    // 3. Central Boss Supreme Quantum Core (Group)
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // Inner glowing crystal icosahedron
    const innerGeom = new THREE.IcosahedronGeometry(1.2, 1);
    const innerMat = new THREE.MeshPhysicalMaterial({
      color: 0x10b981,
      emissive: 0x064e3b,
      emissiveIntensity: 0.6,
      roughness: 0.15,
      metalness: 0.85,
      transmission: 0.4,
      transparent: true,
      opacity: 0.85,
      wireframe: false,
    });
    const innerMesh = new THREE.Mesh(innerGeom, innerMat);
    coreGroup.add(innerMesh);

    // Wireframe geometric shell
    const shellGeom = new THREE.IcosahedronGeometry(1.55, 1);
    const shellMat = new THREE.MeshBasicMaterial({
      color: 0x34d399,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });
    const shellMesh = new THREE.Mesh(shellGeom, shellMat);
    coreGroup.add(shellMesh);

    // Golden Boss Supreme Celestial Orbit Rings
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xd97706,
      emissiveIntensity: 0.5,
      roughness: 0.2,
      metalness: 0.9,
    });
    const ringGeom1 = new THREE.TorusGeometry(2.3, 0.025, 16, 100);
    const ringMesh1 = new THREE.Mesh(ringGeom1, ringMat1);
    ringMesh1.rotation.x = Math.PI / 3;
    coreGroup.add(ringMesh1);

    const ringMat2 = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.4,
      roughness: 0.3,
      metalness: 0.8,
    });
    const ringGeom2 = new THREE.TorusGeometry(2.7, 0.02, 16, 100);
    const ringMesh2 = new THREE.Mesh(ringGeom2, ringMat2);
    ringMesh2.rotation.y = Math.PI / 4;
    ringMesh2.rotation.x = -Math.PI / 6;
    coreGroup.add(ringMesh2);

    // 4. The 13 Colony Agent Nodes in Gyroscopic Orbits
    const agentData = [
      { name: 'Boss Supreme (10,000 Yrs)', color: 0xfbbf24, size: 0.18, radius: 2.3, speed: 0.8, yOffset: 0 },
      { name: 'Deep Researcher Alpha', color: 0x60a5fa, size: 0.1, radius: 3.1, speed: 0.5, yOffset: 0.4 },
      { name: 'Deep Researcher Beta', color: 0x38bdf8, size: 0.1, radius: 3.1, speed: -0.5, yOffset: -0.4 },
      { name: 'Vibe Coder Alpha', color: 0x34d399, size: 0.11, radius: 2.7, speed: 0.7, yOffset: 0.2 },
      { name: 'Vibe Coder Beta', color: 0x2dd4bf, size: 0.11, radius: 2.7, speed: -0.65, yOffset: -0.3 },
      { name: 'Vibe Coder Gamma', color: 0x4ade80, size: 0.11, radius: 2.7, speed: 0.6, yOffset: 0.5 },
      { name: 'Hardcoder', color: 0x22d3ee, size: 0.12, radius: 3.4, speed: 0.45, yOffset: -0.6 },
      { name: 'Complex Coder', color: 0xc084fc, size: 0.12, radius: 3.4, speed: -0.4, yOffset: 0.7 },
      { name: 'Debugger', color: 0xfb7185, size: 0.1, radius: 3.6, speed: 0.35, yOffset: -0.2 },
      { name: 'Future Predictor', color: 0x818cf8, size: 0.1, radius: 3.6, speed: -0.35, yOffset: 0.3 },
      { name: 'Difficulty Solver', color: 0xf472b6, size: 0.11, radius: 3.8, speed: 0.3, yOffset: -0.5 },
      { name: 'Controller Alpha', color: 0xa78bfa, size: 0.1, radius: 4.0, speed: -0.28, yOffset: 0.4 },
      { name: 'Controller Beta', color: 0xe879f9, size: 0.1, radius: 4.0, speed: 0.25, yOffset: -0.4 },
    ];

    const agentMeshes: Array<{
      mesh: THREE.Mesh;
      data: (typeof agentData)[0];
      angle: number;
    }> = [];

    const agentGroup = new THREE.Group();
    scene.add(agentGroup);

    agentData.forEach((ag, idx) => {
      const geom = new THREE.SphereGeometry(ag.size, 16, 16);
      const mat = new THREE.MeshStandardMaterial({
        color: ag.color,
        emissive: ag.color,
        emissiveIntensity: 0.6,
        roughness: 0.2,
        metalness: 0.8,
      });
      const mesh = new THREE.Mesh(geom, mat);
      const initialAngle = (idx / agentData.length) * Math.PI * 2;
      agentGroup.add(mesh);

      agentMeshes.push({
        mesh,
        data: ag,
        angle: initialAngle,
      });
    });

    // 5. Starfield / Synaptic Neural Particle Cloud
    const particleCount = isSoftwareGl ? 300 : 750;
    const particleGeom = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const c1 = new THREE.Color(0x10b981);
    const c2 = new THREE.Color(0x38bdf8);
    const c3 = new THREE.Color(0xf59e0b);

    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const dist = 3.5 + Math.random() * 5.0;

      positions[i * 3] = dist * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = dist * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = dist * Math.cos(phi);

      const t = Math.random();
      const chosenColor = t < 0.4 ? c1 : t < 0.8 ? c2 : c3;
      colors[i * 3] = chosenColor.r;
      colors[i * 3 + 1] = chosenColor.g;
      colors[i * 3 + 2] = chosenColor.b;
    }

    particleGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeom.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
    });
    const particleCloud = new THREE.Points(particleGeom, particleMat);
    scene.add(particleCloud);

    // 6. Interactive Drag & Mouse Parallax
    let isDragging = false;
    let prevMouseX = 0;
    let prevMouseY = 0;
    let targetRotationX = 0;
    let targetRotationY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      setIsInteracting(true);
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isDragging) {
        const deltaX = e.clientX - prevMouseX;
        const deltaY = e.clientY - prevMouseY;
        targetRotationY += deltaX * 0.006;
        targetRotationX += deltaY * 0.006;
        prevMouseX = e.clientX;
        prevMouseY = e.clientY;
      } else {
        const rect = container.getBoundingClientRect();
        const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const normY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
        camera.position.x += (normX * 0.4 - camera.position.x) * 0.05;
        camera.position.y += (normY * 0.4 - camera.position.y) * 0.05;
        camera.lookAt(0, 0, 0);
      }
    };

    const onPointerUp = () => {
      isDragging = false;
      setTimeout(() => setIsInteracting(false), 800);
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    // 7. Responsive Resize Handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // 8. Animation Game Loop
    const clock = new THREE.Clock();
    let animId: number;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      // Smooth damp rotation from user drag
      coreGroup.rotation.y += (targetRotationY - coreGroup.rotation.y) * 0.08 + delta * 0.35;
      coreGroup.rotation.x += (targetRotationX - coreGroup.rotation.x) * 0.08 + delta * 0.15;

      // Inner mesh breathing pulse
      const pulseScale = 1 + Math.sin(elapsed * 2.5) * 0.06;
      innerMesh.scale.set(pulseScale, pulseScale, pulseScale);
      innerMesh.rotation.y -= delta * 0.4;
      shellMesh.rotation.y += delta * 0.25;

      // Orbit rings rotation
      ringMesh1.rotation.z += delta * 0.5;
      ringMesh2.rotation.z -= delta * 0.4;

      // Starfield slow drift
      particleCloud.rotation.y += delta * 0.05;

      // Update the 13 Agent Nodes orbital trajectories
      agentMeshes.forEach((item) => {
        item.angle += delta * item.data.speed;
        const x = Math.cos(item.angle) * item.data.radius;
        const z = Math.sin(item.angle) * item.data.radius;
        const y = item.data.yOffset + Math.sin(elapsed * 1.5 + item.data.radius) * 0.25;
        item.mesh.position.set(x, y, z);
      });

      renderer.render(scene, camera);
    };

    animate();

    // 9. Cleanup Resources on Unmount
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);

      innerGeom.dispose();
      innerMat.dispose();
      shellGeom.dispose();
      shellMat.dispose();
      ringGeom1.dispose();
      ringMat1.dispose();
      ringGeom2.dispose();
      ringMat2.dispose();
      particleGeom.dispose();
      particleMat.dispose();

      renderer.dispose();
      if (renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative w-full h-[440px] sm:h-[500px] md:h-[560px] flex items-center justify-center select-none cursor-grab active:cursor-grabbing overflow-hidden">
      {/* Three.js Canvas Container */}
      <div ref={containerRef} className="absolute inset-0 w-full h-full" />

      {/* Interactive 3D Guide Overlay */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 pointer-events-none flex items-center space-x-2 text-[11px] font-mono text-zinc-400 bg-black/60 px-3.5 py-1.5 rounded-full border border-white/10 backdrop-blur-md shadow-lg">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        <span>Drag to rotate 3D Colony Core</span>
        <span className="text-zinc-600">·</span>
        <span className="text-amber-400">13 Autonomous Agents</span>
      </div>
    </div>
  );
};
