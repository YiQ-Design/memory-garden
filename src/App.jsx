import React, { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Mic, Plus, Upload, X } from 'lucide-react';

const seeded = (seed) => {
  const value = Math.sin(seed * 999) * 10000;
  return value - Math.floor(value);
};

const sampleImages = [
  'https://picsum.photos/seed/memory-a1/500/500?grayscale',
  'https://picsum.photos/seed/memory-a2/500/500?grayscale',
  'https://picsum.photos/seed/memory-b1/500/500?grayscale',
  'https://picsum.photos/seed/memory-c1/500/500?grayscale',
  'https://picsum.photos/seed/memory-d1/500/500?grayscale',
  'https://picsum.photos/seed/memory-d2/500/500?grayscale',
  'https://picsum.photos/seed/memory-e1/500/500?grayscale',
  'https://picsum.photos/seed/memory-e2/500/500?grayscale',
  'https://picsum.photos/seed/memory-f1/500/500?grayscale',
  'https://picsum.photos/seed/memory-f2/500/500?grayscale',
];

const initialMemories = [
  {
    id: 1,
    title: '沉默的夏天',
    type: '人',
    date: '2024.07',
    desc: '那些未说出口的话，都变成了深海里的泡沫。',
    x: 48,
    y: 46,
    images: [sampleImages[0], sampleImages[1], sampleImages[4]],
  },
  {
    id: 2,
    title: '数字荒野',
    type: '阶段',
    date: '2023.11',
    desc: '我们在代码中寻找呼吸的频率。',
    x: 66,
    y: 38,
    images: [sampleImages[2], sampleImages[3], sampleImages[5]],
  },
  {
    id: 3,
    title: '雾中回声',
    type: '事件',
    date: '2025.02',
    desc: '某个声音反复返回，像被黑色温室保存下来的微弱电流。',
    x: 33,
    y: 58,
    images: [sampleImages[6], sampleImages[7], sampleImages[1]],
  },
  {
    id: 4,
    title: '白色档案',
    type: '人',
    date: '2022.05',
    desc: '她的轮廓在低分辨率梦境里闪烁，每一次靠近都重新失焦。',
    x: 76,
    y: 66,
    images: [sampleImages[8], sampleImages[9], sampleImages[0]],
  },
  {
    id: 5,
    title: '凌晨接口',
    type: '阶段',
    date: '2026.01',
    desc: '植物像一段未完成的协议，在静默中持续生长。',
    x: 24,
    y: 31,
    images: [sampleImages[3], sampleImages[6], sampleImages[9]],
  },
];

const VisualFilters = () => (
  <svg className="absolute h-0 w-0" aria-hidden="true">
    <filter id="digital-noise">
      <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch" />
      <feColorMatrix type="saturate" values="0" />
      <feComponentTransfer>
        <feFuncR type="discrete" tableValues="0 1" />
      </feComponentTransfer>
      <feComposite operator="in" in2="SourceGraphic" />
    </filter>
  </svg>
);

