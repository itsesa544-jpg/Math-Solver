import React from 'react';

interface FooterProps {
  onOpenAbout: () => void;
}

const Footer: React.FC<FooterProps> = ({ onOpenAbout }) => {
  return (
    <footer className="text-center py-4">
      <button onClick={onOpenAbout} className="text-sm text-gray-500 dark:text-gray-400 hover:underline focus:outline-none">
        Powered by IM Software
      </button>
    </footer>
  );
};

export default Footer;