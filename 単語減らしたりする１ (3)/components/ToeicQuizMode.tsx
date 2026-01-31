
import React, { useState, useEffect, useMemo } from 'react';
import { CheckCircle, XCircle, RotateCcw, ArrowLeft, ArrowRight, Briefcase, Settings, List as ListIcon, Maximize, Shuffle, Bookmark, PlayCircle, Save, Tag, PenTool, ChevronDown, ChevronUp } from 'lucide-react';
import { TOEIC_QUESTIONS, ToeicQuestion } from '../toeicQuestions';
import { GRAMMAR_TERMS } from '../grammarTerms';
import { saveMistake } from '../services/db';
import { MistakeLog } from '../types';

interface ToeicQuizModeProps {
  onExit: () => void;
  checkedIds: Set<number>;
  onToggleCheck: (id: number) => void;
  isReviewMode: boolean;
  fixedQuestionIds?: number[];
}

type DisplayType = 'card' | 'list';
type QuestionCount = 1 | 3 | 5 | 10 | 'all';

// --- Helper Logic for Tag Analysis ---
const analyzeAndSuggestTags = (question: ToeicQuestion): string[] => {
    const suggestions: string[] = [];
    
    // 1. Correct Answer Tag
    suggestions.push(question.correct);

    // 2. Grammar Terms Analysis
    const explanation = question.explanation;
    GRAMMAR_TERMS.forEach(termObj => {
        const cleanTerm = termObj.term.replace(/[\(（].*?[\)）]/g, '').trim();
        if (cleanTerm.length > 1 && explanation.includes(cleanTerm)) {
            suggestions.push(cleanTerm);
        }
    });

    // 3. Special Keywords
    const keywords = ["品詞", "時制", "関係詞", "前置詞", "接続詞", "受動態", "仮定法", "比較", "不定詞", "動名詞", "分詞", "語彙", "熟語", "コロケーション"];
    keywords.forEach(kw => {
        if (explanation.includes(kw) && !suggestions.includes(kw)) {
            suggestions.push(kw);
        }
    });

    return Array.from(new Set(suggestions));
};

