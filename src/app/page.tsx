import CanvasContainer from "@/components/CanvasContainer";
import ThreeBackground from "@/components/ThreeBackground";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
    return (
        <main className="min-h-screen bg-black text-white overflow-x-hidden">
            <CanvasContainer>
                <ThreeBackground />
            </CanvasContainer>

            <div className="relative z-10">
                <Hero />
                <About />
                <Projects />
                <Contact />
            </div>
        </main>
    );
}
