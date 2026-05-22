import React, { useState } from 'react';
import { useBuilder } from '../context/BuilderContext';
import { FadeIn } from './Reusable';
import { Sparkles, Edit2, Check } from 'lucide-react';
import { ServiceItem } from '../types';

export const ServicesSection: React.FC = () => {
  const { portfolio, builderState, updateServiceText } = useBuilder();
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [titleInput, setTitleInput] = useState('');
  const [descInput, setDescInput] = useState('');

  const handleStartEdit = (item: ServiceItem) => {
    if (!builderState.isEditing) return;
    setEditingItemId(item.id);
    setTitleInput(item.title);
    setDescInput(item.desc);
  };

  const handleSaveItemEdit = (id: string) => {
    updateServiceText(id, titleInput, descInput);
    setEditingItemId(null);
  };

  return (
    <section 
      id="services"
      className="relative z-10 w-full bg-[#FFFFFF] text-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px]"
    >
      {/* Design Border Overlay */}
      {builderState.isEditing && (
        <div className="absolute inset-0 border-2 border-dashed border-rose-500/40 pointer-events-none rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] z-50">
          <div className="absolute top-4 left-6 bg-rose-600 text-white text-xs px-2.5 py-1 rounded flex items-center gap-1 font-mono">
            <Sparkles size={10} /> SERVICES MODULE (DOUBLE-CLICK CARDS TO EDIT)
          </div>
        </div>
      )}

      <div className="max-w-5xl mx-auto flex flex-col items-center">
        {/* Header Title */}
        <FadeIn delay={0} y={40}>
          <h2 
            id="services-heading"
            className="text-[#0C0C0C] font-black uppercase tracking-tight text-center mb-16 sm:mb-20 md:mb-28 text-[3rem] sm:text-[6rem] md:text-[8rem] lg:text-[10rem] select-none leading-none w-full"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            {portfolio.services.title}
          </h2>
        </FadeIn>

        {/* Dynamic Vertical List of 5 Services */}
        <div className="w-full flex flex-col border-t border-[rgba(12,12,12,0.15)]">
          {portfolio.services.items.map((item, index) => {
            const isCurrentEditing = editingItemId === item.id;

            return (
              <div
                key={item.id}
                className="relative group border-b border-[rgba(12,12,12,0.15)]"
              >
                {isCurrentEditing ? (
                  // Item Editing Template
                  <div className="bg-[#F9FAF9] p-6 sm:p-8 rounded-xl my-3 border border-rose-400">
                    <h5 className="text-rose-600 text-xs font-semibold uppercase mb-3 tracking-widest flex items-center gap-1 font-mono">
                      <Sparkles size={10} /> Editing Custom Service {item.num}
                    </h5>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-gray-700 text-xs font-semibold uppercase mb-1">Service Title</label>
                        <input
                          type="text"
                          value={titleInput}
                          onChange={(e) => setTitleInput(e.target.value)}
                          className="w-full bg-white border border-gray-300 text-black px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-rose-500 font-medium"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-700 text-xs font-semibold uppercase mb-1">Service Description</label>
                        <textarea
                          rows={3}
                          value={descInput}
                          onChange={(e) => setDescInput(e.target.value)}
                          className="w-full bg-white border border-gray-300 text-black px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-rose-500 resize-none font-light leading-relaxed"
                        />
                      </div>
                      <div className="flex gap-2 justify-end">
                        <button
                          onClick={() => setEditingItemId(null)}
                          className="px-3 py-1.5 text-xs text-gray-500 hover:text-black cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => handleSaveItemEdit(item.id)}
                          className="px-3 py-1.5 bg-gradient-to-r from-rose-500 to-orange-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer"
                        >
                          <Check size={12} /> Save Service
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  // Custom Service Card Output
                  <FadeIn delay={index * 0.1} y={30}>
                    <div
                      onClick={() => handleStartEdit(item)}
                      className={`flex flex-row items-start gap-6 sm:gap-10 md:gap-14 py-8 sm:py-10 md:py-12 select-none relative transition-all duration-300
                        ${builderState.isEditing ? 'hover:bg-rose-50/50 cursor-pointer' : ''}`}
                      title={builderState.isEditing ? "Click to customize service details" : undefined}
                    >
                      {/* HUGE NUMBER on LEFT */}
                      <span 
                        className="font-black text-[#0C0C0C] select-none leading-none"
                        style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
                      >
                        {item.num}
                      </span>

                      {/* TEXT FIELDS on RIGHT */}
                      <div className="flex flex-col flex-grow justify-start pt-2">
                        <div className="flex items-center gap-3">
                          <h3 
                            className="font-medium text-[#0C0C0C] uppercase tracking-tight"
                            style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                          >
                            {item.title}
                          </h3>

                          {/* Hover edit badge */}
                          {builderState.isEditing && (
                            <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-rose-100 text-rose-700 text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded flex items-center gap-0.5">
                              <Edit2 size={8} /> Edit
                            </span>
                          )}
                        </div>

                        <p 
                          className="font-light leading-relaxed text-[#0C0C0C] mt-2 max-w-2xl text-[0.85rem] sm:text-[1rem] md:text-[1.25rem] opacity-60"
                        >
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </FadeIn>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
