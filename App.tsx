import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Heart, Coffee, Users, MapPin, ChevronUp, GraduationCap } from 'lucide-react';
import { Button } from './components/Button';
import { Schedule } from './components/Schedule';
import { PHONE_NUMBER, PRICE_PER_SESSION, PLAYER_LEVELS } from './constants';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Scroll to top visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-stone-800">
      
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur-md shadow-sm border-b border-stone-100">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
              麻
            </div>
            <h1 className="text-xl md:text-2xl font-bold text-primary-700 tracking-tight">
              ひだまり<span className="text-stone-600">健康麻雀学校</span>
            </h1>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('about')} className="text-stone-600 hover:text-primary-600 font-bold transition">学校について</button>
            <button onClick={() => scrollToSection('features')} className="text-stone-600 hover:text-primary-600 font-bold transition">クラス分け</button>
            <button onClick={() => scrollToSection('schedule')} className="text-stone-600 hover:text-primary-600 font-bold transition">スケジュール</button>
            <button onClick={() => scrollToSection('access')} className="text-stone-600 hover:text-primary-600 font-bold transition">アクセス</button>
            <a 
              href={`tel:${PHONE_NUMBER}`} 
              className="bg-accent-500 hover:bg-accent-600 text-white px-6 py-2.5 rounded-full font-bold flex items-center gap-2 shadow-lg shadow-accent-100 transition"
            >
              <Phone size={18} fill="currentColor" />
              {PHONE_NUMBER}
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-stone-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div className="absolute top-20 left-0 w-full bg-white border-b border-stone-100 shadow-xl p-4 flex flex-col gap-4 md:hidden animate-fadeIn">
            <button onClick={() => scrollToSection('about')} className="text-left px-4 py-3 font-bold text-stone-600 hover:bg-stone-50 rounded-lg">学校について</button>
            <button onClick={() => scrollToSection('features')} className="text-left px-4 py-3 font-bold text-stone-600 hover:bg-stone-50 rounded-lg">クラス分け</button>
            <button onClick={() => scrollToSection('schedule')} className="text-left px-4 py-3 font-bold text-stone-600 hover:bg-stone-50 rounded-lg">スケジュール</button>
            <button onClick={() => scrollToSection('access')} className="text-left px-4 py-3 font-bold text-stone-600 hover:bg-stone-50 rounded-lg">アクセス</button>
            <a href={`tel:${PHONE_NUMBER}`} className="mx-4 py-3 bg-accent-500 text-white rounded-xl font-bold text-center flex items-center justify-center gap-2">
              <Phone size={20} fill="currentColor" />
              お電話で予約: {PHONE_NUMBER}
            </a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <header id="about" className="relative bg-primary-50 py-16 md:py-24 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
           <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path fill="#F43F5E" d="M44.7,-76.4C58.9,-69.2,71.8,-59.1,81.6,-46.6C91.4,-34.1,98.1,-19.2,95.8,-4.9C93.5,9.3,82.2,22.9,71.2,34.2C60.2,45.5,49.5,54.5,37.6,61.9C25.7,69.3,12.6,75.1,-1.1,76.9C-14.7,78.8,-30.5,76.6,-44.1,69.8C-57.7,63,-69.1,51.6,-77.2,38.3C-85.3,25,-90.1,9.8,-88.1,-4.6C-86.1,-19,-77.3,-32.6,-66.4,-43.3C-55.5,-54,-42.5,-61.8,-29.6,-69.6C-16.7,-77.4,-3.9,-85.2,4.8,-92.9L13.5,-100.6Z" transform="translate(100 100)" />
          </svg>
        </div>
        
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12 relative z-10">
          <div className="flex-1 text-center md:text-left">
            <div className="inline-block bg-white text-primary-600 px-4 py-1 rounded-full text-sm font-bold shadow-sm mb-4 border border-primary-100">
              60代〜80代の女性に大人気！
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-stone-800 leading-tight mb-6">
              脳トレ・おしゃべり<br/>
              <span className="text-primary-500">楽しい麻雀学校</span>
            </h2>
            <p className="text-lg md:text-xl text-stone-600 mb-8 leading-relaxed">
              「賭けない・飲まない・吸わない」<br/>
              クリーンで健康的な麻雀教室です。<br/>
              入門・初級・中級とレベルに合わせて先生が優しく教えます。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button onClick={() => scrollToSection('schedule')} size="lg" className="shadow-xl shadow-primary-200">
                スケジュールを見る
              </Button>
              <Button variant="secondary" size="lg" onClick={() => scrollToSection('features')}>
                レベルについて
              </Button>
            </div>
          </div>
          <div className="flex-1 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl rotate-2 border-4 border-white">
              <img 
                src="https://picsum.photos/800/600?random=1" 
                alt="楽しそうに麻雀をする女性たち" 
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-lg border border-stone-100 flex items-center gap-3">
              <div className="bg-yellow-100 p-2 rounded-full">
                <Coffee className="text-yellow-600" size={24} />
              </div>
              <div>
                <div className="text-xs text-stone-500 font-bold">料金</div>
                <div className="text-xl font-bold text-stone-800">1回 {PRICE_PER_SESSION}円</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Level / Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-stone-800 mb-4">あなたにぴったりのクラスが見つかる</h2>
            <p className="text-stone-500">
              初心者の方は3つのレベルから選べます。<br/>
              ご自身のペースでゆっくり覚えていきましょう。
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
            {PLAYER_LEVELS.map((level) => (
              <div key={level.id} className={`${level.color.replace('text-', 'bg-').replace('50', '50')} p-8 rounded-3xl text-center border-2 ${level.color.replace('text-', 'border-').replace('700', '100')} hover:shadow-lg transition relative overflow-hidden`}>
                 <div className="absolute -right-4 -top-4 text-[100px] opacity-10 pointer-events-none">
                  {level.icon}
                </div>
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 text-4xl shadow-sm">
                  {level.icon}
                </div>
                <h3 className={`text-xl font-bold mb-4 ${level.color.split(' ')[2]}`}>{level.label}</h3>
                <p className="text-stone-600 font-medium leading-relaxed">
                  {level.description}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-stone-50 rounded-3xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold text-stone-800 mb-6 flex items-center gap-3">
                  <GraduationCap className="text-primary-500" size={32} />
                  ひだまり麻雀学校の特徴
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center flex-shrink-0 mt-0.5">✓</div>
                    <p className="text-stone-600 font-bold">週1回の先生来店日は、手取り足取りサポート</p>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center flex-shrink-0 mt-0.5">✓</div>
                    <p className="text-stone-600 font-bold">お友達づくりに最適！サロンのような雰囲気</p>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center flex-shrink-0 mt-0.5">✓</div>
                    <p className="text-stone-600 font-bold">入会金なし・1回ごとの安心支払いシステム</p>
                  </li>
                </ul>
              </div>
               <div className="relative rounded-2xl overflow-hidden shadow-lg border-4 border-white rotate-1">
                 <img 
                  src="https://picsum.photos/800/600?random=3" 
                  alt="麻雀を楽しむ様子" 
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Schedule System */}
      <Schedule />

      {/* Access / Company Info */}
      <section id="access" className="py-20 bg-stone-100">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row">
            <div className="md:w-1/2 min-h-[300px] bg-stone-200 relative">
               <img 
                src="https://picsum.photos/800/600?random=2" 
                alt="教室の外観" 
                className="w-full h-full object-cover absolute inset-0"
              />
            </div>
            <div className="md:w-1/2 p-8 md:p-12">
              <h2 className="text-2xl font-bold text-stone-800 mb-6 flex items-center gap-2">
                <MapPin className="text-primary-500" />
                アクセス・店舗情報
              </h2>
              <dl className="space-y-4 text-lg">
                <div className="flex border-b border-stone-100 pb-2">
                  <dt className="w-32 font-bold text-stone-500">店名</dt>
                  <dd className="flex-1 text-stone-800 font-bold">ひだまり健康麻雀学校</dd>
                </div>
                <div className="flex border-b border-stone-100 pb-2">
                  <dt className="w-32 font-bold text-stone-500">住所</dt>
                  <dd className="flex-1 text-stone-800">
                    〒100-0001<br/>
                    東京都千代田区千代田1-1<br/>
                    ひだまりビル 2F
                  </dd>
                </div>
                <div className="flex border-b border-stone-100 pb-2">
                  <dt className="w-32 font-bold text-stone-500">電話番号</dt>
                  <dd className="flex-1 text-stone-800 font-bold text-xl">{PHONE_NUMBER}</dd>
                </div>
                <div className="flex border-b border-stone-100 pb-2">
                  <dt className="w-32 font-bold text-stone-500">営業時間</dt>
                  <dd className="flex-1 text-stone-800">9:00 〜 17:00（不定休）</dd>
                </div>
              </dl>
              <div className="mt-8">
                <Button variant="outline" fullWidth onClick={() => window.alert('地図アプリを開きます（デモ）')}>
                  Google Mapで見る
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-800 text-stone-400 py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-8">
             <h2 className="text-2xl font-bold text-white mb-2">ひだまり健康麻雀学校</h2>
             <p>心と体の健康を、麻雀で楽しく。</p>
          </div>
          <div className="flex justify-center gap-6 mb-8 text-sm font-medium">
            <button onClick={() => scrollToSection('about')} className="hover:text-white transition">学校について</button>
            <button onClick={() => scrollToSection('features')} className="hover:text-white transition">クラス分け</button>
            <button onClick={() => scrollToSection('schedule')} className="hover:text-white transition">予約・スケジュール</button>
            <button onClick={() => scrollToSection('access')} className="hover:text-white transition">アクセス</button>
          </div>
          <div className="text-xs text-stone-600">
            &copy; {new Date().getFullYear()} Hidamari Healthy Mahjong School. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-stone-200 p-4 md:hidden z-50 flex gap-3 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
        <a 
          href={`tel:${PHONE_NUMBER}`}
          className="flex-1 bg-accent-500 text-white rounded-xl font-bold flex flex-col items-center justify-center py-2 shadow-sm active:scale-95 transition"
        >
          <Phone size={20} className="mb-1" />
          <span className="text-xs">電話予約</span>
        </a>
        <button 
          onClick={() => scrollToSection('schedule')}
          className="flex-[2] bg-primary-600 text-white rounded-xl font-bold py-3 shadow-md active:scale-95 transition"
        >
          ネットで予約する
        </button>
      </div>

      {/* Scroll to top */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-24 right-4 md:bottom-8 md:right-8 w-12 h-12 bg-white/80 backdrop-blur border border-stone-200 rounded-full flex items-center justify-center shadow-lg text-stone-600 hover:bg-white hover:text-primary-600 transition z-40"
        >
          <ChevronUp size={24} />
        </button>
      )}

    </div>
  );
};

export default App;