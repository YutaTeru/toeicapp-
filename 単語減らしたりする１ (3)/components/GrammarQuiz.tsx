import React, { useState, useEffect, useMemo } from 'react';
import { QuizState } from '../types';
import { CheckCircle, XCircle, RotateCcw, ArrowLeft, Lightbulb } from 'lucide-react';
import { GRAMMAR_TERMS } from '../grammarTerms';

interface GrammarQuizProps {
  onExit: () => void;
}

const GrammarQuiz: React.FC<GrammarQuizProps> = ({ onExit }) => {
  // 1. Shuffle and pick questions (limit to 10 for a session)
  const sessionQuestions = useMemo(() => {
    return [...GRAMMAR_TERMS].sort(() => 0.5 - Math.random()).slice(0, 10);
  }, []);

  const [gameState, setGameState] = useState<QuizState>({
    currentQuestionIndex: 0,
    score: 0,
    isFinished: false,
    history: [],
  });

  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [choices, setChoices] = useState<string[]>([]);
  const [maskedDescription, setMaskedDescription] = useState<string>('');

  const currentTerm = sessionQuestions[gameState.currentQuestionIndex];
  const quizLength = sessionQuestions.length;

  // Masking Function: Replaces the term name in the description with [ ？ ]
  const createMaskedDescription = (termName: string, description: string) => {
      // Extract the core Japanese term, removing (English) parts
      // e.g., "主語 (S)" -> "主語"
      // e.g., "倒置構文（否定語先頭）" -> "倒置構文"
      const coreTerm = termName.replace(/[\(（].*?[\)）]/g, '').trim();
      
      // We want to mask both the full term name and the core term
      // Sort by length desc to mask longer phrases first
      const targets = [termName, coreTerm].filter(t => t.length > 0).sort((a, b) => b.length - a.length);

      let masked = description;
      targets.forEach(target => {
          // Escape special regex chars
          const escaped = target.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          const regex = new RegExp(escaped, 'gi');
          masked = masked.replace(regex, '<span class="text-teal-500 font-black mx-1">[ ？ ]</span>');
      });

      return masked;
  };

  // Generate choices and mask description when question changes
  useEffect(() => {
    if (!currentTerm) return;

    // 1. Mask the description
    setMaskedDescription(createMaskedDescription(currentTerm.term, currentTerm.description));

    // 2. Generate Choices
    const generateChoices = () => {
      // Pick 3 distractors
      const wrongAnswers = GRAMMAR_TERMS
        .filter(t => t.id !== currentTerm.id)
        .sort(() => 0.5 - Math.random())
        .slice(0, 3)
        .map(t => t.term);
      
      const allChoices = [currentTerm.term, ...wrongAnswers];
      return allChoices.sort(() => 0.5 - Math.random());
    };

    setChoices(generateChoices());
    setSelectedAnswer(null);
  }, [currentTerm, gameState.currentQuestionIndex]);

  const handleAnswer = (choice: string) => {
    if (selectedAnswer || gameState.isFinished) return;

    setSelectedAnswer(choice);
    const isCorrect = choice === currentTerm.term;

    setTimeout(() => {
      if (gameState.currentQuestionIndex >= quizLength - 1) {
        setGameState(prev => ({
          ...prev,
          score: isCorrect ? prev.score + 1 : prev.score,
          history: [...prev.history, isCorrect],
          isFinished: true
        }));
      } else {
        setGameState(prev => ({
          ...prev,
          score: isCorrect ? prev.score + 1 : prev.score,
          history: [...prev.history, isCorrect],
          currentQuestionIndex: prev.currentQuestionIndex + 1
        }));
      }
    }, 1500); // Slightly longer delay to read the correct answer
  };

  const handleRestart = () => {
    // Force a reload to get new random questions, or just reset state?
    // Resetting state with same questions is easier, but re-mounting is better for new shuffle.
    // For simplicity here, we reset state but users might get same shuffle unless we move shuffle to effect.
    // Let's reload via parent or just reset index.
    setGameState({
      currentQuestionIndex: 0,
      score: 0,
      isFinished: false,
      history: [],
    });
  };

  if (gameState.isFinished) {
    const percentage = Math.round((gameState.score / quizLength) * 100);
    let message = "Keep Learning!";
    if (percentage === 100) message = "Grammar Master!!";
    else if (percentage >= 80) message = "Excellent!";
    else if (percentage >= 50) message = "Good Job!";

    return (
      <div className="flex flex-col items-center justify-center p-8 max-w-md mx-auto bg-white dark:bg-gray-800 rounded-3xl shadow-pop border-4 border-gray-900 dark:border-gray-700 mt-10 transition-colors relative overflow-hidden animate-fade-in-up">
        <div className="absolute top-0 w-full h-4 bg-teal-400 border-b-2 border-gray-900"></div>
        
        <h2 className="text-4xl font-black text-gray-800 dark:text-white mb-2 mt-4">{message}</h2>
        
        <div className="relative mb-6">
            <span className="text-8xl font-black text-teal-500 dark:text-teal-400 drop-shadow-md">
            {percentage}%
            </span>
        </div>

        <p className="text-gray-600 dark:text-gray-300 mb-8 font-bold text-lg bg-gray-100 dark:bg-gray-700 px-4 py-2 rounded-full">
          正解数: {gameState.score} / {quizLength}
        </p>
        <div className="flex flex-col gap-3 w-full">
            <button 
                onClick={onExit}
                className="flex items-center justify-center space-x-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 py-4 rounded-2xl font-black border-b-4 border-gray-300 dark:border-gray-900 active:border-b-0 active:translate-y-1 transition-all"
            >
                <ArrowLeft size={20} strokeWidth={3} />
                <span>用語集に戻る</span>
            </button>
        </div>
      </div>
    );
  }

  if (!currentTerm) return <div className="dark:text-white">読み込み中...</div>;

  const progress = ((gameState.currentQuestionIndex) / quizLength) * 100;

  return (
    <div className="max-w-2xl mx-auto p-4 flex flex-col h-full animate-fade-in">
        {/* Header with Progress */}
        <div className="flex items-center justify-between mb-2">
             <button onClick={onExit} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                 <ArrowLeft size={24} className="text-gray-500" strokeWidth={3} />
             </button>
             <span className="font-black text-teal-600 dark:text-teal-400">Q.{gameState.currentQuestionIndex + 1} / {quizLength}</span>
        </div>
        
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 mb-6 border-2 border-gray-900 dark:border-gray-500 overflow-hidden relative">
            <div className="absolute top-0 left-0 h-full bg-stripes opacity-20 w-full"></div>
            <div className="bg-teal-400 h-full rounded-r-full transition-all duration-300 border-r-2 border-gray-900" style={{ width: `${progress}%` }}></div>
        </div>

        {/* Question Card (Description) */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-pop border-4 border-gray-900 dark:border-gray-700 p-8 mb-6 text-center transition-colors relative min-h-[200px] flex flex-col items-center justify-center">
             <div className="absolute top-[-15px] left-1/2 transform -translate-x-1/2 bg-teal-500 text-white px-4 py-1 rounded-full border-2 border-gray-900 font-black text-sm shadow-sm flex items-center gap-1">
                 <Lightbulb size={16} fill="currentColor" />
                 <span>DESCRIPTION</span>
             </div>
            
            {/* Using dangerouslySetInnerHTML to allow span styling in masked text */}
            <p 
                className="text-lg md:text-xl font-bold text-gray-700 dark:text-gray-200 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: maskedDescription }}
            />
        </div>

        {/* Choices */}
        <div className="grid grid-cols-1 gap-3">
            {choices.map((choice, idx) => {
                let btnClass = "bg-white dark:bg-gray-800 border-b-4 border-gray-200 dark:border-gray-700 hover:border-b-0 hover:translate-y-1 hover:bg-gray-50 dark:hover:bg-gray-700 border-x-2 border-t-2 border-gray-200";
                let textClass = "text-gray-700 dark:text-gray-200";
                
                if (selectedAnswer) {
                    if (choice === currentTerm.term) {
                        btnClass = "bg-green-400 dark:bg-green-600 border-green-600 dark:border-green-800 border-4 transform translate-y-1";
                        textClass = "text-white";
                    } else if (choice === selectedAnswer) {
                        btnClass = "bg-red-400 dark:bg-red-600 border-red-600 dark:border-red-800 border-4 transform translate-y-1";
                        textClass = "text-white";
                    } else {
                        btnClass = "bg-gray-100 dark:bg-gray-800 border-gray-200 dark:border-gray-700 border-2 opacity-50";
                    }
                } else {
                    btnClass = "bg-white dark:bg-gray-800 border-2 border-gray-900 dark:border-gray-600 border-b-4 active:border-b-2 active:translate-y-0.5 transition-all";
                }

                return (
                    <button
                        key={idx}
                        onClick={() => handleAnswer(choice)}
                        disabled={selectedAnswer !== null}
                        className={`p-4 rounded-2xl text-lg font-bold text-left flex items-center justify-between ${btnClass} ${textClass}`}
                    >
                        <span>{choice}</span>
                        {selectedAnswer && choice === currentTerm.term && <CheckCircle size={24} className="text-white" />}
                        {selectedAnswer && choice === selectedAnswer && choice !== currentTerm.term && <XCircle size={24} className="text-white" />}
                    </button>
                );
            })}
        </div>
        
        <style>{`
            .bg-stripes {
                background-image: linear-gradient(45deg, rgba(255, 255, 255, 0.15) 25%, transparent 25%, transparent 50%, rgba(255, 255, 255, 0.15) 50%, rgba(255, 255, 255, 0.15) 75%, transparent 75%, transparent);
                background-size: 1rem 1rem;
            }
        `}</style>
    </div>
  );
};

export default GrammarQuiz;