'use client';

import { useState, useRef, useEffect } from 'react';
import DomeGallery from '@/components/DomeGallery';
import InteractionFlow from '@/components/InteractionFlow';

export default function Home() {
  const [showGallery, setShowGallery] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  /** Mobile / Safari bloquent l’autoplay : on affiche un bouton après échec de play(). */
  const [musicNeedsTap, setMusicNeedsTap] = useState(false);

  useEffect(() => {
    if (!showGallery) {
      setMusicNeedsTap(false);
      return;
    }
    const el = audioRef.current;
    if (!el) return;

    const tryPlay = () => {
      void el.play().catch(() => setMusicNeedsTap(true));
    };

    // Après montage du <audio> dans le DOM
    const t = window.setTimeout(tryPlay, 0);
    return () => window.clearTimeout(t);
  }, [showGallery]);

  const userImages = [
    '/1.jpeg',
    '/2.jpeg',
    '/3.jpeg',
    '/4.jpeg',
    '/5.jpeg',
    '/6.jpeg',
    '/7.jpeg',
    '/8.jpeg',
    '/9.jpeg',
    '/10.jpeg',
  ];

  return (
    <main className="w-screen h-screen bg-[#060010]">
      {!showGallery ? (
        <InteractionFlow onFlowComplete={() => setShowGallery(true)} />
      ) : (
        <>
          <audio
            ref={audioRef}
            src="/pretty.mp3"
            loop
            playsInline
            preload="auto"
            className="hidden"
          />
          {musicNeedsTap && (
            <button
              type="button"
              onClick={() => {
                const el = audioRef.current;
                if (!el) return;
                void el.play().then(() => setMusicNeedsTap(false));
              }}
              className="fixed bottom-6 left-1/2 z-[100] -translate-x-1/2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-medium text-white shadow-lg backdrop-blur-md transition hover:bg-white/20 active:scale-[0.98]"
              aria-label="Lancer la musique"
            >
              Lancer la musique
            </button>
          )}
          <DomeGallery
            images={userImages}
            fit={0.8}
            minRadius={600}
            maxVerticalRotationDeg={0}
            segments={34}
            dragDampening={2}
            grayscale={false}
            autoRotationSpeed={0.1}
          />
        </>
      )}
    </main>
  );
}
