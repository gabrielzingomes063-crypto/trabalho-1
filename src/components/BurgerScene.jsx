
import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import {
  Float,
  Environment,
  ContactShadows,
  Sparkles
} from '@react-three/drei'

function Burger() {
  const burger = useRef()

  useFrame((state, delta) => {
    if (burger.current) {
      burger.current.rotation.y += delta * 0.25
      burger.current.position.y =
        Math.sin(state.clock.elapsedTime * 1.2) * 0.07
    }
  })

  const seeds = Array.from({ length: 28 }, (_, i) => {
    const angle = i * 2.399
    const radius = 0.18 + (i % 5) * 0.12
    const x = Math.cos(angle) * radius
    const z = Math.sin(angle) * radius
    const y = 0.48 + 0.38 * Math.sqrt(
      Math.max(0, 1 - radius * radius)
    )

    return [x, y, z]
  })

  return (
    <group ref={burger}>

      {/* PÃO INFERIOR */}
      <mesh position={[0, -0.48, 0]} castShadow receiveShadow>
        <sphereGeometry args={[1, 64, 48]} />
        <meshStandardMaterial
          color="#d99a45"
          roughness={0.65}
        />
        <mesh scale={[0.92, 0.3, 0.82]} />
      </mesh>

      {/* CARNE ARTESANAL */}
      <mesh position={[0, -0.18, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.94, 0.98, 0.28, 64]} />
        <meshStandardMaterial
          color="#542417"
          roughness={0.82}
        />
      </mesh>

      {/* QUEIJO CHEDDAR */}
      <mesh position={[0, -0.015, 0]} castShadow>
        <cylinderGeometry args={[1.01, 1.01, 0.09, 64]} />
        <meshStandardMaterial
          color="#ffb900"
          roughness={0.3}
          metalness={0}
        />
      </mesh>

      {/* QUEIJO DERRETENDO */}
      {Array.from({ length: 7 }).map((_, i) => {
        const angle = (i / 7) * Math.PI * 2
        return (
          <mesh
            key={i}
            position={[
              Math.cos(angle) * 0.9,
              -0.09,
              Math.sin(angle) * 0.9
            ]}
            scale={[0.12, 0.16, 0.12]}
          >
            <sphereGeometry args={[1, 24, 24]} />
            <meshStandardMaterial color="#ffb900" roughness={0.3} />
          </mesh>
        )
      })}

      {/* ALFACE */}
      {Array.from({ length: 11 }).map((_, i) => {
        const angle = (i / 11) * Math.PI * 2
        return (
          <mesh
            key={i}
            position={[
              Math.cos(angle) * 0.76,
              0.09,
              Math.sin(angle) * 0.76
            ]}
            rotation={[0, angle, 0]}
            scale={[0.36, 0.07, 0.2]}
            castShadow
          >
            <sphereGeometry args={[1, 24, 20]} />
            <meshStandardMaterial
              color={i % 2 ? '#3d8b28' : '#69a832'}
              roughness={0.85}
            />
          </mesh>
        )
      })}

      {/* TOMATE */}
      <mesh position={[0, 0.17, 0]} castShadow>
        <cylinderGeometry args={[0.79, 0.79, 0.12, 64]} />
        <meshStandardMaterial color="#d93420" roughness={0.4} />
      </mesh>

      {/* PÃO SUPERIOR */}
      <mesh position={[0, 0.52, 0]} castShadow receiveShadow>
        <sphereGeometry args={[1, 64, 48]} />
        <meshStandardMaterial
          color="#e9a94d"
          roughness={0.36}
          metalness={0}
        />
        <mesh scale={[1, 0.48, 0.88]} />
      </mesh>

      {/* SEMENTES DE GERGELIM */}
      {seeds.map((position, i) => (
        <mesh
          key={i}
          position={position}
          rotation={[0.3, i, 0.5]}
          scale={[0.025, 0.012, 0.052]}
        >
          <sphereGeometry args={[1, 16, 12]} />
          <meshStandardMaterial
            color="#fff0c5"
            roughness={0.65}
          />
        </mesh>
      ))}

    </group>
  )
}

export default function BurgerScene() {
  return (
    <div className="scene">
      <Canvas
        camera={{ position: [0, 0.25, 4.6], fov: 36 }}
        shadows
        dpr={[1, 1.7]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.1} />

        <directionalLight
          position={[3, 5, 4]}
          intensity={3}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />

        <pointLight
          position={[-3, 2, -2]}
          intensity={2}
          color="#ffb52e"
        />

        <Float
          speed={1.5}
          rotationIntensity={0.12}
          floatIntensity={0.4}
        >
          <Burger />
        </Float>

        <Sparkles
          count={22}
          scale={3.5}
          size={2}
          speed={0.3}
          color="#ffbd39"
        />

        <Environment preset="studio" />

        <ContactShadows
          position={[0, -1.25, 0]}
          opacity={0.45}
          scale={4}
          blur={2.5}
          far={4}
        />
      </Canvas>
    </div>
  )
}
