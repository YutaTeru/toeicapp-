
import React, { useState, useEffect, useTransition } from 'react';
import { AppMode, Word } from './types';
import { WORD_LIST_LEAP, WORD_LIST_KIN_HURE } from './constants';
import FlashcardMode from './components/FlashcardMode';
import WordList from './components/WordList';
import QuizMode from './components/QuizMode';
import GridMode from './components/GridMode';
import Home from './components/Home';
import GrammarBook from './components/GrammarBook';
import GrammarTerms from './components/GrammarTerms';
import GrammarQuiz from './components/GrammarQuiz';
import GrammarRuleQuiz from './components/GrammarRuleQuiz'; // Added
import ToeicQuizMode from './components/ToeicQuizMode';
import MistakeClinic from './components/MistakeClinic';
import { Layers, List as ListIcon, LayoutGrid, Sun, Moon, Check, ChevronDown } from 'lucide-react';

type DatasetKey = 'kinhure' | 'leap';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>(AppMode.HOME);
  // Navigation active state (optimistic UI)
  const [activeTab, setActiveTab] = useState<AppMode>(AppMode.HOME);
  const [isPending, startTransition] = useTransition();
  
  // Dark Mode State - Default to true
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Dataset State - Default to 'kinhure'
  const [datasetKey, setDatasetKey] = useState<DatasetKey>('kinhure');

  // Mode Menu State
  const [isModeMenuOpen, setIsModeMenuOpen] = useState(false);

  // Derived state for dictionary words
  const dictionaryWords = 
      datasetKey === 'leap' ? WORD_LIST_LEAP : 
      WORD_LIST_KIN_HURE;

  // The active session words (for Flashcard/Quiz)
  const [activeDeck, setActiveDeck] = useState<Word[]>([]);

  // Review Deck Management (Words)
  const [checkedIds, setCheckedIds] = useState<Set<number>>(new Set());
  const [reviewDeckName, setReviewDeckName] = useState("復習デッキ");

  // Review Deck Management (TOEIC)
  const [toeicCheckedIds, setToeicCheckedIds] = useState<Set<number>>(() => {
    try {
      const saved = localStorage.getItem('vocabMaster_toeic_checks');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });
  const [isToeicReviewMode, setIsToeicReviewMode] = useState(false);
  const [toeicReviewQuestions, setToeicReviewQuestions] = useState<number[] | undefined>(undefined);

  // Initialize active deck when dictionary changes
  useEffect(() => {
    setActiveDeck(dictionaryWords);
    setCheckedIds(new Set()); // Clear selection when dataset changes
    setReviewDeckName("復習デッキ");
  }, [dictionaryWords]);

  // Toggle Dark Mode
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Save TOEIC checks
  useEffect(() => {
    localStorage.setItem('vocabMaster_toeic_checks', JSON.stringify(Array.from(toeicCheckedIds)));
  }, [toeicCheckedIds]);

  // Sync activeTab with mode
  useEffect(() => {
    if (mode === AppMode.GRAMMAR_QUIZ || mode === AppMode.GRAMMAR_RULE_QUIZ || mode === AppMode.TOEIC_QUIZ || mode === AppMode.MISTAKE_CLINIC) {
        // Keep current tab active or map to HOME/GRAMMAR
    } else {
        setActiveTab(mode);
    }
  }, [mode]);

  const handleStartReview = (targetMode: 'flashcards' | 'quiz') => {
    const selectedWords = dictionaryWords.filter(w => checkedIds.has(w.id));
    if (selectedWords.length > 0) {
      setActiveDeck(selectedWords);
      const nextMode = targetMode === 'flashcards' ? AppMode.FLASHCARDS : AppMode.QUIZ;
      setMode(nextMode);
    }
  };

  const handleStartQuizFromGrid = (selectedWords: Word[]) => {
    setActiveDeck(selectedWords);
    setMode(AppMode.QUIZ);
  };

  const handleResetQuizMode = () => {
    setMode(AppMode.HOME);
  };

  const handleNavClick = (targetMode: AppMode) => {
    if (targetMode === activeTab && mode === targetMode) return;
    setActiveTab(targetMode);
    startTransition(() => {
      setMode(targetMode);
    });
    setIsModeMenuOpen(false); // Close menu after selection
  };

  const handleToggleCheck = (id: number) => {
    const newChecks = new Set(checkedIds);
    if (newChecks.has(id)) {
      newChecks.delete(id);
    } else {
      newChecks.add(id);
    }
    setCheckedIds(newChecks);
  };

  const handleToggleToeicCheck = (id: number) => {
    const newChecks = new Set(toeicCheckedIds);
    if (newChecks.has(id)) {
      newChecks.delete(id);
    } else {
      newChecks.add(id);
    }
    setToeicCheckedIds(newChecks);
  };

  const handleStartMistakeReview = (qIds: number[]) => {
      setToeicReviewQuestions(qIds);
      setIsToeicReviewMode(false);
      setMode(AppMode.TOEIC_QUIZ);
  };

  const isGrammarMode = mode === AppMode.GRAMMAR_BOOK || mode === AppMode.GRAMMAR_TERMS || mode === AppMode.GRAMMAR_QUIZ || mode === AppMode.GRAMMAR_RULE_QUIZ || mode === AppMode.TOEIC_QUIZ || mode === AppMode.MISTAKE_CLINIC;

  const getActiveModeIcon = () => {
      switch (activeTab) {
          case AppMode.FLASHCARDS: return <Layers size={20} />;
          case AppMode.GRID: return <LayoutGrid size={20} />;
          case AppMode.LIST: return <ListIcon size={20} />;
          default: return <Layers size={20} />;
      }
  };

  const modes = [
      { mode: AppMode.FLASHCARDS, label: 'カード', icon: <Layers size={18} /> },
      { mode: AppMode.GRID, label: 'グリッド', icon: <LayoutGrid size={18} /> },
      { mode: AppMode.LIST, label: 'リスト', icon: <ListIcon size={18} /> },
  ];

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-200 ${isDarkMode ? 'bg-gray-900 text-gray-100' : 'text-gray-900 bg-transparent'}`}>
      
      {/* Header - Pop Style */}
      <header className="sticky top-0 z-50 pt-4 px-4 pb-2">
        <div className={`max-w-5xl mx-auto rounded-3xl shadow-pop border-2 ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-900'} px-4 h-16 flex items-center justify-between`}>
          <div className="flex items-center gap-3 overflow-hidden">
            <div 
              className="flex items-center space-x-2 cursor-pointer group flex-shrink-0"
              onClick={() => {
                  setActiveTab(AppMode.HOME);
                  startTransition(() => setMode(AppMode.HOME));
              }}
            >
                <div className="bg-yellow-400 w-10 h-10 rounded-full flex items-center justify-center text-gray-900 font-black text-xl border-2 border-gray-900 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] group-hover:translate-y-0.5 group-hover:shadow-none transition-all">V</div>
                <h1 className={`font-black text-xl tracking-tight hidden lg:block ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Word Master</h1>
            </div>

            {/* Dataset Switcher (Tabs) - Explicitly visible */}
            {!isGrammarMode && (
              <div className={`flex items-center p-1 rounded-xl border-2 ${isDarkMode ? 'bg-gray-900 border-gray-600' : 'bg-gray-50 border-gray-200'}`}>
                <button
                  onClick={() => setDatasetKey('kinhure')}
                  className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                    datasetKey === 'kinhure'
                      ? 'bg-yellow-400 text-gray-900 shadow-sm'
                      : 'text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'
                  }`}
                >
                  金フレ
                </button>
                <div className="w-px h-4 bg-gray-300 dark:bg-gray-600 mx-1"></div>
                <button
                  onClick={() => setDatasetKey('leap')}
                  className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                    datasetKey === 'leap'
                      ? 'bg-sky-400 text-white shadow-sm'
                      : 'text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'
                  }`}
                >
                  Leap
                </button>
              </div>
            )}
          </div>
          
          <div className="flex items-center space-x-2 md:space-x-3 flex-shrink-0">
            {/* Mode Selector Dropdown */}
            <div className="relative">
                <button
                    onClick={() => setIsModeMenuOpen(!isModeMenuOpen)}
                    className={`flex items-center justify-center space-x-1 w-12 h-10 sm:w-auto sm:px-3 sm:h-10 rounded-xl border-2 transition-all active:translate-y-0.5 active:shadow-none ${
                        isModeMenuOpen 
                        ? 'border-indigo-500 ring-2 ring-indigo-500/20'
                        : isDarkMode
                            ? 'bg-gray-900 border-gray-600 text-gray-200 hover:border-gray-500'
                            : 'bg-gray-50 border-gray-200 text-gray-700 hover:border-gray-300'
                    }`}
                >
                    {getActiveModeIcon()}
                    <ChevronDown size={14} className={`transition-transform hidden sm:block ${isModeMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                {isModeMenuOpen && (
                    <>
                        <div 
                            className="fixed inset-0 z-40" 
                            onClick={() => setIsModeMenuOpen(false)}
                        />
                        <div className={`absolute top-full right-0 mt-2 w-40 rounded-2xl shadow-xl border-2 z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-100 ${
                            isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-900'
                        }`}>
                            {modes.map((m) => (
                                <button
                                    key={m.mode}
                                    onClick={() => handleNavClick(m.mode)}
                                    className={`w-full text-left px-4 py-3 text-sm font-bold transition-all border-b last:border-b-0 flex items-center gap-3 ${
                                        isDarkMode ? 'border-gray-700' : 'border-gray-100'
                                    } ${
                                        activeTab === m.mode
                                            ? 'bg-indigo-500 text-white'
                                            : isDarkMode
                                                ? 'text-gray-300 hover:bg-gray-700'
                                                : 'text-gray-600 hover:bg-gray-50'
                                    }`}
                                >
                                    {m.icon}
                                    <span>{m.label}</span>
                                    {activeTab === m.mode && <Check size={14} className="ml-auto" />}
                                </button>
                            ))}
                        </div>
                    </>
                )}
            </div>

            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 rounded-full border-2 transition-all active:translate-y-0.5 active:shadow-none shadow-[2px_2px_0px_0px_rgba(0,0,0,0.2)] ${isDarkMode ? 'bg-indigo-900 border-indigo-700 text-yellow-300' : 'bg-yellow-100 border-yellow-300 text-yellow-600'}`}
              aria-label="Toggle Dark Mode"
            >
              {isDarkMode ? <Sun size={20} strokeWidth={3} /> : <Moon size={20} strokeWidth={3} />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className={`flex-1 w-full max-w-5xl mx-auto p-4 sm:p-6 transition-opacity duration-200 ${isPending ? 'opacity-50' : 'opacity-100'}`}>
        
        {mode === AppMode.HOME && (
          <Home 
            reviewDeckName={reviewDeckName}
            setReviewDeckName={setReviewDeckName}
            checkedCount={checkedIds.size}
            onStartReview={handleStartReview}
            onGoToGrid={() => handleNavClick(AppMode.GRID)}
            onGoToGrammar={() => handleNavClick(AppMode.GRAMMAR_BOOK)}
            onGoToGrammarTerms={() => handleNavClick(AppMode.GRAMMAR_TERMS)}
            onStartToeicQuiz={() => {
                setIsToeicReviewMode(false);
                setToeicReviewQuestions(undefined);
                setMode(AppMode.TOEIC_QUIZ);
            }}
            onStartToeicReview={() => {
                setIsToeicReviewMode(true);
                setToeicReviewQuestions(undefined);
                setMode(AppMode.TOEIC_QUIZ);
            }}
            onGoToMistakeClinic={() => setMode(AppMode.MISTAKE_CLINIC)}
            toeicCheckedCount={toeicCheckedIds.size}
          />
        )}

        {mode === AppMode.GRAMMAR_BOOK && (
          <div className="animate-fade-in">
             <GrammarBook />
          </div>
        )}

        {mode === AppMode.GRAMMAR_TERMS && (
          <div className="animate-fade-in">
             <GrammarTerms 
                onBack={() => handleNavClick(AppMode.HOME)} 
                onStartQuiz={() => setMode(AppMode.GRAMMAR_QUIZ)}
                onStartRuleQuiz={() => setMode(AppMode.GRAMMAR_RULE_QUIZ)}
             />
          </div>
        )}

        {mode === AppMode.GRAMMAR_QUIZ && (
          <div className="animate-fade-in">
             <GrammarQuiz onExit={() => setMode(AppMode.GRAMMAR_TERMS)} />
          </div>
        )}

        {mode === AppMode.GRAMMAR_RULE_QUIZ && (
          <div className="animate-fade-in">
             <GrammarRuleQuiz onExit={() => setMode(AppMode.GRAMMAR_TERMS)} />
          </div>
        )}

        {mode === AppMode.MISTAKE_CLINIC && (
          <div className="animate-fade-in">
             <MistakeClinic 
                onBack={() => setMode(AppMode.HOME)}
                onReview={handleStartMistakeReview}
             />
          </div>
        )}

        {mode === AppMode.TOEIC_QUIZ && (
          <div className="animate-fade-in">
             <ToeicQuizMode 
                onExit={() => {
                    if (toeicReviewQuestions) {
                        setMode(AppMode.MISTAKE_CLINIC);
                    } else {
                        setMode(AppMode.HOME);
                    }
                }}
                checkedIds={toeicCheckedIds}
                onToggleCheck={handleToggleToeicCheck}
                isReviewMode={isToeicReviewMode}
                fixedQuestionIds={toeicReviewQuestions}
             />
          </div>
        )}

        {mode === AppMode.FLASHCARDS && (
          <div className="animate-fade-in-up">
            <FlashcardMode 
                allWords={dictionaryWords}
                initialDeck={activeDeck}
                key={`${datasetKey}-${activeDeck.length}`} 
            />
          </div>
        )}

        {mode === AppMode.GRID && (
          <div className="animate-fade-in">
            <GridMode 
                words={dictionaryWords} 
                onStartQuiz={handleStartQuizFromGrid} 
                checkedIds={checkedIds}
                onToggleCheck={handleToggleCheck}
                key={`grid-${datasetKey}`} 
            />
          </div>
        )}

        {mode === AppMode.LIST && (
           <div className="animate-fade-in">
             <WordList words={dictionaryWords} />
           </div>
        )}

        {mode === AppMode.QUIZ && (
           <div className="animate-fade-in">
             <QuizMode 
                words={activeDeck}
                allWords={dictionaryWords}
                onExit={handleResetQuizMode} 
                key={`${datasetKey}-${activeDeck.length}`} 
             />
           </div>
        )}
      </main>
    </div>
  );
};

export default App;
