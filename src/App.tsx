import Hero from './components/Hero';
import WhySpecial from './components/WhySpecial';
import Gallery from './components/Gallery';
import MemoryWall from './components/MemoryWall';
import FinalMessage from './components/FinalMessage';
import BokehBackground from './components/BokehBackground';
import MusicPlayer from './components/MusicPlayer';
import Footer from './components/Footer';
import ParallaxWrapper from './components/ParallaxWrapper';
import FloatingHearts from './components/FloatingHearts';

function App() {
  const crushName = "Srivarshini"; // CHANGE THIS to her name


  return (
    <div className="relative min-h-screen text-gray-800 selection:bg-pink-100 selection:text-warmRed">
      {/* Background Layers */}
      <BokehBackground />
      <FloatingHearts />

      <main className="relative z-10">
        <ParallaxWrapper offset={15}>
          <Hero name={crushName} />
        </ParallaxWrapper>

        <WhySpecial />

        <Gallery />

        <MemoryWall />

        <ParallaxWrapper offset={12}>
          <FinalMessage />
        </ParallaxWrapper>
      </main>

      <MusicPlayer />
      <Footer />



      <style dangerouslySetInnerHTML={{
        __html: `
        @media (prefers-reduced-motion: reduce) {
          * {
            animation: none !important;
            transition: none !important;
            transform: none !important;
          }
        }
      `}} />
    </div>
  );
}

export default App;
