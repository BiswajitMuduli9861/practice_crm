const AuthLayout = ({ eyebrow, title, description, children, footer }) => (
  <main className="auth-page">
    <section className="auth-card">
      <div className="brand-row">
        <span className="brand-mark">N</span>
        <span>Northstar CRM</span>
      </div>
      <div className="auth-heading">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="description">{description}</p>
      </div>
      {children}
      <div className="auth-footer">{footer}</div>
    </section>
    <aside className="auth-aside">
      <div className="aside-orb orb-one" />
      <div className="aside-orb orb-two" />
      <div className="aside-content">
        <span className="aside-label">YOUR WORKSPACE</span>
        <h2>Good relationships<br />make great business.</h2>
        <p>A calm place to keep your customers, conversations, and goals moving forward.</p>
        <div className="aside-note"><span className="status-dot" /> Everything in one place</div>
      </div>
      <span className="aside-caption">A little more clarity, every day.</span>
    </aside>
  </main>
);

export default AuthLayout;
