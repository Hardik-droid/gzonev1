import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Section from '../../components/layouts/Section';

import Button from '../../components/ui/Button';
import { Input, Select } from '../../../admin/pages/AdminDash';

export default function Inputblog() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  return (
    <>
      <main className="w-full min-h-screen bg-bg-primary text-text-primary pb-32">
        {/* ================= HERO SECTION ================= */}
        <Section
          width="wide"
          padding="py-24"
          className="bg-bg-secondary"
          align="center"
          headingTag="h1"
          headingSize="xl"
          title="CREATE NEW CONTENT"
          subtitle="SHARE YOUR INSIGHTS, REVIEWS, AND STORIES WITH THE GZONESPHERE COMMUNITY."
        />

        {/* ================= EDITOR AREA ================= */}
        <Section className="bg-bg-primary" padding="py-12">
          {/* Breadcrumb */}
          <div className="text-xs font-black font-jetmono text-text-muted uppercase tracking-widest mb-12">
            BACK TO BLOGS / WRITE A BLOG
          </div>

          {/* Navigation / Status */}
          <div className="flex justify-between items-center mb-16">
            <Button
              onClick={() => navigate('/blogpost')}
              variant="ghost"
              size="sm"
            >
              <span>‹</span> BACK TO BLOGS
            </Button>
            <div className="px-6 py-3 border border-border-dark rounded-button text-xs font-black font-jetmono text-text-muted tracking-widest">
              UNSAVED
            </div>
          </div>

          {/* Form Fields */}
          <div className="space-y-8">
            {/* Metadata Selects */}
            <div className="flex gap-4">
              <Select
                variant="default"
                size="sm"
                options={['BLOG CATEGORY', 'REVIEW', 'GUIDE', 'NEWS']}
              />
              <Select
                variant="default"
                size="sm"
                options={['BLOG TYPE', 'ARTICLE', 'TUTORIAL', 'OPINION']}
              />
            </div>

            {/* Title Input */}
            <Input
              type="text"
              placeholder="INPUT BLOG TITLE"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              variant="default"
              size="lg"
            />

            {/* Content Area */}
            <textarea
              placeholder="INPUT BLOG CONTENT"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full bg-bg-surface border border-border-dark rounded-input p-6 text-sm font-black font-jetmono uppercase tracking-[0.1em] text-text-primary placeholder:text-text-muted focus:border-text-primary transition-all outline-none min-h-[400px] leading-relaxed"
            />
          </div>
        </Section>

        {/* ================= STICKY FOOTER ================= */}
        <div className="fixed bottom-0 left-0 w-full bg-bg-primary/95 backdrop-blur-md border-t border-border-dark py-8 z-50">
          <div className="container-content flex gap-6">
            <Button variant="primary" size="lg" fullWidth>
              PUBLISH BLOG ↗
            </Button>
            <Button variant="ghost" size="lg" fullWidth>
              SAVE AS DRAFT
            </Button>
          </div>
        </div>

      </main>
    </>
  );
}