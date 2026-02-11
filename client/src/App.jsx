import { useRef, useState, useCallback } from 'react';
import { motion } from 'motion/react';
import useGenerateScripts from './hooks/useGenerateScripts.js';
import Header from './components/Header.jsx';
import ParameterPanel from './components/ParameterPanel.jsx';
import GenerateButton from './components/GenerateButton.jsx';
import ScriptOutput from './components/ScriptOutput.jsx';
import LoadingSpinner from './components/LoadingSpinner.jsx';
import ErrorBanner from './components/ErrorBanner.jsx';
import CTLogo from './components/CTLogo.jsx';
import SettingsPage from './components/SettingsPage.jsx';
import UserPage from './components/UserPage.jsx';
import { TextGenerateEffect } from './components/ui/text-generate-effect.jsx';
import { PlaceholdersAndVanishInput } from './components/ui/placeholders-and-vanish-input.jsx';
import { ThreeDMarquee } from './components/ui/3d-marquee.jsx';
import { Sidebar, SidebarBody, SidebarLink, useSidebar } from './components/ui/sidebar.jsx';

const TOPIC_PLACEHOLDERS = [
  "How to buy a business with seller financing...",
  "The boring business that makes $500K/year...",
  "Why your 401k is keeping you poor...",
  "I bought a laundromat for $50K. Here's what happened...",
  "3 businesses you can buy for under $100K...",
];

const MARQUEE_IMAGES = [
  "https://cdn.prod.website-files.com/68e58a28408607926e68e524/6985768b0641984a166f495e_The%20ULTIMATE%20Guide%20to%20Building%20a%20Sellable%20Business.png",
  "https://cdn.prod.website-files.com/68e58a28408607926e68e524/697c9e9b1c9af8d6b0a09201_CT%20NL%2012926%20Thumbnail%20(2).png",
  "https://cdn.prod.website-files.com/68e58a28408607926e68e524/69731dc700ed134ad30f273c_CT%20NL%2012226%20Thumbnail%20(1).png",
  "https://cdn.prod.website-files.com/68e58a28408607926e68e524/698314dcd68928c0033033e2_How%20This%20Marine%20Veteran%20Bought%20an%20HVAC%20Business%20and%20Nearly%20Doubled%20Her%20Revenue%20in%20Two%20Years.png",
  "https://cdn.prod.website-files.com/68e58a28408607926e68e524/6979b6cb1aab60b012da19fd_How%20She%20Bought%206%20Main%20Street%20Businesses%20Without%20Leaving%20Her%20Career%20in%20Big%20Tech.png",
  "https://cdn.prod.website-files.com/68e58a28408607926e68e524/6970c954cbf480ee0cf48ffe_MSM%20NL%20Thumbnail%2012026%20(1).png",
  "https://cdn.prod.website-files.com/68e58a28408607926e68e524/690113fc25a3fc9db67a349c_bookfinal.avif",
  "https://cdn.prod.website-files.com/68e58a28408607926e68e524/6900f2cb0135820a95fe2f6e_podcast%20recs.avif",
  "https://cdn.prod.website-files.com/68e58a28408607926e68e524/6901062fc48c78ba3cc56333_DEAL%20CALC.avif",
  "https://cdn.prod.website-files.com/68e115fc831e570c03211e76/690a8a2ad6987686d5ce7e92_desktop-hero-4.webp",
  "https://cdn.prod.website-files.com/68e115fc831e570c03211e76/690a89a857770de1136b3a25_desktop-hero-2.webp",
  "https://cdn.prod.website-files.com/68e115fc831e570c03211e76/690a89a83d1c2be6839a674c_desktop-hero-3.webp",
  "https://cdn.prod.website-files.com/68e115fc831e570c03211e76/69012f6958dadabfd930380b__DSC8315%209.webp",
  "https://cdn.prod.website-files.com/68e115fc831e570c03211e76/68fd0edbc4e08159023ceaf5__DSC9538.avif",
  "https://cdn.prod.website-files.com/68e115fc831e570c03211e76/68fbe920bf3c35d15180eecd__DSC9474.avif",
  "https://cdn.prod.website-files.com/68e115fc831e570c03211e76/68fd353d7cceddc211966ba4_codieflag2.avif",
];

