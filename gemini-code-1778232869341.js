import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import { Plus, X, Mic, Image as ImageIcon, Clock, Upload, Trash2 } from 'lucide-react';

// --- 视觉滤镜定义 (用于模拟视频中的像素/点阵感) ---
const VisualFilters = () => (
  <svg style={{ position: 'absolute', width: 0, height: 0 }}>
    <filter id="digital-noise">
      <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
      <feColorMatrix type="saturate" values="0" />
      <feComponentTransfer>
        <feFuncR type="discrete" tableValues="0 1" />
      </feComponentTransfer>
      <feComposite operator="in" in2="SourceGraphic" />
    </filter>
  </svg>
);

// --- 背景微粒 ---
const BackgroundSpace = () => (
  <div className="fixed inset-0 bg-[#050505] overflow-hidden pointer-events-none z-0">
    {[...Array(40)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute bg-white rounded-full"
        style={{
          width: Math.random() * 2 + 'px',
          height: Math.random() * 2 + 'px',
          left: Math.random() * 100 + '%',
          top: Math.random() * 100 + '%',
        }}
        animate={{
          opacity: [0.1, 0.4, 0.1],
          scale: [1, 1.5, 1],
        }}
        transition={{
          duration: Math.random() * 4 + 2,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    ))}
    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80" />
  </div>
);

// --- 核心组件：数字花朵标本 ---
const FlowerSpecimen = ({ isSelected, isHovered, type, images = [] }) => {
  return (
    <div className="relative flex items-center justify-center">
      {/* 花朵主体 - 模拟视频中的点阵/线框感 */}
      <motion.div
        animate={{ 
          rotate: isSelected ? [0, 5, -5, 0] : [0, 2, -2, 0],
          scale: isSelected ? 1.8 : 1
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative"
      >
        <svg viewBox="0 0 100 120" className="w-32 h-40 text-white/90 drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
          {/* 花茎 */}
          <motion.path 
            d="M50 120 Q45 80 50 40" 
            stroke="currentColor" 
            strokeWidth="0.5" 
            fill="none" 
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
          />
          {/* 抽象花瓣 - 线框风格 */}
          {[0, 60, 120, 180, 240, 300].map((angle, i) => (
            <motion.path
              key={i}
              d="M50 40 Q70 10 50 0 Q30 10 50 40"
              fill={isSelected ? "rgba(255,255,255,0.15)" : "transparent"}
              stroke="currentColor"
              strokeWidth="0.3"
              style={{ transformOrigin: '50px 40px', rotate: angle }}
              animate={isSelected ? { 
                scale: [1, 1.1, 1],
                rotate: [angle, angle + 5, angle] 
              } : {}}
              transition={{ duration: 4, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
          {/* 核心节点 */}
          <circle cx="50" cy="40" r="2" fill="currentColor" />
        </svg>

        {/* 绽放时的噪点图层 */}
        {isSelected && (
          <div 
            className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-50"
            style={{ filter: 'url(#digital-noise)' }}
          />
        )}
      </motion.div>

      {/* 绽放时的图片碎片闪烁 (Synaptic Flicker) */}
      <AnimatePresence>
        {isSelected && (
          <div className="absolute inset-0 z-50 pointer-events-none">
            {images.map((img, idx) => (
              <motion.div
                key={idx}
                className="absolute w-24 h-24 border border-white/20 bg-black overflow-hidden"
                style={{
                  top: `${Math.random() * 200 - 100}px`,
                  left: `${Math.random() * 200 - 100}px`,
                  rotate: `${Math.random() * 40 - 20}deg`,
                }}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ 
                  opacity: [0, 1, 0, 1, 0],
                  scale: [0.8, 1, 0.9, 1.1, 1],
                }}
                transition={{ 
                  duration: 0.5, 
                  repeat: Infinity, 
                  delay: idx * 0.1,
                  repeatDelay: Math.random() * 2 
                }}
              >
                <img src={img} className="w-full h-full object-cover grayscale brightness-125" alt="" />
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function MemoryGarden() {
  const [memories, setMemories] = useState([
    { id: 1, title: "沉默的夏天", type: "人", date: "2024.07", desc: "那些未说出口的话，都变成了深海里的泡沫。", x: 25, y: 30, images: ["https://picsum.photos/seed/a1/300/300?grayscale", "https://picsum.photos/seed/a2/300/300?grayscale"] },
    { id: 2, title: "数字荒野", type: "阶段", date: "2023.11", desc: "我们在代码中寻找呼吸的频率。", x: 70, y: 45, images: ["https://picsum.photos/seed/b1/300/300?grayscale"] },
  ]);

  const [selectedId, setSelectedId] = useState(null);
  const [isCreating, setIsNewOpen] = useState(false);
  const [newMemory, setNewMemory] = useState({ title: '', type: '人', date: '', desc: '', images: [] });

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    const urls = files.map(file => URL.createObjectURL(file));
    setNewMemory(prev => ({ ...prev, images: [...prev.images, ...urls] }));
  };

  const createFlower = () => {
    if (!newMemory.title) return;
    const item = {
      ...newMemory,
      id: Date.now(),
      x: Math.random() * 60 + 20,
      y: Math.random() * 60 + 20,
    };
    setMemories([...memories, item]);
    setIsNewOpen(false);
    setNewMemory({ title: '', type: '人', date: '', desc: '', images: [] });
  };

  const selectedMemory = memories.find(m => m.id === selectedId);

  return (
    <div className="relative w-screen h-screen bg-[#050505] text-white font-light selection:bg-white/20 overflow-hidden">
      <VisualFilters />
      <BackgroundSpace />

      {/* 顶部标题与导航 */}
      <header className="fixed top-0 left-0 w-full p-10 flex justify-between items-end z-50 pointer-events-none">
        <div className="pointer-events-auto">
          <h1 className="text-xl tracking-[0.3em] font-extralight uppercase opacity-60">Memory Garden</h1>
          <p className="text-[10px] tracking-[0.2em] opacity-30 mt-2 font-mono">DIGITAL SPECIMEN ARCHIVE v1.0</p>
        </div>
        <button 
          onClick={() => setIsNewOpen(true)}
          className="pointer-events-auto flex items-center gap-3 px-6 py-2 border border-white/10 bg-white/5 hover:bg-white/10 transition-all backdrop-blur-md rounded-full text-xs tracking-widest"
        >
          <Plus size={14} /> 新建记忆
        </button>
      </header>

      {/* 花朵展示空间 */}
      <main className="relative w-full h-full">
        {memories.map((m) => {
          const isActive = selectedId === m.id;
          const isDimmed = selectedId && !isActive;

          return (
            <motion.div
              key={m.id}
              className={`absolute cursor-pointer ${isActive ? 'z-40' : 'z-10'}`}
              style={{ left: `${m.x}%`, top: `${m.y}%`, x: '-50%', y: '-50%' }}
              animate={{ 
                opacity: isDimmed ? 0.05 : 1,
                scale: isActive ? 1 : 1,
                x: isActive ? 'calc(30vw - 50%)' : '-50%',
                y: isActive ? '0' : '0'
              }}
              transition={{ type: 'spring', damping: 25, stiffness: 100 }}
              onClick={() => setSelectedId(isActive ? null : m.id)}
            >
              <FlowerSpecimen isSelected={isActive} type={m.type} images={m.images} />
              
              {!selectedId && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute top-full mt-4 text-center w-40 -left-10 pointer-events-none"
                >
                  <p className="text-[10px] tracking-widest opacity-40 uppercase">{m.date}</p>
                  <p className="text-sm tracking-widest mt-1">{m.title}</p>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </main>

      {/* 右侧详情面板 (玻璃拟态) */}
      <AnimatePresence>
        {selectedId && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-[450px] bg-black/40 backdrop-blur-[40px] border-l border-white/5 p-16 z-50 overflow-y-auto"
          >
            <button onClick={() => setSelectedId(null)} className="absolute top-10 right-10 opacity-30 hover:opacity-100 transition-opacity">
              <X size={24} />
            </button>

            <div className="mt-20">
              <span className="text-[10px] tracking-[0.4em] text-white/30 uppercase">{selectedMemory?.type} // {selectedMemory?.date}</span>
              <h2 className="text-4xl font-extralight tracking-tight mt-6 mb-10">{selectedMemory?.title}</h2>
              
              <div className="h-px w-20 bg-white/20 mb-10" />
              
              <p className="text-white/60 leading-relaxed font-extralight text-sm italic mb-12">
                “{selectedMemory?.desc}”
              </p>

              {/* 语音占位 */}
              <div className="flex items-center gap-4 bg-white/5 p-4 rounded-lg border border-white/5 mb-12 group cursor-pointer hover:bg-white/10 transition-all">
                <Mic size={16} className="text-white/40 group-hover:text-white transition-colors" />
                <div className="flex-1 flex gap-1 h-4 items-center">
                  {[...Array(12)].map((_, i) => (
                    <div key={i} className="w-1 bg-white/20 rounded-full" style={{ height: Math.random() * 100 + '%' }} />
                  ))}
                </div>
                <span className="text-[10px] font-mono opacity-20">00:12</span>
              </div>

              {/* 照片网格 */}
              <div className="grid grid-cols-2 gap-3">
                {selectedMemory?.images.map((img, i) => (
                  <div key={i} className="aspect-square bg-white/5 border border-white/5 overflow-hidden group">
                    <img src={img} className="w-full h-full object-cover grayscale opacity-50 group-hover:opacity-100 transition-opacity duration-500" alt="" />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 新建弹窗 */}
      <AnimatePresence>
        {isCreating && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
              onClick={() => setIsNewOpen(false)}
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative w-full max-w-xl bg-white/5 border border-white/10 backdrop-blur-2xl p-12 rounded-2xl"
            >
              <h3 className="text-2xl font-extralight tracking-widest mb-10">培育新记忆标本</h3>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest opacity-30">记忆名称</label>
                  <input 
                    type="text" 
                    value={newMemory.title}
                    onChange={e => setNewMemory({...newMemory, title: e.target.value})}
                    className="w-full bg-white/5 border-b border-white/10 py-2 outline-none focus:border-white/30 transition-colors"
                  />
                </div>

                <div className="grid grid-cols-2 gap-10">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest opacity-30">类型</label>
                    <select 
                      value={newMemory.type}
                      onChange={e => setNewMemory({...newMemory, type: e.target.value})}
                      className="w-full bg-transparent border-b border-white/10 py-2 outline-none focus:border-white/30"
                    >
                      <option className="bg-black" value="人">人 (SPECIMEN A)</option>
                      <option className="bg-black" value="事件">事件 (SPECIMEN B)</option>
                      <option className="bg-black" value="阶段">阶段 (SPECIMEN C)</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest opacity-30">时间节点</label>
                    <input 
                      type="text" 
                      placeholder="YYYY.MM"
                      value={newMemory.date}
                      onChange={e => setNewMemory({...newMemory, date: e.target.value})}
                      className="w-full bg-white/5 border-b border-white/10 py-2 outline-none focus:border-white/30 font-mono text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest opacity-30">记忆描述</label>
                  <textarea 
                    value={newMemory.desc}
                    onChange={e => setNewMemory({...newMemory, desc: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 p-4 h-24 outline-none focus:border-white/30 text-sm font-extralight"
                  />
                </div>

                {/* 图片上传区域 */}
                <div className="space-y-4">
                  <label className="text-[10px] uppercase tracking-widest opacity-30">记忆碎片 (多选照片)</label>
                  <div className="flex flex-wrap gap-3">
                    {newMemory.images.map((url, i) => (
                      <div key={i} className="w-16 h-16 border border-white/10 relative">
                        <img src={url} className="w-full h-full object-cover grayscale" alt="" />
                        <button 
                          onClick={() => setNewMemory(p => ({...p, images: p.images.filter((_, idx)=>idx!==i)}))}
                          className="absolute -top-2 -right-2 bg-black border border-white/10 p-1 rounded-full"
                        >
                          <X size={10} />
                        </button>
                      </div>
                    ))}
                    <label className="w-16 h-16 border border-dashed border-white/20 flex items-center justify-center cursor-pointer hover:bg-white/5 transition-colors">
                      <input type="file" multiple className="hidden" onChange={handleFileUpload} accept="image/*" />
                      <Upload size={16} className="opacity-20" />
                    </label>
                  </div>
                </div>

                <button 
                  onClick={createFlower}
                  className="w-full py-4 mt-8 bg-white text-black text-xs font-bold tracking-[0.4em] uppercase hover:bg-gray-200 transition-all rounded-full"
                >
                  启动生长程序
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}