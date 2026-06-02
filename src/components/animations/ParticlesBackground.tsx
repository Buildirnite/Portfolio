import { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import Particles, { initParticlesEngine } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
import type { ISourceOptions } from '@tsparticles/engine';

export default function ParticlesBackground() {
  const [ready, setReady] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch(window.matchMedia('(hover: none)').matches);
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setReady(true));
  }, []);

  const options: ISourceOptions = useMemo(
    () => ({
      fpsLimit: 60,
      detectRetina: true,
      fullScreen: { enable: true, zIndex: 0 },
      particles: {
        number: { value: 80, density: { enable: true } },
        color: { value: '#7c3aed' },
        opacity: { value: { min: 0.05, max: 0.18 } },
        size: { value: { min: 1, max: 2 } },
        links: {
          enable: true,
          distance: 130,
          color: '#7c3aed',
          opacity: 0.07,
          width: 1,
        },
        move: {
          enable: true,
          speed: 0.4,
          random: true,
          straight: false,
          outModes: { default: 'bounce' },
        },
      },
      interactivity: {
        detectsOn: 'window',
        events: {
          onHover: { enable: !isTouch, mode: 'grab' },
        },
        modes: { grab: { distance: 160, links: { opacity: 0.3 } } },
      },
    }),
    [isTouch]
  );

  if (!ready) return null;

  return createPortal(
    <Particles id="global-particles" options={options} />,
    document.body
  );
}