function HistoryItem({ entry, isActive, onClick, isExpanded }) {
  const timeStr = new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  return (
    <button
      onClick={onClick}
      className={`w-full text-left py-2 px-2 transition-colors group/history ${
        isActive ? 'bg-ct-maroon/10' : 'hover:bg-ct-gray-100'
      }`}
    >
      <div className="flex items-center gap-2">
        <svg className={`h-4 w-4 shrink-0 ${isActive ? 'text-ct-maroon' : 'text-ct-gray-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
        </svg>
        {isExpanded && (
          <div className="min-w-0 flex-1">
            <p className={`text-xs truncate ${isActive ? 'text-ct-maroon font-medium' : 'text-ct-gray-600'}`}>
              {entry.topic}
            </p>
            <p className="text-[10px] text-ct-gray-400 truncate">
              {entry.category} &middot; {timeStr}
            </p>
          </div>
        )}
      </div>
    </button>
  );
}

export default function App() {
  const { params, setParams, scripts, loading, error, isMockMode, generate } =
    useGenerateScripts();
  const outputRef = useRef(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [page, setPage] = useState('home');
  const [history, setHistory] = useState([]);
  const [activeHistoryId, setActiveHistoryId] = useState(null);
  const [viewingScripts, setViewingScripts] = useState(null);

  const handleGenerate = useCallback(async () => {
    const result = await generate();
    if (result) {
      const entry = {
        id: Date.now(),
        topic: params.topic,
        category: params.category,
        params: { ...params },
        scripts: result,
        timestamp: Date.now(),
      };
      setHistory(prev => [entry, ...prev]);
      setActiveHistoryId(entry.id);
      setViewingScripts(null);
    }
    setTimeout(() => {
      outputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 200);
  }, [generate, params]);

  const handleHistoryClick = useCallback((entry) => {
    setActiveHistoryId(entry.id);
    setViewingScripts(entry.scripts);
    setParams(entry.params);
    setPage('home');
  }, [setParams]);

  const handleQuickTopic = (e) => {
    e.preventDefault();
    const input = e.target.querySelector('input');
    if (input?.value) {
      setParams({ ...params, topic: input.value });
    }
  };

  const handleNewScript = useCallback(() => {
    setActiveHistoryId(null);
    setViewingScripts(null);
    setParams(prev => ({ ...prev, topic: '' }));
  }, [setParams]);

  const displayScripts = viewingScripts || scripts;
  const showEmptyState = !displayScripts && !loading && !error;

  return (
    <div className="min-h-screen bg-white relative">
      {/* 3D Marquee Background */}
      <div className="fixed inset-0 z-0">
        <ThreeDMarquee images={MARQUEE_IMAGES} />
      </div>

      {/* Sidebar + Content */}
      <div className="relative z-10 flex min-h-screen">
        <Sidebar open={sidebarOpen} setOpen={setSidebarOpen}>
          <SidebarBody className="justify-between border-r-ct-gray-200">
            <div className="flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
              {/* New script button */}
              <button
                onClick={() => { handleNewScript(); setPage('home'); }}
                className="flex items-center gap-2 py-2 px-2 mb-2 text-ct-maroon hover:bg-ct-maroon/5 transition-colors"
              >
                <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                <SidebarExpandLabel>New Script</SidebarExpandLabel>
              </button>

              {/* History section */}
              {history.length > 0 && (
                <div className="flex-1 min-h-0">
                  <SidebarExpandLabel>
                    <p className="text-[10px] text-ct-gray-400 uppercase tracking-widest px-2 mb-1">History</p>
                  </SidebarExpandLabel>
                  <div className="space-y-0.5 overflow-y-auto max-h-[calc(100vh-220px)]">
                    {history.map((entry) => (
                      <HistoryItem
                        key={entry.id}
                        entry={entry}
                        isActive={activeHistoryId === entry.id}
                        onClick={() => handleHistoryClick(entry)}
                        isExpanded={sidebarOpen}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Bottom nav links */}
              <div className="mt-auto pt-4 border-t border-ct-gray-200 flex flex-col gap-1">
                <SidebarLink link={{
                  label: "Settings",
                  href: "#",
                  onClick: (e) => { e.preventDefault(); setPage('settings'); },
                  icon: (
                    <svg className={`h-5 w-5 shrink-0 ${page === 'settings' ? 'text-ct-maroon' : 'text-ct-gray-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 010 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 010-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  ),
                }} />
                <SidebarLink link={{
                  label: "Account",
                  href: "#",
                  onClick: (e) => { e.preventDefault(); setPage('user'); },
                  icon: (
                    <svg className={`h-5 w-5 shrink-0 ${page === 'user' ? 'text-ct-maroon' : 'text-ct-gray-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                    </svg>
                  ),
                }} />
              </div>
            </div>
          </SidebarBody>
        </Sidebar>

        {/* Main content area */}
        <div className="flex-1 flex flex-col min-h-screen">
          <Header />

          {page === 'settings' && <SettingsPage />}
          {page === 'user' && <UserPage />}
          {page === 'home' && (
            <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
              <div className="lg:grid lg:grid-cols-[380px_1fr] lg:gap-8 lg:items-start">
                {/* Left column: Controls */}
                <div className="space-y-4 lg:sticky lg:top-16">
                  <ParameterPanel params={params} onChange={setParams} />
                  <GenerateButton
                    onClick={handleGenerate}
                    loading={loading}
                    disabled={!params.topic.trim()}
                  />
                </div>

                {/* Right column: Output */}
                <div className="mt-6 lg:mt-0" ref={outputRef}>
                  {error && <ErrorBanner message={error} onRetry={handleGenerate} />}
                  {loading && <LoadingSpinner />}
                  {displayScripts && !loading && <ScriptOutput scripts={displayScripts} />}
                  {showEmptyState && (
                    <div className="flex flex-col items-center justify-center py-16 text-center">
                      <div className="mb-8">
                        <CTLogo size={56} className="text-ct-maroon" />
                      </div>

                      <div className="mb-4">
                        <h2 className="text-2xl sm:text-3xl font-display font-bold text-ct-black leading-tight">
                          Generate <span className="text-ct-maroon">short-form</span> scripts
                        </h2>
                      </div>

                      <TextGenerateEffect
                        words="Select your parameters, enter a topic, and hit Generate. You'll get 3 script variants in Codie's voice."
                        className="max-w-md mb-10 text-ct-gray-500"
                        duration={0.3}
                        filter={true}
                      />

                      <div className="w-full max-w-md">
                        <p className="text-[10px] text-ct-gray-400 mb-3 uppercase tracking-widest">Quick topic</p>
                        <PlaceholdersAndVanishInput
                          placeholders={TOPIC_PLACEHOLDERS}
                          onChange={(e) => setParams({ ...params, topic: e.target.value })}
                          onSubmit={handleQuickTopic}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </main>
          )}
        </div>
      </div>
    </div>
  );
}

function SidebarExpandLabel({ children }) {
  const { open, animate } = useSidebar();
  return (
    <motion.span
      animate={{
        display: animate ? (open ? "inline-block" : "none") : "inline-block",
        opacity: animate ? (open ? 1 : 0) : 1,
      }}
      className="whitespace-pre inline-block !p-0 !m-0 text-sm"
    >
      {children}
    </motion.span>
  );
}
