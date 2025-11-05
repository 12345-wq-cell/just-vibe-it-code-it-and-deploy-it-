
import React, { useMemo } from 'react';
import type { GeneratedCode } from '../types';

interface PreviewModalProps {
  code: GeneratedCode | null;
  onClose: () => void;
}

const PreviewModal: React.FC<PreviewModalProps> = ({ code, onClose }) => {
  const fullHtml = useMemo(() => {
    if (!code) return '';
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

  if (!code) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-lg flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="relative bg-black/50 border border-white/20 rounded-xl shadow-2xl w-full h-full flex flex-col" onClick={(e) => e.stopPropagation()}>
        <div className="flex-shrink-0 p-2 border-b border-white/10 flex justify-end">
            <button onClick={onClose} className="text-gray-400 hover:text-white z-10 bg-white/10 p-2 rounded-full">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
        </div>
        <div className="flex-grow w-full h-full bg-white rounded-b-xl overflow-hidden">
            <iframe
                src={`data:text/html;charset=utf-8,${encodeURIComponent(fullHtml)}`}
                title="Website Preview"
                sandbox="allow-scripts allow-same-origin"
                className="w-full h-full border-0"
            />
        </div>
      </div>
    </div>
  );
};

export default PreviewModal;