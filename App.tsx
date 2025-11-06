import React, { useState, useEffect } from "react";
import { solveMathProblem } from "./services/geminiService";
import InputArea from "./components/InputArea";
import SolutionDisplay from "./components/SolutionDisplay";
import ThemeToggle from "./components/ThemeToggle";
import { GeminiIcon } from "./components/icons";
import SolutionModeSelector from "./components/SolutionModeSelector";
import ExampleProblems from "./components/ExampleProblems";
import Footer from "./components/Footer";
import AboutPage from "./components/AboutPage";

const App: React.FC = () => {
  const [problem, setProblem] = useState<string>("");
  const [solution, setSolution] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [image, setImage] = useState<File | null>(null);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [solutionMode, setSolutionMode] = useState<'detailed' | 'short' | 'direct'>('detailed');
  const [activeTab, setActiveTab] = useState<'text' | 'image'>('text');
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);


  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const handleSubmit = () => {
    if (!problem && !image) {
      setError("অনুগ্রহ করে একটি সমস্যা লিখুন অথবা একটি ছবি আপলোড করুন।");
      return;
    }

    setSolution("");
    setError(null);

    // Use a timeout to ensure the DOM updates to clear the old solution
    // before showing the loading spinner. This prevents visual glitches.
    setTimeout(async () => {
      setIsLoading(true);
      try {
        const result = await solveMathProblem(problem, image, solutionMode);
        setSolution(result);
      } catch (err) {
        setError(
          err instanceof Error
            ? `সমাধান পেতে ব্যর্থ: ${err.message}`
            : "একটি অজানা ত্রুটি ঘটেছে।"
        );
      } finally {
        setIsLoading(false);
      }
    }, 0);
  };
  
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900">
      <header className="bg-white dark:bg-gray-800 shadow-md p-4 flex justify-between items-center sticky top-0 z-10">
        <div className="flex items-center gap-3">
            <GeminiIcon />
            <h1 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white">গণিত সমাধান - Math Solver</h1>
        </div>
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      </header>

      <main className="flex-grow container mx-auto p-4 md:p-8 w-full max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="flex flex-col gap-8">
            <InputArea
              problem={problem}
              setProblem={setProblem}
              setImage={setImage}
              onSubmit={handleSubmit}
              isLoading={isLoading}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
            <SolutionModeSelector 
              solutionMode={solutionMode}
              setSolutionMode={setSolutionMode}
            />
            <ExampleProblems 
              setProblem={setProblem}
              setActiveTab={setActiveTab}
            />
          </div>
          <div className="lg:sticky top-24">
            <SolutionDisplay
              solution={solution}
              isLoading={isLoading}
              error={error}
              theme={theme}
            />
          </div>
        </div>
      </main>
      <Footer onOpenAbout={() => setIsAboutModalOpen(true)} />
      <AboutPage isOpen={isAboutModalOpen} onClose={() => setIsAboutModalOpen(false)} />
    </div>
  );
};

export default App;