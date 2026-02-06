import React, { useState, useEffect, useCallback, useRef } from 'react';
import Sidebar from '../components/Sidebar';
import GamepostAdmin from './Games/AdminGames';
import GamePostsService from '../../services/gameposts';

// ============================================================
// SHARED ADMIN UI COMPONENTS
// ============================================================

export const Input = ({
  type = "text",
  variant = "default",
  size = "md",
  error = false,
  disabled = false,
  placeholder = "",
  value,
  onChange,
  ...props
}) => {
  const variants = {
    default: "bg-bg-surface border-border-dark text-text-primary focus:border-brand-white",
    admin: "bg-admin-surface border-admin-border text-admin-text-primary focus:border-brand-white",
  };

  const sizes = {
    sm: "px-3 py-2 text-xs",
    md: "px-4 py-3 text-sm",
    lg: "px-6 py-4 text-base",
  };

  const baseClasses = "w-full rounded-admin-input border font-jetmono uppercase tracking-widest outline-none transition-colors placeholder:text-admin-text-muted";
  const variantClasses = variants[variant] || variants.default;
  const sizeClasses = sizes[size] || sizes.md;
  const errorClasses = error ? "border-accent-red focus:border-accent-red" : "";
  const disabledClasses = disabled ? "opacity-50 cursor-not-allowed" : "";

  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses} ${sizeClasses} ${errorClasses} ${disabledClasses}`}
      {...props}
    />
  );
};

export const Select = ({
  variant = "default",
  size = "md",
  options = [],
  value,
  onChange,
  disabled = false,
  placeholder = "Select...",
  ...props
}) => {
  const variants = {
    default: "bg-bg-surface border-border-dark text-text-primary focus:border-brand-white",
    admin: "bg-admin-surface border-admin-border text-admin-text-primary focus:border-brand-white",
    light: "bg-brand-white border-border-light text-brand-black focus:border-brand-black",
  };

  const sizes = {
    sm: "px-3 py-2 text-xs",
    md: "px-4 py-3 text-sm",
    lg: "px-6 py-4 text-base",
  };

  const baseClasses = "w-full rounded-admin-input border font-jetmono uppercase tracking-widest outline-none transition-colors cursor-pointer appearance-none";
  const variantClasses = variants[variant] || variants.default;
  const sizeClasses = sizes[size] || sizes.md;
  const disabledClasses = disabled ? "opacity-50 cursor-not-allowed" : "";

  return (
    <div className="relative">
      <select
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={`${baseClasses} ${variantClasses} ${sizeClasses} ${disabledClasses}`}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option, index) => (
          <option key={index} value={typeof option === 'string' ? option : option.value}>
            {typeof option === 'string' ? option : option.label}
          </option>
        ))}
      </select>
      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-admin-text-muted pointer-events-none">▾</span>
    </div>
  );
};

export const AdminFormField = ({
  label,
  type = 'text',
  value,
  onChange,
  placeholder = '',
  options = [],
  rows = 4,
  required = false,
  className = '',
  ...rest
}) => {
  const renderInput = () => {
    switch (type) {
      case 'textarea':
        return (
          <textarea
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            rows={rows}
            required={required}
            className="admin-input"
            {...rest}
          />
        );

      case 'select':
        return (
          <Select
            variant="admin"
            size="md"
            options={options}
            value={value}
            onChange={onChange}
            required={required}
            {...rest}
          />
        );

      default:
        return (
          <Input
            variant="admin"
            size="md"
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            {...rest}
          />
        );
    }
  };

  return (
    <div className={className}>
      <label className="admin-label">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {renderInput()}
    </div>
  );
};





const AdminDash = () => {
  const [activeSection, setActiveSection] = useState("DASHBOARD");
  const [activeSubSection, setActiveSubSection] = useState(null);

  return (
    <>
      <div className='flex'>
        <Sidebar
          activeSection={activeSection}
          activeSubSection={activeSubSection}
          onNavigate={({ section, subSection }) => {
            setActiveSection(section);
            setActiveSubSection(subSection);
          }}
        />
        <main className="admin-main">
          {/* Top bar */}
          <header className="flex items-center justify-between pb-8">
            <div className="flex flex-col">
              <h1 className="admin-heading-title">
                {activeSubSection ? `${activeSection} / ${activeSubSection}` : "ADMIN PANEL"}
              </h1>
            </div>

            <div className="flex items-center gap-6">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search for News, Game Post, Community Post etc."
                  className="admin-search-input w-96 h-12"
                />
                <span className="absolute right-6 top-1/2 -translate-y-1/2 text-admin-text-muted text-lg pointer-events-none">🔍</span>
              </div>

              <button 
                className="admin-btn-pill h-12 gap-2"
                onClick={() => {
                  setActiveSection("GAME POSTS");
                  setActiveSubSection("BASIC GAME INFO");
                }}
              >
                <span className="text-lg">+</span> CREATE
              </button>

              <div className="flex items-center gap-4">
                <div className="h-10 w-10 flex items-center justify-center text-admin-text-secondary text-2xl cursor-pointer">🔔</div>
                <div className="h-10 w-10 rounded-full bg-admin-border-dark cursor-pointer overflow-hidden border border-admin-border">
                  <img src="https://ui-avatars.com/api/?name=Admin+Name&background=525252&color=fff" alt="Avatar" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </header>

          <div className="animate-fade-in">
            {activeSection === "DASHBOARD" && <DashboardMain onNavigate={(s, sub) => { setActiveSection(s); setActiveSubSection(sub); }} />}
            {activeSection === "GAME POSTS" && <GamepostAdmin activeSubSection={activeSubSection} />}
          </div>

        </main>
      </div>
    </>
  )
}

// ============================================================
// HELPERS
// ============================================================

/** Turn an ISO date string into a human-friendly relative time. */
function timeAgo(dateStr) {
  if (!dateStr) return "—";
  const now = Date.now();
  const then = new Date(dateStr).getTime();
  const seconds = Math.floor((now - then) / 1000);
  if (seconds < 60) return "Just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} Min${minutes > 1 ? "s" : ""} Ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} Hr${hours > 1 ? "s" : ""} Ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days} Day${days > 1 ? "s" : ""} Ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months} Month${months > 1 ? "s" : ""} Ago`;
  return `${Math.floor(months / 12)} Year${Math.floor(months / 12) > 1 ? "s" : ""} Ago`;
}

