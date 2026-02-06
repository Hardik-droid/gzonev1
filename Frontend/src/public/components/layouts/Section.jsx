import React from 'react';

const Section = ({
    children,

    // Layout & Grid
    width = "standard", // 'wide', 'content', 'standard'
    className = "",
    containerClassName = "",
    padding = "py-32",
    id = "",

    // Header Content
    title,
    subtitle,
    description, // Alias for subtitle if preferred
    actions,

    // Header Styling
    align = "left", // 'left', 'center', 'right'
    headingSize = "lg", // 'xl', 'lg', 'md'
    headingTag = "h2",
    headerClassName = "mb-16",
    titleClassName = "",
    subtitleClassName = "text-text-muted text-sm max-w-xl leading-relaxed mt-4",
}) => {

    // Resolve container width
    const getContainerClass = () => {
        switch (width) {
            case 'wide': return 'container-wide';
            case 'content': return 'container-content';
            case 'standard':
            default: return 'container-standard';
        }
    };

    // Resolve heading size
    const getHeadingClass = () => {
        const base = titleClassName || "";
        switch (headingSize) {
            case 'xl': return `heading-xl ${base}`;
            case 'lg':
            default: return `heading-lg ${base}`;
        }
    };

    // Resolve Alignment
    const alignClass = align === 'center' ? 'text-center' : align === 'right' ? 'text-right' : 'text-left';
    const centerMx = align === 'center' ? 'mx-auto' : '';

    return (
        <section id={id} className={`w-full ${padding} ${className}`}>
            <div className={`${getContainerClass()} ${containerClassName}`}>

                {/* Header Section */}
                {(title || subtitle || description || actions) && (
                    <div className={`${headerClassName} ${alignClass}`}>
                        {title && React.createElement(headingTag, { className: getHeadingClass() }, title)}

                        {(subtitle || description) && (
                            <p className={`${subtitleClassName} ${centerMx}`}>
                                {subtitle || description}
                            </p>
                        )}

                        {actions && (
                            <div className={`mt-8 flex flex-wrap gap-4 ${align === 'center' ? 'justify-center' : align === 'right' ? 'justify-end' : ''}`}>
                                {actions}
                            </div>
                        )}
                    </div>
                )}

                {children}
            </div>
        </section>
    );
};

export default Section;
