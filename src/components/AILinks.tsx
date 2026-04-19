import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Search } from 'lucide-react';
import { useState } from 'react';

const aiLinksData = [
  {
    id: 'google-ai-studio',
    name: 'Google AI Studio (গুগল এআই স্টুডিও)',
    type: 'উন্নত এআই অ্যাক্সেস',
    description: 'এটি ডেভেলপারদের জন্য তৈরি। এখানে গুগলের সবচেয়ে শক্তিশালী Gemini 1.5 Pro মডেলটি বিনামূল্যে ব্যবহার করে বড় ফাইল বা কোড অ্যানালাইজ করা যায়।',
    url: 'https://aistudio.google.com/',
    logo: '/logos/Google AI Studio (গুগল এআই স্টুডিও).png',
    color: 'from-blue-500 to-[var(--accent-1)]'
  },
  {
    id: 'notebooklm',
    name: 'NotebookLM (নোটবুক এলএম)',
    type: 'গবেষণা ও পড়াশোনা',
    description: 'আপনার দেওয়া পিডিএফ (PDF) বা নোটস থেকে এটি তথ্য খুঁজে দেয়। এটি তথ্যের উৎস বা রেফারেন্স দিতে পারে এবং অডিও পডকাস্ট তৈরি করতে পারে।',
    url: 'https://notebooklm.google.com/',
    logo: '/logos/NotebookLM (নোটবুক এলএম).png',
    color: 'from-[var(--accent-1)] to-[var(--accent-2)]'
  },
  {
    id: 'claude',
    name: 'Claude.ai (ক্লড)',
    type: 'লেখালেখি ও লজিক',
    description: 'ক্লড (Claude 3.5 Sonnet) মানুষের মতো গুছিয়ে লিখতে এবং জটিল কোডিং সমস্যার সমাধানে বর্তমানে অন্যতম সেরা ও শক্তিশালী এআই।',
    url: 'https://claude.ai/',
    logo: '/logos/Claude.ai (ক্লড).png',
    color: 'from-orange-400 to-[var(--accent-2)]'
  },
  {
    id: 'copilot',
    name: 'Microsoft Copilot (মাইক্রোসফট কোপাইলট)',
    type: 'অল-রাউন্ডার',
    description: 'এখানে আপনি চ্যাটজিপিটি-৪ (GPT-4) এর সুবিধা বিনামূল্যে পাবেন। এটি দিয়ে ছবি তৈরি এবং ইন্টারনেটে তথ্য খোঁজার কাজ খুব সহজে করা যায়।',
    url: 'https://copilot.microsoft.com/',
    logo: '/logos/Microsoft Copilot (মাইক্রোসফট কোপাইলট).png',
    color: 'from-teal-400 to-blue-500'
  },
  {
    id: 'perplexity',
    name: 'Perplexity AI (পারপ্লেক্সিটি এআই)',
    type: 'তথ্য অনুসন্ধান',
    description: 'এটি গুগল সার্চের চেয়েও উন্নত। যেকোনো প্রশ্নের উত্তর এটি ইন্টারনেটের বিভিন্ন সোর্স থেকে খুঁজে রেফারেন্সসহ সুন্দর করে বুঝিয়ে দেয়।',
    url: 'https://www.perplexity.ai/',
    logo: '/logos/Perplexity AI (পারপ্লেক্সিটি এআই).png',
    color: 'from-cyan-500 to-indigo-500'
  },
  {
    id: 'leonardo',
    name: 'Leonardo.ai (লিওনার্দো এআই)',
    type: 'ছবি তৈরি',
    description: 'প্রফেশনাল মানের ছবি বা ডিজিটাল আর্ট তৈরির জন্য এটি সেরা ফ্রি টুল। প্রতিদিন এখানে নির্দিষ্ট পরিমাণ ফ্রি টোকেন দেওয়া হয়।',
    url: 'https://leonardo.ai/',
    logo: '/logos/Leonardo.ai (লিওনার্দো এআই).png',
    color: 'from-[var(--accent-2)] to-purple-500'
  },
  {
    id: 'gamma',
    name: 'Gamma App (গামা অ্যাপ)',
    type: 'প্রেজেন্টেশন ও স্লাইড',
    description: 'মাত্র কয়েক সেকেন্ডে যেকোনো বিষয়ের ওপর সুন্দর পাওয়ার পয়েন্ট প্রেজেন্টেশন বা ওয়েবসাইট তৈরি করে দিতে পারে এই এআই।',
    url: 'https://gamma.app/',
    logo: '/logos/Gamma App (গামা অ্যাপ).png',
    color: 'from-pink-500 to-rose-400'
  },
  {
    id: 'groq',
    name: 'Groq (গ্রক)',
    type: 'দ্রুতগতির চ্যাটবট',
    description: 'আপনি যদি খুব দ্রুত উত্তর পেতে চান তবে এটি সেরা। এর কাজ করার গতি অবিশ্বাস্য রকমের বেশি।',
    url: 'https://groq.com/',
    logo: '/logos/Groq (গ্রক).png',
    color: 'from-amber-400 to-orange-500'
  },
  {
    id: 'capcut',
    name: 'CapCut AI (ক্যাপকাট এআই)',
    type: 'ভিডিও এডিটিং',
    description: 'ভিডিও থেকে অটোমেটিক ব্যাকগ্রাউন্ড সরানো, ভয়েসকে লেখায় রূপান্তর বা স্ক্রিপ্ট থেকে ভিডিও তৈরির জন্য এর এআই ফিচারগুলো চমৎকার।',
    url: 'https://www.capcut.com/',
    logo: '/logos/CapCut AI (ক্যাপকাট এআই).png',
    color: 'from-neutral-800 to-[var(--text-main)]'
  },
  {
    id: 'huggingchat',
    name: 'Hugging Chat (হাগিং চ্যাট)',
    type: 'ওপেন সোর্স এআই',
    description: 'এখানে অনেকগুলো শক্তিশালী এআই মডেল (যেমন: Llama 3) একসাথে পাওয়া যায়, যা ব্যক্তিগত ডেটা সুরক্ষার জন্য খুব ভালো।',
    url: 'https://huggingface.co/chat/',
    logo: '/logos/Hugging Chat (হাগিং চ্যাট).png',
    color: 'from-yellow-400 to-yellow-600'
  }
];

