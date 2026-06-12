'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Float, Sparkles, Grid, Text, Html, Line } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import { useRef, useMemo } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

function CameraRig() {
  const { camera } = useThree()
  
  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add("(min-width: 1025px)", () => {
      // Unified timeline mapped to the overall scroll height (950vh) of the main layout container
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: "main",
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        }
      })

      // Hero section (0 to 2): camera zooms forward from z: 12 to z: -10, and aligns x rotation to 0
      tl.to(camera.position, { z: -10, y: 0, ease: "power1.inOut", duration: 2 }, 0)
      tl.to(camera.rotation, { x: 0, ease: "power1.inOut", duration: 2 }, 0)

      // About (2 to 4) & Skills (4 to 6): camera remains static at x: 0, z: -10

      // Transition into Projects (6 to 7): camera pans right to x: 15
      tl.to(camera.position, { x: 15, ease: "power1.inOut", duration: 1 }, 6)

      // Projects (7 to 8.5): camera remains static at x: 15

      // Transition into Contact (8.5 to 9.5): camera pans right to x: 30
      tl.to(camera.position, { x: 30, ease: "power1.inOut", duration: 1 }, 8.5)
    })

    mm.add("(max-width: 1024px)", () => {
      // On mobile, transition the camera x/z position based on sections coming into view
      // Hero to About
      gsap.to(camera.position, {
        scrollTrigger: {
          trigger: "#about-section",
          start: "top bottom",
          end: "top center",
          scrub: true,
        },
        z: -8,
        y: 0,
      })

      // About to Projects
      gsap.to(camera.position, {
        scrollTrigger: {
          trigger: "#projects-section",
          start: "top bottom",
          end: "top center",
          scrub: true,
        },
        x: 15,
        z: -12,
      })

      // Projects to Contact
      gsap.to(camera.position, {
        scrollTrigger: {
          trigger: "#contact-section",
          start: "top bottom",
          end: "top center",
          scrub: true,
        },
        x: 30,
        z: -12,
      })
    })

    return () => mm.revert()
  }, { dependencies: [camera] })

  return null
}