const statusBadge = (status) => {
  const map = {
    published: "text-green-400",
    draft: "text-yellow-400",
    scheduled: "text-blue-400",
  };
  return map[status] || "text-admin-text-muted";
};

// ============================================================
// DASHBOARD MAIN (DYNAMIC)
// ============================================================

const DashboardMain = ({ onNavigate }) => {
  const [posts, setPosts] = useState([]);
  const [meta, setMeta] = useState({ total: 0, published: 0, drafts: 0, scheduled: 0 });
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const fetchedRef = useRef(false);

  const fetchData = useCallback(async () => {
    try {
      const res = await GamePostsService.adminList({ limit: 50 });
      if (res && res.items) {
        setPosts(res.items);
        setMeta(res.meta || {});
      }
    } catch (err) {
      console.error("Dashboard fetch failed:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!fetchedRef.current) {
      fetchedRef.current = true;
      fetchData();
    }
  }, [fetchData]);

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return;
    setDeletingId(id);
    try {
      await GamePostsService.delete(id);
      setPosts((prev) => prev.filter((p) => p.id !== id));
      setMeta((prev) => ({ ...prev, total: Math.max(0, prev.total - 1) }));
    } catch (err) {
      console.error("Delete failed:", err);
    } finally {
      setDeletingId(null);
    }
  };

  const handleView = (slug) => {
    if (slug) window.open(`/games/${slug}`, "_blank");
  };

  // Skeleton row for loading state
  const SkeletonRow = () => (
    <tr className="admin-table-row">
      {Array.from({ length: 7 }).map((_, i) => (
        <td key={i} className="admin-table-cell">
          <div className="h-4 bg-admin-border rounded animate-pulse" style={{ width: i === 1 ? "80%" : "60%" }} />
        </td>
      ))}
      <td className="admin-table-cell"><div className="h-4 w-16 bg-admin-border rounded animate-pulse ml-auto" /></td>
    </tr>
  );

  return (
    <section className="space-y-12">
      {/* STATS */}
      <section className="admin-stat-container">
        {[
          { count: meta.total ?? 0, label: "TOTAL POSTS" },
          { count: meta.published ?? 0, label: "PUBLISHED" },
          { count: meta.drafts ?? 0, label: "DRAFTS" },
          { count: meta.scheduled ?? 0, label: "SCHEDULED" },
        ].map((item, index) => (
          <div key={index} className="admin-stat-card">
            <p className="admin-stat-number">{loading ? "—" : item.count}</p>
            <p className="admin-stat-label">{item.label}</p>
          </div>
        ))}
      </section>

      {/* QUICK ACTIONS */}
      <section className="bg-admin-surface border border-admin-border rounded-xl p-8 flex items-center justify-between">
        <p className="text-[10px] font-black text-admin-text-muted uppercase font-inter tracking-[0.2em]">
          WHAT DO YOU WANT TO DO?
        </p>
        <div className="flex flex-wrap gap-4">
          {["CREATE GAME POST", "CREATE NEWS", "CREATE COMMUNITY POST", "WRITE REVIEW"].map((action, index) => (
            <button
              key={index}
              className="admin-btn-pill"
              onClick={() => {
                if (action === "CREATE GAME POST" && onNavigate) {
                  onNavigate("GAME POSTS", "BASIC GAME INFO");
                }
              }}
            >+ {action}</button>
          ))}
        </div>
      </section>

      {/* CONTENT LIST */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <span className="admin-section-header">Content List</span>
          <button className="admin-btn-outline" onClick={() => { setLoading(true); fetchedRef.current = false; fetchData(); }}>
            REFRESH
          </button>
        </div>

        <div className="overflow-hidden">
          <table className="admin-table-styled">
            <thead>
              <tr className="admin-table-header">
                <th>S NO.</th>
                <th colSpan={2}>TITLE</th>
                <th>TYPE</th>
                <th>STATUS</th>
                <th>UPDATED</th>
                <th>AUTHOR</th>
                <th className="text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array.from({ length: 4 }).map((_, i) => <SkeletonRow key={i} />)
              ) : posts.length === 0 ? (
                <tr className="admin-table-row">
                  <td colSpan={8} className="admin-table-cell text-center opacity-50 py-12">
                    No game posts yet. Click "+ CREATE" to add one.
                  </td>
                </tr>
              ) : (
                posts.map((row, index) => (
                  <tr key={row.id} className={`admin-table-row ${deletingId === row.id ? "opacity-40 pointer-events-none" : ""}`}>
                    <td className="admin-table-cell font-jetmono opacity-50">{String(index + 1).padStart(2, "0")}</td>
                    <td colSpan={2} className="admin-table-cell font-bold text-admin-text-primary truncate max-w-[200px]">{row.title}</td>
                    <td className="admin-table-cell uppercase">Game</td>
                    <td className={`admin-table-cell capitalize ${statusBadge(row.status)}`}>{row.status}</td>
                    <td className="admin-table-cell">{timeAgo(row.updated_at)}</td>
                    <td className="admin-table-cell">Admin</td>
                    <td className="admin-table-cell">
                      <div className="flex justify-end gap-4 text-lg">
                        <span className="cursor-pointer hover:text-admin-primary transition-colors" title="View" onClick={() => handleView(row.slug)}>👁</span>
                        <span className="cursor-pointer hover:text-admin-primary transition-colors" title="Edit">✏</span>
                        <span className="cursor-pointer hover:text-red-500 transition-colors" title="Delete" onClick={() => handleDelete(row.id, row.title)}>🗑</span>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </section>
  );
};

export default AdminDash