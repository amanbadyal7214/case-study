import MorphSlider from './MorphSlider';

export const appStudies = [
  {
    image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1600&auto=format&fit=crop',
    caption: 'Orbit',
    description:
      'Orbit — ek native app studio jo performance-first UX aur smooth animations par dhyan deta hai. Hum scalable mobile experiences banate hain.',
  },
  {
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600&auto=format&fit=crop',
    caption: 'Nimbus',
    description: 'Nimbus — cross-platform solutions aur realtime sync features par kendrit, jisse user engagement badhta hai.',
  },
  {
    image: 'https://images.unsplash.com/photo-1526378720368-8b7f5e7ea0b2?q=80&w=1600&auto=format&fit=crop',
    caption: 'Pulse',
    description: 'Pulse — data-driven mobile experiences aur clean interfaces ke saath product-focused app design.',
  },
];

function AppCaseStudies({ activeIndex, onActiveIndexChange, sliderHeight, footerMinHeight, items = appStudies }) {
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

export default AppCaseStudies;
