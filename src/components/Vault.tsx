import { Resource } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Video, FileText, Link as LinkIcon, Book } from 'lucide-react';

interface VaultProps {
  resources: Resource[];
}

export function Vault({ resources }: VaultProps) {
  const getCategoryIcon = (cat: string) => {
    switch (cat.toLowerCase()) {
      case 'video': return <Video className="w-5 h-5" />;
      case 'article': return <FileText className="w-5 h-5" />;
      case 'book': return <Book className="w-5 h-5" />;
      default: return <LinkIcon className="w-5 h-5" />;
    }
  };

  const getColorForCategory = (cat: string) => {
    switch (cat.toLowerCase()) {
      case 'video': return 'bg-[#FFF3E0] text-[#E65100]';
      case 'article': return 'bg-[#E3F2FD] text-[#0D47A1]';
      case 'book': return 'bg-[#F3E5F5] text-[#4A148C]';
      default: return 'bg-[#E8F5E9] text-[#1B5E20]';
    }
  };

  const categories = Array.from(new Set(resources.map(r => r.category)));

  return (
    <div className="w-full flex-1 p-8 flex flex-col gap-6 max-w-5xl mx-auto pb-24 md:pb-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-[28px] font-bold mb-1 text-[var(--text-main)] font-bengali">রিসোর্স ভল্ট</h1>
          <p className="text-base text-[var(--text-muted)] font-kalpurush tracking-wide">আপনার সংরক্ষিত গুরুত্বপূর্ণ লিংকসমূহ <span className="uppercase text-[10px] tracking-wider text-[var(--text-main)] ml-2 opacity-80 font-sans font-medium">Resource Vault</span></p>
        </div>
      </div>

      {categories.length === 0 ? (
        <div className="text-[var(--text-muted)] italic text-sm p-4">
          No resources saved yet. Click + to add one.
        </div>
      ) : (
        categories.map((cat, index) => (
          <div key={cat} className={`rounded-2xl p-5 border border-[var(--border-color)] shadow-[var(--shadow-main)] ${['bg-[var(--card-1)]', 'bg-[var(--card-2)]', 'bg-[var(--card-3)]'][index % 3]}`}>
            <h2 className="text-base font-semibold mb-4 flex items-center justify-between">
              <span className="capitalize">{cat}</span>
              <span className="text-[11px] text-[var(--text-muted)] uppercase tracking-wider font-sans">Category</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <AnimatePresence>
                {resources.filter(r => r.category === cat).map(r => (
                  <motion.a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    key={r.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.02 }}
                    className="bg-[#FFFFFF] border border-[var(--border-color)] hover:shadow-md p-4 rounded-xl flex flex-col gap-3 transition-all group relative overflow-hidden"
                  >
                    <div className="flex items-center justify-between relative z-10">
                      <div className={`w-8 h-8 rounded-lg ${getColorForCategory(cat)} flex items-center justify-center shrink-0 shadow-sm`}>
                        {getCategoryIcon(cat)}
                      </div>
                      <ExternalLink className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--text-main)] transition-colors" />
                    </div>
                    <div className="relative z-10">
                      <h3 className="font-medium text-sm text-[var(--text-main)] line-clamp-1 mb-1">{r.title}</h3>
                      <p className="text-[11px] text-[var(--text-muted)] truncate max-w-full">{r.url}</p>
                    </div>
                  </motion.a>
                ))}
              </AnimatePresence>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
