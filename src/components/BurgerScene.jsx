import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, Environment, ContactShadows, OrbitControls } from '@react-three/drei';

function Burger() {
  return <group rotation={[0.08, -0.25, -0.12]}>
    <mesh position={[0, 0.65, 0]} castShadow><sphereGeometry args={[1.05, 48, 32]} /><meshStandardMaterial color="#d88b32" roughness={0.42} /></mesh>
    <mesh position={[0, 0.15, 0]} castShadow><cylinderGeometry args={[0.91, 0.96, 0.22, 48]} /><meshStandardMaterial color="#5b2415" roughness={0.8} /></mesh>
    <mesh position={[0, -0.02, 0]} castShadow><cylinderGeometry args={[0.99, 0.94, 0.16, 48]} /><meshStandardMaterial color="#f3b51b" roughness={0.35} /></mesh>
    <mesh position={[0, -0.24, 0]} castShadow><cylinderGeometry args={[0.91, 0.94, 0.26, 48]} /><meshStandardMaterial color="#71351e" roughness={0.75} /></mesh>
    <mesh position={[0, -0.48, 0]} castShadow><sphereGeometry args={[0.96, 48, 24]} /><meshStandardMaterial color="#d88b32" roughness={0.48} /></mesh>
    {Array.from({length: 18}).map((_,i)=><mesh key={i} position={[Math.cos(i*2.4)*0.72,0.91+Math.sin(i*1.7)*0.12,Math.sin(i*2.4)*0.72]} scale={[0.035,0.025,0.05]}><sphereGeometry args={[1,12,8]}/><meshStandardMaterial color="#fff0bd"/></mesh>)}
    <mesh position={[0,0.82,0]} rotation={[0,0,0.08]}><torusGeometry args={[0.94,0.055,12,48]}/><meshStandardMaterial color="#f0c84b"/></mesh>
  </group>;
}

export default function BurgerScene(){
  return <div className="scene"><Canvas camera={{position:[0,0,4.6],fov:38}} dpr={[1,1.7]} gl={{alpha:true,antialias:true}}>
    <ambientLight intensity={1.15}/><directionalLight position={[3,4,5]} intensity={3.1} castShadow/><pointLight position={[-3,1,2]} intensity={2} color="#ff8a24"/>
    <Suspense fallback={null}><Float speed={1.5} rotationIntensity={0.28} floatIntensity={0.55}><Burger/></Float><Environment preset="city"/><ContactShadows position={[0,-1.35,0]} opacity={0.45} scale={4} blur={2.5}/></Suspense>
    <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={1.15} maxPolarAngle={1.95} />
  </Canvas><div className="scene-glow"/></div>
}
