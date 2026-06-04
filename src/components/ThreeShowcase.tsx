/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Info, Maximize2, Compass, X, ChevronDown, ChevronUp, Box, Sliders } from "lucide-react";

export default function ThreeShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeHotspot, setActiveHotspot] = useState<number | null>(null);
  const [isRotatingAutomatically, setIsRotatingAutomatically] = useState(true);
  const [currentModel, setCurrentModel] = useState<"joint" | "frame" | "craneWheel">("joint");
  const [isPanelExpanded, setIsPanelExpanded] = useState(true);

  // Models configurations with dedicated Persian technical hotspots
  const models = [
    {
      id: "joint" as const,
      name: "اتصال صلب تیر به ستون فلنجی",
      desc: "شبیه‌ساز سه‌بعدی محل غلاف اتصال خمشی ستون به تیر همراه با صفحات تقویتی صلب و سخت‌کننده‌های برشی.",
      hotspots: [
        {
          id: 1,
          title: "اتصالات پیچ و مهره‌ای پرمقاومت",
          desc: "مدل‌سازی مطابق آیین‌نامه AISC امریکا با پیچ‌های اصطکاکی گرید ۸.۸ و ۱۰.۹ و تاییدیه پیش‌تنیدگی گشتاور آچار بادی کالیبره.",
        },
        {
          id: 2,
          title: "جوش نفوذی همگن تمام اتوماتیک",
          desc: "اتصال بال تیر به ورق با جوشکاری تمام مکانیزه تحت گاز محافظ CO2 و فیلر متال پایدار بدون تمرکز پسماندهای حرارتی.",
        },
        {
          id: 3,
          title: "پوشش محافظتی سه لایه اورجینال",
          desc: "آماده‌سازی سطحی با سندبلاست استاندارد Sa2.5 مجهز به لایه آستری زینک‌ریچ اپوکسی، لایه میانی خلاء و رنگ رویه پلی‌اورتان متالیک.",
        },
      ],
    },
    {
      id: "frame" as const,
      name: "شبیه‌ساز قاب اصلی سوله (Portal Frame)",
      desc: "سازه دو بعدی اصلی باربر سوله‌های صنعتی با دهانه آزاد شامل ستون غیرمنشور، رفتر زانویی شیب‌دار و فونداسیون پایه‌ای.",
      hotspots: [
        {
          id: 1,
          title: "ستون تیرورق با ارتفاع جان متغیر",
          desc: "طراحی متناسب با نمودار گشتاور خمشی فریم؛ قراردهی بیشترین صلبیت تکیه‌گاهی در نقاط تمرکز تنش جهت استفاده اقتصادی از تناژ فولاد.",
        },
        {
          id: 2,
          title: "اتصال رفتر زانویی لنگربر",
          desc: "تقویت کامل کنج زانویی فریم جهت خنثی‌سازی رانش‌های بار زنده، بارهای مرده سقف، بار دینامیکی باد تندباد زمستان و جرثقیل سقفی.",
        },
        {
          id: 3,
          title: "شالوده بتنی مسلح (شابلون تراز)",
          desc: "فونداسیون کینگ‌سایز عریض به شکل منفرد یا نواری همراه با انکربولتهای گالوانیزه نورد گرم مهار شده در بتن عیار بالا.",
        },
      ],
    },
    {
      id: "craneWheel" as const,
      name: "چرخ و هوزینگ متحرک پل جرثقیل",
      desc: "شبیه‌ساز مجموعه محرک چرخ و گیربکس کالسکه پل متحرک جرثقیل‌های صنعتی سنگین مجهز به بلبرینگ خودتنظیم.",
      hotspots: [
        {
          id: 1,
          title: "چرخ تمام فولادی فورج CK45",
          desc: "آبکاری سخت موضعی با عملیات القایی تا عمق ۱۵ میلی‌متر جهت دستیابی به سختی مناسب و ملوانی سایش در هم ترازی ناصاف بال ریل.",
        },
        {
          id: 2,
          title: "شفت محوری تراش مستحکم VCN150",
          desc: "شفت واسطه با تلورانس چرخش صلب صدم‌میلیمتری و رولربلبرینگ دوردیفه کروی جهت استهلاک افست راستای ریلی جرثقیل.",
        },
        {
          id: 3,
          title: "موتورگیربکس کمکی حلزونی مسقیم",
          desc: "مکانیزم هدایت دنده‌های مخروطی فولاد آلیاژی همراه با لرزش‌گیرهای نئوپرن جهت شتاب‌دهی استارت حرکت ملایم پل جرثقیل.",
        },
      ],
    },
  ];

  const currentConfig = models.find((m) => m.id === currentModel) || models[0];

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;

    // Scene setup
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 4, 11);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    // Interactive Model Group
    const modelGroup = new THREE.Group();
    modelGroup.position.y = 1.3;
    scene.add(modelGroup);

    // Build the 3D model based on state
    if (currentModel === "joint") {
      // 1. Core column (thick dark steel pipe/box)
      const colGeo = new THREE.BoxGeometry(1.2, 5.5, 1.2);
      const colMat = new THREE.MeshStandardMaterial({
        color: 0x1a1b21,
        metalness: 0.9,
        roughness: 0.18,
      });
      const column = new THREE.Mesh(colGeo, colMat);
      column.castShadow = true;
      column.receiveShadow = true;
      modelGroup.add(column);

      // 2. Transverse Connection plate (golden box)
      const plateGeo = new THREE.BoxGeometry(2.8, 0.15, 2.8);
      const plateMat = new THREE.MeshStandardMaterial({
        color: 0xd9a441, // brand gold
        metalness: 0.92,
        roughness: 0.15,
      });
      const plate = new THREE.Mesh(plateGeo, plateMat);
      plate.position.set(0, 0.8, 0);
      plate.castShadow = true;
      plate.receiveShadow = true;
      modelGroup.add(plate);

      // 3. Beams passing through
      const beamGeo = new THREE.BoxGeometry(0.65, 1.3, 4.2);
      const beamMat = new THREE.MeshStandardMaterial({
        color: 0x24252e,
        metalness: 0.85,
        roughness: 0.22,
      });
      const mainBeam = new THREE.Mesh(beamGeo, beamMat);
      mainBeam.position.set(0, 0.8, 0);
      mainBeam.castShadow = true;
      mainBeam.receiveShadow = true;
      modelGroup.add(mainBeam);

      // 4. Stiffeners (gussets) - gold accents
      const stiffGeo = new THREE.BoxGeometry(0.12, 1.1, 1.1);
      for (let i = 0; i < 4; i++) {
        const stiff = new THREE.Mesh(stiffGeo, plateMat);
        const theta = (i * Math.PI) / 2;
        stiff.position.set(Math.cos(theta) * 0.9, -0.6, Math.sin(theta) * 0.9);
        stiff.rotation.y = -theta;
        stiff.castShadow = true;
        modelGroup.add(stiff);
      }

      // 5. Heavy bolts on connection plates
      const boltGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.4, 8);
      const boltPositions = [
        [-0.8, 0.9, -1.0], [0.8, 0.9, -1.0],
        [-0.8, 0.9, 1.0], [0.8, 0.9, 1.0],
        [-1.0, 0.9, -0.4], [1.0, 0.9, -0.4],
        [-1.0, 0.9, 0.4], [1.0, 0.9, 0.4]
      ];
      boltPositions.forEach(([x, y, z]) => {
        const bolt = new THREE.Mesh(boltGeo, plateMat);
        bolt.position.set(x, y, z);
        bolt.castShadow = true;
        modelGroup.add(bolt);
      });

    } else if (currentModel === "frame") {
      // Portal steel frame structure representing industrial warehouse framing
      const frameMat = new THREE.MeshStandardMaterial({
        color: 0x242630,
        metalness: 0.88,
        roughness: 0.2,
      });
      const goldMat = new THREE.MeshStandardMaterial({
        color: 0xd9a441,
        metalness: 0.95,
        roughness: 0.12,
      });

      // Left Column Leg
      const leftColGeo = new THREE.BoxGeometry(0.4, 4.6, 0.65);
      const leftCol = new THREE.Mesh(leftColGeo, frameMat);
      leftCol.position.set(-2.4, -0.4, 0);
      leftCol.rotation.z = -0.04;
      leftCol.castShadow = true;
      modelGroup.add(leftCol);

      // Right Column Leg
      const rightCol = leftCol.clone();
      rightCol.position.set(2.4, -0.4, 0);
      rightCol.rotation.z = 0.04;
      modelGroup.add(rightCol);

      // Left Slanted Rafter (roof beam)
      const rafterLeftGeo = new THREE.BoxGeometry(2.7, 0.38, 0.5);
      const rafterLeft = new THREE.Mesh(rafterLeftGeo, frameMat);
      rafterLeft.position.set(-1.25, 2.15, 0);
      rafterLeft.rotation.z = 0.22; // pitch gradient 1:4
      rafterLeft.castShadow = true;
      modelGroup.add(rafterLeft);

      // Right Slanted Rafter
      const rafterRight = rafterLeft.clone();
      rafterRight.position.set(1.25, 2.15, 0);
      rafterRight.rotation.z = -0.22;
      modelGroup.add(rafterRight);

      // Rigid corner steel knee gusset joints (Golden reinforcement plates)
      const kneeGeo = new THREE.BoxGeometry(0.75, 0.75, 0.72);
      const kneeLeft = new THREE.Mesh(kneeGeo, goldMat);
      kneeLeft.position.set(-2.3, 1.7, 0);
      kneeLeft.rotation.z = 0.1;
      modelGroup.add(kneeLeft);

      const kneeRight = kneeLeft.clone();
      kneeRight.position.set(2.3, 1.7, 0);
      kneeRight.rotation.z = -0.1;
      modelGroup.add(kneeRight);

      // Apex connection joint (golden center crown)
      const apexGeo = new THREE.BoxGeometry(0.55, 0.65, 0.72);
      const apex = new THREE.Mesh(apexGeo, goldMat);
      apex.position.set(0, 2.42, 0);
      modelGroup.add(apex);

      // Purlin profiles (longitudinal yellow beams) running over rafters for depth
      const purlinGeo = new THREE.BoxGeometry(0.12, 0.12, 4.4);
      const purlinPosis = [
        [-1.9, 2.0], [-1.0, 2.2], [0, 2.4], [1.0, 2.2], [1.9, 2.0]
      ];
      purlinPosis.forEach(([px, py]) => {
        [-1.2, 0, 1.2].forEach((zShift) => {
          const purlin = new THREE.Mesh(purlinGeo, goldMat);
          purlin.position.set(px, py + 0.25, zShift);
          modelGroup.add(purlin);
        });
      });

      // Heavy Concrete pedestal pads at the bottom bases
      const padGeo = new THREE.BoxGeometry(1.2, 0.45, 1.2);
      const padMat = new THREE.MeshStandardMaterial({
        color: 0x585a66,
        roughness: 0.85,
      });
      const padLeft = new THREE.Mesh(padGeo, padMat);
      padLeft.position.set(-2.5, -2.8, 0);
      modelGroup.add(padLeft);

      const padRight = padLeft.clone();
      padRight.position.set(2.5, -2.8, 0);
      modelGroup.add(padRight);

    } else if (currentModel === "craneWheel") {
      // Crane end carriage wheel block machinery assembly
      const bodyMat = new THREE.MeshStandardMaterial({
        color: 0x1f2129,
        metalness: 0.9,
        roughness: 0.25,
      });
      const wheelMat = new THREE.MeshStandardMaterial({
        color: 0xd9a441, // gold alloy wheel
        metalness: 0.95,
        roughness: 0.15,
      });
      const axleMat = new THREE.MeshStandardMaterial({
        color: 0x474959,
        metalness: 0.92,
        roughness: 0.1,
      });

      // High stiffness chassis carriage housing body
      const bodyGeo = new THREE.BoxGeometry(4.4, 1.7, 1.9);
      const body = new THREE.Mesh(bodyGeo, bodyMat);
      body.position.set(0, 0.5, 0);
      body.castShadow = true;
      modelGroup.add(body);

      // Heavy CK45 alloy traveler wheel - Left
      const wheelGeo = new THREE.CylinderGeometry(1.15, 1.15, 0.55, 24);
      const wheelLeft = new THREE.Mesh(wheelGeo, wheelMat);
      wheelLeft.rotation.x = Math.PI / 2; // sideways circular wheel
      wheelLeft.position.set(-1.42, -0.32, 0);
      wheelLeft.castShadow = true;
      modelGroup.add(wheelLeft);

      // Heavy standard wheel - Right
      const wheelRight = wheelLeft.clone();
      wheelRight.position.set(1.42, -0.32, 0);
      modelGroup.add(wheelRight);

      // Hardened carbon-steel hub axles
      const axleGeo = new THREE.CylinderGeometry(0.32, 0.32, 2.5, 16);
      const axleLeft = new THREE.Mesh(axleGeo, axleMat);
      axleLeft.rotation.x = Math.PI / 2;
      axleLeft.position.set(-1.42, -0.32, 0);
      modelGroup.add(axleLeft);

      const axleRight = axleLeft.clone();
      axleRight.position.set(1.42, -0.32, 0);
      modelGroup.add(axleRight);

      // Direct-drive motor attachment block casing
      const motorGeo = new THREE.CylinderGeometry(0.72, 0.72, 1.3, 16);
      const motor = new THREE.Mesh(motorGeo, bodyMat);
      motor.rotation.z = Math.PI / 2;
      motor.position.set(2.4, 0.5, 0);
      modelGroup.add(motor);

      // Connecting coupling flanges and shaft rods
      const rodGeo = new THREE.CylinderGeometry(0.2, 0.2, 1.7, 12);
      const rod = new THREE.Mesh(rodGeo, axleMat);
      rod.rotation.z = Math.PI / 2;
      rod.position.set(1.8, 0.5, 0.35);
      modelGroup.add(rod);

      // Gasket assembly hexagonal bolt heads
      const hexGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.2, 6);
      const hexPos = [
        [-1.8, 1.4, 0.82], [-1.0, 1.4, 0.82], [1.0, 1.4, 0.82], [1.8, 1.4, 0.82],
        [-1.8, 1.4, -0.82], [-1.0, 1.4, -0.82], [1.0, 1.4, -0.82], [1.8, 1.4, -0.82]
      ];
      hexPos.forEach(([x, y, z]) => {
        const bolt = new THREE.Mesh(hexGeo, wheelMat);
        bolt.position.set(x, y - 0.2, z);
        modelGroup.add(bolt);
      });
    }

    // Adjust perspective angles on entry
    modelGroup.rotation.x = 0.38;
    modelGroup.rotation.y = -0.45;

    // Lights
    const ambientLight = new THREE.AmbientLight(0x0e0e14, 1.2);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 2.0);
    dirLight1.position.set(10, 15, 8);
    dirLight1.castShadow = true;
    scene.add(dirLight1);

    // Warm high-contrast industrial golden glow
    const goldRim = new THREE.DirectionalLight(0xd9a441, 3.2);
    goldRim.position.set(-11, -4, -10);
    scene.add(goldRim);

    // Spot accent highlight onto center elements
    const spotlight = new THREE.SpotLight(0xf5d393, 5, 20, Math.PI / 5, 0.4, 0.8);
    spotlight.position.set(1, 7, 3);
    scene.add(spotlight);

    // High tech wireframe grid floor
    const gridHelper = new THREE.GridHelper(16, 16, 0xd9a441, 0x22222a);
    gridHelper.position.y = -3.2;
    scene.add(gridHelper);

    // Mouse drag revolve interaction setup
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let velX = 0;
    let velY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      setIsRotatingAutomatically(false);
      prevX = e.clientX;
      prevY = e.clientY;
      container.style.cursor = "grabbing";
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;

      modelGroup.rotation.y += dx * 0.007;
      modelGroup.rotation.x += dy * 0.007;

      velX = dx * 0.007;
      velY = dy * 0.007;

      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerUp = () => {
      isDragging = false;
      container.style.cursor = "grab";
    };

    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    container.style.cursor = "grab";

    // Handle resizing on stage size changes
    const handleResize = () => {
      if (!containerRef.current) return;
      const currentWidth = container.clientWidth;
      const currentHeight = container.clientHeight;
      camera.aspect = currentWidth / currentHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(currentWidth, currentHeight);
    };

    const rObserver = new ResizeObserver(() => {
      handleResize();
    });
    rObserver.observe(container);

    // Frame frame recursion tick
    let frameId: number;
    const clock = new THREE.Clock();

    const renderLoop = () => {
      frameId = requestAnimationFrame(renderLoop);
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      // Damped revolve or auto spin physics
      if (!isDragging) {
        if (isRotatingAutomatically) {
          modelGroup.rotation.y += delta * 0.22;
          modelGroup.rotation.x = 0.35 + Math.sin(elapsed * 0.6) * 0.12;
        } else {
          modelGroup.rotation.y += velX;
          modelGroup.rotation.x += velY;
          velX *= 0.94;
          velY *= 0.94;
        }
      }

      // Smooth camera alignment offset so drawing is shifted beautiful to left on widescreen
      // when panel details are open, preventing occlusion!
      const panelPushTarget = isPanelExpanded ? -1.4 : -0.2;
      const screenCutOff = window.innerWidth >= 1024 ? panelPushTarget : 0.0;
      modelGroup.position.x += (screenCutOff - modelGroup.position.x) * 0.08;
      modelGroup.position.y += (1.3 - modelGroup.position.y) * 0.08;

      renderer.render(scene, camera);
    };

    renderLoop();

    // Garbage disposal loop
    return () => {
      cancelAnimationFrame(frameId);
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      rObserver.disconnect();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      scene.clear();
      renderer.dispose();
      gridHelper.dispose();
    };
  }, [currentModel, isRotatingAutomatically, isPanelExpanded]);

  return (
    <div className="relative w-full h-[480px] lg:h-[580px] bg-[#07070a]/90 rounded-sm border border-white/5 overflow-hidden shadow-2xl backdrop-blur-md">
      {/* 3D Canvas rendering container */}
      <div ref={containerRef} className="w-full h-full" id="unique-3d-stage-canvas" />

      {/* Floating HUD Titles top-left */}
      <div className="absolute top-4 left-4 flex flex-col gap-2 pointer-events-none z-10 text-left">
        <div className="bg-black/80 backdrop-blur-md border border-[#D9A441]/40 px-3 py-1.5 rounded-sm flex items-center gap-2 text-xs font-mono text-[#D9A441]">
          <Compass className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: "6s" }} />
          <span>Interactive 3D Engineering Space</span>
        </div>
        <div className="bg-black/60 backdrop-blur-sm border border-white/5 px-2.5 py-1 rounded-sm text-[9px] font-mono text-white/50">
          select drawing presets | drag model to revolve 360°
        </div>
      </div>

      {/* Modern Model swapping tabs top-right */}
      <div className="absolute top-4 right-4 left-4 md:left-auto flex flex-wrap gap-1.5 pointer-events-auto z-10" dir="rtl">
        <button
          type="button"
          onClick={() => {
            setCurrentModel("joint");
            setActiveHotspot(null);
          }}
          className={`px-3 py-1.5 rounded-sm border text-xs font-sans font-bold transition-all ${
            currentModel === "joint"
              ? "bg-[#D9A441]/20 border-[#D9A441] text-[#D9A441] shadow-[0_0_12px_rgba(217,164,67,0.25)]"
              : "bg-black/70 border-white/10 text-white/60 hover:text-white hover:bg-black/90"
          }`}
        >
          اتصال فلنجی پرصلب
        </button>
        <button
          type="button"
          onClick={() => {
            setCurrentModel("frame");
            setActiveHotspot(null);
          }}
          className={`px-3 py-1.5 rounded-sm border text-xs font-sans font-bold transition-all ${
            currentModel === "frame"
              ? "bg-[#D9A441]/20 border-[#D9A441] text-[#D9A441] shadow-[0_0_12px_rgba(217,164,67,0.25)]"
              : "bg-black/70 border-white/10 text-white/60 hover:text-white hover:bg-black/90"
          }`}
        >
          قاب اصلی سوله
        </button>
        <button
          type="button"
          onClick={() => {
            setCurrentModel("craneWheel");
            setActiveHotspot(null);
          }}
          className={`px-3 py-1.5 rounded-sm border text-xs font-sans font-bold transition-all ${
            currentModel === "craneWheel"
              ? "bg-[#D9A441]/20 border-[#D9A441] text-[#D9A441] shadow-[0_0_12px_rgba(217,164,67,0.25)]"
              : "bg-black/70 border-white/10 text-white/60 hover:text-white hover:bg-black/90"
          }`}
        >
          محرک چرخ جرثقیل
        </button>
      </div>

      {/* Floating Revolve/Lock controller bottom-left */}
      <div className="absolute bottom-4 left-4 pointer-events-auto z-10">
        <button
          type="button"
          onClick={() => setIsRotatingAutomatically(!isRotatingAutomatically)}
          className="bg-black/80 hover:bg-black/95 border border-white/10 hover:border-[#D9A441]/40 transition-colors px-3 py-1.5 rounded-sm text-xs font-sans text-neutral-300 flex items-center gap-2"
        >
          <Maximize2 className="w-3.5 h-3.5 text-[#D9A441]" />
          <span>{isRotatingAutomatically ? "توقف حرکت دورانی" : "چرخش خودکار"}</span>
        </button>
      </div>

      {/* Collapsable / Expandable Engineering Hotspots Panel bottom-right */}
      <div className="absolute bottom-4 right-4 left-4 md:left-auto md:w-[350px] pointer-events-auto text-right flex flex-col gap-3 z-20" dir="rtl">
        {isPanelExpanded ? (
          /* EXPANDED DETAILED STATE VIEW */
          <div className="bg-black/90 backdrop-blur-md border border-[#D9A441]/30 p-5 rounded-sm shadow-2xl transition-all duration-300">
            {/* Expanded Header Row */}
            <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3">
              <h4 className="font-sans font-bold text-sm text-neutral-100 border-r-2 border-[#D9A441] pr-2.5 flex items-center gap-2">
                <Info className="w-4 h-4 text-[#D9A441]" />
                بررسی اجزای سازه هوشمند
              </h4>
              <button
                type="button"
                onClick={() => {
                  setIsPanelExpanded(false);
                  setActiveHotspot(null);
                }}
                className="text-white/40 hover:text-[#D9A441] transition-colors p-1 bg-white/5 hover:bg-white/10 rounded-full"
                title="بستن بررسی قطعه"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Config Name / Description */}
            <div className="mb-4">
              <span className="text-[10px] font-bold text-[#D9A441]/80 bg-[#D9A441]/10 px-1.5 py-0.5 rounded-sm font-mono tracking-wider uppercase mb-1.5 inline-block">
                فاز تحلیل محاسباتی
              </span>
              <h5 className="text-xs font-black text-white mb-1">{currentConfig.name}</h5>
              <p className="font-sans text-[11px] text-white/50 leading-relaxed">
                {currentConfig.desc}
              </p>
            </div>

            {/* Hotspots Accordions list */}
            <div className="flex flex-col gap-2">
              {currentConfig.hotspots.map((hotspot, idx) => (
                <div key={hotspot.id} className="group">
                  <button
                    type="button"
                    onClick={() => setActiveHotspot(activeHotspot === idx ? null : idx)}
                    className={`w-full text-right font-sans text-xs p-2.5 rounded-sm transition-all duration-300 flex items-center justify-between border ${
                      activeHotspot === idx
                        ? "bg-[#D9A441]/15 text-[#D9A441] border-[#D9A441]/40 shadow-sm"
                        : "bg-white/[0.02] text-neutral-300 hover:bg-white/5 border-white/5"
                    }`}
                  >
                    <span className="font-bold">{hotspot.title}</span>
                    <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded-sm ${
                      activeHotspot === idx ? "bg-[#D9A441] text-black font-bold" : "bg-white/5 text-white/40"
                    }`}>
                      0{hotspot.id}
                    </span>
                  </button>

                  {activeHotspot === idx && (
                    <div className="mt-1.5 mr-2 pl-2 pr-4 py-2.5 border-r-2 border-[#D9A441] text-[11px] text-white/70 leading-relaxed font-sans bg-[#D9A441]/[0.02]">
                      {hotspot.desc}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* COLLAPSED FLOATING BADGE ROW BUTTON */
          <button
            type="button"
            onClick={() => setIsPanelExpanded(true)}
            className="bg-[#D9A441] hover:bg-[#c29034] text-black font-sans font-bold text-xs py-3 px-4 rounded-sm flex items-center justify-between gap-3 shadow-xl shadow-[#D9A441]/15 transition-all duration-300 border border-[#D9A441]/40 transform hover:-translate-y-0.5 active:translate-y-0 text-right"
          >
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 ml-1" />
              <span>🔍 تحلیل اجزا و قطعات مهندسی ({currentConfig.name})</span>
            </div>
            <ChevronUp className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
