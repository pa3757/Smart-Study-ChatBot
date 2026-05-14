import { LucideIcon, School, ArrowRight, Sparkles, BookOpen, MessagesSquare, CheckCircle, Twitter, Linkedin, Github } from "lucide-react";
import { Page } from "../App";
import { IMAGES } from "../constants";

interface FeatureCardProps {
  icon: typeof School;
  title: string;
  description: string;
  iconColorClass: string;
  iconBgClass: string;
}

const FeatureCard = ({ icon: Icon, title, description, iconColorClass, iconBgClass }: FeatureCardProps) => (
  <div className="bg-white p-8 rounded-2xl border border-outline-variant shadow-sm hover:shadow-md transition-shadow">
    <div className={`w-12 h-12 ${iconBgClass} ${iconColorClass} rounded-xl flex items-center justify-center mb-6`}>
      <Icon size={24} />
    </div>
    <h3 className="text-2xl font-semibold text-on-surface mb-3">{title}</h3>
    <p className="text-on-surface-variant leading-relaxed">
      {description}
    </p>
  </div>
);

export default function LandingPage({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return (
    <div className="bg-[#FCF9F1]">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md border-b border-outline-variant shadow-sm">
        <div className="flex justify-between items-center px-4 md:px-6 h-16 w-full max-w-7xl mx-auto">
          <div 
            className="text-2xl font-bold text-primary flex items-center gap-2 cursor-pointer"
            onClick={() => onNavigate("landing")}
          >
            <School size={28} />
            스마트 스터디 헬퍼
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a className="font-medium text-primary" href="#">홈</a>
            <a className="font-medium text-on-surface-variant hover:bg-surface-container-high transition-colors px-3 py-2 rounded-lg" href="#">특징</a>
            <a className="font-medium text-on-surface-variant hover:bg-surface-container-high transition-colors px-3 py-2 rounded-lg" href="#">가격</a>
            <div className="flex items-center gap-4 ml-4">
              <button 
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/5 active:scale-95 transition-all text-sm font-semibold"
                onClick={() => onNavigate("login")}
              >
                로그인
              </button>
              <button 
                className="px-6 py-2 rounded-full bg-brand-coral text-white shadow-md hover:brightness-110 active:scale-95 transition-all text-sm font-semibold"
                onClick={() => onNavigate("signup")}
              >
                회원가입
              </button>
            </div>
          </nav>
          <div className="md:hidden">
            <button className="p-2 text-on-surface">
              <ArrowRight />
            </button>
          </div>
        </div>
      </header>

      <main className="pt-16">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-[64px] leading-[1.1] text-on-surface font-pretendard font-extrabold">
                학문적 여정을 <span className="text-primary italic">명료함</span>으로 격상시키세요.
              </h1>
              <p className="text-xl text-on-surface-variant max-w-lg leading-relaxed">
                AI 기반 학술 컨설턴트를 통해 복잡한 연구, 방대한 교과서, 강의 노트를 즉시 활용 가능한 지식으로 전환하세요.
              </p>
              <div className="flex items-center gap-4">
                <button 
                  className="px-8 py-4 bg-brand-coral text-white rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-95 transition-all flex items-center gap-2 font-semibold"
                  onClick={() => onNavigate("chat")}
                >
                  지금 학습 시작하기
                  <ArrowRight size={20} />
                </button>
                <button className="px-8 py-4 text-on-surface-variant font-semibold hover:bg-surface-container-high rounded-xl transition-all">
                  데모 보기
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -top-12 -right-12 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
              <div className="relative bg-white p-4 rounded-3xl shadow-2xl border border-outline-variant overflow-hidden">
                <img 
                  src={IMAGES.HERO} 
                  alt="Student Workspace" 
                  className="rounded-2xl w-full h-[500px] object-cover" 
                />
              </div>
            </div>
          </div>
        </section>

        {/* Feature Grid */}
        <section className="bg-[#f3f3fe]/50 py-24">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl font-semibold text-on-surface mb-4">현대 학자를 위한 정밀 도구</h2>
              <p className="text-on-surface-variant">학문적 정직성과 깊이를 보장하기 위해 교육 전문가들이 설계하고 고급 언어 모델로 구축했습니다.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <FeatureCard 
                icon={Sparkles} 
                title="맥락적 합성" 
                description="강의 자료를 업로드하고 원문 학술 논거의 뉘앙스를 유지하는 즉각적인 요약을 받아보세요."
                iconColorClass="text-primary"
                iconBgClass="bg-primary/10"
              />
              <FeatureCard 
                icon={BookOpen} 
                title="라이브러리 관리" 
                description="연구 논문, 인용구, 개인 노트를 통합되고 검색 가능한 디지털 워크스페이스에서 관리하세요."
                iconColorClass="text-secondary"
                iconBgClass="bg-secondary/10"
              />
              <FeatureCard 
                icon={MessagesSquare} 
                title="소크라테스식 튜터링" 
                description="가설에 도전하고 비판적 사고 능력을 배양하도록 돕는 AI와 깊은 대화를 나누세요."
                iconColorClass="text-brand-coral"
                iconBgClass="bg-brand-coral/10"
              />
            </div>
          </div>
        </section>

        {/* Asymmetric Content Section */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 py-24">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="w-full md:w-5/12 order-2 md:order-1">
              <div className="bg-primary p-12 rounded-[40px] text-white relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 p-8 opacity-20">
                  <span className="text-[120px] font-serif leading-none italic">"</span>
                </div>
                <p className="text-2xl font-serif italic mb-8 relative z-10 leading-relaxed">
                  "스마트 스터디 헬퍼는 단순히 정답만 알려주는 것이 아니라, 연구 이면의 방법론을 이해하도록 도와주었습니다. 제 학위 논문에 큰 전환점이 되었습니다."
                </p>
                <div className="flex items-center gap-4 relative z-10">
                  <div className="w-12 h-12 rounded-full bg-white/20 border border-white/30 flex items-center justify-center font-bold">
                    ER
                  </div>
                  <div>
                    <p className="font-bold">엘레나 로드리게스</p>
                    <p className="text-sm opacity-80">옥스퍼드 대학원 연구원</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full md:w-7/12 order-1 md:order-2 space-y-6">
              <h2 className="text-5xl font-bold text-on-surface tracking-tight">엄격함을 위해 구축되고, 집중을 위해 설계되었습니다.</h2>
              <p className="text-lg text-on-surface-variant leading-relaxed">
                우리의 인터페이스는 의도적으로 미니멀합니다. 어지러운 화면은 어지러운 마음을 만든다고 믿기 때문입니다. 방해 요소들을 제거함으로써, 지적 성장이라는 본질에 집중할 수 있도록 돕습니다.
              </p>
              <ul className="space-y-4">
                {[
                  "방해 없는 읽기 모드",
                  "개인 연구를 위한 종단간 암호화",
                  "BibTeX 및 APA 방식의 원활한 인용구 내보내기"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle className="text-success-accent" size={20} />
                    <span className="font-medium text-on-surface">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#2e3039] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-4 gap-12 border-b border-white/10 pb-16">
            <div className="col-span-1 md:col-span-1">
              <div className="text-2xl font-bold flex items-center gap-2 mb-6">
                <School size={28} />
                스마트 스터디 헬퍼
              </div>
              <p className="text-on-surface-variant/80 text-sm leading-relaxed">
                사려 깊은 AI 통합과 미니멀리즘 디자인 원칙을 통해 학술적 경험을 재정의합니다.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-white/50 uppercase tracking-wider text-xs">제품</h4>
              <ul className="space-y-4 text-sm opacity-80">
                <li><a className="hover:text-primary-fixed-dim transition-colors" href="#">특징</a></li>
                <li><a className="hover:text-primary-fixed-dim transition-colors" href="#">연동</a></li>
                <li><a className="hover:text-primary-fixed-dim transition-colors" href="#">가격</a></li>
                <li><a className="hover:text-primary-fixed-dim transition-colors" href="#">변경 사항</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-white/50 uppercase tracking-wider text-xs">리소스</h4>
              <ul className="space-y-4 text-sm opacity-80">
                <li><a className="hover:text-primary-fixed-dim transition-colors" href="#">문서</a></li>
                <li><a className="hover:text-primary-fixed-dim transition-colors" href="#">학습 가이드</a></li>
                <li><a className="hover:text-primary-fixed-dim transition-colors" href="#">API 레퍼런스</a></li>
                <li><a className="hover:text-primary-fixed-dim transition-colors" href="#">커뮤니티</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-white/50 uppercase tracking-wider text-xs">법적 고지</h4>
              <ul className="space-y-4 text-sm opacity-80">
                <li><a className="hover:text-primary-fixed-dim transition-colors" href="#">개인정보 처리방침</a></li>
                <li><a className="hover:text-primary-fixed-dim transition-colors" href="#">이용약관</a></li>
                <li><a className="hover:text-primary-fixed-dim transition-colors" href="#">윤리 정책</a></li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center mt-12 gap-6 opacity-50 text-xs">
            <p>© 2024 스마트 스터디 헬퍼. All rights reserved.</p>
            <div className="flex gap-8">
              <a className="hover:text-white transition-colors flex items-center gap-1" href="#"><Twitter size={14} /> Twitter</a>
              <a className="hover:text-white transition-colors flex items-center gap-1" href="#"><Linkedin size={14} /> LinkedIn</a>
              <a className="hover:text-white transition-colors flex items-center gap-1" href="#"><Github size={14} /> GitHub</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
