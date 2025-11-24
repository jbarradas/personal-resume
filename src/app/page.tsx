import { Hero } from "@/components/Hero";
import { Experience } from "@/components/Experience";
import { Contact } from "@/components/Contact";

export default function Home() {
    return (
        <main className="flex min-h-screen flex-col bg-background text-foreground selection:bg-primary/30">
            <Hero />
            <Experience />
            <Contact />
        </main>
    );
}
