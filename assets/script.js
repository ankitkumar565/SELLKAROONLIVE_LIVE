/* Sell Karo Online — static site interactions */
(function () {
  var inMarketplaceDetail = /\/marketplaces\//.test(location.pathname);
  var pre = inMarketplaceDetail ? "../" : "";
  var nav = [
    ["Home", "index.html"], ["About", "about.html"],
    ["Services", "index.html#services"],
    ["Blog", "blog.html"], ["Careers", "careers.html"], ["Portfolio", "faq.html"], ["Contact", "contact.html"]
  ];
  var markets = [
    ["Amazon", "amazon"],
    ["Flipkart", "flipkart"],
    ["Meesho", "meesho"],
    ["Myntra", "myntra"],
    ["AJIO", "ajio"],
    ["Nykaa", "nykaa"],
    ["JioMart", "jiomart"],
    ["Shopify", "shopify"],
    ["Snapdeal", "snapdeal"],
    ["eBay", "ebay"],
    ["Blinkit", "blinkit"],
    ["Zepto", "zepto"],
    ["Swiggy Instamart", "instamart"]
  ];

  /* Logos loaded directly from the assets/marketplace/ folder */
  var marketplaceLogos = {
    amazon: "amazon.png",
    flipkart: "flipkart.png",
    meesho: "meesho.png",
    myntra: "myntra.png",
    ajio: "ajio.png",
    nykaa: "nykaa.png",
    jiomart: "jiomart.png",
    shopify: "shopify.png",
    snapdeal: "snapdeal.png",
    ebay: "ebay.svg",
    blinkit: "blinkit.png"
  };

  /* Uploaded illustrated icons are reserved for generic service items. Marketplace brands use their real existing logos. */
  var customMarketplaceIcons = { nykaa: "nykaa-logo.png", zepto: "zepto-quick-commerce.png", instamart: "instamart-quick-commerce.png", blinkit: "blinkit-quick-commerce.png" };

  var serviceIcons = {
    "Search Engine Optimization": "marketplace-icon-01.png",
    "Meta Ads Management": "marketplace-icon-07.png",
    "Google Ads Management": "marketplace-icon-06.png",
    "Custom Web Development": "marketplace-icon-11.png",
    "Website Maintenance": "marketplace-icon-12.png",
    "Web Design": "marketplace-icon-13.png"
  };;

  var header = document.querySelector("header");
  if (!header) return;

  /* Mobile menu: Services remains a normal navigation link and never depends on hover. */
  var btn = header.querySelector('button[aria-label="Toggle menu"]');
  var customMobileNav = document.querySelector('#mobileMenuDrawer');
  var panel = document.createElement("div");
  panel.className = "sko-mobile-nav border-t border-border bg-background lg:hidden";
  panel.hidden = true;
  var arrowSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="sko-mobile-arrow" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>';
  var chevronSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="sko-mobile-link-chevron" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg>';
  var hamburgerSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5" aria-hidden="true"><path d="M4 5h16"></path><path d="M4 12h16"></path><path d="M4 19h16"></path></svg>';
  var closeSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>';

  var currentFile = (location.pathname.split('/').pop() || 'index.html').split('?')[0].split('#')[0].toLowerCase();
  if (!currentFile) currentFile = 'index.html';
  var isServicesActive = inMarketplaceDetail || [
    'google-ads-management.html',
    'meta-ads-management.html',
    'search-engine-optimization.html',
    'blinkit-account-management.html',
    'zepto-seller-onboarding.html',
    'nykaa-fashion-seller-onboarding.html',
    'custom-web-development.html',
    'website-maintenance.html'
  ].indexOf(currentFile) !== -1;
  var inner = '<div class="sko-mobile-nav-inner">';
  nav.forEach(function (n) {
    var name = n[0];
    var url = n[1];
    var isLinkActive = (currentFile === url.toLowerCase());

    if (name === "Services" || name === "Marketplaces") {
      inner += '<div class="sko-mobile-accordion sko-mobile-marketplaces">';
      inner += '<button type="button" class="sko-mobile-accordion-toggle sko-mobile-marketplaces-toggle' + (isServicesActive ? ' is-active' : '') + '" aria-expanded="false" aria-controls="sko-mobile-marketplaces-list"><span>Services</span>' + arrowSvg + '</button>';
      inner += '<div id="sko-mobile-marketplaces-list" class="sko-mobile-marketplaces-list" hidden></div></div>';
    } else {
      inner += '<a href="' + pre + url + '" class="sko-mobile-nav-link' + (isLinkActive ? ' is-active' : '') + '"' + (isLinkActive ? ' aria-current="page"' : '') + '><span>' + name + '</span>' + chevronSvg + '</a>';
    }
  });

  // Action & Contact Footer in mobile drawer
  inner += '<div class="sko-mobile-nav-footer">';
  inner += '  <div class="sko-mobile-nav-contacts">';
  inner += '    <a href="tel:+919555225160" class="sko-mobile-contact-pill">';
  inner += '      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
  inner += '      <span>Call Us</span>';
  inner += '    </a>';
  inner += '    <a href="https://wa.me/919555225160" target="_blank" rel="noopener noreferrer" class="sko-mobile-contact-pill sko-mobile-contact-pill--wa">';
  inner += '      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>';
  inner += '      <span>WhatsApp</span>';
  inner += '    </a>';
  inner += '  </div>';
  inner += '  <a href="' + pre + 'contact.html" class="sko-mobile-cta-btn">';
  inner += '    <span>Get Free Audit</span>';
  inner += '    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';
  inner += '  </a>';
  inner += '</div>';

  inner += "</div>";
  panel.innerHTML = inner;
  if (!customMobileNav) header.appendChild(panel);

  function openMobileNav() {
    panel.removeAttribute("hidden");
    void panel.offsetHeight;
    panel.classList.add("is-open");
    document.body.classList.add("sko-mobile-menu-open");
    if (btn) {
      btn.setAttribute("aria-expanded", "true");
      btn.setAttribute("aria-label", "Close menu");
      btn.innerHTML = closeSvg;
    }
  }

  function closeMobileNav() {
    panel.classList.remove("is-open");
    document.body.classList.remove("sko-mobile-menu-open");
    if (btn) {
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-label", "Toggle menu");
      btn.innerHTML = hamburgerSvg;
    }
    setTimeout(function () {
      if (!panel.classList.contains("is-open")) {
        panel.setAttribute("hidden", "");
        document.body.classList.remove("sko-mobile-menu-open");
      }
    }, 340);
  }

  if (btn && !customMobileNav) {
    btn.setAttribute("aria-expanded", "false");
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var isClosed = panel.hasAttribute("hidden") || !panel.classList.contains("is-open");
      if (isClosed) {
        openMobileNav();
      } else {
        closeMobileNav();
      }
    });
  }

  // Close when tapping links (excluding accordion toggles)
  panel.addEventListener("click", function (e) {
    var link = e.target.closest("a");
    if (link && !link.classList.contains("sko-mobile-accordion-toggle")) {
      closeMobileNav();
    }
  });

  // Close when clicking outside header
  document.addEventListener("click", function (e) {
    if (panel.classList.contains("is-open") && !header.contains(e.target)) {
      closeMobileNav();
    }
  });

  // Close on Escape key
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && panel.classList.contains("is-open")) {
      closeMobileNav();
      if (btn) btn.focus();
    }
  });

  function setupAccordion(toggleBtn, listEl) {
    if (!toggleBtn || !listEl) return;
    toggleBtn.addEventListener("click", function (e) {
      e.preventDefault();
      var isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
      if (!isExpanded) {
        toggleBtn.setAttribute("aria-expanded", "true");
        listEl.removeAttribute("hidden");
        listEl.classList.remove("is-collapsed");
        listEl.style.maxHeight = "0px";
        listEl.style.opacity = "0";
        void listEl.offsetHeight;
        listEl.classList.add("is-expanded");
        listEl.style.maxHeight = (listEl.scrollHeight + 30) + "px";
        listEl.style.opacity = "1";
        setTimeout(function () {
          if (toggleBtn.getAttribute("aria-expanded") === "true") {
            listEl.style.maxHeight = "none";
          }
        }, 360);
      } else {
        toggleBtn.setAttribute("aria-expanded", "false");
        listEl.style.maxHeight = listEl.scrollHeight + "px";
        void listEl.offsetHeight;
        listEl.classList.remove("is-expanded");
        listEl.classList.add("is-collapsed");
        listEl.style.maxHeight = "0px";
        listEl.style.opacity = "0";
        setTimeout(function () {
          if (toggleBtn.getAttribute("aria-expanded") === "false") {
            listEl.setAttribute("hidden", "");
          }
        }, 320);
      }
    });
  }

  var mobileMarketToggle = customMobileNav ? null : panel.querySelector(".sko-mobile-marketplaces-toggle");
  var mobileMarketList = customMobileNav ? null : panel.querySelector(".sko-mobile-marketplaces-list");
  setupAccordion(mobileMarketToggle, mobileMarketList);

  /* Desktop mega-menu — grouped marketplace/service navigation */
  var trigger = header.querySelector("[data-marketplace-nav] > a");
  var wrap = header.querySelector("[data-marketplace-nav]");
  if (!trigger || !wrap) {
    var marketplaceLink = Array.prototype.find.call(header.querySelectorAll('nav a'), function (link) {
      return !link.closest('.sko-mobile-nav') && /^(services|marketplaces)\b/i.test(link.textContent.trim());
    });
    if (!marketplaceLink) return;

    trigger = marketplaceLink;
    wrap = marketplaceLink.closest('.marketplace-nav-item');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'relative marketplace-nav-item';
      marketplaceLink.parentNode.insertBefore(wrap, marketplaceLink);
      wrap.appendChild(marketplaceLink);
    }
    wrap.setAttribute('data-marketplace-nav', '');
    trigger.classList.add('flex', 'items-center', 'gap-1');
    if (!trigger.querySelector('svg')) {
      trigger.insertAdjacentHTML('beforeend', '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-3.5 w-3.5 transition-transform" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>');
    }
  }

  var menu = document.createElement("div");
  menu.className = "sko-marketplace-mega sko-marketplace-mega--grouped";
  menu.id = "sko-marketplace-mega-menu";
  menu.setAttribute("role", "menu");
  menu.hidden = true;

  var groups = [
    {
      title: "MARKETPLACE MANAGEMENT",
      items: [
        ["Amazon Account Management", "amazon", "marketplaces/amazon.html"],
        ["Flipkart Account Management", "flipkart", "marketplaces/flipkart.html"],
        ["Meesho Account Management", "meesho", "marketplaces/meesho.html"],
        ["Shopify Account Management", "shopify", "marketplaces/shopify.html"],
        ["Myntra Account Management", "myntra", "marketplaces/myntra.html"],
        ["Nykaa Account Management", "nykaa", "marketplaces/nykaa.html"],
        ["Snapdeal Account Management", "snapdeal", "marketplaces/snapdeal.html"],
        ["JioMart Account Management", "jiomart", "marketplaces/jiomart.html"],
        ["eBay Account Management", "ebay", "marketplaces/ebay.html"]
      ]
    },
    {
      title: "QUICK COMMERCE",
      items: [
        ["Zepto Account Management", "zepto", "zepto-seller-onboarding.html"],
        ["Swiggy Instamart Account Management", "instamart", "marketplaces/swiggy.html"],
        ["Blinkit Account Management", "blinkit", "blinkit-account-management.html"]
      ]
    },
    {
      title: "DIGITAL MARKETING",
      items: [
        ["Search Engine Optimization", null, "search-engine-optimization.html"],
        ["Meta Ads Management", null, "meta-ads-management.html"],
        ["Google Ads Management", null, "google-ads-management.html"]
      ]
    },
    {
      title: "WEB DEVELOPMENT",
      items: [
        ["Custom Web Development", null, "custom-web-development.html"],
        ["Website Maintenance", null, "website-maintenance.html"],
        ["Web Design", null, "contact.html#contact-main-form"]
      ]
    }
  ];

  function groupedMenuMarkup(isMobile) {
    var html = '<div class="sko-marketplace-groups">';
    groups.forEach(function (group) {
      html += '<section class="sko-marketplace-group" aria-label="' + group.title + '">';
      html += '<h3 class="sko-marketplace-group__title">' + group.title + '</h3>';
      html += '<div class="sko-marketplace-group__items">';
      group.items.forEach(function (item, index) {
        var label = item[0], key = item[1], href = item[2];
        var logoFile = key ? (customMarketplaceIcons[key] || marketplaceLogos[key] || (key + '.png')) : (serviceIcons[label] || null);
        var logoPath = logoFile && (customMarketplaceIcons[key] || serviceIcons[label]) ? 'assets/marketplace-icons/' + logoFile : 'assets/marketplace/' + logoFile;
        var logo = logoFile
          ? '<span class="sko-marketplace-group__logo"><img src="' + pre + logoPath + '" alt="" aria-hidden="true" loading="lazy"></span>'
          : '<span class="sko-marketplace-group__logo sko-marketplace-group__logo--generic" aria-hidden="true">' +
              (label.charAt(0) === 'S' ? 'S' : label.charAt(0)) + '</span>';
        html += '<a role="menuitem" class="sko-marketplace-group__item" href="' + pre + href + '" style="--item-index:' + index + '" aria-label="' + label + '">' +
          logo + '<span class="sko-marketplace-group__label">' + label + '</span></a>';
      });
      html += '</div></section>';
    });
    html += '</div>';
    return html;
  }

  menu.innerHTML = groupedMenuMarkup(false);
  wrap.appendChild(menu);

  /* Keep the mobile accordion content consistent with the desktop dropdown. */
  var mobileList = customMobileNav ? null : panel.querySelector('.sko-mobile-marketplaces-list');
  var mobileToggle = customMobileNav ? null : panel.querySelector('.sko-mobile-marketplaces-toggle');
  if (mobileList) {
    mobileList.innerHTML = groupedMenuMarkup(true);
    mobileList.classList.add('sko-mobile-marketplaces-list--grouped');
  }
  if (mobileToggle) {
    mobileToggle.innerHTML = '<span>Services</span>' + arrowSvg;
  }
  if (customMobileNav) {
    var customMarketLink = Array.prototype.find.call(customMobileNav.querySelectorAll('a'), function (link) {
      return /^(services|marketplaces)\b/i.test(link.textContent.trim());
    });
    if (customMarketLink) {
      var customMarketWrap = document.createElement('div');
      customMarketWrap.className = 'sko-custom-mobile-marketplaces';
      var customMarketToggle = document.createElement('button');
      customMarketToggle.type = 'button';
      customMarketToggle.className = 'sko-custom-mobile-marketplaces-toggle flex items-center justify-between w-full';
      customMarketToggle.setAttribute('aria-expanded', 'false');
      customMarketToggle.innerHTML = '<span>Services</span>' + arrowSvg;
      var customMarketList = document.createElement('div');
      customMarketList.className = 'sko-mobile-marketplaces-list sko-mobile-marketplaces-list--grouped';
      customMarketList.id = 'sko-custom-mobile-marketplaces-list';
      customMarketList.hidden = true;
      customMarketList.innerHTML = groupedMenuMarkup(true);
      customMarketToggle.setAttribute('aria-controls', customMarketList.id);
      customMarketWrap.appendChild(customMarketToggle);
      customMarketWrap.appendChild(customMarketList);
      customMarketLink.replaceWith(customMarketWrap);
      setupAccordion(customMarketToggle, customMarketList);
    }
  }

  var closeTimer = null;

  function openMenu() {
    clearTimeout(closeTimer);
    if (!window.matchMedia("(min-width:1024px)").matches) return;
    menu.hidden = false;
    void menu.offsetWidth;
    wrap.classList.add("is-open");
    menu.classList.add("is-open");
    trigger.setAttribute("aria-expanded", "true");
  }

  closeMenu = function (immediate) {
    clearTimeout(closeTimer);
    if (immediate) {
      wrap.classList.remove("is-open");
      menu.classList.remove("is-open");
      trigger.setAttribute("aria-expanded", "false");
      menu.hidden = true;
      return;
    }
    closeTimer = setTimeout(function () {
      wrap.classList.remove("is-open");
      menu.classList.remove("is-open");
      trigger.setAttribute("aria-expanded", "false");
      setTimeout(function () {
        if (!wrap.classList.contains("is-open")) {
          menu.hidden = true;
        }
      }, 260);
    }, 220);
  };

  /* Desktop hover/focus preview with rock-solid stability */
  wrap.addEventListener("mouseenter", function () {
    if (window.matchMedia("(min-width:1024px)").matches) openMenu();
  });
  wrap.addEventListener("mouseleave", function () { closeMenu(false); });
  menu.addEventListener("mouseenter", openMenu);
  menu.addEventListener("mouseleave", function () { closeMenu(false); });

  /* Close menus immediately when hovering other nav links */
  var otherNavLinks = header.querySelectorAll('nav > a');
  Array.prototype.forEach.call(otherNavLinks, function (link) {
    link.addEventListener('mouseenter', function () {
      if (typeof closeMenu === 'function') closeMenu(true);
    });
  });

  /* Keyboard access. */
  trigger.addEventListener("focus", openMenu);
  trigger.addEventListener("blur", function () {
    setTimeout(function () {
      if (!wrap.contains(document.activeElement)) closeMenu(false);
    }, 0);
  });

  /* Marketplace is a dropdown-only navigation item; clicking toggles the menu. */
  trigger.setAttribute("role", "button");
  trigger.setAttribute("aria-controls", "sko-marketplace-mega-menu");
  trigger.addEventListener("click", function (event) {
    event.preventDefault();
    if (wrap.classList.contains("is-open")) {
      closeMenu(true);
    } else {
      if (typeof closeCaseMenu === 'function') closeCaseMenu(true);
      openMenu();
    }
  });

  document.addEventListener("click", function (event) {
    if (!wrap.contains(event.target)) closeMenu(true);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !menu.hidden) {
      closeMenu(true);
      trigger.focus();
    }
  });

  /* Keep the menu open while tabbing through its links. */
  menu.addEventListener("focusin", openMenu);
  menu.addEventListener("focusout", function () {
    setTimeout(function () {
      if (!wrap.contains(document.activeElement)) closeMenu();
    }, 0);
  });

  /* Marketplace page scroll reveals + lightweight floating motion. */
  (function () {
    var reveals = document.querySelectorAll(".sko-reveal");
    if (!reveals.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      reveals.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    if (!("IntersectionObserver" in window)) {
      reveals.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { observer.observe(el); });
  })();

  /* Marketplace marquee is initialized inline on index.html to keep
     the marketplace text crisp while maintaining continuous native scrolling. */

  /* contact form (static) */
  document.querySelectorAll("form").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Thanks! Your enquiry has been noted. We will get back within 24 hours.");
      f.reset();
    });
  });

