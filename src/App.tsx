import { useEffect, useState } from "react";


/* ---------------- NAV ---------------- */
const NAV: { href: string; label: string }[] = [];

function NavBar({
  mobileOpen,
  setMobileOpen,
}: {
  mobileOpen: boolean;
  setMobileOpen: (v: boolean) => void;
}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="sticky top-0 z-50">
      {/* couche translucide “glass” + gradient très léger */}
      <div
        className={`border-b transition-shadow duration-300
        bg-white border-gray-200
        ${scrolled ? "shadow-md" : "shadow-none"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-16 md:h-20 flex items-center justify-between">
            {/* Logo */}
            <a href="/" className="flex items-center gap-2">
              <img src="/logo_header_yapluka.png" alt="Yapluka" className="h-10 sm:h-12 md:h-16 w-auto transition-transform duration-300 hover:scale-110" />
            </a>

            {/* Menu desktop (vide) */}
            <div className="hidden md:flex items-center gap-6 lg:gap-8">
              {NAV.map((it) => (
                <a
                  key={it.href}
                  href={it.href}
                  className="relative px-2 py-1 rounded-lg text-gray-700 hover:text-gray-900 transition
                             hover:bg-white/40 after:absolute after:left-1/2 after:-translate-x-1/2
                             after:-bottom-1 after:h-0.5 after:w-0 after:rounded-full
                             after:bg-gradient-to-r after:from-orange-400 after:to-orange-500
                             hover:after:w-3/4 after:transition-all"
                >
                  {it.label}
                </a>
              ))}
            </div>

            {/* Actions desktop : badge App Store uniquement */}
            <div className="hidden md:flex items-center gap-4">
              <a
                href="https://apps.apple.com/fr/app/yapluka-recettes-planning/id6754612982"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
                aria-label="Télécharger sur l'App Store"
              >
                <img
                  src="/badges/Appstore2.png"
                  alt="Disponible sur l’App Store"
                  className="h-8 sm:h-9 w-auto hover:opacity-90 hover:scale-105 transition-all duration-300"
                />
              </a>
            </div>

            {/* Bouton mobile */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Ouvrir le menu"
              className="md:hidden p-2 rounded-lg hover:bg-white/50 transition"
            >
              <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                {mobileOpen ? (
                  <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Drawer mobile : badge App Store uniquement */}
      {mobileOpen && (
        <div className="md:hidden border-b bg-white/95 backdrop-blur-xl border-gray-200 shadow-lg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 space-y-3">
            <a
              href="https://apps.apple.com/fr/app/yapluka-recettes-planning/id6754612982"
              target="_blank"
              rel="noopener noreferrer"
              className="block"
              aria-label="Télécharger sur l’App Store"
            >
              <img
                src="/badges/Appstore2.png"
                alt="Disponible sur l’App Store"
                className="h-10 sm:h-11 w-auto mx-auto hover:opacity-90 hover:scale-105 transition-all duration-300"
              />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

/* ---------------- APP ---------------- */
export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  /* Scroll-reveal */
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const el = e.target as HTMLElement;
          if (e.isIntersecting) el.classList.add("is-visible");
          else el.classList.remove("is-visible");
        }),
      { threshold: 0.12, rootMargin: "0px 0px -10% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* NAV */}
      <NavBar mobileOpen={mobileMenuOpen} setMobileOpen={setMobileMenuOpen} />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-t from-orange-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Colonne gauche : texte */}
            <div className="reveal">
              <div className="inline-flex items-center gap-2 sm:gap-3 px-3 sm:px-5 py-2 sm:py-3 border border-black/30 rounded-full text-xs sm:text-sm mb-4 sm:mb-6 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
                <span className="flex items-center justify-center">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-orange-500"></span>
                  </span>
                </span>
                <span className="text-gray-700 font-medium" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  Import depuis Instagram, TikTok, Facebook, YouTube
                </span>
                <div className="flex gap-1 sm:gap-2 ml-1 sm:ml-2">
                  <img src="/integrations/instagram.svg" alt="Instagram" className="h-3 w-3 sm:h-4 sm:w-4 opacity-70" />
                  <img src="/integrations/tiktok.svg" alt="TikTok" className="h-3 w-3 sm:h-4 sm:w-4 opacity-70" />
                  <img src="/integrations/facebook.svg" alt="Facebook" className="h-3 w-3 sm:h-4 sm:w-4 opacity-70" />
                  <svg className="h-3 w-3 sm:h-4 sm:w-4 opacity-70" viewBox="0 0 24 24" fill="#FF0000">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </div>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight" style={{ fontFamily: "'Gliker', sans-serif" }}>
                Toutes vos recettes au même endroit
              </h1>

              <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-6 sm:mb-8" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Importez, organisez et cuisinez vos recettes préférées depuis vos réseaux sociaux favoris en un clic.
              </p>

              {/* CTA unique : badge App Store */}
              <a
                href="https://apps.apple.com/fr/app/yapluka-recettes-planning/id6754612982"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block"
                aria-label="Télécharger sur l'App Store"
              >
                <img
                  src="/badges/Appstore2.png"
                  alt="Disponible sur l’App Store"
                  className="h-11 sm:h-12 w-auto hover:opacity-90 hover:scale-105 transition-all duration-300"
                />
              </a>
            </div>

            {/* Colonne droite : image seule, sans fond blanc */}
            <div className="relative reveal flex justify-center md:justify-end mt-8 md:mt-0">
              {/* halo orangé subtil */}
              <div className="absolute -z-10 top-1/2 right-1/2 md:right-0 md:translate-x-1/4 -translate-y-1/2 w-[250px] sm:w-[350px] md:w-[500px] h-[250px] sm:h-[350px] md:h-[500px] bg-orange-200/40 blur-3xl rounded-full"></div>

              <img
                src="/mockup.png"
                alt="Aperçu de l'application Yapluka"
                className="w-[90%] sm:w-[100%] md:w-[100%] max-w-[500px] h-auto object-contain drop-shadow-xl"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

        {/* FOOTER */}
<footer className="bg-black pt-8 sm:pt-12 pb-8">
  <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
    {/* Left Section: Logo, Subtitle, Badges */}
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <img src="/logo_header_yapluka_blanc.png" alt="Yapluka" className="h-8 sm:h-9 w-auto" />
      </div>
      <p className="text-sm text-gray-400 mt-2">Télécharge Yapluka</p>
      <div className="flex flex-col lg:flex-row gap-2">
        {/* App Store Badge */}
        <a 
          href="https://apps.apple.com/fr/app/yapluka-recettes-planning/id6754612982" 
          className="block" 
          target="_blank"
          rel="noopener noreferrer"
        >
          <img 
            src="/badges/Appstore2.png" 
            alt="Télécharger sur l'App Store" 
            className="h-[38px] sm:h-[41px] w-auto hover:opacity-90 hover:scale-105 transition-all duration-300"
          />
        </a>
      </div>
    </div>

    {/* Legal Links */}
    <div className="mt-6 sm:mt-0">
      <h3 className="text-base font-semibold text-white mb-3 sm:mb-4">Légal</h3>
      <ul className="space-y-2">
        <li>
          <a href="/confidentialite" className="text-sm text-gray-400 hover:text-white transition">Politique de confidentialité</a>
        </li>
        <li>
          <a href="/cgu" className="text-sm text-gray-400 hover:text-white transition">Conditions d'utilisation</a>
        </li>
      </ul>
    </div>

    {/* Company Links */}
    <div className="mt-6 md:mt-0 col-span-1 sm:col-span-2 md:col-span-1">
      <h3 className="text-base font-semibold text-white mb-3 sm:mb-4">Société</h3>
      <ul className="space-y-2">
        <li>
          <a href="mailto:contact@yapluka.app" className="text-sm text-gray-400 hover:text-white transition">Contact</a>
        </li>
      </ul>
    </div>
  </div>

  {/* Bottom Row: Copyright and Social Links */}
  <div className="max-w-7xl mx-auto px-4 mt-8 pt-8 border-t border-gray-900 flex flex-col sm:flex-row justify-between items-center">
    <p className="text-sm text-gray-500">
      © Copyright 2025, Tous droits réservés
    </p>
    <div className="flex space-x-4 mt-4 sm:mt-0">
      <a 
        href="https://www.instagram.com/yapluka.app" 
        className="text-gray-400 hover:text-white transition" 
        aria-label="Instagram" 
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path fillRule="evenodd" clipRule="evenodd" d="M12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6C8.68629 6 6 8.68629 6 12C6 15.3137 8.68629 18 12 18ZM12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16Z" fill="currentColor"></path>
          <path d="M18 5C17.4477 5 17 5.44772 17 6C17 6.55228 17.4477 7 18 7C18.5523 7 19 6.55228 19 6C19 5.44772 18.5523 5 18 5Z" fill="currentColor"></path>
          <path fillRule="evenodd" clipRule="evenodd" d="M1.65396 4.27606C1 5.55953 1 7.23969 1 10.6V13.4C1 16.7603 1 18.4405 1.65396 19.7239C2.2292 20.8529 3.14708 21.7708 4.27606 22.346C5.55953 23 7.23969 23 10.6 23H13.4C16.7603 23 18.4405 23 19.7239 22.346C20.8529 21.7708 21.7708 20.8529 22.346 19.7239C23 18.4405 23 16.7603 23 13.4V10.6C23 7.23969 23 5.55953 22.346 4.27606C21.7708 3.14708 20.8529 2.2292 19.7239 1.65396C18.4405 1 16.7603 1 13.4 1H10.6C7.23969 1 5.55953 1 4.27606 1.65396C3.14708 2.2292 2.2292 3.14708 1.65396 4.27606ZM13.4 3H10.6C8.88684 3 7.72225 3.00156 6.82208 3.0751C5.94524 3.14674 5.49684 3.27659 5.18404 3.43597C4.43139 3.81947 3.81947 4.43139 3.43597 5.18404C3.27659 5.49684 3.14674 5.94524 3.0751 6.82208C3.00156 7.72225 3 8.88684 3 10.6V13.4C3 15.1132 3.00156 16.2777 3.0751 17.1779C3.14674 18.0548 3.27659 18.5032 3.43597 18.816C3.81947 19.5686 4.43139 20.1805 5.18404 20.564C5.49684 20.7234 5.94524 20.8533 6.82208 20.9249C7.72225 20.9984 8.88684 21 10.6 21H13.4C15.1132 21 16.2777 20.9984 17.1779 20.9249C18.0548 20.8533 18.5032 20.7234 18.816 20.564C19.5686 20.1805 20.1805 19.5686 20.564 18.816C20.7234 18.5032 20.8533 18.0548 20.9249 17.1779C20.9984 16.2777 21 15.1132 21 13.4V10.6C21 8.88684 20.9984 7.72225 20.9249 6.82208C20.8533 5.94524 20.7234 5.49684 20.564 5.18404C20.1805 4.43139 19.5686 3.81947 18.816 3.43597C18.5032 3.27659 18.0548 3.14674 17.1779 3.0751C16.2777 3.00156 15.1132 3 13.4 3Z" fill="currentColor"></path>
        </svg>
      </a>
      <a 
        href="https://tiktok.com/yapuka.app" 
        className="text-gray-400 hover:text-white transition" 
        aria-label="TikTok" 
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg fill="currentColor" viewBox="0 0 32 32" version="1.1" xmlns="http://www.w3.org/2000/svg" width="24" height="24" className="w-6 h-6">
          <title>tiktok</title>
          <path d="M16.656 1.029c1.637-0.025 3.262-0.012 4.886-0.025 0.054 2.031 0.878 3.859 2.189 5.213l-0.002-0.002c1.411 1.271 3.247 2.095 5.271 2.235l0.028 0.002v5.036c-1.912-0.048-3.71-0.489-5.331-1.247l0.082 0.034c-0.784-0.377-1.447-0.764-2.077-1.196l0.052 0.034c-0.012 3.649 0.012 7.298-0.025 10.934-0.103 1.853-0.719 3.543-1.707 4.954l0.020-0.031c-1.652 2.366-4.328 3.919-7.371 4.011l-0.014 0c-0.123 0.006-0.268 0.009-0.414 0.009-1.73 0-3.347-0.482-4.725-1.319l0.040 0.023c-2.508-1.509-4.238-4.091-4.558-7.094l-0.004-0.041c-0.025-0.625-0.037-1.25-0.012-1.862 0.49-4.779 4.494-8.476 9.361-8.476 0.547 0 1.083 0.047 1.604 0.136l-0.056-0.008c0.025 1.849-0.050 3.699-0.050 5.548-0.423-0.153-0.911-0.242-1.42-0.242-1.868 0-3.457 1.194-4.045 2.861l-0.009 0.030c-0.133 0.427-0.21 0.918-0.21 1.426 0 0.206 0.013 0.41 0.037 0.61l-0.002-0.024c0.332 2.046 2.086 3.59 4.201 3.59 0.061 0 0.121-0.001 0.181-0.004l-0.009 0c1.463-0.044 2.733-0.831 3.451-1.994l0.010-0.018c0.267-0.372 0.45-0.822 0.511-1.311l0.001-0.014c0.125-2.237 0.075-4.461 0.087-6.698 0.012-5.036-0.012-10.060 0.025-15.083z"></path>
        </svg>
      </a>
    </div>
  </div>
</footer>



     
    </div>
  );
}
