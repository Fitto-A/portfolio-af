import About from './components/About/about';
import Projects from './components/Projects/projects';
import HeroSection from './components/HeroSection';
import { unstable_setRequestLocale } from 'next-intl/server';

export default function Home({ params: { locale } }) {
    unstable_setRequestLocale(locale);
    return (
        <main className="bg-gradient ">
            <div className="bg-black flex min-h-screen flex-col items-center justify-center h-screen overflow-clip ">
                <HeroSection />
            </div>
            <About />
            <Projects />
        </main>
    );
}
