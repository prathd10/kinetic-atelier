import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RotateCw, Box, Grid3X3, Sparkles, ZoomIn, ZoomOut } from 'lucide-react';
import type { Model3DType } from '../data/products';

interface Product3DViewerProps {
  modelType: Model3DType;
  colorHex: string;
  productCode: string;
}

function buildTShirtMesh(
  material: THREE.Material,
  accentMat: THREE.Material
): THREE.Group {
  const group = new THREE.Group();

  const textureLoader = new THREE.TextureLoader();
  const frontTex = textureLoader.load('/models/tshirt-front.jpg');
  frontTex.colorSpace = THREE.SRGBColorSpace;
  const backTex = textureLoader.load('/models/tshirt-back.jpg');
  backTex.colorSpace = THREE.SRGBColorSpace;

  // Realistic 2D T-shirt silhouette extruded for garment thickness
  const shirtShape = new THREE.Shape();
  shirtShape.moveTo(-0.56, -0.82); // bottom left hem
  shirtShape.lineTo(0.56, -0.82);  // bottom right hem
  shirtShape.lineTo(0.54, 0.18);   // right side seam
  shirtShape.lineTo(0.92, 0.04);   // right sleeve bottom
  shirtShape.lineTo(1.06, 0.44);   // right sleeve cuff
  shirtShape.lineTo(0.58, 0.72);   // right shoulder
  shirtShape.lineTo(0.24, 0.84);   // right collar edge
  shirtShape.quadraticCurveTo(0, 0.68, -0.24, 0.84); // crew neck curve
  shirtShape.lineTo(-0.58, 0.72);  // left shoulder
  shirtShape.lineTo(-1.06, 0.44);  // left sleeve cuff
  shirtShape.lineTo(-0.92, 0.04);  // left sleeve bottom
  shirtShape.lineTo(-0.54, 0.18);  // left side seam
  shirtShape.closePath();

  const extrudeSettings: THREE.ExtrudeGeometryOptions = {
    depth: 0.22,
    bevelEnabled: true,
    bevelSegments: 6,
    steps: 1,
    bevelSize: 0.05,
    bevelThickness: 0.06,
  };

  const shirtGeo = new THREE.ExtrudeGeometry(shirtShape, extrudeSettings);
  shirtGeo.center();
  shirtGeo.computeVertexNormals();

  // Base solid garment body
  const shirt = new THREE.Mesh(shirtGeo, material);
  shirt.castShadow = true;
  shirt.receiveShadow = true;
  group.add(shirt);

  // Front & Back graphic panels mapped cleanly onto the garment
  const frontMat = new THREE.MeshStandardMaterial({
    map: frontTex,
    roughness: 0.82,
    metalness: 0.04,
  });
  const backMat = new THREE.MeshStandardMaterial({
    map: backTex,
    roughness: 0.82,
    metalness: 0.04,
  });

  const panelGeo = new THREE.PlaneGeometry(1.02, 1.48);
  const frontPanel = new THREE.Mesh(panelGeo, frontMat);
  frontPanel.position.set(0, -0.04, 0.172);
  group.add(frontPanel);

  const backPanel = new THREE.Mesh(panelGeo, backMat);
  backPanel.position.set(0, -0.04, -0.172);
  backPanel.rotation.y = Math.PI;
  group.add(backPanel);

  // Ribbed crew-neck collar
  const collarGeo = new THREE.TorusGeometry(0.23, 0.032, 16, 40);
  const collar = new THREE.Mesh(collarGeo, accentMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, 0.78, 0.01);
  collar.scale.set(1.08, 0.72, 1);
  group.add(collar);

  return group;
}

