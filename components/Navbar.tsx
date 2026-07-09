type NavbarLink = {
  label: string;
  href: string;
};

type NavbarProps = {
  links: NavbarLink[];
  ctaLabel: string;
  ctaHref: string;
};

export default function Navbar({ links, ctaLabel, ctaHref }: NavbarProps) {
  return (
    <nav>
      <a href="#" className="nav-logo">
        Hamdi <em>Zeramdini</em>
      </a>
      <ul className="nav-links">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
      <a href={ctaHref} className="nav-cta">
        {ctaLabel}
      </a>
    </nav>
  );
}
