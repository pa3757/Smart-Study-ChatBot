import { useState } from "react";
import { 
  School, Search, MessageSquare, History, Bookmark, 
  CreditCard, Accessibility, Settings, Bot, 
  User, Send, Paperclip, Copy, ArrowRight, Menu,
  BookOpen, Home
} from "lucide-react";
import { Page } from "../App";
import { IMAGES } from "../constants";

export default function ChatPage({ onNavigate }: { onNavigate: (page: Page) => void }) {
  const [messages] = useState([
    {
      role: "ai",
      content: "다시 오신 것을 환영합니다! 최적화 문제에 대한 노트를 분석해 보았습니다. 등식 제약 조건이 있는 함수의 국소 극값을 찾는 라그랑주 승수법을 복습해 보시겠어요?"
    },
    {
      role: "user",
      content: "네, 특히 변수가 세 개인 예제를 보고 싶어요. f(x,y,z) = x² + y² + z²에 대한 단계를 살펴볼 수 있을까요?"
    }
  ]);

  return (
    <div className="bg-[#FDFCF0] min-h-screen flex text-on-surface">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-outline-variant shadow-sm h-16 flex items-center md:pl-72 transition-all">
        <div className="flex justify-between items-center px-4 md:px-6 h-full w-full max-w-7xl mx-auto">
          <div 
            className="text-xl font-bold text-primary flex items-center gap-2 md:hidden"
            onClick={() => onNavigate("landing")}
          >
            <School size={24} />
            <span>스마트 스터디</span>
          </div>
          
          <div className="hidden md:block">
            <h2 className="font-semibold text-on-surface-variant flex items-center gap-2">
              <School className="text-primary" size={20} />
              스마트 스터디 헬퍼
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 text-on-surface-variant hover:bg-surface-container-high transition-colors px-3 py-2 rounded-xl">
              <Search size={20} />
              <span className="hidden md:inline font-medium text-sm">검색</span>
            </button>
            <div 
              className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary cursor-pointer border border-primary/20"
              onClick={() => onNavigate("settings")}
            >
              <User size={20} />
            </div>
          </div>
        </div>
      </header>

      {/* NavigationDrawer (Sidebar) */}
      <aside className="fixed left-0 top-0 h-full w-72 z-[60] bg-[#f3f3fe] border-r border-outline-variant shadow-xl hidden md:flex flex-col py-6">
        <div 
          className="px-6 mb-8 mt-2 flex items-center gap-2 text-primary font-bold text-xl cursor-pointer"
          onClick={() => onNavigate("landing")}
        >
          <School size={28} />
          <span>스마트 스터디</span>
        </div>

        <div className="px-6 mb-8 mt-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#eaddff] flex items-center justify-center text-[#712ae2] border border-[#d2bbff]">
              <User size={24} />
            </div>
            <div>
              <h3 className="text-lg font-bold leading-none">학구적인 학습자</h3>
              <p className="text-xs text-on-surface-variant mt-1">프리미엄 회원</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-1">
          <NavItem active icon={MessageSquare} label="활성 세션" />
          <NavItem icon={History} label="내 세션" />
          <NavItem icon={Bookmark} label="저장된 리소스" />
          
          <div className="my-4 border-t border-outline-variant mx-4"></div>
          
          <NavItem icon={CreditCard} label="구독" />
          <NavItem icon={Accessibility} label="접근성" />
          <NavItem 
            icon={Settings} 
            label="설정" 
            onClick={() => onNavigate("settings")} 
          />
        </nav>

        <div className="px-6 mt-auto">
          <div className="bg-[#e1e2ed] p-4 rounded-xl shadow-sm">
            <div className="flex justify-between items-center mb-2">
              <p className="text-xs font-semibold text-on-surface-variant">학습 목표: 85%</p>
            </div>
            <div className="w-full bg-outline-variant h-2 rounded-full overflow-hidden">
              <div className="bg-primary h-full w-[72%] transition-all"></div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 md:ml-72 pt-16 flex flex-col items-center">
        <div className="w-full max-w-[850px] flex-1 flex flex-col px-4 md:px-6 py-8 pb-32">
          {/* Header Marker */}
          <div className="flex justify-center mb-8">
            <span className="bg-surface-container px-4 py-1 rounded-full text-on-surface-variant font-medium text-xs">
              오늘의 세션: 고급 미적분학 최적화
            </span>
          </div>

          {/* Message Stack */}
          <div className="space-y-8 flex-1">
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-4 items-start ${msg.role === 'user' ? 'justify-end' : ''} max-w-[90%] ${msg.role === 'user' ? 'ml-auto' : ''}`}>
                {msg.role === 'ai' && (
                  <div className="w-10 h-10 rounded-full bg-primary flex-shrink-0 flex items-center justify-center text-white shadow-sm">
                    <Bot size={20} />
                  </div>
                )}
                <div className={`${msg.role === 'user' ? 'text-right' : ''}`}>
                  <div className={`p-6 rounded-2xl shadow-sm text-base leading-relaxed ${
                    msg.role === 'ai' 
                      ? 'bg-white border border-outline-variant rounded-tl-none font-medium' 
                      : 'bg-chat-bubble-user text-white rounded-tr-none'
                  }`}>
                    {msg.content}
                  </div>
                </div>
                {msg.role === 'user' && (
                  <div className="w-10 h-10 rounded-full bg-secondary-container flex-shrink-0 flex items-center justify-center text-white shadow-sm">
                    <User size={20} />
                  </div>
                )}
              </div>
            ))}

            {/* AI Response with Resources */}
            <div className="flex gap-4 items-start max-w-[95%] animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="w-10 h-10 rounded-full bg-primary flex-shrink-0 flex items-center justify-center text-white shadow-sm">
                <Bot size={20} />
              </div>
              <div className="flex-1 space-y-4">
                <div className="bg-white border border-outline-variant p-6 rounded-2xl rounded-tl-none shadow-sm text-on-surface leading-relaxed font-medium">
                  물론입니다. 제약 조건 g(x,y,z) = c가 있는 함수 f(x,y,z) = x² + y² + z²의 경우, 라그랑주 함수 L을 정의합니다. 다음은 핵심 개념과 그래디언트 벡터를 시각화하기 위한 간단한 코드 스니펫입니다.
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Code Card */}
                  <div className="bg-inverse-surface text-white rounded-xl p-6 shadow-xl border border-white/10 overflow-hidden group">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-bold text-[#b4c5ff]">파이썬 헬퍼</span>
                      <button className="text-outline hover:text-white transition-colors">
                        <Copy size={16} />
                      </button>
                    </div>
                    <pre className="text-xs font-mono text-blue-100/90 overflow-x-auto selection:bg-blue-500/30">
{`def lagrangian(f, g, lam):
    return f - lam * g

# Defining the gradient
def grad_L(x, y, z, lam):
    # Vector of partial derivatives
    return [2*x - lam*dg_dx, 
            2*y - lam*dg_dy, 
            2*z - lam*dg_dz]`}
                    </pre>
                  </div>

                  {/* Visual Guide Card */}
                  <div className="bg-inverse-surface text-white rounded-xl p-6 shadow-xl border border-white/10 flex flex-col group">
                    <div className="flex items-center gap-3 mb-4">
                      <BookOpen className="text-[#d2bbff]" size={20} />
                      <h4 className="text-xl font-bold">시각적 가이드</h4>
                    </div>
                    <div className="relative w-full aspect-video rounded-lg overflow-hidden mb-4 bg-surface-dim group-hover:scale-[1.02] transition-transform duration-300">
                      <img 
                        src={IMAGES.CHAT_VISUAL} 
                        className="w-full h-full object-cover" 
                        alt="3D 수학적 시각화" 
                      />
                    </div>
                    <p className="text-sm text-white/70">극점에서의 그래디언트 정렬.</p>
                    <button className="mt-auto pt-4 flex items-center text-[#b4c5ff] font-bold text-sm hover:underline gap-2">
                      전체 유도 과정 펼치기
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Input Area */}
        <div className="fixed bottom-0 md:ml-72 left-0 right-0 p-6 bg-white/40 backdrop-blur-xl border-t border-outline-variant flex justify-center z-40">
          <div className="w-full max-w-[800px] relative group h-14">
            <input 
              className="w-full h-full bg-white border border-outline-variant rounded-full px-6 pr-32 focus:ring-2 focus:ring-primary focus:border-transparent shadow-lg transition-all"
              placeholder="다음 단계에 대해 묻거나 다이어그램을 업로드하세요..."
              type="text"
            />
            <div className="absolute right-2 top-2 bottom-2 flex gap-1">
              <button className="p-2 text-on-surface-variant hover:bg-surface-container-high rounded-full transition-colors">
                <Paperclip size={20} />
              </button>
              <button className="bg-primary text-white px-6 rounded-full font-bold flex items-center gap-2 active:scale-95 transition-all shadow-md">
                <span>전송</span>
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Bottom NavBar */}
      <nav className="md:hidden fixed bottom-0 w-full z-50 bg-white/90 backdrop-blur-lg border-t border-outline-variant flex justify-around items-center h-16 px-4 pb-safe shadow-lg rounded-t-xl">
        <MobileNavItem active icon={MessageSquare} label="채팅" />
        <MobileNavItem icon={Home} label="홈" onClick={() => onNavigate("landing")} />
        <MobileNavItem icon={BookOpen} label="라이브러리" />
        <MobileNavItem icon={User} label="프로필" onClick={() => onNavigate("settings")} />
      </nav>
    </div>
  );
}

function NavItem({ icon: Icon, label, active = false, onClick }: { icon: any, label: string, active?: boolean, onClick?: () => void }) {
  return (
    <div 
      onClick={onClick}
      className={`rounded-full mx-2 flex items-center gap-4 px-6 py-3 transition-all cursor-pointer ${
        active 
          ? "bg-[#8a4cfc] text-white font-semibold shadow-md" 
          : "text-on-surface-variant hover:bg-[#e1e2ed]"
      }`}
    >
      <Icon size={20} />
      <span className="text-sm">{label}</span>
    </div>
  );
}

function MobileNavItem({ icon: Icon, label, active = false, onClick }: { icon: any, label: string, active?: boolean, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center justify-center p-2 transition-all ${
        active ? "text-primary bg-primary/10 rounded-xl px-4" : "text-on-surface-variant"
      }`}
    >
      <Icon size={20} />
      <span className="text-[10px] mt-1 font-semibold">{label}</span>
    </button>
  );
}
