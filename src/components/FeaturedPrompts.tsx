import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Flame } from 'lucide-react';
import PromptCard from './PromptCard';
import { getFeaturedPrompts } from '../data/mockData';

const FeaturedPrompts: React.FC = () => {
  const featuredPrompts = getFeaturedPrompts();

  return (
    <section className="py-16 bg-gray-50">
      <div className="container">
        <div className="flex items-center justify-between mb-12">
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <Flame className="w-6 h-6 text-orange-500" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                热门提示词
              </h2>
            </div>
            <p className="text-xl text-gray-600">
              最受欢迎的学习提示词模板，助你快速上手
            </p>
          </div>
          
          <Link
            to="/search?featured=true"
            className="hidden md:flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-medium transition-colors"
          >
            <span>查看更多</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredPrompts.map((prompt) => (
            <PromptCard key={prompt.id} prompt={prompt} />
          ))}
        </div>

        {/* Mobile View More Button */}
        <div className="text-center mt-8 md:hidden">
          <Link
            to="/search?featured=true"
            className="inline-flex items-center space-x-2 bg-primary-500 hover:bg-primary-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            <span>查看更多热门提示词</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedPrompts;