/**
 * ============================================================
 * AboutMain Component
 * ============================================================
 */

import React from 'react';
import Section from '../../components/layouts/Section';

import Card from '../../components/ui/Card';

// Sample testimonials/reviews data
const testimonials = [
  { name: "PlayerOne", review: "Addictive gameplay and intense matches." },
  { name: "AceShooter", review: "Every round feels meaningful." },
  { name: "ClutchKing", review: "Best FPS to play with friends." },
];

const AboutMain = () => {
  return (
    <>
      <main className="bg-bg-primary overflow-x-hidden text-text-primary">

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
          title="ABOUT GZONESPHERE"
          subtitle="GAMING IS ONE OF THE MOST POWERFUL CULTURES OF OUR GENERATION. IT CONNECTS BILLIONS OF PEOPLE, FUELS CREATIVITY, BUILDS SKILLS, AND SHAPES IDENTITIES."
        />

        {/* ========================================
            PROBLEM STATEMENT SECTION
            ======================================== */}
        <Section className="bg-bg-primary" padding="py-40">
          <div className="flex flex-col lg:flex-row items-center gap-24">
            <div className="flex-1 space-y-10">
              <div className="space-y-6 text-sm text-text-muted font-jetmono uppercase leading-[1.8] tracking-wider">
                <p>Yet despite its scale, gaming today is deeply fragmented.</p>
                <p>Gamers are forced to split their time, identity, and effort across multiple platforms—one to compete, another to create content, another to find opportunities, another to socialize.</p>
                <p>Communities become chaotic. Progress becomes invisible. Opportunities feel scattered and inconsistent.</p>
                <p>The result is a gaming experience that feels disjointed, despite being global.</p>
              </div>
            </div>

            <div className="w-full lg:w-96 min-h-80 bg-bg-surface border border-border-dark rounded-2xl flex items-center justify-center grayscale">
              <span className="text-text-muted font-jetmono text-xs uppercase tracking-widest">FRAGMENTATION_VIZ</span>
            </div>
          </div>

          <div className="mt-40 text-center">
            <h2 className="heading-lg text-text-primary tracking-widest leading-none">
              GZONESPHERE WAS CREATED TO CHANGE THAT.
            </h2>
          </div>
        </Section>

        {/* ========================================
            UNIFIED ECOSYSTEM SECTION
            ======================================== */}
        <Section className="bg-brand-white text-brand-black" padding="py-40">
          <div className="flex flex-col items-center text-center gap-20">
            <div className="max-w-4xl space-y-10">
              <h2 className="heading-lg text-brand-black">A UNIFIED GAMING ECOSYSTEM</h2>
              <p className="text-sm font-jetmono uppercase leading-relaxed text-brand-black/70">
                GzoneSphere is being built as a unified gaming ecosystem—a single, structured environment where gaming identity, growth, creativity, and connection live together.
              </p>
              <p className="text-xl font-black uppercase tracking-[0.2em] border-y border-black/10 py-6">
                At its core, GzoneSphere is centered around one gaming identity.
              </p>
            </div>

            {/* Scrolling Testimonial Pills (Inverse Theme) */}
            <div className="w-full overflow-hidden py-10">
              <div className="flex gap-10 animate-marquee-right">
                {[...testimonials, ...testimonials, ...testimonials].map((item, i) => (
                  <div
                    key={`testimonial-${i}`}
                    className="min-w-96 bg-brand-black text-brand-white p-10 rounded-2xl flex flex-col justify-between h-48 border-none"
                  >
                    <p className="font-jetmono text-sm uppercase tracking-wide">"{item.review}"</p>
                    <p className="text-xs font-black tracking-widest uppercase text-text-muted">/ {item.name}</p>
                  </div>
                ))}
              </div>
            </div>

            <p className="max-w-3xl text-sm font-jetmono uppercase leading-relaxed text-brand-black/50">
              Instead of starting over on every platform, your presence lives in one place—evolving as you compete, create, learn, and connect. This is not about adding more features. It's about removing fragmentation.
            </p>
          </div>
        </Section>

        {/* ========================================
            PHILOSOPHY SECTION
            ======================================== */}
        <Section className="bg-bg-primary" padding="py-40">
          <div className="flex flex-col lg:flex-row items-center gap-32">
            <div className="w-full lg:w-96 min-h-96 bg-bg-surface border border-border-dark rounded-3xl flex items-center justify-center grayscale overflow-hidden">
              <span className="text-text-muted font-jetmono text-xs uppercase tracking-widest">CULTURE_DYNAMICS</span>
            </div>

            <div className="flex-1 space-y-12">
              <h2 className="heading-lg text-text-primary">OUR PHILOSOPHY</h2>
              <div className="space-y-8 text-sm text-text-muted font-jetmono uppercase leading-relaxed">
                <p className="text-2xl text-text-primary font-black">
                  We believe gaming has outgrown the idea of being <span className="text-text-secondary underline">"JUST A GAME."</span>
                </p>

                <div className="grid grid-cols-2 gap-y-6 gap-x-12">
                  {[
                    "A competitive pursuit",
                    "A career ambition",
                    "A creative outlet",
                    "A social anchor",
                    "A learning platform",
                    "An identity builder"
                  ].map((pill) => (
                    <div key={pill} className="flex items-center gap-4 text-text-primary">
                      <div className="w-2 h-2 bg-brand-white rounded-full" />
                      <span className="text-xs font-bold tracking-widest">{pill}</span>
                    </div>
                  ))}
                </div>

                <p className="pt-8 border-t border-white/10">
                  Yet the infrastructure for this reality doesn't exist. Most platforms still treat gaming as isolated entertainment—missing the opportunity to build a unified system for people who live, create, and compete in gaming every day.
                </p>
              </div>
            </div>
          </div>
        </Section>

        {/* ========================================
            PLATFORM PILLARS SECTION
            ======================================== */}
        <Section
          className="bg-bg-surface text-text-primary"
          padding="py-40"
          width="content"
          title="BUILT IN LAYERS"
          description="THE FOUNDATION OF THE GZONESPHERE ECOSYSTEM"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
            {[
              { title: "One Gaming Identity", desc: "A single, evolving profile that represents your gaming journey—from competitive achievements to content creation." },
              { title: "Structured Competition", desc: "Organized tournaments and ranked systems that bring legitimacy to competitive gaming at every level." },
              { title: "Content & Creativity", desc: "Tools for guides, reviews, and analysis—building reputation and contributing to the community." },
              { title: "Community & Connection", desc: "Meaningful connections with players, creators, and teams fostering long-term relationships." }
            ].map((pillar) => (
              <div key={pillar.title} className="bg-bg-secondary p-16 rounded-3xl border border-border-dark hover:bg-bg-primary flex flex-col gap-8 shadow-sm text-text-primary transition-colors">
                <h3 className="text-heading-md font-bold">{pillar.title}</h3>
                <p className="text-sm text-text-muted font-jetmono uppercase leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </Section>

        {/* ========================================
            CLOSING STATEMENT SECTION
            ======================================== */}
        <Section className="bg-bg-primary text-center" padding="py-60">
          <div className="space-y-12 max-w-5xl mx-auto">
            <h2 className="heading-xl text-text-primary tracking-tighter">
              THE FUTURE OF GAMING IS NOT MORE APPS.
            </h2>
            <div className="flex flex-col gap-4 text-sm text-text-muted font-jetmono uppercase tracking-[0.2em]">
              <p>GzoneSphere isn't just another platform.</p>
              <p>It's the foundation for how gaming identity, achievement, creativity, and community should work together.</p>
              <p className="text-text-primary font-black mt-8 text-xl">ONE ECOSYSTEM. INFINITE POSSIBILITIES.</p>
            </div>
          </div>
        </Section>

      </main>

      {/* ========================================
          CSS ANIMATIONS
          ======================================== */}
      {/* Marquee animation for scrolling testimonials */}
      <style jsx>{`
        @keyframes marquee-right {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-marquee-right {
          animation: marquee-right 20s linear infinite;
        }
      `}</style>
    </>
  );
};

export default AboutMain;