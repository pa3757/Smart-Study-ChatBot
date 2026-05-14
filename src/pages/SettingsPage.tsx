import { 
  School, Bell, History, Bookmark, CreditCard, 
  Accessibility, Settings as SettingsIcon, LogOut, 
  User, Shield, Globe, AlertTriangle, MessageSquare, Home, BookOpen
} from "lucide-react";
import { Page } from "../App";
import { IMAGES } from "../constants";

export default function SettingsPage({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return (
    <div className="bg-[#F8FAFC] min-h-screen flex text-on-surface">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-outline-variant shadow-sm h-16 flex items-center md:pl-72 z-50">
        <div className="flex justify-between items-center px-6 h-full w-full max-w-7xl mx-auto">
          <div 
            className="text-2xl font-bold text-primary flex items-center gap-2 md:hidden"
            onClick={() => onNavigate("landing")}
          >
            <School size={28} />
            <span>스마트 스터디</span>
          </div>
          
          <div className="hidden md:block">
            <h2 className="text-xl font-bold text-on-surface flex items-center gap-2 font-lexend">
              <School className="text-primary" size={24} />
              스마트 스터디 헬퍼
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2.5 text-on-surface-variant hover:bg-surface-container-high transition-colors rounded-full relative">
              <Bell size={20} />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-brand-coral rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-[#f3f3fe] rounded-full border border-outline-variant">
              <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xs">
                AL
              </div>
              <span className="font-bold text-sm text-on-surface hidden sm:inline">학구적인 학습자</span>
            </div>
          </div>
        </div>
      </header>

      {/* NavigationDrawer (Sidebar) */}
      <aside className="fixed left-0 top-0 h-full w-72 z-[60] bg-[#f3f3fe] border-r border-outline-variant hidden md:flex flex-col py-6">
        <div 
          className="px-6 mb-12 mt-2 flex items-center gap-2 text-primary font-bold text-2xl cursor-pointer"
          onClick={() => onNavigate("landing")}
        >
          <School size={32} />
          <span>스마트 스터디</span>
        </div>

        <div className="px-6 pb-8 flex flex-col items-start gap-1">
          <div className="w-20 h-20 rounded-[24px] bg-secondary-container mb-4 overflow-hidden border-2 border-white shadow-lg relative group">
            <img 
              src={IMAGES.AVATAR} 
              alt="User Profile" 
              className="w-full h-full object-cover transition-transform group-hover:scale-110" 
            />
          </div>
          <h2 className="text-2xl font-bold text-primary font-lexend">학구적인 학습자</h2>
          <p className="font-bold text-sm text-on-surface-variant">프리미엄 회원</p>
          <span className="text-[10px] items-center font-bold uppercase tracking-[0.2em] text-outline mt-1 block">2024년부터 회원</span>
        </div>

        <nav className="flex flex-col gap-1 px-2">
          <SidebarItem icon={History} label="내 세션" onClick={() => onNavigate("chat")} />
          <SidebarItem icon={Bookmark} label="저장된 리소스" />
          <SidebarItem icon={CreditCard} label="구독" />
          <SidebarItem icon={Accessibility} label="접근성" />
          <SidebarItem icon={SettingsIcon} label="설정" active />
        </nav>

        <div className="mt-auto px-4">
          <button 
            className="w-full flex items-center justify-center gap-3 py-4 border border-red-500/20 text-red-500 rounded-2xl hover:bg-red-50 transition-colors font-bold text-sm"
            onClick={() => onNavigate("landing")}
          >
            <LogOut size={18} />
            로그아웃
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="md:ml-72 flex-1 p-8 lg:p-12 bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto space-y-12 pb-20">
          {/* Page Header */}
          <div className="space-y-4">
            <h1 className="text-6xl font-bold text-on-surface font-lexend tracking-tight">설정</h1>
            <p className="text-xl text-on-surface-variant font-medium leading-relaxed max-w-2xl">
              개인화된 학습 경험을 위해 계정 설정 및 보안 설정을 관리하세요.
            </p>
          </div>

          <div className="grid grid-cols-12 gap-8">
            {/* Account Details Card */}
            <section className="col-span-12 lg:col-span-8 bg-white border border-outline-variant rounded-[32px] p-8 md:p-10 shadow-sm">
              <div className="flex items-center gap-4 mb-10">
                <div className="p-3 bg-primary/10 rounded-2xl text-primary shadow-sm border border-primary/10">
                  <User size={28} />
                </div>
                <h2 className="text-3xl font-bold text-on-surface font-lexend">계정</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <FormGroup label="성명" value="학구적인 학습자" />
                <FormGroup label="이메일 주소" value="learner@academic.edu" type="email" />
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-bold text-on-surface-variant ml-1">교육 수준</label>
                  <select className="w-full bg-[#f3f3fe] border border-outline-variant rounded-xl px-4 py-4 font-bold focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all appearance-none">
                    <option>학부생</option>
                    <option>대학원생</option>
                    <option>박사 / 연구원</option>
                    <option>평생 학습자</option>
                  </select>
                </div>
              </div>

              <div className="mt-12 flex justify-end">
                <button className="bg-primary text-white px-10 py-4 rounded-full font-bold shadow-xl hover:brightness-110 active:scale-95 transition-all">
                  변경 사항 저장
                </button>
              </div>
            </section>

            {/* Progress Visualization Card */}
            <section className="col-span-12 lg:col-span-4 bg-primary text-white rounded-[32px] p-8 shadow-2xl overflow-hidden relative group">
              <div className="relative z-10 space-y-6 h-full flex flex-col">
                <h3 className="text-3xl font-bold font-lexend">나의 진행 상황</h3>
                <div className="flex items-end gap-2">
                  <span className="text-7xl font-bold tracking-tight">12</span>
                  <span className="font-bold text-lg pb-3 opacity-90">이번 주 세션 수</span>
                </div>
                <div className="w-full bg-white/20 h-4 rounded-full mt-4 border border-white/10 p-0.5 overflow-hidden">
                  <div className="bg-white h-full w-[72%] rounded-full shadow-lg group-hover:w-[75%] transition-all duration-700"></div>
                </div>
                <p className="text-base font-medium opacity-80 pt-2 leading-relaxed">
                  당신은 플랫폼 전체 활성 학습자 중 상위 5%에 속합니다!
                </p>
                
                <div className="mt-auto space-y-2 pt-6">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest bg-white/10 w-fit px-3 py-1 rounded-lg">
                    레벨 업
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-12 -right-12 opacity-10 group-hover:rotate-12 transition-transform duration-500">
                <BookOpen size={240} strokeWidth={1} />
              </div>
            </section>

            {/* Security Settings Area */}
            <section className="col-span-12 lg:col-span-7 bg-white border border-outline-variant rounded-[32px] p-8 md:p-10 shadow-sm space-y-8">
              <div className="flex items-center gap-4 mb-2">
                <div className="p-3 bg-secondary-container/10 rounded-2xl text-secondary-container shadow-sm border border-secondary-container/10">
                  <Shield size={28} />
                </div>
                <h2 className="text-3xl font-bold text-on-surface font-lexend">보안</h2>
              </div>

              <div className="space-y-6">
                <SecurityToggle title="2단계 인증" description="보안 계층 추가" active />
                <div className="flex items-center justify-between p-6 bg-[#f3f3fe] rounded-3xl border border-outline-variant/30 hover:shadow-md transition-all cursor-pointer group">
                  <div className="flex gap-5 items-center">
                    <div className="p-3 bg-white rounded-2xl text-on-surface-variant group-hover:text-primary transition-colors">
                      <Shield size={24} />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold">비밀번호 변경</h4>
                      <p className="text-sm font-medium text-on-surface-variant">로그인 정보 업데이트</p>
                    </div>
                  </div>
                  <button className="text-primary font-bold text-sm hover:underline">업데이트</button>
                </div>
              </div>
            </section>

            {/* Preferences Area */}
            <section className="col-span-12 lg:col-span-5 bg-white border border-outline-variant rounded-[32px] p-8 md:p-10 shadow-sm">
              <div className="flex items-center gap-4 mb-10">
                <div className="p-3 bg-brand-coral/10 rounded-2xl text-brand-coral shadow-sm border border-brand-coral/10">
                  <Globe size={28} />
                </div>
                <h2 className="text-3xl font-bold text-on-surface font-lexend">기본 설정</h2>
              </div>

              <div className="space-y-8">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-on-surface-variant ml-1">언어</label>
                  <select className="w-full bg-[#f3f3fe] border border-outline-variant rounded-xl px-4 py-4 font-bold transition-all focus:ring-2 focus:ring-primary appearance-none">
                    <option>영어 (미국)</option>
                    <option>스페인어</option>
                    <option>한국어</option>
                    <option>독일어</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-on-surface-variant ml-1">시간대</label>
                  <select className="w-full bg-[#f3f3fe] border border-outline-variant rounded-xl px-4 py-4 font-bold transition-all focus:ring-2 focus:ring-primary appearance-none">
                    <option>UTC -5 (EST)</option>
                    <option>UTC +0 (GMT)</option>
                    <option>UTC +9 (KST)</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Danger Zone */}
            <section className="col-span-12 bg-[#ffdad6]/20 border border-red-200 rounded-[32px] p-8 md:p-12 overflow-hidden relative group">
              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="text-red-500" size={28} />
                    <h2 className="text-3xl font-bold text-red-500 font-lexend">위험 구역</h2>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-on-surface">계정 삭제</h4>
                    <p className="text-base font-medium text-on-surface-variant leading-relaxed">
                      계정과 모든 학습 데이터를 영구적으로 삭제합니다. 이 작업은 취소할 수 없습니다.
                    </p>
                  </div>
                </div>
                <button className="bg-red-500 text-white px-10 py-4 rounded-xl font-bold shadow-xl hover:bg-red-600 active:scale-95 transition-all">
                  계정 삭제
                </button>
              </div>
            </section>
          </div>

          {/* Help Banner Illustration */}
          <div className="relative w-full h-[400px] rounded-[40px] overflow-hidden shadow-2xl mt-12 group">
            <img 
              src={IMAGES.SETTINGS_FOOTER} 
              alt="Academic Focus" 
              className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110" 
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/70 to-transparent flex items-center px-12 md:px-24">
              <div className="max-w-md text-white space-y-6">
                <h3 className="text-5xl font-bold font-lexend tracking-tight">도움이 필요하신가요?</h3>
                <p className="text-xl font-medium opacity-90 leading-relaxed">
                  학술 지원 팀이 연중무휴 24시간 대기하며 학습 세션 최적화를 돕고 플랫폼 관련 질문에 답변해 드립니다.
                </p>
                <button className="bg-white text-primary px-12 py-5 rounded-full font-bold text-lg hover:bg-[#f3f3fe] transition-all shadow-xl active:scale-95">
                  고객 지원 문의
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 w-full z-50 bg-white/90 backdrop-blur-lg border-t border-outline-variant h-20 flex justify-around items-center px-4 pb-safe shadow-2xl rounded-t-3xl">
        <MobileNavItem icon={Home} label="홈" onClick={() => onNavigate("landing")} />
        <MobileNavItem icon={MessageSquare} label="채팅" onClick={() => onNavigate("chat")} />
        <MobileNavItem icon={BookOpen} label="라이브러리" />
        <MobileNavItem icon={User} label="프로필" active />
      </nav>
    </div>
  );
}

function FormGroup({ label, value, type = "text" }: { label: string, value: string, type?: string }) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-bold text-on-surface-variant ml-1">{label}</label>
      <input 
        className="w-full bg-[#f3f3fe] border border-outline-variant rounded-xl px-4 py-4 font-bold focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
        type={type}
        defaultValue={value}
      />
    </div>
  );
}

