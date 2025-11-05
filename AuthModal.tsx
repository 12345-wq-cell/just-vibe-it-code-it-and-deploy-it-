
import React, { useState } from 'react';
import { SparklesIcon, GoogleIcon } from './icons';

interface AuthModalProps {
  onClose: () => void;
  onLogin: () => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ onClose, onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would involve an API call.
    // Here, we just simulate a successful login.
    onLogin();
  };

  const handleGoogleSignIn = () => {
    // In a real app, this would trigger the Google OAuth flow.
    // Here, we just simulate a successful login.
    onLogin();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div 
        className="relative bg-stone-900 border border-white/20 text-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden" 
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 z-10">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
        <div className="p-8">
          <div className="text-center mb-6">
              <SparklesIcon className="h-10 w-10 text-yellow-400 mx-auto mb-2" />
            <h2 className="text-2xl font-bold text-yellow-400">Join Vibe Codebase</h2>
            <p className="text-gray-400">Sign in or create an account to start building.</p>
          </div>

          <div className="space-y-4">
            <button
              onClick={handleGoogleSignIn}
              className="w-full flex items-center justify-center gap-3 px-4 py-2 bg-white hover:bg-gray-200 text-black font-semibold rounded-lg transition-colors"
            >
              <GoogleIcon className="h-6 w-6" />
              Sign in with Google
            </button>
            
            <div className="flex items-center">
                <hr className="flex-grow border-white/20" />
                <span className="px-3 text-xs text-gray-400">OR</span>
                <hr className="flex-grow border-white/20" />
            </div>

            <form onSubmit={handleAuth} className="space-y-4">
                <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">Email Address</label>
                <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-md px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-yellow-400"
                />
                </div>
                <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-1">Password</label>
                <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-md px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-yellow-400"
                />
                </div>
                
                <div className="pt-2 flex flex-col gap-3">
                    <button
                    type="submit"
                    className="w-full px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-black font-bold rounded-lg transition-colors"
                    >
                    Sign In / Register
                    </button>
                </div>
                <p className="text-xs text-gray-500 text-center">
                    By continuing, you agree to our Terms of Service and Privacy Policy.
                </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
