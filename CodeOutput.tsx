
import React, { useState, useMemo } from 'react';
import type { GeneratedCode } from '../types';
import CodeBlock from './CodeBlock';
import DeployModal from './DeployModal';
import { UploadIcon, ArrowLeftIcon, ShareIcon } from './icons';

interface CodeOutputProps {
  code: GeneratedCode;
  onGoBack: () => void;
  deployCredits: number;
  onDeploy: () => boolean;
  onShare: (code: GeneratedCode, prompt: string) => void;
  prompt: string;
}

type MainTab = 'preview' | 'code';
type CodeTab = 'html' | 'css' | 'js';

const CodeOutput: React.FC<CodeOutputProps> = ({ code, onGoBack, deployCredits, onDeploy, onShare, prompt }) => {
  const [activeMainTab, setActiveMainTab] = useState<MainTab>('preview');
  const [activeCodeTab, setActiveCodeTab] = useState<CodeTab>('html');
  const [isDeployModalOpen, setIsDeployModalOpen] = useState(false);

  const fullHtml = useMemo(() => {
    return `
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>Preview</title>
          <style>${code.css}</style>
        </head>
        <body>
          ${code.html}
          <script>${code.javascript}</script>
        </body>
      </html>
    `;
  }, [code]);

  const MainTabButton: React.FC<{tabName: MainTab, label: string}> = ({ tabName, label }) => (
    <button
      onClick={() => setActiveMainTab(tabName)}
      className={`px-4 py-2 text-sm font-medium transition-colors duration-200 border-b-2 ${
        activeMainTab === tabName
          ? 'border-white text-white'
          : 'border-transparent text-gray-400 hover:text-gray-200'
      }`}
    >
      {label}
    </button>
  );

  const CodeTabButton: React.FC<{tabName: CodeTab, label: string}> = ({ tabName, label }) => (
    <button
      onClick={() => setActiveCodeTab(tabName)}
      className={`px-3 py-1 text-xs font-medium transition-colors duration-200 rounded-md ${
        activeCodeTab === tabName
          ? 'bg-white/10 text-white'
          : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'
      }`}
    >
      {label}
    </button>
  );

  const renderCodeContent = () => {
    switch(activeCodeTab) {
      case 'html': return <CodeBlock code={code.html} language="html" />;
      case 'css': return <CodeBlock code={code.css} language="css" />;
      case 'js': return <CodeBlock code={code.javascript} language="javascript" />;
      default: return null;
    }
  }

  const handleShare = () => {
    onShare(code, prompt);
  };

  return (
    <>
      <div className="bg-black/20 border border-white/10 rounded-lg shadow-2xl w-full flex flex-col h-full backdrop-blur-lg">
        {/* Main Tabs */}
        <div className="px-4 pt-2 border-b border-white/10 flex justify-between items-center flex-shrink-0 rounded-t-lg">
          <div className="flex items-center space-x-1">
            <button
              onClick={onGoBack}
              className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-colors mr-2"
              aria-label="Go back"
            >
              <ArrowLeftIcon className="h-5 w-5" />
            </button>
            <MainTabButton tabName="preview" label="Preview" />
            <MainTabButton tabName="code" label="Code" />
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold text-sm px-4 py-1.5 rounded-md transition-colors"
              aria-label="Share to community"
            >
              <ShareIcon className="h-4 w-4" />
              Share
            </button>
            <button
              onClick={() => setIsDeployModalOpen(true)}
              className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-black font-bold text-sm px-4 py-1.5 rounded-md transition-colors"
              aria-label="Deploy website"
            >
              <UploadIcon className="h-4 w-4" />
              Deploy ({deployCredits === Infinity ? 'Unlimited' : `${deployCredits} left`})
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-grow rounded-b-lg overflow-hidden">
          {activeMainTab === 'preview' && (
            <iframe
              src={`data:text/html;charset=utf-8,${encodeURIComponent(fullHtml)}`}
              title="Website Preview"
              sandbox="allow-scripts allow-same-origin"
              className="w-full h-full bg-white border-0"
            />
          )}
          {activeMainTab === 'code' && (
            <div className="flex flex-col h-full bg-black/20">
              {/* Code Tabs */}
              <div className="p-2 flex space-x-2 border-b border-white/10 flex-shrink-0">
                  <CodeTabButton tabName="html" label="HTML" />
                  <CodeTabButton tabName="css" label="CSS" />
                  <CodeTabButton tabName="js" label="JavaScript" />
              </div>
              {/* Code Block */}
              <div className="flex-grow relative overflow-hidden">
                  {renderCodeContent()}
              </div>
            </div>
          )}
        </div>
      </div>
      {isDeployModalOpen && <DeployModal code={code} onClose={() => setIsDeployModalOpen(false)} onDeploy={onDeploy} deployCredits={deployCredits} />}
    </>
  );
};

export default CodeOutput;