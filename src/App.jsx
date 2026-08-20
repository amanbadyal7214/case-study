import { useState } from 'react';
import MaskedHeading from './MaskedHeading';
import CaseStudies, { caseStudies as websiteCaseStudies } from './CaseStudies';
import AppCaseStudies, { appStudies } from './AppCaseStudies';
import ERPCaseStudies, { erpStudies } from './ERPCaseStudies';

function App() {
  const [selectedWebsiteIndex, setSelectedWebsiteIndex] = useState(0);
  const [selectedAppIndex, setSelectedAppIndex] = useState(0);
  const [selectedErpIndex, setSelectedErpIndex] = useState(0);

  return (
    <div className="min-h-screen bg-white text-[#0F172A]">
      <main className="mx-auto w-full">
        <MaskedHeading
          text="Custom software that moves business forward"
          mediaType="image"
          src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=80"
          fillScale={1.25}
          parallax={26}
          reveal="rise"
          trigger="view"
          drift={18}
          brightness={0.9}
          saturation={1.1}
          grayscale={false}
          duration={1.1}
          stagger={0.09}
          align="center"
          weight={700}
          tracking={-0.03}
          lineHeight={1.06}
          textScale={0.115}
        />

        <section className="mx-auto max-w-6xl px-6 pb-8 pt-10 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <div className="mb-6 flex flex-col gap-4 text-center lg:flex-row lg:items-end lg:justify-between lg:text-left">
                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#F38120]">Pisoft Informatics</p>
                  <h2 className="text-2xl font-black tracking-tight text-black sm:text-3xl lg:text-4xl">Website Case studies</h2>
                </div>

                <label className="mx-auto w-full max-w-[240px] text-left text-sm font-semibold text-[#23266A] lg:mx-0">
                  Project
                  <select
                    className="mt-2 w-full rounded-full border border-[#E4E1E8] bg-white px-4 py-3 text-sm font-semibold text-[#23266A] shadow-[0_10px_30px_rgba(18,19,60,0.08)] outline-none transition focus:border-[#F38120]"
                    value={selectedWebsiteIndex}
                    onChange={(event) => setSelectedWebsiteIndex(Number(event.target.value))}
                  >
                    {websiteCaseStudies.map((item, index) => (
                      <option key={item.caption} value={index}>
                        {item.caption}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <CaseStudies
                activeIndex={selectedWebsiteIndex}
                onActiveIndexChange={setSelectedWebsiteIndex}
                sliderHeight="clamp(250px, 26vw, 320px)"
                footerMinHeight={120}
              />
            </div>

            <div>
              <div className="mb-6 flex flex-col gap-4 text-center lg:flex-row lg:items-end lg:justify-between lg:text-left">
                <div className="min-w-0">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#F38120]">Pisoft Informatics</p>
                  <h2 className="max-w-[14ch] text-2xl font-black tracking-tight text-black sm:text-3xl lg:text-4xl">App case studies</h2>
                </div>

                <label className="mx-auto w-full max-w-[240px] text-left text-sm font-semibold text-[#23266A] lg:mx-0">
                  Project
                  <select
                    className="mt-2 w-full rounded-full border border-[#E4E1E8] bg-white px-4 py-3 text-sm font-semibold text-[#23266A] shadow-[0_10px_30px_rgba(18,19,60,0.08)] outline-none transition focus:border-[#F38120]"
                    value={selectedAppIndex}
                    onChange={(event) => setSelectedAppIndex(Number(event.target.value))}
                  >
                    {appStudies.map((item, index) => (
                      <option key={item.caption} value={index}>
                        {item.caption}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <AppCaseStudies
                activeIndex={selectedAppIndex}
                onActiveIndexChange={setSelectedAppIndex}
                sliderHeight="clamp(250px, 26vw, 320px)"
                footerMinHeight={120}
              />
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-6xl px-6 pb-16 pt-4 lg:px-8">
          <div className="mb-8 flex flex-col gap-4 text-center lg:flex-row lg:items-end lg:justify-between lg:text-left">
            <div className="min-w-0">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#F38120]">Pisoft Informatics</p>
              <h2 className="text-3xl font-black tracking-tight text-black sm:text-4xl lg:text-5xl">ERP case studies</h2>
            </div>

            <label className="mx-auto w-full max-w-[240px] text-left text-sm font-semibold text-[#23266A] lg:mx-0">
              Project
              <select
                className="mt-2 w-full rounded-full border border-[#E4E1E8] bg-white px-4 py-3 text-sm font-semibold text-[#23266A] shadow-[0_10px_30px_rgba(18,19,60,0.08)] outline-none transition focus:border-[#F38120]"
                value={selectedErpIndex}
                onChange={(event) => setSelectedErpIndex(Number(event.target.value))}
              >
                {erpStudies.map((item, index) => (
                  <option key={item.caption} value={index}>
                    {item.caption}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <ERPCaseStudies
            activeIndex={selectedErpIndex}
            onActiveIndexChange={setSelectedErpIndex}
            sliderHeight="clamp(250px, 26vw, 320px)"
            footerMinHeight={120}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