function SidebarItem({ icon: Icon, label, active = false, onClick }: { icon: any, label: string, active?: boolean, onClick?: () => void }) {
  return (
    <div 
      onClick={onClick}
      className={`flex items-center gap-4 py-4 px-8 rounded-full transition-all cursor-pointer group ${
        active 
          ? "bg-[#8a4cfc] text-white font-bold shadow-xl scale-[1.02]" 
          : "text-on-surface-variant hover:bg-[#e1e2ed] hover:translate-x-2"
      }`}
    >
      <Icon size={24} className={active ? "text-white" : "group-hover:text-primary transition-colors"} />
      <span className="text-base">{label}</span>
    </div>
  );
}

function SecurityToggle({ title, description, active }: { title: string, description: string, active: boolean }) {
  return (
    <div className="flex items-center justify-between p-6 bg-[#f3f3fe] rounded-3xl border border-outline-variant/30 transition-all hover:bg-white hover:shadow-md">
      <div className="flex gap-5 items-center">
        <div className="p-3 bg-white rounded-2xl text-on-surface-variant">
          <Shield size={24} />
        </div>
        <div>
          <h4 className="text-lg font-bold">{title}</h4>
          <p className="text-sm font-medium text-on-surface-variant">{description}</p>
        </div>
      </div>
      <div className={`w-14 h-8 rounded-full relative p-1 cursor-pointer transition-colors duration-300 ${active ? "bg-primary" : "bg-outline"}`}>
        <div className={`bg-white h-full w-6 rounded-full shadow-lg transition-transform duration-300 ${active ? "translate-x-6" : "translate-x-0"}`}></div>
      </div>
    </div>
  );
}

function MobileNavItem({ icon: Icon, label, active = false, onClick }: { icon: any, label: string, active?: boolean, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center justify-center p-3 transition-all ${
        active ? "text-primary bg-primary/10 rounded-2xl" : "text-on-surface-variant"
      }`}
    >
      <Icon size={24} />
      <span className="text-[10px] mt-1 font-bold">{label}</span>
    </button>
  );
}