function DataSphere() {
  const groupRef = useRef<THREE.Group>(null)
  const sphereRef = useRef<THREE.Group>(null)
  const codeRingsRef = useRef<THREE.Group>(null)

  const wireframeGeo = useMemo(() => new THREE.IcosahedronGeometry(2.38, 4), [])

  const codeSnippets = useMemo(() => {
    const lines = [
      "import React, { useState, useEffect } from 'react';",
      "const fetchData = async () => { const res = await fetch('/api/data');",
      "export default function App() { return <div className='app'>",
      "SELECT * FROM users WHERE active = true;",
      "git commit -m 'Initial commit'",
      "npm install @react-three/fiber",
      "router.post('/login', authController.login);",
      "const [state, dispatch] = useReducer(reducer, initialState);",
      "function renderSphere(data) { return data.map(n => n * 2); }",
      "if (res.ok) { setData(await res.json()); }",
      "console.log('Rendering DataSphere...');",
      "module.exports = { extend: ['eslint:recommended'] };"
    ]
    return Array.from({ length: 6 }).map(() => ({
      text: lines[Math.floor(Math.random() * lines.length)],
      y: (Math.random() - 0.5) * 3.6,
      angle: Math.random() * Math.PI * 2,
      radius: 2.45 + Math.random() * 0.15,
      opacity: 0.2 + Math.random() * 0.5,
      fontSize: 0.08 + Math.random() * 0.06
    }))
  }, [])

  useFrame((state, delta) => {
    if (sphereRef.current) {
      sphereRef.current.rotation.y += delta * 0.05
      sphereRef.current.rotation.x += delta * 0.02
    }
    if (codeRingsRef.current) {
      codeRingsRef.current.rotation.y -= delta * 0.08
    }
  })

  useGSAP(() => {
    if (groupRef.current) {
      gsap.from(groupRef.current.scale, {
        x: 0, y: 0, z: 0,
        duration: 2.5,
        ease: "power3.out"
      })
    }
  })

  return (
    <group ref={groupRef} position={[5, 0, -3]}>
      {/* Background Grids (toned down) */}
      <group position={[0, 0, -5]}>
        <Grid fadeDistance={12} cellColor="#1e293b" sectionColor="#334155" sectionSize={3} cellSize={0.5} cellThickness={0.5} sectionThickness={1} rotation={[Math.PI / 2, 0, 0]} />
      </group>
      <Grid fadeDistance={15} cellColor="#1e293b" sectionColor="#334155" sectionSize={3} cellSize={0.5} cellThickness={0.5} sectionThickness={1} position={[0, -5, 0]} />

      {/* Main Core (Scaled up) */}
      <group scale={1.3}>
        <group ref={sphereRef}>
          {/* Transparent Glass Sphere */}
          <mesh>
          <sphereGeometry args={[2.3, 32, 32]} />
          <meshPhysicalMaterial 
            color="#38bdf8" 
            transmission={0.95} 
            opacity={0.15} 
            transparent={true} 
            metalness={0.1} 
            roughness={0.1} 
            ior={1.2} 
            thickness={0.5} 
          />
        </mesh>

        {/* Internal Architecture Graph */}
        <InnerGraph />

        {/* Wireframe Scaffolding */}
        <mesh geometry={wireframeGeo}>
          <meshBasicMaterial color="#38bdf8" wireframe={true} transparent opacity={0.15} />
        </mesh>
        <points geometry={wireframeGeo}>
          <pointsMaterial size={0.03} color="#bae6fd" transparent opacity={0.6} sizeAttenuation={true} />
        </points>

        {/* Lens / Target at the front */}
        <group position={[0, 0, 2.31]}>
          <mesh>
            <circleGeometry args={[0.15, 32]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
          </mesh>
          {[0.25, 0.35, 0.45, 0.5, 0.6, 0.7, 0.8, 0.9].map((r, i) => (
             <mesh key={i}>
                <ringGeometry args={[r, r + (i%2===0 ? 0.02 : 0.01), 64]} />
                <meshBasicMaterial color="#38bdf8" transparent opacity={0.7 - i * 0.05} />
             </mesh>
          ))}
        </group>
      </group>

      {/* Code Rings */}
      <group ref={codeRingsRef}>
        {codeSnippets.map((item, i) => (
          <Text
            key={i}
            position={[
              Math.cos(item.angle) * item.radius,
              item.y,
              Math.sin(item.angle) * item.radius
            ]}
            rotation={[0, -item.angle + Math.PI / 2, 0]}
            fontSize={item.fontSize}
            color="#bae6fd"
            anchorX="center"
            anchorY="middle"
            fillOpacity={item.opacity}
          >
            {item.text}
          </Text>
        ))}
      </group>
      </group>

      {/* Floating Tooltips */}
      <FloatingTooltip 
        position={[-3.5, 2, 1.5]} 
        target={[-1.8, 1, 0.5]} 
        lines={["git merge main", "import React from 'react'"]}
      />
      <FloatingTooltip 
        position={[3.5, -1.5, 1.5]} 
        target={[1.8, -0.5, 1]} 
        lines={["npm install @reduxjs/toolkit", "export const store ="]}
      />
      <FloatingTooltip 
        position={[4, 1.5, 0.5]} 
        target={[1.8, 1, 0]} 
        lines={["fetch('/api/v1/users')", "  .then(res => res.json())"]}
      />

      {/* Small Data Graphs */}
      <FloatingGraph 
        position={[2.5, 0.5, -1.5]} 
        target={[1.6, 0.2, -0.5]} 
      />
      <FloatingGraph 
        position={[-3, -0.5, 1.5]} 
        target={[-1.5, -0.2, 0.8]} 
        isLineChart 
      />

      {/* A floating glass pyramid from the image */}
      <Float speed={2} rotationIntensity={3} floatIntensity={2} position={[-3, -2, 1]}>
        <group>
          <mesh>
            <tetrahedronGeometry args={[0.9]} />
            <meshPhysicalMaterial color="#000000" transmission={0.9} opacity={1} metalness={0.8} roughness={0.1} ior={2.5} thickness={0.5} transparent={true} />
          </mesh>
          <lineSegments>
            <edgesGeometry args={[new THREE.TetrahedronGeometry(0.9)]} />
            <lineBasicMaterial color="#38bdf8" toneMapped={false} transparent opacity={0.6} />
          </lineSegments>
        </group>
      </Float>

      <Sparkles count={50} scale={10} size={1.5} speed={0.2} opacity={0.2} color="#38bdf8" />
    </group>
  )
}

function InnerGraph() {
  const ref = useRef<THREE.Group>(null)
  
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.2
      ref.current.rotation.x += delta * 0.1
    }
  })

  return (
    <group ref={ref} scale={2.0}>
      {/* React Icon (Center) */}
      <group position={[0, 0, 0]}>
        <mesh><sphereGeometry args={[0.08, 16, 16]} /><meshBasicMaterial color="#61dafb" /></mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.3, 0.015, 16, 100]} /><meshBasicMaterial color="#61dafb" /></mesh>
        <mesh rotation={[Math.PI / 2, 0, Math.PI / 3]}><torusGeometry args={[0.3, 0.015, 16, 100]} /><meshBasicMaterial color="#61dafb" /></mesh>
        <mesh rotation={[Math.PI / 2, 0, -Math.PI / 3]}><torusGeometry args={[0.3, 0.015, 16, 100]} /><meshBasicMaterial color="#61dafb" /></mesh>
      </group>

      {/* TypeScript Icon (Top Right) */}
      <group position={[0.7, 0.5, 0.2]}>
        <mesh><boxGeometry args={[0.3, 0.3, 0.05]} /><meshPhysicalMaterial color="#3178c6" emissive="#3178c6" emissiveIntensity={0.5} /></mesh>
        <Text position={[0, 0, 0.03]} fontSize={0.15} color="white">TS</Text>
      </group>

      {/* Node.js Icon (Bottom Left) */}
      <group position={[-0.6, -0.6, 0.3]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.2, 0.2, 0.05, 6]} />
          <meshPhysicalMaterial color="#339933" emissive="#339933" emissiveIntensity={0.5} />
        </mesh>
        <Text position={[0, 0, 0.05]} fontSize={0.1} color="white">Node</Text>
      </group>

      {/* SQL Icon (Bottom Right) */}
      <group position={[0.6, -0.5, -0.4]}>
        <mesh position={[0, 0.1, 0]}><cylinderGeometry args={[0.15, 0.15, 0.08, 16]} /><meshPhysicalMaterial color="#00758F" emissive="#00758F" emissiveIntensity={0.5} /></mesh>
        <mesh position={[0, 0, 0]}><cylinderGeometry args={[0.15, 0.15, 0.08, 16]} /><meshPhysicalMaterial color="#00758F" emissive="#00758F" emissiveIntensity={0.5} /></mesh>
        <mesh position={[0, -0.1, 0]}><cylinderGeometry args={[0.15, 0.15, 0.08, 16]} /><meshPhysicalMaterial color="#00758F" emissive="#00758F" emissiveIntensity={0.5} /></mesh>
        <Text position={[0, -0.25, 0]} fontSize={0.1} color="#00758F">SQL</Text>
      </group>

      {/* Redux Icon (Top Left) */}
      <group position={[-0.7, 0.5, -0.2]}>
        <mesh><octahedronGeometry args={[0.2, 0]} /><meshPhysicalMaterial color="#764abc" emissive="#764abc" emissiveIntensity={0.8} wireframe/></mesh>
        <mesh><octahedronGeometry args={[0.1, 0]} /><meshPhysicalMaterial color="#764abc" emissive="#764abc" emissiveIntensity={0.8} /></mesh>
        <Text position={[0, -0.25, 0]} fontSize={0.1} color="#764abc">Redux</Text>
      </group>

      {/* Faint Connecting Lines */}
      <Line points={[[0,0,0], [0.7, 0.5, 0.2]]} color="#bae6fd" transparent opacity={0.2} lineWidth={1}/>
      <Line points={[[0,0,0], [-0.6, -0.6, 0.3]]} color="#bae6fd" transparent opacity={0.2} lineWidth={1}/>
      <Line points={[[0,0,0], [0.6, -0.5, -0.4]]} color="#bae6fd" transparent opacity={0.2} lineWidth={1}/>
      <Line points={[[0,0,0], [-0.7, 0.5, -0.2]]} color="#bae6fd" transparent opacity={0.2} lineWidth={1}/>
    </group>
  )
}

