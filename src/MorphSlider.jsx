import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

function MorphSlider({
  items = [],
  activeIndex: activeIndexProp,
  onActiveIndexChange,
  transition = 'melt',
  intensity = 0.55,
  aberration = 0.35,
  drift = 0.4,
  autoplay = false,
  overlayColor = '#05060a',
  duration = 1.1,
  ease = 'power2.inOut',
  scale = 2.4,
  autoplayDelay = 4,
  loop = true,
  radius = 16,
  sliderHeight = 'clamp(280px, 30vw, 360px)',
  footerMinHeight = 136,
  showCaptions = true,
  showControls = true,
  showIndicators = true,
  showDescriptions = false,
}) {
  const wrapperRef = useRef(null);
  const slidesRef = useRef([]);
  const prevIndexRef = useRef(0);
  const [internalActiveIndex, setInternalActiveIndex] = useState(0);

  const isControlled = activeIndexProp !== undefined;
  const activeIndex = items.length
    ? ((isControlled ? activeIndexProp : internalActiveIndex) % items.length + items.length) % items.length
    : 0;

  const currentItem = items[activeIndex] || items[0];

  useEffect(() => {
    if (!items.length) return;

    const prevIndex = prevIndexRef.current;
    const prevSlide = slidesRef.current[prevIndex];
    const activeSlide = slidesRef.current[activeIndex];

    if (!prevSlide || !activeSlide) return;

    const tl = gsap.timeline({ defaults: { ease } });

    gsap.set(prevSlide, { zIndex: 1, opacity: 1, scale: 1, filter: 'blur(0px)' });
    gsap.set(activeSlide, { zIndex: 2, opacity: 0, scale: scale, filter: 'blur(10px)' });

    tl.to(
      prevSlide,
      {
        opacity: 0,
        scale: scale,
        filter: `blur(${Math.max(6, intensity * 12)}px) brightness(${0.9 + intensity * 0.35})`,
        duration,
      },
      0,
    )
      .to(
        activeSlide,
        {
          opacity: 1,
          scale: 1,
          filter: `blur(0px) brightness(${1 + intensity * 0.2})`,
          duration,
        },
        0,
      )
      .to(
        wrapperRef.current,
        {
          x: (aberration - 0.5) * 12,
          duration: duration * 0.7,
          yoyo: true,
          repeat: 1,
          ease: 'sine.inOut',
        },
        0,
      );

    prevIndexRef.current = activeIndex;

    return () => tl.kill();
  }, [activeIndex, aberration, duration, ease, intensity, items.length, scale]);

  useEffect(() => {
    if (!autoplay || !items.length || !loop) return;

    const timer = setInterval(() => {
      const nextIndex = (activeIndex + 1) % items.length;
      if (isControlled) {
        onActiveIndexChange?.(nextIndex);
      } else {
        setInternalActiveIndex(nextIndex);
      }
    }, autoplayDelay * 1000);

    return () => clearInterval(timer);
  }, [activeIndex, autoplay, autoplayDelay, isControlled, items.length, loop, onActiveIndexChange]);

  const goTo = (index) => {
    if (!items.length) return;
    const nextIndex = (index + items.length) % items.length;

    if (isControlled) {
      onActiveIndexChange?.(nextIndex);
    } else {
      setInternalActiveIndex(nextIndex);
    }
  };

  const prev = () => goTo(activeIndex - 1);
  const next = () => goTo(activeIndex + 1);

  const handleDownload = async (event, url) => {
    event.preventDefault();
    if (!url || url === '#') return;
    
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error('Network response was not ok');
      
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      
      // Extract filename from URL or default
      const filename = url.split('/').pop() || 'CaseStudy.pdf';
      link.download = filename;
      
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error("Failed to download file securely:", error);
      // Fallback: just open in new tab
      window.open(url, '_blank');
    }
  };

  return (
    <div>
      <div
        ref={wrapperRef}
        className="morph-slider"
        style={{ height: sliderHeight, position: 'relative', borderRadius: `${radius}px`, overflow: 'hidden' }}
      >
      {items.map((item, index) => (
        <div
          key={`${item.caption}-${index}`}
          ref={(el) => {
            slidesRef.current[index] = el;
          }}
          className="morph-slider__slide"
          style={{
            backgroundImage: `url(${item.image})`,
            opacity: index === activeIndex ? 1 : 0,
            transform: index === activeIndex ? 'scale(1)' : `scale(${scale})`,
            transformOrigin: 'center',
            zIndex: index === activeIndex ? 2 : 1,
          }}
        />
      ))}

      <div className="morph-slider__overlay" style={{ background: overlayColor, opacity: 0.35 }} />

      {showCaptions && currentItem && (
        <div className="morph-slider__caption-wrap">
          <span className="morph-slider__caption">{currentItem.caption}</span>
        </div>
      )}

      {showControls && (
        <div className="morph-slider__controls">
          <button type="button" onClick={prev} aria-label="Previous slide">
            ←
          </button>
          <button type="button" onClick={next} aria-label="Next slide">
            →
          </button>
        </div>
      )}

      {showIndicators && items.length > 1 && (
        <div className="morph-slider__dots">
          {items.map((item, index) => (
            <button
              key={`${item.caption}-dot-${index}`}
              type="button"
              className={index === activeIndex ? 'active' : ''}
              onClick={() => goTo(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
      </div>

      {showDescriptions && currentItem && currentItem.description ? (
        <div className="mt-4 flex min-h-[var(--slider-footer-min-height)] flex-col justify-between px-4 md:px-6" style={{ '--slider-footer-min-height': `${footerMinHeight}px` }}>
          <p className="text-sm text-gray-700">{currentItem.description}</p>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <a
              href={
                currentItem.websiteUrl && currentItem.websiteUrl.trim() !== ''
                  ? (currentItem.websiteUrl.startsWith('http://') || currentItem.websiteUrl.startsWith('https://')
                      ? currentItem.websiteUrl
                      : `https://${currentItem.websiteUrl}`)
                  : '#'
              }
              target={currentItem.websiteUrl && currentItem.websiteUrl.trim() !== '' ? '_blank' : undefined}
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-[#F38120] bg-[#F38120] px-4 py-2 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
              onClick={(event) => {
                if (!currentItem.websiteUrl || currentItem.websiteUrl.trim() === '') {
                  event.preventDefault();
                }
              }}
            >
              Visit Website
            </a>

            <a
              href={currentItem.caseStudyUrl || '#'}
              className="inline-flex items-center justify-center rounded-full border border-[#E4E1E8] bg-white px-4 py-2 text-sm font-semibold text-[#23266A] transition-transform hover:-translate-y-0.5"
              onClick={(event) => handleDownload(event, currentItem.caseStudyUrl)}
            >
              Case Study
            </a>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default MorphSlider;
