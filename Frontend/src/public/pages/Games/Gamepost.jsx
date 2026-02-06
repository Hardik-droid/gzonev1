import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { FaInstagram, FaYoutube, FaDiscord, FaWindows, FaXbox, FaPlaystation, FaWhatsapp, FaLinkedin } from "react-icons/fa";
import { SiNintendoswitch } from "react-icons/si";
import { useState, useEffect } from "react";
import Section from '../../components/layouts/Section';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import GamePostsService from '../../../services/gameposts';

// Platform icon mapping
const PLATFORM_ICON_MAP = {
    PC: FaWindows,
    WINDOWS: FaWindows,
    XBOX: FaXbox,
    Xbox: FaXbox,
    "Xbox Series X": FaXbox,
    PLAYSTATION: FaPlaystation,
    PlayStation: FaPlaystation,
    "PlayStation 5": FaPlaystation,
    Platform: FaPlaystation, // Handle generic case if needed
    PS: FaPlaystation,
    NINTENDO: SiNintendoswitch,
    SWITCH: SiNintendoswitch,
    Nintendo: SiNintendoswitch,
};


const PlatformIcons = ({
    platforms = [],
    iconSize = 'text-2xl',
    className = ''
}) => {
    /**
     * Get the icon component for a platform name
     */
                const getIconComponent = (platform) => {
        // Handle cases where platform might be an object (unlikely here but good for safety) or string
        const platformName = typeof platform === 'string'
            ? platform
            : (platform && typeof platform === 'object' && platform.name ? platform.name : '');

        // Try direct match or uppercase match
        return PLATFORM_ICON_MAP[platformName] || PLATFORM_ICON_MAP[platformName.toUpperCase()] || null;
    };

    return (
        <div className={`flex items-center gap-4 ${className}`}>
            {platforms.map((platform, index) => {
                const IconComponent = getIconComponent(platform);

                // If no icon found for this platform, skip it
                if (!IconComponent) return null;

                return (
                    <div
                        key={index}
                        className="transition-transform hover:scale-110"
                        title={platform}
                        aria-label={`Available on ${platform}`}
                    >
                        <IconComponent className={iconSize} />
                    </div>
                );
            })}
        </div>
    );
};

const games = [
    { id: 1, title: "VALORANT", image: "/images/a.png", description: "Fast-paced action with immersive visuals." },
    { id: 2, title: "CS2", image: "/images/a.png", description: "Fast-paced action with immersive visuals." },
    { id: 3, title: "APEX", image: "/images/a.png", description: "Fast-paced action with immersive visuals." },
    { id: 4, title: "FORTNITE", image: "/images/a.png", description: "Fast-paced action with immersive visuals." },
    { id: 5, title: "PUBG", image: "/images/a.jpg", description: "Fast-paced action with immersive visuals." },
    { id: 6, title: "OVERWATCH", image: "/images/b.png", description: "Fast-paced action with immersive visuals." },
];

const experts = [
    { name: "Pro Analyst", review: "A masterclass in tactical FPS design." },
    { name: "Esports Coach", review: "Rewards precision, teamwork, and discipline." },
    { name: "Game Reviewer", review: "One of the most competitive shooters ever made." },
];

const users = [
    { name: "PlayerOne", review: "Addictive gameplay and intense matches." },
    { name: "AceShooter", review: "Every round feels meaningful." },
    { name: "ClutchKing", review: "Best FPS to play with friends." },
];

const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
    });
};

