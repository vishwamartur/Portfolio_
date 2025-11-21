"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";

interface CanvasContainerProps {
    children: React.ReactNode;
}

export default function CanvasContainer({ children }: CanvasContainerProps) {
    return (
        <div className="fixed top-0 left-0 w-full h-full -z-10 bg-black">
            <Canvas
                camera={{ position: [0, 0, 5], fov: 75 }}
                dpr={[1, 2]} // Handle high-DPI screens
                gl={{ antialias: true }}
            >
                <Suspense fallback={null}>{children}</Suspense>
            </Canvas>
        </div>
    );
}