function buildBottomsMesh(
  material: THREE.Material,
  accentMat: THREE.Material,
  mannequinMat: THREE.Material,
  standMat: THREE.Material
): THREE.Group {
  const group = new THREE.Group();

  // Lower-body sculpted mannequin waist + stand
  const waistFormGeo = new THREE.CylinderGeometry(0.32, 0.36, 0.35, 32);
  waistFormGeo.scale(1.08, 1, 0.72);
  const waistForm = new THREE.Mesh(waistFormGeo, mannequinMat);
  waistForm.position.set(0, 0.98, 0);
  group.add(waistForm);

  const baseGeo = new THREE.CylinderGeometry(0.48, 0.50, 0.04, 40);
  const base = new THREE.Mesh(baseGeo, standMat);
  base.position.set(0, -1.25, 0);
  group.add(base);

  // Waistband
  const waistGeo = new THREE.CylinderGeometry(0.38, 0.39, 0.16, 36);
  waistGeo.scale(1.12, 1, 0.75);
  const waist = new THREE.Mesh(waistGeo, accentMat);
  waist.position.set(0, 0.82, 0);
  waist.castShadow = true;
  group.add(waist);

  // Hip block
  const hipGeo = new THREE.CylinderGeometry(0.39, 0.41, 0.42, 36);
  hipGeo.scale(1.12, 1, 0.75);
  const hip = new THREE.Mesh(hipGeo, material);
  hip.position.set(0, 0.54, 0);
  hip.castShadow = true;
  group.add(hip);

  // Tailored wide legs
  const legGeo = new THREE.CylinderGeometry(0.21, 0.24, 1.55, 32);
  const leftLeg = new THREE.Mesh(legGeo, material);
  leftLeg.position.set(-0.22, -0.42, 0);
  leftLeg.rotation.z = -0.03;
  leftLeg.castShadow = true;
  group.add(leftLeg);

  const rightLeg = new THREE.Mesh(legGeo, material);
  rightLeg.position.set(0.22, -0.42, 0);
  rightLeg.rotation.z = 0.03;
  rightLeg.castShadow = true;
  group.add(rightLeg);

  return group;
}

function buildShoeMesh(
  material: THREE.Material,
  accentMat: THREE.Material,
  standMat: THREE.Material
): THREE.Group {
  const group = new THREE.Group();

  // Studio display plinth
  const plinthGeo = new THREE.CylinderGeometry(0.95, 0.98, 0.08, 48);
  const plinth = new THREE.Mesh(plinthGeo, standMat);
  plinth.position.set(0, -0.52, 0);
  plinth.receiveShadow = true;
  group.add(plinth);

  // Sculpted outsole
  const soleGeo = new THREE.BoxGeometry(0.76, 0.18, 1.85);
  const sole = new THREE.Mesh(soleGeo, accentMat);
  sole.position.set(0, -0.36, 0);
  sole.castShadow = true;
  group.add(sole);

  // Upper body
  const upperGeo = new THREE.BoxGeometry(0.68, 0.42, 1.56);
  const upper = new THREE.Mesh(upperGeo, material);
  upper.position.set(0, -0.06, -0.05);
  upper.castShadow = true;
  group.add(upper);

  // Rounded toe box
  const toeGeo = new THREE.SphereGeometry(0.34, 24, 20);
  toeGeo.scale(1.0, 0.62, 1.35);
  const toe = new THREE.Mesh(toeGeo, material);
  toe.position.set(0, -0.14, 0.68);
  toe.castShadow = true;
  group.add(toe);

  // Heel collar
  const heelGeo = new THREE.CylinderGeometry(0.28, 0.32, 0.34, 24);
  const heel = new THREE.Mesh(heelGeo, accentMat);
  heel.position.set(0, 0.22, -0.54);
  group.add(heel);

  group.rotation.y = Math.PI / 5;
  return group;
}

