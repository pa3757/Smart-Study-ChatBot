import { School, Mail, Lock, ArrowRight, Globe, HelpCircle } from "lucide-react";
import { Page } from "../App";
import { IMAGES } from "../constants";

export default function LoginPage({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return (
    <div className="bg-[#FFFDF9] min-h-screen flex flex-col font-sans">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-outline-variant shadow-sm h-16 flex items-center">
        <div className="flex justify-between items-center px-4 md:px-6 w-full max-w-7xl mx-auto">
          <div 
            className="text-2xl font-bold text-primary flex items-center gap-2 cursor-pointer"
            onClick={() => onNavigate("landing")}
          >
            <School className="text-primary" size={28} />
            스마트 스터디 헬퍼
          </div>
          <div className="flex items-center gap-4">
            <button className="text-on-surface-variant font-semibold text-sm hover:bg-surface-container-high transition-colors px-4 py-2 rounded-lg active:scale-95 transition-transform">
              고객 지원
            </button>
            <button 
              className="bg-primary text-white font-semibold text-sm px-6 py-2 rounded-full active:scale-95 transition-transform shadow-sm"
              onClick={() => onNavigate("signup")}
            >
              지금 가입하기
            </button>
          </div>
        </div>
      </header>

      <main className="flex-grow flex items-center justify-center px-4 pt-24 pb-16">
        {/* Asymmetric Layout Container */}
        <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Side: Editorial Content */}
          <div className="hidden lg:flex lg:col-span-6 flex-col gap-6 animate-in fade-in slide-in-from-left-4 duration-700">
            <div className="relative w-full aspect-square rounded-[40px] overflow-hidden shadow-[0_32px_64px_-12px_rgba(0,0,0,0.1)]">
              <img 
                src={IMAGES.LOGIN_WORKSPACE} 
                alt="Academic Focus" 
                className="w-full h-full object-cover" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#00174b]/60 to-transparent"></div>
              <div className="absolute bottom-10 left-10 text-white max-w-md">
                <p className="text-3xl font-bold font-lexend mb-4 leading-tight">
                  지능형 컨설팅을 통해 학문적 여정에 힘을 실어주세요.
                </p>
                <p className="text-lg opacity-90 leading-relaxed">
                  AI 기반 학술 보조 도구와 함께 공부 습관을 혁신한 수천 명의 학생들과 함께하세요.
                </p>
              </div>
            </div>
          </div>

          {/* Right Side: Login Card */}
          <div className="lg:col-span-6 flex justify-center animate-in fade-in slide-in-from-right-4 duration-700">
            <div className="w-full max-w-[480px] bg-white p-8 md:p-12 rounded-[40px] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-outline-variant/30">
              <div className="mb-10 text-center lg:text-left">
                <h1 className="text-5xl font-bold text-on-surface mb-2 tracking-tight font-lexend">반갑습니다!</h1>
                <p className="text-on-surface-variant font-medium">당신의 학술 본부에 다시 오신 것을 환영합니다.</p>
              </div>

              <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onNavigate("chat"); }}>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-on-surface-variant ml-1" htmlFor="email">이메일 주소</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={20} />
                    <input 
                      className="w-full pl-12 pr-4 py-4 bg-[#f3f3fe] border border-outline-variant rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-outline/50"
                      id="email"
                      placeholder="student@university.edu"
                      type="email"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center px-1">
                    <label className="text-sm font-bold text-on-surface-variant" htmlFor="password">비밀번호</label>
                    <a className="text-xs text-brand-coral font-bold hover:underline" href="#">비밀번호를 잊으셨나요?</a>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={20} />
                    <input 
                      className="w-full pl-12 pr-4 py-4 bg-[#f3f3fe] border border-outline-variant rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                      id="password"
                      placeholder="••••••••"
                      type="password"
                      required
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3 px-1">
                  <input 
                    className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary cursor-pointer"
                    id="remember"
                    type="checkbox"
                  />
                  <label className="text-sm font-medium text-on-surface-variant cursor-pointer select-none" htmlFor="remember">
                    30일 동안 로그인 상태 유지
                  </label>
                </div>

                <button 
                  className="w-full bg-primary text-white font-bold text-xl py-5 rounded-2xl shadow-lg hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-4" 
                  type="submit"
                >
                  로그인
                  <ArrowRight size={24} />
                </button>
              </form>

              <div className="mt-8 flex items-center gap-4">
                <div className="h-px flex-grow bg-outline-variant"></div>
                <span className="text-[10px] font-bold text-outline uppercase tracking-widest">또는 다음 계정으로 계속하기</span>
                <div className="h-px flex-grow bg-outline-variant"></div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center gap-3 py-4 border border-outline-variant rounded-2xl hover:bg-[#e7e7f3] transition-colors font-bold text-sm">
                  <img src={IMAGES.GOOGLE_LOGO} alt="Google" className="w-5 h-5" />
                  Google
                </button>
                <button className="flex items-center justify-center gap-3 py-4 border border-outline-variant rounded-2xl hover:bg-[#e7e7f3] transition-colors font-bold text-sm">
                  <div className="w-5 h-5 flex items-center justify-center bg-black rounded text-[8px] text-white font-bold">APPLE</div>
                  Apple
                </button>
              </div>

              <p className="mt-10 text-center font-medium text-on-surface-variant">
                처음이신가요? <button onClick={() => onNavigate("signup")} className="text-primary font-bold hover:underline">계정 만들기</button>
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#00174b] text-[#eeefff] py-12 px-4 md:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="text-2xl font-bold text-[#b4c5ff] flex items-center gap-2">
              <School size={28} />
              스마트 스터디 헬퍼
            </div>
            <p className="text-sm opacity-70 max-w-xs text-center md:text-left font-medium">
              대학 생활의 수월함과 학문적 성장을 위한 당신의 지적 파트너.
            </p>
          </div>
          <div className="flex gap-8 text-sm font-semibold">
            <a className="hover:text-[#b4c5ff] transition-colors" href="#">개인정보 처리방침</a>
            <a className="hover:text-[#b4c5ff] transition-colors" href="#">이용약관</a>
            <a className="hover:text-[#b4c5ff] transition-colors" href="#">접근성</a>
          </div>
          <div className="flex gap-4">
            <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
              <Globe size={18} />
            </button>
            <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
              <HelpCircle size={18} />
            </button>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-white/10 text-center opacity-50 text-[10px] font-medium uppercase tracking-[0.2em]">
          © 2024 스마트 스터디 헬퍼. All academic rights reserved.
        </div>
      </footer>
    </div>
  );
}