/* Hero floating cards: subtle pointer parallax */
(function () {
  var heroVisual = document.querySelector('.hero-visual-wrap');
  var floatCards = heroVisual ? heroVisual.querySelectorAll('.hero-float') : [];
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!heroVisual || !floatCards.length || reducedMotion || window.innerWidth < 900) return;

  var frame = null;
  heroVisual.addEventListener('pointermove', function (e) {
    if (frame) cancelAnimationFrame(frame);
    frame = requestAnimationFrame(function () {
      var r = heroVisual.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - .5;
      var y = (e.clientY - r.top) / r.height - .5;
      floatCards.forEach(function (card) {
        var speed = parseFloat(card.getAttribute('data-float-speed')) || 1;
        card.style.translate = (x * 10 * speed).toFixed(1) + 'px ' + (y * 8 * speed).toFixed(1) + 'px';
      });
    });
  });

  heroVisual.addEventListener('pointerleave', function () {
    floatCards.forEach(function (card) { card.style.translate = ''; });
  });
})();


/* =========================================================
   FAQ ONLY — accessible accordion behavior
   ========================================================= */
(function () {
  function initFaqOnly() {
    var faq = document.querySelector('body[data-faq-page="true"] .faq-accordion');
    if (!faq || faq.dataset.faqReady === "true") return;
    faq.dataset.faqReady = "true";

    var items = Array.prototype.slice.call(faq.querySelectorAll(".faq-item"));
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    items.forEach(function (item, index) {
      var button = item.querySelector(":scope > button");
      if (!button) return;

      var answer = item.querySelector(":scope > p");
      if (answer) {
        answer.classList.add("faq-answer");
        answer.id = answer.id || "faq-answer-" + (index + 1);
        button.setAttribute("aria-controls", answer.id);

        var initiallyOpen = button.getAttribute("aria-expanded") === "true";
        answer.setAttribute("aria-hidden", initiallyOpen ? "false" : "true");

        if (initiallyOpen) {
          answer.classList.add("is-open");
          answer.style.height = "auto";
          answer.style.opacity = "1";
        } else {
          answer.style.height = "0px";
        }
      }

      button.addEventListener("click", function () {
        toggleItem(item);
      });

      button.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggleItem(item);
        }
      });
    });

    function closeItem(item) {
      var button = item.querySelector(":scope > button");
      var answer = item.querySelector(":scope > .faq-answer");
      if (!button || !answer) return;

      button.setAttribute("aria-expanded", "false");
      answer.setAttribute("aria-hidden", "true");
      answer.classList.remove("is-open");

      if (reduceMotion) {
        answer.style.height = "0px";
        return;
      }

      answer.style.height = answer.scrollHeight + "px";
      requestAnimationFrame(function () {
        answer.style.height = "0px";
      });
    }

    function openItem(item) {
      var button = item.querySelector(":scope > button");
      var answer = item.querySelector(":scope > .faq-answer");
      if (!button || !answer) return;

      items.forEach(function (other) {
        if (other !== item) closeItem(other);
      });

      button.setAttribute("aria-expanded", "true");
      answer.setAttribute("aria-hidden", "false");
      answer.classList.add("is-open");

      if (reduceMotion) {
        answer.style.height = "auto";
        return;
      }

      answer.style.height = "0px";
      requestAnimationFrame(function () {
        answer.style.height = answer.scrollHeight + "px";
      });

      answer.addEventListener("transitionend", function onEnd(event) {
        if (event.propertyName === "height" &&
            button.getAttribute("aria-expanded") === "true") {
          answer.style.height = "auto";
        }
      }, { once: true });
    }

    function toggleItem(item) {
      var button = item.querySelector(":scope > button");
      if (!button) return;
      var answer = item.querySelector(":scope > .faq-answer");

      // Preserve existing FAQ content exactly. If an item has no answer
      // in the supplied source, there is no text to invent or modify.
      if (!answer) return;

      if (button.getAttribute("aria-expanded") === "true") {
        closeItem(item);
      } else {
        openItem(item);
      }
    }

    // Keep all existing questions visible immediately; only answers are collapsed.
    items.forEach(function (item) {
      var button = item.querySelector(":scope > button");
      if (button && !button.hasAttribute("aria-expanded")) {
        button.setAttribute("aria-expanded", "false");
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initFaqOnly);
  } else {
    initFaqOnly();
  }
})();


