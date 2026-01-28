
import React, { useState, useMemo } from 'react';
import { 
  LayoutDashboard, 
  FileText, 
  PlusCircle, 
  Search, 
  Settings, 
  Bell, 
  User,
  Scale,
  Gavel,
  History,
  AlertCircle,
  BrainCircuit,
  ChevronLeft
} from 'lucide-react';
import { Legislation, ViewState } from './types';
import { MOCK_LEGISLATIONS } from './constants';
import Dashboard from './components/Dashboard';
import LegislationList from './components/LegislationList';
import LawDetail from './components/LawDetail';
import AddLegislation from './components/AddLegislation';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [legislations, setLegislations] = useState<Legislation[]>(MOCK_LEGISLATIONS);
  const [selectedLawId, setSelectedLawId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const selectedLaw = useMemo(() => 
    legislations.find(l => l.id === selectedLawId), 
    [legislations, selectedLawId]
  );

  const filteredLegislations = useMemo(() => 
    legislations.filter(l => 
      l.title.includes(searchQuery) || l.content.includes(searchQuery)
    ), 
    [legislations, searchQuery]
  );

  const handleSelectLaw = (id: string) => {
    setSelectedLawId(id);
    setCurrentView('detail');
  };

  const handleAddLaw = (newLaw: Legislation) => {
    setLegislations([newLaw, ...legislations]);
    setCurrentView('list');
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-800 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col fixed inset-y-0 right-0 z-50">
        <div className="p-6 flex items-center gap-3 border-b border-slate-800">
          <Scale className="text-emerald-500 w-8 h-8" />
          <span className="text-xl font-bold tracking-tight">LegislatePro</span>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <button 
            onClick={() => setCurrentView('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${currentView === 'dashboard' ? 'bg-emerald-600' : 'hover:bg-slate-800'}`}
          >
            <LayoutDashboard size={20} />
            <span>لوحة التحكم</span>
          </button>
          
          <button 
            onClick={() => setCurrentView('list')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${currentView === 'list' ? 'bg-emerald-600' : 'hover:bg-slate-800'}`}
          >
            <FileText size={20} />
            <span>التشريعات</span>
          </button>
          
          <button 
            onClick={() => setCurrentView('add')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${currentView === 'add' ? 'bg-emerald-600' : 'hover:bg-slate-800'}`}
          >
            <PlusCircle size={20} />
            <span>إضافة تشريع جديد</span>
          </button>
          
          <div className="pt-4 border-t border-slate-800 mt-4 opacity-50 px-4 text-xs uppercase font-bold">المزيد</div>
          
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800">
            <History size={20} />
            <span>السجل التاريخي</span>
          </button>
          
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800">
            <Settings size={20} />
            <span>الإعدادات</span>
          </button>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3 px-4 py-2">
            <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center font-bold">م</div>
            <div>
              <p className="text-sm font-semibold">محمد المستشار</p>
              <p className="text-xs text-slate-400">مسؤول النظام</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 mr-64 transition-all">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 sticky top-0 z-30 px-8 py-4 flex items-center justify-between">
          <div className="flex-1 max-w-xl">
            <div className="relative">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="ابحث عن قانون، مادة، أو مصطلح..." 
                className="w-full bg-slate-100 border-none rounded-full pr-10 pl-4 py-2 focus:ring-2 focus:ring-emerald-500 transition"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full transition">
              <Bell size={22} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition">
              <User size={22} />
            </button>
          </div>
        </header>

        {/* Dynamic Content */}
        <div className="p-8">
          {currentView === 'dashboard' && <Dashboard legislations={legislations} onSelectLaw={handleSelectLaw} />}
          {currentView === 'list' && (
            <LegislationList 
              legislations={filteredLegislations} 
              onSelect={handleSelectLaw} 
              onAddClick={() => setCurrentView('add')}
            />
          )}
          {currentView === 'detail' && selectedLaw && (
            <LawDetail 
              law={selectedLaw} 
              onBack={() => setCurrentView('list')} 
            />
          )}
          {currentView === 'add' && (
            <AddLegislation 
              onCancel={() => setCurrentView('list')} 
              onSubmit={handleAddLaw}
            />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
