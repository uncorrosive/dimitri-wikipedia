import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Article } from './types';
import { UNUSUAL_ARTICLES } from './constants';
import ArticleCard from './components/ArticleCard';
import Header from './components/Header';
import Footer from './components/Footer';

// Helper to shuffle array
const shuffleArray = <T,>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

const App: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const loaderRef = useRef<HTMLDivElement>(null);

  // Initial Load & Shuffle
  const refreshFeed = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const shuffled = shuffleArray(UNUSUAL_ARTICLES);
    setArticles(shuffled);
  }, []);

  useEffect(() => {
    setArticles(shuffleArray(UNUSUAL_ARTICLES));
  }, []);

  // Infinite Scroll Loader Logic
  const loadMoreArticles = useCallback(() => {
    setLoading(true);
    setTimeout(() => {
      setArticles(prev => {
        const nextBatch = shuffleArray(UNUSUAL_ARTICLES).map(a => ({
          ...a,
          id: `${a.id}-${Date.now()}-${Math.random()}` 
        }));
        return [...prev, ...nextBatch];
      });
      setLoading(false);
    }, 600);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        if (first.isIntersecting && !loading) {
          loadMoreArticles();
        }
      },
      { threshold: 0.1, rootMargin: '400px' }
    );

    const currentLoader = loaderRef.current;
    if (currentLoader) {
      observer.observe(currentLoader);
    }

    return () => {
      if (currentLoader) {
        observer.unobserve(currentLoader);
      }
    };
  }, [loading, loadMoreArticles]);

  return (
    <div className="min-h-screen bg-bauhaus-bg grid-pattern selection:bg-bauhaus-yellow selection:text-black">
      <Header onShuffle={refreshFeed} />

      <main className="container mx-auto px-4 pt-12">
        <div className="max-w-xl mx-auto">
          {articles.map((article, index) => (
            <ArticleCard key={`${article.id}-${index}`} article={article} />
          ))}
        </div>

        {/* Loading Indicator */}
        <div 
          ref={loaderRef} 
          className="flex justify-center items-center py-20 opacity-0 transition-opacity duration-300"
          style={{ opacity: loading ? 1 : 0 }}
        >
          <div className="relative w-12 h-12">
             <div className="absolute inset-0 border-4 border-bauhaus-red animate-ping opacity-20"></div>
             <div className="absolute inset-0 border-4 border-bauhaus-blue animate-spin"></div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;