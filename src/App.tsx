import { Hero, People, Services, Works, AboutMe, Contact } from '@/components/sections';
import { useEffect, useRef, useState } from 'react';
import { LoadingScreen, Marquee, SamsungError, Footer, Cursor } from '@/components/design';
import { Navbar } from './components/common';
import { lenis, raf } from './main';

const isSamsungBrowser = /samsung/i.test(navigator.userAgent);

const App = () => {
  const noiseRef = useRef<SVGRectElement | null>(null);
  const [width, setWidth] = useState(window.innerWidth);
  const [height, setHeight] = useState(window.innerHeight);

  const lockScroll = (isLocked: boolean) => {
    if (isLocked) {
      lenis.stop();
    } else {
      lenis.start();
    }
  };

  useEffect(() => {
    const handler = () => {
      setWidth(window.innerWidth);
      setHeight(window.innerHeight);
    };
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  useEffect(() => {
    if (noiseRef.current) {
      noiseRef.current.style.height = `${height * 2}px`;
      noiseRef.current.style.width = `${width}px`;
    }
  }, [width, height]);

  useEffect(() => {
    document.body.classList.add('stop-scrolling');

    setTimeout(() => {
      requestAnimationFrame(raf);
    }, 2000);
  }, []);

  return (
    <>
      <LoadingScreen />

      {isSamsungBrowser && <SamsungError />}

      <div className="pointer-events-none fixed inset-0 z-50">
        <svg
          className="h-[150vh] w-full object-cover object-center"
          xmlns="http://www.w3.org/2000/svg"
        >
          <filter id="noise">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.65"
              numOctaves={1}
              stitchTiles="stitch"
            />
            <feBlend mode="screen" />
          </filter>
          <rect ref={noiseRef} className="size-full" filter="url(#noise)" opacity={0.15} />

          <filter id="noise2">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.8"
              numOctaves={1}
              stitchTiles="stitch"
            />
            <feBlend mode="screen" />
          </filter>
          <rect className="size-full" filter="url(#noise2)" opacity={-0.88} />
        </svg>
      </div>

      <Cursor />
      <Navbar onIsLocked={lockScroll} />

      <main className="relative min-h-full">
        <Hero />
        <div className="text-flax-smoke-200 relative rounded-t-3xl bg-[#0B0B0A] py-[5%]">
          <Services />
          <Marquee />
          <Works />
        </div>

        <AboutMe />
        <People />
        <Contact />
      </main>

      <Footer />
    </>
  );
};

export default App;
