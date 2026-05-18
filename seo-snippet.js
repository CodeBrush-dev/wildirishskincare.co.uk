// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.wildirishskincare.co.uk",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.wildirishskincare.co.uk/","title_tag":"Natural Massage Wax & Vegan Skincare | Wild Irish Skincare","meta_description":"Handmade, vegan, nut-free massage skincare with Irish seaweed oil. Professional massage wax, facial skincare and men's skin care, crafted fresh to order in Ireland."},{"page_url":"https://www.wildirishskincare.co.uk/category/all-products","title_tag":"Vegan Massage Wax & Skincare Products | Wild Irish Skincare","meta_description":"Shop all Wild Irish Skincare: natural massage wax, vegan skincare products, facial skincare and men's skin care. Nut-free, handmade, infused with Irish seaweed oil."},{"page_url":"https://www.wildirishskincare.co.uk/store-policy","title_tag":"Massage Skincare Shipping & Store Policy | Wild Irish Skincare","meta_description":"View Wild Irish Skincare store policy, shipping, returns and wholesale for natural massage skincare and professional massage wax. Vegan, nut-free, handmade products."},{"page_url":"https://www.wildirishskincare.co.uk/loyalty","title_tag":"Skincare Loyalty Rewards & Offers | Wild Irish Skincare","meta_description":"Join the Wild Irish Skincare mailing list for skincare news, loyalty rewards, offers on natural massage wax, vegan skincare products and facial skincare essentials."},{"page_url":"https://www.wildirishskincare.co.uk/gift-card","title_tag":"Skincare Gift Card for Natural Massage Wax | Wild Irish Skincare","meta_description":"Give a Wild Irish Skincare eGift Card for natural massage wax, vegan skincare products, facial skincare and men's skin care. Perfect for every skincare lover."},{"page_url":"https://www.wildirishskincare.co.uk/account/my-account","title_tag":"Customer Account | Wild Irish Skincare","meta_description":"Sign in to your Wild Irish Skincare account to manage orders for natural massage wax, vegan skincare products, facial skincare and men's skin care essentials."},{"page_url":"https://www.wildirishskincare.co.uk/account/my-rewards","title_tag":"Rewards on Natural Massage Wax & Skincare | Wild Irish Skincare","meta_description":"Access your Wild Irish Skincare rewards for natural massage wax, vegan skincare products, facial skincare and men's skin care. Enjoy benefits on every order."},{"page_url":"https://www.wildirishskincare.co.uk/product-page/massage-wax-set-60ml-x-4-choice-of-scent-vegan-nut-free-100-natural","title_tag":"Vegan Nut-Free Professional Massage Wax Set | Wild Irish Skincare","meta_description":"Vegan, nut-free professional massage wax set with Irish seaweed oil. Natural massage skincare for sensitive skin, handmade for therapists and home massage."}],"keywords":["Wild Irish Skincare","Natural Massage Wax","Vegan Skincare Products","Massage Skincare","Irish Seaweed Oil","Nut-Free Skincare","Handmade Skincare","Professional Massage Wax","Facial Skincare","Men's Skin Care"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.wildirishskincare.co.uk/#organization",
  "name": "Wild Irish Skincare",
  "url": "https://www.wildirishskincare.co.uk/",
  "description": "Wild Irish Skincare creates 100% natural, vegan, and nut-free massage wax and skincare products, handmade on the day you place your order for professional massage therapists and sensitive skin.",
  "logo": "https://static.wixstatic.com/media/53acda_71973037887f43119dfab5771d8846a9%7Emv2.png/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/53acda_71973037887f43119dfab5771d8846a9%7Emv2.png",
  "image": [
    "https://static.wixstatic.com/media/53acda_71973037887f43119dfab5771d8846a9~mv2.png/v1/fill/w_75,h_75,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/The%20Wild%20Irish%20Logo%20-%20Final%20Logo%20-%20Light%20Background.png",
    "https://static.wixstatic.com/media/cdbb72_b20ac96baacd4d11a7c89dfa57d9c017~mv2.jpg/v1/fill/w_147,h_147,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/cdbb72_b20ac96baacd4d11a7c89dfa57d9c017~mv2.jpg",
    "https://static.wixstatic.com/media/cdbb72_891ecf17b35a4388b21308e7ddc75d65~mv2.jpg/v1/fill/w_147,h_147,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/cdbb72_891ecf17b35a4388b21308e7ddc75d65~mv2.jpg"
  ],
  "sameAs": [
    "https://www.instagram.com",
    "https://www.facebook.com"
  ],
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "contactType": "customer service",
      "email": "info@wildirishskincare.co.uk",
      "availableLanguage": [
        "en-GB"
      ]
    }
  ],
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "11:00",
      "closes": "22:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Saturday",
        "Sunday"
      ],
      "opens": "11:00",
      "closes": "12:00"
    }
  ],
  "makesOffer": [
    {
      "@type": "Offer",
      "name": "Vegan Nut-Free Massage Wax Set | Natural Professional Massage Wax",
      "url": "https://www.wildirishskincare.co.uk/product-page/massage-wax-set-60ml-x-4-choice-of-scent-vegan-nut-free-100-natural",
      "price": "22.50",
      "priceCurrency": "GBP",
      "availability": "https://schema.org/InStock"
    },
    {
      "@type": "Offer",
      "name": "Vegan Nut-Free Liquid Massage Wax | Natural Professional Massage Wax",
      "url": "https://www.wildirishskincare.co.uk/category/all-products",
      "price": "9.00",
      "priceCurrency": "GBP",
      "availability": "https://schema.org/InStock"
    },
    {
      "@type": "Offer",
      "name": "Vegan Nut-Free Massage Wax | Natural Professional Massage Wax",
      "url": "https://www.wildirishskincare.co.uk/category/all-products",
      "price": "10.00",
      "priceCurrency": "GBP",
      "availability": "https://schema.org/InStock"
    },
    {
      "@type": "Offer",
      "name": "Man Balm. Post Shave Repair and Regenerate. Vegan. 100% Natural.",
      "url": "https://www.wildirishskincare.co.uk/category/all-products",
      "price": "18.00",
      "priceCurrency": "GBP",
      "availability": "https://schema.org/InStock"
    },
    {
      "@type": "Offer",
      "name": "Seaweed Facial Gift Set. 3 x 10ml.",
      "url": "https://www.wildirishskincare.co.uk/category/all-products",
      "price": "30.00",
      "priceCurrency": "GBP",
      "availability": "https://schema.org/InStock"
    },
    {
      "@type": "Offer",
      "name": "eGift Card",
      "url": "https://www.wildirishskincare.co.uk/gift-card",
      "price": "10.00",
      "priceCurrency": "GBP",
      "availability": "https://schema.org/InStock"
    }
  ]
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
