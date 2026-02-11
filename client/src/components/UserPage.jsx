import { useState } from 'react';
import CTLogo from './CTLogo.jsx';
import { CardContainer, CardBody, CardItem } from './ui/3d-card.jsx';

function AuthForm({ mode, onToggle }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Placeholder — will wire to backend auth
    setTimeout(() => setLoading(false), 1500);
  };

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <CardContainer containerClassName="w-full max-w-sm">
        <CardBody className="w-full bg-white/90 backdrop-blur-sm border border-ct-cream-dark shadow-float-lg p-8">
          <CardItem translateZ={8} className="w-full">
            <div className="flex flex-col items-center mb-8">
              <CTLogo size={40} className="text-ct-maroon mb-4" />
              <h1 className="text-xl font-display font-bold text-ct-black">
                {mode === 'login' ? 'Welcome back' : 'Create your account'}
              </h1>
              <p className="text-sm text-ct-gray-400 mt-1">
                {mode === 'login'
                  ? 'Sign in to your Script Factory'
                  : 'Start generating scripts in seconds'}
              </p>
            </div>
          </CardItem>

          <CardItem translateZ={6} className="w-full">
            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'signup' && (
                <div>
                  <label className="text-[11px] font-semibold text-ct-gray-500 uppercase tracking-wider mb-1.5 block">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Codie Sanchez"
                    required
                    className="w-full bg-ct-cream-light border border-ct-gray-200 px-3 py-2.5 text-sm text-ct-black placeholder-ct-gray-400 focus:outline-none focus:border-ct-maroon focus:bg-white transition-all"
                  />
                </div>
              )}

              <div>
                <label className="text-[11px] font-semibold text-ct-gray-500 uppercase tracking-wider mb-1.5 block">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@contrarianthinking.co"
                  required
                  className="w-full bg-ct-cream-light border border-ct-gray-200 px-3 py-2.5 text-sm text-ct-black placeholder-ct-gray-400 focus:outline-none focus:border-ct-maroon focus:bg-white transition-all"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-ct-gray-500 uppercase tracking-wider mb-1.5 block">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  minLength={8}
                  className="w-full bg-ct-cream-light border border-ct-gray-200 px-3 py-2.5 text-sm text-ct-black placeholder-ct-gray-400 focus:outline-none focus:border-ct-maroon focus:bg-white transition-all"
                />
              </div>

              {mode === 'login' && (
                <div className="flex justify-end">
                  <button type="button" className="text-xs text-ct-maroon hover:text-ct-maroon-light transition-colors">
                    Forgot password?
                  </button>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className={`w-full py-2.5 text-sm font-semibold transition-all duration-200 ${
                  loading
                    ? 'bg-ct-maroon/60 text-white/80 cursor-wait'
                    : 'bg-ct-maroon text-white hover:bg-ct-maroon-light'
                }`}
              >
                {loading
                  ? (mode === 'login' ? 'Signing in...' : 'Creating account...')
                  : (mode === 'login' ? 'Sign In' : 'Create Account')
                }
              </button>
            </form>
          </CardItem>

          <CardItem translateZ={4} className="w-full">
            <div className="mt-6 text-center">
              <div className="relative mb-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-ct-cream-dark" />
                </div>
                <div className="relative flex justify-center">
                  <span className="px-3 bg-white text-xs text-ct-gray-400">or</span>
                </div>
              </div>

              <button
                type="button"
                className="w-full py-2.5 text-sm font-medium border border-ct-gray-200 text-ct-gray-600 hover:border-ct-maroon/30 hover:text-ct-maroon transition-all flex items-center justify-center gap-2"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Continue with Google
              </button>

              <p className="mt-4 text-xs text-ct-gray-400">
                {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
                <button
                  type="button"
                  onClick={onToggle}
                  className="text-ct-maroon hover:text-ct-maroon-light font-medium transition-colors"
                >
                  {mode === 'login' ? 'Sign up' : 'Sign in'}
                </button>
              </p>
            </div>
          </CardItem>
        </CardBody>
      </CardContainer>
    </div>
  );
}

function ProfileView({ onLogout }) {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h1 className="text-2xl font-display font-bold text-ct-black">Profile</h1>
          <p className="text-sm text-ct-gray-400 mt-1">Manage your account</p>
        </div>
      </div>

      <CardContainer containerClassName="w-full">
        <CardBody className="w-full bg-white/90 backdrop-blur-sm border border-ct-cream-dark shadow-float p-6">
          <CardItem translateZ={6} className="w-full">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-ct-maroon flex items-center justify-center">
                <span className="text-white text-lg font-display font-bold">CT</span>
              </div>
              <div>
                <h2 className="text-sm font-semibold text-ct-black">CT Team Member</h2>
                <p className="text-xs text-ct-gray-400">team@contrarianthinking.co</p>
              </div>
            </div>
          </CardItem>

          <div className="border-t border-ct-cream-dark my-5" />

          <CardItem translateZ={4} className="w-full">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-lg font-display font-bold text-ct-black">0</p>
                <p className="text-[10px] text-ct-gray-400 uppercase tracking-widest">Scripts</p>
              </div>
              <div>
                <p className="text-lg font-display font-bold text-ct-black">0</p>
                <p className="text-[10px] text-ct-gray-400 uppercase tracking-widest">This Week</p>
              </div>
              <div>
                <p className="text-lg font-display font-bold text-ct-black">--</p>
                <p className="text-[10px] text-ct-gray-400 uppercase tracking-widest">Top Platform</p>
              </div>
            </div>
          </CardItem>

          <div className="border-t border-ct-cream-dark my-5" />

          <CardItem translateZ={4} className="w-full">
            <button
              onClick={onLogout}
              className="w-full py-2 text-sm font-medium border border-ct-gray-200 text-ct-gray-500 hover:border-red-300 hover:text-red-600 transition-all"
            >
              Sign Out
            </button>
          </CardItem>
        </CardBody>
      </CardContainer>
    </div>
  );
}

export default function UserPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authMode, setAuthMode] = useState('login');

  if (isLoggedIn) {
    return <ProfileView onLogout={() => setIsLoggedIn(false)} />;
  }

  return (
    <AuthForm
      mode={authMode}
      onToggle={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}
    />
  );
}