export function AILinks() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredLinks = aiLinksData.filter((ai) => {
    const q = searchQuery.toLowerCase();
    return ai.name.toLowerCase().includes(q) || ai.description.toLowerCase().includes(q) || ai.type.toLowerCase().includes(q);
  });

  return (
    <div className="w-full flex-1 p-8 flex flex-col gap-6 max-w-6xl mx-auto pb-24 md:pb-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-[28px] font-bold mb-1 text-[var(--text-main)] font-bengali">এআই টুলস</h1>
          <p className="text-base text-[var(--text-muted)] font-kalpurush tracking-wide">সেরা এবং প্রয়োজনীয় এআই সমূহের তালিকা <span className="uppercase text-[10px] tracking-wider text-[var(--text-main)] ml-2 opacity-80 font-sans font-medium">AI Section</span></p>
        </div>
        
        <div className="relative w-full md:w-72">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-[var(--text-muted)]" />
          </div>
          <input
            type="text"
            className="w-full pl-10 pr-4 py-2 border border-[var(--border-color)] rounded-xl bg-white focus:outline-none focus:border-[var(--text-main)] focus:ring-1 focus:ring-[var(--text-main)] transition-colors text-sm font-bengali placeholder-[var(--text-muted)]"
            placeholder="এআই টুল খুঁজুন..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {filteredLinks.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-[var(--text-muted)] font-kalpurush text-lg">কোনো টুল পাওয়া যায়নি।</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence>
            {filteredLinks.map((ai, index) => (
              <motion.a
                href={ai.url}
                target="_blank"
                rel="noopener noreferrer"
                key={ai.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                whileHover={{ y: -5, scale: 1.01 }}
                className={`rounded-2xl p-5 shadow-[var(--shadow-main)] flex flex-col gap-3 group transition-all border border-[var(--border-color)] ${['bg-[var(--card-1)]', 'bg-[var(--card-2)]', 'bg-[var(--card-3)]'][index % 3]}`}
              >
                <div className="flex justify-between items-start mb-1">
                  <div className={`w-10 h-10 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-sm p-1 border border-black/5`}>
                    <img 
                      src={ai.logo}
                      alt={`${ai.name} logo`}
                      className="w-full h-full object-contain rounded-lg"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(ai.name.split(' (')[0])}&background=ffffff&color=000&size=128&bold=true`;
                      }}
                    />
                  </div>
                  <div className="bg-[#FFFFFF] p-1.5 rounded-full text-[var(--text-muted)] group-hover:text-[var(--text-main)] transition-colors shadow-sm">
                    <ExternalLink className="w-4 h-4" />
                  </div>
                </div>

                <div className="flex-1">
                  <h3 className="font-bold text-lg text-[var(--text-main)] mb-1 leading-tight group-hover:underline transition-colors font-bengali">{ai.name}</h3>
                  <div className="inline-block px-2.5 py-0.5 rounded-md bg-[#FFFFFF]/60 text-[var(--text-main)] border border-black/5 text-xs font-semibold mb-3 font-bengali">
                    {ai.type}
                  </div>
                  <p className="text-base text-[var(--text-muted)] leading-relaxed font-kalpurush tracking-wide">{ai.description}</p>
                </div>
              </motion.a>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
