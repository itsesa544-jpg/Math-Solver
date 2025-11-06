import React, { useEffect, useRef } from 'react';

// FIX: Declare MathJax on the window object to fix TypeScript errors.
declare global {
    interface Window {
      MathJax: any;
      mermaid: any;
    }
}

declare const marked: any;
declare const hljs: any;

interface SolutionDisplayProps {
  solution: string;
  isLoading: boolean;
  error: string | null;
  theme: string;
}

const SolutionDisplay: React.FC<SolutionDisplayProps> = ({ solution, isLoading, error, theme }) => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (solution && containerRef.current) {
            containerRef.current.innerHTML = marked.parse(solution);
            
            // Re-render MathJax
            if (window.MathJax) {
                 window.MathJax.typesetPromise([containerRef.current]);
            }

            // Find and prepare Mermaid graphs
            const mermaidCodeBlocks = containerRef.current.querySelectorAll('code.language-mermaid');
            mermaidCodeBlocks.forEach(block => {
                const mermaidContainer = document.createElement('div');
                mermaidContainer.className = 'mermaid';
                mermaidContainer.textContent = (block as HTMLElement).innerText;
                block.parentElement!.replaceWith(mermaidContainer);
            });
            
            // Render Mermaid graphs
            if (window.mermaid) {
                // Initialize with the correct theme before running to ensure graphs match the app theme
                window.mermaid.initialize({ startOnLoad: false, theme: theme === 'dark' ? 'dark' : 'default' });
                window.mermaid.run();
            }

            // Apply highlighting to other code blocks
            containerRef.current.querySelectorAll('pre code:not(.language-mermaid)').forEach((block) => {
                hljs.highlightElement(block as HTMLElement);
            });
        }
    }, [solution, theme]);
    
    useEffect(() => {
        const script = document.createElement('script');
        script.src = "https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js";
        script.async = true;
        document.head.appendChild(script);
        
        window.MathJax = {
            tex: {
              inlineMath: [['\\(', '\\)']],
              displayMath: [['$$', '$$']]
            },
            svg: {
              fontCache: 'global'
            }
        };

        return () => {
            if (script.parentNode) {
                document.head.removeChild(script);
            }
        }
    }, [])

    if (isLoading) {
        return (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex flex-col items-center justify-center h-full min-h-[200px] gap-4">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
                <p className="text-gray-600 dark:text-gray-300 font-semibold">AI আপনার গাণিতিক সমাধান করছে...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-200 px-4 py-3 rounded-lg" role="alert">
                <strong className="font-bold">ত্রুটি: </strong>
                <span className="block sm:inline">{error}</span>
            </div>
        );
    }
    
    if (!solution) {
        return (
             <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 text-center text-gray-500 dark:text-gray-400 h-full flex items-center justify-center min-h-[200px]">
                <p>আপনার সমাধান এখানে দেখানো হবে।</p>
            </div>
        )
    }

    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 overflow-x-auto">
            <div ref={containerRef} className="prose dark:prose-invert max-w-none"></div>
        </div>
    );
};

export default SolutionDisplay;