
import React, { useState, useCallback, useEffect } from 'react';
import type { GeneratedCode, UploadedImage, UserStatus, Plan, Page, CommunityPost, CommunityGroup } from './types';
import { generateWebsiteCode, initializeAi } from './services/geminiService';
import PromptInput from './components/PromptInput';
import CodeOutput from './components/CodeOutput';
import { SparklesIcon } from './components/icons';
import Header from './components/Header';
import Footer from './components/Footer';
import Sidebar from './components/Sidebar';
import IdeaPage from './components/IdeaPage';
import CommunityPage from './components/CommunityPage';
import PricingModal from './components/PricingModal';
import PreviewModal from './components/PreviewModal';
import ErrorBoundary from './components/ErrorBoundary';
import CreateGroupModal from './components/CreateGroupModal';
import AuthModal from './components/AuthModal';

const PLAN_DETAILS: Record<Exclude<Plan, null>, { maxPages: number; maxIdeas: number; maxDeploys: number }> = {
  starter: { maxPages: 5, maxIdeas: 5, maxDeploys: Infinity },
  creator: { maxPages: 20, maxIdeas: 20, maxDeploys: Infinity },
  business: { maxPages: 50, maxIdeas: 50, maxDeploys: Infinity },
};

const MOCK_GROUPS: CommunityGroup[] = [
    { id: '1', name: 'AI Developers', description: 'For devs using AI to build amazing things.', members: 132, privacy: 'public' },
    { id: '2', name: 'Design Gurus', description: 'Share and critique modern web designs.', members: 458, privacy: 'public' },
    { id: '3', name: 'Vibe Coders', description: 'The official community for Vibe Codebase users.', members: 89, privacy: 'private' },
];

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [uploadedImage, setUploadedImage] = useState<UploadedImage | null>(null);
  const [generatedCode, setGeneratedCode] = useState<GeneratedCode | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  
  const [activePage, setActivePage] = useState<Page>('home');
  const [showPricingModal, setShowPricingModal] = useState(false);
  const [showCreateGroupModal, setShowCreateGroupModal] = useState(false);
  
  // Community State
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [groups, setGroups] = useState<CommunityGroup[]>(MOCK_GROUPS);
  const [previewCode, setPreviewCode] = useState<GeneratedCode | null>(null);

  // Auth State
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => !!localStorage.getItem('is_logged_in'));
  const [showAuthModal, setShowAuthModal] = useState(false);


  const [userStatus, setUserStatus] = useState<UserStatus>(() => {
    const savedStatus = localStorage.getItem('user_status');
    if (savedStatus) {
      try {
        const parsed = JSON.parse(savedStatus);
        if (parsed.deployCredits === 'Infinity') {
            parsed.deployCredits = Infinity;
        }
        return parsed;
      } catch (e) {
        return { plan: null, pageCredits: 2, ideaCredits: 2, deployCredits: 0 };
      }
    }
    return { plan: null, pageCredits: 2, ideaCredits: 2, deployCredits: 0 };
  });
  
  useEffect(() => {
    initializeAi();
  }, []);
  
  useEffect(() => {
    if (isLoggedIn) {
        localStorage.setItem('is_logged_in', 'true');
    } else {
        localStorage.removeItem('is_logged_in');
    }
  }, [isLoggedIn]);

  useEffect(() => {
    const statusToSave = {
        ...userStatus,
        deployCredits: userStatus.deployCredits === Infinity ? 'Infinity' : userStatus.deployCredits
    };
    localStorage.setItem('user_status', JSON.stringify(statusToSave));
  }, [userStatus]);
  
  const handleLogin = () => {
    setIsLoggedIn(true);
    setShowAuthModal(false);
    setError(null);
  };

  const handleGenerate = useCallback(async () => {
    if (!isLoggedIn) {
      setError('You need to sign in or register to generate a website.');
      setShowAuthModal(true);
      return;
    }
    
    if (userStatus.pageCredits <= 0) {
      setError('You have run out of website generation credits. Please upgrade your plan.');
      setShowPricingModal(true);
      return;
    }
    
    if (!prompt.trim()) {
      setError('Please enter a description for the website.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedCode(null);

    try {
      const code = await generateWebsiteCode(prompt, uploadedImage);
      setGeneratedCode(code);
      setUserStatus(prev => ({ ...prev, pageCredits: prev.pageCredits - 1 }));
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Failed to generate code: ${errorMessage}`);
      console.error(err);
    } finally {
      setIsLoading(false);
      setUploadedImage(null);
    }
  }, [prompt, uploadedImage, userStatus.pageCredits, isLoggedIn]);

  const handleSelectPlan = (plan: Exclude<Plan, null>) => {
    const details = PLAN_DETAILS[plan];
    setUserStatus({
      plan,
      pageCredits: details.maxPages,
      ideaCredits: details.maxIdeas,
      deployCredits: details.maxDeploys,
    });
    setShowPricingModal(false);
    setError(null);
  };
  
  const handleIdeaGenerated = () => {
    setUserStatus(prev => ({...prev, ideaCredits: prev.ideaCredits - 1}));
  };

  const handleDeploy = () => {
    if (userStatus.deployCredits > 0) {
      setUserStatus(prev => ({...prev, deployCredits: prev.deployCredits - 1 }));
      return true; // Indicate success
    }
    return false; // Indicate failure
  }
  
  const handleShareWebsite = (code: GeneratedCode, sharePrompt: string) => {
    const newPost: CommunityPost = {
        ...code,
        id: Date.now().toString(),
        prompt: sharePrompt,
        user: 'User' + Math.floor(100 + Math.random() * 900),
        timestamp: new Date().toISOString(),
    };
    setPosts(prev => [newPost, ...prev]);
    alert('Website shared to the community!');
    setActivePage('community');
  };
  
  const handleCreateGroup = (details: { name: string; description: string; privacy: 'public' | 'private' }) => {
    const newGroup: CommunityGroup = {
        id: Date.now().toString(),
        name: details.name,
        description: details.description,
        privacy: details.privacy,
        members: 1,
    };
    setGroups(prev => [newGroup, ...prev]);
    setShowCreateGroupModal(false);
  };

  const handleGoBack = () => {
    setGeneratedCode(null);
  };

  const renderHomePage = () => (
    <>
      {isLoading ? (
        <div className="flex flex-col items-center justify-center text-center">
          <SparklesIcon className="h-12 w-12 text-yellow-400 animate-pulse" />
          <p className="mt-4 text-lg text-gray-300">Building your Vibe...</p>
          <p className="text-sm text-gray-400">This might take a moment.</p>
        </div>
      ) : error ? (
        <div className="w-full max-w-2xl text-center p-8 bg-red-900/50 border border-red-500 text-red-300 rounded-lg">
          <p>{error}</p>
            {error.includes('sign in') ? (
                <button 
                    onClick={() => { setError(null); setShowAuthModal(true); }}
                    className="mt-4 px-4 py-2 bg-yellow-500/80 hover:bg-yellow-500 text-black font-semibold rounded-lg"
                >
                    Sign In / Register
                </button>
            ) : (
                <button 
                onClick={() => { setError(null); setShowPricingModal(true); }}
                className="mt-4 px-4 py-2 bg-red-500/80 hover:bg-red-500 text-white font-semibold rounded-lg"
                >
                View Plans
                </button>
            )}
        </div>
      ) : generatedCode ? (
        <div className="w-full h-full max-w-7xl mx-auto flex flex-col">
          <CodeOutput 
            code={generatedCode} 
            prompt={prompt}
            onGoBack={handleGoBack}
            deployCredits={userStatus.deployCredits}
            onDeploy={handleDeploy}
            onShare={handleShareWebsite} 
          />
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center w-full max-w-3xl">
          <button className="bg-white/10 backdrop-blur-md border border-white/20 text-sm py-1 px-4 rounded-full mb-4 cursor-default">
            Introducing Vibe Codebase
          </button>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-yellow-400">
            Vibe Codebase
          </h1>
          <p className="mt-4 text-lg text-gray-300 max-w-xl">
            Code your vibe. Instantly generate websites with AI.
          </p>
          <PromptInput
            prompt={prompt}
            setPrompt={setPrompt}
            onGenerate={handleGenerate}
            isLoading={isLoading}
            uploadedImage={uploadedImage}
            setUploadedImage={setUploadedImage}
          />
        </div>
      )}
    </>
  );
  
  const renderContent = () => {
    switch (activePage) {
        case 'home':
            return renderHomePage();
        case 'idea':
            return <IdeaPage 
              ideaCredits={userStatus.ideaCredits}
              showPricing={() => setShowPricingModal(true)}
              onIdeaGenerated={handleIdeaGenerated}
              isLoggedIn={isLoggedIn}
              onRequestLogin={() => setShowAuthModal(true)}
            />;
        case 'community':
            return <CommunityPage
              posts={posts}
              groups={groups}
              onCreateGroupRequest={() => setShowCreateGroupModal(true)}
              onPreview={(code) => setPreviewCode(code)}
            />;
        default:
            return renderHomePage();
    }
  }

  return (
    <div className="flex h-screen w-full bg-noisy-gradient text-white font-sans">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <div className="flex-1 flex flex-col relative overflow-y-auto">
        <Header 
            userStatus={userStatus} 
            setActivePage={setActivePage} 
            isLoggedIn={isLoggedIn}
            onAuthClick={() => setShowAuthModal(true)}
        />
        <main className="flex-1 flex flex-col items-center justify-center p-4 w-full pt-20 pb-16">
          <ErrorBoundary>
            {renderContent()}
          </ErrorBoundary>
        </main>
        <Footer />
        
        {showPricingModal && <PricingModal onClose={() => setShowPricingModal(false)} onSelectPlan={handleSelectPlan} />}
        {previewCode && <PreviewModal code={previewCode} onClose={() => setPreviewCode(null)} />}
        {showCreateGroupModal && <CreateGroupModal onClose={() => setShowCreateGroupModal(false)} onCreate={handleCreateGroup} />}
        {showAuthModal && <AuthModal onClose={() => setShowAuthModal(false)} onLogin={handleLogin} />}
      </div>
    </div>
  );
};

export default App;
