import { School, User, Lock, BookOpen, FileText, Brain, ArrowRight } from "lucide-react";
import { Page } from "../App";
import { IMAGES } from "../constants";

export default function SignupPage({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return (
    <div className="bg-[#FDFBF7] min-h-screen flex flex-col font-sans mb-0">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-outline-variant shadow-sm h-16 flex items-center">
        <div className="flex justify-between items-center px-6 w-full max-w-7xl mx-auto font-lexend">
          <div 
            className="text-2xl font-bold text-primary flex items-center gap-2 cursor-pointer"
            onClick={() => onNavigate("landing")}
          >
            <School size={28} />
            <span>스마트 스터디 헬퍼</span>
          </div>
          <div className="flex items-center gap-6">
            <button 
              className="font-medium text-[#434655] hover:text-primary transition-colors h-16 px-4"
              onClick={() => onNavigate("login")}
            >
              로그인
            </button>
            <button className="bg-primary text-white px-8 py-2.5 rounded-full font-bold text-sm hover:opacity-90 active:scale-95 transition-all shadow-md">
              시작하기
            </button>
          </div>
        </div>
      </header>

      <main className="min-h-screen pt-32 pb-20 px-4">
        <div className="max-w-[720px] mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000">
          {/* Branding/Introduction Section */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-on-surface tracking-tight mb-4 font-lexend">지적인 탐구의 시작</h1>
            <p className="text-lg text-on-surface-variant max-w-[500px] mx-auto italic font-serif leading-relaxed px-4">
              "모든 위대한 성취는 질문으로부터 시작됩니다. 학문적 명료함으로 향하는 첫 발걸음을 떼어보세요."
            </p>
          </div>

          {/* Sign-up Form */}
          <section className="bg-white border border-outline-variant rounded-[32px] shadow-sm overflow-hidden mb-16">
            <div className="p-10 md:p-16">
              <form action="#" className="space-y-12" onSubmit={(e) => { e.preventDefault(); onNavigate("chat"); }}>
                
                {/* Group 1: Personal Info */}
                <div className="space-y-6">
                  <div className="flex items-center gap-3 border-b border-outline-variant pb-2">
                    <User className="text-primary" size={24} />
                    <h2 className="text-2xl font-bold text-on-surface font-lexend">개인 정보</h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-bold text-on-surface-variant" htmlFor="name">성명</label>
                      <input 
                        className="border border-outline-variant rounded-xl p-4 bg-[#faf8ff] focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all font-medium" 
                        id="name" placeholder="홍길동" type="text" required 
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-bold text-on-surface-variant" htmlFor="institution">소속 학교/기관</label>
                      <input 
                        className="border border-outline-variant rounded-xl p-4 bg-[#faf8ff] focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all font-medium" 
                        id="institution" placeholder="한국대학교" type="text" required 
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-on-surface-variant" htmlFor="major">관심 전공 분야</label>
                    <select 
                      className="border border-outline-variant rounded-xl p-4 bg-[#faf8ff] focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all font-medium appearance-none" 
                      id="major" required
                    >
                      <option value="">분야를 선택해주세요</option>
                      <option value="humanities">인문학</option>
                      <option value="social">사회과학</option>
                      <option value="engineering">공학</option>
                      <option value="arts">예술</option>
                      <option value="medicine">의학</option>
                    </select>
                  </div>
                </div>

                {/* Group 2: Account Info */}
                <div className="space-y-6">
                  <div className="flex items-center gap-3 border-b border-outline-variant pb-2">
                    <Lock className="text-primary" size={24} />
                    <h2 className="text-2xl font-bold text-on-surface font-lexend">계정 정보</h2>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-bold text-on-surface-variant" htmlFor="email">이메일 주소</label>
                    <input 
                      className="border border-outline-variant rounded-xl p-4 bg-[#faf8ff] focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all font-medium" 
                      id="email" placeholder="scholar@example.ac.kr" type="email" required 
                    />
                    <p className="text-[10px] font-bold text-outline opacity-70">학사 이메일 권장 (.ac.kr 등)</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-bold text-on-surface-variant" htmlFor="password">비밀번호</label>
                      <input 
                        className="border border-outline-variant rounded-xl p-4 bg-[#faf8ff] focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" 
                        id="password" type="password" required 
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-bold text-on-surface-variant" htmlFor="password-confirm">비밀번호 확인</label>
                      <input 
                        className="border border-outline-variant rounded-xl p-4 bg-[#faf8ff] focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" 
                        id="password-confirm" type="password" required 
                      />
                    </div>
                  </div>
                </div>

                {/* Agreements */}
                <div className="pt-4">
                  <label className="flex items-start gap-4 cursor-pointer group">
                    <input 
                      className="mt-1 w-6 h-6 rounded-lg border-outline-variant text-primary focus:ring-primary transition-all cursor-pointer" 
                      type="checkbox" required 
                    />
                    <span className="text-base text-on-surface-variant group-hover:text-on-surface leading-relaxed font-medium transition-colors">
                      스마트 스터디 헬퍼의 <a className="text-primary font-bold underline underline-offset-4 hover:decoration-2" href="#">서비스 약관</a> 및 <a className="text-primary font-bold underline underline-offset-4 hover:decoration-2" href="#">개인정보 처리방침</a>에 동의합니다.
                    </span>
                  </label>
                </div>

                {/* Submit Button */}
                <div className="pt-8 text-center space-y-6">
                  <button 
                    className="w-full md:w-auto min-w-[300px] bg-brand-coral text-white font-bold text-2xl py-6 px-12 rounded-2xl shadow-xl hover:brightness-110 active:scale-95 transition-all" 
                    type="submit"
                  >
                    회원가입 완료
                  </button>
                  <p className="font-medium text-on-surface-variant">
                    이미 계정이 있으신가요? <button onClick={() => onNavigate("login")} className="text-primary font-bold hover:underline">로그인</button>
                  </p>
                </div>
              </form>
            </div>

            {/* Decorative Footer in Card */}
            <div className="bg-[#f3f3fe] p-8 flex justify-center items-center gap-12 opacity-60 grayscale hover:grayscale-0 transition-all border-t border-outline-variant/30 duration-500">
              <div className="flex items-center gap-3">
                <BookOpen size={24} />
                <span className="font-bold text-xs uppercase tracking-widest">지식의 보관소</span>
              </div>
              <div className="flex items-center gap-3">
                <FileText size={24} />
                <span className="font-bold text-xs uppercase tracking-widest">정교한 요약</span>
              </div>
              <div className="flex items-center gap-3">
                <Brain size={24} />
                <span className="font-bold text-xs uppercase tracking-widest">비판적 사고</span>
              </div>
            </div>
          </section>

          {/* Bottom Asymmetric Graphic Section */}
          <div className="mt-20 grid grid-cols-12 gap-8 items-center bg-white p-8 rounded-[40px] shadow-sm border border-outline-variant/20">
            <div className="col-span-12 md:col-span-7">
              <img 
                src={IMAGES.SIGNUP_WORKSPACE} 
                alt="Academic Workspace" 
                className="rounded-3xl shadow-xl w-full h-[350px] object-cover" 
              />
            </div>
            <div className="col-span-12 md:col-span-5 flex flex-col justify-center px-4">
              <div className="border-l-[6px] border-brand-coral pl-8 py-6 space-y-4">
                <blockquote className="text-3xl font-bold text-on-surface italic font-serif leading-relaxed">
                  "학문의 즐거움은 정돈된 생각으로부터 나옵니다."
                </blockquote>
                <p className="text-lg text-on-surface-variant leading-relaxed font-medium">
                  스마트 스터디 헬퍼는 여러분의 혼란스러운 노트와 방대한 자료를 체계적인 지식의 지도로 변환해 드립니다. 
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#191b23] text-white py-20 px-6 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 text-3xl font-bold text-[#b4c5ff]">
              <School size={36} />
              <span>스마트 스터디 헬퍼</span>
            </div>
            <p className="text-sm opacity-60 font-medium">© 2024 모든 학습자를 위한 학술적 명료함.</p>
          </div>
          <div className="flex gap-16">
            <div className="flex flex-col gap-4">
              <span className="text-sm font-bold opacity-40 uppercase tracking-widest">지원</span>
              <ul className="space-y-3 font-semibold text-sm">
                <li><a className="hover:text-primary-fixed-dim transition-colors" href="#">문의하기</a></li>
                <li><a className="hover:text-primary-fixed-dim transition-colors" href="#">도움말 센터</a></li>
              </ul>
            </div>
            <div className="flex flex-col gap-4">
              <span className="text-sm font-bold opacity-40 uppercase tracking-widest">법적 고지</span>
              <ul className="space-y-3 font-semibold text-sm">
                <li><a className="hover:text-primary-fixed-dim transition-colors" href="#">이용약관</a></li>
                <li><a className="hover:text-primary-fixed-dim transition-colors" href="#">개인정보처리방침</a></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
