import React from 'react';

/**
 * Reusable Sidebar Component
 * Used in Admin panels for navigation
 * 
 * Props:
 * - title: Sidebar title/branding
 * - menuItems: Array of menu item strings
 * - activeSection: Currently active section
 * - onSectionChange: Callback when section changes
 * - className: Additional custom classes
 */

const menuItems = [
    "DASHBOARD",
    "GAME POSTS",
    "NEWS",
    "COMMUNITY",
    "SYSTEM REQUIREMENTS",
    "REVIEWS",
    "SETTINGS"
];

const SUB_MENUS = {
    "GAME POSTS": [
        "BASIC GAME INFO",
        "STORY & CONTENT",
        "MEDIA",
        "QUICK OVERVIEW",
        "SYSTEM REQUIREMENTS",
        "STORE & EXTRAS",
        "REVIEWS & COMMUNITY",
        "PREVIEW"
    ]
};

const Sidebar = ({
    activeSection,
    activeSubSection,
    onNavigate,
    className = ''
}) => {
    const isSubMenuActive = !!activeSubSection;
    const currentMenuItems = isSubMenuActive ? SUB_MENUS[activeSection] : menuItems;
    const displayTitle = isSubMenuActive ? activeSection : "GzoneSphere";

    const handleItemClick = (item) => {
        if (SUB_MENUS[item]) {
            // Main menu item with sub-menu
            onNavigate({ section: item, subSection: SUB_MENUS[item][0] });
        } else if (isSubMenuActive) {
            // Sub-menu item click
            onNavigate({ section: activeSection, subSection: item });
        } else {
            // Normal main menu item
            onNavigate({ section: item, subSection: null });
        }
    };

    const handleBack = () => {
        onNavigate({ section: activeSection, subSection: null });
    };

    return (
        <aside className={`admin-sidebar ${className}`}>
            <h1 className="admin-heading-title text-2xl mb-12">
                {displayTitle}
            </h1>

            <nav className="flex flex-col gap-3 items-start">
                {isSubMenuActive && (
                    <button
                        onClick={handleBack}
                        className="flex items-center gap-3 px-6 py-4 rounded-xl text-admin-text-muted hover:text-admin-primary transition-all mb-4 group ring-1 ring-admin-border w-full"
                    >
                        <span className="group-hover:-translate-x-1 transition-transform">←</span>
                        <span className="text-[10px] font-black tracking-widest uppercase font-inter">BACK TO MAIN</span>
                    </button>
                )}

                {currentMenuItems.map((item) => (
                    <button
                        key={item}
                        onClick={() => handleItemClick(item)}
                        className={`admin-nav-item group ${(isSubMenuActive ? activeSubSection : activeSection) === item ? "active" : ""}`}
                    >
                        <span className={`transition-transform duration-300 ${(isSubMenuActive ? activeSubSection : activeSection) === item ? "translate-x-0" : "group-hover:translate-x-1"}`}>
                            {item}
                        </span>
                    </button>
                ))}
            </nav>
        </aside>
    );
};

export default Sidebar;
