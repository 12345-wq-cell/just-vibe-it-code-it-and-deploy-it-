
import React, { useState } from 'react';
import { CheckCircleIcon } from './icons';
import type { GeneratedCode } from '../types';

interface DeployModalProps {
  code: GeneratedCode;
  onClose: () => void;
  onDeploy: () => boolean;
  deployCredits: number;
}

const DeployModal: React.FC<DeployModalProps> = ({ code, onClose, onDeploy, deployCredits }) => {
  const [domain, setDomain] = useState('');
  const [isDeployed, setIsDeployed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDeploy = () => {
    if (deployCredits <= 0) {
      setError("You have no deployment credits remaining. Please upgrade your plan.");
      return;
    }

    if (!domain.trim() || !/^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(domain)) {
      setError("Please enter a valid domain name (e.g., my-awesome-site.com)");
      return;
    }
    
    const success = onDeploy();
    if (success) {
      setError(null);
      
      // Create self-contained HTML
      const fullHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Generated Website</title>
  <style>${code.css}</style>
</head>
<body>
  ${code.html}
  <script>${code.javascript}</script>
</body>
</html>
      `;
      
      // Create a Blob and trigger download
      const blob = new Blob([fullHtml], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'index.html';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      setIsDeployed(true);

    } else {
       setError("An unexpected error occurred while trying to use a deploy credit.");
    }
  };

  const renderInitialContent = () => (
    <>
      <div className="text-center">
        <h2 className="text-3xl font-extrabold text-gray-900">Go Live!</h2>
        <p className="mt-2 text-lg text-gray-600">Enter your domain and download your website files.</p>
        <p className="mt-2 text-sm text-gray-500">You have <span className="font-bold text-gray-700">{deployCredits === Infinity ? 'unlimited' : deployCredits}</span> deployment(s) remaining.</p>
      </div>
      <div className="mt-8">
        <label htmlFor="domain" className="block text-sm font-medium text-gray-700 sr-only">Domain Name</label>
        <input
          type="text"
          id="domain"
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          placeholder="your-domain.com"
          className="w-full px-4 py-3 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 text-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
        />
        {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      </div>
      <div className="mt-8">
        <button
          onClick={handleDeploy}
          disabled={deployCredits <= 0}
          className="w-full flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200 text-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {deployCredits > 0 ? 'Download & Prepare for Deploy' : 'No Credits Remaining'}
        </button>
        <p className="mt-3 text-xs text-gray-500 text-center">By deploying, you agree to our terms of service.</p>
      </div>
    </>
  );
  
  const renderDeployedContent = () => (
      <div className="text-center">
          <CheckCircleIcon className="h-20 w-20 text-green-500 mx-auto" />
          <h2 className="mt-4 text-3xl font-extrabold text-gray-900">Download Complete!</h2>
          <p className="mt-2 text-lg text-gray-600">Your website is ready for deployment to <span className="font-bold text-gray-800">{domain}</span>.</p>
          <div className="mt-6 text-left bg-gray-100 p-4 rounded-lg border border-gray-200">
              <h4 className="font-bold text-gray-800">Next Steps:</h4>
              <p className="text-sm text-gray-600 mt-2">
                  Upload the downloaded <code className="bg-gray-200 text-gray-700 px-1 rounded">index.html</code> file to your hosting provider (like Netlify, Vercel, or GitHub Pages) to go live.
              </p>
          </div>
          <button
            onClick={onClose}
            className="mt-8 text-sm text-gray-500 hover:text-gray-800"
          >
            Close
          </button>
      </div>
  );

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="relative bg-gray-50 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 z-10">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
        <div className="p-8 md:p-12">
            {!isDeployed ? renderInitialContent() : renderDeployedContent()}
        </div>
      </div>
    </div>
  );
};

export default DeployModal;
