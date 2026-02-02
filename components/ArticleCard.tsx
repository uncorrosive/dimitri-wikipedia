import React, { useState } from 'react';
import { Article } from '../types';
import { ExternalLink, Heart, Bookmark, Share2, Check } from 'lucide-react';

interface ArticleCardProps {
  article: Article;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: article.title,
        text: article.blurb,
        url: article.url,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(`${article.title}\n${article.url}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Assign a decorative color based on title length (deterministic but varied)
  const colors = ['bg-bauhaus-red', 'bg-bauhaus-blue', 'bg-bauhaus-yellow'];
  const accentColor = colors[article.title.length % 3];

  return (
    <article className="relative w-full max-w-xl mx-auto mb-12 group">
      {/* Background decoration layer */}
      <div className={`absolute -top-2 -right-2 w-full h-full border-2 border-bauhaus-text opacity-20 group-hover:opacity-40 transition-opacity duration-300`}></div>
      
      <div className="relative bg-bauhaus-surface border-l-8 border-bauhaus-text p-1 shadow-hard transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-hard-hover">
        {/* Color accent bar */}
        <div className={`h-1 w-16 mb-6 ${accentColor}`}></div>

        <div className="px-6 pb-2">
          <div className="flex justify-between items-start mb-4">
            <span className="font-mono text-xs text-gray-500 uppercase tracking-widest border border-gray-700 px-2 py-1">
              {article.category || 'FILE_MISSING'}
            </span>
          </div>

          <h2 className="mb-4 text-3xl font-black text-white leading-9 uppercase tracking-tight">
            {article.title}
          </h2>
          
          <p className="mb-8 text-lg text-gray-400 font-light leading-relaxed">
            {article.blurb}
          </p>
        </div>

        {/* Action Grid */}
        <div className="grid grid-cols-4 border-t border-gray-800">
          <button 
            onClick={() => setLiked(!liked)}
            className={`flex items-center justify-center py-4 border-r border-gray-800 transition-colors duration-200 hover:bg-bauhaus-red hover:text-white ${liked ? 'text-bauhaus-red' : 'text-gray-500'}`}
            aria-label="Like"
          >
            <Heart className={`w-5 h-5 ${liked ? 'fill-current' : ''}`} />
          </button>
          
          <button 
            onClick={() => setSaved(!saved)}
            className={`flex items-center justify-center py-4 border-r border-gray-800 transition-colors duration-200 hover:bg-bauhaus-blue hover:text-white ${saved ? 'text-bauhaus-blue' : 'text-gray-500'}`}
            aria-label="Save"
          >
            <Bookmark className={`w-5 h-5 ${saved ? 'fill-current' : ''}`} />
          </button>

          <button 
            onClick={handleShare}
            className="flex items-center justify-center py-4 border-r border-gray-800 transition-colors duration-200 hover:bg-bauhaus-yellow hover:text-black text-gray-500 relative"
            aria-label="Share"
          >
            {copied ? <Check className="w-5 h-5" /> : <Share2 className="w-5 h-5" />}
          </button>

          <a 
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center py-4 text-gray-300 hover:bg-white hover:text-black transition-colors duration-200 font-bold uppercase text-xs tracking-wider"
          >
            Read <ExternalLink className="w-3 h-3 ml-1" />
          </a>
        </div>
      </div>
    </article>
  );
};

export default ArticleCard;