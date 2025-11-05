
import React from 'react';
import { GridIcon } from './icons';
import type { UserStatus, Page } from '../types';

interface HeaderProps {
    userStatus: UserStatus;
    setActivePage: (page: Page) => void;
    isLoggedIn: boolean;
    onAuthClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ userStatus, setActivePage, isLoggedIn, onAuthClick }) => {
  const planName = userStatus.plan ? userStatus.plan.charAt(0).toUpperCase() + userStatus.plan.slice(1) : 'Trial';

  return (
    <header className="absolute top-0 left-0 right-0 z-20 px-4 sm:px-8 py-4">
      <div className="max-w-screen-xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-8">
          <button onClick={() => setActivePage('home')} className="flex items-center gap-2 text-xl font-bold text-white">
            <span className="text-yellow-400">Vibe Codebase</span>
          </button>
          <nav className="hidden md:flex items-center gap-6 text-sm text-gray-300">
            <button onClick={() => setActivePage('community')} className="hover:text-white transition-colors">Community</button>
            <a href="#" className="hover:text-white transition-colors">Pricing</a>
            <a href="#" className="hover:text-white transition-colors">Enterprise</a>
          </nav>
        </div>
        <div className="flex items-center gap-4">
            {isLoggedIn && userStatus.plan && (
              <div className="hidden sm:flex items-center gap-4 text-xs bg-black/20 text-white py-1.5 px-3 rounded-lg backdrop-blur-sm border border-white/10">
                <span>Plan: <span className="font-bold text-yellow-400">{planName}</span></span>
                <span className="text-white/30">|</span>
                <span>Pages: <span className="font-bold">{userStatus.pageCredits}</span></span>
                <span>Ideas: <span className="font-bold">{userStatus.ideaCredits}</span></span>
                <span>Deploys: <span className="font-bold">{userStatus.deployCredits === Infinity ? '∞' : userStatus.deployCredits}</span></span>
              </div>
            )}
            {isLoggedIn && !userStatus.plan && (
                <div className="hidden sm:flex items-center gap-4 text-xs bg-black/20 text-white py-1.5 px-3 rounded-lg backdrop-blur-sm border border-white/10">
                    <span>Plan: <span className="font-bold text-yellow-400">Trial</span></span>
                    <span className="text-white/30">|</span>
                    <span>Pages: <span className="font-bold">{userStatus.pageCredits}</span> left</span>
                    <span>Ideas: <span className="font-bold">{userStatus.ideaCredits}</span> left</span>
                </div>
            )}
            <button className="p-2 text-white rounded-full hover:bg-white/10 transition-colors">
                <GridIcon className="w-5 h-5" />
            </button>
            {isLoggedIn ? (
              <button className="flex items-center gap-2 text-sm font-medium h-9 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-md text-white transition-colors">
                <div className="w-6 h-6 bg-purple-800 rounded-full flex items-center justify-center text-xs font-bold">U</div>
                <span>My Vibe</span>
              </button>
            ) : (
                <button 
                    onClick={onAuthClick}
                    className="flex items-center gap-2 text-sm font-medium h-9 px-4 py-2 bg-yellow-500 hover:bg-yellow-600 rounded-md text-black transition-colors font-bold"
                >
                    Sign In / Register
                </button>
            )}
        </div>
      </div>
    </header>
  );
};

export default Header;
