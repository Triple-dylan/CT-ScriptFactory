import { FloatingNav } from './ui/floating-navbar.jsx';
import CTLogo from './CTLogo.jsx';

export default function Header() {
  return (
    <FloatingNav>
      <header className="bg-white/95 backdrop-blur-xl border-b border-ct-gray-200 px-6 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <CTLogo size={28} className="text-ct-maroon" />
            <div className="h-5 w-px bg-ct-gray-200" />
            <h1 className="text-base font-display font-bold text-ct-black tracking-tight">
              Script Factory
            </h1>
          </div>
          <span className="text-[11px] text-ct-gray-500 hidden sm:block tracking-wider uppercase">
            Contrarian Thinking
          </span>
        </div>
      </header>
    </FloatingNav>
  );
}
