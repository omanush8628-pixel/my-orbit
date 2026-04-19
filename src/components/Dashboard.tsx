import { Routine, Reminder } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { playZenDing } from '../lib/audio';
import { Pencil, Trash2, Check, X, Plus, Bell } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

interface DashboardProps {
  userName: string;
  routines: Routine[];
  onToggleRoutine: (id: string, checked: boolean) => void;
  onAddRoutine: (r: Omit<Routine, 'id' | 'createdAt' | 'completed'>) => void;
  onUpdateRoutine: (id: string, updates: Partial<Routine>) => void;
  onDeleteRoutine: (id: string) => void;
  soundEnabled: boolean;
  animationsEnabled: boolean;
}

export function Dashboard({ 
  userName, 
  routines, 
  onToggleRoutine, 
  onAddRoutine,
  onUpdateRoutine,
  onDeleteRoutine,
  soundEnabled, 
  animationsEnabled 
}: DashboardProps) {
  const priorities = routines.filter(r => r.isPriority);
  const others = routines.filter(r => !r.isPriority);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editReminderTime, setEditReminderTime] = useState('');
  const [editReminderFreq, setEditReminderFreq] = useState<'once' | 'daily' | 'weekly'>('daily');
  
  const [addingType, setAddingType] = useState<'priority' | 'routine' | null>(null);
  const [newRoutineTitle, setNewRoutineTitle] = useState('');
  const [newReminderTime, setNewReminderTime] = useState('');
  const [newReminderFreq, setNewReminderFreq] = useState<'once' | 'daily' | 'weekly'>('daily');
  
  const editInputRef = useRef<HTMLInputElement>(null);
  const addInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editingId && editInputRef.current) {
      editInputRef.current.focus();
    }
  }, [editingId]);

  useEffect(() => {
    if (addingType && addInputRef.current) {
      addInputRef.current.focus();
    }
  }, [addingType]);

  const handleToggle = (r: Routine, checked: boolean) => {
    onToggleRoutine(r.id, checked);
    if (checked) {
      if (soundEnabled) playZenDing();
      if (animationsEnabled) {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#666666', '#333333', '#A0A0A0']
        });
      }
    }
  };

  const handleSaveEdit = (id: string) => {
    if (editTitle.trim()) {
      onUpdateRoutine(id, {
        title: editTitle.trim(),
        reminder: editReminderTime ? {
          time: editReminderTime,
          frequency: editReminderFreq
        } : undefined
      });
    }
    setEditingId(null);
  };

  const handleSaveAdd = () => {
    if (newRoutineTitle.trim() && addingType) {
      onAddRoutine({
        title: newRoutineTitle.trim(),
        isPriority: addingType === 'priority',
        reminder: newReminderTime ? {
          time: newReminderTime,
          frequency: newReminderFreq
        } : undefined
      });
      setNewRoutineTitle('');
      setNewReminderTime('');
      setNewReminderFreq('daily');
      setAddingType(null);
    }
  };

  const renderRoutineCard = (r: Routine) => (
    <motion.div
      key={r.id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="flex items-center gap-3 py-3 border-b border-[var(--border-color)] last:border-b-0 group"
    >
      <div 
        className="flex items-center justify-center flex-shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        <input
          type="checkbox"
          checked={r.completed}
          onChange={(e) => handleToggle(r, e.target.checked)}
          className="custom-checkbox"
        />
      </div>
      
      {editingId === r.id ? (
        <div className="flex-1 flex flex-col gap-2">
          <div className="flex gap-2 items-center">
            <input
              ref={editInputRef}
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSaveEdit(r.id);
                if (e.key === 'Escape') setEditingId(null);
              }}
              className="flex-1 px-3 py-1.5 text-sm bg-[var(--bg-main)] border border-[var(--border-color)] rounded-md outline-none focus:border-[var(--text-main)] text-[var(--text-main)] font-kalpurush"
              placeholder="Routine Title"
            />
            <button onClick={() => handleSaveEdit(r.id)} className="p-1.5 text-green-600 hover:bg-green-50 rounded-md transition-colors">
              <Check className="w-4 h-4" />
            </button>
            <button onClick={() => setEditingId(null)} className="p-1.5 text-red-600 hover:bg-red-50 rounded-md transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="flex gap-2 items-center pl-1">
            <Bell className="w-3.5 h-3.5 text-[var(--text-muted)]" />
            <input
              type="time"
              value={editReminderTime}
              onChange={(e) => setEditReminderTime(e.target.value)}
              className="text-xs px-2 py-1 bg-transparent border border-[var(--border-color)] rounded outline-none"
            />
            {editReminderTime && (
              <select
                value={editReminderFreq}
                onChange={(e) => setEditReminderFreq(e.target.value as any)}
                className="text-xs px-2 py-1 bg-transparent border border-[var(--border-color)] rounded outline-none"
              >
                <option value="once">Once</option>
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
              </select>
            )}
          </div>
        </div>
      ) : (
        <>
          <div className="flex flex-col flex-1 leading-tight">
            <span className={`text-base transition-all font-kalpurush ${r.completed ? 'text-[var(--text-muted)] line-through' : 'text-[var(--text-main)]'} select-none`}>
              {r.title}
            </span>
            {r.reminder && (
              <div className="flex items-center gap-1 mt-0.5 text-[10px] text-[var(--text-muted)] font-sans">
                <Bell className="w-3 h-3" />
                <span>{r.reminder.time} ({r.reminder.frequency})</span>
              </div>
            )}
          </div>
          <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity gap-1">
            <button 
              onClick={() => { 
                setEditingId(r.id); 
                setEditTitle(r.title); 
                setEditReminderTime(r.reminder?.time || '');
                setEditReminderFreq(r.reminder?.frequency || 'daily');
              }}
              className="p-1.5 text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--border-color)] rounded-md transition-colors"
              title="Edit"
            >
              <Pencil className="w-3.5 h-3.5" />
            </button>
            <button 
              onClick={() => onDeleteRoutine(r.id)}
              className="p-1.5 text-[var(--text-muted)] hover:text-red-500 hover:bg-red-50 rounded-md transition-colors"
              title="Delete"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
          {r.isPriority && (
            <div className="text-[10px] px-2 py-0.5 rounded-md bg-[var(--text-main)] text-white shadow-sm ml-2">
              High
            </div>
          )}
        </>
      )}
    </motion.div>
  );

  return (
    <div className="w-full flex-1 p-8 flex flex-col gap-6 max-w-5xl mx-auto pb-24 md:pb-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-[28px] font-bold mb-1 text-[var(--text-main)] font-bengali">আসসালামু আলাইকুম, {userName}!</h1>
          <p className="text-base text-[var(--text-muted)] font-kalpurush tracking-wide">কীভাবে আপনার দিনটি সাজাতে চান?</p>
        </div>
      </div>

      <div className="grid md:grid-cols-[350px_1fr] gap-6 items-start">
        <div className="flex flex-col gap-6">
          <div className="bg-[var(--card-1)] rounded-2xl p-5 border border-[var(--border-color)] shadow-[var(--shadow-main)]">
            <h2 className="text-base font-semibold mb-4 flex items-center justify-between font-bengali">
              <span className="text-[var(--text-main)]">শীর্ষ ৩ অগ্রাধিকার</span>
              <span className="text-[11px] text-[var(--text-muted)] uppercase tracking-wider font-sans opacity-80">Top Priorities</span>
            </h2>
            {priorities.length === 0 && !addingType ? (
              <div className="text-[var(--text-muted)] italic text-sm mb-2 font-kalpurush">
                কোনো অগ্রাধিকার নেই।
              </div>
            ) : (
              <div className="mb-2">
                <AnimatePresence>
                  {priorities.map(renderRoutineCard)}
                </AnimatePresence>
              </div>
            )}
            
            {addingType === 'priority' ? (
              <div className="flex flex-col gap-2 mt-3 bg-white p-2 border border-[var(--border-color)] rounded-xl shadow-sm">
                <div className="flex gap-2 items-center">
                  <input
                    ref={addInputRef}
                    type="text"
                    placeholder="নতুন অগ্রাধিকার যোগ করুন..."
                    value={newRoutineTitle}
                    onChange={(e) => setNewRoutineTitle(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleSaveAdd();
                      if (e.key === 'Escape') setAddingType(null);
                    }}
                    className="flex-1 px-2 py-1 text-sm bg-transparent outline-none text-[var(--text-main)] font-kalpurush"
                  />
                  <button onClick={handleSaveAdd} className="p-1.5 bg-[var(--text-main)] text-white rounded-md hover:opacity-90">
                    <Check className="w-4 h-4" />
                  </button>
                  <button onClick={() => setAddingType(null)} className="p-1.5 text-red-600 hover:bg-red-50 rounded-md">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex gap-2 items-center px-2 pb-1 text-[var(--text-muted)]">
                  <Bell className="w-3.5 h-3.5" />
                  <input
                    type="time"
                    value={newReminderTime}
                    onChange={(e) => setNewReminderTime(e.target.value)}
                    className="text-xs px-2 py-0.5 bg-transparent border border-[var(--border-color)] rounded outline-none"
                  />
                  {newReminderTime && (
                    <select
                      value={newReminderFreq}
                      onChange={(e) => setNewReminderFreq(e.target.value as any)}
                      className="text-xs px-2 py-0.5 bg-transparent border border-[var(--border-color)] rounded outline-none"
                    >
                      <option value="once">Once</option>
                      <option value="daily">Daily</option>
                      <option value="weekly">Weekly</option>
                    </select>
                  )}
                </div>
              </div>
            ) : (
              priorities.length < 3 && (
                <button 
                  onClick={() => setAddingType('priority')}
                  className="flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-[var(--text-main)] font-bengali transition-colors mt-2"
                >
                  <Plus className="w-4 h-4" /> নতুন যোগ করুন
                </button>
              )
            )}
          </div>

          <div className="bg-[var(--card-2)] rounded-2xl p-5 border border-[var(--border-color)] shadow-[var(--shadow-main)]">
            <h2 className="text-base font-semibold mb-4 flex items-center justify-between font-bengali">
              <span className="text-[var(--text-main)]">আজকের রুটিন</span>
              <span className="text-[11px] text-[var(--text-muted)] uppercase tracking-wider font-sans opacity-80">Daily Routine</span>
            </h2>
            {others.length === 0 && addingType !== 'routine' ? (
              <div className="text-[var(--text-muted)] italic text-sm mb-2 font-kalpurush">
                রুটিন সেট করা নেই। নতুন কিছু যোগ করুন!
              </div>
            ) : (
              <div className="mb-2">
                <AnimatePresence>
                  {others.map(renderRoutineCard)}
                </AnimatePresence>
              </div>
            )}

            {addingType === 'routine' ? (
              <div className="flex flex-col gap-2 mt-3 bg-white p-2 border border-[var(--border-color)] rounded-xl shadow-sm">
                <div className="flex gap-2 items-center">
                  <input
                    ref={addInputRef}
                    type="text"
                    placeholder="নতুন কাজ যোগ করুন..."
                    value={newRoutineTitle}
                    onChange={(e) => setNewRoutineTitle(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleSaveAdd();
                      if (e.key === 'Escape') setAddingType(null);
                    }}
                    className="flex-1 px-2 py-1 text-sm bg-transparent outline-none text-[var(--text-main)] font-kalpurush"
                  />
                  <button onClick={handleSaveAdd} className="p-1.5 bg-[var(--text-main)] text-white rounded-md hover:opacity-90">
                    <Check className="w-4 h-4" />
                  </button>
                  <button onClick={() => setAddingType(null)} className="p-1.5 text-red-600 hover:bg-red-50 rounded-md">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex gap-2 items-center px-2 pb-1 text-[var(--text-muted)]">
                  <Bell className="w-3.5 h-3.5" />
                  <input
                    type="time"
                    value={newReminderTime}
                    onChange={(e) => setNewReminderTime(e.target.value)}
                    className="text-xs px-2 py-0.5 bg-transparent border border-[var(--border-color)] rounded outline-none"
                  />
                  {newReminderTime && (
                    <select
                      value={newReminderFreq}
                      onChange={(e) => setNewReminderFreq(e.target.value as any)}
                      className="text-xs px-2 py-0.5 bg-transparent border border-[var(--border-color)] rounded outline-none"
                    >
                      <option value="once">Once</option>
                      <option value="daily">Daily</option>
                      <option value="weekly">Weekly</option>
                    </select>
                  )}
                </div>
              </div>
            ) : (
              <button 
                onClick={() => setAddingType('routine')}
                className="flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-[var(--text-main)] font-bengali transition-colors mt-2"
              >
                <Plus className="w-4 h-4" /> নতুন যোগ করুন
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
