/**
 * Sell Karo Online — Unified Header & Footer Component
 * File: components/header-footer.js
 * 
 * A single, standalone JavaScript file that generates, injects, and manages
 * both the site Header and Footer across all pages.
 * 
 * Features:
 * - Automatic root path detection (supports root pages and subdirectories like /marketplaces/)
 * - Automatic active navigation highlighting based on current page URL
 * - Multiple mounting options:
 *     1. Automatic injection (injects <header> before <main> and <footer> after <main>)
 *     2. Placeholder containers (<div id="header"></div> / <div id="footer"></div>)
 *     3. Custom HTML tags (<site-header></site-header> / <site-footer></site-footer>)
 *     4. Programmatic API (SKOHeaderFooter.renderHeader(), SKOHeaderFooter.renderFooter())
 * - Mobile navigation menu toggle support
 */

(function () {
  'use strict';

  // Auto-redirect sellkaroonline.com to www.sellkaroonline.com
  if (typeof window !== 'undefined' && window.location && window.location.hostname === 'sellkaroonline.com') {
    window.location.replace('https://www.sellkaroonline.com' + window.location.pathname + window.location.search + window.location.hash);
    return;
  }

  // Clear any outdated cache & remove any announcement bar from DOM
  if (typeof window !== 'undefined') {
    if ('caches' in window) {
      caches.keys().then(function(keys) {
        keys.forEach(function(k) {
          if (k !== 'sko-v2-latest') caches.delete(k);
        });
      }).catch(function(){});
    }

    var purgeAnnouncement = function() {
      var selectors = ['.sko-announcement-bar', '#skoAnnouncementBar', '[class*="announcement"]', '[id*="announcement"]', '.announcement-bar', '#announcement-bar'];
      selectors.forEach(function(sel) {
        try {
          var nodes = document.querySelectorAll(sel);
          for (var i = 0; i < nodes.length; i++) {
            nodes[i].remove();
          }
        } catch(e) {}
      });
    };
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', purgeAnnouncement);
    } else {
      purgeAnnouncement();
    }
    window.addEventListener('load', purgeAnnouncement);
  }

  // 1. Determine site root path relative to current page
  function getRootPath() {
    // Check if meta tag specifies root path
    var metaRoot = document.querySelector('meta[name="site-root"]');
    if (metaRoot && metaRoot.getAttribute('content') !== null) {
      return metaRoot.getAttribute('content');
    }

    // Check script src for relative prefix (e.g. "../components/header-footer.js")
    var scripts = document.querySelectorAll('script[src*="header-footer.js"]');
    for (var i = 0; i < scripts.length; i++) {
      var src = scripts[i].getAttribute('src') || '';
      if (src.indexOf('../') === 0) {
        return '../';
      }
    }

    // Check location pathname for subdirectories
    var pathname = window.location.pathname.replace(/\\/g, '/');
    if (pathname.indexOf('/marketplaces/') !== -1) {
      return '../';
    }

    return '';
  }

  // 2. Identify current page for active navigation link styling
  function getCurrentPage() {
    var rawPath = window.location.pathname || '';
    try { rawPath = decodeURIComponent(rawPath); } catch (e) {}
    var pathname = rawPath.replace(/\\/g, '/');
    var filename = pathname.split('/').pop() || 'index.html';
    // Remove query params or hashes if present
    filename = filename.split('?')[0].split('#')[0];
    if (!filename || filename === '') {
      filename = 'index.html';
    }
    return filename.toLowerCase();
  }

  // 3. Generate Header HTML markup
  function getHeaderHTML(rootPath) {
    var root = typeof rootPath === 'string' ? rootPath : getRootPath();
    var page = getCurrentPage();
    var inMarketplaces = window.location.pathname.replace(/\\/g, '/').indexOf('/marketplaces/') !== -1;

    // Check active states
    var isHome = page === 'index.html' || page === '';
    var isAbout = page === 'about.html';
    var isServices = inMarketplaces || [
      'google-ads-management.html',
      'meta-ads-management.html',
      'search-engine-optimization.html',
      'blinkit-account-management.html',
      'zepto-seller-onboarding.html',
      'nykaa-fashion-seller-onboarding.html',
      'custom-web-development.html',
      'website-maintenance.html'
    ].indexOf(page) !== -1;
    var isBlog = page === 'blog.html';
    var isCareers = page === 'careers.html';
    var isPortfolio = page === 'faq.html'; // faq.html serves as the portfolio page
    var isContact = page === 'contact.html';

    function getLinkClass(isActive) {
      return isActive
        ? 'border-b-2 pb-1 text-[0.82rem] font-medium transition-colors border-primary text-primary'
        : 'border-b-2 pb-1 text-[0.82rem] font-medium transition-colors border-transparent text-foreground hover:text-primary';
    }

    return `
<header class="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-md" id="sko-header">
  <div class="mx-auto flex h-[70px] w-full max-w-[88rem] items-center justify-between gap-6 px-6 whitespace-nowrap">
    <a class="flex items-center gap-2.5" href="${root}index.html" aria-label="Sell Karo Online Home">
      <img
        src="${root}assets/sko-e-solutions-logo.webp"
        alt="Sell Karo Online logo"
        class="rounded-lg h-10 w-10"
      />
      <span class="leading-tight">
        <span class="block text-[0.95rem] font-semibold text-foreground">Sell Karo Online</span>
        <span class="block text-[0.55rem] font-semibold tracking-[0.16em] text-muted-foreground uppercase">E-Commerce Growth</span>
      </span>
    </a>

    <nav class="hidden items-center gap-5 lg:flex xl:gap-6" aria-label="Main Navigation">
      <a class="${getLinkClass(isHome)}" href="${root}index.html"${isHome ? ' aria-current="page"' : ''}>Home</a>
      <a class="${getLinkClass(isAbout)}" href="${root}about.html"${isAbout ? ' aria-current="page"' : ''}>About</a>
      
      <div class="relative marketplace-nav-item" data-marketplace-nav>
        <a
          href="${root}index.html#services"
          class="flex items-center gap-1 border-b-2 ${isServices ? 'border-primary text-primary' : 'border-transparent text-foreground hover:text-primary'} pb-1 text-[0.82rem] font-medium transition-colors"
          aria-haspopup="true"
          aria-expanded="false"
          ${isServices ? 'aria-current="page"' : ''}
        >
          Services
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="lucide lucide-chevron-down h-3.5 w-3.5 transition-transform"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6"></path>
          </svg>
        </a>
      </div>

      <a class="${getLinkClass(isBlog)}" href="${root}blog.html"${isBlog ? ' aria-current="page"' : ''}>Blog</a>
      <a class="${getLinkClass(isCareers)}" href="${root}careers.html"${isCareers ? ' aria-current="page"' : ''}>Careers</a>
      <a class="${getLinkClass(isPortfolio)}" href="${root}faq.html"${isPortfolio ? ' aria-current="page"' : ''}>Portfolio</a>
      <a class="${getLinkClass(isContact)}" href="${root}contact.html"${isContact ? ' aria-current="page"' : ''}>Contact</a>
    </nav>

    <div class="hidden items-center gap-3 lg:flex">
      <a
        href="tel:+919555225160"
        class="rounded-full border border-border bg-card px-4 py-2 text-[0.78rem] font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
      >
        +91 95552 25160
      </a>
      <a
        href="${root}contact.html"
        class="bg-gradient-brand shadow-brand inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[0.78rem] font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
      >
        Get Free Audit
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="lucide lucide-arrow-right h-3.5 w-3.5"
          aria-hidden="true"
        >
          <path d="M5 12h14"></path>
          <path d="m12 5 7 7-7 7"></path>
        </svg>
      </a>
    </div>

    <button
      type="button"
      aria-label="Toggle menu"
      class="rounded-lg border border-border p-2 lg:hidden text-foreground hover:bg-accent"
      id="sko-menu-toggle-btn"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="lucide lucide-menu h-5 w-5"
        aria-hidden="true"
      >
        <path d="M4 5h16"></path>
        <path d="M4 12h16"></path>
        <path d="M4 19h16"></path>
      </svg>
    </button>
  </div>
</header>`.trim();
  }

  // 4. Generate Footer HTML markup
  function getFooterHTML(rootPath) {
    var root = typeof rootPath === 'string' ? rootPath : getRootPath();

    return `
<footer class="reference-footer" id="sko-footer">
  <div class="reference-footer__main container-site">
    <div class="reference-footer__brand">
      <a class="reference-footer__brand-link" href="${root}index.html" aria-label="Sell Karo Online home">
        <img src="${root}assets/sko-footer-logo.png" alt="SKO E-Solutions logo" class="reference-footer__logo">
        <span class="reference-footer__brand-name">Sell Karo Online</span>
      </a>
      <p class="reference-footer__description">
        We help brands launch, rank, and scale on major marketplaces. From SEO listings to ads &amp; operations, we handle it all.
      </p>
      <div class="reference-footer__socials" aria-label="Social links">
        <a href="https://www.instagram.com/sell.karo.online/" aria-label="Instagram" target="_blank" rel="noreferrer" class="reference-footer__social">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/>
            <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/>
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>
          </svg>
        </a>
        <a href="https://www.linkedin.com/company/sell-karo-online-esolutions/posts/?feedView=all" aria-label="LinkedIn" target="_blank" rel="noreferrer" class="reference-footer__social">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="4" y="4" width="16" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="2"/>
            <path d="M8 10v6M8 8v.01M12 16v-6M12 13.2c0-2.1 1-3.2 2.6-3.2 1.5 0 2.4 1 2.4 3v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </a>
      </div>
    </div>

    <div class="reference-footer__column">
      <h3>Services</h3>
      <ul>
        <li><a href="${root}marketplaces/amazon.html">Marketplace Management</a></li>
        <li><a href="${root}meta-ads-management.html">Performance Advertising</a></li>
        <li><a href="${root}marketplaces/amazon.html#amazon-stores">A+ Content &amp; Storefronts</a></li>
        <li><a href="${root}contact.html">Product Photography</a></li>
        <li><a href="${root}index.html#services">Webstore Development</a></li>
      </ul>
    </div>

    <div class="reference-footer__column reference-footer__contact">
      <h3>Contact</h3>
      <ul>
        <li>
          <a href="mailto:Letstalk@sellkaroonline.com">
            <span class="reference-footer__icon">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect width="20" height="16" x="2" y="4" rx="2"/>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
            </span>
            <span>Letstalk@sellkaroonline.com</span>
          </a>
        </li>
        <li>
          <a href="tel:+919555225160">
            <span class="reference-footer__icon">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            </span>
            <span>+91 95552 25160</span>
          </a>
        </li>
        <li>
          <a href="https://wa.me/919555225160" target="_blank" rel="noreferrer">
            <span class="reference-footer__icon">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
            </span>
            <span>WhatsApp 24/7</span>
          </a>
        </li>
        <li>
          <a class="reference-footer__address" href="https://www.google.com/maps/search/?api=1&query=Sell%20Karo%20Online%20E-Solutions%2C%20BHUTANI%20ALPHATHUM%2C%20Sector%2090%2C%20Noida%2C%20Uttar%20Pradesh%20201305" target="_blank" rel="noopener noreferrer" aria-label="Open Sell Karo Online location in Google Maps">
            <span class="reference-footer__icon">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </span>
            <span>TOWER-B, BHUTANI ALPHATHUM,<br>Sector 90, Noida, Uttar Pradesh<br>201305</span>
          </a>
        </li>
      </ul>
    </div>
  </div>

  <div class="reference-footer__bottom">
    <div class="container-site reference-footer__bottom-inner">
      <p>© 2026 Sell Karo Online. All rights reserved.</p>
      <nav aria-label="Footer legal links">
        <a href="${root}privacy-policy.html">Privacy Policy</a>
        <a href="${root}terms-of-service.html">Terms of Service</a>
      </nav>
    </div>
  </div>
</footer>`.trim();
  }

  // 5. Mount Header to page
  function renderHeader(target) {
    if (document.querySelector('header#sko-header')) {
      return; // Already rendered
    }

    var headerHTML = getHeaderHTML();
    var template = document.createElement('div');
    template.innerHTML = headerHTML;
    var headerEl = template.firstElementChild;

    if (target) {
      if (typeof target === 'string') {
        target = document.querySelector(target);
      }
      if (target) {
        target.innerHTML = '';
        target.appendChild(headerEl);
        return headerEl;
      }
    }

    // Check for explicit placeholders or custom tags
    var explicitHeader = document.querySelector('site-header, header-slot, #site-header-slot, #header-container');
    if (explicitHeader) {
      explicitHeader.replaceWith(headerEl);
      return headerEl;
    }

    // Auto placement: before <main> or top of page container
    var mainEl = document.querySelector('main');
    if (mainEl && mainEl.parentNode) {
      mainEl.parentNode.insertBefore(headerEl, mainEl);
      return headerEl;
    }

    var pageWrapper = document.querySelector('.min-h-screen') || document.body;
    if (pageWrapper.firstChild) {
      pageWrapper.insertBefore(headerEl, pageWrapper.firstChild);
    } else {
      pageWrapper.appendChild(headerEl);
    }

    return headerEl;
  }

  // 6. Mount Footer to page
  function renderFooter(target) {
    if (document.querySelector('footer#sko-footer')) {
      return; // Already rendered
    }

    var footerHTML = getFooterHTML();
    var template = document.createElement('div');
    template.innerHTML = footerHTML;
    var footerEl = template.firstElementChild;

    if (target) {
      if (typeof target === 'string') {
        target = document.querySelector(target);
      }
      if (target) {
        target.innerHTML = '';
        target.appendChild(footerEl);
        return footerEl;
      }
    }

    // Check for explicit placeholders or custom tags
    var explicitFooter = document.querySelector('site-footer, footer-slot, #site-footer-slot, #footer-container');
    if (explicitFooter) {
      explicitFooter.replaceWith(footerEl);
      return footerEl;
    }

    // Auto placement: after <main> or bottom of page container
    var mainEl = document.querySelector('main');
    if (mainEl && mainEl.parentNode) {
      if (mainEl.nextSibling) {
        mainEl.parentNode.insertBefore(footerEl, mainEl.nextSibling);
      } else {
        mainEl.parentNode.appendChild(footerEl);
      }
      return footerEl;
    }

    var pageWrapper = document.querySelector('.min-h-screen') || document.body;
    pageWrapper.appendChild(footerEl);

    return footerEl;
  }

  // 7. Full Initialization
  function init() {
    // Render Header if not already present
    if (!document.querySelector('header')) {
      renderHeader();
    }

    // Render Footer if not already present
    if (!document.querySelector('footer.reference-footer')) {
      renderFooter();
    }

    // Dispatch event so other scripts (like assets/script.js) know header/footer are in DOM
    window.dispatchEvent(new CustomEvent('sko:header-footer-ready', {
      detail: {
        root: getRootPath(),
        page: getCurrentPage()
      }
    }));
  }

  // 8. Public API on window object
  window.SKOHeaderFooter = {
    getRootPath: getRootPath,
    getCurrentPage: getCurrentPage,
    getHeaderHTML: getHeaderHTML,
    getFooterHTML: getFooterHTML,
    renderHeader: renderHeader,
    renderFooter: renderFooter,
    init: init
  };

  // Check if auto-mount is disabled via script attribute data-auto="false"
  var currentScript = document.currentScript;
  var isAutoDisabled = currentScript && currentScript.getAttribute('data-auto') === 'false';

  if (!isAutoDisabled) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }

})();
