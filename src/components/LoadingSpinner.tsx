import React from 'react';
import { Film } from 'lucide-react';

export const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px]">
      <Film className="w-12 h-12 text-purple-500 animate-pulse mb-4" />
      <p className="text-gray-400 text-lg">Loading movies...</p>
    </div>
  );
};