
import React, { useState, useMemo, useEffect } from 'react';
import { Search, ChevronLeft, GraduationCap, ChevronDown, BookOpen } from 'lucide-react';
import { GRAMMAR_TERMS } from '../grammarTerms';

interface GrammarTermsProps {
    onBack: () => void;
    onStartQuiz: () => void;
    onStartRuleQuiz: () => void; // Added prop
}

const GrammarTerms: React.FC<GrammarTermsProps> = ({ onBack, onStartQuiz, onStartRuleQuiz }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [visibleCount, setVisibleCount] = useState(10);

    // Reset visible count when search term changes
    useEffect(() => {
        setVisibleCount(10);
    }, [searchTerm]);

    const filteredTerms = useMemo(() => {
        if (!searchTerm) return GRAMMAR_TERMS;
        const lowerTerm = searchTerm.toLowerCase();
        return GRAMMAR_TERMS.filter(item => 
            item.term.toLowerCase().includes(lowerTerm) || 
            item.description.toLowerCase().includes(lowerTerm)
        );
    }, [searchTerm]);

    const displayTerms = filteredTerms.slice(0, visibleCount);
    const hasMore = filteredTerms.length > visibleCount;

    const handleLoadMore = () => {
        setVisibleCount(prev => prev + 5);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            {/* Header */}
            <div className="sticky top-0 z-30 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md pb-4 pt-2 -mx-4 px-4 border-b-2 border-gray-100 dark:border-gray-800">
                <div className="flex flex-col gap-4 mb-2">
                    <div className="flex items-center justify-between">
                        <button 
                            onClick={onBack}
                            className="flex items-center space-x-2 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 px-4 py-2 rounded-full font-bold hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                        >
                            <ChevronLeft size={20} strokeWidth={3} />
                            <span>BACK</span>
                        </button>
                        <h2 className="text-xl font-black text-teal-600 dark:text-teal-400 tracking-tight">文法用語集</h2>
                        <div className="w-20"></div> {/* Spacer for center alignment */}
                    </div>

                    {/* Quiz Buttons */}
                    <div className="grid grid-cols-2 gap-3">
                        <button 
                            onClick={onStartQuiz}
                            className="flex items-center justify-center space-x-2 bg-pink-500 text-white px-3 py-3 rounded-2xl font-bold shadow-pop border-b-4 border-pink-700 active:border-b-0 active:translate-y-1 transition-all"
                        >
                            <GraduationCap size={20} strokeWidth={2.5} />
                            <span className="text-sm">用語クイズ</span>
                        </button>
                        <button 
                            onClick={onStartRuleQuiz}
                            className="flex items-center justify-center space-x-2 bg-orange-500 text-white px-3 py-3 rounded-2xl font-bold shadow-pop border-b-4 border-orange-700 active:border-b-0 active:translate-y-1 transition-all"
                        >
                            <BookOpen size={20} strokeWidth={2.5} />
                            <span className="text-sm">ルールクイズ</span>
                        </button>
                    </div>
                </div>

                {/* Search Bar - Pop Style */}
                <div className="relative mt-2">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Search size={20} className="text-teal-500" strokeWidth={3} />
                    </div>
                    <input 
                        type="text" 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="用語や解説を検索..."
                        className="w-full pl-12 pr-4 py-3 bg-teal-50 dark:bg-gray-800 border-4 border-teal-100 dark:border-gray-700 rounded-2xl focus:border-teal-400 outline-none transition-all text-gray-800 dark:text-gray-100 placeholder-teal-300 font-bold"
                    />
                </div>
            </div>

            {/* List - Sticky Notes Style */}
            <div className="grid grid-cols-1 gap-4 pb-4">
                {filteredTerms.length === 0 ? (
                    <div className="text-center py-20 text-gray-400 dark:text-gray-500 font-bold bg-white dark:bg-gray-800 rounded-3xl border-2 border-dashed border-gray-200 dark:border-gray-700">
                        該当する用語は見つかりませんでした。
                    </div>
                ) : (
                    displayTerms.map((item, index) => (
                        <div key={item.id} className={`bg-white dark:bg-gray-800 p-6 rounded-tr-3xl rounded-bl-3xl rounded-tl-lg rounded-br-lg shadow-sm border-l-8 hover:-translate-y-1 hover:shadow-md transition-all group ${
                            index % 3 === 0 ? 'border-teal-400' : index % 3 === 1 ? 'border-pink-400' : 'border-yellow-400'
                        }`}>
                            <div className="flex items-start justify-between mb-3">
                                <h3 className={`text-xl font-black group-hover:underline decoration-4 underline-offset-4 ${
                                    index % 3 === 0 ? 'text-teal-600 dark:text-teal-400 decoration-teal-200' : index % 3 === 1 ? 'text-pink-600 dark:text-pink-400 decoration-pink-200' : 'text-yellow-600 dark:text-yellow-400 decoration-yellow-200'
                                }`}>
                                    {item.term}
                                </h3>
                                <span className="text-[10px] font-black text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full">NO.{item.id}</span>
                            </div>
                            <p className="text-gray-600 dark:text-gray-300 leading-relaxed font-medium">
                                {item.description}
                            </p>
                        </div>
                    ))
                )}
            </div>

            {/* Load More Button */}
            {hasMore && (
                <div className="flex justify-center pb-10">
                    <button 
                        onClick={handleLoadMore}
                        className="flex items-center gap-2 bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400 px-6 py-3 rounded-full font-bold shadow-sm border-2 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all active:scale-95"
                    >
                        <ChevronDown size={20} strokeWidth={3} />
                        <span>続きを見る ({filteredTerms.length - displayTerms.length})</span>
                    </button>
                </div>
            )}
        </div>
    );
};

export default GrammarTerms;
