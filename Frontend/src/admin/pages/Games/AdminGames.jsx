import Gamepost from '../../../public/pages/Games/Gamepost';
import { useState } from 'react';
import AdminSection from '../../components/AdminSection';
import AdminCard from '../../components/AdminCard';
import AdminDynamicList from '../../components/AdminDynamicList';
import React from 'react';
import GamePostsService from '../../../services/gameposts';
import { useNavigate } from 'react-router-dom';

// ============================================================
// INLINE SUB-COMPONENTS
// ============================================================

const BasicInformation = ({ data, setData }) => {
  return (
    <AdminSection heading="BASIC INFORMATION" sub="Enter the core details for the game post">
      <AdminCard title="HERO SECTION">
        <form className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <AdminFormField label="Game Title" type="text" value={data.title} onChange={(e) => setData({ ...data, title: e.target.value })} placeholder="Input title for the post" required />
          <AdminFormField label="Short Description" type="text" value={data.short_description} onChange={(e) => setData({ ...data, short_description: e.target.value })} placeholder="Short line for the game intro" required />
          <AdminFormField label="Hero Background Image" type="text" value={data.poster_url} onChange={(e) => setData({ ...data, poster_url: e.target.value })} placeholder="Paste image URL" />
        </form>
      </AdminCard>

      <AdminDynamicList
        title="GENRES"
        label="Game Genres"
        values={data.genres || []}
        onChange={(v) => setData({ ...data, genres: v })}
      />

      <AdminDynamicList
        title="PLATFORMS"
        label="Supported Platforms"
        values={data.platforms || []}
        onChange={(v) => setData({ ...data, platforms: v })}
      />

      <AdminCard title="SIDEBAR EXTRAS">
        <form className="space-y-6 w-full">
          <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
            <AdminFormField label="Developer" type="text" value={data.developer} onChange={(e) => setData({ ...data, developer: e.target.value })} placeholder="Developer name" />
            <AdminFormField label="Publisher" type="text" value={data.publisher} onChange={(e) => setData({ ...data, publisher: e.target.value })} placeholder="Publisher name" />
            <AdminFormField label="Release Date" type="date" value={data.release_date} onChange={(e) => setData({ ...data, release_date: e.target.value })} />
            {/* Using poster_url again if game_cover_image was meant to be same, or separate if supported. 
                Backend only has poster_url. We'll reuse it or user can use images list. */}
          </div>
        </form>
      </AdminCard>
    </AdminSection>
  );
};

const StoryandContent = ({ data, setData }) => {
  const handleAddGameplayBlock = () => setData({ ...data, gameplay: [...data.gameplay, { gameplay_title: "", gameplay_title_desc: "" }] });
  const handleRemoveGameplayBlock = () => setData({ ...data, gameplay: data.gameplay.length > 1 ? data.gameplay.slice(0, -1) : data.gameplay });
  const handleGameplayTitleChange = (index, value) => { const updated = [...data.gameplay]; updated[index] = { ...updated[index], gameplay_title: value }; setData({ ...data, gameplay: updated }); };
  const handleGameplayDescChange = (index, value) => { const updated = [...data.gameplay]; updated[index] = { ...updated[index], gameplay_title_desc: value }; setData({ ...data, gameplay: updated }); };

  return (
    <AdminSection heading="STORY & CONTENT" sub="Add storyline and gameplay details">
      <AdminDynamicList
        title="STORYLINE"
        label="Storyline Paragraphs"
        values={data.storyline_paragraphs || []}
        onChange={(v) => setData({ ...data, storyline_paragraphs: v })}
      />

      <AdminCard title="HERO ASSETS">
        <form className="w-full">
           {/* Backend uses poster_url for hero bg. We map this field to it too if needed, or maybe it's 'carousel'? 
               Let's assume poster_url is the main one. */}
          <AdminFormField label="Hero Background Image" type="text" value={data.poster_url} onChange={(e) => setData({ ...data, poster_url: e.target.value })} placeholder="Paste image URL" />
        </form>
      </AdminCard>

      <AdminCard
        title="GAMEPLAY BLOCKS"
        actions={
          <div className="flex gap-3">
            <button type="button" onClick={handleAddGameplayBlock} className="admin-btn-pill">ADD BLOCK</button>
            <button type="button" onClick={handleRemoveGameplayBlock} className="admin-btn-outline">REMOVE BLOCK</button>
          </div>
        }
      >
        <form className="w-full space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full py-1.5"><label className="block text-sm font-semibold">Gameplay Title</label><label className="block text-sm font-semibold">Gameplay Description</label></div>
          {data.gameplay.map((block, index) => (
            <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full items-start">
              <input type="text" value={block.gameplay_title} onChange={(e) => handleGameplayTitleChange(index, e.target.value)} placeholder={`Title ${index + 1} `} className="w-full h-10 rounded-lg border border-admin-border px-4 focus:outline-none focus:border-admin-primary" />
              <input type="text" value={block.gameplay_title_desc || ''} onChange={(e) => handleGameplayDescChange(index, e.target.value)} placeholder={`Desc ${index + 1} `} className="w-full h-10 rounded-lg border border-admin-border px-4 focus:outline-none focus:border-admin-primary" />
            </div>
          ))}
          <AdminFormField label="General Gameplay Description" type="text" value={data.gameplay_paragraph} onChange={(e) => setData({ ...data, gameplay_paragraph: e.target.value })} placeholder="General description" />
        </form>
      </AdminCard>
    </AdminSection>
  );
};

