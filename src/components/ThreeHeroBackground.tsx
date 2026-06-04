/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeHeroBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    
    // Create scene, camera, renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050505, 0.08);

    const camera = new THREE.PerspectiveCamera(
      60,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 15);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    // Group to hold all objects
    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // Create a realistic industrial space frame / truss structure
    // We will build a cylindrical or grid steel truss structure using InstancedMesh or custom Tube geometries
    const trussGroup = new THREE.Group();
    mainGroup.add(trussGroup);

    // Material for the steel truss (Metallic, reflective gold/bronze steel)
    const steelMaterial = new THREE.MeshStandardMaterial({
      color: 0x2c2c2c,
      metalness: 0.95,
      roughness: 0.15,
      bumpScale: 0.05,
    });

    const nodeMaterial = new THREE.MeshStandardMaterial({
      color: 0xd9a441, // Pure Gold nodes
      metalness: 0.9,
      roughness: 0.2,
    });

    // Let's create a truss model procedurally
    const nodes: THREE.Vector3[] = [];
    const radius = 6;
    const height = 18;
    const rings = 5;
    const segmentsPerRing = 8;

    // Generate cylinder vertices for the space truss
    for (let r = 0; r < rings; r++) {
      const y = (r - (rings - 1) / 2) * (height / (rings - 1));
      // Rotate alternating rings to create triangular truss pattern
      const angleOffset = r % 2 === 0 ? 0 : Math.PI / segmentsPerRing;
      
      for (let s = 0; s < segmentsPerRing; s++) {
        const theta = (s / segmentsPerRing) * Math.PI * 2 + angleOffset;
        const x = Math.cos(theta) * radius;
        const z = Math.sin(theta) * radius;
        nodes.push(new THREE.Vector3(x, y, z));
      }
    }

    // Add nodes as spheres
    const sphereGeo = new THREE.SphereGeometry(0.18, 16, 16);
    nodes.forEach((pos) => {
      const sphere = new THREE.Mesh(sphereGeo, nodeMaterial);
      sphere.position.copy(pos);
      trussGroup.add(sphere);
    });

    // Function to create cylinder beams between nodes
    const createBeam = (p1: THREE.Vector3, p2: THREE.Vector3) => {
      const direction = new THREE.Vector3().subVectors(p2, p1);
      const length = direction.length();
      
      const beamGeo = new THREE.CylinderGeometry(0.06, 0.06, length, 8);
      const beam = new THREE.Mesh(beamGeo, steelMaterial);
      
      // Position at midpoint
      const midpoint = new THREE.Vector3().addVectors(p1, p2).multiplyScalar(0.5);
      beam.position.copy(midpoint);
      
      // Rotate beam to align with the direction vector
      const up = new THREE.Vector3(0, 1, 0);
      direction.normalize();
      const quaternion = new THREE.Quaternion().setFromUnitVectors(up, direction);
      beam.setRotationFromQuaternion(quaternion);
      
      trussGroup.add(beam);
    };

    // Connect nodes into truss:
    // 1. Structural rings
    for (let r = 0; r < rings; r++) {
      const startIdx = r * segmentsPerRing;
      for (let s = 0; s < segmentsPerRing; s++) {
        const p1 = nodes[startIdx + s];
        const p2 = nodes[startIdx + ((s + 1) % segmentsPerRing)];
        createBeam(p1, p2);
      }
    }

    // 2. Vertical/diagonal support columns (with triangular cross braces)
    for (let r = 0; r < rings - 1; r++) {
      const startIdxCurrent = r * segmentsPerRing;
      const startIdxNext = (r + 1) * segmentsPerRing;
      
      for (let s = 0; s < segmentsPerRing; s++) {
        const pCurrent = nodes[startIdxCurrent + s];
        // Connect to nearest vertical node on next ring
        const pNext = nodes[startIdxNext + s];
        createBeam(pCurrent, pNext);
        
        // Connect diagonally to create truss structure
        const pNextDiag = nodes[startIdxNext + ((s + 1) % segmentsPerRing)];
        createBeam(pCurrent, pNextDiag);
      }
    }

    // Angle slightly for cinematic perspective
    trussGroup.rotation.x = 0.35;
    trussGroup.rotation.z = 0.2;

    // Add glowing amber/gold particle system (Industrial sparks/dust floaters)
    const particleCount = 150;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities: number[] = [];
    const sizes = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      // Float within a volume
      positions[i * 3] = (Math.random() - 0.5) * 25;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 15;

      // Velocities
      velocities.push(
        (Math.random() - 0.5) * 0.02, // dx
        (Math.random() * 0.01 + 0.01), // dy (always floats up)
        (Math.random() - 0.5) * 0.01  // dz
      );

      sizes[i] = Math.random() * 2 + 1;
    }

    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    // Custom Canvas round glowing particles
    const canvas = document.createElement("canvas");
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
      grad.addColorStop(0, "rgba(240, 196, 106, 1)");
      grad.addColorStop(0.3, "rgba(224, 177, 77, 0.8)");
      grad.addColorStop(1, "rgba(5, 5, 5, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 16, 16);
    }

    const particleTexture = new THREE.CanvasTexture(canvas);

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.35,
      map: particleTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // Lights
    const ambientLight = new THREE.AmbientLight(0x151515);
    scene.add(ambientLight);

    // Directional cold metal light
    const dirLight1 = new THREE.DirectionalLight(0xb0c4de, 1.2);
    dirLight1.position.set(10, 20, 15);
    scene.add(dirLight1);

    // Primary structural highlight - rich Gold spotlight/directional light
    const goldLight = new THREE.DirectionalLight(0xd9a441, 2.5);
    goldLight.position.set(-15, -10, 10);
    scene.add(goldLight);

    // Dynamic red/amber spark projector on columns
    const amberPoint = new THREE.PointLight(0xf0c46a, 4, 25);
    amberPoint.position.set(2, 3, 5);
    scene.add(amberPoint);

    // Mouse responsiveness for subtle coordinate parallax
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      targetMouseX = (event.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Resize handling
    const handleResize = () => {
      if (!containerRef.current) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    const resizeObserver = new ResizeObserver(() => {
      handleResize();
    });
    resizeObserver.observe(container);

    // Animation Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const elapsedTime = clock.getElapsedTime();

      // Slow elegant truss rotation
      trussGroup.rotation.y = elapsedTime * 0.04;
      trussGroup.rotation.x = 0.35 + Math.sin(elapsedTime * 0.1) * 0.05;

      // Inertia tracking for mouse parallax
      mouseX += (targetMouseX - mouseX) * 0.04;
      mouseY += (targetMouseY - mouseY) * 0.04;

      mainGroup.position.x = mouseX * 1.5;
      mainGroup.position.y = -mouseY * 1.2;

      // Animate amber sparks (particles)
      const posAttr = particleGeometry.getAttribute("position");
      if (posAttr) {
        const posArray = posAttr.array as Float32Array;
        for (let i = 0; i < particleCount; i++) {
          // Add velocity
          posArray[i * 3] += velocities[i * 3];
          posArray[i * 3 + 1] += velocities[i * 3 + 1];
          posArray[i * 3 + 2] += velocities[i * 3 + 2];

          // Loop check
          if (posArray[i * 3 + 1] > 10) {
            posArray[i * 3 + 1] = -10;
            posArray[i * 3] = (Math.random() - 0.5) * 25;
          }
        }
        posAttr.needsUpdate = true;
      }

      // Pulse the intensity of the amber light to simulate fabrication sparks/welding reflection
      amberPoint.intensity = 3 + Math.sin(elapsedTime * 4.5) * 1.5;

      renderer.render(scene, camera);
    };

    animate();

    // Clean up
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      resizeObserver.disconnect();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      // Dispose resources
      scene.clear();
      renderer.dispose();
      steelMaterial.dispose();
      nodeMaterial.dispose();
      particleMaterial.dispose();
      particleTexture.dispose();
      sphereGeo.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      aria-hidden="true"
    />
  );
}
