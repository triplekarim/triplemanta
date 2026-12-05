import { useCallback, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import "../../styles/navbar.css";
// the logo goes into the page's HTML rather than in an <img>, so it's drawn with the page instead of a moment after:
// no blink when a full page load (between the site and the docs) redraws the bar
import mantaLogo from "../../assets/manta.svg?raw";

const SPRING = { type: "spring", stiffness: 420, damping: 38, mass: 0.8 };
const PANEL = { duration: 0.32, ease: [0.16, 1, 0.3, 1] };
// how long the pointer may leave the trigger/panel before the menu closes (crossing the gap between them)
const CLOSE_DELAY = 140;

const STATUS = { free: "Free", available: "Available", updating: "Update coming", "coming-soon": "Coming soon" };

function activeFromPath(path) {
  if (path.startsWith("/products")) return "products";
  if (path.startsWith("/games")) return "games";
  if (path.startsWith("/about")) return "about";
  if (path.startsWith("/docs")) return "docs";
  return null;
}

// the product's tile: the Triton logo for the framework, the line emblem for products with `menuIcon`, nothing for the rest
function Swatch({ product }) {
  const { hue, kind, emblem, logo } = product;
  if (kind !== "framework" && !emblem && !logo) return null;
  return (
    <span className={`mm-swatch${kind === "framework" ? " mm-swatch-logo" : ""}`} aria-hidden="true" style={{ "--h1": hue[0], "--h2": hue[1] }}>
      {kind === "framework" ? (
        <img src="/triton.svg" alt="" width="928" height="879" />
      ) : logo ? (
        <img className="mm-swatch-icon" src={logo} alt="" width="100" height="100" />
      ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {emblem.map((d) => (
            <path key={d} d={d} />
          ))}
        </svg>
      )}
    </span>
  );
}

function ProductLink({ product, big = false, onNavigate }) {
  return (
    <a href={product.href} className={`mm-item${big ? " mm-item-big" : ""}`} onClick={onNavigate}>
      <Swatch product={product} />
      <span className="mm-item-text">
        <span className="mm-item-title">
          {product.title}
          {/* "Available" is the norm now, so only the exceptions get a badge */}
          {product.status !== "available" && <span className={`mm-badge mm-badge-${product.status}`}>{STATUS[product.status]}</span>}
        </span>
        <span className="mm-item-tagline">{product.tagline}</span>
      </span>
    </a>
  );
}

function ArrowUpRight() {
  return (
    <svg className="navbar-cta-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

function GameLink({ game, onNavigate }) {
  return (
    <a href={game.href} className="mm-game" onClick={onNavigate}>
      <img src={game.thumb} alt="" width="480" height="270" loading="lazy" decoding="async" />
      <span className="mm-item-text">
        <span className="mm-item-title">
          {game.title}
          <span className="mm-badge mm-badge-coming-soon">{game.status}</span>
        </span>
        <span className="mm-item-tagline">{game.tagline}</span>
      </span>
    </a>
  );
}

/**
 * @typedef {{ title: string, tagline: string, status: keyof typeof STATUS, kind: string, hue: [string, string], emblem?: string[], logo?: string, href: string }} NavProduct
 * @typedef {{ title: string, tagline: string, status: string, thumb: string, href: string }} NavGame
 */

/**
 * Site-wide top bar: logo, links, and a Products menu that opens on hover (or click / keyboard)
 * and lists every product with its tagline. Below 56rem the links fold into a full-screen sheet.
 * On docs pages, `search` (an Astro slot) is the docs search, shown beside the Discord button.
 *
 * @param {{ products: NavProduct[], games: NavGame[], links: Record<string, string>, initialPath?: string, search?: import("react").ReactNode }} props
 */
export default function Navbar({ products, games = [], links, initialPath = "/", search }) {
  const [path, setPath] = useState(initialPath);
  // which dropdown is open: "products", "games" or null
  const [menu, setMenu] = useState(null);
  const menuOpen = menu !== null;
  const [sheetOpen, setSheetOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef(0);
  const triggerRefs = useRef({});
  const menuId = useId();

  const framework = products.find((p) => p.kind === "framework");
  const systems = products.filter((p) => p.kind === "system");
  const companions = products.filter((p) => p.kind === "companion");
  const classics = products.filter((p) => p.kind === "classic");

  useEffect(() => {
    // the bar persists across view transitions, so follow the URL and close anything open
    const sync = () => {
      setPath(window.location.pathname);
      setMenu(null);
      setSheetOpen(false);
    };
    sync();
    document.addEventListener("astro:page-load", sync);
    return () => document.removeEventListener("astro:page-load", sync);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen && !sheetOpen) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      if (menu) triggerRefs.current[menu]?.focus();
      setMenu(null);
      setSheetOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu, menuOpen, sheetOpen]);

  // the sheet covers the page; stop it scrolling underneath
  useEffect(() => {
    document.documentElement.classList.toggle("sheet-open", sheetOpen);
  }, [sheetOpen]);

  // hover only for real pointers; touch taps go through onClick
  const openOnHover = useCallback((id) => (e) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(closeTimer.current);
    setMenu(id);
  }, []);
  // entering the panel keeps whichever menu is open
  const onPanelEnter = useCallback((e) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(closeTimer.current);
  }, []);
  const onHoverEnd = useCallback((e) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMenu(null), CLOSE_DELAY);
  }, []);
  const close = useCallback(() => setMenu(null), []);

  const active = menu ?? activeFromPath(path);
  const dropdowns = [
    { id: "products", label: "Products" },
    ...(games.length > 0 ? [{ id: "games", label: "Games" }] : []),
  ];
  const items = [
    { id: "docs", label: "Docs", href: links.docs },
    { id: "about", label: "About", href: "/about" },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <header className={`navbar${scrolled ? " is-scrolled" : ""}${menuOpen ? " is-open" : ""}`}>
        <div className="navbar-inner">
          <a href="/" className="navbar-logo" aria-label="tripleManta home">
            <span className="navbar-logo-mark" aria-hidden="true" dangerouslySetInnerHTML={{ __html: mantaLogo }} />
            <span>tripleManta</span>
          </a>

          <nav className="navbar-links" aria-label="Main">
            <ul>
              {dropdowns.map((d) => (
                <li key={d.id} onPointerEnter={openOnHover(d.id)} onPointerLeave={onHoverEnd}>
                  <button
                    ref={(el) => {
                      triggerRefs.current[d.id] = el;
                    }}
                    type="button"
                    className={`navbar-link${active === d.id ? " is-active" : ""}${menu === d.id ? " is-expanded" : ""}`}
                    aria-expanded={menu === d.id}
                    aria-controls={menuId}
                    onClick={() => setMenu((m) => (m === d.id ? null : d.id))}
                  >
                    {active === d.id && <motion.span layoutId="navbar-pill" className="navbar-pill" transition={SPRING} />}
                    <span className="navbar-label">{d.label}</span>
                    <svg className="navbar-caret" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                </li>
              ))}
              {items.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`navbar-link${active === item.id ? " is-active" : ""}`}
                    aria-current={active === item.id ? "page" : undefined}
                    {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {active === item.id && <motion.span layoutId="navbar-pill" className="navbar-pill" transition={SPRING} />}
                    <span className="navbar-label">{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="navbar-actions">
            {search && <div className="navbar-search">{search}</div>}
            <a className="btn navbar-cta" href={links.discord} target="_blank" rel="noopener noreferrer">
              Join our Discord
              <ArrowUpRight />
            </a>
            <button
              type="button"
              className={`navbar-burger${sheetOpen ? " is-open" : ""}`}
              aria-expanded={sheetOpen}
              aria-label={sheetOpen ? "Close menu" : "Open menu"}
              onClick={() => setSheetOpen((o) => !o)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id={menuId}
              className="mm"
              initial={{ opacity: 0, y: -8, clipPath: "inset(0 0 100% 0)" }}
              animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
              exit={{ opacity: 0, y: -4, clipPath: "inset(0 0 100% 0)", transition: { duration: 0.18 } }}
              transition={PANEL}
              onPointerEnter={onPanelEnter}
              onPointerLeave={onHoverEnd}
            >
              <AnimatePresence mode="wait" initial={false}>
              {menu === "games" ? (
                <motion.div
                  key="games"
                  className="mm-inner mm-inner-games"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.1 } }}
                  transition={{ duration: 0.18 }}
                >
                  <div className="mm-col">
                    <p className="mm-heading">Our games</p>
                    <div className="mm-games">
                      {games.map((g) => (
                        <GameLink key={g.href} game={g} onNavigate={close} />
                      ))}
                    </div>
                  </div>
                  <div className="mm-col mm-col-side">
                    <p className="mm-heading">Follow along</p>
                    <ul className="mm-classics">
                      <li>
                        <a href={links.roblox} target="_blank" rel="noopener noreferrer" onClick={close}>
                          Roblox group <span aria-hidden="true">↗</span>
                        </a>
                      </li>
                      <li>
                        <a href={links.discord} target="_blank" rel="noopener noreferrer" onClick={close}>
                          Discord <span aria-hidden="true">↗</span>
                        </a>
                      </li>
                    </ul>
                    <a href="/games" className="mm-all" onClick={close}>
                      All games <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </motion.div>
              ) : (
              <motion.div
                key="products"
                className="mm-inner"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.1 } }}
                transition={{ duration: 0.18 }}
              >
                {framework && (
                  <div className="mm-col mm-col-feature">
                    <p className="mm-heading">The foundation</p>
                    <ProductLink product={framework} big onNavigate={close} />
                  </div>
                )}
                <div className="mm-col">
                  <p className="mm-heading">Systems</p>
                  <div className="mm-grid">
                    {systems.map((p, i) => (
                      <motion.div
                        key={p.href}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ ...PANEL, delay: 0.04 + i * 0.03 }}
                      >
                        <ProductLink product={p} onNavigate={close} />
                      </motion.div>
                    ))}
                  </div>
                  <a href="/products" className="mm-all" onClick={close}>
                    All products <span aria-hidden="true">→</span>
                  </a>
                </div>
                {(companions.length > 0 || classics.length > 0) && (
                  <div className="mm-col mm-col-side">
                    {companions.length > 0 && (
                      <>
                        <p className="mm-heading">Companion</p>
                        {companions.map((p) => (
                          <ProductLink key={p.href} product={p} onNavigate={close} />
                        ))}
                      </>
                    )}
                    {classics.length > 0 && (
                      <>
                        <p className="mm-heading mm-heading-gap">Classics</p>
                        <ul className="mm-classics">
                          {classics.map((p) => (
                            <li key={p.href}>
                              <a href={p.href} onClick={close}>
                                {p.title}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>
                )}
              </motion.div>
              )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mm-scrim"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {sheetOpen && (
          <motion.div
            className="sheet"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            transition={PANEL}
          >
            <nav className="sheet-inner" aria-label="Main">
              <p className="mm-heading">Products</p>
              <div className="sheet-products">
                {products
                  .filter((p) => p.kind !== "classic")
                  .map((p) => (
                    <ProductLink key={p.href} product={p} />
                  ))}
              </div>
              {games.length > 0 && (
                <>
                  <p className="mm-heading">Games</p>
                  <div className="sheet-products">
                    {games.map((g) => (
                      <GameLink key={g.href} game={g} />
                    ))}
                  </div>
                </>
              )}
              <ul className="sheet-links">
                {[
                  { id: "products", label: "All products", href: "/products" },
                  ...(games.length > 0 ? [{ id: "games", label: "All games", href: "/games" }] : []),
                  ...items,
                ].map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ ...PANEL, delay: 0.05 + i * 0.04 }}
                  >
                    <a href={item.href} {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <a className="btn" href={links.discord} target="_blank" rel="noopener noreferrer">
                Join our Discord
                <ArrowUpRight />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
