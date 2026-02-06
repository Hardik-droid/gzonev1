/**
 * ============================================================
 * BlogPostPage Component
 * ============================================================
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AiOutlineHeart, AiFillHeart } from 'react-icons/ai';

// Import reusable components
import Section from '../../components/layouts/Section';

import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Select } from '../../../admin/pages/AdminDash';

// ============================================================
// INLINE COMPONENTS
// ============================================================

/**
 * FilterBar Component
 */
const FilterBar = ({
  filterOptions = ['FILTER'],
  sortOptions = ['SORT BY - RECENTLY ADDED'],
  selectedFilter = '',
  selectedSort = '',
  onFilterChange,
  onSortChange,
  className = ''
}) => {
  return (
    <div className={`flex justify-between items-center mb-16 ${className}`}>
      <Select
        variant="light"
        size="sm"
        options={filterOptions}
        value={selectedFilter}
        onChange={(e) => onFilterChange?.(e.target.value)}
      />

      <Select
        variant="light"
        size="sm"
        options={sortOptions}
        value={selectedSort}
        onChange={(e) => onSortChange?.(e.target.value)}
      />
    </div>
  );
};

/**
 * BlogCard Component
 */
const BlogCard = ({
  id,
  title,
  description,
  imageUrl = '/images/a.png',
  likes = 0,
  isLiked = false,
  onLikeToggle,
  className = '',
  animationDelay = 0
}) => {
  const navigate = useNavigate();

  const handleReadMore = () => {
    navigate(`/blog/${id}`);
  };

  const handleLike = (e) => {
    e.stopPropagation();
    if (onLikeToggle) {
      onLikeToggle(id);
    }
  };

  return (
    <div
      className={`bg-brand-white border border-border-light rounded-2xl overflow-hidden group transition-all duration-300 hover:shadow-xl ${className}`}
      style={{ animationDelay: `${animationDelay}ms` }}
    >
      <div className="overflow-hidden aspect-[16/10] bg-neutral-100 relative">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
        />
      </div>

      <div className="p-8 space-y-6">
        <h2 className="text-brand-black text-xl font-black leading-tight tracking-tight uppercase group-hover:text-brand-black/70 transition-colors">
          {title}
        </h2>

        <p className="text-sm text-brand-black/50 font-jetmono uppercase leading-relaxed line-clamp-3">
          {description}
        </p>

        <div className="flex items-center justify-between pt-6 border-t border-border-light">
          <Button
            onClick={handleReadMore}
            variant="dark"
            size="sm"
          >
            READ MORE
          </Button>

          <div className="flex items-center gap-2 text-xs font-black font-jetmono text-brand-black group-hover:text-brand-black/40 transition-colors">
            <span>{likes}</span>
            <button
              onClick={handleLike}
              className="transition-transform hover:scale-110"
            >
              {isLiked ? (
                <AiFillHeart className="w-4 h-4 text-brand-black" />
              ) : (
                <AiOutlineHeart className="w-4 h-4 text-brand-black/40" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * CTABanner Component
 */
const CTABanner = ({
  heading,
  description,
  buttonText = 'Learn More',
  onButtonClick,
  bgColor = 'bg-bg-secondary',
  className = ''
}) => {
  return (
    <div
      className={`p-16 flex flex-col sm:flex-row items-center justify-between gap-10 rounded-3xl ${bgColor} border border-white/10 ${className}`}
    >
      <div className="flex-1 space-y-4">
        <h3 className="text-heading-md text-white">
          {heading}
        </h3>
        {description && (
          <p className="text-sm text-text-muted font-jetmono uppercase tracking-widest leading-relaxed">
            {description}
          </p>
        )}
      </div>

      <Button
        onClick={onButtonClick}
        variant="primary"
        className="whitespace-nowrap flex items-center gap-2 px-10 py-4 text-xs"
      >
        {buttonText} <span>↗</span>
      </Button>
    </div>
  );
};

// ============================================================
// MAIN PAGE COMPONENT
// ============================================================

export default function BlogPostPage() {
  // ============================================================
  // STATE MANAGEMENT
  // ============================================================

  const [likedPosts, setLikedPosts] = useState({});
  const [selectedFilter, setSelectedFilter] = useState('ALL');
  const [selectedSort, setSelectedSort] = useState('RECENTLY ADDED');
  const navigate = useNavigate();

  // ============================================================
  // SAMPLE DATA
  // ============================================================

  const blogPosts = [
    {
      id: 1,
      title: "HOW TACTICAL SHOOTERS ARE SHAPING COMPETITIVE GAMING",
      description: "Short insight into modern tactical shooter design.",
      imageUrl: "/images/a.png",
      likes: 24
    },
    {
      id: 2,
      title: "THE RISE OF INDIE RPGS IN MODERN GAMING",
      description: "Exploring the success stories of independent game developers.",
      imageUrl: "/images/a.png",
      likes: 32
    },
    {
      id: 3,
      title: "ESPORTS: FROM HOBBY TO PROFESSIONAL CAREER",
      description: "How competitive gaming became a legitimate career path.",
      imageUrl: "/images/a.png",
      likes: 45
    }
  ];

  // ============================================================
  // EVENT HANDLERS
  // ============================================================

  const handleLikeToggle = (postId) => {
    setLikedPosts(prev => ({ ...prev, [postId]: !prev[postId] }));
  };

  const handleFilterChange = (value) => {
    setSelectedFilter(value);
    console.log('Filter changed to:', value);
  };

  const handleSortChange = (value) => {
    setSelectedSort(value);
    console.log('Sort changed to:', value);
  };

  const handleWriteBlog = () => {
    navigate('/inputblog');
  };

  // ============================================================
  // RENDER
  // ============================================================

  return (
    <>
      <main className="w-full min-h-screen bg-bg-primary text-text-primary font-sans">

        {/* ========================================
            HERO SECTION
            ======================================== */}
        <Section
          width="wide"
          padding="py-24"
          className="bg-bg-secondary"
          align="center"
          headingTag="h1"
          headingSize="xl"
          title="BLOGS & GUIDES"
          subtitle="INSIGHTS, REVIEWS, AND EXPERT CONTENT CONNECTED TO GAMES, PLATFORMS, AND COMPETITIVE PLAY ON GZONESPHERE."
        />

        {/* ========================================
            RECENTLY ADDED SECTION
            ======================================== */}
        <Section className="bg-bg-primary" padding="py-24">
          <article className="w-full">
            {/* Filter and Sort Controls */}
            <FilterBar
              filterOptions={['ALL', 'REVIEWS', 'GUIDES', 'NEWS', 'ANALYSIS']}
              sortOptions={['RECENTLY ADDED', 'MOST POPULAR', 'OLDEST FIRST']}
              selectedFilter={selectedFilter}
              selectedSort={selectedSort}
              onFilterChange={handleFilterChange}
              onSortChange={handleSortChange}
            />

            {/* Section Heading */}
            <div className="mb-20 space-y-4 text-center">
              <h2 className="heading-lg text-text-primary">RECENTLY ADDED</h2>
              <div className="text-sm text-text-muted font-jetmono uppercase tracking-widest">Insights, updates, and guides connected to popular games and genres.</div>
            </div>

            {/* Blog Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {blogPosts.map((post, index) => (
                <BlogCard
                  key={post.id}
                  id={post.id}
                  title={post.title}
                  description={post.description}
                  imageUrl={post.imageUrl}
                  likes={post.likes}
                  isLiked={likedPosts[post.id] || false}
                  onLikeToggle={handleLikeToggle}
                  animationDelay={index * 100}
                  className="border-none shadow-none bg-brand-white"
                />
              ))}
            </div>

            {/* Pagination Arrows */}
            <div className="flex justify-center gap-4 mt-12">
              <button className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-text-primary hover:bg-brand-white hover:text-brand-black transition-all">←</button>
              <button className="w-12 h-12 rounded-full bg-brand-white flex items-center justify-center text-brand-black hover:bg-neutral-200 transition-all">→</button>
            </div>
          </article>
        </Section>

        {/* ========================================
            MOST READ SECTION
            ======================================== */}
        <Section className="bg-bg-primary" padding="py-24">
          <article className="w-full">
            {/* Section Heading */}
            <div className="mb-20 flex justify-between items-end border-b border-white/10 pb-8">
              <h2 className="heading-lg text-text-primary">MOST READ BLOG & GUIDES</h2>
              <div className="flex gap-4 mb-4">
                <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-text-primary hover:bg-brand-white hover:text-brand-black transition-all">←</button>
                <button className="w-10 h-10 bg-brand-white flex items-center justify-center text-brand-black hover:bg-neutral-200 transition-all px-4 py-2 rounded-full">→</button>
              </div>
            </div>

            {/* Blog Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {blogPosts.map((post, index) => (
                <BlogCard
                  key={`most-read-${post.id}`}
                  id={post.id}
                  title={post.title}
                  description={post.description}
                  imageUrl={post.imageUrl}
                  likes={post.likes}
                  isLiked={likedPosts[post.id] || false}
                  onLikeToggle={handleLikeToggle}
                  animationDelay={index * 100}
                  className="border-none shadow-none bg-brand-white"
                />
              ))}
            </div>
          </article>
        </Section>

        {/* ========================================
            CTA SECTION - WRITE A BLOG
            ======================================== */}
        <Section className="bg-bg-primary text-text-primary">
          <article className="w-full">
            <CTABanner
              heading="HAVE SOMETHING WORTH SHARING?"
              description="Write guides, reviews, or analysis for the GzoneSphere community and build your reputation."
              buttonText="WRITE A BLOG"
              onButtonClick={handleWriteBlog}
            />
          </article>
        </Section>

        {/* ========================================
            GAME GALLERY SECTION
            ======================================== */}
        <Section className="bg-brand-white">
          {/* Gallery Header */}
          <div className="mb-16">
            <h2 className="heading-lg text-brand-black">GAME GALLERY</h2>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
            {[1, 2, 3, 4, 5].map((item) => (
              <div
                key={item}
                className="aspect-[3/4] bg-neutral-100 rounded-2xl grayscale hover:grayscale-0 transition-all cursor-pointer group relative overflow-hidden border-none"
                onClick={() => console.log(`Navigate to game ${item}`)}
              >
                <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/20 to-transparent">
                  <span className="text-xs font-black text-brand-black tracking-widest uppercase">VIEW GAME →</span>
                </div>
              </div>
            ))}
          </div>
        </Section>

      </main>

      <style jsx>{`
        @keyframes fade-in {
          from { 
            opacity: 0; 
            transform: translateY(20px); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
      `}</style>
    </>
  );
}