import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AiOutlineHeart } from 'react-icons/ai';
import Section from '../../components/layouts/Section';
import GamePostsService from '../../../services/gameposts';

import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';

const BlogCard = ({ id, title, description, likes }) => {
  const navigate = useNavigate();
  return (
    <Card variant="default" padding="none" hover={false}>
      <img
        src="/images/a.png"
        alt={title}
        className="w-full aspect-[16/9] object-cover bg-neutral-300"
      />
      <div className="p-5">
        <h3 className="text-xs font-black mb-4 leading-tight tracking-wide text-text-primary">
          {title}
        </h3>
        <p className="text-text-muted text-xs mb-8 font-jetmono">
          {description}
        </p>
        <div className="flex items-center justify-between">
          <button
            className="text-xs py-1.5 px-5 h-auto text-black bg-white hover:bg-neutral-200 border-none rounded-sm font-jetmono uppercase tracking-widest transition-colors"
            onClick={() => navigate(`/blog/${id}`)}
          >
            READ MORE →
          </button>
          <AiOutlineHeart className="w-7 h-7 text-text-primary cursor-pointer hover:text-accent-cyan transition-colors" />
        </div>
      </div>
    </Card>
  );
};

const Gamepage = () => {
  const navigate = useNavigate();
  const [carouselIndex, setCarouselIndex] = useState(2);
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGames = async () => {
      try {
        const data = await GamePostsService.list({ limit: 50 });
        setGames(data);
      } catch (error) {
        console.error('Failed to load games:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchGames();
  }, []);

  const carouselGames = games.length > 0 
    ? Array.from({ length: Math.min(5, games.length) }, (_, i) => {
        const game = games[i % games.length];
        return {
          id: game.id || game.game_post_id,
          title: game.title || 'Untitled',
          image: game.poster_url || "/images/a.png",
          description: game.short_description || "High-performance games built for keyboard, mouse, and advanced hardware.",
          slug: game.slug
        };
      })
    : Array.from({ length: 5 }, (_, i) => ({
        id: i + 1,
        title: `GAME ${i + 1}`,
        image: "/images/a.png",
        description: "High-performance games built for keyboard, mouse, and advanced hardware."
      }));

  const prevSlide = () => setCarouselIndex((prev) => (prev - 1 + 5) % 5);
  const nextSlide = () => setCarouselIndex((prev) => (prev + 1) % 5);

  return (
    <>
      <main className='bg-bg-primary overflow-x-hidden text-text-primary'>

        {/* ================= HERO SECTION ================= */}
        <Section
          width="wide"
          padding="py-24"
          className="bg-bg-secondary"
          align="center"
          headingTag="h1"
          headingSize="xl"
          title="DISCOVER GAMES ON GZONESPHERE"
          subtitle="EXPLORE GAMES BY PLATFORM, CATEGORY, AND POPULARITY - WITH DETAILED OVERVIEWS, GAMEPLAY, AND SYSTEM REQUIREMENTS."
          actions={
            <>
              <Button variant="primary">SEARCH NOW</Button>
              <Button variant="ghost">BROWSE GAMES</Button>
            </>
          }
        />

        {/* ================= SUPPORTED PLATFORMS ================= */}
        <Section className="bg-bg-primary">
          <header className="mb-20 text-center space-y-4">
            <h2 className="heading-lg">SUPPORTED PLATFORMS</h2>
            <p className="text-text-muted font-jetmono uppercase tracking-widest text-sm">Choose your platform and find games optimized for your device.</p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { title: "PC", desc: "High-performance games built for keyboard, mouse, and advanced hardware." },
              { title: "PLAYSTATION", desc: "Console-optimized titles designed for immersive controller gameplay." },
              { title: "XBOX", desc: "Seamless performance with Xbox ecosystem and online services." },
              { title: "MOBILE", desc: "Optimized games for touch controls and on-the-go play." }
            ].map((item) => (
              <div key={item.title} className="p-10 min-h-72 flex flex-col justify-end group border border-white/10 bg-bg-surface hover:bg-bg-secondary rounded-card transition-colors">
                <h3 className="text-text-primary text-2xl font-black uppercase tracking-tighter mb-8">{item.title}</h3>
                <p className="text-xs text-text-muted font-jetmono uppercase leading-relaxed tracking-wider">{item.desc}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* ================= GAME GALLERY ================= */}
        <Section className="bg-bg-primary border-y border-border-dark" padding="py-24">
          <div className="flex justify-between items-end mb-16">
            <h2 className="heading-lg">GAME GALLERY</h2>
            <div className="flex gap-4">
              <button className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-text-primary hover:bg-brand-white hover:text-brand-black transition-all">←</button>
              <button className="w-12 h-12 bg-brand-white flex items-center justify-center text-brand-black hover:bg-neutral-200 transition-all px-4 py-2 rounded-full">→</button>
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
            {games.slice(0, 5).map((game, idx) => (
              <div 
                key={game.id || game.game_post_id || idx} 
                className={`aspect-[3/4] rounded-3xl bg-bg-surface overflow-hidden grayscale border-none cursor-pointer ${idx === 2 ? 'border-4 border-brand-white grayscale-0' : ''}`}
                onClick={() => game.slug && navigate(`/game/${game.slug}`)}
              >
                <img 
                  src={game.poster_url || game.image || "/images/a.png"} 
                  className="w-full h-full object-cover" 
                  alt={game.title || "Game"} 
                />
              </div>
            ))}
          </div>
        </Section>

        {/* ================= GAME CATEGORIES ================= */}
        <Section className="bg-bg-primary">
          <div className="text-center">
            <header className="mb-20 space-y-4">
              <h2 className="heading-lg">GAME CATEGORIES</h2>
              <p className="text-text-muted font-jetmono uppercase tracking-widest text-sm">Browse games by genre and find experiences that match your play style.</p>
            </header>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto mb-16">
              {["ACTION", "ARCADE", "SHOOTER", "FPS", "SIMULATION", "RACING", "ADVENTURE", "MOBILE"].map((cat) => (
                <Button key={cat} variant="primary" size="lg">
                  {cat}
                </Button>
              ))}
            </div>
            <button className="text-text-primary border-b border-brand-white pb-2 text-xs font-black tracking-widest font-jetmono uppercase hover:text-text-muted hover:border-text-muted transition-all">
              EXPLORE MORE
            </button>
          </div>
        </Section>

        {/* ================= TRENDING GAMES ================= */}
        <Section className="bg-bg-primary border-t border-border-dark">
          <header className="flex justify-between items-end mb-20 border-b border-border-dark pb-8">
            <h2 className="heading-lg">TRENDING GAMES</h2>
            <div className="flex gap-4 pb-4">
              <button onClick={prevSlide} className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-text-primary hover:bg-brand-white hover:text-brand-black transition-all">←</button>
              <button onClick={nextSlide} className="w-10 h-10 rounded-full bg-brand-white flex items-center justify-center text-brand-black hover:bg-neutral-200 transition-all">→</button>
            </div>
          </header>

          <div className="relative h-viewport-60 flex justify-center items-center">
            {carouselGames.map((game, index) => {
              const isCenter = index === 2;
              const isAdjacent = index === 1 || index === 3;

              return (
                <div
                  key={game.id}
                  className="absolute transition-all duration-700 ease-in-out"
                  style={{
                    transform: `
                        translateX(${(index - 2) * 16}rem)
                        scale(${isCenter ? 1 : isAdjacent ? 0.85 : 0.7})
                    `,
                    zIndex: isCenter ? 20 : isAdjacent ? 10 : 0,
                    opacity: isCenter ? 1 : isAdjacent ? 0.6 : 0.3
                  }}
                >
                  <div className={`w-64 aspect-[3/4] rounded-3xl bg-bg-surface overflow-hidden relative border-none ${isCenter ? 'shadow-2xl' : ''}`}>
                    <img src={game.image} className={`w-full h-full object-cover grayscale transition-all ${isCenter ? 'grayscale-0' : ''}`} alt={game.title} />
                    <div className={`absolute inset-0 bg-black/40 p-10 flex flex-col justify-end text-center ${isCenter ? 'opacity-100' : 'opacity-0'} transition-opacity`}>
                      <h3 className="text-white text-xl font-black uppercase tracking-tighter mb-4">{game.title}</h3>
                      <p className="text-xs text-neutral-300 font-jetmono uppercase leading-relaxed mb-6">{game.description}</p>
                      <Button 
                        variant="primary" 
                        size="sm" 
                        fullWidth
                        onClick={() => game.slug && navigate(`/game/${game.slug}`)}
                      >
                        VIEW GAME ↗
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Section>

        {/* ================= BLOGS & GUIDES ================= */}
        <Section className="bg-bg-primary border-t border-border-dark">
          <header className="mb-20 text-center space-y-4">
            <h2 className="heading-lg">BLOGS & GUIDES</h2>
            <p className="text-text-muted font-jetmono uppercase tracking-widest text-sm">Insights, updates, and guides connected to popular games and genres.</p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <BlogCard
                key={i}
                id={i}
                title="HOW TACTICAL SHOOTERS ARE SHAPING COMPETITIVE GAMING"
                description="Short insight into modern tactical shooter design."
                likes={24}
              />
            ))}
          </div>

          <div className="mt-20 text-center">
            <button className="text-text-primary border-b border-brand-white pb-2 text-xs font-black tracking-widest font-jetmono uppercase hover:bg-neutral-400 hover:border-neutral-400 transition-all">
              VIEW ALL
            </button>
          </div>
        </Section>

      </main>
    </>
  );
};

export default Gamepage;