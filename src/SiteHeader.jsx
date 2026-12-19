export default function SiteHeader({ children }) {
  return <header className="site-header"><div className="wrap header-row">
    <strong className="brand">Smart Sensors</strong>
    <nav aria-label="Main navigation">{children}</nav>
  </div></header>;
}
