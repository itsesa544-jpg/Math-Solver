import React from 'react';

interface SolutionModeSelectorProps {
  solutionMode: 'detailed' | 'short' | 'direct';
  setSolutionMode: (mode: 'detailed' | 'short' | 'direct') => void;
}

const SolutionModeSelector: React.FC<SolutionModeSelectorProps> = ({ solutionMode, setSolutionMode }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 flex items-center justify-center gap-4">
      <div className="flex rounded-md shadow-sm">
        <button
          onClick={() => setSolutionMode('detailed')}
          className={`px-4 py-2 text-sm font-medium rounded-l-md transition-colors duration-200 ${
            solutionMode === 'detailed'
              ? 'bg-primary-600 text-white border border-primary-600'
              : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600'
          } focus:z-10 focus:ring-2 focus:ring-primary-500 focus:outline-none`}
        >
          বিস্তারিত
        </button>
        <button
          onClick={() => setSolutionMode('short')}
          className={`px-4 py-2 text-sm font-medium border-t border-b transition-colors duration-200 ${
            solutionMode === 'short'
              ? 'bg-primary-600 text-white border-primary-600'
              : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600'
          } focus:z-10 focus:ring-2 focus:ring-primary-500 focus:outline-none`}
        >
          সংক্ষিপ্ত
        </button>
        <button
          onClick={() => setSolutionMode('direct')}
          className={`px-4 py-2 text-sm font-medium rounded-r-md transition-colors duration-200 ${
            solutionMode === 'direct'
              ? 'bg-primary-600 text-white border border-primary-600'
              : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600'
          } focus:z-10 focus:ring-2 focus:ring-primary-500 focus:outline-none`}
        >
          সরাসরি উত্তর
        </button>
      </div>
    </div>
  );
};

export default SolutionModeSelector;