// Transform API response to component format
const transformGameData = (apiData) => {
    if (!apiData) return null;
    
    // Handle storyline - can be string or array
    let storylineDesc = [];
    if (apiData.storyline) {
        if (Array.isArray(apiData.storyline)) {
            storylineDesc = apiData.storyline;
        } else if (typeof apiData.storyline === 'string') {
            // Split by paragraphs if it's a long string
            storylineDesc = apiData.storyline.split('\n\n').filter(p => p.trim());
            if (storylineDesc.length === 0) {
                storylineDesc = [apiData.storyline];
            }
        }
    }
    
    return {
        game_title: apiData.title || "Untitled",
        game_desc_short: apiData.short_description || "",
        game_image_url: apiData.poster_url || "/images/a.png",
        developer: apiData.developer || "",
        publisher: apiData.publisher || "",
        release_date: apiData.release_date || new Date().toISOString(),
        platforms: apiData.platforms || [],
        genres: apiData.genres || [],
        storyline_desc: storylineDesc,
        gameplay_para: apiData.gameplay?.[0]?.paragraph || "",
        quick_control_overview: apiData.controls ? Object.entries(apiData.controls).map(([category, items]) => ({
            qco_title: category,
            qco_title_desc: Array.isArray(items) ? items.join(", ") : items
        })) : [],
        modes: apiData.modes || [],
        expert_reviews: apiData.expert_reviews || [],
        user_reviews: apiData.user_reviews || [],
        dlc_pt: apiData.dlcs?.map(d => d.title || d.dlc_pt || "Unknown DLC").filter(Boolean) || [],
        aa_pt: apiData.awards?.map(a => a.title || a.aa_pt || "Unknown Award").filter(Boolean) || [],
        images: apiData.images || [],
        trailer_url: apiData.trailer_url || ""
    };
};

