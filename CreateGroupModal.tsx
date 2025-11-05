
import React, { useState } from 'react';
import type { CommunityGroup } from '../types';
import { UserGroupIcon, LockClosedIcon } from './icons';

interface CreateGroupModalProps {
  onClose: () => void;
  onCreate: (details: { name: string; description: string; privacy: 'public' | 'private' }) => void;
}

const CreateGroupModal: React.FC<CreateGroupModalProps> = ({ onClose, onCreate }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [privacy, setPrivacy] = useState<'public' | 'private'>('public');
  const [error, setError] = useState('');

  const handleSubmit = () => {
    if (!name.trim()) {
      setError('Group name is required.');
      return;
    }
    if (!description.trim()) {
      setError('Description is required.');
      return;
    }
    setError('');
    onCreate({ name, description, privacy });
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div 
        className="relative bg-stone-900 border border-white/20 text-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden" 
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-8">
          <h2 className="text-2xl font-bold text-yellow-400 mb-1">Create a New Group</h2>
          <p className="text-gray-400 mb-6">Start a new community and connect with other developers.</p>

          <div className="space-y-4">
            <div>
              <label htmlFor="group-name" className="block text-sm font-medium text-gray-300 mb-1">Group Name</label>
              <input
                id="group-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Vibe Codebase"
                className="w-full bg-white/5 border border-white/10 rounded-md px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-yellow-400"
              />
            </div>
            <div>
              <label htmlFor="group-description" className="block text-sm font-medium text-gray-300 mb-1">Website Vibe / Codebase</label>
              <textarea
                id="group-description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What is the focus of this group?"
                rows={3}
                className="w-full bg-white/5 border border-white/10 rounded-md px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-yellow-400 resize-none"
              />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Privacy</label>
                <div className="grid grid-cols-2 gap-2">
                    <button onClick={() => setPrivacy('public')} className={`flex flex-col items-center p-4 border rounded-lg transition-colors ${privacy === 'public' ? 'bg-white/10 border-yellow-400' : 'border-white/20 hover:border-white/40'}`}>
                        <UserGroupIcon className="h-6 w-6 mb-1"/>
                        <span className="font-semibold">Public</span>
                        <span className="text-xs text-gray-400">Anyone can join.</span>
                    </button>
                    <button onClick={() => setPrivacy('private')} className={`flex flex-col items-center p-4 border rounded-lg transition-colors ${privacy === 'private' ? 'bg-white/10 border-yellow-400' : 'border-white/20 hover:border-white/40'}`}>
                        <LockClosedIcon className="h-6 w-6 mb-1"/>
                        <span className="font-semibold">Private</span>
                        <span className="text-xs text-gray-400">By invitation only.</span>
                    </button>
                </div>
            </div>
          </div>
            
          {error && <p className="mt-4 text-sm text-red-400">{error}</p>}

          <div className="mt-6 flex justify-end gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-black font-bold rounded-lg transition-colors"
            >
              Create Group
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateGroupModal;