/* FAQ ONLY — ensure newly supplied answer content starts closed */
(function () {
  function normalizeFaqAnswers() {
    var faq = document.querySelector('body[data-faq-page="true"] .faq-accordion');
    if (!faq) return;

    faq.querySelectorAll(".faq-item > .faq-answer").forEach(function (answer) {
      var button = answer.parentElement.querySelector(":scope > button");
      if (!button) return;

      if (button.getAttribute("aria-expanded") !== "true") {
        answer.setAttribute("aria-hidden", "true");
        answer.classList.remove("is-open");
        answer.style.height = "0px";
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", normalizeFaqAnswers);
  } else {
    normalizeFaqAnswers();
  }
})();


/* HOME REVIEW VIDEOS — play button starts exactly a 10-second preview */
(function () {
  function initReviewVideos() {
    var cards = document.querySelectorAll("[data-review-card]");
    if (!cards.length) return;

    cards.forEach(function (card) {
      if (card.getAttribute("data-video-ready") === "true") return;
      card.setAttribute("data-video-ready", "true");

      var video = card.querySelector(".review-video");
      var play = card.querySelector(".review-play-button");
      var cover = card.querySelector(".review-brand-cover");
      if (!video) return;

      if (play && cover) {
        var stopTimer = null;

        function resetVideo() {
          if (stopTimer) {
            clearTimeout(stopTimer);
            stopTimer = null;
          }
          video.pause();
          video.currentTime = 0;
          card.classList.remove("is-playing");
          cover.style.opacity = "";
        }

        function playTenSeconds() {
          if (stopTimer) clearTimeout(stopTimer);

          video.currentTime = 0;
          video.muted = true;
          card.classList.add("is-playing");
          cover.style.opacity = "0";

          var promise = video.play();
          if (promise && promise.catch) {
            promise.catch(function () {
              card.classList.remove("is-playing");
              cover.style.opacity = "";
            });
          }

          stopTimer = setTimeout(function () {
            resetVideo();
          }, 10000);
        }

        play.addEventListener("click", function (event) {
          event.preventDefault();
          event.stopPropagation();
          playTenSeconds();
        });

        video.addEventListener("ended", resetVideo);

        video.addEventListener("click", function () {
          resetVideo();
        });
      }
    });

    /* Viewport-based playback & lazy loading for review videos */
    if ("IntersectionObserver" in window) {
      var reviewVidObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          var v = entry.target;
          var source = v.querySelector("source[data-src]");
          if (entry.isIntersecting) {
            if (source && !source.src) {
              source.src = source.getAttribute("data-src");
              v.load();
            }
            if (v.hasAttribute("autoplay") || v.dataset.autoplay === "true") {
              var p = v.play();
              if (p && p.catch) p.catch(function () {});
            }
          } else {
            if (!v.paused) {
              v.pause();
            }
          }
        });
      }, { rootMargin: "150px 0px", threshold: 0.1 });

      document.querySelectorAll(".review-video").forEach(function (v) {
        if (v.closest(".sellkaro-video-section")) return;
        reviewVidObserver.observe(v);
      });
    }

    /* Autoplay muted videos in Sell Karo Online Video Showcase */
    var sellkaroVideos = document.querySelectorAll(".sellkaro-video-section video");
    if (sellkaroVideos.length) {
      function triggerSellkaroAutoplay() {
        sellkaroVideos.forEach(function (vid) {
          vid.muted = true;
          vid.defaultMuted = true;
          vid.playsInline = true;
          vid.setAttribute("muted", "");
          vid.setAttribute("playsinline", "");
          vid.setAttribute("autoplay", "");
          vid.setAttribute("loop", "");
          var p = vid.play();
          if (p && p.catch) p.catch(function () {});
        });
      }
      triggerSellkaroAutoplay();

      if ("IntersectionObserver" in window) {
        var skObserver = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            var vid = entry.target;
            if (entry.isIntersecting) {
              vid.muted = true;
              var p = vid.play();
              if (p && p.catch) p.catch(function () {});
            }
          });
        }, { threshold: 0.1, rootMargin: "100px 0px" });

        sellkaroVideos.forEach(function (v) {
          skObserver.observe(v);
        });
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initReviewVideos);
  } else {
    initReviewVideos();
  }
})();

