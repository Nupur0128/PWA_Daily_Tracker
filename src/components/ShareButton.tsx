import { useState } from 'react';
import type { Task } from '../types';

interface ShareButtonProps {
  tasks: Task[];
}

export default function ShareButton({ tasks }: ShareButtonProps) {
  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const generateShareLink = () => {
    const shareId = Math.random().toString(36).substring(2, 15);
    localStorage.setItem(`shared_${shareId}`, JSON.stringify(tasks));
    const url = `${window.location.origin}/share/${shareId}`;
    setShareUrl(url);
  };

  const copyToClipboard = async () => {
    if (shareUrl) {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold mb-3">Share Your Progress</h3>
      
      {!shareUrl ? (
        <button
          onClick={generateShareLink}
          className="w-full bg-pink-500 text-white py-2 px-4 rounded-lg hover:bg-pink-600 transition-colors"
        >
          Generate Public Link
        </button>
      ) : (
        <div className="space-y-3">
          <div className="p-3 bg-gray-50 rounded border text-sm break-all">
            {shareUrl}
          </div>
          <button
            onClick={copyToClipboard}
            className={`w-full py-2 px-4 rounded-lg transition-colors ${
              copied 
                ? 'bg-green-500 text-white' 
                : 'bg-blue-500 text-white hover:bg-blue-600'
            }`}
          >
            {copied ? 'Copied!' : 'Copy Link'}
          </button>
          <p className="text-xs text-gray-600">
            Anyone with this link can view your task progress without needing access permission.
          </p>
        </div>
      )}
    </div>
  );
}