const Media = ({ data, setData }) => (
  <AdminSection heading="MEDIA" sub="Add YouTube and Cloud media">
    <AdminCard title="VIDEO">
      <form className="w-full">
        <AdminFormField label="YouTube Video" type="text" value={data.trailer_url} onChange={(e) => setData({ ...data, trailer_url: e.target.value })} placeholder="YouTube URL" />
      </form>
    </AdminCard>

    <AdminDynamicList
      title="CAROUSEL IMAGES"
      label="Cloud Media URLs"
      values={data.images || []}
      onChange={(v) => setData({ ...data, images: v })}
    />
  </AdminSection>
);

const QuickOverview = ({ data, setData }) => {
  const handleAddQCO = () => setData({ ...data, quick_control_overview: [...data.quick_control_overview, { qco_title: "", qco_title_desc: "" }] });
  const handleRemoveQCO = () => setData({ ...data, quick_control_overview: data.quick_control_overview.length > 1 ? data.quick_control_overview.slice(0, -1) : data.quick_control_overview });
  const handleQCOTitleChange = (index, value) => { const updated = [...data.quick_control_overview]; updated[index] = { ...updated[index], qco_title: value }; setData({ ...data, quick_control_overview: updated }); };
  const handleQCODescChange = (index, value) => { const updated = [...data.quick_control_overview]; updated[index] = { ...updated[index], qco_title_desc: value }; setData({ ...data, quick_control_overview: updated }); };
  const handleAddMode = () => setData({ ...data, modes: [...data.modes, { mode_title: "", mode_titledesc: "" }] });
  const handleRemoveMode = () => setData({ ...data, modes: data.modes.length > 1 ? data.modes.slice(0, -1) : data.modes });
  const handleModeTitleChange = (index, value) => { const updated = [...data.modes]; updated[index] = { ...updated[index], mode_title: value }; setData({ ...data, modes: updated }); };
  const handleModeDescChange = (index, value) => { const updated = [...data.modes]; updated[index] = { ...updated[index], mode_titledesc: value }; setData({ ...data, modes: updated }); };

  return (
    <AdminSection heading="QUICK OVERVIEW" sub="Add quick controls and modes">
      <AdminCard
        title="QUICK CONTROL OVERVIEW"
        actions={
          <div className="flex gap-3">
            <button type="button" onClick={handleAddQCO} className="admin-btn-pill">ADD PARA</button>
            <button type="button" onClick={handleRemoveQCO} className="admin-btn-outline">REMOVE PARA</button>
          </div>
        }
      >
        <form className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full py-1.5"><label className="block text-sm font-semibold">QCO Title</label><label className="block text-sm font-semibold">QCO Description</label></div>
          <div className='w-full space-y-8'>{data.quick_control_overview.map((item, index) => <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full items-start"><input type="text" value={item.qco_title} onChange={(e) => handleQCOTitleChange(index, e.target.value)} placeholder={`Title ${index + 1} `} className="admin-input" /><input type="text" value={item.qco_title_desc} onChange={(e) => handleQCODescChange(index, e.target.value)} placeholder={`Desc ${index + 1} `} className="admin-input" /></div>)}</div>
        </form>
      </AdminCard>

      <AdminCard
        title="MODES"
        actions={
          <div className="flex gap-3">
            <button type="button" onClick={handleAddMode} className="admin-btn-pill">ADD MODES</button>
            <button type="button" onClick={handleRemoveMode} className="admin-btn-outline">REMOVE MODES</button>
          </div>
        }
      >
        <form className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full py-1.5"><label className="block text-sm font-semibold">Mode Title</label><label className="block text-sm font-semibold">Mode Description</label></div>
          <div className='w-full space-y-8'>{data.modes.map((mode, index) => <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full items-start"><input type="text" value={mode.mode_title} onChange={(e) => handleModeTitleChange(index, e.target.value)} placeholder={`Title ${index + 1} `} className="admin-input" /><input type="text" value={mode.mode_titledesc} onChange={(e) => handleModeDescChange(index, e.target.value)} placeholder={`Desc ${index + 1} `} className="admin-input" /></div>)}</div>
        </form>
      </AdminCard>
    </AdminSection>
  );
};

const SystemRequirements = ({ data, setData }) => (
  <AdminSection heading="SYSTEM REQUIREMENTS" sub="Define system specs">
    <AdminCard title="MINIMUM REQUIREMENTS">
      <form className="space-y-6 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full items-start">
          <AdminFormField label="Operating System" type="text" value={data?.os_min || ''} onChange={(e) => setData({ ...data, os_min: e.target.value })} placeholder="Windows 10" />
          <AdminFormField label="Processor" type="text" value={data?.processor_min || ''} onChange={(e) => setData({ ...data, processor_min: e.target.value })} placeholder="Intel Core i5" />
          <AdminFormField label="Memory" type="text" value={data?.memory_min || ''} onChange={(e) => setData({ ...data, memory_min: e.target.value })} placeholder="8 GB RAM" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full items-start">
          <AdminFormField label="Graphics" type="text" value={data?.graphics_min || ''} onChange={(e) => setData({ ...data, graphics_min: e.target.value })} placeholder="NVIDIA GTX 960" />
          <AdminFormField label="Storage" type="text" value={data?.storage_min || ''} onChange={(e) => setData({ ...data, storage_min: e.target.value })} placeholder="50 GB" />
          <AdminFormField label="DirectX Version" type="text" value={data?.directx || ''} onChange={(e) => setData({ ...data, directx: e.target.value })} placeholder="Version 11" />
        </div>
      </form>
    </AdminCard>

    <AdminCard title="RECOMMENDED REQUIREMENTS">
      <form className="space-y-6 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full items-start">
          <AdminFormField label="Operating System" type="text" value={data?.os_rec || ''} onChange={(e) => setData({ ...data, os_rec: e.target.value })} placeholder="Windows 11" />
          <AdminFormField label="Processor" type="text" value={data?.processor_rec || ''} onChange={(e) => setData({ ...data, processor_rec: e.target.value })} placeholder="Intel Core i7" />
          <AdminFormField label="Memory" type="text" value={data?.memory_rec || ''} onChange={(e) => setData({ ...data, memory_rec: e.target.value })} placeholder="16 GB RAM" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full items-start">
          <AdminFormField label="Graphics" type="text" value={data?.graphics_rec || ''} onChange={(e) => setData({ ...data, graphics_rec: e.target.value })} placeholder="NVIDIA RTX 3070" />
          <AdminFormField label="Storage" type="text" value={data?.storage_rec || ''} onChange={(e) => setData({ ...data, storage_rec: e.target.value })} placeholder="50 GB SSD" />
          <AdminFormField label="DirectX Version" type="text" value={data?.directx_rec || ''} onChange={(e) => setData({ ...data, directx_rec: e.target.value })} placeholder="Version 12" />
        </div>
      </form>
    </AdminCard>
  </AdminSection>
);

const StoresandExtras = ({ data, setData }) => {
  return (
    <AdminSection heading="STORE & EXTRAS" sub="Add links, DLCs, and achievements">
      <AdminDynamicList
        title="GET GAME"
        label="Affiliate Links"
        values={data?.get_game || [""]}
        onChange={(v) => setData({ ...data, get_game: v })}
      />

      <AdminDynamicList
        title="SOCIAL LINKS"
        label="Community / Social URLs"
        values={data?.join_our_community || [""]}
        onChange={(v) => setData({ ...data, join_our_community: v })}
      />

      <AdminDynamicList
        title="DLCS"
        label="DLC Points"
        values={data?.dlcs || [""]}
        onChange={(v) => setData({ ...data, dlcs: v })}
      />

      <AdminDynamicList
        title="AWARDS"
        label="Achievement Points"
        values={data?.awards || [""]}
        onChange={(v) => setData({ ...data, awards: v })}
      />
    </AdminSection>
  );
};

const Reviews = ({ data, setData }) => (
  <AdminSection heading="REVIEWS & COMMUNITY" sub="Add expert reviews and ratings">
    <AdminCard title="REVIEWS">
      <form className="w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-3"><label className="block text-sm font-semibold">Expert Review 1</label><label className="block text-sm font-semibold">Expert Review 2</label><label className="block text-sm font-semibold">Best Review</label></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          <AdminFormField type="text" value={data?.expert_review_1 || ''} onChange={(e) => setData({ ...data, expert_review_1: e.target.value })} placeholder="IGN - 9/10" />
          <AdminFormField type="text" value={data?.expert_review_2 || ''} onChange={(e) => setData({ ...data, expert_review_2: e.target.value })} placeholder="GameSpot - 8.5/10" />
          <AdminFormField type="text" value={data?.best_review || ''} onChange={(e) => setData({ ...data, best_review: e.target.value })} placeholder="Polygon - 10/10" />
        </div>
      </form>
    </AdminCard>

    <AdminCard title="COMMUNITY HUB">
      <form className="w-full"><AdminFormField label="User Rating" type="text" value={data?.user_rating || ''} onChange={(e) => setData({ ...data, user_rating: e.target.value })} placeholder="4.5/5" /></form>
    </AdminCard>
  </AdminSection>
);

// Helper component for form fields
const AdminFormField = ({ label, type = "text", value, onChange, placeholder, required = false }) => (
  <div className="space-y-1.5 w-full">
    {label && <label className="block text-sm font-semibold text-admin-text-secondary">{label} {required && <span className="text-red-500">*</span>}</label>}
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      className="admin-input w-full"
    />
  </div>
);

// ============================================================
// MAIN COMPONENT
// ============================================================

// ============================================================
// SPINNER COMPONENT
// ============================================================
const Spinner = () => (
  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
  </svg>
);

// ============================================================
// TOAST NOTIFICATION COMPONENT
// ============================================================
const Toast = ({ show, type, message, onClose }) => {
  React.useEffect(() => {
    if (show) {
      const timer = setTimeout(onClose, 4000);
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  if (!show) return null;

  const isSuccess = type === 'success';
  const bgColor = isSuccess ? 'bg-green-500' : 'bg-red-500';
  const icon = isSuccess ? (
    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  ) : (
    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );

  return (
    <div className="fixed top-6 right-6 z-[9999] animate-slide-in-right">
      <div className={`${bgColor} text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-4 min-w-[320px]`}>
        <div className="flex-shrink-0 bg-white/20 rounded-full p-1.5">
          {icon}
        </div>
        <div className="flex-1">
          <p className="font-bold text-sm uppercase tracking-wide">{isSuccess ? 'Success' : 'Error'}</p>
          <p className="text-sm text-white/90 mt-0.5">{message}</p>
        </div>
        <button onClick={onClose} className="flex-shrink-0 text-white/70 hover:text-white transition-colors">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
};

const GamepostAdmin = ({ activeSubSection }) => {
  const navigate = useNavigate();
  
  // Clean initial state matching backend schema as close as possible
  const emptyState = {
    title: "",
    short_description: "",
    poster_url: "",
    trailer_url: "",
    developer: "",
    publisher: "",
    release_date: "",
    genres: [],
    platforms: [],
    
    // Story
    storyline_paragraphs: [], // Will join on save
    
    // Gameplay
    gameplay: [{ gameplay_title: "", gameplay_title_desc: "" }],
    gameplay_paragraph: "",
    
    // Media
    images: [],
    
    // Controls & Modes
    quick_control_overview: [{ qco_title: "", qco_title_desc: "" }], // Will map to dict
    modes: [{ mode_title: "", mode_titledesc: "" }],
    
    // Sys Req
    os_min: "", processor_min: "", memory_min: "", graphics_min: "", storage_min: "", directx: "",
    os_rec: "", processor_rec: "", memory_rec: "", graphics_rec: "", storage_rec: "", directx_rec: "",
    
    // Extras
    get_game: [],
    join_our_community: [],
    dlcs: [],
    awards: [],
    
    // Reviews
    expert_review_1: "",
    expert_review_2: "",
    best_review: "",
    user_rating: "",
    
    status: "published"
  };

  const [draft, setDraft] = useState(emptyState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState({ show: false, type: 'success', message: '' });

  const showToast = (type, message) => setToast({ show: true, type, message });
  const hideToast = () => setToast({ show: false, type: 'success', message: '' });

  const handleSave = async () => {
    setIsSubmitting(true);
    try {
      // Final mapping before sending to backend
      const payload = {
        ...draft,
        storyline: Array.isArray(draft.storyline_paragraphs) ? draft.storyline_paragraphs.join('\n\n') : draft.storyline_paragraphs,
        
        // Convert QCO list to Controls dict
        controls: draft.quick_control_overview.reduce((acc, item) => {
          if (item.qco_title) {
            acc[item.qco_title] = [item.qco_title_desc];
          }
          return acc;
        }, {}),
        
        // Map expert reviews from individual fields to list
        expert_reviews: [
            { site: "Review 1", quote: draft.expert_review_1 },
            { site: "Review 2", quote: draft.expert_review_2 },
            { site: "Best", quote: draft.best_review }
        ].filter(r => r.quote),
        
        // User review placeholder
        user_reviews: draft.user_rating ? [{ username: "Community", rating: Math.round(parseFloat(draft.user_rating)) }] : []
      };

      console.log("Saving payload:", payload);
      
      if (GamePostsService.create) {
        const result = await GamePostsService.create(payload);
        showToast('success', `Gamepost "${draft.title || 'Untitled'}" published successfully!`);
      } else {
        console.error("GamePostsService.create is missing!");
        showToast('error', 'System Error: Service not connected.');
      }
      
    } catch (error) {
      console.error("Save failed:", error);
      showToast('error', error.message || 'Failed to publish gamepost.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderContent = () => {
    switch (activeSubSection) {
      case "BASIC GAME INFO":
        return <BasicInformation data={draft} setData={setDraft} />;
      case "STORY & CONTENT":
        return <StoryandContent data={draft} setData={setDraft} />;
      case "MEDIA":
        return <Media data={draft} setData={setDraft} />;
      case "QUICK OVERVIEW":
        return <QuickOverview data={draft} setData={setDraft} />;
      case "SYSTEM REQUIREMENTS":
        return <SystemRequirements data={draft} setData={setDraft} />;
      case "STORE & EXTRAS":
        return <StoresandExtras data={draft} setData={setDraft} />;
      case "REVIEWS & COMMUNITY":
        return <Reviews data={draft} setData={setDraft} />;
      case "PREVIEW":
        // Map draft to structure expected by transformGameData in Gamepost
        const previewData = {
             ...draft,
             storyline: draft.storyline_paragraphs,
             controls: draft.quick_control_overview.reduce((acc, item) => {
                 if(item.qco_title) acc[item.qco_title] = [item.qco_title_desc];
                 return acc;
             }, {}),
             // Map simple paragraph string to object structure expected by transformer
             gameplay: [{ paragraph: draft.gameplay_paragraph }],
             
             // Map reviews for preview
             expert_reviews: [
                { site: "Review 1", quote: draft.expert_review_1 },
                { site: "Review 2", quote: draft.expert_review_2 },
                { site: "Best", quote: draft.best_review }
             ].filter(r => r.quote),
             
             user_reviews: draft.user_rating ? [{ username: "Community", rating: parseFloat(draft.user_rating) }] : []
        };
        return <Gamepost data={previewData} />;
      default:
        return <BasicInformation data={draft} setData={setDraft} />;
    }
  };

  return (
    <article className="animate-fade-in relative space-y-8">
      <Toast show={toast.show} type={toast.type} message={toast.message} onClose={hideToast} />
      {renderContent()}
      <div className="flex justify-end pt-8 border-t border-admin-border">
        <button 
            onClick={handleSave}
            disabled={isSubmitting}
            className={`bg-brand-primary text-black font-bold py-3 px-8 rounded-lg hover:bg-brand-primary/90 transition-all shadow-lg uppercase tracking-wide flex items-center gap-3 ${isSubmitting ? 'opacity-70 cursor-wait scale-95' : 'hover:scale-[1.02]'}`}
        >
            {isSubmitting && <Spinner />}
            {isSubmitting ? "PUBLISHING..." : "PUBLISH GAMEPOST"}
        </button>
      </div>
    </article>
  );
};

export default GamepostAdmin;