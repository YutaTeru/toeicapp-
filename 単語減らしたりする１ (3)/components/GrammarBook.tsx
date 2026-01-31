import React, { useState, useEffect, useRef } from 'react';
import { GrammarPage } from '../types';
import { ChevronLeft, ChevronRight, Plus, Image as ImageIcon, Trash2, List, Upload, Loader2, PlusCircle, StickyNote, PenTool, ChevronDown } from 'lucide-react';
import { getAllPages, savePage, deletePage } from '../services/db';

const INITIAL_PAGES: GrammarPage[] = [
  {
    id: '1',
    title: '動名詞と不定詞の使い分け決定版！',
    imageUrl: 'https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=1000&auto=format&fit=crop', 
    notes: 'Remember（覚えている）\nForget（忘れる）\nRegret（後悔する）\n\nこれらは後ろに来る形で意味が変わるから注意！\n\n- doing: 過去のこと（〜したことを）\n- to do: 未来のこと（これから〜することを）\n\nイメージ：「to」は未来への矢印、「ing」は現在・過去のリアリティ。'
  }
];

const GrammarBook: React.FC = () => {
  const [pages, setPages] = useState<GrammarPage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // -1 indicates the Table of Contents (Index) page
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [visibleCount, setVisibleCount] = useState(10); // For pagination

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load pages from IndexedDB on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        const storedPages = await getAllPages();
        if (storedPages.length > 0) {
          setPages(storedPages);
        } else {
          // Initialize with default if DB is empty, and save it
          setPages(INITIAL_PAGES);
          await savePage(INITIAL_PAGES[0]);
        }
      } catch (error) {
        console.error("Failed to load pages from DB:", error);
        setPages(INITIAL_PAGES);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  const handleTitleChange = async (newTitle: string) => {
    if (currentIndex < 0) return;
    const updatedPage = { ...pages[currentIndex], title: newTitle };
    
    // Optimistic update
    const newPages = [...pages];
    newPages[currentIndex] = updatedPage;
    setPages(newPages);

    // Persist
    await savePage(updatedPage);
  };

  const handleNotesChange = async (newNotes: string) => {
    if (currentIndex < 0) return;
    const updatedPage = { ...pages[currentIndex], notes: newNotes };
    
    // Optimistic update
    const newPages = [...pages];
    newPages[currentIndex] = updatedPage;
    setPages(newPages);

    // Persist
    await savePage(updatedPage);
  };

  const handleImageChange = async (newUrl: string) => {
    if (currentIndex < 0) return;
    const updatedPage = { ...pages[currentIndex], imageUrl: newUrl };

    // Optimistic update
    const newPages = [...pages];
    newPages[currentIndex] = updatedPage;
    setPages(newPages);

    // Persist
    await savePage(updatedPage);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && currentIndex >= 0) {
      const reader = new FileReader();
      
      reader.onloadend = async () => {
        const base64String = reader.result as string;
        await handleImageChange(base64String);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
      };
      
      reader.readAsDataURL(file);
    }
  };

  const handleNext = () => {
    if (currentIndex < pages.length - 1) {
        setCurrentIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > -1) {
        setCurrentIndex(prev => prev - 1);
    }
  };

  const handleJumpToPage = (index: number) => {
      setCurrentIndex(index);
  };

  const handleAddPage = async () => {
      const newPage: GrammarPage = {
          id: Date.now().toString(),
          title: '新しいトピック',
          imageUrl: '',
          notes: ''
      };
      
      const newPages = [...pages, newPage];
      setPages(newPages);
      await savePage(newPage);
      
      // Navigate to the new page
      setCurrentIndex(newPages.length - 1);
  };

  const handleDeletePage = async () => {
      if (currentIndex < 0) return;
      if (confirm("このページを削除しますか？")) {
          const pageId = pages[currentIndex].id;
          const newPages = pages.filter((_, i) => i !== currentIndex);
          setPages(newPages);
          await deletePage(pageId);
          
          setCurrentIndex(prev => prev - 1);
      }
  };

  const handleLoadMore = () => {
      setVisibleCount(prev => prev + 5);
  };

  if (isLoading) {
      return (
          <div className="flex items-center justify-center min-h-[calc(100vh-100px)]">
              <Loader2 className="animate-spin text-indigo-500" size={48} />
          </div>
      );
  }

  const isTOC = currentIndex === -1;
  const currentPage = !isTOC ? pages[currentIndex] : null;

  // Pagination Logic for TOC
  const displayPages = isTOC ? pages.slice(0, visibleCount) : [];
  const hasMore = isTOC && pages.length > visibleCount;

  return (
    <div className="flex flex-col items-center justify-center p-2 sm:p-4 min-h-[calc(100vh-140px)]">
        
        {/* Notebook Container - Removing binder elements */}
        <div className="relative w-full max-w-5xl bg-gray-800 rounded-3xl shadow-2xl border-4 border-gray-700 flex overflow-hidden aspect-[4/3] md:aspect-auto md:h-[650px] transition-all">
            
            {/* Paper Area - Full width now */}
            <div className="flex-1 bg-[#f8f9fa] dark:bg-[#1f2937] relative flex flex-col">
                
                {/* Grid Texture */}
                <div className="absolute inset-0 pointer-events-none opacity-40" 
                     style={{ 
                         backgroundImage: 'linear-gradient(#cbd5e1 1px, transparent 1px), linear-gradient(90deg, #cbd5e1 1px, transparent 1px)', 
                         backgroundSize: '24px 24px' 
                     }}>
                </div>
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-black/5 to-transparent w-8 left-0 z-10"></div>

                {/* --- Table of Contents (Index) --- */}
                {isTOC && (
                    <div className="flex flex-col h-full relative z-10 animate-fade-in">
                        {/* Header */}
                        <div className="p-6 md:p-8 flex items-end justify-between border-b-2 border-gray-300 dark:border-gray-600 bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm sticky top-0 z-20">
                             <div>
                                <h1 className="text-4xl font-black text-gray-800 dark:text-white tracking-tighter mb-1 drop-shadow-sm">GRAMMAR NOTE</h1>
                                <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 font-bold text-sm">
                                    <span className="bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-300 px-2 py-0.5 rounded-md">VOL.1</span>
                                    <span>全{pages.length}ページ</span>
                                </div>
                             </div>
                             <button 
                                onClick={handleAddPage}
                                className="bg-indigo-500 hover:bg-indigo-600 text-white px-5 py-3 rounded-xl font-bold shadow-pop border-b-4 border-indigo-700 active:border-b-0 active:translate-y-1 transition-all flex items-center gap-2"
                             >
                                <Plus size={20} strokeWidth={3} />
                                <span className="hidden sm:inline">ページ追加</span>
                             </button>
                        </div>

                        {/* Grid List */}
                        <div className="flex-1 overflow-y-auto p-6 md:p-8 scrollbar-thin scrollbar-thumb-indigo-200 dark:scrollbar-thumb-gray-600">
                             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-6">
                                {displayPages.map((page, index) => (
                                    <div 
                                        key={page.id}
                                        onClick={() => handleJumpToPage(index)}
                                        className="group cursor-pointer bg-white dark:bg-gray-800 p-3 rounded-2xl border-2 border-gray-200 dark:border-gray-600 hover:border-indigo-500 dark:hover:border-indigo-400 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col h-60 relative overflow-hidden"
                                    >
                                        <div className="absolute top-3 left-3 bg-white/90 dark:bg-gray-900/90 backdrop-blur text-gray-900 dark:text-white text-xs font-black px-3 py-1 rounded-full border border-gray-200 dark:border-gray-600 z-10 shadow-sm">
                                            #{index + 1}
                                        </div>
                                        
                                        <div className="flex-1 bg-gray-100 dark:bg-gray-900 rounded-xl mb-3 overflow-hidden border border-gray-100 dark:border-gray-700 relative">
                                            {page.imageUrl ? (
                                                <img src={page.imageUrl} alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center bg-stripes-gray opacity-50">
                                                    <ImageIcon className="text-gray-300 dark:text-gray-600" size={40} />
                                                </div>
                                            )}
                                        </div>

                                        <div className="px-2 pb-2">
                                            <h3 className="font-bold text-gray-800 dark:text-white line-clamp-2 leading-tight text-lg group-hover:text-indigo-500 transition-colors">
                                                {page.title || "Untitled"}
                                            </h3>
                                            <p className="text-xs text-gray-400 mt-1 line-clamp-1 truncate">{page.notes || "No memo..."}</p>
                                        </div>
                                    </div>
                                ))}
                                
                                {/* Only show "Add New Page" card if we are at the end of the list */}
                                {!hasMore && (
                                    <button 
                                        onClick={handleAddPage}
                                        className="border-4 border-dashed border-gray-300 dark:border-gray-600 rounded-2xl flex flex-col items-center justify-center text-gray-400 dark:text-gray-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 hover:border-indigo-400 hover:text-indigo-400 transition-all h-60 gap-3 group"
                                    >
                                        <div className="bg-white dark:bg-gray-800 p-4 rounded-full shadow-sm group-hover:scale-110 transition-transform">
                                            <PlusCircle size={32} />
                                        </div>
                                        <span className="font-bold">新しいページ</span>
                                    </button>
                                )}
                             </div>

                             {/* Load More Button */}
                             {hasMore && (
                                <div className="flex justify-center mt-2 pb-10">
                                    <button 
                                        onClick={handleLoadMore}
                                        className="flex items-center gap-2 bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400 px-6 py-3 rounded-full font-bold shadow-sm border-2 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all active:scale-95"
                                    >
                                        <ChevronDown size={20} strokeWidth={3} />
                                        <span>続きを見る ({pages.length - displayPages.length})</span>
                                    </button>
                                </div>
                             )}
                        </div>
                    </div>
                )}

                {/* --- Detail Page View --- */}
                {!isTOC && currentPage && (
                     <div className="flex flex-col h-full relative z-10 animate-fade-in">
                        {/* Page Header */}
                        <div className="flex items-center gap-4 p-4 md:px-8 md:py-6 border-b-2 border-gray-200 dark:border-gray-600 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md sticky top-0 z-30">
                            <button 
                                onClick={() => setCurrentIndex(-1)} 
                                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-colors text-gray-500 border-2 border-transparent hover:border-gray-200 dark:hover:border-gray-600"
                                title="目次に戻る"
                            >
                                <List size={24} strokeWidth={2.5} />
                            </button>
                            
                            <div className="flex-1 relative group">
                                <input 
                                    type="text"
                                    value={currentPage.title}
                                    onChange={(e) => handleTitleChange(e.target.value)}
                                    className="w-full bg-transparent text-2xl md:text-3xl font-black text-gray-800 dark:text-white outline-none placeholder-gray-300 border-b-2 border-transparent focus:border-indigo-400 transition-all px-2 py-1"
                                    placeholder="タイトルを入力..."
                                />
                                <PenTool size={16} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                            </div>

                            <button 
                                onClick={handleDeletePage} 
                                className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all"
                            >
                                <Trash2 size={24} />
                            </button>
                        </div>

                        {/* Content Area - Split View */}
                        <div className="flex-1 overflow-y-auto p-4 md:p-8 scrollbar-thin scrollbar-thumb-gray-300">
                             <div className="flex flex-col lg:flex-row gap-8 h-full min-h-[500px]">
                                 
                                 {/* Left: Image Card */}
                                 <div className="flex-1 flex flex-col gap-3 min-h-[300px]">
                                     <div className="flex items-center justify-between px-1">
                                         <span className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-1">
                                             <ImageIcon size={14} /> IMAGE
                                         </span>
                                     </div>
                                     <div className="relative flex-1 bg-white dark:bg-gray-900 rounded-2xl border-4 border-white dark:border-gray-600 shadow-pop overflow-hidden group min-h-[250px]">
                                         <div className="absolute inset-0 bg-gray-50 dark:bg-black/20 pattern-dots"></div>
                                         
                                         {currentPage.imageUrl ? (
                                             <img src={currentPage.imageUrl} className="relative z-10 w-full h-full object-contain" alt="Note" />
                                         ) : (
                                             <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-gray-300 dark:text-gray-600 gap-2">
                                                 <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-full">
                                                    <ImageIcon size={40} />
                                                 </div>
                                                 <span className="font-bold text-sm">画像を追加</span>
                                             </div>
                                         )}
                                         
                                         {/* Hover Upload Overlay */}
                                         <div className="absolute inset-0 z-20 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                                              <button 
                                                onClick={() => fileInputRef.current?.click()}
                                                className="bg-white text-gray-900 px-6 py-3 rounded-full font-bold shadow-lg transform scale-90 group-hover:scale-100 transition-transform flex items-center gap-2"
                                              >
                                                  <Upload size={18} />
                                                  <span>画像をアップロード</span>
                                              </button>
                                         </div>
                                         <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
                                     </div>
                                     <p className="text-center text-xs text-gray-400 font-bold">クリックまたはドラッグで画像を変更</p>
                                 </div>

                                 {/* Right: Notes Area (Lined Paper) */}
                                 <div className="flex-1 flex flex-col gap-3 h-full">
                                     <div className="flex items-center justify-between px-1">
                                         <span className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-1">
                                             <StickyNote size={14} /> MEMO
                                         </span>
                                     </div>
                                     <div className="flex-1 bg-yellow-50 dark:bg-gray-800 rounded-xl border border-yellow-200 dark:border-gray-600 shadow-sm relative overflow-hidden flex flex-col">
                                         {/* Top tape decoration */}
                                         <div className="absolute top-[-10px] left-1/2 -translate-x-1/2 w-32 h-6 bg-yellow-200/50 dark:bg-yellow-900/30 transform -rotate-1 backdrop-blur-sm z-10"></div>
                                         
                                         <textarea
                                            value={currentPage.notes || ''}
                                            onChange={(e) => handleNotesChange(e.target.value)}
                                            className="flex-1 w-full h-full bg-transparent p-6 md:p-8 text-gray-700 dark:text-gray-200 font-medium text-lg leading-loose resize-none outline-none focus:bg-white/50 dark:focus:bg-black/10 transition-colors z-0"
                                            placeholder="ここに解説やメモを書き込もう..."
                                            style={{ 
                                                backgroundImage: 'linear-gradient(transparent 31px, #e5e7eb 32px)', 
                                                backgroundSize: '100% 32px', 
                                                lineHeight: '32px',
                                                backgroundAttachment: 'local'
                                            }}
                                         />
                                     </div>
                                 </div>
                             </div>
                        </div>

                        {/* Footer Controls */}
                        <div className="p-4 md:px-8 border-t border-gray-200 dark:border-gray-700 flex justify-between items-center bg-white/90 dark:bg-gray-900/90 backdrop-blur-md">
                             <button 
                                onClick={handlePrev} 
                                disabled={currentIndex <= 0}
                                className="flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-30 disabled:hover:bg-transparent transition-all"
                             >
                                 <ChevronLeft size={24} strokeWidth={3} />
                                 <span className="hidden sm:inline">PREV</span>
                             </button>
                             
                             <div className="flex flex-col items-center">
                                <span className="font-black text-xl text-gray-800 dark:text-white">{currentIndex + 1}</span>
                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">PAGE</span>
                             </div>

                             <button 
                                onClick={handleNext}
                                disabled={currentIndex >= pages.length - 1}
                                className="flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 disabled:opacity-30 disabled:hover:bg-transparent transition-all"
                             >
                                 <span className="hidden sm:inline">NEXT</span>
                                 <ChevronRight size={24} strokeWidth={3} />
                             </button>
                        </div>
                     </div>
                )}
            </div>
        </div>
        
        {/* CSS for custom patterns */}
        <style>{`
            .bg-stripes-gray {
                background-image: repeating-linear-gradient(45deg, transparent, transparent 10px, #f3f4f6 10px, #f3f4f6 20px);
            }
            .dark .bg-stripes-gray {
                background-image: repeating-linear-gradient(45deg, transparent, transparent 10px, #374151 10px, #374151 20px);
            }
            .pattern-dots {
                background-image: radial-gradient(#cbd5e1 1px, transparent 1px);
                background-size: 10px 10px;
            }
        `}</style>
    </div>
  );
};

export default GrammarBook;