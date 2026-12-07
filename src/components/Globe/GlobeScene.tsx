import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { decodeLandCoordinates } from "./landPoints";
import scaleLessLogo from "../../assets/icones/ScaleLess Logo.png";

const GLOBE_RADIUS = 1.665;
const GRID_RADIUS = 1.674;
const ATMOSPHERE_RADIUS = 1.715;
const MARKER_RADIUS = GLOBE_RADIUS * 1.012;
const MARKER_SIZE = 0.20;

function createLandGeometry() {
  const coordinates = decodeLandCoordinates();
  const positions = new Float32Array((coordinates.length / 2) * 3);

  for (let i = 0, j = 0; i < coordinates.length; i += 2, j += 3) {
    const longitude = THREE.MathUtils.degToRad(coordinates[i]);
    const latitude = THREE.MathUtils.degToRad(coordinates[i + 1]);
    const cosLatitude = Math.cos(latitude);

    positions[j] = GLOBE_RADIUS * cosLatitude * Math.sin(longitude);
    positions[j + 1] = GLOBE_RADIUS * Math.sin(latitude);
    positions[j + 2] = GLOBE_RADIUS * cosLatitude * Math.cos(longitude);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.computeBoundingSphere();

  return geometry;
}

function createGridGeometry() {
  const positions: number[] = [];
  const samples = 180;

  const addSegment = (a: THREE.Vector3, b: THREE.Vector3) => {
    positions.push(a.x, a.y, a.z, b.x, b.y, b.z);
  };

  for (let longitudeDeg = 0; longitudeDeg < 360; longitudeDeg += 15) {
    const longitude = THREE.MathUtils.degToRad(longitudeDeg);

    for (let i = 0; i < samples; i++) {
      const latA = -Math.PI / 2 + (i / samples) * Math.PI;
      const latB = -Math.PI / 2 + ((i + 1) / samples) * Math.PI;

      const a = new THREE.Vector3(
        GRID_RADIUS * Math.cos(latA) * Math.sin(longitude),
        GRID_RADIUS * Math.sin(latA),
        GRID_RADIUS * Math.cos(latA) * Math.cos(longitude)
      );

      const b = new THREE.Vector3(
        GRID_RADIUS * Math.cos(latB) * Math.sin(longitude),
        GRID_RADIUS * Math.sin(latB),
        GRID_RADIUS * Math.cos(latB) * Math.cos(longitude)
      );

      addSegment(a, b);
    }
  }

  for (let latitudeDeg = -75; latitudeDeg <= 75; latitudeDeg += 15) {
    const latitude = THREE.MathUtils.degToRad(latitudeDeg);

    for (let i = 0; i < samples; i++) {
      const lonA = (i / samples) * Math.PI * 2;
      const lonB = ((i + 1) / samples) * Math.PI * 2;

      const a = new THREE.Vector3(
        GRID_RADIUS * Math.cos(latitude) * Math.sin(lonA),
        GRID_RADIUS * Math.sin(latitude),
        GRID_RADIUS * Math.cos(latitude) * Math.cos(lonA)
      );

      const b = new THREE.Vector3(
        GRID_RADIUS * Math.cos(latitude) * Math.sin(lonB),
        GRID_RADIUS * Math.sin(latitude),
        GRID_RADIUS * Math.cos(latitude) * Math.cos(lonB)
      );

      addSegment(a, b);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
  );
  geometry.computeBoundingSphere();

  return geometry;
}

function latLonToVector3(lat: number, lon: number, radius: number) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);

  return new THREE.Vector3(
    -(radius * Math.sin(phi) * Math.cos(theta)),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

const shellVertexShader = `
  varying vec3 vNormalView;
  varying vec3 vViewPosition;
  varying vec3 vLocalPosition;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewPosition = mvPosition.xyz;
    vLocalPosition = position;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const shellFragmentShader = `
  uniform vec3 uShellColor;
  uniform vec3 uShellAccent;
  varying vec3 vNormalView;
  varying vec3 vViewPosition;
  varying vec3 vLocalPosition;

  void main() {
    vec3 viewDirection = normalize(-vViewPosition);
    float facing = max(dot(normalize(vNormalView), viewDirection), 0.0);
    float rim = pow(1.0 - facing, 2.6);
    float latitude = abs(normalize(vLocalPosition).y);
    vec3 baseColor = mix(uShellColor, uShellAccent, smoothstep(0.05, 0.95, latitude));
    vec3 color = baseColor * 0.48 + uShellAccent * rim * 0.28;
    float alpha = 0.04 + rim * 0.12;
    gl_FragColor = vec4(color, alpha);
  }
`;

const atmosphereVertexShader = `
  varying vec3 vNormalView;
  varying vec3 vViewPosition;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewPosition = mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const atmosphereFragmentShader = `
  uniform vec3 uAtmosphereColor;
  varying vec3 vNormalView;
  varying vec3 vViewPosition;

  void main() {
    vec3 viewDirection = normalize(-vViewPosition);
    float facing = max(dot(normalize(vNormalView), viewDirection), 0.0);
    float rim = pow(1.0 - facing, 3.0);
    float alpha = rim * 0.28;
    gl_FragColor = vec4(uAtmosphereColor, alpha);
  }
`;

const landVertexShader = `
  varying float vFacing;
  varying float vLatitude;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vec3 viewNormal = normalize(normalMatrix * normalize(position));
    vec3 viewDirection = normalize(-mvPosition.xyz);
    vFacing = dot(viewNormal, viewDirection);
    vLatitude = normalize(position).y;
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = 2.45;
  }
`;

const landFragmentShader = `
  uniform vec3 uLandColor;
  uniform vec3 uLandAccent;
  varying float vFacing;
  varying float vLatitude;

  void main() {
    vec2 centered = gl_PointCoord - vec2(0.5);
    float distanceToCenter = length(centered);
    float dotShape = 1.0 - smoothstep(0.28, 0.49, distanceToCenter);
    if (dotShape < 0.035) discard;

    float depthFade = mix(0.035, 0.96, smoothstep(-0.38, 0.7, vFacing));
    float latitudeLight = smoothstep(0.0, 0.95, abs(vLatitude));
    vec3 dotColor = mix(uLandColor, uLandAccent, latitudeLight * 0.48);
    float alpha = dotShape * depthFade * 0.94;
    gl_FragColor = vec4(dotColor, alpha);
  }
`;

const gridVertexShader = `
  varying float vFacing;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vec3 viewNormal = normalize(normalMatrix * normalize(position));
    vec3 viewDirection = normalize(-mvPosition.xyz);
    vFacing = dot(viewNormal, viewDirection);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const gridFragmentShader = `
  uniform vec3 uGridColor;
  varying float vFacing;

  void main() {
    float depthFade = mix(0.08, 0.4, smoothstep(-0.4, 0.72, vFacing));
    gl_FragColor = vec4(uGridColor, depthFade);
  }
`;

function loadSvgAsImage(svgMarkup: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const blob = new Blob([svgMarkup], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const img = new Image();

    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };

    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };

    img.src = url;
  });
}

async function makeIconTexture(svgMarkup: string) {
  const size = 128;
  const canvas = document.createElement("canvas");

  canvas.width = size;
  canvas.height = size;

  const ctx = canvas.getContext("2d");

  if (!ctx) {
    throw new Error("Não foi possível criar a textura do ícone.");
  }

  ctx.fillStyle = "#102f57";
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size * 0.46, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#3b82f6";
  ctx.lineWidth = size * 0.055;
  ctx.stroke();

  const img = await loadSvgAsImage(svgMarkup);

  ctx.drawImage(
    img,
    size * 0.22,
    size * 0.22,
    size * 0.56,
    size * 0.56
  );

  const texture = new THREE.CanvasTexture(canvas);

  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;

  return texture;
}

const iconSvgs = {
  database:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/></svg>',
  layers:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 2 7l10 5 10-5-10-5z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/></svg>',
  smartphone:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/></svg>',
  monitor:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/></svg>',
  robot:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="7" width="16" height="13" rx="3"/><path d="M12 3v4M9 3h6M2 12h2M20 12h2M8 12h.01M16 12h.01M9 16h6"/></svg>',
  palette:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 0 18h1.2a2 2 0 0 0 1.6-3.2 1.7 1.7 0 0 1 1.4-2.8H18a3 3 0 0 0 3-3c0-5-4-9-9-9Z"/><path d="M7.5 11h.01M9.5 7.5h.01M14.5 7.5h.01M17 11h.01"/></svg>',
  gear:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"/><path d="m19.4 15 .1.1 1.1.9-1.5 2.6-1.4-.5a7.8 7.8 0 0 1-1.5.9l-.3 1.5h-3l-.3-1.5a7.8 7.8 0 0 1-1.5-.9l-1.4.5-1.5-2.6 1.1-.9a7.5 7.5 0 0 1 0-1.8l-1.1-.9 1.5-2.6 1.4.5a7.8 7.8 0 0 1 1.5-.9l.3-1.5h3l.3 1.5a7.8 7.8 0 0 1 1.5.9l1.4-.5 1.5 2.6-1.1.9a7.5 7.5 0 0 1 0 1.8Z" transform="translate(-1 -1) scale(1.08)"/></svg>',
  shield:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></svg>',
};

type TechnologyLogo = {
  name: string;
  src: string;
};

type MessageDesign = {
  offset: [number, number, number];
  width: number;
  scale: number;
  distanceFactor: number;
  gap: number;
  padding: string;
  radius: number;
  titleSize: number;
  textSize: number;
  logoSize: number;
  logoGap: number;
  footerSpacing: number;
  technologies: TechnologyLogo[];
};

type MarkerIconProps = {
  position: THREE.Vector3;
  globeRef: React.RefObject<THREE.Group | null>;
  texture: THREE.Texture;
  title: string;
  description: string;
  message: MessageDesign;
};

function MarkerIcon({
  position,
  globeRef,
  texture,
  title,
  description,
  message,
}: MarkerIconProps) {
  const groupRef = useRef<THREE.Group>(null);
  const animRef = useRef(1);
  const [isHovered, setIsHovered] = useState(false);
  const [typedDescription, setTypedDescription] = useState("");

  const normalRef = useMemo(
    () => position.clone().normalize(),
    [position]
  );

  const worldPosRef = useMemo(() => new THREE.Vector3(), []);
  const worldNormalRef = useMemo(() => new THREE.Vector3(), []);
  const cameraDirRef = useMemo(() => new THREE.Vector3(), []);
  const quatRef = useMemo(() => new THREE.Quaternion(), []);
  const upRef = useMemo(() => new THREE.Vector3(0, 0, 1), []);

  const orientQuat = useMemo(
    () => new THREE.Quaternion().setFromUnitVectors(upRef, normalRef),
    [normalRef, upRef]
  );

  const { camera } = useThree();

  useEffect(() => {
    if (!isHovered) {
      setTypedDescription("");
      return;
    }

    setTypedDescription("");
    let characterIndex = 0;
    const typingTimer = window.setInterval(() => {
      characterIndex += 1;
      setTypedDescription(description.slice(0, characterIndex));

      if (characterIndex >= description.length) {
        window.clearInterval(typingTimer);
      }
    }, 19);

    return () => window.clearInterval(typingTimer);
  }, [isHovered, description]);

  useFrame((_, delta) => {
    const globe = globeRef.current;
    const group = groupRef.current;

    if (!globe || !group) return;

    worldPosRef.copy(position);
    globe.localToWorld(worldPosRef);

    globe.getWorldQuaternion(quatRef);
    worldNormalRef.copy(normalRef).applyQuaternion(quatRef).normalize();

    cameraDirRef.copy(camera.position).sub(worldPosRef).normalize();

    const facing = worldNormalRef.dot(cameraDirRef);
    const visible = facing > 0.05;
    const target = visible ? 1 : 0;
    const speed = Math.min(1, delta * 10);

    animRef.current += (target - animRef.current) * speed;

    group.scale.setScalar(MARKER_SIZE * animRef.current);
    group.visible = animRef.current > 0.01;

    if (!visible && isHovered) {
      setIsHovered(false);
    }
  });

  return (
    <group position={position} quaternion={orientQuat} renderOrder={5}>
      <group ref={groupRef}>
        <mesh
          renderOrder={5}
          onPointerOver={(event) => {
            event.stopPropagation();
            setIsHovered(true);
          }}
          onPointerOut={(event) => {
            event.stopPropagation();
            setIsHovered(false);
          }}
        >
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial
            map={texture}
            transparent
            depthWrite={false}
            depthTest={true}
            toneMapped={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      <Html
        position={message.offset}
        center
        distanceFactor={message.distanceFactor}
        zIndexRange={[100, 0]}
        style={{ pointerEvents: "none" }}
      >
        <div
          style={{
            position: "relative",
            width: `${message.width}px`,
            boxSizing: "border-box",
            padding: message.padding,
            borderRadius: `${message.radius}px`,
            border: "1px solid rgba(93, 157, 220, 0.42)",
            background: "rgba(7, 19, 35, 0.97)",
            boxShadow: "0 5px 16px rgba(0, 0, 0, 0.28), 0 0 10px rgba(54, 129, 208, 0.10)",
            backdropFilter: "blur(7px)",
            color: "#edf5ff",
            textAlign: "left",
            opacity: isHovered ? 1 : 0,
            visibility: isHovered ? "visible" : "hidden",
            transform: isHovered
              ? `translateY(calc(-100% - ${message.gap}px)) scale(${message.scale})`
              : `translateY(calc(-100% - ${Math.max(0, message.gap - 4)}px)) scale(${message.scale * 0.88})`,
            transformOrigin: "center bottom",
            transition:
              "opacity 130ms ease, transform 190ms cubic-bezier(0.2, 0.85, 0.25, 1), visibility 130ms ease",
            willChange: "opacity, transform",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: "50%",
              bottom: "-4px",
              width: "7px",
              height: "7px",
              background: "rgba(7, 19, 35, 0.99)",
              borderRight: "1px solid rgba(93, 157, 220, 0.42)",
              borderBottom: "1px solid rgba(93, 157, 220, 0.42)",
              transform: "translateX(-50%) rotate(45deg)",
            }}
          />
          <div
            style={{
              position: "relative",
              fontSize: `${message.titleSize}px`,
              fontWeight: 650,
              lineHeight: 1.25,
              letterSpacing: "0.12px",
              color: "#f5f9ff",
              marginBottom: "4px",
            }}
          >
            {title}
          </div>
          <div
            style={{
              position: "relative",
              minHeight: "18px",
              fontSize: `${message.textSize}px`,
              fontWeight: 400,
              lineHeight: 1.42,
              color: "rgba(205, 220, 239, 0.9)",
              overflowWrap: "break-word",
            }}
          >
            {typedDescription}
            {isHovered && typedDescription.length < description.length && (
              <span style={{ color: "#7dbbff", marginLeft: "1px" }}>▍</span>
            )}
          </div>
          {message.technologies.length > 0 && (
            <div
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                gap: `${message.logoGap}px`,
                marginTop: `${message.footerSpacing}px`,
                paddingTop: `${message.footerSpacing}px`,
                borderTop: "1px solid rgba(125, 187, 255, 0.16)",
                minHeight: `${message.logoSize}px`,
              }}
            >
              {message.technologies.map((technology) => (
                <img
                  key={`${technology.name}-${technology.src}`}
                  src={technology.src}
                  alt={technology.name}
                  title={technology.name}
                  loading="lazy"
                  draggable={false}
                  style={{
                    width: `${message.logoSize}px`,
                    height: `${message.logoSize}px`,
                    objectFit: "contain",
                    display: "block",
                    opacity: 0.92,
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </Html>
    </group>
  );
}

type NetworkConnection = {
  geometry: THREE.TubeGeometry;
  material: THREE.ShaderMaterial;
  start: THREE.Vector3;
  end: THREE.Vector3;
  startNormal: THREE.Vector3;
  endNormal: THREE.Vector3;
};

function AnimatedNetwork({
  connectionPairs,
  globeRef,
}: {
  connectionPairs: [THREE.Vector3, THREE.Vector3][];
  globeRef: React.RefObject<THREE.Group | null>;
}) {
  const { camera } = useThree();

  const connections = useMemo<NetworkConnection[]>(() => {
    return connectionPairs.map(([start, end], index) => {

      const midpoint = start
        .clone()
        .add(end)
        .multiplyScalar(0.5)
        .normalize()
        .multiplyScalar(GLOBE_RADIUS * 1.075);

      const curve = new THREE.QuadraticBezierCurve3(
        start.clone(),
        midpoint,
        end.clone()
      );

      const geometry = new THREE.TubeGeometry(curve, 120, 0.0105, 12, false);

      const material = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: index * 0.23 },
          uFade: { value: 1 },
        },
        vertexShader: `
          varying vec2 vUv;

          void main() {
            vUv = uv;
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            gl_Position = projectionMatrix * mvPosition;
          }
        `,
        fragmentShader: `
          uniform float uTime;
          uniform float uFade;

          varying vec2 vUv;

          void main() {
            float progress = fract(uTime * 0.22);

            float distanceToPulse = abs(vUv.x - progress);
            distanceToPulse = min(distanceToPulse, 1.0 - distanceToPulse);

            float pulse = exp(-pow(distanceToPulse * 35.0, 2.0));

            float secondaryPulse = exp(
              -pow(abs(distanceToPulse - 0.32) * 20.0, 2.0)
            );

            vec3 baseColor = vec3(0.025, 0.38, 0.95);
            vec3 glowColor = vec3(0.20, 0.85, 1.0);

            vec3 color = mix(baseColor, glowColor, pulse);
            color += glowColor * secondaryPulse * 0.65;
            color += glowColor * pulse * 0.65;

            float alpha = (0.58 + pulse * 0.42) * uFade;

            gl_FragColor = vec4(color, alpha);
          }
        `,
        transparent: true,
        depthWrite: false,
        depthTest: true,
        blending: THREE.AdditiveBlending,
        toneMapped: false,
      });

      return {
        geometry,
        material,
        start,
        end,
        startNormal: start.clone().normalize(),
        endNormal: end.clone().normalize(),
      };
    });
  }, [connectionPairs]);

  const worldStart = useMemo(() => new THREE.Vector3(), []);
  const worldEnd = useMemo(() => new THREE.Vector3(), []);
  const worldNormalStart = useMemo(() => new THREE.Vector3(), []);
  const worldNormalEnd = useMemo(() => new THREE.Vector3(), []);
  const cameraPosition = useMemo(() => new THREE.Vector3(), []);
  const cameraDirectionStart = useMemo(() => new THREE.Vector3(), []);
  const cameraDirectionEnd = useMemo(() => new THREE.Vector3(), []);
  const globeQuaternion = useMemo(() => new THREE.Quaternion(), []);

  useFrame((_, delta) => {
    const globe = globeRef.current;

    if (!globe) return;

    globe.getWorldQuaternion(globeQuaternion);
    camera.getWorldPosition(cameraPosition);

    connections.forEach((connection) => {
      connection.material.uniforms.uTime.value += delta;

      worldStart.copy(connection.start);
      worldEnd.copy(connection.end);

      globe.localToWorld(worldStart);
      globe.localToWorld(worldEnd);

      worldNormalStart
        .copy(connection.startNormal)
        .applyQuaternion(globeQuaternion)
        .normalize();

      worldNormalEnd
        .copy(connection.endNormal)
        .applyQuaternion(globeQuaternion)
        .normalize();

      cameraDirectionStart
        .copy(cameraPosition)
        .sub(worldStart)
        .normalize();

      cameraDirectionEnd
        .copy(cameraPosition)
        .sub(worldEnd)
        .normalize();

      const startFacing = worldNormalStart.dot(cameraDirectionStart);
      const endFacing = worldNormalEnd.dot(cameraDirectionEnd);

      const bothVisible = startFacing > 0.035 && endFacing > 0.035;
      const targetFade = bothVisible ? 1 : 0;

      connection.material.uniforms.uFade.value = THREE.MathUtils.damp(
        connection.material.uniforms.uFade.value,
        targetFade,
        bothVisible ? 5 : 14,
        delta
      );
    });
  });

  useEffect(() => {
    return () => {
      connections.forEach(({ geometry, material }) => {
        geometry.dispose();
        material.dispose();
      });
    };
  }, [connections]);

  return (
    <group>
      {connections.map(({ geometry, material }, index) => (
        <mesh
          key={index}
          geometry={geometry}
          material={material}
          renderOrder={4}
          frustumCulled={false}
        />
      ))}
    </group>
  );
}

function GlobeScene() {
  const globeRef = useRef<THREE.Group>(null);
  const draggingRef = useRef(false);

  const pointerRef = useRef({
    id: -1,
    x: 0,
    y: 0,
  });

  const { gl } = useThree();

  const [textures, setTextures] = useState<{
    database: THREE.Texture;
    layers: THREE.Texture;
    smartphone: THREE.Texture;
    monitor: THREE.Texture;
    robot: THREE.Texture;
    palette: THREE.Texture;
    gear: THREE.Texture;
    shield: THREE.Texture;
  } | null>(null);

  const landGeometry = useMemo(() => createLandGeometry(), []);
  const gridGeometry = useMemo(() => createGridGeometry(), []);

  useEffect(() => {
    let cancelled = false;

    Promise.all([
      makeIconTexture(iconSvgs.database),
      makeIconTexture(iconSvgs.layers),
      makeIconTexture(iconSvgs.smartphone),
      makeIconTexture(iconSvgs.monitor),
      makeIconTexture(iconSvgs.robot),
      makeIconTexture(iconSvgs.palette),
      makeIconTexture(iconSvgs.gear),
      makeIconTexture(iconSvgs.shield),
    ])
      .then(([database, layers, smartphone, monitor, robot, palette, gear, shield]) => {
        if (!cancelled) {
          setTextures({
            database,
            layers,
            smartphone,
            monitor,
            robot,
            palette,
            gear,
            shield,
          });
        } else {
          database.dispose();
          layers.dispose();
          smartphone.dispose();
          monitor.dispose();
          robot.dispose();
          palette.dispose();
          gear.dispose();
          shield.dispose();
        }
      })
      .catch((error) => {
        console.error("Erro ao carregar os ícones do globo:", error);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    return () => {
      textures?.database.dispose();
      textures?.layers.dispose();
      textures?.smartphone.dispose();
      textures?.monitor.dispose();
      textures?.robot.dispose();
      textures?.palette.dispose();
      textures?.gear.dispose();
      textures?.shield.dispose();
    };
  }, [textures]);

  const shellMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uShellColor: { value: new THREE.Color("#173d60") },
          uShellAccent: { value: new THREE.Color("#2c5a80") },
        },
        vertexShader: shellVertexShader,
        fragmentShader: shellFragmentShader,
        transparent: true,
        depthWrite: false,
        side: THREE.FrontSide,
        blending: THREE.NormalBlending,
      }),
    []
  );

  const atmosphereMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uAtmosphereColor: { value: new THREE.Color("#4a7fa8") },
        },
        vertexShader: atmosphereVertexShader,
        fragmentShader: atmosphereFragmentShader,
        transparent: true,
        depthWrite: false,
        side: THREE.FrontSide,
        blending: THREE.NormalBlending,
      }),
    []
  );

  const landMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uLandColor: { value: new THREE.Color("#1e3a8a") },
          uLandAccent: { value: new THREE.Color("#3b82f6") },
        },
        vertexShader: landVertexShader,
        fragmentShader: landFragmentShader,
        transparent: true,
        depthTest: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
      }),
    []
  );

  const gridMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uGridColor: { value: new THREE.Color("#315b7d") },
        },
        vertexShader: gridVertexShader,
        fragmentShader: gridFragmentShader,
        transparent: true,
        depthTest: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
      }),
    []
  );

  useEffect(() => {
    const canvas = gl.domElement;

    const previousCursor = canvas.style.cursor;
    const previousTouchAction = canvas.style.touchAction;

    canvas.style.cursor = "grab";
    canvas.style.touchAction = "pan-y";

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;

      draggingRef.current = true;

      pointerRef.current = {
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
      };

      canvas.style.cursor = "grabbing";
      canvas.setPointerCapture(event.pointerId);

      event.preventDefault();
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (
        !draggingRef.current ||
        pointerRef.current.id !== event.pointerId
      ) {
        return;
      }

      const deltaX = event.clientX - pointerRef.current.x;

      pointerRef.current.x = event.clientX;
      pointerRef.current.y = event.clientY;

      if (globeRef.current) {
        globeRef.current.rotation.y += deltaX * 0.006;
      }
    };

    const finishDrag = (event: PointerEvent) => {
      if (pointerRef.current.id !== event.pointerId) return;

      draggingRef.current = false;
      pointerRef.current.id = -1;

      canvas.style.cursor = "grab";

      if (canvas.hasPointerCapture(event.pointerId)) {
        canvas.releasePointerCapture(event.pointerId);
      }
    };

    canvas.addEventListener("pointerdown", handlePointerDown);
    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerup", finishDrag);
    canvas.addEventListener("pointercancel", finishDrag);
    canvas.addEventListener("lostpointercapture", finishDrag);

    return () => {
      canvas.removeEventListener("pointerdown", handlePointerDown);
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerup", finishDrag);
      canvas.removeEventListener("pointercancel", finishDrag);
      canvas.removeEventListener("lostpointercapture", finishDrag);

      canvas.style.cursor = previousCursor;
      canvas.style.touchAction = previousTouchAction;
    };
  }, [gl]);

  useFrame((_, delta) => {
    if (globeRef.current && !draggingRef.current) {
      globeRef.current.rotation.y += delta * 0.035;
    }
  });

  const markerPositions = useMemo(() => {
    if (!textures) return [];

    return [
      {
        id: "database",
        pos: latLonToVector3(40.235, -35.000, MARKER_RADIUS),
        texture: textures.database,
        title: "Banco de dados",
        description: "Dados organizados com segurança.",
        message: {
          offset: [0, 0, 0] as [number, number, number],
          width: 128,
          scale: 5,
          distanceFactor: 1,
          gap: 9,
          padding: "7px 8px 7px",
          radius: 9,
          titleSize: 8,
          textSize: 7.5,
          logoSize: 12,
          logoGap: 7,
          footerSpacing: 5,
          technologies: [
            { name: "Supabase", src: "https://cdn.simpleicons.org/supabase/3FCF8E" },
            { name: "MongoDB", src: "https://cdn.simpleicons.org/mongodb/47A248" },
            { name: "Redis", src: "https://cdn.simpleicons.org/redis/DC382D" },
            { name: "FireBase", src: "https://cdn.simpleicons.org/firebase/FFCA28" },
          ],
        },
      },
      {
        id: "layers",
        pos: latLonToVector3(10.550, -60.021, MARKER_RADIUS),
        texture: textures.layers,
        title: "Arquitetura de sistemas",
        description: "Estruturas escaláveis e integradas.",
        message: {
          offset: [0, 0, 0] as [number, number, number],
          width: 132,
          scale: 5,
          distanceFactor: 1,
          gap: 9,
          padding: "7px 8px 7px",
          radius: 9,
          titleSize: 8,
          textSize: 7.5,
          logoSize: 12,
          logoGap: 7,
          footerSpacing: 5,
          technologies: [
            { name: "GitHub", src: "https://cdn.simpleicons.org/github/FFFFFF" },
            { name: "Vercel", src: "https://cdn.simpleicons.org/vercel/FFFFFF" },
            { name: "Docker", src: "https://cdn.simpleicons.org/docker/2496ED" },
            { name: "PostGresSQL", src: "https://cdn.simpleicons.org/postgresql/00FFFF" },
          ],
        },
      },
      {
        id: "smartphone",
        pos: latLonToVector3(-7.000, -140.000, MARKER_RADIUS),
        texture: textures.smartphone,
        title: "Desenvolvimento mobile",
        description: "Apps modernos para dispositivos móveis.",
        message: {
          offset: [0, 0, 0] as [number, number, number],
          width: 128,
          scale: 5,
          distanceFactor: 1,
          gap: 9,
          padding: "7px 8px 7px",
          radius: 9,
          titleSize: 8,
          textSize: 7.5,
          logoSize: 12,
          logoGap: 7,
          footerSpacing: 5,
          technologies: [
            { name: "Flutter", src: "https://cdn.simpleicons.org/flutter/02569B" },
            { name: "Kotlin", src: "https://cdn.simpleicons.org/kotlin/7F52FF" },
            { name: "Android", src: "https://cdn.simpleicons.org/android/3DDC84" },
            { name: "Apple", src: "https://cdn.simpleicons.org/apple/FFFFFF" },
          ],
        },
      },
      {
        id: "monitor",
        pos: latLonToVector3(20.047, -90.021, MARKER_RADIUS),
        texture: textures.monitor,
        title: "Desenvolvimento web",
        description: "Plataformas rápidas e responsivas.",
        message: {
          offset: [0, 0, 0] as [number, number, number],
          width: 128,
          scale: 5,
          distanceFactor: 1,
          gap: 9,
          padding: "7px 8px 7px",
          radius: 9,
          titleSize: 8,
          textSize: 7.5,
          logoSize: 12,
          logoGap: 7,
          footerSpacing: 5,
          technologies: [
            { name: "React", src: "https://cdn.simpleicons.org/react/61DAFB" },
            { name: "Next.js", src: "https://cdn.simpleicons.org/node.js/5FA04E" },
            { name: "TypeScript", src: "https://cdn.simpleicons.org/typescript/3178C6" },
            { name: "JavaScript", src: "https://cdn.simpleicons.org/javascript/F7DF1E" },
          ],
        },
      },
      {
        id: "robot",
        pos: latLonToVector3(40.0, -200.000, MARKER_RADIUS),
        texture: textures.robot,
        title: "Inteligência artificial",
        description: "IA aplicada à automação inteligente.",
        message: {
          offset: [0, 0, 0] as [number, number, number],
          width: 130,
          scale: 5,
          distanceFactor: 1,
          gap: 9,
          padding: "7px 8px 7px",
          radius: 9,
          titleSize: 8,
          textSize: 7.5,
          logoSize: 12,
          logoGap: 7,
          footerSpacing: 5,
          technologies: [
            { name: "Python", src: "https://cdn.simpleicons.org/python/FFDE21" },
            { name: "TensorFlow", src: "https://cdn.simpleicons.org/tensorflow/FF6F00" },
            { name: "Claude", src: "https://cdn.simpleicons.org/claude/FF6F00" },
            { name: "DeepSeek", src: "https://cdn.simpleicons.org/deepseek/5786FE" },
          ],
        },
      },
      {
        id: "gear",
        pos: latLonToVector3(15.0, -180.0, MARKER_RADIUS),
        texture: textures.gear,
        title: "Automação",
        description: "Processos e integrações automatizados.",
        message: {
          offset: [0, 0, 0] as [number, number, number],
          width: 128,
          scale: 5,
          distanceFactor: 1,
          gap: 9,
          padding: "7px 8px 7px",
          radius: 9,
          titleSize: 8,
          textSize: 7.5,
          logoSize: 12,
          logoGap: 7,
          footerSpacing: 5,
          technologies: [
            { name: "n8n", src: "https://cdn.simpleicons.org/n8n/EA4B71" },
            { name: "Python", src: "https://cdn.simpleicons.org/python/FFDE21" },
            { name: "Docker", src: "https://cdn.simpleicons.org/docker/2496ED" },
            { name: "ScaleLess", src: scaleLessLogo },
          ],
        },
      },
      {
        id: "shield",
        pos: latLonToVector3(5.0, -160.0, MARKER_RADIUS),
        texture: textures.shield,
        title: "Segurança digital",
        description: "Proteção para sistemas e dados.",
        message: {
          offset: [0, 0, 0] as [number, number, number],
          width: 128,
          scale: 5,
          distanceFactor: 1,
          gap: 9,
          padding: "7px 8px 7px",
          radius: 9,
          titleSize: 8,
          textSize: 7.5,
          logoSize: 12,
          logoGap: 7,
          footerSpacing: 5,
          technologies: [
            { name: "Cloudflare", src: "https://cdn.simpleicons.org/cloudflare/F38020" },
            { name: "Rust", src: "https://cdn.simpleicons.org/rust/EB5424" },
            { name: "Auth0", src: "https://cdn.simpleicons.org/auth0/EB5424" },
            { name: "Snyk", src: "https://cdn.simpleicons.org/snyk/A855F7" },
          ],
        },
      },
      {
        id: "palette",
        pos: latLonToVector3(40.0, -180.0, MARKER_RADIUS),
        texture: textures.palette,
        title: "Design e experiência",
        description: "Design visual e interfaces intuitivas.",
        message: {
          offset: [0, 0, 0] as [number, number, number],
          width: 130,
          scale: 5,
          distanceFactor: 1,
          gap: 9,
          padding: "7px 8px 7px",
          radius: 9,
          titleSize: 8,
          textSize: 7.5,
          logoSize: 12,
          logoGap: 7,
          footerSpacing: 5,
          technologies: [
            { name: "Excalidraw", src: "https://cdn.simpleicons.org/excalidraw/6965DB" },
            { name: "Figma", src: "https://cdn.simpleicons.org/figma/F24E1E" },
            { name: "CSS", src: "https://cdn.simpleicons.org/css/ADD8E6" },
            { name: "Tailwind CSS", src: "https://cdn.simpleicons.org/tailwindcss/06B6D4" },
          ],
        },
      },
    ];
  }, [textures]);

  const connectionPairs = useMemo<[THREE.Vector3, THREE.Vector3][]>(() => {
    const markerMap = new Map(
      markerPositions.map((marker) => [marker.id, marker.pos] as const)
    );

    const pairIds: [string, string][] = [
      ["database", "layers"],
      ["layers", "smartphone"],
      ["smartphone", "monitor"],
      ["monitor", "database"],
      ["robot", "gear"],
      ["shield", "palette"],
    ];

    return pairIds.flatMap(([startId, endId]) => {
      const start = markerMap.get(startId);
      const end = markerMap.get(endId);
      return start && end ? [[start, end] as [THREE.Vector3, THREE.Vector3]] : [];
    });
  }, [markerPositions]);

  return (
    <group
      ref={globeRef}
      rotation={[0.35, -0.85, 0]}
      scale={1.28}
    >
      <mesh renderOrder={-2}>
        <sphereGeometry args={[GLOBE_RADIUS * 0.995, 96, 96]} />
        <primitive object={shellMaterial} attach="material" />
      </mesh>

      <mesh renderOrder={-1}>
        <sphereGeometry args={[ATMOSPHERE_RADIUS, 96, 96]} />
        <primitive object={atmosphereMaterial} attach="material" />
      </mesh>

      <lineSegments
        geometry={gridGeometry}
        material={gridMaterial}
        frustumCulled={false}
        renderOrder={1}
      />

      <points
        geometry={landGeometry}
        material={landMaterial}
        frustumCulled={false}
        renderOrder={2}
      />

      {markerPositions.length > 0 && (
        <AnimatedNetwork
          connectionPairs={connectionPairs}
          globeRef={globeRef}
        />
      )}

      {markerPositions.map((marker) => (
        <MarkerIcon
          key={marker.id}
          position={marker.pos}
          globeRef={globeRef}
          texture={marker.texture}
          title={marker.title}
          description={marker.description}
          message={marker.message}
        />
      ))}

      <mesh rotation={[0.92, 0.12, -0.32]} renderOrder={3}>
        <torusGeometry args={[1.78, 0.0032, 5, 260]} />
        <meshBasicMaterial
          color="#315b7d"
          transparent
          opacity={0.13}
          depthWrite={false}
          blending={THREE.NormalBlending}
        />
      </mesh>

      <mesh rotation={[0.92, 0.12, -0.32]} renderOrder={3}>
        <torusGeometry args={[1.81, 0.0018, 4, 220, Math.PI * 0.72]} />
        <meshBasicMaterial
          color="#6f8fa9"
          transparent
          opacity={0.24}
          depthWrite={false}
          blending={THREE.NormalBlending}
        />
      </mesh>
    </group>
  );
}

export default GlobeScene;