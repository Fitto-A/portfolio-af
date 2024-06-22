import About from './components/About/about';
import Projects from './components/Projects/projects';
import AnimateBg from './components/animateBg';

export default function Home() {
    return (
        <main>
            <div className="bg-black flex min-h-screen flex-col items-center justify-center h-screen overflow-clip ">
                <AnimateBg />
            </div>
            {/* //! ABOUT */}
            <About />
            <Projects />
        </main>
    );
}
