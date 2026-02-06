const AdminCard = ({ title, actions, children }) => (
    <section style={{ padding: "var(--admin-card-padding)" }} className="bg-admin-surface border border-admin-border rounded-xl">
        {title && (
            <header className="mb-8 flex justify-between items-center">
                <h3 className="admin-section-header">{title}</h3>
                {actions}
            </header>
        )}
        {children}
    </section>
);

export default AdminCard;
