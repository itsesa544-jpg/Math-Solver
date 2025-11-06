import React from 'react';
import { CloseIcon } from './icons';

interface AboutPageProps {
  isOpen: boolean;
  onClose: () => void;
}

const AboutPage: React.FC<AboutPageProps> = ({ isOpen, onClose }) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div 
        className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl w-full max-w-2xl relative animate-fade-in max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the modal
      >
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white z-10"
          aria-label="Close"
        >
          <CloseIcon />
        </button>

        <div className="p-8 text-gray-700 dark:text-gray-300">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6 text-center">IM Softworks</h2>

          <div className="mb-6 text-center">
            <p className="mb-2"><strong>বাংলা:</strong> IM Softworks একটি উদীয়মান সফটওয়্যার কোম্পানি, যা ভবিষ্যতমুখী প্রযুক্তি ও সৃজনশীল সমাধানের মাধ্যমে ক্লায়েন্টদের ব্যবসায়িক সাফল্যে সহায়তা করে। আমরা বিশ্বাস করি— আমাদের উন্নতি তখনই সম্ভব, যখন আমাদের ক্লায়েন্ট লাভবান হবেন।</p>
            <p className="italic font-semibold text-primary-600 dark:text-primary-400">আমরা শুধু সফটওয়্যার তৈরি করি না — আমরা সম্ভাবনা গড়ে তুলি।</p>
            <hr className="my-4 border-gray-200 dark:border-gray-700" />
            <p className="mb-2"><strong>English:</strong> IM Softworks is an emerging software company that empowers clients’ business success through futuristic technology and innovative solutions. We believe that our growth is only possible when our clients benefit.</p>
            <p className="italic font-semibold text-primary-600 dark:text-primary-400">We don’t just build software — We build possibilities.</p>
          </div>
          
          <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">🎯 আমাদের লক্ষ্য (Our Mission)</h3>
            <p className="mb-2"><strong>বাংলা:</strong> “আপনার লাভই আমাদের সফলতা।” আমরা প্রতিটি প্রজেক্টে বিশ্বাস করি— যদি ক্লায়েন্ট উপকৃত হন, তবেই আমরা সফল। সেই লক্ষ্যেই আমাদের প্রতিটি কোড, প্রতিটি ডিজাইন এবং প্রতিটি আইডিয়া।</p>
            <p><strong>English:</strong> “Your profit is our success.” In every project, we believe that our true achievement lies in the client’s benefit. That’s why every line of our code, every design, and every idea is driven by this mission.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
            <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">🔧 আমাদের সার্ভিসসমূহ</h3>
                <ul className="list-disc list-inside space-y-1">
                    <li>কাস্টম সফটওয়্যার ডেভেলপমেন্ট</li>
                    <li>ওয়েব অ্যাপ্লিকেশন</li>
                    <li>মোবাইল অ্যাপ</li>
                    <li>ক্লাউড সল্যুশন</li>
                    <li>API ডেভেলপমেন্ট</li>
                    <li>UI/UX ডিজাইন</li>
                </ul>
            </div>

            <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg flex flex-col items-center text-center">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">👋 About Me</h3>
                <img src="https://res.cloudinary.com/dlklqihg6/image/upload/v1760308052/kkchmpjdp9izcjfvvo4k.jpg" alt="Mohammad Esa Ali" className="w-24 h-24 rounded-full mb-4 border-4 border-primary-500"/>
                <p className="font-bold">Mohammad Esa Ali</p>
                <p className="text-sm">Passionate and creative tech enthusiast specializing in Software Development, Web Solutions, and Creative Design.</p>
            </div>
          </div>
          
          <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">Connect with us</h3>
            <p>Email: <a href="mailto:im.softwark.team@gmail.com" className="text-primary-600 dark:text-primary-400 hover:underline">im.softwark.team@gmail.com</a></p>
            <p>Phone: <a href="tel:01792157184" className="text-primary-600 dark:text-primary-400 hover:underline">০১৭৯২১৫৭১৮৪</a></p>
          </div>

          <div className="text-center text-sm text-gray-500 dark:text-gray-400 mt-8">
            <p>Copyright © IM Softwark</p>
          </div>

        </div>
      </div>
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
          animation: fade-in 0.2s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default AboutPage;
