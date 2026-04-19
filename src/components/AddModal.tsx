import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { Routine, Resource } from '../types';

interface AddModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddRoutine: (routine: Omit<Routine, 'id' | 'createdAt' | 'completed'>) => void;
  onAddResource: (resource: Omit<Resource, 'id' | 'createdAt'>) => void;
}

export function AddModal({ isOpen, onClose, onAddRoutine, onAddResource }: AddModalProps) {
  const [tab, setTab] = useState<'routine'|'resource'>('routine');
  
  // Routine state
  const [routineTitle, setRoutineTitle] = useState('');
  const [isPriority, setIsPriority] = useState(false);

  // Resource state
  const [resourceTitle, setResourceTitle] = useState('');
  const [resourceUrl, setResourceUrl] = useState('');
  const [category, setCategory] = useState('Link');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (tab === 'routine') {
      if (!routineTitle.trim()) return;
      onAddRoutine({ title: routineTitle.trim(), isPriority });
      setRoutineTitle('');
      setIsPriority(false);
    } else {
      if (!resourceTitle.trim() || !resourceUrl.trim()) return;
      let safeUrl = resourceUrl.trim();
      if (!/^https?:\/\//i.test(safeUrl)) {
        safeUrl = 'https://' + safeUrl;
      }
      onAddResource({ title: resourceTitle.trim(), url: safeUrl, category });
      setResourceTitle('');
      setResourceUrl('');
      setCategory('Link');
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-[var(--bg-card)] rounded-2xl shadow-[var(--shadow-main)] w-full max-w-md relative z-10 border border-[var(--border-color)] overflow-hidden"
          >
            <div className="flex items-center justify-between p-5 border-b border-[var(--border-color)]">
              <h2 className="text-lg font-semibold font-bengali">নতুন কিছু যোগ করুন</h2>
              <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-[var(--bg-main)] text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-5">
              <div className="flex p-1 bg-[var(--bg-main)] rounded-xl mb-6 border border-[var(--border-color)]">
                <button
                  type="button"
                  onClick={() => setTab('routine')}
                  className={`flex-1 py-1.5 text-sm font-medium rounded-lg transition-all ${tab === 'routine' ? 'bg-[var(--card-1)] shadow-sm text-[var(--text-main)]' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'}`}
                >
                  Routine
                </button>
                <button
                  type="button"
                  onClick={() => setTab('resource')}
                  className={`flex-1 py-1.5 text-sm font-medium rounded-lg transition-all ${tab === 'resource' ? 'bg-[var(--card-1)] shadow-sm text-[var(--text-main)]' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'}`}
                >
                  Resource
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {tab === 'routine' ? (
                  <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-medium text-[var(--text-muted)] mb-1 uppercase tracking-wider">Title</label>
                        <input
                          type="text"
                          autoFocus
                          value={routineTitle}
                          onChange={(e) => setRoutineTitle(e.target.value)}
                          placeholder="What do you want to accomplish?"
                          className="w-full px-3 py-2.5 bg-[var(--bg-main)] border border-[var(--border-color)] rounded-lg outline-none focus:border-[var(--text-main)] text-[var(--text-main)] transition-colors text-sm"
                        />
                      </div>
                      <label className="flex items-center gap-3 p-3 bg-[var(--bg-main)] border border-[var(--border-color)] rounded-lg cursor-pointer">
                        <input
                          type="checkbox"
                          checked={isPriority}
                          onChange={(e) => setIsPriority(e.target.checked)}
                          className="custom-checkbox"
                        />
                        <span className="font-medium text-[var(--text-main)] select-none text-sm">Mark as Top Priority</span>
                      </label>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-medium text-[var(--text-muted)] mb-1 uppercase tracking-wider">Title</label>
                        <input
                          type="text"
                          autoFocus
                          value={resourceTitle}
                          onChange={(e) => setResourceTitle(e.target.value)}
                          placeholder="Resource title"
                          className="w-full px-3 py-2.5 bg-[var(--bg-main)] border border-[var(--border-color)] rounded-lg outline-none focus:border-[var(--text-main)] text-[var(--text-main)] transition-colors text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[var(--text-muted)] mb-1 uppercase tracking-wider">URL</label>
                        <input
                          type="text"
                          value={resourceUrl}
                          onChange={(e) => setResourceUrl(e.target.value)}
                          placeholder="https://..."
                          className="w-full px-3 py-2.5 bg-[var(--bg-main)] border border-[var(--border-color)] rounded-lg outline-none focus:border-[var(--text-main)] text-[var(--text-main)] transition-colors text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[var(--text-muted)] mb-1 uppercase tracking-wider">Category</label>
                        <select
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          className="w-full px-3 py-2.5 bg-[var(--bg-main)] border border-[var(--border-color)] rounded-lg outline-none focus:border-[var(--text-main)] text-[var(--text-main)] transition-colors appearance-none text-sm"
                        >
                          <option value="Link">Link</option>
                          <option value="Video">Video</option>
                          <option value="Article">Article</option>
                          <option value="Book">Book</option>
                        </select>
                      </div>
                    </div>
                  </motion.div>
                )}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={tab === 'routine' ? !routineTitle.trim() : (!resourceTitle.trim() || !resourceUrl.trim())}
                    className="w-full py-3 bg-[var(--text-main)] disabled:opacity-50 disabled:cursor-not-allowed text-[#FAFAFA] font-semibold rounded-xl hover:opacity-90 transition-all shadow-md"
                  >
                    Add {tab === 'routine' ? 'Routine' : 'Resource'}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
