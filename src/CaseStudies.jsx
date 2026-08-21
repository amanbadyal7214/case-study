import MorphSlider from './MorphSlider';

export const caseStudies = [
  {
    image: 'https://images.unsplash.com/photo-1782977389500-dd7adad33ebe?q=80&w=1600&auto=format&fit=crop',
    caption: 'Northwind',
    description:
      'Northwind — ek creative studio jo prakritik photography aur motion-design ko jodta hai. Ham visual storytelling aur immersive experiences banate hain, jo editorial aur brand campaigns ke liye upyukt hote hain.',
  },
  {
    image: 'https://images.unsplash.com/photo-1781499455083-6ccc3beb20cd?q=80&w=1600&auto=format&fit=crop',
    caption: 'Vanta',
    description: 'Vanta — experimental lighting aur abstraction par kendrit ek visual lab, jo bold aur contemporary campaigns banata hai.',
  },
  {
    image: 'https://images.unsplash.com/photo-1776394254711-4a0d7345269a?q=80&w=1600&auto=format&fit=crop',
    caption: 'Aster',
    description: 'Aster — minimal aur clean aesthetics ke saath brand-first photography, product aur editorial ke liye tailored imagery.',
  },
];

function CaseStudies({ activeIndex, onActiveIndexChange, sliderHeight, footerMinHeight, items = caseStudies }) {
  return (
    <section className="space-y-8">
      <div className="mb-8 rounded-[28px] border border-[#E4E1E8]/15 bg-[#E4E1E8]/5 p-3 shadow-[0_32px_80px_rgba(18,19,60,0.28)] backdrop-blur-sm">
        <MorphSlider
          items={items}
          activeIndex={activeIndex}
          onActiveIndexChange={onActiveIndexChange}
          transition="melt"
          intensity={0.5}
          aberration={0.28}
          drift={0.36}
          autoplay={false}
          overlayColor="#23266A"
          duration={1.1}
          ease="power2.inOut"
          scale={2.2}
          autoplayDelay={4}
          loop
          radius={18}
          sliderHeight={sliderHeight}
          footerMinHeight={footerMinHeight}
          showCaptions
          showControls
          showIndicators
          showDescriptions
        />
      </div>
    </section>
  );
}

export default CaseStudies;
