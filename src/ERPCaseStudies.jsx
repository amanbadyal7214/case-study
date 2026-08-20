import { useState } from 'react';
import MorphSlider from './MorphSlider';

export const erpStudies = [
  {
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1600&auto=format&fit=crop',
    caption: 'LedgerPro',
    description:
      'LedgerPro — ek comprehensive ERP solution jo finance, accounting aur compliance ko streamline karta hai. Large enterprises ke liye reliable reporting aur automation provide karta hai.',
  },
  {
    image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1600&auto=format&fit=crop',
    caption: 'SupplyFlow',
    description: 'SupplyFlow — inventory aur procurement workflows ko optimise karne wala ERP module, real-time tracking aur predictive restocking features ke saath.',
  },
  {
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1600&auto=format&fit=crop',
    caption: 'CoreSuite',
    description: 'CoreSuite — modular ERP platform jo HR, CRM aur operations ko ek saath laata hai, customizable workflows aur integrations ke saath.',
  },
];

function ERPCaseStudies({ activeIndex, onActiveIndexChange, sliderHeight, footerMinHeight }) {
  return (
    <section className="space-y-8">
      <div className="mb-8 rounded-[28px] border border-[#E4E1E8]/15 bg-[#E4E1E8]/5 p-3 shadow-[0_32px_80px_rgba(18,19,60,0.28)] backdrop-blur-sm">
        <MorphSlider
          items={erpStudies}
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

export default ERPCaseStudies;
