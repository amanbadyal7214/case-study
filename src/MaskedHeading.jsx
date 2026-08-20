import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function MaskedHeading({
  text = 'Designed in the details',
  mediaType = 'image',
  src = '/hero.jpg',
  poster,
  fillScale = 1.15,
  parallax = 24,
  reveal = 'rise',
  trigger = 'view',
  drift = 18,
  brightness = 1,
  saturation = 1,
  grayscale = false,
  duration = 1.1,
  stagger = 0.08,
  align = 'center',
  weight = 700,
  tracking = -0.03,
  lineHeight = 1.06,
  textScale = 0.07,
}) {
  const rootRef = useRef(null);
  const mediaRef = useRef(null);
  const wordsRef = useRef([]);

  useEffect(() => {
    const root = rootRef.current;
    const media = mediaRef.current;
    const words = wordsRef.current.filter(Boolean);
    if (!root || !words.length) return;

    gsap.set(words, { y: reveal === 'rise' ? 65 : 28, opacity: 0, filter: 'blur(16px)' });

    if (media) {
      gsap.set(media, {
        scale: fillScale,
        filter: `brightness(${brightness}) saturate(${saturation}) grayscale(${grayscale ? 1 : 0})`,
      });
    }

    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' },
      scrollTrigger:
        trigger === 'view'
          ? {
              trigger: root,
              start: 'top 78%',
            }
          : undefined,
    });

    tl.to(media, {
      scale: 1,
      duration: duration + 0.2,
      ease: 'power2.out',
    });

    tl.to(
      words,
      {
        y: 0,
        opacity: 1,
        filter: 'blur(0px)',
        duration,
        stagger,
        ease: 'power3.out',
      },
      '-=0.6',
    );

    const move = (x, y) => {
      if (!media) return;
      gsap.to(media, {
        x,
        y,
        duration: 1.15,
        ease: 'power3.out',
      });
    };

    const handlePointerMove = (event) => {
      const rect = root.getBoundingClientRect();
      const px = ((event.clientX - rect.left) / rect.width - 0.5) * parallax * 2;
      const py = ((event.clientY - rect.top) / rect.height - 0.5) * parallax * 2;
      move(px, py);
    };

    const handlePointerLeave = () => move(0, 0);

    root.addEventListener('pointermove', handlePointerMove);
    root.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      root.removeEventListener('pointermove', handlePointerMove);
      root.removeEventListener('pointerleave', handlePointerLeave);
      tl.kill();
    };
  }, [brightness, duration, fillScale, grayscale, parallax, reveal, saturation, stagger, trigger]);

  const words = text.split(' ');

  return (
    <section
      ref={rootRef}
      className="masked-heading"
      style={{
        ['--align' || 'align']: align,
        ['--weight' || 'weight']: weight,
        ['--tracking' || 'tracking']: `${tracking}em`,
        ['--line-height' || 'lineHeight']: lineHeight,
        ['--text-scale' || 'textScale']: `${textScale}`,
        ['--drift' || 'drift']: `${drift}px`,
      }}
    >
      <div className="masked-heading__media">
        {mediaType === 'video' ? (
          <video
            ref={mediaRef}
            className="masked-heading__media-el"
            src={src}
            poster={poster}
            autoPlay
            muted
            loop
            playsInline
          />
        ) : (
          <img ref={mediaRef} className="masked-heading__media-el" src={src} alt={text} />
        )}
      </div>

      <div className="masked-heading__overlay" />

      <h1
        className="masked-heading__title"
        style={{
          textAlign: align,
          fontWeight: weight,
          letterSpacing: `${tracking}em`,
          lineHeight,
          transform: `scale(${1 + textScale})`,
        }}
      >
        {words.map((word, index) => (
          <span
            key={`${word}-${index}`}
            className="masked-heading__word"
            ref={(el) => {
              wordsRef.current[index] = el;
            }}
          >
            {word}
          </span>
        ))}
      </h1>
    </section>
  );
}

export default MaskedHeading;
