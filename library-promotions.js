/* Brainy Elephant Library — optional first-party promotions.
   Integration in the standalone Library: add
   <div id="brainy-library-promotions"></div>
   directly AFTER the search-results container, and
   <script src="https://brainyelephant.com/library-promotions.js" defer></script>
   before </body>. The Library search implementation is unchanged.
   No third-party scripts, cookies, tracking, pop-ups, overlays or animations.
*/
(() => {
  "use strict";
  const offers = [
    {
      heading: "Brainy Elephant ESOL",
      description: "Adult English courses from Entry 1 to Level 2. Introductory offer: £29.99.",
      url: "https://brainyelephant.com/#esol-offer",
      action: "Explore ESOL"
    },
    {
      heading: "Brainy Elephant Apps",
      description: "Explore WordMaster, the Great British Test and more learning apps.",
      url: "https://brainyelephant.com/#available",
      action: "Explore learning apps"
    },
    {
      heading: "John Smythe Research",
      description: "Free official-source searches on UK rights, legislation and public policy.",
      url: "https://www.johnsmythe.com/",
      action: "Explore John Smythe"
    }
  ];
  const style = document.createElement("style");
  style.textContent = [
    ".be-library-promo{max-width:960px;margin:22px auto 12px;padding:14px 18px;border:1px solid #dce2ec;border-radius:10px;background:#f8fafc;color:#17233a;font:15px/1.5 Arial,sans-serif;display:flex;align-items:center;gap:16px;flex-wrap:wrap}",
    ".be-library-promo .be-promo-copy{flex:1;min-width:220px}",
    ".be-library-promo .be-promo-label{display:block;color:#57667d;font-size:12px;margin-bottom:4px}",
    ".be-library-promo strong{display:block;color:#012169;font-size:16px}",
    ".be-library-promo p{margin:3px 0 0;color:#3b4658}",
    ".be-library-promo a{color:#012169;border:1px solid #012169;border-radius:6px;text-decoration:none;font-weight:700;padding:8px 12px;display:inline-block}",
    ".be-library-promo a:hover,.be-library-promo a:focus-visible{text-decoration:underline}",
    "@media(max-width:600px){.be-library-promo{margin:16px 0;padding:12px}.be-library-promo a{width:100%;text-align:center}}"
  ].join("");
  function mount() {
    const host = document.getElementById("brainy-library-promotions");
    if (!host || host.dataset.bePromoMounted) return;
    host.dataset.bePromoMounted = "true";
    document.head.append(style);
    // Show just ONE small promotion per page view, not three stacked advertisements.
    const item = offers[Math.floor(Math.random() * offers.length)];
    const card = document.createElement("aside");
    card.className = "be-library-promo";
    card.setAttribute("aria-label", "Brainy Elephant family promotion");
    const copy = document.createElement("div");
    copy.className = "be-promo-copy";
    const label = document.createElement("small");
    label.className = "be-promo-label";
    label.textContent = "Advertisement · Brainy Elephant family";
    const title = document.createElement("strong");
    title.textContent = item.heading;
    const description = document.createElement("p");
    description.textContent = item.description;
    copy.append(label,title,description);
    const link = document.createElement("a");
    link.href = item.url;
    link.textContent = item.action;
    link.rel = "sponsored noopener noreferrer";
    if (item.url.startsWith("https://www.johnsmythe.com")) {
      link.target = "_blank";
    }
    card.append(copy,link);
    host.append(card);
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",mount,{once:true});
  else mount();
})();
