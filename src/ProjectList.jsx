import React from 'react';

function ProjectList({ items }) {
  if (!items || items.length === 0) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">      {items.map((item, index) => (
        <div key={index} className="group relative overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
          <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
            <img 
              src={item.image} 
              alt={item.caption} 
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" 
            />
          </div>
          <div className="p-6 flex flex-col flex-1">
            <h4 className="text-xl font-black text-slate-900 mb-2">{item.caption}</h4>
            <p className="text-sm text-slate-600 line-clamp-3 mb-6 flex-1">{item.description}</p>
            <div className="flex gap-3 mt-auto">
              <a 
                href={
                  item.websiteUrl && item.websiteUrl.trim() !== ''
                    ? (item.websiteUrl.startsWith('http://') || item.websiteUrl.startsWith('https://')
                        ? item.websiteUrl
                        : `https://${item.websiteUrl}`)
                    : '#'
                }
                target={item.websiteUrl && item.websiteUrl.trim() !== '' ? '_blank' : undefined}
                rel="noreferrer" 
                className={`inline-flex items-center justify-center rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${item.websiteUrl ? 'bg-[#F38120] text-white hover:bg-[#d6701a]' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
                onClick={(e) => { if (!item.websiteUrl || item.websiteUrl.trim() === '') e.preventDefault(); }}
              >
                Visit Website
              </a>
              <a 
                href={item.caseStudyUrl || '#'} 
                target={item.caseStudyUrl ? '_blank' : undefined}
                rel="noreferrer" 
                className={`inline-flex items-center justify-center rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${item.caseStudyUrl ? 'border-slate-200 bg-white text-slate-900 hover:bg-slate-50' : 'border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed'}`}
                onClick={(e) => { if (!item.caseStudyUrl) e.preventDefault(); }}
              >
                Case Study
              </a>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProjectList;
