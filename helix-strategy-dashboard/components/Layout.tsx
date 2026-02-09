
import React from 'react';
import { LayoutDashboard, TrendingUp, Users, Activity, Settings, Search, Bell } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const handleAction = (action: string) => {
    alert(`${action} feature coming soon to the executive portal.`);
  };

  return (
    <div className="flex min-h-screen bg-[#F4F7F9]">
      {/* Sidebar */}
      <aside className="w-64 bg-[#002D40] text-white flex flex-col fixed h-full z-20">
        <div className="p-8">
          <div className="flex items-center gap-2 mb-10 cursor-pointer" onClick={() => window.location.reload()}>
            <div className="w-8 h-8 bg-[#00C2A0] rounded-lg flex items-center justify-center font-bold text-white">H</div>
            <span className="text-xl font-bold tracking-tight">HELIX STRATEGY</span>
          </div>
          <nav className="space-y-6">
            <NavItem icon={<LayoutDashboard size={20} />} label="Overview" active onClick={() => handleAction('Overview Navigation')} />
            <NavItem icon={<Activity size={20} />} label="Service Lines" onClick={() => handleAction('Service Lines Navigation')} />
            <NavItem icon={<TrendingUp size={20} />} label="Market Dynamics" onClick={() => handleAction('Market Dynamics Navigation')} />
            <NavItem icon={<Users size={20} />} label="Patient Retention" onClick={() => handleAction('Patient Retention Navigation')} />
            <NavItem icon={<Settings size={20} />} label="Settings" onClick={() => handleAction('Settings Navigation')} />
          </nav>
        </div>
        <div className="mt-auto p-8 border-t border-slate-700 cursor-pointer hover:bg-slate-800 transition-colors" onClick={() => handleAction('Profile Settings')}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center border-2 border-[#00C2A0] text-xs font-bold">CEO</div>
            <div>
              <p className="text-sm font-semibold">Strategic User</p>
              <p className="text-xs text-slate-400">Chief Executive Officer</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10">
          <div className="hidden md:flex items-center bg-slate-100 rounded-full px-4 py-2 w-96">
            <Search size={18} className="text-slate-400" />
            <input 
              type="text" 
              placeholder="Search metrics, reports, or service lines..." 
              className="bg-transparent border-none focus:outline-none ml-2 text-sm w-full"
            />
          </div>
          <div className="flex items-center gap-6">
            <button 
              className="relative text-slate-500 hover:text-[#002D40] transition-colors p-1"
              onClick={() => handleAction('Notifications')}
            >
              <Bell size={20} />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>
            <div className="h-8 w-px bg-slate-200"></div>
            <button 
              className="bg-[#00C2A0] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#00A085] transition-all shadow-sm active:scale-95"
              onClick={() => handleAction('Share Strategy')}
            >
              Share Strategy
            </button>
          </div>
        </header>
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

const NavItem = ({ icon, label, active = false, onClick }: { icon: React.ReactNode, label: string, active?: boolean, onClick: () => void }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-2 rounded-xl transition-all duration-200 active:scale-95 ${
      active 
        ? 'bg-[#00C2A0] text-white shadow-lg' 
        : 'text-slate-400 hover:text-white hover:bg-slate-800'
    }`}
  >
    {icon}
    <span className="font-medium">{label}</span>
  </button>
);

export default Layout;
