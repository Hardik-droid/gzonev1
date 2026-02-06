const AdminSection = ({ heading, sub, children }) => (
    <section>
        <header className="mb-10">
            <h2 className="admin-heading-title mb-2">{heading}</h2>
            <p className="text-sm text-admin-text-muted uppercase tracking-widest">{sub}</p>
        </header>

        <article style={{ gap: "var(--admin-section-gap)" }} className="flex flex-col">
            {children}
        </article>
    </section>
);

export default AdminSection;
