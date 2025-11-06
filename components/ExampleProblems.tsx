import React from 'react';

interface ExampleProblemsProps {
  setProblem: (problem: string) => void;
  setActiveTab: (tab: 'text' | 'image') => void;
}

const exampleCategories = [
  {
    category: 'বীজগণিত',
    problems: [
      'x^2 - 5x + 6 = 0',
      '2x + 5 = 15',
    ]
  },
  {
    category: 'পাটিগণিত',
    problems: [
      '20% কে ভগ্নাংশ',
      '500 এর 10%',
    ]
  },
  {
    category: 'জ্যামিতি',
    problems: [
      'y = 3x + 2 এর গ্রাফ',
      'ত্রিভুজ: ভূমি 10, উচ্চতা 5',
    ]
  },
  {
    category: 'ত্রিকোণমিতি',
    problems: [
        'sin(30°)',
        'cos(A) = 4/5, tan(A) = ?',
    ]
  }
];


const ExampleProblems: React.FC<ExampleProblemsProps> = ({ setProblem, setActiveTab }) => {
  const handleProblemClick = (problem: string) => {
    setActiveTab('text');
    setProblem(problem);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
      <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4">নমুনা সমস্যা:</h2>
      <div className="space-y-4">
        {exampleCategories.map((category) => (
          <div key={category.category}>
            <h3 className="text-md font-semibold text-gray-600 dark:text-gray-400 mb-2">{category.category}</h3>
            <div className="flex flex-wrap gap-2">
              {category.problems.map((problem, index) => (
                <button
                  key={index}
                  onClick={() => handleProblemClick(problem)}
                  className="text-sm text-left p-2 bg-gray-100 dark:bg-gray-700 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 transition-colors duration-200"
                >
                  {problem}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExampleProblems;