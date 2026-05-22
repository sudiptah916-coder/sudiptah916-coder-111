import React, { useState } from 'react';
import { useBuilder } from '../context/BuilderContext';
import { motion, AnimatePresence } from 'motion/react';
import { CustomWidget } from '../types';
import { 
  Sparkles, Sliders, Layers, RotateCcw, Eye, EyeOff, 
  Trash2, Plus, ArrowUp, ArrowDown, Move, Compass, HelpCircle, X, Check
} from 'lucide-react';

const GRADIENT_PRESETS = [
  {
    name: 'Silver Chrome (Default)',
    style: 'linear-gradient(180deg, #646973 0%, #BBCCD7 100%)'
  },
  {
    name: 'Sunset Cosmic',
    style: 'linear-gradient(135deg, #FF007A 0%, #7B00FF 100%)'
  },
  {
    name: 'Cyberpunk Neon',
    style: 'linear-gradient(90deg, #00F0FF 0%, #FF00A0 100%)'
  },
  {
    name: 'Mystic Emerald',
    style: 'linear-gradient(180deg, #10B981 0%, #064E3B 100%)'
  },
  {
    name: 'Golden Bronze',
    style: 'linear-gradient(220deg, #FBBF24 0%, #78350F 100%)'
  }
];

export const BuilderSidebar: React.FC = () => {
  const { 
    builderState, 
    setBuilderState, 
    reorderSections, 
    toggleSectionVisibility, 
    addCustomWidget, 
    removeWidget,
    resetAll 
  } = useBuilder();

  const [isOpen, setIsOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<'layout' | 'styles' | 'widgets'>('layout');
  const [showHelp, setShowHelp] = useState(false);

  // Helper to trigger section ranking change
  const moveSection = (index: number, direction: 'up' | 'down') => {
    const nextIndex = direction === 'up' ? index - 1 : index + 1;
    if (nextIndex >= 0 && nextIndex < builderState.sections.length) {
      reorderSections(index, nextIndex);
    }
  };

  const handleToggleBuilder = () => {
    setBuilderState(prev => ({
      ...prev,
      isEditing: !prev.isEditing
    }));
  };

  const handleBgChange = (color: string) => {
    setBuilderState(prev => ({
      ...prev,
      stylePreset: {
        ...prev.stylePreset,
        bg: color
      }
    }));
  };

  const handleGradientChange = (grad: string) => {
    setBuilderState(prev => ({
      ...prev,
      stylePreset: {
        ...prev.stylePreset,
        headingGradient: grad
      }
    }));
  };

  const handleMagnetStrengthChange = (strength: number) => {
    setBuilderState(prev => ({
      ...prev,
      stylePreset: {
        ...prev.stylePreset,
        magnetStrength: strength
      }
    }));
  };

  // Instantly dispatch predefined floating block types
  const handleAddNewWidget = (type: 'social' | 'badge' | 'text' | 'sphere' | 'glow') => {
    let label = '';
    let content = '';
    
    if (type === 'badge') {
      label = 'Award Stamp';
      content = '🏆 MOTIONSITES FIRST PRIZE';
    } else if (type === 'social') {
      label = 'Instagram Badge';
      content = '📸 @shine_designer';
    } else if (type === 'text') {
      label = 'Location Capsule';
      content = '📍 Tokyo / San Francisco';
    } else if (type === 'sphere') {
      label = 'Custom Status';
      content = '⚡ AVAILABLE FOR FREELANCE';
    } else if (type === 'glow') {
      label = 'Neon Pulse';
      content = '🔵 SYSTEM ONLINE';
    }

    addCustomWidget({
      type,
      label,
      content,
      // Default to center bounds
      x: 20 + Math.random() * 40,
      y: 20 + Math.random() * 40
    });
  };

  return (
    <>
      {/* FLOATING ACTION ENGINE TOGGLE TABS */}
      <div 
        id="builder-dashboard-toggles"
        className="fixed bottom-6 left-6 z-50 flex items-center gap-3 bg-[#111111]/90 backdrop-blur-md px-4 py-3 rounded-full border border-purple-500/30 shadow-[0_15px_35px_rgba(0,0,0,0.8)]"
      >
        <button
          onClick={handleToggleBuilder}
          className={`flex items-center gap-2 px-4 py-2 rounded-full cursor-pointer transition-all text-xs font-semibold uppercase tracking-wider
            ${builderState.isEditing 
              ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.5)]' 
              : 'bg-[#222] hover:bg-[#333] text-[#D7E2EA]'
            }`}
        >
          <Sparkles size={14} className={builderState.isEditing ? "animate-spin" : ""} />
          {builderState.isEditing ? 'Creator Mode On' : 'Start Builder'}
        </button>

        {builderState.isEditing && (
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-full bg-[#222] hover:bg-[#333] text-[#D7E2EA] cursor-pointer transition-colors"
            title="Configure Styles & Components"
          >
            <Sliders size={14} />
          </button>
        )}
      </div>

      {/* DRAWER COMPONENT */}
      <AnimatePresence>
        {builderState.isEditing && isOpen && (
          <motion.aside
            initial={{ opacity: 0, x: 380 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 380 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-[350px] sm:w-[380px] bg-[#0E0E10] border-l border-white/5 z-50 shadow-[0_0_50px_rgba(0,0,0,0.8)] flex flex-col justify-between"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/5 flex justify-between items-center bg-[#070708]">
              <div>
                <h3 className="text-white font-bold uppercase tracking-wider flex items-center gap-2">
                  <Sparkles size={16} className="text-purple-400" />
                  Motionsites Studio
                </h3>
                <span className="text-[10px] text-purple-400 font-mono font-bold uppercase tracking-widest leading-none">
                  Shine's Portfolio Studio v1.0
                </span>
              </div>
              
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setShowHelp(!showHelp)}
                  className="p-1.5 text-gray-400 hover:text-white rounded hover:bg-[#1A1A1E]"
                  title="Show Guide"
                >
                  <HelpCircle size={15} />
                </button>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 text-gray-400 hover:text-white rounded hover:bg-[#1A1A1E]"
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* Guide overlay */}
            {showHelp && (
              <div className="bg-purple-950/90 text-purple-200 text-xs px-5 py-4 border-b border-purple-500/30">
                <p className="font-semibold text-white mb-1">🎮 Visual Builder controls:</p>
                <ul className="list-disc pl-4 space-y-1">
                  <li><strong>Rearrange:</strong> Move section hierarchy slots live.</li>
                  <li><strong>Styling Presets:</strong> Flip color cards and magnet gravitational forces instantly.</li>
                  <li><strong>Drag & Drop widgets:</strong> Click "Widgets" tab, add capsules, then grab and drag them anywhere across the viewport!</li>
                </ul>
              </div>
            )}

            {/* TAB SELECTORS */}
            <div className="flex border-b border-white/5 px-2 bg-[#0C0C0D]">
              <button
                onClick={() => setActiveTab('layout')}
                className={`flex-1 py-3 text-xs uppercase font-semibold tracking-wider text-center border-b-2 transition-colors cursor-pointer
                  ${activeTab === 'layout' ? 'border-purple-500 text-white' : 'border-transparent text-gray-500 hover:text-gray-300'}`}
              >
                Layout
              </button>
              <button
                onClick={() => setActiveTab('styles')}
                className={`flex-1 py-3 text-xs uppercase font-semibold tracking-wider text-center border-b-2 transition-colors cursor-pointer
                  ${activeTab === 'styles' ? 'border-purple-500 text-white' : 'border-transparent text-gray-500 hover:text-gray-300'}`}
              >
                Styles
              </button>
              <button
                onClick={() => setActiveTab('widgets')}
                className={`flex-1 py-3 text-xs uppercase font-semibold tracking-wider text-center border-b-2 transition-colors cursor-pointer
                  ${activeTab === 'widgets' ? 'border-purple-500 text-white' : 'border-transparent text-gray-500 hover:text-gray-300'}`}
              >
                Widgets
              </button>
            </div>

            {/* SCROLLABLE TOOL CONTENT */}
            <div className="flex-grow overflow-y-auto p-6 space-y-6">
              
              {/* TAB 1: SECTION ORDERS */}
              {activeTab === 'layout' && (
                <div id="layout-manager-controls" className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h5 className="text-white text-xs uppercase tracking-widest font-bold flex items-center gap-1">
                      <Layers size={12} className="text-purple-400" /> Rearrange sections
                    </h5>
                  </div>
                  <p className="text-gray-500 text-[11px]">
                    Arrange the live loading order of Shine's portfolio sections dynamically. Use the control arrow keys to stack them.
                  </p>

                  <div className="space-y-2 mt-2">
                    {builderState.sections.map((section, idx) => (
                      <div 
                        key={section.id}
                        className="flex items-center justify-between bg-[#151518] border border-white/5 px-3.5 py-3 rounded-xl hover:border-purple-500/20 transition-all shadow"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="text-[10px] bg-purple-950 text-purple-400 rounded-md w-5 h-5 flex items-center justify-center font-bold">
                            {idx + 1}
                          </span>
                          <span className="text-xs font-medium text-gray-300 uppercase tracking-wide">
                            {section.name}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          {/* Visibility Eye Toggle */}
                          <button
                            onClick={() => toggleSectionVisibility(section.id)}
                            className={`p-1 rounded cursor-pointer transition-colors ${section.visible ? 'text-purple-400 hover:bg-[#202025]' : 'text-gray-600 hover:bg-[#202025]'}`}
                            title={section.visible ? "Hide Section" : "Show Section"}
                          >
                            {section.visible ? <Eye size={13} /> : <EyeOff size={13} />}
                          </button>

                          {/* Move up */}
                          <button
                            onClick={() => moveSection(idx, 'up')}
                            disabled={idx === 0}
                            className={`p-1 rounded transition-colors ${idx === 0 ? 'text-gray-700' : 'text-gray-300 hover:bg-[#202025] cursor-pointer'}`}
                          >
                            <ArrowUp size={13} />
                          </button>

                          {/* Move down */}
                          <button
                            onClick={() => moveSection(idx, 'down')}
                            disabled={idx === builderState.sections.length - 1}
                            className={`p-1 rounded transition-colors ${idx === builderState.sections.length - 1 ? 'text-gray-700' : 'text-gray-300 hover:bg-[#202025] cursor-pointer'}`}
                          >
                            <ArrowDown size={13} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 2: STYLES PRESETS */}
              {activeTab === 'styles' && (
                <div id="style-presets-controls" className="space-y-5">
                  {/* Heading Gradient Selection */}
                  <div className="space-y-2">
                    <h5 className="text-white text-xs uppercase tracking-widest font-bold flex items-center gap-1">
                      <Sparkles size={12} className="text-purple-400" /> Header gradient tones
                    </h5>
                    <div className="grid grid-cols-1 gap-2 mt-2">
                      {GRADIENT_PRESETS.map((gp, i) => {
                        const isSelected = builderState.stylePreset.headingGradient === gp.style;
                        return (
                          <button
                            key={i}
                            onClick={() => handleGradientChange(gp.style)}
                            className={`w-full flex items-center justify-between p-3 rounded-xl border text-left cursor-pointer transition-all
                              ${isSelected ? 'bg-[#151518] border-purple-500/70 text-white' : 'bg-[#121214] border-white/5 text-gray-400 hover:border-white/10'}`}
                          >
                            <span className="text-xs font-medium uppercase tracking-wide">{gp.name}</span>
                            <div 
                              className="w-16 h-3 rounded shadow-inner"
                              style={{ background: gp.style }}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Portals Background Hue */}
                  <div className="space-y-2 border-t border-white/5 pt-4">
                    <h5 className="text-white text-xs uppercase tracking-widest font-bold">
                      Canvas background hue
                    </h5>
                    <div className="flex gap-2">
                      {[
                        { color: '#0C0C0C', name: 'Obsidian Black' },
                        { color: '#090510', name: 'Royal Astral' },
                        { color: '#03080F', name: 'Cyber Sea' }
                      ].map((bgItem, key) => {
                        const isCurrent = builderState.stylePreset.bg === bgItem.color;
                        return (
                          <button
                            key={key}
                            onClick={() => handleBgChange(bgItem.color)}
                            className={`flex-1 p-2 rounded-lg border text-center transition-all cursor-pointer ${isCurrent ? 'bg-purple-950/20 border-purple-500' : 'bg-[#111] border-white/5'}`}
                            title={bgItem.name}
                          >
                            <div className="w-5 h-5 rounded-full mx-auto border border-white/10 mb-1" style={{ backgroundColor: bgItem.color }} />
                            <span className="text-[9px] text-gray-400 block truncate">{bgItem.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Portrait Magnet gravity slider */}
                  <div className="space-y-2 border-t border-white/5 pt-4">
                    <div className="flex justify-between items-center">
                      <h5 className="text-white text-xs uppercase tracking-widest font-bold">
                        Avatar Magnet Gravity
                      </h5>
                      <span className="text-xs font-mono text-purple-400 font-bold bg-purple-950 px-1.5 py-0.5 rounded">
                        x{builderState.stylePreset.magnetStrength}
                      </span>
                    </div>
                    <p className="text-gray-500 text-[10px]">
                      A high factor renders subtle motion tracking, lower integers drive major absolute translation.
                    </p>
                    <input
                      type="range"
                      min={1}
                      max={12}
                      step={1}
                      value={builderState.stylePreset.magnetStrength}
                      onChange={(e) => handleMagnetStrengthChange(Number(e.target.value))}
                      className="w-full h-1.5 bg-[#202025] rounded-lg appearance-none cursor-pointer accent-purple-500"
                    />
                  </div>
                </div>
              )}

              {/* TAB 3: CUSTOM DRAGGABLE WIDGETS */}
              {activeTab === 'widgets' && (
                <div id="draggable-widgets-panel" className="space-y-4">
                  <h5 className="text-white text-xs uppercase tracking-widest font-bold">
                    Inject Builder Items
                  </h5>
                  <p className="text-gray-500 text-[11px]">
                    Click any element to deploy it directly onto the viewport, then **DRAG it anywhere** across the screen to create your customized branding layouts!
                  </p>

                  <div className="grid grid-cols-1 gap-2">
                    {[
                      { type: 'badge', title: '★ Golden Stamp Trophy', desc: 'Adds professional accolades label.' },
                      { type: 'social', title: '🏀 Social Handle Capsule', desc: 'Pill linking active channels.' },
                      { type: 'text', title: '📍 Double Location Flag', desc: 'Sizable dual cities coordinate block.' },
                      { type: 'sphere', title: '⚡ Freelance Active Badge', desc: 'Urgent hiring status indicator.' },
                      { type: 'glow', title: '🔵 System Pulsing Light', desc: 'Ambient radar-like glow ornament.' }
                    ].map((widgetMeta, i) => (
                      <button
                        key={i}
                        onClick={() => handleAddNewWidget(widgetMeta.type as any)}
                        className="w-full p-3 bg-[#131316] border border-white/5 hover:border-purple-500/35 hover:bg-[#19191E] rounded-xl flex items-center justify-between cursor-pointer transition-all text-left"
                      >
                        <div className="flex-grow pr-2">
                          <span className="text-xs font-semibold text-gray-200 block">{widgetMeta.title}</span>
                          <span className="text-[10px] text-gray-500 font-light block leading-tight">{widgetMeta.desc}</span>
                        </div>
                        <Plus size={14} className="text-purple-400" />
                      </button>
                    ))}
                  </div>

                  {/* List of currently spawned widgets */}
                  {builderState.widgets.length > 0 && (
                    <div className="border-t border-white/5 pt-4 space-y-2">
                      <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold block">
                        Deployed widgets ({builderState.widgets.length})
                      </span>
                      
                      <div className="space-y-1">
                        {builderState.widgets.map(w => (
                          <div 
                            key={w.id}
                            className="bg-[#1A1A1E] px-3 py-1.5 rounded-lg flex items-center justify-between text-xs"
                          >
                            <span className="text-gray-300 font-medium truncate max-w-[150px]">{w.content}</span>
                            <button
                              onClick={() => removeWidget(w.id)}
                              className="text-red-500 hover:bg-red-500/10 p-1 rounded-md transition-colors"
                              title="Delete Item"
                            >
                              <Trash2 size={11} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

            </div>

            {/* RESET / RESTORE DEFAULTS CARD */}
            <div className="p-6 bg-[#070708] border-t border-white/5 space-y-3">
              <button
                onClick={resetAll}
                className="w-full py-2 px-4 bg-[#1F1F24] hover:bg-[#2A2A30] text-gray-300 text-xs font-bold uppercase tracking-widest rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <RotateCcw size={12} />
                Reset Canvas Defaults
              </button>

              <button
                onClick={() => setIsOpen(false)}
                className="w-full py-2 px-4 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold uppercase tracking-widest rounded-xl transition-colors cursor-pointer text-center"
              >
                Close Panel
              </button>
            </div>
            
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
};

// COMPONENT DEFINITION FOR DRAGGABLE FLOATING INTERACTIVE WIDGETS
export const VisualCanvasWidget: React.FC<{ widget: CustomWidget }> = ({ widget }) => {
  const { builderState, updateWidgetPosition, removeWidget } = useBuilder();

  // Handle position change on drag end to keep state synchronized
  const handleDragEnd = (_event: any, info: any) => {
    // Calculate relative percentage coordinates to support responsive scaling
    const containerWidth = window.innerWidth;
    const containerHeight = window.innerHeight;
    
    const dragX = info.point.x;
    const dragY = info.point.y;
    
    const percentageX = (dragX / containerWidth) * 100;
    const percentageY = (dragY / containerHeight) * 100;

    // Constrain relative coordinate limits
    updateWidgetPosition(
      widget.id, 
      Math.max(5, Math.min(90, percentageX)), 
      Math.max(5, Math.min(90, percentageY))
    );
  };

  return (
    <motion.div
      drag
      dragMomentum={false}
      onDragEnd={handleDragEnd}
      style={{
        position: 'fixed',
        left: `${widget.x}vw`,
        top: `${widget.y}vh`,
        zIndex: 40,
        cursor: builderState.isEditing ? 'grab' : 'default',
        touchAction: 'none'
      }}
      className={`group px-4 py-2.5 rounded-full select-none shadow-[0_10px_30px_rgba(0,0,0,0.6)] flex items-center gap-2 border border-purple-500/30 backdrop-blur-md active:cursor-grabbing font-sans
        ${widget.type === 'glow' ? 'bg-[#3B82F6]/10 border-blue-500/40' : 'bg-black/80'}`}
    >
      <Move size={11} className={`text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity ${builderState.isEditing ? '' : 'hidden'}`} />
      
      <span className="text-xs text-white font-semibold uppercase tracking-wider font-mono">
        {widget.content}
      </span>

      {builderState.isEditing && (
        <button
          onClick={() => removeWidget(widget.id)}
          className="w-4 h-4 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center text-[8px] cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity ml-1"
          title="Delete"
        >
          ✕
        </button>
      )}
    </motion.div>
  );
};
