
import React from 'react';

interface JournalProps {
  onBack: () => void;
}

const ARTICLES = [
  {
    id: 1,
    title: "The Art of Seed Saving",
    category: "Technique",
    date: "May 12, 2024",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=800&h=500",
    excerpt: "Preserving heritage for the next generation. Learn the delicate process of harvesting and storing your own seeds."
  },
  {
    id: 2,
    title: "Urban Soil: A Deep Dive",
    category: "Education",
    date: "May 08, 2024",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1416870262648-255fbd25b176?auto=format&fit=crop&q=80&w=800&h=500",
    excerpt: "Nurturing life in the city. How to prepare your pots and beds for maximum biodiversity in small spaces."
  },
  {
    id: 3,
    title: "Companionship in the Garden",
    category: "Strategy",
    date: "April 29, 2024",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80&w=800&h=500",
    excerpt: "Why Marigolds love Tomatoes. A guide to planting pairs that protect and nourish each other naturally."
  }
];

const Journal: React.FC<JournalProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-[#f9f6f2] selection:bg-orange-100">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-sm font-bold text-[#c67156] hover:text-[#3a332e] transition-colors mb-12"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          BACK TO SHOP
        </button>

        <header className="mb-20">
          <h1 className="text-6xl md:text-7xl font-serif text-[#3a332e] mb-6 font-bold italic tracking-tight">
            The Garden <span className="text-[#c67156]">Journal</span>
          </h1>
          <p className="text-[#6b5e53] max-w-2xl text-lg font-medium leading-relaxed">
            Stories of growth, heritage, and the quiet revolution of urban agriculture. 
            A space for the modern gardener to deepen their roots.
          </p>
        </header>

        {/* Featured Post */}
        <div className="mb-20 group cursor-pointer">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="aspect-[16/10] overflow-hidden rounded-3xl shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?auto=format&fit=crop&q=80&w=1200&h=800" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                alt="Gardening hero" 
              />
            </div>
            <div className="space-y-6">
              <div className="flex gap-4 items-center">
                <span className="text-xs font-bold uppercase tracking-widest text-[#c67156]">Featured Story</span>
                <span className="w-12 h-[1px] bg-[#e8e2da]"></span>
                <span className="text-xs font-mono text-[#b0a69d]">10 MIN READ</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#3a332e] leading-tight">
                Restoring Heirloom Species: Why Biodiversity Matters
              </h2>
              <p className="text-[#6b5e53] text-lg leading-relaxed">
                In an era of industrial monoculture, the act of planting a heritage seed is a radical step toward ecological resilience. 
                Discover how Yo Seeds is working with local growers to save the varieties that define our culinary history.
              </p>
              <button className="px-8 py-3 bg-[#3a332e] text-white rounded-full font-bold text-sm tracking-widest hover:bg-[#c67156] transition-colors uppercase">
                Read the Story
              </button>
            </div>
          </div>
        </div>

        {/* Article Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {ARTICLES.map(article => (
            <article key={article.id} className="group cursor-pointer">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl mb-6 shadow-lg">
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                />
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center text-[10px] font-bold tracking-widest uppercase text-[#c67156]">
                  <span>{article.category}</span>
                  <span className="text-[#b0a69d] font-mono">{article.readTime}</span>
                </div>
                <h3 className="text-2xl font-serif font-bold text-[#3a332e] group-hover:text-[#c67156] transition-colors leading-tight">
                  {article.title}
                </h3>
                <p className="text-sm text-[#6b5e53] leading-relaxed line-clamp-3">
                  {article.excerpt}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Journal;
