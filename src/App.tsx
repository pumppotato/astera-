/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Users, MapPin, Feather, Heart, Shield, Crown, Star, Flame, Volume2, VolumeX } from 'lucide-react';

interface Character {
  id: string;
  name: string;
  age: string;
  job: string;
  personality: string;
  mbti: string;
  imgCode: string;
  description: string;
  location: string;
  color: string;
}

const characters: Character[] = [
  {
    id: 'rian',
    name: '리안',
    age: '??세',
    job: '메이드 / 전직 용사의 동료',
    personality: '엉뚱하고 엉성함',
    mbti: 'ESFP 7w6',
    imgCode: 'a',
    description: '고양이 수인이며 용사를 아끼는 마음만큼은 누구에게도 뒤지지 않습니다.',
    location: '용사의 영지',
    color: 'from-orange-400 to-amber-200'
  },
  {
    id: 'sian',
    name: '시안',
    age: '??세',
    job: '집사 / 다크엘프',
    personality: '무심하지만 완벽한 수발',
    mbti: 'ISTJ 1w9',
    imgCode: 'b',
    description: '용사 일행의 살림을 책임지는 유능한 집사입니다. 편식은 절대 금지!',
    location: '용사의 영지',
    color: 'from-slate-700 to-slate-400'
  },
  {
    id: 'arthur',
    name: '아서',
    age: '25세',
    job: '제국 황태자',
    personality: '상냥함, 우아함',
    mbti: 'ENFJ 3w4',
    imgCode: 'c',
    description: '완벽해보이는 모습 뒤에 열등감과 지독한 소유욕을 감추고 있습니다.',
    location: '성 루미나스',
    color: 'from-blue-600 to-sky-200'
  },
  {
    id: 'lumi',
    name: '루미',
    age: '19세',
    job: '천재 화가',
    personality: '4차원적, 몽환적',
    mbti: 'INFP 4w5',
    imgCode: 'd',
    description: '그녀의 캔버스에는 세상의 진실이 담깁니다. 때로는 잔혹한 진실조차도.',
    location: '성 루미나스',
    color: 'from-indigo-400 to-purple-200'
  },
  {
    id: 'jack',
    name: '잭',
    age: '27세',
    job: '떠돌이 용병',
    personality: '쾌활함, 가벼움',
    mbti: 'ESTP 8w7',
    imgCode: 'e',
    description: '생존 본능이 극도로 발달한 용병. 그의 미소에는 언제나 계산이 깔려 있죠.',
    location: '붉은 사막',
    color: 'from-amber-700 to-orange-300'
  },
  {
    id: 'claire',
    name: '클레어',
    age: '24세',
    job: '예비기사',
    personality: '강직함',
    mbti: 'ISFJ 6w5',
    imgCode: 'f',
    description: '누구보다 단단해 보이지만 특정 인물 앞에서는 한없이 약해집니다.',
    location: '성 루미나스',
    color: 'from-red-600 to-rose-200'
  },
  {
    id: 'ian',
    name: '이안',
    age: '23세',
    job: '탑의 말썽쟁이 마법사',
    personality: '게으른 천재, 비꼬기',
    mbti: 'INTP 5w4',
    imgCode: 'g',
    description: '천재적인 재능을 귀찮음으로 뒤덮고 사는 기묘한 마법사입니다.',
    location: '위스퍼링 헤이븐',
    color: 'from-teal-600 to-emerald-200'
  },
  {
    id: 'lily',
    name: '릴리',
    age: '외관 20대',
    job: '몽마',
    personality: '매혹적, 유혹적',
    mbti: 'ENFP 2w3',
    imgCode: 'h',
    description: '몽마라고는 믿기지 않을 정도로 한 사람에게 지독하게 헌신적인 순정파입니다.',
    location: '아비스',
    color: 'from-fuchsia-600 to-pink-300'
  },
  {
    id: 'terra',
    name: '테라',
    age: '???',
    job: '???',
    personality: '???',
    mbti: '???',
    imgCode: 'i',
    description: '둥지로 납치당하고 싶지 않다면 그녀의 비위를 잘 맞춰야 할 것입니다.',
    location: '붉은 사막 (둥지)',
    color: 'from-lime-600 to-green-300'
  },
  {
    id: 'belial',
    name: '벨리알',
    age: '???',
    job: '???',
    personality: '???',
    mbti: '???',
    imgCode: 'j',
    description: '심연의 군주. 그가 품은 애증의 화살표는 어디로 향하고 있을까요?',
    location: '아비스',
    color: 'from-gray-900 to-red-900'
  }
];

export default function App() {
  const [isEntered, setIsEntered] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [revealedIds, setRevealedIds] = useState<Set<string>>(new Set());
  const [locationFilter, setLocationFilter] = useState<string | null>(null);

  const audioRef = React.useRef<HTMLAudioElement | null>(null);
  const characterSectionRef = React.useRef<HTMLDivElement>(null);

  const handleEnter = () => {
    setIsEntered(true);
    if (audioRef.current) {
      audioRef.current.play().then(() => {
        audioRef.current!.volume = 0.4; // Slightly increased for clarity
      }).catch(e => {
        console.error("Audio play failed:", e);
      });
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleReveal = (id: string) => {
    setRevealedIds(prev => new Set(prev).add(id));
    setSelectedId(id);
  };

  const handleLocationClick = (location: string) => {
    setLocationFilter(location);
    characterSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const filteredCharacters = locationFilter 
    ? characters.filter(c => c.location.includes(locationFilter))
    : characters;

  const selectedChar = characters.find(c => c.id === selectedId);

  if (!isEntered) {
    return (
      <div 
        className="min-h-screen bg-white flex flex-col items-center justify-center cursor-pointer overflow-hidden p-6"
        onClick={handleEnter}
      >
        <audio 
          ref={audioRef} 
          src="https://raw.githubusercontent.com/pumppotato/ast/refs/heads/main/The_Monarch_s_Promenade.mp3" 
          loop 
          preload="auto"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="text-center relative"
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <Crown className="text-gold w-20 h-20 mx-auto mb-10 drop-shadow-2xl" />
          </motion.div>
          
          <h1 className="text-7xl md:text-9xl font-display tracking-[0.4em] gold-gradient-text mb-6">
            ASTERA
          </h1>
          
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ delay: 0.8, duration: 1.2 }}
            className="h-px bg-gold mb-12" 
          />
          
          <p className="text-gold font-display tracking-[0.6em] text-sm md:text-base uppercase opacity-40 animate-pulse">
            Click to Browse the Archives
          </p>
        </motion.div>
        
        {/* Decorative elements for splash */}
        <div className="absolute top-10 left-10 border-t-2 border-l-2 border-gold/20 w-32 h-32" />
        <div className="absolute bottom-10 right-10 border-b-2 border-r-2 border-gold/20 w-32 h-32" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white relative overflow-hidden pb-12 selection:bg-gold/30">
      {/* Decorative Ornaments */}
      <div className="fixed top-0 left-0 w-full h-2 bg-gold z-50 shadow-[0_1px_5px_rgba(0,0,0,0.1)]" />
      <div className="fixed bottom-0 left-0 w-full h-2 bg-gold z-50 shadow-[0_-1px_5px_rgba(0,0,0,0.1)]" />
      
      {/* Header */}
      <header className="relative pt-24 pb-16 px-6 text-center">
        <div className="absolute top-8 right-8 z-50">
          <button 
            onClick={toggleMute}
            className="p-3 border border-gold/30 rounded-full text-gold hover:bg-gold/10 transition-all"
          >
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>
        </div>
        <motion.div
           initial={{ opacity: 0, y: -20 }}
           animate={{ opacity: 1, y: 0 }}
           className="inline-block"
        >
          <div className="flex items-center justify-center gap-6 mb-6">
             <Crown className="text-gold w-10 h-10 drop-shadow-sm" />
             <h1 className="text-6xl md:text-8xl font-display text-gray-900 tracking-[0.2em] uppercase gold-gradient-text">
               Astera
             </h1>
             <Crown className="text-gold w-10 h-10 drop-shadow-sm" />
          </div>
          <div className="h-[1px] w-80 mx-auto bg-gradient-to-r from-transparent via-gold to-transparent" />
        </motion.div>
      </header>

      {/* World Map Section */}
      <section className="max-w-6xl mx-auto px-6 mb-24">
        <div className="map-container relative group overflow-hidden rounded-sm">
           <img 
            src="https://github.com/pumppotato/ast/blob/main/map1.png?raw=true" 
            alt="World Map of Astera"
            className="w-full h-auto transition-transform duration-1000 group-hover:scale-105"
           />
           <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md p-4 border-2 border-gold/40 z-20">
              <h4 className="font-display text-royal-blue text-sm md:text-base tracking-widest uppercase">The Great Map of Astera</h4>
           </div>
           <div className="absolute inset-0 ring-1 ring-inset ring-gold/20 pointer-events-none" />
        </div>
      </section>

      {/* Worldview Section */}
      <section className="max-w-5xl mx-auto px-6 mb-24">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-[#fdfbf7] p-10 md:p-16 border-2 border-gold/20 relative rounded-sm shadow-xl"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-6">
            <Sparkles className="text-gold w-8 h-8" />
          </div>
          
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display text-gray-900 mb-6 tracking-widest uppercase">🏰 세계관: 아스테라 (Astera)</h2>
            <p className="text-gold font-serif italic text-xl mb-8">"과거 마왕을 봉인한 용사에게 내려진 마지막 시련이자 축복. 그 기록의 제 2막"</p>
            <p className="text-gray-700 font-body leading-relaxed max-w-3xl mx-auto text-lg opacity-90">
              과거 마왕을 봉인하고 마침내 평화를 쟁취한 세계 아스테라. 여신은 은퇴하여 조용한 용사의 지독한 과보호와 
              전직 용사 파티원들의 눈물겨운 수발 속에서 당신은 마침내 눈부신 성년을 맞이했습니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div 
              onClick={() => handleLocationClick('용사의 영지')}
              className="space-y-4 p-8 map-blur-bg border-2 border-gold/10 rounded-sm min-h-[220px] flex flex-col justify-end before:bg-[url('https://raw.githubusercontent.com/pumppotato/ast/refs/heads/main/map0.png')] shadow-sm group cursor-pointer"
            >
              <h3 className="text-xl font-display text-white drop-shadow-lg flex items-center gap-2 z-10">🏡 용사의 영지 (집)</h3>
              <p className="text-sm text-white/90 drop-shadow-md font-body leading-relaxed z-10 font-medium">겉보기엔 평온한 저택이지만, 실상은 전직 용사 파티원들이 하인으로 상주하며 아이를 과보호하는 철옹성입니다.</p>
            </div>
            
            <div 
              onClick={() => handleLocationClick('성 루미나스')}
              className="space-y-4 p-8 map-blur-bg border-2 border-gold/10 rounded-sm min-h-[220px] flex flex-col justify-end before:bg-[url('https://raw.githubusercontent.com/pumppotato/ast/refs/heads/main/map2.png')] shadow-sm group cursor-pointer"
            >
              <h3 className="text-xl font-display text-white drop-shadow-lg flex items-center gap-2 z-10">🏛️ 성 루미나스 (수도)</h3>
              <p className="text-sm text-white/90 drop-shadow-md font-body leading-relaxed z-10 font-medium">제국의 심장부. 우아함과 허영심이 공존하는 곳으로 황궁, 신전, 기사단, 그리고 활기찬 시장이 펼쳐져 있습니다.</p>
            </div>

            <div 
              onClick={() => handleLocationClick('위스퍼링 헤이븐')}
              className="space-y-4 p-8 map-blur-bg border-2 border-gold/10 rounded-sm min-h-[220px] flex flex-col justify-end before:bg-[url('https://raw.githubusercontent.com/pumppotato/ast/refs/heads/main/map3.png')] shadow-sm group cursor-pointer"
            >
              <h3 className="text-xl font-display text-white drop-shadow-lg flex items-center gap-2 z-10">🌫️ 위스퍼링 헤이븐</h3>
              <p className="text-sm text-white/90 drop-shadow-md font-body leading-relaxed z-10 font-medium">마력이 안개처럼 깔린 신비로운 숲. 안개 미로 안쪽에는 상식을 벗어난 마법사들의 은신처 '마탑'이 존재합니다.</p>
            </div>

            <div 
              onClick={() => handleLocationClick('붉은 사막')}
              className="space-y-4 p-8 map-blur-bg border-2 border-gold/10 rounded-sm min-h-[220px] flex flex-col justify-end before:bg-[url('https://raw.githubusercontent.com/pumppotato/ast/refs/heads/main/map4.png')] shadow-sm group cursor-pointer"
            >
              <h3 className="text-xl font-display text-white drop-shadow-lg flex items-center gap-2 z-10">🏜️ 붉은 사막</h3>
              <p className="text-sm text-white/90 drop-shadow-md font-body leading-relaxed z-10 font-medium">거친 모래 폭풍이 몰아치는 무법지대. 그 깊숙한 곳엔 고대 드래곤의 둥지가 숨겨져 있습니다.</p>
            </div>

            <div 
              onClick={() => handleLocationClick('아비스')}
              className="space-y-4 p-8 map-blur-bg border-2 border-gold/10 rounded-sm min-h-[220px] flex flex-col justify-end before:bg-[url('https://raw.githubusercontent.com/pumppotato/ast/refs/heads/main/map5.png')] shadow-sm group cursor-pointer"
            >
              <h3 className="text-xl font-display text-white drop-shadow-lg flex items-center gap-2 z-10">🌑 어비스</h3>
              <p className="text-sm text-white/90 drop-shadow-md font-body leading-relaxed z-10 font-medium">마계. 마왕과 마족들이 거주한다고 알려져 있으며, 강한 마력의 흐름이 느껴지는 불길한 땅입니다.</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Main Grid Title */}
      <div ref={characterSectionRef} className="max-w-7xl mx-auto px-6 mb-12 text-center">
         <h2 className="text-2xl font-display text-gray-900 tracking-[0.4em] uppercase mb-4">
           {locationFilter ? `${locationFilter} Archives` : "Character Archives"}
         </h2>
         <div className="h-px w-32 mx-auto bg-gold mb-6" />
         {locationFilter && (
           <button 
             onClick={() => setLocationFilter(null)}
             className="text-xs font-display text-gold border border-gold px-4 py-2 hover:bg-gold hover:text-white transition-all uppercase tracking-widest"
           >
             Show All Records
           </button>
         )}
      </div>

      {/* Main Grid */}
      <main className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
        {filteredCharacters.map((char, index) => (
          <motion.div
            key={char.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => handleReveal(char.id)}
            className="group cursor-pointer perspective-1000"
          >
            <div className={`relative h-96 w-full rounded-sm border-4 border-gold shadow-2xl overflow-hidden transition-all duration-500 hover:scale-105 bg-white bg-opacity-50 backdrop-blur-sm`}>
              {/* Card Decoration */}
              <div className="absolute top-2 left-2 right-2 bottom-2 border border-gold/30 pointer-events-none" />
              
              {/* Image Container */}
              <div className="relative h-2/3 w-full bg-slate-100 overflow-hidden">
                {['terra', 'belial'].includes(char.id) ? (
                  <div className={`w-full h-full flex items-center justify-center transition-all duration-1000 ${revealedIds.has(char.id) ? (char.id === 'terra' ? 'bg-red-50' : 'bg-slate-200') : 'bg-slate-100'}`}>
                    <div className="relative">
                      {char.id === 'terra' ? (
                        <Flame 
                          className={`w-32 h-32 transition-all duration-1000 ${
                            revealedIds.has(char.id) 
                              ? 'text-red-700/80' 
                              : 'text-slate-400 opacity-20 blur-sm'
                          }`} 
                        />
                      ) : (
                        <Crown 
                          className={`w-32 h-32 transition-all duration-1000 ${
                            revealedIds.has(char.id) 
                              ? 'text-black' 
                              : 'text-slate-400 opacity-20 blur-sm'
                          }`} 
                        />
                      )}
                      {revealedIds.has(char.id) && (
                        <motion.div 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="absolute inset-0 flex items-center justify-center"
                        >
                          <div className={`w-36 h-36 rounded-full blur-3xl ${char.id === 'terra' ? 'bg-red-500/30' : 'bg-black/20'}`} />
                        </motion.div>
                      )}
                    </div>
                  </div>
                ) : (
                  <img
                    src={`https://raw.githubusercontent.com/pumppotato/ast/refs/heads/main/${char.imgCode}0.png`}
                    alt={char.name}
                    className={`w-full h-full object-cover object-top transition-all duration-1000 ${revealedIds.has(char.id) ? 'revealed' : 'silhouette'}`}
                  />
                )}
                {!revealedIds.has(char.id) && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors">
                     <div className="bg-gold/80 p-3 rounded-full animate-pulse">
                        <Sparkles className="text-white w-6 h-6" />
                     </div>
                  </div>
                )}
                {/* Location Badge */}
                <div className="absolute bottom-2 right-2 bg-black/60 backdrop-blur-sm px-2 py-1 rounded text-[10px] text-white flex items-center gap-1">
                   <MapPin className="w-3 h-3" />
                   {char.location}
                </div>
              </div>

              {/* Info Container */}
              <div className="p-4 flex flex-col h-1/3 justify-between">
                <div>
                  <h3 className="text-xl font-display text-royal-blue text-center mb-1">{char.name}</h3>
                  <div className="flex justify-center items-center gap-2 text-[10px] text-gray-500 uppercase tracking-tighter">
                    <span className="flex items-center gap-0.5"><Star className="w-2.5 h-2.5 fill-gold text-gold" /> {char.mbti}</span>
                    <span className="w-1 h-1 bg-gold rounded-full" />
                    <span>{char.age}</span>
                  </div>
                </div>
                <div className="mt-2 text-center">
                  <p className="text-xs font-semibold text-gray-700 truncate">{char.job}</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </main>

      {/* Modal / Detailed Overlay */}
      <AnimatePresence>
        {selectedId && selectedChar && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-lg"
            onClick={() => setSelectedId(null)}
          >
            <motion.div
              layoutId={selectedId}
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-parchment max-w-4xl w-full rounded-lg overflow-hidden flex flex-col md:flex-row relative border-8 border-gold/50 shadow-[0_0_50px_rgba(212,175,55,0.3)]"
              onClick={e => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedId(null)}
                className="absolute top-4 right-4 z-10 p-2 hover:bg-gold/20 rounded-full transition-colors font-serif text-3xl text-gold"
              >
                &times;
              </button>

              {/* Modal Image */}
              <div className="w-full md:w-1/2 h-[400px] md:min-h-[500px] relative bg-slate-200 overflow-hidden">
                {['terra', 'belial'].includes(selectedChar.id) ? (
                  <div className={`w-full h-full flex flex-col items-center justify-center ${selectedChar.id === 'terra' ? 'bg-red-50' : 'bg-slate-100'}`}>
                    {selectedChar.id === 'terra' ? (
                      <Flame className="w-48 h-48 text-red-700 drop-shadow-[0_0_15px_rgba(185,28,28,0.4)]" />
                    ) : (
                      <Crown className="w-48 h-48 text-black drop-shadow-[0_0_15px_rgba(0,0,0,0.3)]" />
                    )}
                    <div className="mt-8 text-center px-12 z-10">
                      <p className="text-gold font-display text-sm tracking-widest uppercase opacity-60">Identity Sealed</p>
                      <div className="h-px w-full bg-gold/20 my-2" />
                      <p className="text-xs text-gray-400 italic">"그림자 속의 진실은 아직 그대에게 허락되지 않았습니다."</p>
                    </div>
                  </div>
                ) : (
                  <img
                    src={`https://raw.githubusercontent.com/pumppotato/ast/refs/heads/main/${selectedChar.imgCode}0.png`}
                    alt={selectedChar.name}
                    className="w-full h-full object-cover object-top"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-parchment via-transparent to-transparent md:hidden" />
              </div>

              {/* Modal Content */}
              <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                <div className="mb-6 space-y-2">
                  <span className="text-gold font-display text-sm tracking-widest flex items-center gap-2">
                    <Crown className="w-4 h-4" /> {selectedChar.location}
                  </span>
                  <h2 className="text-5xl md:text-6xl font-display text-gray-900 leading-none">{selectedChar.name}</h2>
                  <div className="h-1 w-20 bg-gold" />
                </div>

                <div className="grid grid-cols-2 gap-4 md:gap-6 mb-8">
                  <div className="space-y-1">
                    <p className="text-[10px] text-gold uppercase font-bold tracking-widest flex items-center gap-1">
                      <Users className="w-3 h-3" /> Age
                    </p>
                    <p className="text-lg font-serif italic">{selectedChar.age}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] text-gold uppercase font-bold tracking-widest flex items-center gap-1">
                      <Shield className="w-3 h-3" /> MBTI
                    </p>
                    <p className="text-lg font-serif italic">{selectedChar.mbti}</p>
                  </div>
                  <div className="space-y-1 col-span-2 border-l-2 border-gold/20 pl-4">
                    <p className="text-[10px] text-gold uppercase font-bold tracking-widest flex items-center gap-1">
                      <Feather className="w-3 h-3" /> Occupation
                    </p>
                    <p className="text-xl font-serif">{selectedChar.job}</p>
                  </div>
                  <div className="space-y-1 col-span-2 border-l-2 border-gold/20 pl-4">
                    <p className="text-[10px] text-gold uppercase font-bold tracking-widest flex items-center gap-1">
                      <Heart className="w-3 h-3" /> Personality
                    </p>
                    <p className="text-xl font-serif">{selectedChar.personality}</p>
                  </div>
                </div>

                <div className="relative">
                  <p className="text-gray-700 leading-relaxed font-body italic text-lg opacity-80">
                    "{selectedChar.description}"
                  </p>
                  <div className="absolute -left-6 top-0 text-gold/20 text-6xl font-serif leading-none">“</div>
                </div>

                <div className="mt-8 md:mt-12">
                   <button 
                    onClick={() => setSelectedId(null)}
                    className="w-full py-4 border-2 border-gold text-gold hover:bg-gold hover:text-white transition-all duration-300 font-display tracking-widest uppercase text-sm"
                   >
                     기록 보관함으로 돌아가기
                   </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer Decoration */}
      <footer className="text-center mt-20 px-6">
        <div className="max-w-md mx-auto h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mb-6" />
        <p className="text-gold/60 font-display text-[10px] tracking-[0.3em] uppercase">
          &copy; 2026 Astera Chronicles | All rights recorded by the Heretic Librarian
        </p>
      </footer>
    </div>
  );
}
