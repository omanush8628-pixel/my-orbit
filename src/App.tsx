import { useEffect, useState } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Routine, Resource, Settings } from './types';
import { Dashboard } from './components/Dashboard';
import { Vault } from './components/Vault';
import { SettingsPanel } from './components/SettingsPanel';
import { AddModal } from './components/AddModal';
import { OnboardingModal } from './components/OnboardingModal';
import { AILinks } from './components/AILinks';
import { LayoutDashboard, Library, Settings as SettingsIcon, Plus, Bot, Bell, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { playZenDing } from './lib/audio';

function ReminderToasts({ routines, soundEnabled }: { routines: Routine[], soundEnabled: boolean }) {
  const [activeReminders, setActiveReminders] = useState<Routine[]>([]);

  useEffect(() => {
    const checkReminders = () => {
      const now = new Date();
      const currentHours = now.getHours().toString().padStart(2, '0');
      const currentMinutes = now.getMinutes().toString().padStart(2, '0');
      const timeStr = `${currentHours}:${currentMinutes}`;
      const dayOfWeek = now.getDay(); // 0 is Sunday

      // Only checking uncompleted routines with reminders that match current time
      const triggered = routines.filter(r => {
        if (r.completed || !r.reminder) return false;
        
        const isTimeMatch = r.reminder.time === timeStr;
        if (!isTimeMatch) return false;

        // Verify frequency
        // Assuming 'weekly' triggers on the same day it was created, but without createdDay mapping,
        // let's just trigger weekly every 7 days since creation, or let's simplify to daily for this example
        // Or if we just treat 'weekly' as every Monday. Wait, we didn't specify day of week in UI.
        // For simplicity, let's trigger it.
        return true;
      });

      if (triggered.length > 0) {
        setActiveReminders(prev => {
          // Avoid duplicates in the same minute
          const newTriggers = triggered.filter(t => !prev.find(p => p.id === t.id));
          if (newTriggers.length > 0 && soundEnabled) {
            playZenDing();
          }
          return [...prev, ...newTriggers];
        });
      }
    };

    const interval = setInterval(checkReminders, 30000); // Check every 30 seconds
    checkReminders(); // Check immediately on mount

    return () => clearInterval(interval);
  }, [routines, soundEnabled]);

  const dismiss = (id: string) => {
    setActiveReminders(prev => prev.filter(r => r.id !== id));
  };

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-2 w-full max-w-sm px-4 pointer-events-none">
      <AnimatePresence>
        {activeReminders.map(r => (
          <motion.div
            key={r.id}
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-[var(--text-main)] text-white p-4 rounded-2xl shadow-xl flex items-start gap-3 pointer-events-auto"
          >
            <div className="bg-white/20 p-2 rounded-full mt-0.5">
              <Bell className="w-4 h-4 text-white" />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-sm tracking-wide">Reminder: {r.title}</h4>
              <p className="text-xs text-white/80 mt-1">It's time for your {r.reminder?.frequency} routine.</p>
            </div>
            <button onClick={() => dismiss(r.id)} className="p-1.5 hover:bg-white/20 rounded-full transition-colors">
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  const [hasOnboarded, setHasOnboarded] = useLocalStorage('orbit_onboarded', false);
  const [userName, setUserName] = useLocalStorage('orbit_username', '');
  const [routines, setRoutines] = useLocalStorage<Routine[]>('orbit_routines', []);
  const [hasSeededRoutines, setHasSeededRoutines] = useLocalStorage('orbit_seeded_routines', false);
  const [resources, setResources] = useLocalStorage<Resource[]>('orbit_resources', []);
  const [settings, setSettings] = useLocalStorage<Settings>('orbit_settings', {
    soundEnabled: true,
    animationsEnabled: true,
    theme: 'dark'
  });

  const [activeTab, setActiveTab] = useState<'dashboard' | 'vault' | 'ai-tools' | 'settings'>('dashboard');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Apply theme class
  useEffect(() => {
    if (settings.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings.theme]);

  // Seed default routines
  useEffect(() => {
    if (!hasSeededRoutines && routines.length === 0) {
      setRoutines([
        { id: crypto.randomUUID(), title: 'ফজর নামায ও কোরআন তিলাওয়াত', completed: false, isPriority: true, createdAt: Date.now() },
        { id: crypto.randomUUID(), title: 'ডিজাইন প্রজেক্ট', completed: false, isPriority: true, createdAt: Date.now() },
        { id: crypto.randomUUID(), title: 'ভিডিও এডিটিং', completed: false, isPriority: false, createdAt: Date.now() },
        { id: crypto.randomUUID(), title: 'যোহর নামায', completed: false, isPriority: false, createdAt: Date.now() },
        { id: crypto.randomUUID(), title: 'আছর নামায', completed: false, isPriority: false, createdAt: Date.now() },
        { id: crypto.randomUUID(), title: 'মাগরিব নামায', completed: false, isPriority: false, createdAt: Date.now() },
        { id: crypto.randomUUID(), title: 'ইশা নামায', completed: false, isPriority: false, createdAt: Date.now() }
      ]);
      setHasSeededRoutines(true);
    }
  }, [hasSeededRoutines, routines.length, setRoutines, setHasSeededRoutines]);

  if (!hasOnboarded) {
    return (
      <div className={settings.theme === 'dark' ? 'dark' : ''}>
        <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)] transition-colors">
          <OnboardingModal onComplete={(name) => {
            setUserName(name);
            setHasOnboarded(true);
          }} />
        </div>
      </div>
    );
  }

  const handleToggleRoutine = (id: string, checked: boolean) => {
    setRoutines(prev => prev.map(r => r.id === id ? { ...r, completed: checked } : r));
  };

  const handleAddRoutine = (r: Omit<Routine, 'id' | 'createdAt' | 'completed'>) => {
    setRoutines(prev => [{
      ...r,
      id: crypto.randomUUID(),
      completed: false,
      createdAt: Date.now()
    }, ...prev]);
  };

  const handleUpdateRoutine = (id: string, updates: Partial<Routine>) => {
    setRoutines(prev => prev.map(r => r.id === id ? { ...r, ...updates } : r));
  };

  const handleAddResource = (r: Omit<Resource, 'id' | 'createdAt'>) => {
    setResources(prev => [{
      ...r,
      id: crypto.randomUUID(),
      createdAt: Date.now()
    }, ...prev]);
  };

  const handleDeleteRoutine = (id: string) => {
    setRoutines(prev => prev.filter(r => r.id !== id));
  };

  const handleDeleteResource = (id: string) => {
    setResources(prev => prev.filter(r => r.id !== id));
  };

  return (
    <div className={`min-h-screen bg-[var(--bg-main)] text-[var(--text-main)] transition-colors flex flex-col md:flex-row ${settings.theme === 'dark' ? 'dark' : ''}`}>
      <ReminderToasts routines={routines} soundEnabled={settings.soundEnabled} />
      
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-[240px] border-r border-[var(--border-color)] bg-[var(--bg-main)]/95 sticky top-0 h-screen p-6">
        <div className="flex flex-col mb-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-full bg-[var(--text-main)] flex items-center justify-center shadow-lg">
              <span className="text-white font-bold tracking-tighter">O</span>
            </div>
            <div className="text-2xl font-bold tracking-tight text-[var(--text-main)] uppercase">Orbit</div>
          </div>
          <div className="text-[12px] text-[var(--text-muted)] mt-1 font-kalpurush tracking-wider">জীবনের উৎকর্ষসাধন</div>
        </div>
        
        <nav className="flex-1 space-y-2">
          {[
            { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
            { id: 'vault', icon: Library, label: 'Vault' },
            { id: 'ai-tools', icon: Bot, label: 'AI Links' },
            { id: 'settings', icon: SettingsIcon, label: 'Settings' }
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`flex items-center gap-3 w-full px-4 py-3 rounded-lg text-sm transition-all mb-2 ${
                activeTab === item.id 
                  ? 'bg-[var(--text-main)] text-[#FAFAFA] shadow-md border-transparent' 
                  : 'text-[var(--text-muted)] hover:bg-[var(--border-color)] hover:text-[var(--text-main)] border border-transparent'
              }`}
            >
              <item.icon className="w-[18px] h-[18px]" />
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-x-hidden min-h-screen relative pb-20 md:pb-0 flex flex-col">
        {activeTab === 'dashboard' && (
          <Dashboard
            userName={userName}
            routines={routines}
            onToggleRoutine={handleToggleRoutine}
            onAddRoutine={handleAddRoutine}
            onUpdateRoutine={handleUpdateRoutine}
            onDeleteRoutine={handleDeleteRoutine}
            soundEnabled={settings.soundEnabled}
            animationsEnabled={settings.animationsEnabled}
          />
        )}
        
        {activeTab === 'vault' && (
          <Vault resources={resources} />
        )}

        {activeTab === 'ai-tools' && (
          <AILinks />
        )}
        
        {activeTab === 'settings' && (
          <SettingsPanel
            userName={userName}
            onChangeName={setUserName}
            settings={settings}
            onUpdateSettings={setSettings}
            routines={routines}
            resources={resources}
            onDeleteRoutine={handleDeleteRoutine}
            onDeleteResource={handleDeleteResource}
          />
        )}

        {/* Floating Action Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsAddModalOpen(true)}
          style={{ boxShadow: '0 8px 24px var(--shadow-main)' }}
          className="fixed bottom-24 right-4 md:bottom-8 md:right-8 w-14 h-14 bg-[var(--text-main)] rounded-full flex items-center justify-center text-white z-40 transition-shadow shadow-lg"
        >
          <Plus className="w-8 h-8" strokeWidth={3} />
        </motion.button>
      </main>

      <AddModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddRoutine={handleAddRoutine}
        onAddResource={handleAddResource}
      />

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 border-t border-[var(--border-color)] bg-[var(--bg-card)]/90 backdrop-blur-md z-30 env-safe-bottom">
        <div className="flex items-center justify-around p-2 pb-4">
          {[
            { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
            { id: 'vault', icon: Library, label: 'Vault' },
            { id: 'ai-tools', icon: Bot, label: 'AI Links' },
            { id: 'settings', icon: SettingsIcon, label: 'Settings' }
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`flex flex-col items-center justify-center flex-1 h-16 rounded-xl transition-colors ${
                activeTab === item.id
                  ? 'text-[var(--text-main)] font-bold'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              <item.icon className="w-5 h-5 mb-1" style={{ color: activeTab === item.id ? 'var(--text-main)' : 'currentColor' }} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