/* =========================================================
   GLOBAL PREMIUM PAGE ANIMATIONS
   Scoped to <main> sections only — header/footer untouched.
   ========================================================= */
(function () {
  function initGlobalPageMotion() {
    var sections = Array.prototype.slice.call(
      document.querySelectorAll("main > section")
    );
    if (!sections.length) return;

    var reduced = window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    sections.forEach(function (section) {
      if (section.dataset.globalMotionReady === "true") return;
      section.dataset.globalMotionReady = "true";
      section.classList.add("site-motion-section");

      /* Mark meaningful direct content blocks/cards for stagger. */
      var candidates = section.querySelectorAll(
        ".grid > *, .flex > .rounded-2xl, .grid > .rounded-2xl, " +
        "[class*='shadow-card'], [data-review-card], .faq-item, " +
        ".marketplace-playbook-option"
      );

      Array.prototype.slice.call(candidates).forEach(function (el) {
        if (!el.classList.contains("selected-work-animated") &&
            !el.classList.contains("sw-card")) {
          el.classList.add("page-motion-card");
        }
      });

      section.querySelectorAll("a[class*='rounded-full'], button[class*='rounded-full']")
        .forEach(function (el) {
          el.classList.add("page-motion-button");
        });

      section.querySelectorAll("li").forEach(function (el) {
        el.classList.add("page-motion-item");
      });
    });

    if (reduced || !("IntersectionObserver" in window)) {
      sections.forEach(function (section) {
        section.classList.add("motion-visible");
      });
      return;
    }

    /* First prepare only after JS is ready; content remains visible if JS is unavailable. */
    sections.forEach(function (section) {
      if (!section.classList.contains("selected-work-animated")) {
        section.classList.add("motion-prep");
      }
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;

        requestAnimationFrame(function () {
          entry.target.classList.add("motion-visible");
          entry.target.classList.remove("motion-prep");
        });

        observer.unobserve(entry.target);
      });
    }, {
      threshold: 0.10,
      rootMargin: "0px 0px -7% 0px"
    });

    sections.forEach(function (section) {
      if (!section.classList.contains("selected-work-animated")) {
        observer.observe(section);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initGlobalPageMotion);
  } else {
    initGlobalPageMotion();
  }
})();

