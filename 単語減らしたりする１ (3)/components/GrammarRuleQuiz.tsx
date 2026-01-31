
import React, { useState, useMemo, useEffect } from 'react';
import { QuizState, MistakeLog } from '../types';
import { CheckCircle, XCircle, RotateCcw, ArrowLeft, ArrowRight, BookOpen, Save, Layers, Shuffle, ListOrdered } from 'lucide-react';
import { GRAMMAR_RULE_QUESTIONS } from '../grammarRuleQuestions';
import { saveMistake } from '../services/db';

interface GrammarRuleQuizProps {
  onExit: () => void;
}

const CATEGORIES = [
  "時制", "助動詞", "動名詞", "不定詞", "分詞", "仮定法", "比較", "関係代名詞", "関係副詞", "文法の形"
];

type QuestionCount = 5 | 10 | 15 | 'all';

const GrammarRuleQuiz: React.FC<GrammarRuleQuizProps> = ({ onExit }) => {
  // Phase 0: Category Selection
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  
  // Settings
  const [qCount, setQCount] = useState<QuestionCount>(10);
  const [isShuffle, setIsShuffle] = useState(false); // Changed default to false (Sequential)

  // Phase 1: Quiz Logic
  const [sessionQuestions, setSessionQuestions] = useState(GRAMMAR_RULE_QUESTIONS);
  const [gameState, setGameState] = useState<QuizState>({
    currentQuestionIndex: 0,
    score: 0,
    isFinished: false,
    history: [],
  });

  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  
  const currentQuestion = sessionQuestions[gameState.currentQuestionIndex];
  const quizLength = sessionQuestions.length;

  // Reset saved state when moving to next question
  useEffect(() => {
      setIsSaved(false);
  }, [gameState.currentQuestionIndex]);

  const startQuiz = (category: string | 'ALL') => {
      let questions = [];
      
      // 1. Filter by Category
      if (category === 'ALL') {
          questions = [...GRAMMAR_RULE_QUESTIONS];
      } else {
          questions = GRAMMAR_RULE_QUESTIONS.filter(q => q.category === category);
      }
      
      // 2. Sort (Shuffle or ID order)
      if (isShuffle) {
          questions.sort(() => 0.5 - Math.random());
      } else {
          questions.sort((a, b) => a.id - b.id);
      }

      // 3. Limit count
      if (qCount !== 'all') {
          questions = questions.slice(0, qCount);
      }
      
      if (questions.length === 0) {
          alert("問題が見つかりませんでした。");
          return;
      }

      setSessionQuestions(questions);
      setSelectedCategory(category);
      setGameState({
          currentQuestionIndex: 0,
          score: 0,
          isFinished: false,
          history: [],
      });
  };

  const handleAnswer = (choice: string) => {
    if (selectedAnswer || gameState.isFinished) return;

    setSelectedAnswer(choice);
    const isCorrect = choice === currentQuestion.correct;

    if (isCorrect) {
        setGameState(prev => ({ ...prev, score: prev.score + 1, history: [...prev.history, true] }));
    } else {
        setGameState(prev => ({ ...prev, history: [...prev.history, false] }));
    }
  };

  const handleNext = () => {
      if (gameState.currentQuestionIndex >= quizLength - 1) {
          setGameState(prev => ({ ...prev, isFinished: true }));
      } else {
          setGameState(prev => ({ ...prev, currentQuestionIndex: prev.currentQuestionIndex + 1 }));
          setSelectedAnswer(null);
      }
  };

  const handleRestart = () => {
    setSelectedCategory(null); // Go back to category selection
    setSelectedAnswer(null);
  };

  const handleSaveMistake = async () => {
      if (isSaved) return;
      
      const log: MistakeLog = {
          id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
          questionId: -1, 
          mistakeType: 'GRAMMAR',
          tags: ['ルールクイズ', currentQuestion.category],
          userMemo: `[${currentQuestion.category}] ${currentQuestion.question}\n正解: ${currentQuestion.correct}\n${currentQuestion.explanation}`,
          createdAt: Date.now(),
      };

      await saveMistake(log);
      setIsSaved(true);
  };

  // --- 1. Category Selection Screen ---
  if (!selectedCategory) {
      return (
          <div className="max-w-2xl mx-auto p-4 animate-fade-in">
              <div className="flex items-center justify-between mb-6">
                  <button onClick={onExit} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                      <ArrowLeft size={24} className="text-gray-500" strokeWidth={3} />
                  </button>
                  <h2 className="text-xl font-black text-orange-500 dark:text-orange-400">ルールクイズ</h2>
                  <div className="w-10"></div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-pop border-4 border-gray-900 dark:border-gray-700 p-6 sm:p-8 text-center">
                  <div className="flex justify-center mb-4">
                      <div className="bg-orange-100 dark:bg-orange-900/50 p-4 rounded-full text-orange-500">
                          <BookOpen size={48} strokeWidth={2.5} />
                      </div>
                  </div>
                  <h3 className="text-2xl font-black text-gray-800 dark:text-white mb-2">単元を選ぼう</h3>
                  <p className="text-gray-500 dark:text-gray-400 font-bold mb-6 text-sm">苦手な分野を集中特訓！</p>

                  {/* Settings Panel */}
                  <div className="mb-8 bg-gray-50 dark:bg-gray-700/30 p-4 rounded-2xl border-2 border-gray-100 dark:border-gray-600">
                      
                      {/* Question Count */}
                      <div className="mb-4">
                          <div className="flex items-center gap-2 mb-2">
                              <span className="text-xs font-black text-gray-400 uppercase tracking-widest">問題数</span>
                              <span className="h-px flex-1 bg-gray-200 dark:bg-gray-600"></span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                              {([5, 10, 15, 'all'] as const).map((val) => (
                                  <button
                                      key={val}
                                      onClick={() => setQCount(val)}
                                      className={`flex-1 min-w-[60px] py-2 rounded-xl font-bold text-sm border-2 transition-all active:scale-95 ${
                                          qCount === val
                                          ? 'bg-orange-500 text-white border-orange-600 shadow-sm'
                                          : 'bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400 border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'
                                      }`}
                                  >
                                      {val === 'all' ? '全問' : `${val}問`}
                                  </button>
                              ))}
                          </div>
                      </div>

                      {/* Shuffle Toggle */}
                      <div>
                          <div className="flex items-center gap-2 mb-2">
                              <span className="text-xs font-black text-gray-400 uppercase tracking-widest">出題順</span>
                              <span className="h-px flex-1 bg-gray-200 dark:bg-gray-600"></span>
                          </div>
                          <div className="flex bg-white dark:bg-gray-800 rounded-xl border-2 border-gray-200 dark:border-gray-600 p-1">
                              <button
                                  onClick={() => setIsShuffle(false)}
                                  className={`flex-1 py-2 rounded-lg font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 ${
                                      !isShuffle
                                      ? 'bg-gray-100 dark:bg-gray-600 text-gray-800 dark:text-white shadow-sm'
                                      : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
                                  }`}
                              >
                                  <ListOrdered size={16} />
                                  順番通り
                              </button>
                              <button
                                  onClick={() => setIsShuffle(true)}
                                  className={`flex-1 py-2 rounded-lg font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 ${
                                      isShuffle
                                      ? 'bg-orange-100 dark:bg-orange-900/50 text-orange-600 dark:text-orange-300 shadow-sm'
                                      : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
                                  }`}
                              >
                                  <Shuffle size={16} />
                                  シャッフル
                              </button>
                          </div>
                      </div>
                  </div>

                  {/* Categories Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                      {CATEGORIES.map((cat) => (
                          <button
                              key={cat}
                              onClick={() => startQuiz(cat)}
                              className="bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-600 rounded-xl p-3 font-bold text-gray-700 dark:text-gray-200 hover:border-orange-400 hover:bg-orange-50 dark:hover:bg-orange-900/20 dark:hover:border-orange-500 transition-all text-sm active:scale-95 shadow-sm"
                          >
                              {cat}
                          </button>
                      ))}
                  </div>

                  {/* Random ALL Button */}
                  <button
                      onClick={() => startQuiz('ALL')}
                      className="w-full bg-orange-500 text-white py-4 rounded-2xl font-black shadow-md border-b-4 border-orange-700 active:border-b-0 active:translate-y-1 transition-all flex items-center justify-center gap-2 hover:bg-orange-400"
                  >
                      {isShuffle ? <Shuffle size={20} strokeWidth={3} /> : <ListOrdered size={20} strokeWidth={3} />}
                      <span>全範囲から出題 ({qCount === 'all' ? '全問' : `${qCount}問`})</span>
                  </button>
              </div>
          </div>
      );
  }

  // --- 2. Result Screen ---
  if (gameState.isFinished) {
    const percentage = Math.round((gameState.score / quizLength) * 100);
    let message = "Keep Learning!";
    if (percentage === 100) message = "Rule Master!!";
    else if (percentage >= 80) message = "Excellent!";
    else if (percentage >= 50) message = "Good Job!";

    return (
      <div className="flex flex-col items-center justify-center p-8 max-w-md mx-auto bg-white dark:bg-gray-800 rounded-3xl shadow-pop border-4 border-gray-900 dark:border-gray-700 mt-10 transition-colors relative overflow-hidden animate-fade-in-up">
        <div className="absolute top-0 w-full h-4 bg-orange-400 border-b-2 border-gray-900"></div>
        
        <h2 className="text-4xl font-black text-gray-800 dark:text-white mb-2 mt-4">{message}</h2>
        <p className="text-orange-500 dark:text-orange-400 font-bold mb-4">
            {selectedCategory === 'ALL' ? '全範囲チャレンジ' : selectedCategory}
            <span className="text-gray-400 ml-2 text-sm">({isShuffle ? 'シャッフル' : '順番通り'})</span>
        </p>
        
        <div className="relative mb-6">
            <span className="text-8xl font-black text-orange-500 dark:text-orange-400 drop-shadow-md">
            {percentage}%
            </span>
        </div>

        <p className="text-gray-600 dark:text-gray-300 mb-8 font-bold text-lg bg-gray-100 dark:bg-gray-700 px-4 py-2 rounded-full">
          正解数: {gameState.score} / {quizLength}
        </p>
        <div className="flex flex-col gap-3 w-full">
            <button 
                onClick={handleRestart}
                className="flex items-center justify-center space-x-2 bg-orange-500 text-white py-4 rounded-2xl font-black border-b-4 border-orange-700 active:border-b-0 active:translate-y-1 transition-all"
            >
                <RotateCcw size={20} strokeWidth={3} />
                <span>他の単元を選ぶ</span>
            </button>
            <button 
                onClick={onExit}
                className="flex items-center justify-center space-x-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 py-4 rounded-2xl font-black border-b-4 border-gray-300 dark:border-gray-300 active:border-b-0 active:translate-y-1 transition-all"
            >
                <ArrowLeft size={20} strokeWidth={3} />
                <span>用語集に戻る</span>
            </button>
        </div>
      </div>
    );
  }

  if (!currentQuestion) return <div className="dark:text-white text-center p-10">読み込み中...</div>;

  const progress = ((gameState.currentQuestionIndex) / quizLength) * 100;

  // --- 3. Quiz Screen ---
  return (
    <div className="max-w-2xl mx-auto p-4 flex flex-col h-full animate-fade-in pb-20">
        {/* Header with Progress */}
        <div className="flex items-center justify-between mb-2">
             <button onClick={() => setSelectedCategory(null)} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                 <Layers size={24} className="text-gray-500" strokeWidth={2.5} />
             </button>
             <div className="flex flex-col items-end">
                 <span className="text-[10px] font-black text-orange-400 uppercase tracking-widest">{selectedCategory === 'ALL' ? 'RANDOM' : currentQuestion.category}</span>
                 <span className="font-black text-gray-700 dark:text-gray-300">Q.{gameState.currentQuestionIndex + 1} / {quizLength}</span>
             </div>
        </div>
        
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 mb-6 border-2 border-gray-900 dark:border-gray-500 overflow-hidden relative">
            <div className="absolute top-0 left-0 h-full bg-stripes opacity-20 w-full"></div>
            <div className="bg-orange-400 h-full rounded-r-full transition-all duration-300 border-r-2 border-gray-900" style={{ width: `${progress}%` }}></div>
        </div>

        {/* Question Card */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-pop border-4 border-gray-900 dark:border-gray-700 p-8 mb-6 text-center transition-colors relative min-h-[160px] flex flex-col items-center justify-center">
            <h2 className="text-lg md:text-2xl font-black text-gray-800 dark:text-gray-100 leading-relaxed text-left w-full">
                {currentQuestion.question}
            </h2>
        </div>

        {/* Choices */}
        <div className="grid grid-cols-1 gap-3 mb-6">
            {currentQuestion.choices.map((choice, idx) => {
                let btnClass = "bg-white dark:bg-gray-800 border-b-4 border-gray-200 dark:border-gray-700 hover:border-b-0 hover:translate-y-1 hover:bg-gray-50 dark:hover:bg-gray-700 border-x-2 border-t-2 border-gray-200";
                let textClass = "text-gray-700 dark:text-gray-200";
                
                if (selectedAnswer) {
                    if (choice === currentQuestion.correct) {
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
                        {selectedAnswer && choice === currentQuestion.correct && <CheckCircle size={24} className="text-white" />}
                        {selectedAnswer && choice === selectedAnswer && choice !== currentQuestion.correct && <XCircle size={24} className="text-white" />}
                    </button>
                );
            })}
        </div>

        {/* Explanation */}
        {selectedAnswer && (
            <div className="bg-orange-50 dark:bg-orange-900/30 border-2 border-orange-200 dark:border-orange-800 rounded-2xl p-5 mb-20 animate-fade-in-up">
                <h3 className="font-black text-orange-600 dark:text-orange-400 mb-2 flex items-center gap-2">
                    <CheckCircle size={20} /> 解説
                </h3>
                <div className="text-gray-700 dark:text-gray-300 leading-relaxed font-medium mb-4 whitespace-pre-line">
                    {currentQuestion.explanation}
                </div>
                
                {/* Save Mistake Button */}
                <button 
                    onClick={handleSaveMistake}
                    disabled={isSaved}
                    className={`w-full mb-4 py-2 rounded-xl font-bold flex items-center justify-center gap-2 border-2 transition-all ${
                        isSaved 
                        ? 'bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300 border-green-200 dark:border-green-800' 
                        : 'bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400 border-gray-200 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                >
                    {isSaved ? <CheckCircle size={18} /> : <Save size={18} />}
                    <span>{isSaved ? "弱点ノートに保存しました" : "弱点ノートに保存する"}</span>
                </button>

                <button 
                    onClick={handleNext}
                    className="w-full bg-orange-500 text-white py-3 rounded-xl font-bold active:scale-95 transition-all flex items-center justify-center gap-2 shadow-sm border-b-4 border-orange-700 active:border-b-0 active:translate-y-1"
                >
                    <span>{gameState.currentQuestionIndex >= quizLength - 1 ? "結果を見る" : "次へ"}</span>
                    <ArrowRight size={20} />
                </button>
            </div>
        )}
        
        <style>{`
            .bg-stripes {
                background-image: linear-gradient(45deg, rgba(255, 255, 255, 0.15) 25%, transparent 25%, transparent 50%, rgba(255, 255, 255, 0.15) 50%, rgba(255, 255, 255, 0.15) 75%, transparent 75%, transparent);
                background-size: 1rem 1rem;
            }
        `}</style>
    </div>
  );
};

export default GrammarRuleQuiz;