function FloatingTooltip({ position, target, lines }: { position: [number, number, number], target: [number, number, number], lines: string[] }) {
  return (
    <group>
      {/* Connecting Line */}
      <Line
        points={[target, position]}
        color="#38bdf8"
        lineWidth={1}
        transparent
        opacity={0.3}
      />
      {/* Target Node */}
      <mesh position={target}>
        <sphereGeometry args={[0.03, 16, 16]} />
        <meshBasicMaterial color="#38bdf8" />
      </mesh>
      {/* HTML Panel */}
      <Html position={position} center transform={true} scale={0.4}>
        <div style={{
          background: 'rgba(10, 15, 25, 0.9)',
          border: '1px solid rgba(56, 189, 248, 0.4)',
          borderRadius: '4px',
          padding: '6px 10px',
          color: '#f8fafc',
          fontFamily: 'monospace',
          fontSize: '14px',
          whiteSpace: 'nowrap',
          boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
          pointerEvents: 'none',
          userSelect: 'none'
        }}>
          {lines.map((line, idx) => (
            <div key={idx} style={{ marginBottom: idx === lines.length - 1 ? 0 : '4px' }}>
              {line}
            </div>
          ))}
        </div>
      </Html>
    </group>
  )
}

function FloatingGraph({ position, target, isLineChart = false }: { position: [number, number, number], target: [number, number, number], isLineChart?: boolean }) {
  return (
    <group>
      <Line points={[target, position]} color="#38bdf8" lineWidth={1} transparent opacity={0.3} />
      <mesh position={target}>
        <sphereGeometry args={[0.03, 16, 16]} />
        <meshBasicMaterial color="#38bdf8" />
      </mesh>
      <Html position={position} center transform={true} scale={0.35}>
        <div style={{
          background: 'rgba(10, 15, 25, 0.9)',
          border: '1px solid rgba(56, 189, 248, 0.4)',
          borderRadius: '4px',
          padding: '6px',
          width: '70px',
          height: '40px',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
          pointerEvents: 'none',
        }}>
          {isLineChart ? (
            <svg width="100%" height="100%" viewBox="0 0 100 40" preserveAspectRatio="none">
              <polyline points="0,35 20,15 40,25 60,5 80,20 100,0" fill="none" stroke="#38bdf8" strokeWidth="2" />
              <polyline points="0,40 20,25 40,35 60,15 80,30 100,10" fill="none" stroke="#bae6fd" strokeWidth="1" strokeDasharray="2,2" opacity={0.5} />
            </svg>
          ) : (
            [40, 70, 30, 90, 50, 80, 60].map((h, i) => (
              <div key={i} style={{ width: '4px', height: `${h}%`, background: '#38bdf8', opacity: 0.8, borderRadius: '1px' }} />
            ))
          )}
        </div>
      </Html>
    </group>
  )
}

