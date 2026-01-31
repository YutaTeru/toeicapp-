
import React, { useState, useEffect, useMemo } from 'react';
import { MistakeLog } from '../types';
import { getAllMistakes, deleteMistake } from '../services/db';
import { TOEIC_QUESTIONS } from '../toeicQuestions';
import { ArrowLeft, Trash2, RefreshCw, Filter, AlertTriangle, BookOpen, Clock, AlertCircle, HelpCircle } from 'lucide-react';

interface MistakeClinicProps {
  onBack: () => void;
  onReview: (questionIds: number[]) => void;
}

const MistakeClinic: React.FC<MistakeClinicProps> = ({ onBack, onReview }) => {
  const [logs, setLogs] = useState<MistakeLog[]>([]);
  const [filterType, setFilterType] = useState<string | 'ALL'>('ALL');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = async () => {
    setIsLoading(true);
    const data = await getAllMistakes();
    setLogs(data);
    setIsLoading(false);
  };

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("この記録を削除しますか？")) {
      await deleteMistake(id);
      setLogs(prev => prev.filter(log => log.id !== id));
    }
  };

  const filteredLogs = useMemo(() => {
    if (filterType === 'ALL') return logs;
    return logs.filter(log => log.mistakeType === filterType);
  }, [logs, filterType]);

  const uniqueTags = useMemo(() => {
      const allTags = new Set<string>();
      logs.forEach(log => log.tags.forEach(t => allTags.add(t)));
      return Array.from(allTags);
  }, [logs]);

  const handleStartReview = () => {
      if (filteredLogs.length === 0) return;
      const qIds = filteredLogs.map(log => log.questionId);
      // Remove duplicates
      const uniqueQIds = Array.from(new Set(qIds));
      onReview(uniqueQIds);
  };

  const getTypeIcon = (type: string) => {
      switch (type) {
          case 'VOCAB': return <BookOpen size={16} />;
          case 'GRAMMAR': return <AlertTriangle size={16} />;
          case 'READING': return <AlertCircle size={16} />;
          case 'TIME': return <Clock size={16} />;
          default: return <HelpCircle size={16} />;
      }
  };

  const getTypeLabel = (type: string) => {
      switch (type) {
          case 'VOCAB': return '単語';
          case 'GRAMMAR': return '文法';
          case 'READING': return '読解';
          case 'TIME': return '時間';
          default: return 'その他';
      }
  };

  const getTypeColor = (type: string) => {
      switch (type) {
          case 'VOCAB': return 'bg-red-100 text-red-600 border-red-200';
          case 'GRAMMAR': return 'bg-blue-100 text-blue-600 border-blue-200';
          case 'READING': return 'bg-yellow-100 text-yellow-600 border-yellow-200';
          case 'TIME': return 'bg-purple-100 text-purple-600 border-purple-200';
          default: return 'bg-gray-100 text-gray-600 border-gray-200';
      }
  };

  // Calculate stats
  const stats = useMemo(() => {
      const counts: {[key: string]: number} = { VOCAB: 0, GRAMMAR: 0, READING: 0, TIME: 0, OTHER: 0 };
      logs.forEach(log => {
          if (counts[log.mistakeType] !== undefined) counts[log.mistakeType]++;
          else counts['OTHER']++;
      });
      return counts;
  }, [logs]);

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 sticky top-0 z-20 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md p-4 -mx-4 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-3">
            <button 
                onClick={onBack}
                className="bg-gray-100 dark:bg-gray-800 p-2 rounded-full hover:bg-gray-200 transition-colors"
            >
                <ArrowLeft size={24} className="text-gray-600 dark:text-gray-300" />
            </button>
            <h1 className="text-2xl font-black text-gray-800 dark:text-white">弱点ノート</h1>
        </div>
        
        {filteredLogs.length > 0 && (
            <button 
                onClick={handleStartReview}
                className="bg-sky-500 text-white px-6 py-2 rounded-full font-bold shadow-pop border-b-4 border-sky-700 active:border-b-0 active:translate-y-1 transition-all flex items-center gap-2"
            >
                <RefreshCw size={20} />
                <span>このリストを復習 ({filteredLogs.length})</span>
            </button>
        )}
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
          {Object.entries(stats).map(([key, count]) => (
              <div key={key} 
                   onClick={() => setFilterType(filterType === key ? 'ALL' : key)}
                   className={`p-3 rounded-xl border-2 cursor-pointer transition-all ${filterType === key ? 'ring-2 ring-offset-2 ring-sky-400' : 'opacity-70 hover:opacity-100'} ${getTypeColor(key)}`}
              >
                  <div className="flex items-center justify-between">
                      <span className="text-xs font-bold flex items-center gap-1">
                          {getTypeIcon(key)} {getTypeLabel(key)}
                      </span>
                      <span className="text-xl font-black">{count}</span>
                  </div>
              </div>
          ))}
      </div>

      {/* List */}
      <div className="space-y-4">
          {isLoading ? (
              <div className="text-center py-20 text-gray-400">Loading...</div>
          ) : filteredLogs.length === 0 ? (
              <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-3xl border-2 border-dashed border-gray-200 dark:border-gray-700">
                  <p className="text-gray-400 font-bold">記録はありません</p>
                  <p className="text-sm text-gray-300 mt-2">クイズの解説画面から弱点を登録しよう！</p>
              </div>
          ) : (
              filteredLogs.map(log => {
                  const question = TOEIC_QUESTIONS.find(q => q.id === log.questionId);
                  if (!question) return null;

                  return (
                      <div key={log.id} className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 hover:border-sky-300 dark:hover:border-sky-700 transition-colors group">
                          <div className="flex justify-between items-start mb-3">
                              <div className="flex flex-wrap items-center gap-2">
                                  <span className={`px-2 py-1 rounded-md text-xs font-bold flex items-center gap-1 ${getTypeColor(log.mistakeType)}`}>
                                      {getTypeIcon(log.mistakeType)} {getTypeLabel(log.mistakeType)}
                                  </span>
                                  <span className="text-xs text-gray-400 font-mono">
                                      {new Date(log.createdAt).toLocaleDateString()}
                                  </span>
                              </div>
                              <button 
                                  onClick={(e) => handleDelete(log.id, e)}
                                  className="text-gray-300 hover:text-red-500 transition-colors"
                              >
                                  <Trash2 size={18} />
                              </button>
                          </div>

                          <h3 className="font-bold text-gray-800 dark:text-white mb-2 line-clamp-2">
                              Q.{log.questionId} {question.question}
                          </h3>

                          {/* Tags */}
                          <div className="flex flex-wrap gap-2 mb-3">
                              {log.tags.map(tag => (
                                  <span key={tag} className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full font-medium">
                                      #{tag}
                                  </span>
                              ))}
                          </div>

                          {/* Memo */}
                          {log.userMemo && (
                              <div className="bg-yellow-50 dark:bg-gray-900/50 p-3 rounded-lg text-sm text-gray-700 dark:text-gray-300 border border-yellow-100 dark:border-gray-700">
                                  <span className="font-bold mr-2 text-yellow-600">MEMO:</span>
                                  {log.userMemo}
                              </div>
                          )}
                      </div>
                  );
              })
          )}
      </div>
    </div>
  );
};

export default MistakeClinic;
