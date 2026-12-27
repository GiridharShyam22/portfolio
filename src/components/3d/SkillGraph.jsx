import React, { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, Line, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import {
  SiPython, SiJavascript, SiTypescript, SiTensorflow, SiKeras,
  SiOpencv, SiScikitlearn, SiPandas, SiNumpy,
  SiReact, SiNextdotjs, SiVite, SiTailwindcss, SiHtml5,
  SiNodedotjs, SiExpress, SiFastapi, SiFlask,
  SiPostgresql, SiSupabase, SiMongodb, SiSqlite,
  SiGit, SiGithub, SiVercel, SiRender, SiGoogle
} from 'react-icons/si';

const SKILLS = [
  { name: 'Python', icon: SiPython },
  { name: 'JavaScript', icon: SiJavascript },
  { name: 'TypeScript', icon: SiTypescript },
  { name: 'Google ADK', icon: SiGoogle },
  { name: 'TensorFlow', icon: SiTensorflow },
  { name: 'Keras', icon: SiKeras },
  { name: 'Scikit-learn', icon: SiScikitlearn },
  { name: 'OpenCV', icon: SiOpencv },
  { name: 'Pandas', icon: SiPandas },
  { name: 'NumPy', icon: SiNumpy },
  { name: 'React.js', icon: SiReact },
  { name: 'Next.js', icon: SiNextdotjs },
  { name: 'Vite', icon: SiVite },
  { name: 'HTML5', icon: SiHtml5 },
  { name: 'Tailwind CSS', icon: SiTailwindcss },
  { name: 'FastAPI', icon: SiFastapi },
  { name: 'Flask', icon: SiFlask },
  { name: 'Node.js', icon: SiNodedotjs },
  { name: 'Express.js', icon: SiExpress },
  { name: 'PostgreSQL', icon: SiPostgresql },
  { name: 'Supabase', icon: SiSupabase },
  { name: 'MongoDB', icon: SiMongodb },
  { name: 'SQLite', icon: SiSqlite },
  { name: 'Git', icon: SiGit },
  { name: 'GitHub', icon: SiGithub },
  { name: 'Vercel', icon: SiVercel },
  { name: 'Render', icon: SiRender }
];

function Node({ position, skill }) {
  const [hovered, setHovered] = useState(false);
  const Icon = skill.icon;
  
  return (
    <group position={position}>
      <mesh
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[hovered ? 0.3 : 0.16, 16, 16]} />
        <meshBasicMaterial color={hovered ? '#141923' : '#647087'} />
      </mesh>

      {/* Subtle halo */}
      <mesh>
        <sphereGeometry args={[hovered ? 0.48 : 0.26, 16, 16]} />
        <meshBasicMaterial color={hovered ? '#141923' : '#95A0B5'} transparent opacity={hovered ? 0.22 : 0.18} />
      </mesh>

      <Html
        position={[0, 0.45, 0]}
        center
        className={`transition-opacity duration-200 pointer-events-none ${hovered ? 'opacity-100' : 'opacity-0'}`}
        zIndexRange={[100, 0]}
      >
        <div
          className="flex flex-col items-center px-3 py-2 backdrop-blur-md shadow-lg"
          style={{
            background: 'rgba(255, 255, 255, 0.96)',
            border: '1px solid rgba(20, 25, 35, 0.14)',
            borderRadius: '14px',
          }}
        >
          <Icon size={20} className="text-[#141923] mb-1" />
          <span className="text-[#141923] text-xs font-medium whitespace-nowrap">{skill.name}</span>
        </div>
      </Html>
    </group>
  );
}

function Network() {
  const groupRef = useRef();
  const { mouse, viewport } = useThree();
  
  // Generate stable random positions on a sphere
  const nodes = useMemo(() => {
    return SKILLS.map((skill, i) => {
      const phi = Math.acos(-1 + (2 * i) / SKILLS.length);
      const theta = Math.sqrt(SKILLS.length * Math.PI) * phi;
      // Multiply by radius (3.5)
      const r = 3.5;
      const x = r * Math.cos(theta) * Math.sin(phi);
      const y = r * Math.sin(theta) * Math.sin(phi);
      const z = r * Math.cos(phi);
      return { position: new THREE.Vector3(x, y, z), skill };
    });
  }, []);

  // Generate lines between nodes that are close to each other
  const lines = useMemo(() => {
    const connections = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dist = nodes[i].position.distanceTo(nodes[j].position);
        if (dist < 4.5) { // Connection threshold
          connections.push([nodes[i].position, nodes[j].position]);
        }
      }
    }
    return connections;
  }, [nodes]);

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Auto-rotation
      groupRef.current.rotation.y += delta * 0.1;
      groupRef.current.rotation.x += delta * 0.05;
      
      // Interactive mouse follow (subtle)
      const targetX = (mouse.x * viewport.width) / 20;
      const targetY = (mouse.y * viewport.height) / 20;
      
      groupRef.current.position.x += (targetX - groupRef.current.position.x) * 0.05;
      groupRef.current.position.y += (targetY - groupRef.current.position.y) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {lines.map((line, i) => (
        <Line
          key={i}
          points={line}
          color="#C2CBD9"
          lineWidth={1}
          transparent
          opacity={0.75}
        />
      ))}
      {nodes.map((node, i) => (
        <Node key={i} position={node.position} skill={node.skill} />
      ))}
    </group>
  );
}

export default function SkillGraph() {
  return (
    <div className="w-full h-[360px] md:h-[420px] cursor-grab active:cursor-grabbing rounded-[20px] overflow-hidden bg-[#F5F7FA]">
      <Canvas camera={{ position: [0, 0, 8.2], fov: 56 }}>
        <fog attach="fog" args={['#F5F7FA', 6, 16]} />
        <Network />
        <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.5} />
      </Canvas>
    </div>
  );
}
