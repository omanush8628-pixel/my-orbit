import { Settings, Routine, Resource } from '../types';
import { Trash2, User, Moon, Sun, Volume2, VolumeX, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

interface SettingsPanelProps {
  userName: string;
  onChangeName: (name: string) => void;
  settings: Settings;
  onUpdateSettings: (s: Settings) => void;
  routines: Routine[];
  resources: Resource[];
  onDeleteRoutine: (id: string) => void;
  onDeleteResource: (id: string) => void;
}

export function SettingsPanel({
  userName, onChangeName, settings, onUpdateSettings,
  routines, resources, onDeleteRoutine, onDeleteResource
}: SettingsPanelProps) {
  const [editingName, setEditingName] = useState(false);
  const [tempName, setTempName] = useState(userName);

  const handleSaveName = () => {
    if (tempName.trim()) {
      onChangeName(tempName.trim());
      setEditingName(false);
    }
  };

  return (
    <div className="w-full flex-1 p-8 flex flex-col gap-6 max-w-5xl mx-auto pb-24 md:pb-8">
      <div className="flex justify-between items-center mb-2">
        <div>
          <h1 className="text-[28px] font-bold mb-1 text-[var(--text-main)] font-bengali">সিস্টেম কন্ট্রোল</h1>
          <p className="text-sm text-[var(--text-muted)] font-kalpurush tracking-wide">Settings Overview</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 items-start">
        <section className="bg-[var(--card-1)] rounded-2xl border border-[var(--border-color)] p-5 shadow-[var(--shadow-main)]">
          <h2 className="text-base font-semibold mb-4 flex items-center justify-between">
            <span>Profile</span>
            <span className="text-[11px] text-[var(--text-main)] uppercase tracking-wider font-sans"><User className="w-4 h-4 inline-block mb-0.5" /></span>
          </h2>
          {editingName ? (
            <div className="flex gap-2">
              <input
                type="text"
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                className="px-3 py-2 bg-[#FFFFFF] border border-[var(--border-color)] rounded-lg flex-1 outline-none focus:border-[var(--text-main)] text-[var(--text-main)]"
              />
              <button onClick={handleSaveName} className="px-4 py-2 bg-[var(--text-main)] text-[#FFFFFF] rounded-lg font-medium hover:opacity-90 transition-opacity">
                Save
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between bg-[#FFFFFF] p-3 border border-[var(--border-color)] rounded-xl">
              <span className="text-[var(--text-main)] font-medium text-base">{userName}</span>
              <button onClick={() => setEditingName(true)} className="text-[var(--text-muted)] text-sm font-bold hover:underline">
                Edit
              </button>
            </div>
          )}
        </section>

        <section className="bg-[var(--card-2)] rounded-2xl border border-[var(--border-color)] p-5 shadow-[var(--shadow-main)] space-y-6">
          <h2 className="text-base font-semibold mb-4 flex items-center justify-between">
            <span>Preferences</span>
            <span className="text-[11px] text-[var(--text-main)] uppercase tracking-wider font-sans"><Sparkles className="w-4 h-4 inline-block mb-0.5" /></span>
          </h2>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {settings.theme === 'dark' ? <Moon className="w-5 h-5 text-[var(--text-main)]" /> : <Sun className="w-5 h-5 text-[var(--text-main)]" />}
              <span className="text-sm">Theme ({settings.theme === 'dark' ? 'Night' : 'Day'})</span>
            </div>
            <button 
              onClick={() => onUpdateSettings({ ...settings, theme: settings.theme === 'dark' ? 'light' : 'dark' })}
              className={`w-12 h-6 rounded-full transition-all relative shadow-inner ${settings.theme === 'dark' ? 'bg-[var(--text-main)]' : 'bg-[var(--border-color)]'}`}
            >
              <motion.div 
                className="w-4 h-4 bg-white rounded-full absolute top-1 shadow-sm"
                animate={{ left: settings.theme === 'dark' ? '26px' : '4px' }}
              />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {settings.soundEnabled ? <Volume2 className="w-5 h-5 text-[var(--text-main)]" /> : <VolumeX className="w-5 h-5 text-[var(--text-muted)]" />}
              <span className="text-sm">Sound Effects</span>
            </div>
            <button 
              onClick={() => onUpdateSettings({ ...settings, soundEnabled: !settings.soundEnabled })}
              className={`w-12 h-6 rounded-full transition-all relative shadow-inner ${settings.soundEnabled ? 'bg-[var(--text-main)]' : 'bg-[var(--border-color)]'}`}
            >
              <motion.div 
                className="w-4 h-4 bg-white rounded-full absolute top-1 shadow-sm"
                animate={{ left: settings.soundEnabled ? '26px' : '4px' }}
              />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-[var(--accent-1)]" />
              <span className="text-sm">Animations</span>
            </div>
            <button 
              onClick={() => onUpdateSettings({ ...settings, animationsEnabled: !settings.animationsEnabled })}
              className={`w-12 h-6 rounded-full transition-all relative shadow-inner ${settings.animationsEnabled ? 'bg-gradient-to-r from-[var(--accent-1)] via-[var(--accent-2)] to-[var(--accent-3)]' : 'bg-[var(--border-color)]'}`}
            >
              <motion.div 
                className="w-4 h-4 bg-white rounded-full absolute top-1 shadow-sm"
                animate={{ left: settings.animationsEnabled ? '26px' : '4px' }}
              />
            </button>
          </div>
        </section>
      </div>

      <section className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] p-5 shadow-[var(--shadow-main)] max-w-[100%] overflow-hidden mt-6">
        <h2 className="text-base font-semibold mb-6 flex items-center justify-between">
          <span>Manage Content</span>
          <span className="text-[11px] text-[var(--accent-3)] uppercase tracking-wider font-sans">Database</span>
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xs font-medium text-[var(--text-muted)] mb-3 flex items-center gap-2 uppercase tracking-wider">Routines</h3>
            {routines.length === 0 && <p className="text-sm text-[var(--text-muted)] italic">No routines to manage.</p>}
            <div className="space-y-2">
              {routines.map(r => (
                <div key={r.id} className="flex items-center justify-between gap-2 p-3 bg-[var(--bg-main)] rounded-xl border border-[var(--border-color)]">
                  <span className="truncate flex-1 font-medium text-sm">{r.title} {r.isPriority && <span className="text-[10px] ml-2 px-2 py-0.5 bg-amber-500/10 text-amber-500 rounded-full">Priority</span>}</span>
                  <button 
                    onClick={() => onDeleteRoutine(r.id)}
                    className="text-red-500 hover:bg-red-500/10 p-2 rounded-md transition-colors shrink-0"
                    aria-label="Delete routine"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-medium text-[var(--text-muted)] mb-3 flex items-center gap-2 uppercase tracking-wider">Resources</h3>
            {resources.length === 0 && <p className="text-sm text-[var(--text-muted)] italic">No resources to manage.</p>}
            <div className="space-y-2">
              {resources.map(r => (
                <div key={r.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 bg-[var(--bg-main)] rounded-xl border border-[var(--border-color)]">
                  <div className="truncate flex-1">
                    <div className="font-medium truncate text-sm">{r.title}</div>
                    <div className="text-[11px] text-[var(--text-muted)] truncate">{r.url}</div>
                  </div>
                  <button 
                    onClick={() => onDeleteResource(r.id)}
                    className="text-red-500 hover:bg-red-500/10 p-2 rounded-md transition-colors self-end sm:self-center shrink-0"
                    aria-label="Delete resource"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