function MernCube() {
  const groupRef = useRef<THREE.Group>(null)
  
  const mRef = useRef<THREE.Mesh>(null)
  const eRef = useRef<THREE.Mesh>(null)
  const rRef = useRef<THREE.Mesh>(null)
  const nRef = useRef<THREE.Mesh>(null)

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#about-section",
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      }
    })

    // Explode the cube
    if (mRef.current) tl.to(mRef.current.position, { x: -2, y: 2, z: 1, ease: "power1.inOut" }, 0)
    if (eRef.current) tl.to(eRef.current.position, { x: 2, y: 2, z: -1, ease: "power1.inOut" }, 0)
    if (rRef.current) tl.to(rRef.current.position, { x: -2, y: -2, z: -1, ease: "power1.inOut" }, 0)
    if (nRef.current) tl.to(nRef.current.position, { x: 2, y: -2, z: 1, ease: "power1.inOut" }, 0)
    
    // Rotate the whole group slowly while exploded
    if (groupRef.current) tl.to(groupRef.current.rotation, { y: Math.PI * 2, x: Math.PI / 2, ease: "none" }, 0)

    // Scale up from 0 to 1 as about-section enters the viewport
    if (groupRef.current) {
      gsap.fromTo(groupRef.current.scale,
        { x: 0, y: 0, z: 0 },
        {
          scrollTrigger: {
            trigger: "#about-section",
            start: "top bottom",
            end: "top center",
            scrub: 1,
          },
          x: 1, y: 1, z: 1,
          ease: "power2.out",
        }
      )
    }
  })

  return (
    <group ref={groupRef} position={[0, 0, -18]} scale={[0, 0, 0]}>
      <mesh ref={mRef} position={[-0.5, 0.5, 0.5]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshPhysicalMaterial color="#4CAF50" emissive="#4CAF50" emissiveIntensity={0.5} transmission={0.5} roughness={0.1} thickness={1} />
      </mesh>
      <mesh ref={eRef} position={[0.5, 0.5, -0.5]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshPhysicalMaterial color="#9E9E9E" emissive="#9E9E9E" emissiveIntensity={0.5} transmission={0.5} roughness={0.1} thickness={1} />
      </mesh>
      <mesh ref={rRef} position={[-0.5, -0.5, -0.5]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshPhysicalMaterial color="#00BCD4" emissive="#00BCD4" emissiveIntensity={0.5} transmission={0.5} roughness={0.1} thickness={1} />
      </mesh>
      <mesh ref={nRef} position={[0.5, -0.5, 0.5]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshPhysicalMaterial color="#8BC34A" emissive="#8BC34A" emissiveIntensity={0.5} transmission={0.5} roughness={0.1} thickness={1} />
      </mesh>
    </group>
  )
}

function ProjectGallery() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.children.forEach((child, i) => {
        child.position.y = Math.sin(state.clock.elapsedTime * 2 + i) * 0.1
      })
    }
  })

  useGSAP(() => {
    if (groupRef.current) {
      gsap.fromTo(groupRef.current.scale,
        { x: 0, y: 0, z: 0 },
        {
          scrollTrigger: {
            trigger: "#projects-section",
            start: "top bottom",
            end: "top center",
            scrub: 1,
          },
          x: 1, y: 1, z: 1,
          ease: "power2.out",
        }
      )
    }
  })

  return (
    <group ref={groupRef} position={[15, -1, -15]} scale={[0, 0, 0]}>
      <mesh position={[-4, 0, 0]}>
        <cylinderGeometry args={[1, 1.2, 0.2, 32]} />
        <meshPhysicalMaterial color="#111111" emissive="#0070f3" emissiveIntensity={0.2} transmission={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[1, 1.2, 0.2, 32]} />
        <meshPhysicalMaterial color="#111111" emissive="#0070f3" emissiveIntensity={0.2} transmission={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[4, 0, 0]}>
        <cylinderGeometry args={[1, 1.2, 0.2, 32]} />
        <meshPhysicalMaterial color="#111111" emissive="#0070f3" emissiveIntensity={0.2} transmission={0.9} roughness={0.2} />
      </mesh>
    </group>
  )
}

