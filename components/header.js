(function(){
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

  var rawPath = window.location.pathname || '';
  try { rawPath = decodeURIComponent(rawPath); } catch(e) {}
  var pathname = rawPath.replace(/\\/g, '/');
  var root = pathname.indexOf('/marketplaces/') !== -1 ? '../' : '';

  // Extract current page file name
  var filename = (pathname.split('/').pop() || 'index.html').split('?')[0].split('#')[0].toLowerCase();
  if (!filename || filename === '') {
    filename = 'index.html';
  }

  var inMarketplaces = pathname.indexOf('/marketplaces/') !== -1;
  var isHome = filename === 'index.html';
  var isAbout = filename === 'about.html';
  var isServices = inMarketplaces || [
    'google-ads-management.html',
    'meta-ads-management.html',
    'search-engine-optimization.html',
    'blinkit-account-management.html',
    'zepto-seller-onboarding.html',
    'nykaa-fashion-seller-onboarding.html',
    'custom-web-development.html',
    'website-maintenance.html'
  ].indexOf(filename) !== -1;
  var isBlog = filename === 'blog.html';
  var isCareers = filename === 'careers.html';
  var isPortfolio = filename === 'faq.html';
  var isContact = filename === 'contact.html';

  var activeCls = 'border-b-2 pb-1 text-[0.82rem] font-medium transition-colors border-primary text-primary';
  var inactiveCls = 'border-b-2 pb-1 text-[0.82rem] font-medium transition-colors border-transparent text-foreground hover:text-primary';

  document.write(`
    <!-- SKO Professional Website Loading Experience -->
    <style id="sko-loader-critical">
      #skoPageLoader {
        position: fixed !important;
        inset: 0 !important;
        width: 100vw !important;
        height: 100vh !important;
        height: 100dvh !important;
        z-index: 9999999 !important;
        background: #FAF8F5 !important;
        background: radial-gradient(circle at 50% 40%, #FFFDF9 0%, #FAF8F5 55%, #F4EFE6 100%) !important;
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        opacity: 1 !important;
        visibility: visible !important;
        pointer-events: auto !important;
        transition: opacity 0.45s cubic-bezier(0.2, 0.8, 0.2, 1),
                    transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1),
                    visibility 0.45s ease !important;
        font-family: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
        color: #141a2c !important;
      }
      #skoPageLoader.is-loaded {
        opacity: 0 !important;
        transform: scale(1.025) !important;
        visibility: hidden !important;
        pointer-events: none !important;
      }
      #skoPageLoader .sko-loader-title { color: #141a2c !important; }
      #skoPageLoader .sko-loader-subtitle { color: #ff5b00 !important; }
      #skoPageLoader .sko-loader-status { color: #556277 !important; }
      #skoPageLoader .sko-loader-emblem { background: #ffffff !important; }
      html.sko-loading, body.sko-loading {
        overflow: hidden !important;
      }
    </style>
    <div id="skoPageLoader" class="sko-loader-overlay" aria-live="polite" aria-busy="true" aria-label="Loading page">
      <div class="sko-loader-content">
        <div class="sko-loader-emblem">
          <img
            src="${root}assets/sko-e-solutions-logo.webp"
            alt="Sell Karo Online Logo"
            width="48"
            height="48"
            decoding="async"
          />
        </div>
        <div class="sko-loader-brand">
          <span class="sko-loader-title">Sell Karo Online</span>
          <span class="sko-loader-subtitle">E-Commerce Growth Partner</span>
        </div>
        <div class="sko-loader-bar-wrap" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
          <div class="sko-loader-bar" id="skoLoaderProgressBar"></div>
        </div>
        <div class="sko-loader-status" id="skoLoaderStatus">Loading experience...</div>
      </div>
    </div>
    <noscript>
      <style>#skoPageLoader{display:none!important;}html.sko-loading,body.sko-loading{overflow:auto!important;}</style>
    </noscript>

    <header
        class="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-md"
      >
        <div
          class="mx-auto flex h-[70px] w-full max-w-[88rem] items-center justify-between gap-6 px-6 whitespace-nowrap"
        >
          <a
            class="flex items-center gap-2.5"
            href="${root}index.html"
            ><img
              src="${root}assets/sko-e-solutions-logo.webp"
              alt="Sell Karo Online logo"
              class="rounded-lg h-10 w-10"
              width="40"
              height="40"
              decoding="async"
            /><span class="leading-tight"
              ><span class="block text-[0.95rem] font-semibold text-foreground"
                >Sell Karo Online</span
              ><span
                class="block text-[0.55rem] font-semibold tracking-[0.16em] text-muted-foreground uppercase"
                >E-Commerce Growth</span
              ></span
            ></a
          >
          <nav class="hidden items-center gap-5 lg:flex xl:gap-6">
            <a
              class="${isHome ? activeCls : inactiveCls}"
              href="${root}index.html"${isHome ? ' aria-current="page"' : ''}
              >Home</a
            ><a
              href="${root}about.html"
              class="${isAbout ? activeCls : inactiveCls}"${isAbout ? ' aria-current="page"' : ''}
              >About</a
            >
            <div class="relative marketplace-nav-item" data-marketplace-nav>
              <a
                href="${root}index.html#services"
                class="flex items-center gap-1 border-b-2 ${isServices ? 'border-primary text-primary' : 'border-transparent text-foreground hover:text-primary'} pb-1 text-[0.82rem] font-medium transition-colors"
                aria-haspopup="true"
                aria-expanded="false"${isServices ? ' aria-current="page"' : ''}
              >
                Services<svg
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
                ><path d="m6 9 6 6 6-6"></path></svg></a>
            </div>
            <a
              href="${root}blog.html"
              class="${isBlog ? activeCls : inactiveCls}"${isBlog ? ' aria-current="page"' : ''}
              >Blog</a
            ><a
              href="${root}careers.html"
              class="${isCareers ? activeCls : inactiveCls}"${isCareers ? ' aria-current="page"' : ''}
              >Careers</a
            ><a
              href="${root}faq.html"
              class="${isPortfolio ? activeCls : inactiveCls}"${isPortfolio ? ' aria-current="page"' : ''}
              >Portfolio</a
            ><a
              href="${root}contact.html"
              class="${isContact ? activeCls : inactiveCls}"${isContact ? ' aria-current="page"' : ''}
              >Contact</a
            >
          </nav>
          <div class="hidden items-center gap-3 lg:flex">
            <a
              href="tel:+919555225160"
              class="rounded-full border border-border bg-card px-4 py-2 text-[0.78rem] font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
              >+91 95552 25160</a
            ><a
              href="${root}contact.html"
              class="bg-gradient-brand shadow-brand inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[0.78rem] font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >Get Free Audit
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
                <path d="m12 5 7 7-7 7"></path></svg
              ></a>
          </div>
          <button
            type="button"
            aria-label="Toggle menu"
            class="rounded-lg border border-border p-2 lg:hidden"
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
      </header>`);

  /* ========================================================
     SKO Website Loading Experience Controller
     ======================================================== */
  (function initSkoPageLoader() {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;

    // Prevent scroll while loading
    document.documentElement.classList.add('sko-loading');
    if (document.body) document.body.classList.add('sko-loading');

    var loader = document.getElementById('skoPageLoader');
    var bar = document.getElementById('skoLoaderProgressBar');
    var status = document.getElementById('skoLoaderStatus');
    if (!loader) return;

    var progress = 18;
    var isDone = false;
    var timer = null;

    function setProgress(val, msg) {
      if (isDone) return;
      progress = Math.max(progress, val);
      if (bar) {
        bar.style.width = Math.min(progress, 100) + '%';
        if (bar.parentElement) {
          bar.parentElement.setAttribute('aria-valuenow', Math.min(progress, 100));
        }
      }
      if (status && msg) status.textContent = msg;
    }

    // Step 1: Immediate visual feedback
    setProgress(28, 'Loading resources...');

    // Step 2: DOM Interactive
    if (document.readyState === 'interactive' || document.readyState === 'complete') {
      setProgress(65, 'Preparing interface...');
    } else {
      document.addEventListener('DOMContentLoaded', function () {
        setProgress(65, 'Preparing interface...');
      }, { once: true });
    }

    // Step 2.5: Critical above-the-fold asset check
    function checkHeroAssets() {
      try {
        var heroImages = document.querySelectorAll('header img, main img, .hero img, [class*="hero"] img');
        var criticalImgs = [];
        for (var i = 0; i < heroImages.length; i++) {
          if (heroImages[i].closest && heroImages[i].closest('#skoPageLoader')) continue;
          var rect = heroImages[i].getBoundingClientRect();
          if (rect.top <= 650) {
            criticalImgs.push(heroImages[i]);
          }
        }
        if (criticalImgs.length > 0) {
          var pending = criticalImgs.length;
          criticalImgs.forEach(function (img) {
            if (img.complete) {
              pending--;
            } else {
              img.addEventListener('load', function () {
                pending--;
                if (pending === 0) setProgress(88, 'Rendering interface...');
              }, { once: true });
              img.addEventListener('error', function () {
                pending--;
              }, { once: true });
            }
          });
          if (pending === 0) {
            setProgress(88, 'Rendering interface...');
          }
        }
      } catch (e) {}
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', checkHeroAssets, { once: true });
    } else {
      checkHeroAssets();
    }

    // Step 3: Typography & critical fonts
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        setProgress(85, 'Optimizing display...');
      }).catch(function () {});
    }

    // Step 4: Graceful dismissal
    function finishLoader() {
      if (isDone) return;
      isDone = true;
      if (timer) clearTimeout(timer);
      setProgress(100, 'Welcome to SKO');

      setTimeout(function () {
        if (loader) {
          loader.classList.add('is-loaded');
          loader.setAttribute('aria-busy', 'false');
        }
        document.documentElement.classList.remove('sko-loading');
        if (document.body) document.body.classList.remove('sko-loading');

        setTimeout(function () {
          if (loader && loader.parentNode) {
            loader.parentNode.removeChild(loader);
          }
        }, 500);
      }, 100);
    }

    window.__skoDismissLoader = finishLoader;

    // Window load event (all images & resources ready)
    if (document.readyState === 'complete') {
      setTimeout(finishLoader, 80);
    } else {
      window.addEventListener('load', finishLoader, { once: true });
    }

    // Safety fallback timeout (2.2s max) - GUARANTEES loader never remains stuck
    timer = setTimeout(finishLoader, 2200);

    // Below-the-fold image lazy loading optimizer
    function optimizeBelowTheFoldImages() {
      try {
        var imgs = document.querySelectorAll('img:not([loading])');
        for (var i = 0; i < imgs.length; i++) {
          var img = imgs[i];
          if (img.closest && img.closest('#skoPageLoader')) continue;
          var rect = img.getBoundingClientRect();
          if (rect.top > 650 || (rect.top === 0 && rect.bottom === 0)) {
            img.setAttribute('loading', 'lazy');
            img.setAttribute('decoding', 'async');
          }
        }
      } catch (e) {}
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', optimizeBelowTheFoldImages, { once: true });
    } else {
      optimizeBelowTheFoldImages();
    }
  })();
})();