export const Product3DViewer: React.FC<Product3DViewerProps> = ({
  modelType,
  colorHex,
  productCode,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [autoRotate, setAutoRotate] = useState(false);
  const [wireframe, setWireframe] = useState(false);

  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const meshGroupRef = useRef<THREE.Group | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#F2F2F0');

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 4.4);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.enableZoom = false; // Scroll is mapped to horizontal rotation below
    controls.minPolarAngle = Math.PI / 2; // Lock to horizontal rotation only
    controls.maxPolarAngle = Math.PI / 2;
    controls.minDistance = 2.4;
    controls.maxDistance = 7.0;
    controls.autoRotate = autoRotate;
    controls.autoRotateSpeed = 1.6;
    controlsRef.current = controls;

    // Studio Lighting
    const ambientLight = new THREE.AmbientLight('#ffffff', 0.9);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight('#ffffff', 1.7);
    keyLight.position.set(3, 5, 4);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#d8e2dc', 0.95);
    rimLight.position.set(-4, 2, -3);
    scene.add(rimLight);

    // Subtle architectural grid floor
    const gridHelper = new THREE.GridHelper(6, 16, '#d4d4d4', '#e5e5e5');
    gridHelper.position.y = -1.86;
    scene.add(gridHelper);

    // Materials
    const mainMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(colorHex),
      roughness: 0.78,
      metalness: 0.05,
      wireframe,
    });
    materialRef.current = mainMat;

    const accentMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(colorHex).offsetHSL(0, 0, -0.08),
      roughness: 0.85,
      metalness: 0.05,
      wireframe,
    });

    const mannequinMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#E2E0DA'),
      roughness: 0.65,
      metalness: 0.05,
    });

    const standMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#2A2A2A'),
      roughness: 0.3,
      metalness: 0.85,
    });

    let meshGroup: THREE.Group;
    if (modelType === 'tshirt') {
      meshGroup = buildTShirtMesh(mainMat, accentMat);
    } else if (modelType === 'bottoms') {
      meshGroup = buildBottomsMesh(mainMat, accentMat, mannequinMat, standMat);
    } else {
      meshGroup = buildShoeMesh(mainMat, accentMat, standMat);
    }
    meshGroupRef.current = meshGroup;
    scene.add(meshGroup);

    // Scroll-to-rotate horizontally only
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (!meshGroupRef.current) return;
      meshGroupRef.current.rotation.y += e.deltaY * 0.004;
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('wheel', handleWheel, { passive: false });

    let frameId = 0;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      domEl.removeEventListener('wheel', handleWheel);
      window.removeEventListener('resize', handleResize);
      controls.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [modelType]);

  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.color.set(colorHex);
    }
  }, [colorHex]);

  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.wireframe = wireframe;
    }
  }, [wireframe]);

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  const handleZoom = (delta: number) => {
    const cam = cameraRef.current;
    if (!cam) return;
    const nextZ = THREE.MathUtils.clamp(cam.position.z + delta, 2.5, 6.8);
    cam.position.z = nextZ;
  };

  return (
    <div className="relative w-full h-full min-h-[380px] md:min-h-[520px] bg-[#F2F2F0] border border-[#E5E5E5] overflow-hidden select-none">
      {/* Top HUD */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-[#0A0A0A] text-[#FAFAFA] px-3 py-1.5 text-[11px] font-mono tracking-widest uppercase">
        <Sparkles className="w-3.5 h-3.5" />
        <span>3D STUDIO // {productCode}</span>
      </div>

      {/* Interactive Controls */}
      <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <span className="text-[11px] font-mono uppercase tracking-wider text-[#555555] bg-[#FAFAFA]/90 px-2.5 py-1 border border-[#E0E0E0]">
          SCROLL OR DRAG TO ROTATE 360°
        </span>

        <div className="flex items-center gap-1.5 pointer-events-auto">
          <button
            type="button"
            onClick={() => handleZoom(-0.5)}
            title="Zoom in"
            className="p-1.5 bg-[#FAFAFA] text-[#0A0A0A] border border-[#D4D4D4] hover:border-[#0A0A0A] cursor-pointer"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => handleZoom(0.5)}
            title="Zoom out"
            className="p-1.5 bg-[#FAFAFA] text-[#0A0A0A] border border-[#D4D4D4] hover:border-[#0A0A0A] cursor-pointer"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider border transition-colors cursor-pointer ${
              autoRotate
                ? 'bg-[#0A0A0A] text-[#FAFAFA] border-[#0A0A0A]'
                : 'bg-[#FAFAFA] text-[#0A0A0A] border-[#D4D4D4] hover:border-[#0A0A0A]'
            }`}
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>AUTO</span>
          </button>

          <button
            type="button"
            onClick={() => setWireframe((v) => !v)}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider border transition-colors cursor-pointer ${
              wireframe
                ? 'bg-[#0A0A0A] text-[#FAFAFA] border-[#0A0A0A]'
                : 'bg-[#FAFAFA] text-[#0A0A0A] border-[#D4D4D4] hover:border-[#0A0A0A]'
            }`}
          >
            {wireframe ? <Box className="w-3.5 h-3.5" /> : <Grid3X3 className="w-3.5 h-3.5" />}
            <span>{wireframe ? 'SOLID' : 'MESH'}</span>
          </button>
        </div>
      </div>

      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
    </div>
  );
};
