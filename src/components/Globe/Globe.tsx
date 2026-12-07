import { useEffect, useState } from "react";
import {
  Activity,
  LockKeyhole,
  Network,
  Radio,
  ShieldCheck,
} from "lucide-react";
import { Canvas } from "@react-three/fiber";
import GlobeScene from "./GlobeScene";
import "./Globe.css";

const messages = [
  {
    type: "SECURITY EVENT",
    title: "Integrity check initialized",
    detail: "LOCAL ENVIRONMENT / CHECK",
    icon: ShieldCheck,
  },
  {
    type: "BEHAVIOR ANALYSIS",
    title: "Pattern inspection started",
    detail: "ANALYSIS / RUNNING",
    icon: Activity,
  },
  {
    type: "PROTECTION LAYER",
    title: "Internal channel isolated",
    detail: "LOCAL CONTEXT / ISOLATED",
    icon: LockKeyhole,
  },
  {
    type: "SECURITY EVENT",
    title: "Potential risk identified",
    detail: "RISK ANALYSIS / SIMULATED",
    icon: ShieldCheck,
  },
  {
    type: "NETWORK SIGNAL",
    title: "Connection node detected",
    detail: "DELTA NETWORK / NODE ACTIVE",
    icon: Radio,
  },
  {
    type: "SYSTEM MONITOR",
    title: "Network topology updated",
    detail: "GLOBAL ROUTE / SYNCHRONIZED",
    icon: Network,
  },
  {
    type: "THREAT INTELLIGENCE",
    title: "Anomaly scan in progress",
    detail: "SIGNAL ANALYSIS / ACTIVE",
    icon: Activity,
  },
];

function Globe() {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setMessageIndex((current) => (current + 1) % messages.length);
    }, 5200);

    return () => window.clearInterval(interval);
  }, []);

  const currentMessage = messages[messageIndex];
  const MessageIcon = currentMessage.icon;

  return (
    <div className="globe-container">
      <div className="globe-aura" />
      <Canvas
        camera={{ position: [0, 0, 6.4], fov: 38 }}
        dpr={[1, 1.75]}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        }}
      >
        <GlobeScene />
      </Canvas>

      <div className="globe-message" key={messageIndex}>
        <div className="globe-message-header">
          <MessageIcon size={14} />
          <span>{currentMessage.type}</span>
          <span className="globe-message-live">LIVE</span>
        </div>
        <div className="globe-message-title">{currentMessage.title}</div>
        <div className="globe-message-detail">
          <span className="globe-message-dot" />
          {currentMessage.detail}
        </div>
        <div className="globe-message-progress" />
      </div>

      <div className="globe-coordinate">DELTA NETWORK / 001</div>
      <div className="globe-hint">
        <span className="globe-hint-dot" />
        DRAG TO ROTATE
        <span className="globe-hint-divider">/</span>
        GLOBAL NETWORK
      </div>
    </div>
  );
}

export default Globe;