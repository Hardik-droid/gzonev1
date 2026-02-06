/**
 * ============================================================
 * BlogDescPage Component
 * ============================================================
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AiOutlineHeart, AiFillHeart } from 'react-icons/ai';

// Import reusable components
import Section from '../../components/layouts/Section';

import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

// ============================================================
// INLINE COMPONENTS
// ============================================================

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
        <h2 className="text-brand-black text-xl font-black leading-tight tracking-tight uppercase group-hover:text-neutral-600 transition-colors">
          {title}
        </h2>

        <p className="text-sm text-neutral-500 font-jetmono uppercase leading-relaxed line-clamp-3">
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

          <div className="flex items-center gap-2 text-xs font-black font-jetmono text-brand-black group-hover:text-neutral-400 transition-colors">
            <span>{likes}</span>
            <button
              onClick={handleLike}
              className="transition-transform hover:scale-110"
            >
              {isLiked ? (
                <AiFillHeart className="w-4 h-4 text-brand-black" />
              ) : (
                <AiOutlineHeart className="w-4 h-4 text-neutral-400" />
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
  bgColor = 'bg-neutral-500',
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
          <p className="text-sm text-white/70 font-jetmono uppercase tracking-widest leading-relaxed">
            {description}
          </p>
        )}
      </div>

      <Button
        onClick={onButtonClick}
        variant="primary"
        size="md"
      >
        {buttonText} <span>↗</span>
      </Button>
    </div>
  );
};

// ============================================================
// MAIN PAGE COMPONENT
// ============================================================

export default function BlogDescPage() {
  const navigate = useNavigate();

  const featuredBlogs = [
    { id: 1, title: "HOW TACTICAL SHOOTERS ARE SHAPING COMPETITIVE GAMING", description: "Short insight into modern tactical shooter design.", image: "/images/a.png" },
    { id: 2, title: "THE RISE OF INDIE RPGS IN MODERN GAMING", description: "Exploring the success stories of independent game developers.", image: "/images/a.png" },
    { id: 3, title: "ESPORTS: FROM HOBBY TO PROFESSIONAL CAREER", description: "How competitive gaming became a legitimate career path.", image: "/images/a.png" }
  ];

  return (
    <>
      <main className="w-full min-h-screen bg-bg-primary text-text-primary">

        {/* ================= HERO SECTION ================= */}
        <Section
          width="wide"
          padding="py-24"
          align="center"
          className="bg-bg-secondary"
          headingTag="h1"
          headingSize="xl"
          title="HOW TACTICAL SHOOTERS ARE SHAPING COMPETITIVE GAMING"
          subtitle="INSIGHTS, REVIEWS, AND EXPERT CONTENT CONNECTED TO GAMES, PLATFORMS, AND COMPETITIVE PLAY ON GZONESPHERE."
        />

        {/* ================= MAIN CONTENT ================= */}
        <Section className="bg-bg-primary" padding="py-24">
          <div className="flex flex-col lg:flex-row gap-20">

            {/* Left Column: Article */}
            <div className="lg:w-2/3 space-y-20">
              <article className="space-y-12">
                <header>
                  <h2 className="heading-lg text-text-primary mb-8">INTRODUCTION</h2>
                  <div className="space-y-8 text-sm text-text-muted font-jetmono uppercase tracking-widest leading-[2]">
                    <p>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet.</p>
                    <p>The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested. Sections 1.10.32 and 1.10.33 from "de Finibus Bonorum et Malorum" by Cicero are also reproduced in their exact original form, accompanied by English versions from the 1914 translation by H. Rackham.</p>
                  </div>
                </header>

                <section>
                  <h2 className="heading-lg text-text-primary mb-8">ORIGINS</h2>
                  <div className="space-y-8 text-sm text-text-muted font-jetmono uppercase tracking-widest leading-[2]">
                    <p>Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source.</p>
                  </div>
                </section>

                <section>
                  <h2 className="heading-lg text-text-primary mb-8">CONCLUSION</h2>
                  <div className="space-y-8 text-sm text-text-muted font-jetmono uppercase tracking-widest leading-[2]">
                    <p>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text.</p>
                  </div>
                </section>
              </article>
            </div>

            {/* Right Column: Sidebar */}
            <div className="lg:w-1/3 space-y-12">
              <h3 className="heading-lg text-text-primary">FEATURED BLOGS</h3>
              <div className="space-y-6">
                {featuredBlogs.map((blog) => (
                  <div className="bg-bg-surface p-4 flex gap-6 items-center border border-border-dark cursor-pointer hover:bg-bg-secondary rounded-card transition-colors">
                    <div className="w-32 aspect-square bg-neutral-300 rounded-xl overflow-hidden shrink-0">
                      <img src={blog.image} className="w-full h-full object-cover grayscale" alt={blog.title} />
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-text-primary text-xs font-black uppercase leading-tight tracking-tight line-clamp-2">{blog.title}</h4>
                      <p className="text-xs text-text-muted font-jetmono uppercase tracking-wider line-clamp-2">{blog.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </Section>

        {/* ================= RELATED BLOGS ================= */}
        <Section className="bg-bg-primary border-t border-border-dark" padding="py-24">
          <header className="flex justify-between items-end mb-16 border-b border-border-dark pb-8">
            <h2 className="heading-lg text-text-primary">RELATED BLOGS</h2>
            <div className="flex gap-4 mb-4">
              <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-text-primary hover:bg-brand-white hover:text-brand-black transition-all">←</button>
              <button className="w-10 h-10 bg-brand-white flex items-center justify-center text-brand-black hover:bg-neutral-200 transition-all px-4 py-2 rounded-full">→</button>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[1, 2, 3].map((i) => (
              <BlogCard
                key={i}
                id={i}
                title="HOW TACTICAL SHOOTERS ARE SHAPING COMPETITIVE GAMING"
                description="Short insight into modern tactical shooter design."
                likes={24}
                className="bg-bg-surface border-border-dark text-text-primary"
              />
            ))}
          </div>
        </Section>

        {/* ================= CTA BANNER ================= */}
        <Section className="bg-bg-primary border-t border-border-dark" padding="py-32">
          <CTABanner
            heading="HAVE SOMETHING WORTH SHARING?"
            description="Write guides, reviews, or analysis for the GzoneSphere community and build your reputation."
            buttonText="WRITE A BLOG"
            onButtonClick={() => navigate('/inputblog')}
            bgColor="bg-bg-secondary"
          />
        </Section>

        {/* ================= GAME GALLERY ================= */}
        <Section className="bg-bg-primary border-t border-border-dark" padding="py-32">
          <header className="flex justify-between items-end mb-16">
            <h2 className="heading-lg text-text-primary text-center w-full">GAME GALLERY</h2>
          </header>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
            {[1, 2, 3, 4, 1].map((i, idx) => (
              <div key={idx} className={`aspect-[3/4] rounded-3xl bg-neutral-300 overflow-hidden grayscale border-none ${idx === 2 ? 'border-4 border-brand-white grayscale-0' : ''}`}>
                <img src="/images/a.png" className="w-full h-full object-cover" alt="Game" />
              </div>
            ))}
          </div>
        </Section>

      </main>
    </>
  );
}