function ContactEnvelope() {
  const envelopeRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (envelopeRef.current) {
      envelopeRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.3
      envelopeRef.current.rotation.y += 0.01
      envelopeRef.current.rotation.z = Math.sin(state.clock.elapsedTime) * 0.1
    }
  })

  useGSAP(() => {
    if (envelopeRef.current) {
      gsap.fromTo(envelopeRef.current.scale,
        { x: 0, y: 0, z: 0 },
        {
          scrollTrigger: {
            trigger: "#contact-section",
            start: "top bottom",
            end: "top center",
            scrub: 1,
          },
          x: 1, y: 1, z: 1,
          ease: "power2.out",
        }
      )
    }
  })

  return (
    <mesh ref={envelopeRef} position={[30, 0, -15]} scale={[0, 0, 0]}>
      <boxGeometry args={[3, 2, 0.2]} />
      <meshPhysicalMaterial 
        color="#bb86fc" 
        emissive="#bb86fc"
        emissiveIntensity={0.4}
        transmission={0.8} 
        roughness={0.1} 
        thickness={0.5} 
      />
    </mesh>
  )
}

export default function Scene() {
  return (
    <Canvas 
      camera={{ position: [0, 2, 12], fov: 45 }} 
      dpr={[1, 2]}
      style={{ background: 'radial-gradient(circle at 75% 50%, #162a45 0%, #0a101f 50%, #020617 100%)' }}
    >
      
      <ambientLight intensity={0.5} color="#00e5ff" />
      <directionalLight position={[10, 10, 5]} intensity={1.5} color="#ffffff" />
      
      <Environment preset="city" />
      
      <CameraRig />
      <DataSphere />
      <MernCube />
      <ProjectGallery />
      <ContactEnvelope />

      {/* Post Processing */}
      <EffectComposer>
        <Bloom luminanceThreshold={0.8} mipmapBlur intensity={1.5} />
      </EffectComposer>
    </Canvas>
  )
}