const Gamepost = ({ data: providedData }) => {
    const { slug } = useParams();
    const navigate = useNavigate();
    const [game, setGame] = useState(providedData ? transformGameData(providedData) : null);
    const [loading, setLoading] = useState(!providedData);
    const [error, setError] = useState(null);
    const [allGames, setAllGames] = useState([]);
    const [rating, setRating] = useState(7);
    const [active, setActive] = useState(0);
    const [carouselIndex, setCarouselIndex] = useState(2);

    useEffect(() => {
        if (providedData) {
            setGame(transformGameData(providedData));
            setLoading(false);
            return;
        }

        const fetchGame = async () => {
            if (!slug) {
                setError("No game slug provided");
                setLoading(false);
                return;
            }
            
            try {
                const data = await GamePostsService.getBySlug(slug);
                if (data) {
                    setGame(transformGameData(data));
                } else {
                    setError("Game not found");
                }
            } catch (err) {
                console.error("Error loading game:", err);
                setError(err.message || "Failed to load game");
            } finally {
                setLoading(false);
            }
        };

        const fetchAllGames = async () => {
            try {
                const games = await GamePostsService.list({ limit: 20 });
                setAllGames(games);
            } catch (err) {
                console.error("Error loading games for carousel:", err);
            }
        };

        fetchGame();
        fetchAllGames();
    }, [slug, providedData]);

    const carouselGames = allGames.length > 0
        ? Array.from({ length: Math.min(5, allGames.length) }, (_, i) => {
            const g = allGames[(carouselIndex + i - 2 + allGames.length) % allGames.length];
            return {
                id: g.id || g.game_post_id,
                title: g.title || "Untitled",
                image: g.poster_url || "/images/a.png",
                slug: g.slug
            };
        })
        : Array.from({ length: 5 }, (_, i) => games[(carouselIndex + i - 2 + games.length) % games.length]);

    const prevSlide = () => setCarouselIndex((prev) => (prev - 1 + allGames.length) % Math.max(allGames.length, 1));
    const nextSlide = () => setCarouselIndex((prev) => (prev + 1) % Math.max(allGames.length, 1));

    if (loading) {
        return (
            <main className="bg-bg-primary text-text-primary min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="text-xl font-black uppercase tracking-widest">Loading...</div>
                </div>
            </main>
        );
    }

    if (error || !game) {
        return (
            <main className="bg-bg-primary text-text-primary min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="text-xl font-black uppercase tracking-widest mb-4">Error</div>
                    <div className="text-text-muted mb-8">{error || "Game not found"}</div>
                    <Button variant="primary" onClick={() => navigate('/')}>
                        Back to Games
                    </Button>
                </div>
            </main>
        );
    }

    return (
        <main className="bg-bg-primary text-text-primary font-sans selection:bg-brand-white selection:text-brand-black">
            {/* ================= HERO SECTION ================= */}
            <Section className="relative min-h-screen flex items-center bg-bg-surface" padding="pt-32 pb-24">
                <div className="flex flex-col lg:flex-row items-center gap-20">
                    <div className="flex-1 space-y-12">
                        <div className="space-y-6">
                            <div className="flex gap-4 items-center">
                                <PlatformIcons platforms={game.platforms} iconSize="text-xl" className="text-white/60" />
                                <span className="w-8 h-divider bg-white/20"></span>
                                <span className="text-xs font-black tracking-widest text-text-muted font-jetmono uppercase">
                                    GAME BY: {game.developer}
                                </span>
                            </div>
                            <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.9] text-text-primary">
                                {game.game_title || "Untitled"}
                            </h1>
                            <div className="flex gap-4">
                                {game.genres && game.genres.length > 0 ? (
                                    game.genres.map((genre) => (
                                        <span key={genre} className="px-6 py-2 border border-white/20 rounded-sm text-xs font-black font-jetmono uppercase tracking-widest text-text-muted">
                                            {genre}
                                        </span>
                                    ))
                                ) : (
                                    <span className="px-6 py-2 border border-white/20 rounded-sm text-xs font-black font-jetmono uppercase tracking-widest text-text-muted">
                                        GAME
                                    </span>
                                )}
                            </div>
                        </div>

                        <p className="max-w-xl text-sm text-text-muted font-jetmono uppercase leading-relaxed tracking-widest">
                            {game.game_desc_short}
                        </p>

                        <div className="flex gap-6">
                            {game.trailer_url && (
                                <Button 
                                    variant="primary"
                                    onClick={() => window.open(game.trailer_url, '_blank')}
                                >
                                    WATCH TRAILER ↗
                                </Button>
                            )}
                            <Button variant="ghost">
                                GET THE GAME
                            </Button>
                        </div>
                    </div>

                    <div className="w-full lg:w-1/2 aspect-video bg-bg-surface rounded-3xl overflow-hidden border border-border-dark grayscale flex items-center justify-center relative group">
                        <img src={game.game_image_url || "/images/a.png"} className="w-full h-full object-cover grayscale opacity-50 group-hover:opacity-80 transition-opacity" alt={game.game_title} />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white text-2xl group-hover:scale-110 transition-transform">
                                ▶
                            </div>
                        </div>
                    </div>
                </div>
            </Section>

            {/* ================= STORY & SPECS ================= */}
            <Section className="bg-bg-primary">
                <div className="flex flex-col lg:flex-row gap-32">
                    <div className="flex-1 space-y-16">
                        <h2 className="heading-lg tracking-tight">STORYLINE</h2>
                        <div className="space-y-10 text-sm text-text-muted font-jetmono uppercase leading-[2] tracking-widest">
                            {game.storyline_desc && game.storyline_desc.length > 0 ? (
                                game.storyline_desc.map((desc, i) => (
                                    <p key={i}>{desc}</p>
                                ))
                            ) : (
                                <p>No storyline available.</p>
                            )}
                        </div>
                    </div>

                    <Card variant="elevated" padding="lg" hover={false}>
                        <div className="grid grid-cols-1 gap-10">
                            <div className="space-y-3">
                                <p className="text-xs font-black text-text-muted font-jetmono uppercase tracking-widest">PUBLISHER</p>
                                <p className="text-sm font-black uppercase tracking-widest text-text-primary">{game.publisher}</p>
                            </div>
                            <div className="space-y-3">
                                <p className="text-xs font-black text-text-muted font-jetmono uppercase tracking-widest">RELEASE DATE</p>
                                <p className="text-sm font-black uppercase tracking-widest text-text-primary">{formatDate(game.release_date)}</p>
                            </div>
                            <div className="space-y-3">
                                <p className="text-xs font-black text-text-muted font-jetmono uppercase tracking-widest">DEVELOPER</p>
                                <p className="text-sm font-black uppercase tracking-widest text-text-primary">{game.developer}</p>
                            </div>
                            <div className="space-y-3">
                                <p className="text-xs font-black text-text-muted font-jetmono uppercase tracking-widest">PLATFORMS</p>
                                <div className="flex gap-4">
                                    <PlatformIcons platforms={game.platforms} iconSize="text-2xl" className="text-text-primary" />
                                </div>
                            </div>
                        </div>
                    </Card>
                </div>
            </Section>

            {/* ================= GAMEPLAY ================= */}
            <Section className="bg-brand-white text-brand-black">
                <div className="flex flex-col lg:flex-row gap-24 items-center">
                    <div className="flex-1 space-y-12">
                        <h2 className="heading-lg tracking-tight text-brand-black">GAMEPLAY</h2>
                        <div className="space-y-8 text-sm text-brand-black/70 font-jetmono uppercase leading-[2] tracking-widest">
                            <p>{game.gameplay_para}</p>
                            <ul className="space-y-4">
                                <li className="flex gap-4">
                                    <span className="font-black">•</span>
                                    <p><span className="font-black">PRECISION GUNPLAY:</span> SHOOTING MECHANICS REWARD ACCURACY, RECOIL CONTROL, AND CROSSHAIR PLACEMENT.</p>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="w-full lg:w-1/2 aspect-video bg-neutral-100 rounded-3xl overflow-hidden grayscale border border-black/5">
                        <img src="/images/a.png" className="w-full h-full object-cover grayscale opacity-80" alt="Gameplay" />
                    </div>
                </div>
            </Section>

            {/* ================= CONTROLS ================= */}
            <Section className="bg-bg-surface">
                <h2 className="heading-lg tracking-tight text-center mb-24 text-text-primary">QUICK CONTROL OVERVIEW</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {game.quick_control_overview && game.quick_control_overview.length > 0 ? (
                        game.quick_control_overview.map((item, i) => (
                        <Card key={i} variant="elevated" padding="lg" hover={true}>
                            <div className="w-12 h-12 bg-bg-primary text-text-primary border border-border-dark rounded-lg flex items-center justify-center font-black group-hover:bg-brand-white group-hover:text-brand-black transition-colors">
                                {i + 1}
                            </div>
                            <h3 className="text-xs font-black uppercase tracking-widest font-jetmono">{item.qco_title}</h3>
                            <p className="text-xs text-text-muted font-jetmono uppercase leading-relaxed tracking-wider group-hover:text-text-secondary transition-colors">
                                {item.qco_title_desc}
                            </p>
                        </Card>
                    ))) : (
                        <div className="col-span-full text-center text-text-muted font-jetmono text-sm">NO CONTROLS INFO AVAILABLE</div>
                    )}
                </div>
            </Section>

            {/* ================= MODES ================= */}
            <Section className="bg-bg-primary">
                <h2 className="heading-lg tracking-tight text-center mb-24 text-text-primary">GAME MODES</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {game.modes && game.modes.length > 0 ? (
                        game.modes.map((item, i) => (
                        <Card key={i} className="bg-bg-secondary p-12 flex flex-col items-center text-center space-y-8 group hover:bg-bg-surface text-text-primary border-border-dark" hover={true}>
                            <div className="w-20 h-20 rounded-full border border-border-dark flex items-center justify-center text-2xl group-hover:border-text-muted transition-colors">
                                ○
                            </div>
                            <h3 className="text-xs font-black uppercase tracking-widest font-jetmono">{item.mode_title}</h3>
                            <p className="text-xs text-text-muted font-jetmono uppercase leading-relaxed tracking-wider group-hover:text-text-secondary transition-colors">
                                {item.mode_titledesc}
                            </p>
                        </Card>
                    ))) : (
                        <div className="col-span-full text-center text-text-muted font-jetmono text-sm">NO MODES AVAILABLE</div>
                    )}
                </div>
            </Section>

            {/* ================= REVIEWS ================= */}
            <Section className="bg-bg-surface">
                <h2 className="heading-lg tracking-tight text-center mb-24">REVIEWS</h2>

                <div className="space-y-32">
                    {/* Expert Reviews */}
                    <div className="space-y-12">
                        <h3 className="text-xs font-black text-text-muted font-jetmono uppercase tracking-widest text-center">EXPERT ANALYSIS</h3>
                        <div className="flex overflow-hidden relative py-8">
                            <div className="flex gap-8 animate-marquee-left">
                                {game.expert_reviews && game.expert_reviews.length > 0 ? (
                                    [...game.expert_reviews, ...game.expert_reviews].map((item, i) => (
                                    <div key={i} className="bg-bg-secondary border border-border-dark p-10 rounded-3xl w-96 shrink-0 space-y-6">
                                        <div className="flex justify-between items-center">
                                            <span className="text-xs font-black font-jetmono text-text-muted uppercase">
                                                {item.rating}{item.max_rating ? `/${item.max_rating}` : ''}
                                            </span>
                                            <span className="text-xs font-black font-jetmono text-white/40 uppercase">EXPERT CRITIC</span>
                                        </div>
                                        <p className="text-sm text-text-primary font-jetmono uppercase leading-relaxed tracking-wide">"{item.quote || item.review}"</p>
                                        <p className="text-xs font-black uppercase tracking-widest text-text-muted">— {item.site || item.name}</p>
                                    </div>
                                    ))
                                ) : (
                                    <div className="text-center text-text-muted w-full">No expert reviews available.</div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Community Reviews */}
                    <div className="space-y-12">
                        <h3 className="text-xs font-black text-text-muted font-jetmono uppercase tracking-widest text-center">COMMUNITY FEEDBACK</h3>
                        <div className="flex overflow-hidden relative py-8">
                            <div className="flex gap-8 animate-marquee-right">
                                {game.user_reviews && game.user_reviews.length > 0 ? (
                                    [...game.user_reviews, ...game.user_reviews].map((item, i) => (
                                    <div key={i} className="bg-bg-secondary border border-border-dark p-10 rounded-3xl w-96 shrink-0 space-y-6">
                                        <div className="flex justify-between items-center">
                                            <span className="text-xs font-black font-jetmono text-text-muted uppercase">{item.rating}/5</span>
                                            <span className="text-xs font-black font-jetmono text-white/40 uppercase">VERIFIED PLAYER</span>
                                        </div>
                                        <p className="text-sm text-text-primary font-jetmono uppercase leading-relaxed tracking-wide">"{item.comment || item.review}"</p>
                                        <p className="text-xs font-black uppercase tracking-widest text-text-muted">— {item.username || item.name}</p>
                                    </div>
                                    ))
                                ) : (
                                    <div className="text-center text-text-muted w-full">No user reviews available.</div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </Section>

            {/* ================= PURCHASE BLOCK ================= */}
            <Section className="bg-brand-white text-brand-black">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                    <div className="bg-brand-black text-brand-white p-20 rounded-3xl space-y-12 flex flex-col justify-between border border-border-dark">
                        <div className="space-y-6">
                            <h2 className="text-heading-md font-black uppercase tracking-tight">GET THE GAME</h2>
                            <p className="text-sm text-text-secondary font-jetmono uppercase tracking-widest leading-relaxed">
                                AVAILABLE ON ALL MAJOR PLATFORMS. SYSTEM REQUIREMENTS APPLY.
                            </p>
                        </div>
                        <div className="flex gap-8 items-center bg-white/5 p-6 rounded-2xl w-fit">
                            <PlatformIcons platforms={['PC', 'Xbox', 'PlayStation', 'Nintendo']} iconSize="text-4xl" className="text-white" />
                        </div>
                        <Button variant="primary" size="lg">
                            PURCHASE NOW ↗
                        </Button>
                    </div>

                    <div className="space-y-10">
                        <div className="bg-neutral-100 p-12 border border-black/5 space-y-8 text-brand-black rounded-card">
                            <h3 className="text-xs font-black uppercase tracking-widest font-jetmono">DLCS & UPDATES</h3>
                            <ul className="space-y-4">
                                {game.dlc_pt && game.dlc_pt.length > 0 ? (
                                    game.dlc_pt.map((pt, i) => (
                                        <li key={i} className="text-xs text-brand-black/60 font-jetmono uppercase tracking-widest flex gap-4">
                                            <span className="text-brand-black font-black">/</span> {pt}
                                        </li>
                                    ))
                                ) : (
                                    <li className="text-xs text-brand-black/60 font-jetmono uppercase tracking-widest">No DLCs available</li>
                                )}
                            </ul>
                        </div>
                        <div className="bg-neutral-100 p-12 border border-black/5 space-y-8 text-brand-black rounded-card">
                            <h3 className="text-xs font-black uppercase tracking-widest font-jetmono">AWARDS & ACHIEVEMENTS</h3>
                            <ul className="space-y-4">
                                {game.aa_pt && game.aa_pt.length > 0 ? (
                                    game.aa_pt.map((pt, i) => (
                                        <li key={i} className="text-xs text-brand-black/60 font-jetmono uppercase tracking-widest flex gap-4">
                                            <span className="text-brand-black font-black">★</span> {pt}
                                        </li>
                                    ))
                                ) : (
                                    <li className="text-xs text-brand-black/60 font-jetmono uppercase tracking-widest">No awards available</li>
                                )}
                            </ul>
                        </div>
                    </div>
                </div>
            </Section>

            {/* ================= MORE GAMES ================= */}
            <Section className="bg-bg-secondary text-text-primary border-t border-border-dark">
                <div className="flex justify-between items-end mb-24 border-b border-white/10 pb-8">
                    <h2 className="heading-lg tracking-tight text-text-primary">MORE GAMES LIKE THIS</h2>
                    <div className="flex gap-4 pb-4">
                        <button onClick={prevSlide} className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-text-primary hover:bg-brand-white hover:text-brand-black transition-all">←</button>
                        <button onClick={nextSlide} className="w-12 h-12 rounded-full bg-brand-white flex items-center justify-center text-brand-black hover:bg-neutral-800 hover:text-white transition-all">→</button>
                    </div>
                </div>

                <div className="relative h-viewport-60 flex justify-center items-center">
                    {carouselGames.map((game, index) => {
                        const isCenter = index === 2;
                        const isAdjacent = index === 1 || index === 3;

                        return (
                            <div key={game.id} className="absolute transition-all duration-700"
                                style={{
                                    transform: `translateX(${(index - 2) * 16}rem) scale(${isCenter ? 1 : isAdjacent ? 0.85 : 0.7})`,
                                    zIndex: isCenter ? 20 : isAdjacent ? 10 : 0,
                                    opacity: isCenter ? 1 : isAdjacent ? 0.6 : 0.3
                                }}>
                                <div className={`w-64 aspect-[3/4] rounded-3xl overflow-hidden relative border-4 border-transparent ${isCenter ? 'border-brand-white shadow-2xl scale-105' : ''}`}>
                                    <img src={game.image} className="absolute inset-0 w-full h-full object-cover grayscale" />
                                    <div className="absolute inset-0 bg-black/40 p-10 flex flex-col justify-end text-center">
                                        <h3 className="text-white text-xs font-black uppercase tracking-widest mb-6">{game.title}</h3>
                                        {isCenter && game.slug && (
                                            <Button 
                                                variant="primary" 
                                                size="sm"
                                                onClick={() => navigate(`/game/${game.slug}`)}
                                            >
                                                EXPLORE →
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </Section>

            {/* ================= COMMUNITY HUB ================= */}
            <Section className="bg-brand-white text-brand-black">
                <h2 className="heading-lg tracking-tight text-center mb-24 text-brand-black">COMMUNITY HUB</h2>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                    <div className="lg:col-span-2 space-y-8">
                        <div className="flex justify-between items-center px-4">
                            <h3 className="text-xs font-black text-brand-black/50 font-jetmono uppercase tracking-widest">LIVE CHATROOM</h3>
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                <span className="text-xs text-brand-black/50 font-jetmono uppercase tracking-widest">@@GZONEOFFICIAL</span>
                            </div>
                        </div>
                        <div className="bg-neutral-100 rounded-3xl p-10 min-h-96 flex flex-col border border-black/5">
                            <div className="flex-1 overflow-y-auto space-y-8 p-4">
                                <div className="flex gap-4">
                                    <div className="w-10 h-10 rounded-full bg-brand-black shrink-0"></div>
                                    <div className="bg-white border border-black/5 p-6 rounded-2xl rounded-tl-none max-w-lg">
                                        <p className="text-xs text-brand-black/70 font-jetmono uppercase leading-relaxed tracking-wider">
                                            <span className="font-black text-brand-black">@GZONESPHERE:</span> FREE-FOR-ALL MODE FOCUSED PURELY ON COMBAT. USED PRIMARILY FOR WARM-UPS, AIM TRAINING, AND MECHANICAL IMPROVEMENT.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-8 flex gap-4 bg-white p-4 rounded-2xl border border-black/10">
                                <input type="text" placeholder="TYPE MESSAGE" className="flex-1 bg-transparent px-4 py-2 text-xs font-jetmono uppercase tracking-widest outline-none" />
                                <Button variant="dark" size="sm">
                                    SEND →
                                </Button>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-8">
                        <h3 className="text-xs font-black text-brand-black/50 font-jetmono uppercase tracking-widest px-4">SHARE REVIEW</h3>
                        <div className="bg-brand-black text-brand-white rounded-3xl p-12 min-h-96 flex flex-col justify-between shadow-2xl">
                            <div className="space-y-10">
                                <div className="flex justify-between items-center">
                                    <span className="text-xs font-black font-jetmono text-text-muted uppercase">RATING</span>
                                    <span className="text-xl font-black">{rating}/10</span>
                                </div>
                                <input type="range" min="1" max="10" className="w-full accent-brand-white h-1 bg-white/10 rounded-lg appearance-none cursor-pointer" value={rating} onChange={(e) => setRating(e.target.value)} />

                                <div className="space-y-4">
                                    <label className="text-xs font-black font-jetmono text-text-muted uppercase">CATEGORY</label>
                                    <div className="relative">
                                        <select className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-5 text-xs font-jetmono uppercase tracking-widest appearance-none outline-none text-white">
                                            <option>GAMER</option>
                                            <option>CRITIC</option>
                                        </select>
                                        <span className="absolute right-6 top-1/2 -translate-y-1/2 text-white/40">▾</span>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <textarea placeholder="YOUR REVIEW" className="w-full h-32 bg-white/5 border border-white/10 rounded-2xl p-6 text-xs font-jetmono uppercase tracking-widest outline-none resize-none placeholder:text-text-muted text-white"></textarea>
                                <Button variant="primary" size="lg" fullWidth>
                                    POST REVIEW →
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </Section>

            {/* ================= CRITIC LOGIN ================= */}
            <Section className="bg-bg-primary border-t border-border-dark">
                <div className="bg-bg-secondary border border-border-dark p-20 rounded-3xl flex flex-col lg:flex-row items-center justify-between gap-12">
                    <div className="space-y-4">
                        <h2 className="text-heading-md font-black uppercase tracking-tight text-text-primary">CRITIC RATING</h2>
                        <p className="text-sm text-text-muted font-jetmono uppercase tracking-widest leading-relaxed">
                            LOGIN AS CRITIC TO SUBMIT YOUR PROFESSIONAL REVIEW
                        </p>
                    </div>
                    <div className="flex gap-4 w-full lg:w-auto">
                        <input type="email" placeholder="E-MAIL" className="flex-1 lg:w-80 bg-white/5 border border-white/10 px-8 py-5 text-xs font-jetmono uppercase tracking-widest outline-none focus:border-white/40 transition-all text-white rounded-input" />
                        <Button variant="primary" size="lg">
                            LOGIN →
                        </Button>
                    </div>
                </div>
            </Section>

            {/* ================= SOCIALS ================= */}
            <Section className="bg-brand-white text-brand-black border-t border-black/5">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
                    <h2 className="heading-lg tracking-tight text-brand-black">JOIN COMMUNITY</h2>
                    <div className="flex gap-12 text-3xl">
                        <FaWhatsapp className="hover:scale-125 transition-transform cursor-pointer" />
                        <FaInstagram className="hover:scale-125 transition-transform cursor-pointer" />
                        <FaYoutube className="hover:scale-125 transition-transform cursor-pointer" />
                        <FaLinkedin className="hover:scale-125 transition-transform cursor-pointer" />
                        <FaDiscord className="hover:scale-125 transition-transform cursor-pointer" />
                    </div>
                </div>
            </Section>
        </main>
    );
};

export default Gamepost