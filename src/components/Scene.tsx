'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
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

function DataWave() {
  const meshRef = useRef<THREE.InstancedMesh>(null)
  const gridSize = 30
  const count = gridSize * gridSize
  const dummy = useMemo(() => new THREE.Object3D(), [])

  useFrame((state) => {
    if (!meshRef.current) return
    const time = state.clock.elapsedTime
    let i = 0
    for (let x = 0; x < gridSize; x++) {
      for (let z = 0; z < gridSize; z++) {
        const id = i++
        const posX = (x - gridSize / 2) * 1.2
        const posZ = (z - gridSize / 2) * 1.2
        const waveX = Math.sin(posX * 0.3 + time * 0.8)
        const waveZ = Math.cos(posZ * 0.2 + time * 0.5)
        const posY = (waveX * waveZ) * 2 - 3 
        
        dummy.position.set(posX, posY, posZ)
        dummy.rotation.x = waveX * 0.5
        dummy.rotation.y = waveZ * 0.5
        dummy.updateMatrix()
        meshRef.current.setMatrixAt(id, dummy.matrix)
      }
    }
    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[null as any, null as any, count]}>
      <boxGeometry args={[0.5, 0.5, 0.5]} />
      <meshPhysicalMaterial 
        color="#222222"
        emissive="#000000"
        transmission={0.9} 
        opacity={1}
        metalness={0.8}
        roughness={0.2} 
        ior={1.5}
        thickness={2} 
      />
    </instancedMesh>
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
    <Canvas camera={{ position: [0, 2, 12], fov: 45 }} dpr={[1, 2]}>
      <color attach="background" args={['#050505']} />
      
      <ambientLight intensity={0.2} />
      <directionalLight position={[10, 10, 5]} intensity={1} color="#ffffff" />
      <pointLight position={[0, 0, 0]} intensity={2} color="#0070f3" />
      
      <Environment preset="city" />
      
      <CameraRig />
      <DataWave />
      <MernCube />
      <ProjectGallery />
      <ContactEnvelope />
    </Canvas>
  )
}