/* =========================================================
   PREMIUM MODERN ANIMATION SYSTEM — ALL PAGES
   GSAP + ScrollTrigger
   ========================================================= */
(function(){
  function initPremiumMotion(){
    if(!window.gsap || !window.ScrollTrigger) return;

    gsap.registerPlugin(ScrollTrigger);

    var reduce=window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if(reduce) return;

    var fine=window.matchMedia("(pointer:fine)").matches;

    /* ---------- HERO ---------- */
    var hero=document.querySelector("main > section:first-child");
    if(hero){
      var heading=hero.querySelector("h1");
      var paragraphs=hero.querySelectorAll("p");
      var buttons=hero.querySelectorAll("a.rounded-full,button.rounded-full");
      var visual=hero.querySelector(
        ".hero-visual-wrap,.hero-chart-card,[class*='hero'][class*='visual']"
      );
      var floats=hero.querySelectorAll(".hero-float,[class*='float']");
      var stats=hero.querySelectorAll("[data-stat],.stat,.stats span");

      var ht=gsap.timeline({defaults:{ease:"power4.out"}});

      if(heading){
        ht.fromTo(heading,
          {autoAlpha:0,y:38,filter:"blur(7px)"},
          {autoAlpha:1,y:0,filter:"blur(0px)",duration:.9},0
        );
      }
      if(paragraphs.length){
        ht.fromTo(paragraphs,
          {autoAlpha:0,y:20},
          {autoAlpha:1,y:0,duration:.6,stagger:.05},.35
        );
      }
      if(buttons.length){
        ht.fromTo(buttons,
          {autoAlpha:0,y:18,scale:.97},
          {autoAlpha:1,y:0,scale:1,duration:.52,stagger:.08},.5
        );
      }
      if(visual){
        ht.fromTo(visual,
          {autoAlpha:0,x:50,scale:.95,rotationY:-4},
          {autoAlpha:1,x:0,scale:1,rotationY:0,duration:1.0},.08
        );
      }
      if(stats.length){
        ht.fromTo(stats,
          {autoAlpha:0,y:12},
          {autoAlpha:1,y:0,duration:.45,stagger:.06},.7
        );
      }

      floats.forEach(function(el,i){
        gsap.to(el,{
          y:"+=8",
          rotation:i%2 ? 1 : -1,
          duration:2.8+i*.2,
          repeat:-1,
          yoyo:true,
          ease:"sine.inOut",
          delay:i*.12
        });
      });
    }

    /* ---------- ALL MAIN SECTIONS ---------- */
    gsap.utils.toArray("main > section").forEach(function(section,index){
      if(section.dataset.premiumMotionReady==="true") return;
      section.dataset.premiumMotionReady="true";

      var eyebrow=section.querySelector(
        ".eyebrow,[class*='eyebrow'],[class*='badge']"
      );
      var h1=section.querySelector("h1,h2");
      var subheads=section.querySelectorAll("h3,h4");
      var paras=section.querySelectorAll(":scope p");
      var cards=section.querySelectorAll(
        ".shadow-card,.rounded-2xl.border,.faq-item,"+
        ".marketplace-playbook-option,[data-review-card],"+
        ".service-card,.case-card"
      );
      var buttons=section.querySelectorAll("a.rounded-full,button.rounded-full");
      var images=section.querySelectorAll("img,video");

      var tl=gsap.timeline({
        scrollTrigger:{
          trigger:section,
          start:"top 82%",
          once:true
        },
        defaults:{ease:"power3.out"}
      });

      /* Do not replay hero's entrance as a generic section. */
      if(section!==hero && eyebrow){
        tl.fromTo(eyebrow,
          {autoAlpha:0,y:-14,scale:.97},
          {autoAlpha:1,y:0,scale:1,duration:.5},0
        );
      }
      if(section!==hero && h1){
        tl.fromTo(h1,
          {autoAlpha:0,y:32,filter:"blur(5px)"},
          {autoAlpha:1,y:0,filter:"blur(0px)",duration:.72},.08
        );
      }
      if(section!==hero && subheads.length){
        tl.fromTo(subheads,
          {autoAlpha:0,y:18},
          {autoAlpha:1,y:0,duration:.5,stagger:.05},.18
        );
      }
      if(section!==hero && paras.length){
        tl.fromTo(paras,
          {autoAlpha:0,y:16},
          {autoAlpha:1,y:0,duration:.5,stagger:.04},.22
        );
      }
      if(cards.length){
        cards.forEach(function(card){card.classList.add("premium-motion-card");});
        tl.fromTo(cards,
          {autoAlpha:0,y:34,scale:.975},
          {autoAlpha:1,y:0,scale:1,duration:.64,stagger:.085},.30
        );
      }
      if(buttons.length){
        buttons.forEach(function(btn){btn.classList.add("premium-motion-button");});
        tl.fromTo(buttons,
          {autoAlpha:0,y:13,scale:.98},
          {autoAlpha:1,y:0,scale:1,duration:.48,stagger:.06},.5
        );
      }

      /* Scroll progress line */
      var line=document.createElement("div");
      line.className="premium-scroll-line";
      section.appendChild(line);
      gsap.to(line,{
        scaleX:1,
        ease:"none",
        scrollTrigger:{
          trigger:section,
          start:"top 85%",
          end:"bottom 25%",
          scrub:1.2
        }
      });

      /* Subtle parallax */
      if(images.length){
        images.forEach(function(img,i){
          img.classList.add("premium-motion-visual");
          gsap.to(img,{
            yPercent:i%2 ? 3 : -3,
            ease:"none",
            scrollTrigger:{
              trigger:section,
              start:"top bottom",
              end:"bottom top",
              scrub:1.5
            }
          });
        });
      }

      /* Card tilt + spotlight-like movement */
      if(fine){
        gsap.utils.toArray(cards).forEach(function(card){
          card.style.transformPerspective="1100px";
          var rx=gsap.quickTo(card,"rotationX",{duration:.35,ease:"power3.out"});
          var ry=gsap.quickTo(card,"rotationY",{duration:.35,ease:"power3.out"});
          var lift=gsap.quickTo(card,"y",{duration:.3,ease:"power3.out"});

          card.addEventListener("pointermove",function(e){
            var r=card.getBoundingClientRect();
            var x=(e.clientX-r.left)/r.width-.5;
            var y=(e.clientY-r.top)/r.height-.5;
            rx(-y*2); ry(x*2); lift(-4);
          },{passive:true});
          card.addEventListener("pointerleave",function(){
            rx(0);ry(0);lift(0);
          },{passive:true});
        });

        gsap.utils.toArray(buttons).forEach(function(btn){
          var x=gsap.quickTo(btn,"x",{duration:.25,ease:"power3.out"});
          var y=gsap.quickTo(btn,"y",{duration:.25,ease:"power3.out"});
          btn.addEventListener("pointermove",function(e){
            var r=btn.getBoundingClientRect();
            x(((e.clientX-r.left)/r.width-.5)*5);
            y(((e.clientY-r.top)/r.height-.5)*3);
          },{passive:true});
          btn.addEventListener("pointerleave",function(){x(0);y(0);},{passive:true});
        });
      }
    });

    /* ---------- MARKETPLACE ACTIVE INDICATOR ---------- */
    var list=document.querySelector(".marketplace-playbook-list");
    if(list){
      var indicator=document.createElement("span");
      indicator.className="premium-market-indicator";
      list.appendChild(indicator);

      function moveIndicator(item){
        var a=item.getBoundingClientRect();
        var b=list.getBoundingClientRect();
        gsap.to(indicator,{
          y:a.top-b.top,
          height:a.height,
          duration:.38,
          ease:"power3.out"
        });
      }

      var initial=list.querySelector(".marketplace-playbook-option.active");
      if(initial) gsap.set(indicator,{y:initial.offsetTop,height:initial.offsetHeight});

      list.querySelectorAll(".marketplace-playbook-option").forEach(function(item){
        item.addEventListener("mouseenter",function(){moveIndicator(item);});
        item.addEventListener("focus",function(){moveIndicator(item);});
      });
    }

    /* ---------- REVIEW VIDEO HOVER ---------- */
    document.querySelectorAll("[data-review-card]").forEach(function(card){
      var frame=card.querySelector(
        ".review-video-frame,video,img"
      );
      var play=card.querySelector(".review-play-button");
      if(!frame) return;

      card.addEventListener("mouseenter",function(){
        gsap.to(frame,{scale:1.025,duration:.42,ease:"power3.out"});
        if(play) gsap.to(play,{scale:1.08,autoAlpha:1,duration:.28});
      });
      card.addEventListener("mouseleave",function(){
        gsap.to(frame,{scale:1,duration:.42,ease:"power3.out"});
        if(play) gsap.to(play,{scale:1,autoAlpha:.92,duration:.24});
      });
    });

    /* ---------- FAQ ---------- */
    document.querySelectorAll(".faq-item").forEach(function(item){
      var button=item.querySelector("button");
      var answer=item.querySelector(
        ".faq-answer,[data-faq-answer],.answer"
      );
      if(!button || !answer || button.dataset.premiumFaq==="true") return;
      button.dataset.premiumFaq="true";

      /* Only initialize closed answers if they are not intentionally open. */
      var expanded=button.getAttribute("aria-expanded")==="true";
      if(!expanded) gsap.set(answer,{height:0,opacity:0,overflow:"hidden"});

      button.addEventListener("click",function(){
        var open=button.getAttribute("aria-expanded")==="true";

        if(open){
          gsap.to(answer,{height:0,opacity:0,duration:.4,ease:"power2.inOut"});
        }else{
          gsap.set(answer,{height:"auto"});
          var h=answer.offsetHeight;
          gsap.set(answer,{height:0});
          gsap.to(answer,{height:h,opacity:1,duration:.48,ease:"power3.out"});
        }
      });
    });

    window.addEventListener("load",function(){
      ScrollTrigger.refresh();
    },{once:true});

    setTimeout(function(){ScrollTrigger.refresh();},350);
  }

  if(document.readyState==="loading"){
    document.addEventListener("DOMContentLoaded",initPremiumMotion);
  }else{
    initPremiumMotion();
  }
})();