// --- Sub-Component: Mistake Recorder Panel ---
// Handles the UI and logic for recording a mistake for a single question
const MistakeRecorder: React.FC<{ question: ToeicQuestion; isWrong: boolean }> = ({ question, isWrong }) => {
    const [mistakeType, setMistakeType] = useState<MistakeLog['mistakeType'] | null>(null);
    const [suggestedTags, setSuggestedTags] = useState<string[]>([]);
    const [selectedTags, setSelectedTags] = useState<Set<string>>(new Set());
    const [userMemo, setUserMemo] = useState('');
    const [isSaved, setIsSaved] = useState(false);
    const [isOpen, setIsOpen] = useState(isWrong); // Auto-open if wrong

    useEffect(() => {
        if (isOpen && suggestedTags.length === 0) {
            setSuggestedTags(analyzeAndSuggestTags(question));
        }
    }, [isOpen, question]);

    const toggleTag = (tag: string) => {
        const newTags = new Set(selectedTags);
        if (newTags.has(tag)) newTags.delete(tag);
        else newTags.add(tag);
        setSelectedTags(newTags);
    };

    const handleSave = async () => {
        if (!mistakeType) return;
        
        const log: MistakeLog = {
            id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
            questionId: question.id,
            mistakeType: mistakeType,
            tags: Array.from(selectedTags),
            userMemo: userMemo,
            createdAt: Date.now(),
        };

        await saveMistake(log);
        setIsSaved(true);
    };

    if (isSaved) {
        return (
            <div className="mt-4 p-3 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-xl text-center animate-fade-in">
                <span className="text-green-600 dark:text-green-400 font-bold flex items-center justify-center gap-2">
                    <CheckCircle size={18} /> 弱点ノートに保存しました
                </span>
            </div>
        );
    }

    if (!isOpen) {
        return (
            <button 
                onClick={() => setIsOpen(true)}
                className="mt-4 w-full py-2 flex items-center justify-center gap-2 text-sm font-bold text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors border-2 border-transparent hover:border-gray-300 dark:hover:border-gray-600"
            >
                <PenTool size={16} />
                <span>弱点として記録する</span>
                <ChevronDown size={16} />
            </button>
        );
    }

    return (
        <div className="mt-4 bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-700 rounded-2xl p-4 animate-fade-in-up">
            <div className="flex items-center justify-between mb-4">
                <h4 className="font-black text-gray-600 dark:text-gray-300 flex items-center gap-2 text-sm">
                    <PenTool size={16} />
                    <span>分析・記録</span>
                </h4>
                <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-600">
                    <ChevronUp size={18} />
                </button>
            </div>

            <div className="space-y-4">
                {/* 1. Main Reason */}
                <div>
                    <p className="text-[10px] font-bold text-gray-400 mb-2 uppercase tracking-wide">ミスの原因</p>
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                        {[
                            { id: 'VOCAB', label: '単語', color: 'bg-red-100 text-red-600 border-red-200 dark:bg-red-900/30 dark:border-red-800 dark:text-red-300' },
                            { id: 'GRAMMAR', label: '文法', color: 'bg-blue-100 text-blue-600 border-blue-200 dark:bg-blue-900/30 dark:border-blue-800 dark:text-blue-300' },
                            { id: 'READING', label: '読解', color: 'bg-yellow-100 text-yellow-600 border-yellow-200 dark:bg-yellow-900/30 dark:border-yellow-800 dark:text-yellow-300' },
                            { id: 'TIME', label: '時間', color: 'bg-purple-100 text-purple-600 border-purple-200 dark:bg-purple-900/30 dark:border-purple-800 dark:text-purple-300' },
                            { id: 'OTHER', label: 'その他', color: 'bg-gray-100 text-gray-600 border-gray-200 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-300' }
                        ].map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setMistakeType(item.id as any)}
                                className={`px-2 py-2 rounded-lg font-bold text-xs border-2 transition-all ${
                                    mistakeType === item.id 
                                    ? 'bg-gray-800 text-white border-gray-900 dark:bg-white dark:text-gray-900 dark:border-white ring-2 ring-offset-1 ring-gray-300 dark:ring-gray-600' 
                                    : `${item.color} hover:opacity-80`
                                }`}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* 2. Suggested Tags */}
                {suggestedTags.length > 0 && (
                    <div>
                        <p className="text-[10px] font-bold text-gray-400 mb-2 uppercase tracking-wide">関連タグ (タップで追加)</p>
                        <div className="flex flex-wrap gap-2">
                            {suggestedTags.map(tag => (
                                <button
                                    key={tag}
                                    onClick={() => toggleTag(tag)}
                                    className={`px-3 py-1.5 rounded-full text-xs border font-medium flex items-center gap-1 transition-all ${
                                        selectedTags.has(tag)
                                        ? 'bg-sky-500 text-white border-sky-600 shadow-sm'
                                        : 'bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:bg-gray-100'
                                    }`}
                                >
                                    <Tag size={12} />
                                    {tag}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* 3. Memo & Save */}
                <div className="flex flex-col sm:flex-row gap-2">
                    <input 
                        type="text" 
                        placeholder="ひとことメモ..." 
                        value={userMemo}
                        onChange={(e) => setUserMemo(e.target.value)}
                        className="flex-1 bg-gray-50 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-xl px-3 py-3 text-sm outline-none focus:border-sky-400 transition-colors"
                    />
                    <button 
                        onClick={handleSave}
                        disabled={!mistakeType}
                        className="bg-gray-800 dark:bg-gray-700 text-white px-6 py-3 rounded-xl font-bold text-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-sm active:scale-95 transition-all"
                    >
                        <Save size={16} />
                        保存
                    </button>
                </div>
            </div>
        </div>
    );
};


const ToeicQuizMode: React.FC<ToeicQuizModeProps> = ({ onExit, checkedIds, onToggleCheck, isReviewMode, fixedQuestionIds }) => {
  // Phase 1: Setup
  const [isSetupDone, setIsSetupDone] = useState(false);
  const [qCount, setQCount] = useState<QuestionCount>(5);
  const [displayType, setDisplayType] = useState<DisplayType>('card');
  const [isShuffle, setIsShuffle] = useState(false);

  // Phase 2: Quiz
  const [activeQuestions, setActiveQuestions] = useState<ToeicQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  
  // Card Mode State
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswerChecked, setIsAnswerChecked] = useState(false);

  // List Mode State
  const [listAnswers, setListAnswers] = useState<{[key: number]: string}>({});

  // Auto-start if fixedQuestionIds are provided
  useEffect(() => {
      if (fixedQuestionIds && fixedQuestionIds.length > 0) {
          const questions = TOEIC_QUESTIONS.filter(q => fixedQuestionIds.includes(q.id));
          setActiveQuestions(questions);
          setIsSetupDone(true);
          resetQuizState();
      }
  }, [fixedQuestionIds]);

  // Initialize Quiz (From Setup)
  const startQuiz = () => {
    let source = TOEIC_QUESTIONS;
    
    if (isReviewMode) {
        source = TOEIC_QUESTIONS.filter(q => checkedIds.has(q.id));
        if (source.length === 0) {
            alert("復習する問題がありません。");
            return;
        }
    }

    let questions = [...source];
    if (isShuffle) {
        questions.sort(() => Math.random() - 0.5);
    } else {
        questions.sort((a, b) => a.id - b.id);
    }

    if (qCount !== 'all' && !isReviewMode) {
        questions = questions.slice(0, qCount as number);
    }

    setActiveQuestions(questions);
    setIsSetupDone(true);
    resetQuizState();
  };

  const resetQuizState = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setIsFinished(false);
    setSelectedAnswer(null);
    setIsAnswerChecked(false);
    setListAnswers({});
  };

  const handleCardAnswer = (choice: string) => {
    if (selectedAnswer) return;
    const currentQ = activeQuestions[currentQuestionIndex];
    setSelectedAnswer(choice);
    setIsAnswerChecked(true);
    if (choice === currentQ.correct) {
        setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex >= activeQuestions.length - 1) {
      setIsFinished(true);
    } else {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswerChecked(false);
    }
  };

  const handleListAnswer = (qId: number, choice: string, correct: string) => {
      setListAnswers(prev => ({ ...prev, [qId]: choice }));
      if (choice === correct) {
          setScore(prev => prev + 1);
      }
  };

  // --- Render Components ---

  // 1. Setup Screen
  if (!isSetupDone) {
      return (
          <div className="max-w-md mx-auto p-6 bg-white dark:bg-gray-800 rounded-3xl shadow-pop border-4 border-gray-900 dark:border-gray-700 mt-4 sm:mt-10 animate-fade-in">
              <div className="flex items-center justify-center mb-6">
                  <div className="bg-sky-100 dark:bg-sky-900/50 p-4 rounded-full text-sky-500">
                      <Settings size={40} />
                  </div>
              </div>
              <h2 className="text-2xl font-black text-center text-gray-800 dark:text-white mb-8">
                  {isReviewMode ? "復習モード設定" : fixedQuestionIds ? "弱点克服モード" : "クイズ設定"}
              </h2>

              {!isReviewMode && !fixedQuestionIds && (
                  <div className="mb-6">
                      <label className="block text-sm font-bold text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wider">問題数</label>
                      <div className="flex flex-wrap gap-2">
                          {[1, 3, 5, 10, 'all'].map((val) => (
                              <button
                                key={val}
                                onClick={() => setQCount(val as QuestionCount)}
                                className={`px-4 py-2 rounded-xl font-bold border-2 transition-all ${
                                    qCount === val 
                                    ? 'bg-sky-500 text-white border-sky-600 shadow-sm' 
                                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 border-transparent hover:bg-gray-200 dark:hover:bg-gray-600'
                                }`}
                              >
                                  {val === 'all' ? '全問' : `${val}問`}
                              </button>
                          ))}
                      </div>
                  </div>
              )}

              <div className="mb-6">
                  <label className="block text-sm font-bold text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wider">表示モード</label>
                  <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => setDisplayType('card')}
                        className={`p-3 rounded-xl font-bold border-2 flex items-center justify-center gap-2 transition-all ${
                            displayType === 'card'
                            ? 'bg-sky-100 dark:bg-sky-900/40 text-sky-600 dark:text-sky-300 border-sky-500'
                            : 'bg-white dark:bg-gray-800 text-gray-500 border-gray-200 dark:border-gray-600'
                        }`}
                      >
                          <Maximize size={20} />
                          <span>1問ずつ</span>
                      </button>
                      <button
                        onClick={() => setDisplayType('list')}
                        className={`p-3 rounded-xl font-bold border-2 flex items-center justify-center gap-2 transition-all ${
                            displayType === 'list'
                            ? 'bg-sky-100 dark:bg-sky-900/40 text-sky-600 dark:text-sky-300 border-sky-500'
                            : 'bg-white dark:bg-gray-800 text-gray-500 border-gray-200 dark:border-gray-600'
                        }`}
                      >
                          <ListIcon size={20} />
                          <span>一括表示</span>
                      </button>
                  </div>
              </div>

              {!isReviewMode && !fixedQuestionIds && (
                  <div className="mb-8">
                      <button
                        onClick={() => setIsShuffle(!isShuffle)}
                        className={`w-full p-4 rounded-xl font-bold border-2 flex items-center justify-between transition-all ${
                            isShuffle
                            ? 'bg-orange-50 dark:bg-orange-900/20 border-orange-400 text-orange-600 dark:text-orange-400'
                            : 'bg-gray-50 dark:bg-gray-700/50 border-gray-200 dark:border-gray-600 text-gray-500'
                        }`}
                      >
                          <div className="flex items-center gap-2">
                              <Shuffle size={20} />
                              <span>シャッフル出題</span>
                          </div>
                          <div className={`w-12 h-6 rounded-full p-1 transition-colors ${isShuffle ? 'bg-orange-500' : 'bg-gray-300 dark:bg-gray-600'}`}>
                              <div className={`bg-white w-4 h-4 rounded-full shadow-sm transform transition-transform ${isShuffle ? 'translate-x-6' : 'translate-x-0'}`}></div>
                          </div>
                      </button>
                  </div>
              )}

              <div className="flex flex-col gap-3">
                  <button 
                    onClick={startQuiz}
                    className="w-full bg-sky-500 text-white py-4 rounded-2xl font-black text-xl shadow-pop border-b-4 border-sky-700 active:border-b-0 active:translate-y-1 transition-all"
                  >
                      START
                  </button>
                  <button 
                    onClick={onExit}
                    className="w-full bg-transparent text-gray-500 dark:text-gray-400 font-bold py-2 hover:underline"
                  >
                      戻る
                  </button>
              </div>
          </div>
      );
  }

  // 2. Result Screen
  if (isFinished) {
    const percentage = Math.round((score / activeQuestions.length) * 100);
    return (
      <div className="flex flex-col items-center justify-center p-8 max-w-md mx-auto bg-white dark:bg-gray-800 rounded-3xl shadow-pop border-4 border-gray-900 dark:border-gray-700 mt-10 transition-colors relative overflow-hidden animate-fade-in-up">
        <div className="absolute top-0 w-full h-4 bg-sky-400 border-b-2 border-gray-900"></div>
        <h2 className="text-4xl font-black text-gray-800 dark:text-white mb-2 mt-4 text-center">Result</h2>
        <div className="relative mb-6">
            <span className="text-8xl font-black text-sky-500 dark:text-sky-400 drop-shadow-md">
            {score}/{activeQuestions.length}
            </span>
        </div>
        <div className="flex flex-col gap-3 w-full">
            <button 
                onClick={() => setIsSetupDone(false)}
                className="flex items-center justify-center space-x-2 bg-sky-500 text-white py-4 rounded-2xl font-black border-b-4 border-sky-700 active:border-b-0 active:translate-y-1 transition-all"
            >
                <RotateCcw size={20} strokeWidth={3} />
                <span>もう一度</span>
            </button>
            <button 
                onClick={onExit}
                className="flex items-center justify-center space-x-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 py-4 rounded-2xl font-black border-b-4 border-gray-300 dark:border-gray-900 active:border-b-0 active:translate-y-1 transition-all"
            >
                <ArrowLeft size={20} strokeWidth={3} />
                <span>戻る</span>
            </button>
        </div>
      </div>
    );
  }

  // 3. List Mode (Enhanced)
  if (displayType === 'list') {
      return (
          <div className="max-w-3xl mx-auto space-y-6 pb-20 animate-fade-in px-2">
              <div className="flex items-center justify-between bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 sticky top-4 z-20">
                  <h2 className="font-black text-gray-700 dark:text-gray-200 flex items-center gap-2 text-sm sm:text-base">
                      <ListIcon size={20} />
                      <span>{activeQuestions.length} QUESTIONS</span>
                  </h2>
                  <div className="text-sky-500 font-bold text-sm sm:text-base">Score: {score}</div>
              </div>
              
              {activeQuestions.map((q, idx) => (
                  <div key={q.id} className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border-2 border-gray-200 dark:border-gray-700 p-4 sm:p-6 transition-colors">
                      <div className="flex justify-between items-start mb-4">
                          <h3 className="font-bold text-gray-800 dark:text-white text-base sm:text-lg leading-relaxed">
                              <span className="text-sky-500 mr-2">Q.{idx + 1}</span>
                              {q.question}
                          </h3>
                          <button 
                            onClick={() => onToggleCheck(q.id)}
                            className="text-gray-300 hover:text-yellow-400 transition-colors"
                          >
                              <Bookmark size={24} fill={checkedIds.has(q.id) ? "currentColor" : "none"} className={checkedIds.has(q.id) ? "text-yellow-400" : ""} />
                          </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 mb-4">
                          {q.choices.map(c => {
                              const isSelected = listAnswers[q.id] === c;
                              const isCorrect = c === q.correct;
                              const showResult = listAnswers[q.id] != null;
                              
                              let btnClass = "bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-200";
                              
                              if (showResult) {
                                  if (isCorrect) {
                                      btnClass = "bg-green-100 border-green-500 text-green-800 font-bold";
                                  } else if (isSelected && !isCorrect) {
                                      btnClass = "bg-red-100 border-red-500 text-red-800 opacity-60";
                                  } else {
                                      btnClass = "opacity-50";
                                  }
                              } else {
                                  btnClass = "hover:bg-gray-100 dark:hover:bg-gray-600 active:scale-[0.98]";
                              }

                              return (
                                  <button 
                                    key={c} 
                                    onClick={() => !listAnswers[q.id] && handleListAnswer(q.id, c, q.correct)} 
                                    disabled={showResult}
                                    className={`p-3 sm:p-4 rounded-xl border-2 text-left transition-all ${btnClass} text-sm sm:text-base`}
                                  >
                                      {c}
                                      {showResult && isCorrect && <CheckCircle size={16} className="inline ml-2 text-green-600" />}
                                  </button>
                              );
                          })}
                      </div>

                      {/* Explanation & Mistake Recorder for List View */}
                      {listAnswers[q.id] && (
                          <div className="mt-4 pt-4 border-t-2 border-gray-100 dark:border-gray-700 animate-fade-in">
                              <div className="bg-sky-50 dark:bg-sky-900/20 p-4 rounded-xl text-sm text-gray-700 dark:text-gray-300 leading-relaxed mb-2">
                                  <span className="font-bold block mb-1 text-sky-600 dark:text-sky-400">解説</span>
                                  {q.explanation}
                              </div>
                              
                              {/* Integrated Mistake Recorder */}
                              <MistakeRecorder 
                                question={q} 
                                isWrong={listAnswers[q.id] !== q.correct}
                              />
                          </div>
                      )}
                  </div>
              ))}
              <div className="text-center pt-6">
                  <button 
                    onClick={() => setIsFinished(true)} 
                    className="w-full sm:w-auto bg-sky-500 text-white px-10 py-4 rounded-full font-bold shadow-pop hover:bg-sky-600 transition-all text-lg"
                  >
                      終了する
                  </button>
              </div>
          </div>
      );
  }

  // 4. Card Mode (Standard)
  const currentQ = activeQuestions[currentQuestionIndex];
  const isChecked = checkedIds.has(currentQ.id);
  const progress = ((currentQuestionIndex) / activeQuestions.length) * 100;

  return (
    <div className="max-w-2xl mx-auto p-4 flex flex-col h-full animate-fade-in pb-20">
        {/* Header */}
        <div className="flex items-center justify-between mb-2">
             <div className="font-black text-sky-600 dark:text-sky-400 text-lg">
                 Q.{currentQ.id} <span className="text-sm text-gray-400 font-normal ml-1">(No.{currentQuestionIndex + 1}/{activeQuestions.length})</span>
             </div>
             <button 
                onClick={() => onToggleCheck(currentQ.id)}
                className={`flex items-center gap-1 px-3 py-1 rounded-full border-2 font-bold text-xs transition-all ${
                    isChecked 
                    ? 'bg-yellow-100 border-yellow-300 text-yellow-700' 
                    : 'bg-white border-gray-200 text-gray-400 hover:border-gray-400'
                }`}
             >
                 <Bookmark size={14} fill={isChecked ? "currentColor" : "none"} />
                 {isChecked ? "復習リスト" : "あとで"}
             </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-5 mb-6 border-2 border-gray-900 dark:border-gray-500 overflow-hidden relative">
            <div className="absolute top-0 left-0 h-full bg-stripes opacity-20 w-full"></div>
            <div className="bg-sky-400 h-full rounded-r-full transition-all duration-300 border-r-2 border-gray-900" style={{ width: `${progress}%` }}></div>
        </div>

        {/* Question Card */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-pop border-4 border-gray-900 dark:border-gray-700 p-6 sm:p-8 mb-6 text-center transition-colors relative">
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 dark:text-white mt-2 leading-relaxed text-left">
              {currentQ.question}
            </h2>
        </div>

        {/* Choices */}
        <div className="grid grid-cols-1 gap-3 mb-6">
            {currentQ.choices.map((choice, idx) => {
                let btnClass = "bg-white dark:bg-gray-800 border-b-4 border-gray-200 dark:border-gray-700 hover:border-b-0 hover:translate-y-1 hover:bg-gray-50 dark:hover:bg-gray-700 border-x-2 border-t-2 border-gray-200";
                let textClass = "text-gray-700 dark:text-gray-200";
                
                if (selectedAnswer) {
                    if (choice === currentQ.correct) {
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
                        onClick={() => handleCardAnswer(choice)}
                        disabled={selectedAnswer !== null}
                        className={`p-4 sm:p-5 rounded-2xl text-base sm:text-lg font-bold text-left flex items-center justify-between ${btnClass} ${textClass}`}
                    >
                        <span>{choice}</span>
                        {selectedAnswer && choice === currentQ.correct && <CheckCircle size={24} className="text-white" />}
                        {selectedAnswer && choice === selectedAnswer && choice !== currentQ.correct && <XCircle size={24} className="text-white" />}
                    </button>
                );
            })}
        </div>

        {/* Explanation & Mistake Clinic */}
        {isAnswerChecked && (
            <div className="bg-sky-50 dark:bg-gray-800 rounded-2xl border-2 border-sky-200 dark:border-sky-900 overflow-hidden animate-fade-in-up mb-20">
                <div className="p-6">
                    <div className="flex items-start gap-3 mb-4">
                        <div className="bg-sky-100 dark:bg-sky-900 p-2 rounded-full text-sky-600 dark:text-sky-300 shrink-0">
                            <Briefcase size={24} />
                        </div>
                        <div>
                            <h3 className="font-black text-gray-800 dark:text-white text-lg mb-1">解説</h3>
                            <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed text-sm sm:text-base">
                                {currentQ.explanation}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Replaced with Component */}
                <div className="bg-white dark:bg-gray-900 border-t-2 border-sky-100 dark:border-gray-700 p-4">
                    <MistakeRecorder 
                        question={currentQ} 
                        isWrong={selectedAnswer !== currentQ.correct} 
                    />
                </div>

                <button 
                    onClick={handleNext}
                    className="w-full bg-sky-500 text-white py-4 font-bold active:bg-sky-600 transition-all flex items-center justify-center gap-2 border-t-2 border-sky-600"
                >
                    <span>{currentQuestionIndex >= activeQuestions.length - 1 ? "結果を見る" : "次へ進む"}</span>
                    <ArrowRight size={20} strokeWidth={3} />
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

export default ToeicQuizMode;