const BackgroundSpace = () => {
  const particles = useMemo(
    () =>
      Array.from({ length: 118 }, (_, i) => ({
        id: i,
        size: 0.6 + seeded(i + 2) * 3.2,
        left: seeded(i + 11) * 100,
        top: seeded(i + 19) * 100,
        blur: seeded(i + 29) > 0.68,
        delay: seeded(i + 31) * 7,
        duration: 8 + seeded(i + 43) * 16,
      })),
    [],
  );

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-[#030303]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_48%_18%,rgba(255,255,255,0.16),transparent_22rem),radial-gradient(circle_at_16%_70%,rgba(150,150,150,0.12),transparent_20rem),radial-gradient(circle_at_84%_42%,rgba(255,255,255,0.07),transparent_17rem),linear-gradient(180deg,#090909,#020202_62%,#000)]" />
      <motion.div
        className="fog-bank absolute left-[-16%] top-[8%] h-[46vh] w-[132vw] opacity-60"
        animate={{ x: ['-5%', '6%', '-5%'], opacity: [0.36, 0.62, 0.42] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="fog-bank absolute bottom-[-12%] right-[-22%] h-[52vh] w-[126vw] opacity-45"
        animate={{ x: ['5%', '-8%', '5%'], y: ['0%', '-5%', '0%'] }}
        transition={{ duration: 34, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="grain-layer absolute inset-0 opacity-[0.16]" />
      <div className="scanlines absolute inset-0 opacity-[0.055]" />
      <div className="cinema-vignette absolute inset-0" />
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className={`absolute rounded-full bg-white ${particle.blur ? 'blur-[2px]' : ''}`}
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.left}%`,
            top: `${particle.top}%`,
          }}
          animate={{ opacity: [0.03, 0.34, 0.08], y: [0, -24 - particle.size * 5, 0], scale: [0.65, 1.5, 0.9] }}
          transition={{ duration: particle.duration, repeat: Infinity, delay: particle.delay, ease: 'easeInOut' }}
        />
      ))}
      <motion.div
        className="absolute left-1/2 top-1/2 h-[64vmin] w-[64vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.04]"
        animate={{ rotate: 360 }}
        transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  );
};

const BreathingFragmentPhotos = ({ memoryId, images = [], onReplaceImage }) => {
  const inputRefs = useRef({});
  const fragments = useMemo(
    () =>
      images.flatMap((img, imageIndex) =>
        Array.from({ length: 2 }, (_, copy) => {
          const seed = memoryId + imageIndex * 41 + copy * 101;
          return {
            id: `${imageIndex}-${copy}`,
            img,
            imageIndex,
            left: seeded(seed + 1) * 310 - 155,
            top: seeded(seed + 3) * 250 - 138,
            width: 50 + seeded(seed + 5) * 58,
            height: 62 + seeded(seed + 7) * 72,
            rotate: seeded(seed + 9) * 48 - 24,
            delay: seeded(seed + 11) * 4.5,
            duration: 5.8 + seeded(seed + 13) * 5.2,
          };
        }),
      ),
    [images, memoryId],
  );

  const handlePick = (imageIndex, event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    onReplaceImage(memoryId, imageIndex, URL.createObjectURL(file));
    event.target.value = '';
  };

  if (!images.length) return null;

  return (
    <div className="absolute inset-0 z-30">
      {images.map((_, imageIndex) => (
        <input
          key={imageIndex}
          ref={(node) => {
            if (node) inputRefs.current[imageIndex] = node;
          }}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(event) => handlePick(imageIndex, event)}
        />
      ))}
      {fragments.map((fragment) => (
        <motion.button
          key={fragment.id}
          type="button"
          className="memory-echo absolute overflow-hidden bg-white/[0.025] text-left shadow-[0_0_38px_rgba(255,255,255,0.12)]"
          style={{
            left: `calc(50% + ${fragment.left}px)`,
            top: `calc(50% + ${fragment.top}px)`,
            width: fragment.width,
            height: fragment.height,
            rotate: `${fragment.rotate}deg`,
          }}
          initial={{ opacity: 0.08, scale: 0.86, filter: 'blur(9px)' }}
          animate={{
            opacity: [0.1, 0.7, 0.18, 0.46, 0.12],
            scale: [0.9, 1.04, 0.96, 1.08, 0.92],
            filter: ['blur(10px)', 'blur(1.2px)', 'blur(7px)', 'blur(2.4px)', 'blur(12px)'],
          }}
          transition={{
            duration: fragment.duration,
            repeat: Infinity,
            delay: fragment.delay,
            ease: 'easeInOut',
          }}
          onPointerDown={(event) => event.stopPropagation()}
          onClick={(event) => {
            event.stopPropagation();
            inputRefs.current[fragment.imageIndex]?.click();
          }}
        >
          <img src={fragment.img} className="h-full w-full object-cover grayscale opacity-75 contrast-150 brightness-110" alt="" />
        </motion.button>
      ))}
    </div>
  );
};

const FlowerSpecimen = ({ memory, isSelected, onReplaceImage }) => {
  const id = memory.id;
  const pollen = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        x: seeded(id + i * 5) * 190 - 95,
        y: seeded(id + i * 9) * 176 - 110,
        size: 1 + seeded(id + i * 15) * 2.8,
        delay: seeded(id + i * 21) * 3,
      })),
    [id],
  );
  const veins = useMemo(
    () =>
      Array.from({ length: 11 }, (_, i) => ({
        id: i,
        side: i % 2 === 0 ? 1 : -1,
        y: 118 - i * 9,
        reach: 18 + seeded(id + i * 4) * 22,
      })),
    [id],
  );

  return (
    <div className="organism-shell group relative flex items-center justify-center">
      <div className="absolute h-64 w-64 rounded-full bg-white/[0.035] blur-3xl transition duration-700 group-hover:bg-white/[0.065]" />
      <BreathingFragmentPhotos memoryId={id} images={memory.images} onReplaceImage={onReplaceImage} />
      <motion.div
        animate={{
          rotate: isSelected ? [0, 1.8, -1.2, 0] : [0, 0.7, -0.7, 0],
          scale: isSelected ? [1.55, 1.62, 1.55] : [1, 1.035, 1],
        }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10"
      >
        <svg viewBox="0 0 150 190" className="h-56 w-44 text-white/86 drop-shadow-[0_0_30px_rgba(255,255,255,0.20)]">
          <motion.path
            d="M74 184 C67 141 64 105 75 70 C82 46 74 31 62 18"
            stroke="currentColor"
            strokeWidth="0.7"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.2 }}
          />
          <motion.path
            d="M76 72 C91 48 104 43 119 55 C103 60 91 70 78 92"
            fill="rgba(255,255,255,0.055)"
            stroke="currentColor"
            strokeWidth="0.38"
            animate={{ opacity: [0.4, 0.85, 0.45] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d="M70 95 C49 72 35 72 23 88 C44 90 56 99 69 119"
            fill="rgba(255,255,255,0.04)"
            stroke="currentColor"
            strokeWidth="0.34"
            animate={{ opacity: [0.28, 0.7, 0.34] }}
            transition={{ duration: 6.3, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
          />
          {veins.map((vein) => (
            <motion.path
              key={vein.id}
              d={`M74 ${vein.y} C${74 + vein.side * 8} ${vein.y - 9}, ${74 + vein.side * vein.reach} ${vein.y - 15}, ${74 + vein.side * (vein.reach + 8)} ${vein.y - 28}`}
              stroke="currentColor"
              strokeWidth="0.18"
              strokeDasharray="1 4"
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: [0.35, 1, 0.6], opacity: [0.12, 0.58, 0.18] }}
              transition={{ duration: 5.6 + vein.id * 0.2, repeat: Infinity, delay: vein.id * 0.18 }}
            />
          ))}
          {[0, 33, 71, 114, 162, 213, 262, 311].map((angle, i) => (
            <motion.path
              key={angle}
              d="M76 62 C105 19 83 3 75 13 C67 0 39 20 73 64 C51 50 39 59 37 76 C54 75 65 72 76 62"
              fill={isSelected ? 'rgba(255,255,255,0.09)' : 'rgba(255,255,255,0.025)'}
              stroke="currentColor"
              strokeWidth="0.25"
              style={{ transformOrigin: '75px 66px', rotate: angle, opacity: 0.34 + i * 0.035 }}
              animate={{ scale: isSelected ? [0.94, 1.08, 0.98] : [0.9, 1, 0.92], rotate: [angle - 1.2, angle + 2.6, angle - 1.2] }}
              transition={{ duration: 6 + i * 0.25, repeat: Infinity, delay: i * 0.18, ease: 'easeInOut' }}
            />
          ))}
          <motion.circle cx="75" cy="66" r="3" fill="currentColor" animate={{ r: [2, 3.4, 2.2], opacity: [0.5, 1, 0.55] }} transition={{ duration: 3.2, repeat: Infinity }} />
          <circle cx="75" cy="66" r="17" fill="none" stroke="currentColor" strokeDasharray="1 7" strokeWidth="0.28" opacity="0.62" />
          <circle cx="75" cy="66" r="31" fill="none" stroke="currentColor" strokeDasharray="0.5 10" strokeWidth="0.2" opacity="0.32" />
        </svg>
        <div className="absolute inset-x-7 bottom-0 h-24 bg-white/10 blur-3xl" />
        {isSelected && <div className="absolute inset-0 opacity-50 mix-blend-overlay" style={{ filter: 'url(#digital-noise)' }} />}
      </motion.div>

      {pollen.map((dot) => (
        <motion.span
          key={dot.id}
          className="pointer-events-none absolute z-20 rounded-full bg-white/75 shadow-[0_0_12px_rgba(255,255,255,0.35)]"
          style={{ width: dot.size, height: dot.size, left: `calc(50% + ${dot.x}px)`, top: `calc(50% + ${dot.y}px)` }}
          animate={{ opacity: [0, isSelected ? 0.76 : 0.34, 0], y: [10, -10, -22], scale: [0.4, 1.2, 0.3] }}
          transition={{ duration: 3.8 + dot.size, repeat: Infinity, delay: dot.delay, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
};

const DetailPanel = ({ memory, onClose }) => (
  <motion.aside
    initial={{ x: '100%' }}
    animate={{ x: 0 }}
    exit={{ x: '100%' }}
    transition={{ type: 'spring', damping: 31, stiffness: 210 }}
    className="glass-panel fixed bottom-0 right-0 top-0 z-50 w-full overflow-y-auto p-8 sm:w-[470px] sm:p-14"
  >
    <button onClick={onClose} className="glass-control absolute right-8 top-8 flex h-10 w-10 items-center justify-center rounded-full text-white/42 transition hover:text-white">
      <X size={24} />
    </button>

    <div className="mt-20">
      <span className="font-mono text-[9px] uppercase tracking-[0.45em] text-white/32">
        {memory.type} // {memory.date}
      </span>
      <h2 className="mb-10 mt-6 text-4xl font-thin tracking-normal text-white/92">{memory.title}</h2>
      <div className="mb-10 h-px w-20 bg-white/20" />
      <p className="mb-12 text-sm font-extralight italic leading-loose text-white/58">"{memory.desc}"</p>

      <div className="glass-control mb-12 flex items-center gap-4 rounded-full px-5 py-4">
        <Mic size={16} className="text-white/45" />
        <div className="flex h-5 flex-1 items-center gap-1">
          {Array.from({ length: 18 }, (_, i) => (
            <span key={i} className="w-1 rounded-full bg-white/25" style={{ height: `${18 + seeded(i + memory.id) * 82}%` }} />
          ))}
        </div>
        <span className="font-mono text-[10px] text-white/28">00:12</span>
      </div>

      <div className="memory-residue-field relative h-80 overflow-hidden rounded-lg border border-white/[0.06] bg-black/15">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.07),transparent_15rem)]" />
        {memory.images.map((img, i) => (
          <motion.div
            key={`${img}-${i}`}
            className="memory-echo pointer-events-auto absolute h-36 w-28 overflow-hidden"
            style={{
              left: `${12 + seeded(memory.id + i * 11) * 58}%`,
              top: `${8 + seeded(memory.id + i * 17) * 48}%`,
              rotate: `${seeded(memory.id + i * 23) * 34 - 17}deg`,
            }}
            animate={{ opacity: [0.1, 0.7, 0.16, 0.46, 0.12], y: [0, -10, 0] }}
            transition={{ duration: 7 + i, repeat: Infinity, delay: i * 0.8 }}
          >
            <img src={img} className="h-full w-full object-cover grayscale opacity-55 blur-[2px] transition duration-500" alt={`memory fragment ${i + 1}`} />
          </motion.div>
        ))}
        <div className="pointer-events-none absolute bottom-4 left-4 font-mono text-[9px] uppercase tracking-[0.24em] text-white/24">memory residues breathe in low signal</div>
      </div>
    </div>
  </motion.aside>
);

export default function App() {
  const [memories, setMemories] = useState(initialMemories);
  const [selectedId, setSelectedId] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [newMemory, setNewMemory] = useState({ title: '', type: '人', date: '', desc: '', images: [] });

  const selectedMemory = memories.find((memory) => memory.id === selectedId);

  const replaceMemoryImage = (memoryId, imageIndex, nextUrl) => {
    setMemories((prev) =>
      prev.map((memory) =>
        memory.id === memoryId
          ? {
              ...memory,
              images: memory.images.map((img, index) => (index === imageIndex ? nextUrl : img)),
            }
          : memory,
      ),
    );
  };

  const handleFileUpload = (event) => {
    const files = Array.from(event.target.files || []);
    const urls = files.map((file) => URL.createObjectURL(file));
    setNewMemory((prev) => ({ ...prev, images: [...prev.images, ...urls] }));
    event.target.value = '';
  };

  const createFlower = () => {
    if (!newMemory.title.trim()) return;
    const id = Date.now();
    setMemories((prev) => [
      ...prev,
      {
        ...newMemory,
        id,
        title: newMemory.title.trim(),
        date: newMemory.date.trim() || 'UNKNOWN',
        desc: newMemory.desc.trim() || '一段尚未被语言捕获的记忆。',
        images: newMemory.images.length ? newMemory.images : [sampleImages[id % sampleImages.length], sampleImages[(id + 3) % sampleImages.length], sampleImages[(id + 7) % sampleImages.length]],
        x: 20 + seeded(id) * 62,
        y: 22 + seeded(id + 8) * 58,
      },
    ]);
    setIsCreating(false);
    setNewMemory({ title: '', type: '人', date: '', desc: '', images: [] });
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#030303] text-white selection:bg-white/20">
      <VisualFilters />
      <BackgroundSpace />

      <header className="pointer-events-none fixed left-0 top-0 z-50 flex w-full items-end justify-between gap-6 p-5 sm:p-10">
        <div className="pointer-events-auto">
          <h1 className="text-base font-thin uppercase tracking-[0.42em] text-white/72 sm:text-xl">Memory Garden</h1>
          <p className="mt-2 font-mono text-[9px] tracking-[0.28em] text-white/32">BIO-DIGITAL BOTANICAL ARCHIVE // LIVE SPECIMENS</p>
        </div>
        <button
          onClick={() => setIsCreating(true)}
          className="glass-control pointer-events-auto flex h-10 min-w-[112px] items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 font-mono text-[10px] uppercase tracking-[0.14em] text-white/72 transition hover:text-white sm:min-w-0 sm:px-6 sm:tracking-[0.2em]"
        >
          <Plus size={14} /> 新建记忆
        </button>
      </header>

      <main className="relative z-10 h-full w-full">
        <div className="pointer-events-none absolute left-5 top-28 z-20 hidden w-60 font-mono text-[9px] uppercase tracking-[0.22em] text-white/24 sm:block">
          <div className="mb-3 h-px w-20 bg-white/12" />
          <p>free pan canvas / inertial archive</p>
          <p className="mt-1">click residue photos to replace</p>
        </div>
        <div className="pointer-events-none absolute bottom-8 left-5 z-20 hidden font-mono text-[9px] uppercase tracking-[0.24em] text-white/22 sm:block">
          <p>breathing fragments / local file grafting</p>
          <p className="mt-1">drag empty void in any direction</p>
        </div>

        <motion.div
          className="absolute left-1/2 top-1/2 h-[1900px] w-[2800px] cursor-grab active:cursor-grabbing"
          drag
          dragConstraints={{ left: -1050, right: 1050, top: -720, bottom: 720 }}
          dragElastic={0.08}
          dragMomentum
          dragTransition={{ power: 0.32, timeConstant: 620, modifyTarget: (target) => Math.round(target / 4) * 4 }}
          initial={{ x: '-50%', y: '-50%' }}
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.055),transparent_34rem)]" />
          {memories.map((memory) => {
            const isActive = selectedId === memory.id;
            const isDimmed = selectedId && !isActive;

            return (
              <motion.div
                key={memory.id}
                className="absolute"
                style={{ left: `${memory.x}%`, top: `${memory.y}%`, zIndex: isActive ? 40 : Math.round(memory.y) }}
                animate={{ opacity: isDimmed ? 0.08 : 1, x: '-50%', y: '-50%', scale: isActive ? 1.15 : 1 }}
                transition={{ type: 'spring', damping: 25, stiffness: 100 }}
              >
                <div
                  role="button"
                  tabIndex={0}
                  className="relative cursor-pointer text-left outline-none"
                  onPointerDown={(event) => event.stopPropagation()}
                  onClick={() => setSelectedId(isActive ? null : memory.id)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      setSelectedId(isActive ? null : memory.id);
                    }
                  }}
                >
                  <FlowerSpecimen memory={memory} isSelected={isActive} onReplaceImage={replaceMemoryImage} />
                  {!selectedId && (
                    <motion.div initial={{ opacity: 0, y: 8 }} whileHover={{ opacity: 1, y: 0 }} className="pointer-events-none absolute left-1/2 top-full mt-3 w-48 -translate-x-1/2 text-center">
                      <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-white/34">{memory.date}</p>
                      <p className="mt-1 text-xs font-extralight tracking-[0.24em] text-white/78">{memory.title}</p>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </main>

      <AnimatePresence>{selectedMemory && <DetailPanel memory={selectedMemory} onClose={() => setSelectedId(null)} />}</AnimatePresence>

      <AnimatePresence>
        {isCreating && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-5">
            <motion.button
              aria-label="关闭新建记忆"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/82 backdrop-blur-md"
              onClick={() => setIsCreating(false)}
            />
            <motion.section
              initial={{ scale: 0.96, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 10 }}
              className="glass-panel relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-lg p-8 sm:p-12"
            >
              <h3 className="mb-10 text-2xl font-thin tracking-[0.2em] text-white/86">培育新记忆标本</h3>
              <div className="space-y-6">
                <label className="block space-y-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-white/35">记忆名称</span>
                  <input
                    type="text"
                    value={newMemory.title}
                    onChange={(event) => setNewMemory({ ...newMemory, title: event.target.value })}
                    className="w-full border-b border-white/12 bg-white/[0.055] px-3 py-2 outline-none transition focus:border-white/35"
                  />
                </label>

                <div className="grid gap-6 sm:grid-cols-2">
                  <label className="block space-y-2">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-white/35">类型</span>
                    <select
                      value={newMemory.type}
                      onChange={(event) => setNewMemory({ ...newMemory, type: event.target.value })}
                      className="w-full border-b border-white/12 bg-black/40 px-3 py-2 outline-none transition focus:border-white/35"
                    >
                      <option value="人">人 (SPECIMEN A)</option>
                      <option value="事件">事件 (SPECIMEN B)</option>
                      <option value="阶段">阶段 (SPECIMEN C)</option>
                    </select>
                  </label>
                  <label className="block space-y-2">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-white/35">时间节点</span>
                    <input
                      type="text"
                      placeholder="YYYY.MM"
                      value={newMemory.date}
                      onChange={(event) => setNewMemory({ ...newMemory, date: event.target.value })}
                      className="w-full border-b border-white/12 bg-white/[0.055] px-3 py-2 font-mono text-sm outline-none transition focus:border-white/35"
                    />
                  </label>
                </div>

                <label className="block space-y-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-white/35">记忆描述</span>
                  <textarea
                    value={newMemory.desc}
                    onChange={(event) => setNewMemory({ ...newMemory, desc: event.target.value })}
                    className="h-24 w-full border border-white/12 bg-white/[0.055] p-4 text-sm font-extralight outline-none transition focus:border-white/35"
                  />
                </label>

                <div className="space-y-4">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-white/35">记忆碎片</p>
                  <div className="flex flex-wrap gap-3">
                    {newMemory.images.map((url, i) => (
                      <div key={url} className="relative h-16 w-16 border border-white/12">
                        <img src={url} className="h-full w-full object-cover grayscale" alt="" />
                        <button
                          onClick={() => setNewMemory((prev) => ({ ...prev, images: prev.images.filter((_, idx) => idx !== i) }))}
                          className="absolute -right-2 -top-2 rounded-full border border-white/12 bg-black p-1"
                        >
                          <X size={10} />
                        </button>
                      </div>
                    ))}
                    <label className="flex h-16 w-16 cursor-pointer items-center justify-center border border-dashed border-white/22 transition hover:bg-white/[0.06]">
                      <input type="file" multiple className="hidden" onChange={handleFileUpload} accept="image/*" />
                      <Upload size={16} className="text-white/35" />
                    </label>
                  </div>
                </div>

                <button
                  onClick={createFlower}
                  className="glass-control mt-8 w-full rounded-full px-5 py-4 font-mono text-[10px] uppercase tracking-[0.32em] text-white/78 transition hover:text-white"
                >
                  启动生长程序
                </button>
              </div>
            </motion.section>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