/* =========================================================
   SVGATOR-STYLE INTERACTION CONTROLLER
   ========================================================= */
(function(){
  function initSVGatorStyleMotion(){
    var reduce=window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* Native SVG animations begin automatically; GSAP only coordinates
       section reveal and existing interactions. */
    if(!window.gsap || !window.ScrollTrigger || reduce) {
      document.querySelectorAll(".svgator-reveal").forEach(function(el){
        el.classList.add("is-visible");
      });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray(".svgator-reveal").forEach(function(el){
      gsap.fromTo(el,
        {autoAlpha:0,y:24,scale:.97},
        {
          autoAlpha:1,y:0,scale:1,duration:.7,ease:"power3.out",
          scrollTrigger:{
            trigger:el,
            start:"top 86%",
            once:true
          }
        }
      );
    });

    /* Recalculate after SVG dimensions are available. */
    window.addEventListener("load",function(){
      ScrollTrigger.refresh();
    },{once:true});
  }

  if(document.readyState==="loading"){
    document.addEventListener("DOMContentLoaded",initSVGatorStyleMotion);
  }else{
    initSVGatorStyleMotion();
  }
})();



/* SERVICE CARD — STANDALONE MOUSE TILT */
(function(){
  function initServiceCardMotion(){
    if(!window.gsap) return;
    if(window.matchMedia("(pointer: coarse)").matches) return;
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    document.querySelectorAll(".container-site.space-y-6 > article.shadow-card").forEach(function(card){
      var rx=gsap.quickTo(card,"rotationX",{duration:.45,ease:"power3.out"});
      var ry=gsap.quickTo(card,"rotationY",{duration:.45,ease:"power3.out"});
      var sx=gsap.quickTo(card,"x",{duration:.45,ease:"power3.out"});
      var sy=gsap.quickTo(card,"y",{duration:.45,ease:"power3.out"});

      card.addEventListener("pointermove",function(e){
        var r=card.getBoundingClientRect();
        var px=(e.clientX-r.left)/r.width-.5;
        var py=(e.clientY-r.top)/r.height-.5;
        rx(-py*2.2);
        ry(px*2.2);
        sx(px*1.5);
        sy(-3+py*1.5);
      },{passive:true});

      card.addEventListener("pointerleave",function(){
        rx(0);ry(0);sx(0);sy(0);
      },{passive:true});
    });
  }
  if(document.readyState==="loading"){
    document.addEventListener("DOMContentLoaded",initServiceCardMotion);
  }else{
    initServiceCardMotion();
  }
})();

  /* ==========================================================================
     Global Network Offline Detection & Service Worker Registration
     ========================================================================== */
  (function initOfflineDetection() {
    var is404Page = location.pathname.indexOf('404.html') !== -1;

    // Register Service Worker for offline caching & fallback
    if ('serviceWorker' in navigator && (location.protocol === 'http:' || location.protocol === 'https:')) {
      window.addEventListener('load', function () {
        var swPath = pre + 'sw.js';
        navigator.serviceWorker.register(swPath).catch(function () {
          // SW registration ignored if not supported
        });
      });
    }

    if (is404Page) return; // 404 page already has full-screen offline diagnostic view

    function triggerAutoOfflineRedirect() {
      if (is404Page) return;
      try {
        sessionStorage.setItem('sko_last_online_url', window.location.href);
      } catch (e) {}
      window.location.href = pre + '404.html?offline=true';
    }

    // Automatically open 404 offline page immediately when network disconnects
    window.addEventListener('offline', triggerAutoOfflineRedirect);

    // Initial check on load: if connection is off, immediately open 404 offline page
    if (!navigator.onLine) {
      triggerAutoOfflineRedirect();
    }

    // Periodic heartbeat / connectivity check
    setInterval(function () {
      if (!navigator.onLine) {
        triggerAutoOfflineRedirect();
      }
    }, 3000);
  })();

})();
