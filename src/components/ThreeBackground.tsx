"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

function Spotlight() {
    const lightRef = useRef<THREE.SpotLight>(null);
    const { mouse, viewport } = useThree();

    useFrame((state) => {
        if (lightRef.current) {
            // Move light based on mouse position
            const x = (mouse.x * viewport.width) / 2;
            const y = (mouse.y * viewport.height) / 2;

            lightRef.current.position.x = THREE.MathUtils.lerp(lightRef.current.position.x, x, 0.1);
            lightRef.current.position.y = THREE.MathUtils.lerp(lightRef.current.position.y, y, 0.1);
        }
    });

    return (
        <spotLight
            ref={lightRef}
            position={[0, 0, 5]}
            angle={0.5}
            penumbra={1}
            intensity={2}
            color="#ffffff"
            castShadow
        />
    );
}

export default function ThreeBackground() {
    return (
        <group>
            <ambientLight intensity={0.1} />
            <Spotlight />
            {/* Fog for depth */}
            <fog attach="fog" args={['#0a0a0a', 5, 20]} />
        </group>
    );
}
