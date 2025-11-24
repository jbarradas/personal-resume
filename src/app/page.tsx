import { Hero } from "@/components/Hero";
import { Experience } from "@/components/Experience";
import { Contact } from "@/components/Contact";
import { Navbar } from "@/components/Navbar";
import { Skills } from "@/components/Skills";

export default function Home() {
    return (
        <main className="flex min-h-screen flex-col bg-background text-foreground selection:bg-primary/30">
            <Navbar />
            <Hero />
            <Skills />
            <div id="experience">
                <Experience />
            </div>
            <div id="contact">
                <Contact />
            </div>
        </main>
    );
}
