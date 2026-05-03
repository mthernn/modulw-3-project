import React, { useEffect, useMemo, useRef, useState } from "react";

export default function App() {
  const [route, setRoute] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const [sortOpen, setSortOpen] = useState(false);
  const [selectedSort, setSelectedSort] = useState("featured");

  const [selectedRecordId, setSelectedRecordId] = useState("a17");
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedMode, setSelectedMode] = useState("Standard View");
  const [selectedColor, setSelectedColor] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [detailTab, setDetailTab] = useState("description");
  const [ctaLoading, setCtaLoading] = useState(false);

  const [wishlistIds, setWishlistIds] = useState(["l22"]);
  const [compareIds, setCompareIds] = useState([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const [queueItems, setQueueItems] = useState([
    { recordId: "l22", qty: 1 },
    { recordId: "p04", qty: 1 },
  ]);

  const [promoInput, setPromoInput] = useState("");
  const [promoLoading, setPromoLoading] = useState(false);
  const [promoState, setPromoState] = useState("idle");
  const [promoMessage, setPromoMessage] = useState("");
  const [discountAmount, setDiscountAmount] = useState(0);
  const [displayTotal, setDisplayTotal] = useState(0);

  const sortRef = useRef(null);
  const searchInputRef = useRef(null);
  const compareModalRef = useRef(null);

  const navItems = useMemo(
    () => [
      { label: "Home", key: "home" },
      { label: "Records", key: "records" },
      { label: "Categories", key: "categories" },
      { label: "Vendors", key: "vendors" },
      { label: "Notes", key: "notes" },
    ],
    []
  );

  const sortOptions = [
    { key: "featured", label: "Featured" },
    { key: "topRated", label: "Top Rated" },
    { key: "visibilityHigh", label: "Highest Score" },
    { key: "visibilityLow", label: "Lowest Score" },
    { key: "alpha", label: "Alphabetical" },
    { key: "recent", label: "Recently Updated" },
  ];

  const records = [
    {
      id: "a17",
      name: "Record A-17",
      score: 91.4,
      rating: 4.8,
      reviews: 2314,
      circulation: 1204,
      status: "High visibility",
      subtitle: "Promoted for low variation and strong pattern stability.",
      category: "Hormonal Variance",
      vendor: "North Axis Classification Group",
      updated: 2,
      featured: 10,
      badge: null,
      price: 84.5,
      palette: [
        { name: "Ivory Trace", hex: "#d7c086" },
        { name: "Steel Signal", hex: "#7e8a96" },
        { name: "Neutral Field", hex: "#d8ddd7" },
      ],
      modes: ["Standard View", "Comparative View", "Expanded Readout"],
      quickFacts: {
        visibility: "High",
        archive: "Live",
        timing: "Phase II",
        reviewWindow: "48 hours",
      },
      specs: {
        stability: "High",
        variation: "Low",
        surface: "Clean",
        rankingWeight: "Strong",
        displayPriority: "Elevated",
        auditState: "Verified",
      },
      description:
        "Record A-17 performs strongly across repeated scans and recommendation environments. Its steady timing and low drift make it highly compatible with the system’s preference for repeatable, quickly readable patterns.",
      ingredients:
        "Composite scoring here is generated through timing regularity, surface readability, repeated classification fit, and cross-module consistency. The page presents these factors with the visual language of premium e-commerce to emphasize how neutral-looking interfaces produce value.",
      shipping:
        "This fictional system page suggests circulation, routing, and distribution without enabling any real transaction. Display modules, queue behavior, and promotional weighting are strictly part of the artistic prototype.",
      imageLabels: [
        "Surface Study",
        "Timing Panel",
        "Ranking Extract",
        "Comparative Frame",
      ],
      imageTones: ["gold", "steel", "mist", "ember"],
    },
    {
      id: "l22",
      name: "Record L-22",
      score: 88.7,
      rating: 4.6,
      reviews: 1873,
      circulation: 992,
      status: "Recommended",
      subtitle: "Repeatedly surfaced in comparison-heavy recommendation bands.",
      category: "Surface Clarity",
      vendor: "Vanta Surface Systems",
      updated: 5,
      featured: 9,
      badge: null,
      price: 76.0,
      palette: [
        { name: "Night Surface", hex: "#0f141b" },
        { name: "Brass Signal", hex: "#bfa973" },
        { name: "Muted Sage", hex: "#7b8f86" },
      ],
      modes: ["Standard View", "Surface View", "Expanded Readout"],
      quickFacts: {
        visibility: "Elevated",
        archive: "Live",
        timing: "Phase I",
        reviewWindow: "72 hours",
      },
      specs: {
        stability: "High",
        variation: "Low",
        surface: "Very Clean",
        rankingWeight: "Strong",
        displayPriority: "Premium",
        auditState: "Verified",
      },
      description:
        "Record L-22 is favored where image legibility carries increased weight. Strong contrast and surface stability keep it in prominent recommendation and comparison rows.",
      ingredients:
        "This detail page dramatizes how technical readability becomes social and administrative meaning. The interface rewards records it can parse quickly and present elegantly.",
      shipping:
        "All circulation language here is fictional and interpretive. The site mirrors storefront behavior without creating any usable real-world service.",
      imageLabels: ["Surface Frame", "Contrast Layer", "Visual Map", "Priority Strip"],
      imageTones: ["night", "gold", "sage", "mist"],
    },
    {
      id: "h03",
      name: "Record H-03",
      score: 69.1,
      rating: 3.9,
      reviews: 602,
      circulation: 403,
      status: "Restricted",
      subtitle: "Limited circulation due to lower consistency across system reads.",
      category: "Cycle Windows",
      vendor: "HelioMetric Labs",
      updated: 1,
      featured: 4,
      badge: "Restricted",
      price: 58.0,
      palette: [
        { name: "Rust Trace", hex: "#6d4b46" },
        { name: "Pale Mesh", hex: "#b5b8b3" },
        { name: "Deep Field", hex: "#1b2026" },
      ],
      modes: ["Standard View", "Structural View", "Restricted Readout"],
      quickFacts: {
        visibility: "Restricted",
        archive: "Controlled",
        timing: "Phase IV",
        reviewWindow: "12 hours",
      },
      specs: {
        stability: "Low",
        variation: "High",
        surface: "Uneven",
        rankingWeight: "Reduced",
        displayPriority: "Restricted",
        auditState: "Pending",
      },
      description:
        "Record H-03 remains visible under tighter display conditions. Irregularity lowers confidence across recommendation systems, but the record still circulates as a governed exception.",
      ingredients:
        "Restriction itself becomes part of the interface language. Badges, lowered scores, and special handling create a bureaucratic drama of reduced legibility.",
      shipping:
        "This is a fictional prototype. Restrictions, queue behaviors, and all page elements are purely representational and do not operate as a real system.",
      imageLabels: ["Restricted Panel", "Timing Drift", "Audit Layer", "Control Frame"],
      imageTones: ["rust", "ash", "night", "stone"],
    },
    {
      id: "p04",
      name: "Record P-04",
      score: 82.3,
      rating: 4.4,
      reviews: 1417,
      circulation: 677,
      status: "Recently verified",
      subtitle: "Newly elevated after alignment across multiple ranking layers.",
      category: "Review Status",
      vendor: "Civis Reproductive Analytics",
      updated: 0,
      featured: 8,
      badge: null,
      price: 71.5,
      palette: [
        { name: "Gold Index", hex: "#d4ba78" },
        { name: "Slate Field", hex: "#556270" },
        { name: "Pale Screen", hex: "#c9cec8" },
      ],
      modes: ["Standard View", "Comparative View", "Verification Readout"],
      quickFacts: {
        visibility: "Elevated",
        archive: "Live",
        timing: "Phase II",
        reviewWindow: "18 hours",
      },
      specs: {
        stability: "Medium",
        variation: "Medium",
        surface: "Clean",
        rankingWeight: "Growing",
        displayPriority: "Rising",
        auditState: "Verified",
      },
      description:
        "Record P-04 has recently moved upward through the site’s review architecture. Its reappearance shows how verification can change circulation and recommendation priority.",
      ingredients:
        "The page models how administrative approval becomes visual authority. Small interface changes like badges and placement shifts communicate an entire theory of system trust.",
      shipping:
        "Delivery and checkout language remain fictional. This academic prototype borrows familiar commerce cues without enabling any real transactional process.",
      imageLabels: ["Verification Layer", "Review Column", "Score Lift", "Active Panel"],
      imageTones: ["gold", "slate", "mist", "ember"],
    },
    {
      id: "m11",
      name: "Record M-11",
      score: 86.9,
      rating: 4.5,
      reviews: 1641,
      circulation: 921,
      status: "Stable",
      subtitle: "High regularity and clean signal distribution support promotion.",
      category: "Hormonal Variance",
      vendor: "HelioMetric Labs",
      updated: 4,
      featured: 7,
      badge: null,
      price: 79.0,
      palette: [
        { name: "Bone Field", hex: "#d8d2c5" },
        { name: "Moss Signal", hex: "#617067" },
        { name: "Dark Core", hex: "#151a21" },
      ],
      modes: ["Standard View", "Expanded Readout", "Timing View"],
      quickFacts: {
        visibility: "Elevated",
        archive: "Live",
        timing: "Phase III",
        reviewWindow: "36 hours",
      },
      specs: {
        stability: "High",
        variation: "Low",
        surface: "Balanced",
        rankingWeight: "Strong",
        displayPriority: "Elevated",
        auditState: "Verified",
      },
      description:
        "Record M-11 presents a more quietly powerful case of platform preference. It does not dominate through spectacle, but through stable repeatability and predictable display behavior.",
      ingredients:
        "The product-detail parody works best when the page reads as polished and ordinary. That ordinary smoothness is what makes the classificatory force visible.",
      shipping:
        "All circulation behavior is fictional. The page simulates retailer conventions while remaining interpretive, static, and academically framed.",
      imageLabels: ["Timing Grid", "Stable Field", "Readout Band", "Priority Layer"],
      imageTones: ["bone", "moss", "night", "mist"],
    },
    {
      id: "c08",
      name: "Record C-08",
      score: 74.2,
      rating: 4.0,
      reviews: 889,
      circulation: 814,
      status: "Reclassified",
      subtitle: "Inconsistent signal patterns increased review frequency.",
      category: "Pattern Type",
      vendor: "Civis Reproductive Analytics",
      updated: 1,
      featured: 5,
      badge: "Reclassified",
      price: 63.5,
      palette: [
        { name: "Steel Mist", hex: "#7d8c93" },
        { name: "Pale Gold", hex: "#d7c086" },
        { name: "Graphite", hex: "#3c474f" },
      ],
      modes: ["Standard View", "Comparative View", "Review Readout"],
      quickFacts: {
        visibility: "Standard",
        archive: "Restored",
        timing: "Undetermined",
        reviewWindow: "24 hours",
      },
      specs: {
        stability: "Medium",
        variation: "High",
        surface: "Moderate",
        rankingWeight: "Conditional",
        displayPriority: "Variable",
        auditState: "Reclassified",
      },
      description:
        "Record C-08 remains visible because instability itself becomes narratively useful to the interface. Reclassification is not disappearance, but a different kind of managed legibility.",
      ingredients:
        "This page makes administrative revision look sleek and intuitive. That aesthetic familiarity is the central satirical force of the whole prototype.",
      shipping:
        "Nothing here can transact, ship, or process real data. The language of browsing and circulation is purely theatrical and analytical.",
      imageLabels: ["Review Drift", "Reclass Panel", "Signal Split", "Archive Pull"],
      imageTones: ["steel", "gold", "graphite", "mist"],
    },
    {
      id: "n30",
      name: "Record N-30",
      score: 83.6,
      rating: 4.3,
      reviews: 1308,
      circulation: 1103,
      status: "Featured",
      subtitle: "High comparative engagement increases surface prominence.",
      category: "Visibility Tier",
      vendor: "North Axis Classification Group",
      updated: 3,
      featured: 8,
      badge: null,
      price: 73.0,
      palette: [
        { name: "Black Core", hex: "#11161b" },
        { name: "Rose Rust", hex: "#b8927a" },
        { name: "Soft Field", hex: "#d3d7cf" },
      ],
      modes: ["Standard View", "Comparison View", "Expanded Readout"],
      quickFacts: {
        visibility: "High",
        archive: "Live",
        timing: "Phase II",
        reviewWindow: "20 hours",
      },
      specs: {
        stability: "Medium",
        variation: "Medium",
        surface: "Strong",
        rankingWeight: "Strong",
        displayPriority: "Featured",
        auditState: "Verified",
      },
      description:
        "Record N-30 demonstrates how attention itself becomes measurable. High comparison activity raises visibility independent of pure regularity.",
      ingredients:
        "This page makes recommendation culture visible as a system of staged desirability. Being looked at becomes another metric in the machine.",
      shipping:
        "All interface language remains symbolic and non-operational. The prototype critiques platform behavior through aesthetic imitation alone.",
      imageLabels: ["Engagement Strip", "Feature Layer", "Priority Pull", "Comparative Heat"],
      imageTones: ["night", "rose", "soft", "gold"],
    },
    {
      id: "e19",
      name: "Record E-19",
      score: 79.8,
      rating: 4.1,
      reviews: 1043,
      circulation: 768,
      status: "Elevated",
      subtitle: "Frequently displayed in category bundles and vendor-led rows.",
      category: "Pattern Type",
      vendor: "Vanta Surface Systems",
      updated: 7,
      featured: 6,
      badge: null,
      price: 68.0,
      palette: [
        { name: "Pale Gold", hex: "#d1b978" },
        { name: "Blue Alloy", hex: "#8c98a1" },
        { name: "Light Veil", hex: "#e4dfd6" },
      ],
      modes: ["Standard View", "Surface View", "Expanded Readout"],
      quickFacts: {
        visibility: "Elevated",
        archive: "Live",
        timing: "Phase I",
        reviewWindow: "42 hours",
      },
      specs: {
        stability: "Medium",
        variation: "Low",
        surface: "Very Clean",
        rankingWeight: "Moderate",
        displayPriority: "Elevated",
        auditState: "Verified",
      },
      description:
        "Record E-19 circulates well in grouped browsing lanes. It performs especially strongly when category design itself drives selection behavior.",
      ingredients:
        "Bundles, rows, and recommendation shelves all work as interface arguments. They make grouping look helpful while quietly producing ranked difference.",
      shipping:
        "The circulation, queue, and promotion language in this prototype is entirely fictional and pedagogical.",
      imageLabels: ["Bundle Strip", "Surface Index", "Category Layer", "Soft Contrast"],
      imageTones: ["gold", "blue", "veil", "mist"],
    },
  ];

  const categoryModules = [
    {
      title: "Hormonal Variance",
      text: "Browse records by fluctuation, drift, and repeatability across measured cycles.",
      iconTone: "gold",
    },
    {
      title: "Cycle Windows",
      text: "Index records by timing logic, patterned repetition, and interval stability.",
      iconTone: "steel",
    },
    {
      title: "Surface Clarity",
      text: "Sort according to image readability, contrast strength, and scan legibility.",
      iconTone: "mist",
    },
    {
      title: "Pattern Type",
      text: "Group records through system-recognized structural classes and visual typologies.",
      iconTone: "ember",
    },
  ];

  const vendorModules = [
    {
      name: "HelioMetric Labs",
      tag: "Endocrine Analytics",
      text: "Produces timing and signal models that reward regularity and suppress unstable variation.",
    },
    {
      name: "Civis Reproductive Analytics",
      tag: "Cycle Intelligence",
      text: "Builds predictive timing tools for filtering, ordering, and interface display weight.",
    },
    {
      name: "North Axis Classification Group",
      tag: "Comparative Scoring",
      text: "Drives global rankings, category comparisons, and promotional circulation logic.",
    },
    {
      name: "Vanta Surface Systems",
      tag: "Image Parsing",
      text: "Transforms visible surfaces into searchable metadata and sortable display priority.",
    },
  ];

  const systemMetrics = [
    {
      label: "3,421",
      title: "Indexed records",
      text: "Currently visible in active circulation layers.",
    },
    {
      label: "214",
      title: "Updated this cycle",
      text: "Recently reassessed, promoted, or reclassified.",
    },
    {
      label: "67",
      title: "Promoted surfaces",
      text: "Elevated through score, fit, and recommendation logic.",
    },
    {
      label: "12",
      title: "Vendor systems",
      text: "Contributing analytics, ranking, and display infrastructure.",
    },
  ];

  const sortedRecords = useMemo(() => {
    const copy = [...records];
    switch (selectedSort) {
      case "topRated":
        return copy.sort((a, b) => b.rating - a.rating);
      case "visibilityHigh":
        return copy.sort((a, b) => b.score - a.score);
      case "visibilityLow":
        return copy.sort((a, b) => a.score - b.score);
      case "alpha":
        return copy.sort((a, b) => a.name.localeCompare(b.name));
      case "recent":
        return copy.sort((a, b) => a.updated - b.updated);
      case "featured":
      default:
        return copy.sort((a, b) => b.featured - a.featured);
    }
  }, [records, selectedSort]);

  const currentRecord = useMemo(
    () => records.find((item) => item.id === selectedRecordId) || records[0],
    [records, selectedRecordId]
  );

  const selectedSortLabel =
    sortOptions.find((item) => item.key === selectedSort)?.label || "Featured";

  const relatedRecords = useMemo(() => {
    return records.filter((item) => item.id !== currentRecord.id).slice(0, 4);
  }, [records, currentRecord]);

  const completeTheLookRecords = useMemo(() => {
    return records.filter(
      (item) =>
        item.id !== currentRecord.id &&
        (item.category === currentRecord.category ||
          item.vendor === currentRecord.vendor)
    ).slice(0, 3);
  }, [records, currentRecord]);

  const compareRecords = useMemo(
    () => records.filter((item) => compareIds.includes(item.id)),
    [records, compareIds]
  );

  const wishlistRecords = useMemo(
    () => records.filter((item) => wishlistIds.includes(item.id)),
    [records, wishlistIds]
  );

  const queueDetailedItems = useMemo(() => {
    return queueItems
      .map((item) => {
        const record = records.find((r) => r.id === item.recordId);
        if (!record) return null;
        return { ...record, qty: item.qty, lineTotal: record.price * item.qty };
      })
      .filter(Boolean);
  }, [queueItems, records]);

  const subtotal = useMemo(() => {
    return queueDetailedItems.reduce((sum, item) => sum + item.lineTotal, 0);
  }, [queueDetailedItems]);

  const shippingFee = queueDetailedItems.length > 0 ? 6.5 : 0;
  const beforeDiscountTotal = subtotal + shippingFee;
  const finalTotal = Math.max(0, beforeDiscountTotal - discountAmount);

  const searchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      return { products: records.slice(0, 4), categories: categoryModules };
    }

    const products = records.filter((item) => {
      const haystack = [
        item.name,
        item.subtitle,
        item.category,
        item.vendor,
        item.status,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });

    const categories = categoryModules.filter((item) => {
      const haystack = [item.title, item.text].join(" ").toLowerCase();
      return haystack.includes(query);
    });

    return { products, categories };
  }, [searchQuery, records, categoryModules]);

  useEffect(() => {
    function onScroll() {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setReadingProgress(progress);
      setScrolled(scrollTop > 24);
      setShowBackToTop(scrollTop > 400);
    }

    function handleClickOutside(event) {
      if (sortRef.current && !sortRef.current.contains(event.target)) {
        setSortOpen(false);
      }
    }

    function handleKeydown(event) {
      if (event.key === "Escape") {
        setSearchOpen(false);
        setCompareOpen(false);
      }
    }

    onScroll();
    window.addEventListener("scroll", onScroll);
    window.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeydown);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeydown);
    };
  }, []);

  useEffect(() => {
    setActiveImageIndex(0);
    setSelectedMode(currentRecord.modes[0]);
    setSelectedColor(0);
    setQuantity(1);
    setDetailTab("description");
    setCtaLoading(false);
  }, [selectedRecordId, currentRecord.modes]);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      window.setTimeout(() => {
        searchInputRef.current?.focus();
      }, 40);
    }
    if (!searchOpen) {
      setSearchQuery("");
    }
  }, [searchOpen]);

  useEffect(() => {
    let frame;
    const start = displayTotal;
    const end = finalTotal;
    const duration = 500;
    const startTime = performance.now();

    function tick(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const value = start + (end - start) * progress;
      setDisplayTotal(Number(value.toFixed(2)));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    }

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [finalTotal]);

  function openRecord(recordId) {
    setSelectedRecordId(recordId);
    setRoute("detail");
    setSearchOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function addToQueue(recordId, qtyToAdd = 1) {
    setQueueItems((prev) => {
      const existing = prev.find((item) => item.recordId === recordId);
      if (existing) {
        return prev.map((item) =>
          item.recordId === recordId
            ? { ...item, qty: item.qty + qtyToAdd }
            : item
        );
      }
      return [...prev, { recordId, qty: qtyToAdd }];
    });
  }

  function addBundleToQueue(recordIds) {
    if (recordIds.length === 0) return;
    setQueueItems((prev) => {
      let next = [...prev];
      for (const id of recordIds) {
        const existing = next.find((item) => item.recordId === id);
        if (existing) {
          next = next.map((item) =>
            item.recordId === id ? { ...item, qty: item.qty + 1 } : item
          );
        } else {
          next.push({ recordId: id, qty: 1 });
        }
      }
      return next;
    });
  }

  function updateQueueQty(recordId, nextQty) {
    if (nextQty <= 0) {
      setQueueItems((prev) => prev.filter((item) => item.recordId !== recordId));
      return;
    }
    setQueueItems((prev) =>
      prev.map((item) =>
        item.recordId === recordId ? { ...item, qty: nextQty } : item
      )
    );
  }

  function handleAddToQueue() {
    setCtaLoading(true);
    window.setTimeout(() => {
      addToQueue(currentRecord.id, quantity);
      setCtaLoading(false);
      setRoute("queue");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 900);
  }

  function handleApplyPromo() {
    const code = promoInput.trim().toUpperCase();
    setPromoLoading(true);
    setPromoState("idle");
    setPromoMessage("");

    window.setTimeout(() => {
      if (code === "SAVE10") {
        const discount = Number((beforeDiscountTotal * 0.1).toFixed(2));
        setDiscountAmount(discount);
        setPromoState("success");
        setPromoMessage(`SAVE10 applied — you're saving $${discount.toFixed(2)}!`);
      } else if (code === "INDEX8") {
        const discount = 8.5;
        setDiscountAmount(discount);
        setPromoState("success");
        setPromoMessage(`INDEX8 applied — you're saving $${discount.toFixed(2)}!`);
      } else {
        setDiscountAmount(0);
        setPromoState("error");
        setPromoMessage("Code expired");
      }
      setPromoLoading(false);
    }, 900);
  }

  function toggleWishlist(recordId) {
    setWishlistIds((prev) =>
      prev.includes(recordId)
        ? prev.filter((id) => id !== recordId)
        : [...prev, recordId]
    );
  }

  function toggleCompare(recordId) {
    setCompareIds((prev) => {
      if (prev.includes(recordId)) {
        return prev.filter((id) => id !== recordId);
      }
      if (prev.length >= 3) {
        return prev;
      }
      return [...prev, recordId];
    });
  }

  function removeCompare(recordId) {
    setCompareIds((prev) => prev.filter((id) => id !== recordId));
  }

  const activeImageTone = currentRecord.imageTones[activeImageIndex] || "gold";
  const activeImageLabel =
    currentRecord.imageLabels[activeImageIndex] || "Surface Study";

  return (
    <div className="app-shell">
      <style>{globalStyles}</style>

      <ReadingLine progress={readingProgress} />

      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="nav-inner">
          <button className="brand-button" onClick={() => setRoute("home")}>
            <div className="brand-mark">I</div>
            <div className="brand-text-wrap">
              <div className="brand-title">INDEX</div>
              <div className="brand-subtitle">BODY</div>
            </div>
          </button>

          <nav className="main-nav" aria-label="Primary">
            {navItems.map((item) => (
              <button
                key={item.key}
                className={`nav-link ${route === item.key ? "active" : ""}`}
                onClick={() => setRoute(item.key)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="nav-actions">
            <IconButton
              label="Search"
              onClick={() => setSearchOpen(true)}
              icon={<SearchIcon />}
            />
            <IconButton
              label="Wishlist"
              onClick={() => setRoute("wishlist")}
              icon={<HeartIcon />}
              badge={wishlistIds.length > 0 ? wishlistIds.length : undefined}
            />
            <IconButton
              label="Queue"
              onClick={() => setRoute("queue")}
              icon={<BagIcon />}
              badge={queueItems.length > 0 ? queueItems.length : undefined}
            />
          </div>
        </div>
      </header>

      {searchOpen && (
        <SearchOverlay
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          inputRef={searchInputRef}
          onClose={() => setSearchOpen(false)}
          results={searchResults}
          onOpenRecord={openRecord}
          onOpenCategories={() => {
            setSearchOpen(false);
            setRoute("categories");
          }}
        />
      )}

      <main className="page-shell">
        {route === "home" && (
          <HomePage
            setRoute={setRoute}
            records={records}
            categoryModules={categoryModules}
            vendorModules={vendorModules}
            systemMetrics={systemMetrics}
            onOpenRecord={openRecord}
            wishlistIds={wishlistIds}
            onToggleWishlist={toggleWishlist}
            compareIds={compareIds}
            onToggleCompare={toggleCompare}
          />
        )}

        {route === "records" && (
          <RecordsPage
            records={sortedRecords}
            selectedSort={selectedSort}
            setSelectedSort={setSelectedSort}
            sortOptions={sortOptions}
            sortOpen={sortOpen}
            setSortOpen={setSortOpen}
            sortRef={sortRef}
            onOpenRecord={openRecord}
            selectedSortLabel={selectedSortLabel}
            wishlistIds={wishlistIds}
            onToggleWishlist={toggleWishlist}
            compareIds={compareIds}
            onToggleCompare={toggleCompare}
          />
        )}

        {route === "detail" && (
          <DetailPage
            record={currentRecord}
            relatedRecords={relatedRecords}
            completeTheLookRecords={completeTheLookRecords}
            activeImageIndex={activeImageIndex}
            setActiveImageIndex={setActiveImageIndex}
            activeImageTone={activeImageTone}
            activeImageLabel={activeImageLabel}
            selectedMode={selectedMode}
            setSelectedMode={setSelectedMode}
            selectedColor={selectedColor}
            setSelectedColor={setSelectedColor}
            quantity={quantity}
            setQuantity={setQuantity}
            detailTab={detailTab}
            setDetailTab={setDetailTab}
            ctaLoading={ctaLoading}
            onAddToQueue={handleAddToQueue}
            onOpenRecord={openRecord}
            inWishlist={wishlistIds.includes(currentRecord.id)}
            onToggleWishlist={() => toggleWishlist(currentRecord.id)}
            inCompare={compareIds.includes(currentRecord.id)}
            onToggleCompare={() => toggleCompare(currentRecord.id)}
            compareCount={compareIds.length}
            onAddBundleToQueue={addBundleToQueue}
            queueAndOpen={() => {
              setRoute("queue");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        )}

        {route === "categories" && (
          <CategoriesPage categoryModules={categoryModules} />
        )}

        {route === "vendors" && <VendorsPage vendorModules={vendorModules} />}

        {route === "wishlist" && (
          <WishlistPage
            records={wishlistRecords}
            onOpenRecord={openRecord}
            onToggleWishlist={toggleWishlist}
            compareIds={compareIds}
            onToggleCompare={toggleCompare}
          />
        )}

        {route === "queue" && (
          <QueuePage
            items={queueDetailedItems}
            subtotal={subtotal}
            shippingFee={shippingFee}
            displayTotal={displayTotal}
            discountAmount={discountAmount}
            promoInput={promoInput}
            setPromoInput={setPromoInput}
            promoLoading={promoLoading}
            promoState={promoState}
            promoMessage={promoMessage}
            onApplyPromo={handleApplyPromo}
            onUpdateQty={updateQueueQty}
            onOpenRecord={openRecord}
          />
        )}

        {route === "notes" && (
          <SimplePage
            eyebrow="Interpretive Layer"
            title="Interpretive Notes"
            text="This page will later hold the curatorial and theoretical framing. For now, it anchors the browsing system and shows where the reflective material will live."
          />
        )}
      </main>

      {compareIds.length > 0 && (
        <CompareBar
          compareRecords={compareRecords}
          onRemove={removeCompare}
          onOpenCompare={() => setCompareOpen(true)}
        />
      )}

      {compareOpen && (
        <CompareModal
          modalRef={compareModalRef}
          compareRecords={compareRecords}
          onClose={() => setCompareOpen(false)}
          onOpenRecord={openRecord}
        />
      )}

      {showBackToTop && (
        <button
          className="back-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          Back to Top
        </button>
      )}

      <footer className="site-footer">
        <div className="footer-grid">
          <div className="footer-column">
            <div className="footer-title">Classification</div>
            <div className="footer-link">Records</div>
            <div className="footer-link">Categories</div>
            <div className="footer-link">Visibility</div>
            <div className="footer-link">Ranking</div>
          </div>

          <div className="footer-column">
            <div className="footer-title">Institutional</div>
            <div className="footer-link">Vendors</div>
            <div className="footer-link">Audit Trails</div>
            <div className="footer-link">Verification</div>
            <div className="footer-link">Archive</div>
          </div>

          <div className="footer-column">
            <div className="footer-title">Theory</div>
            <div className="footer-link">Biopower</div>
            <div className="footer-link">Classification</div>
            <div className="footer-link">Legibility</div>
            <div className="footer-link">Governance</div>
          </div>

          <div className="footer-column footer-note">
            <div className="footer-title">Prototype Statement</div>
            <p>
              This fictional academic interface examines how bodies become
              measurable, sortable, and visible through platform logic. No real
              persons or services are depicted.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function HomePage({
  setRoute,
  records,
  categoryModules,
  vendorModules,
  systemMetrics,
  onOpenRecord,
  wishlistIds,
  onToggleWishlist,
  compareIds,
  onToggleCompare,
}) {
  return (
    <>
      <section className="hero-section">
        <div className="hero-backdrop" />
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="hero-pill">Critical Anthropology Prototype</div>
            <h1 className="hero-title">Life, rendered into interface.</h1>
            <p className="hero-text">
              A fictional, non-operational platform prototype exploring how
              bodies become legible through classification, visibility, ranking,
              and market-facing design. The landing page now carries a polished,
              premium storefront rhythm.
            </p>

            <div className="hero-actions">
              <button className="btn btn-primary" onClick={() => setRoute("records")}>
                Browse Records
              </button>
              <button className="btn btn-secondary" onClick={() => setRoute("notes")}>
                Read Notes
              </button>
            </div>

            <div className="hero-ticker">
              <span>Featured this cycle</span>
              <span>Top ranked records</span>
              <span>Vendor networks</span>
              <span>Searchable categories</span>
            </div>
          </div>

          <div className="hero-visual-shell">
            <div className="hero-visual-card large">
              <div className="visual-label">Cycle readout</div>
              <div className="visual-title">Temporal indexing</div>
            </div>
            <div className="hero-visual-row">
              <div className="hero-visual-card small">
                <div className="visual-label">Surface map</div>
                <div className="visual-title">Image parsing</div>
              </div>
              <div className="hero-visual-card small">
                <div className="visual-label">Ranking panel</div>
                <div className="visual-title">Visibility logic</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="homepage-band homepage-band-top">
        <div className="metrics-grid">
          {systemMetrics.map((item) => (
            <div key={item.title} className="metric-card">
              <div className="metric-number">{item.label}</div>
              <div className="metric-title">{item.title}</div>
              <div className="metric-text">{item.text}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="homepage-band">
        <div className="band-head">
          <div className="band-eyebrow">Featured Grid</div>
          <h2 className="band-title">Recommended for institutional review</h2>
          <p className="band-text">
            The landing page uses a more credible storefront rhythm: featured
            records first, then categories, then systems and metrics. Cards now
            support wishlist and compare behavior.
          </p>
        </div>

        <div className="record-grid">
          {records.slice(0, 8).map((record) => (
            <RecordCard
              key={record.id}
              record={record}
              onOpen={() => onOpenRecord(record.id)}
              inWishlist={wishlistIds.includes(record.id)}
              onToggleWishlist={() => onToggleWishlist(record.id)}
              inCompare={compareIds.includes(record.id)}
              onToggleCompare={() => onToggleCompare(record.id)}
              compareCount={compareIds.length}
            />
          ))}
        </div>
      </section>

      <section className="homepage-band">
        <div className="split-band">
          <div className="split-copy">
            <div className="band-eyebrow">Category Layer</div>
            <h2 className="band-title">Browse by trait and category logic</h2>
            <p className="band-text">
              This section introduces cleaner visual grouping and more obvious
              storefront pathways. It should feel like a real commercial homepage
              organizing an inventory into familiar browseable lanes.
            </p>
            <button className="btn btn-secondary" onClick={() => setRoute("categories")}>
              Open Categories
            </button>
          </div>

          <div className="category-grid">
            {categoryModules.map((item) => (
              <div key={item.title} className="category-tile">
                <div className={`category-icon tone-${item.iconTone}`} />
                <div className="category-title">{item.title}</div>
                <div className="category-text">{item.text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="homepage-band">
        <div className="band-head">
          <div className="band-eyebrow">Institutional Layer</div>
          <h2 className="band-title">Verified systems and vendor networks</h2>
          <p className="band-text">
            These modules make the site feel broader than a simple gallery. They
            imply infrastructure, standards, analytics, and a distributed
            machine behind the interface.
          </p>
        </div>

        <div className="vendor-grid">
          {vendorModules.map((vendor) => (
            <div key={vendor.name} className="vendor-card">
              <div className="vendor-tag">{vendor.tag}</div>
              <div className="vendor-name">{vendor.name}</div>
              <div className="vendor-text">{vendor.text}</div>
              <button className="vendor-link" onClick={() => setRoute("vendors")}>
                View Vendor
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="homepage-band">
        <div className="spotlight-panel">
          <div className="spotlight-eyebrow">Final polish modules</div>
          <div className="spotlight-title">
            Complete the Look, Notify Me flow, and promo-enabled queue page.
          </div>
          <div className="spotlight-text">
            The site now behaves like a fuller premium platform while remaining
            static, fictional, and interpretive.
          </div>
        </div>
      </section>
    </>
  );
}

function RecordsPage({
  records,
  selectedSort,
  setSelectedSort,
  sortOptions,
  sortOpen,
  setSortOpen,
  sortRef,
  onOpenRecord,
  selectedSortLabel,
  wishlistIds,
  onToggleWishlist,
  compareIds,
  onToggleCompare,
}) {
  return (
    <section className="catalog-page">
      <div className="catalog-shell">
        <div className="catalog-head">
          <div className="catalog-copy">
            <div className="catalog-eyebrow">Search and Browsing System</div>
            <h1 className="catalog-title">Records</h1>
            <p className="catalog-text">
              This page functions as the main browsing layer of the site. It
              uses a reusable record card component, a denser storefront grid,
              and a custom sort panel to simulate premium catalog behavior.
            </p>
          </div>

          <div className="catalog-highlight">
            <div className="catalog-highlight-label">Browsing Layer</div>
            <div className="catalog-highlight-title">
              Dense grid, custom sorting, stronger catalog rhythm
            </div>
          </div>
        </div>

        <div className="catalog-banner">
          <div>
            <div className="catalog-banner-eyebrow">Featured selection</div>
            <div className="catalog-banner-title">
              High-visibility records in active circulation
            </div>
          </div>
          <div className="catalog-banner-note">
            Reordered through a custom sort control rather than a browser default.
          </div>
        </div>

        <div className="catalog-layout">
          <aside className="catalog-sidebar">
            <div className="sidebar-card">
              <div className="sidebar-title">Refine browse</div>

              <div className="filter-block">
                <div className="filter-title">Visibility</div>
                <label className="filter-option">
                  <input type="checkbox" readOnly /> High
                </label>
                <label className="filter-option">
                  <input type="checkbox" readOnly /> Elevated
                </label>
                <label className="filter-option">
                  <input type="checkbox" readOnly /> Restricted
                </label>
              </div>

              <div className="filter-block">
                <div className="filter-title">Category</div>
                <label className="filter-option">
                  <input type="checkbox" readOnly /> Hormonal Variance
                </label>
                <label className="filter-option">
                  <input type="checkbox" readOnly /> Surface Clarity
                </label>
                <label className="filter-option">
                  <input type="checkbox" readOnly /> Pattern Type
                </label>
              </div>

              <div className="filter-block">
                <div className="filter-title">Status</div>
                <label className="filter-option">
                  <input type="checkbox" readOnly /> Recommended
                </label>
                <label className="filter-option">
                  <input type="checkbox" readOnly /> Reclassified
                </label>
                <label className="filter-option">
                  <input type="checkbox" readOnly /> Flagged
                </label>
              </div>
            </div>
          </aside>

          <div className="catalog-main">
            <div className="catalog-toolbar">
              <div className="toolbar-result-count">{records.length} records</div>

              <div className="sort-shell" ref={sortRef}>
                <button
                  className="sort-trigger"
                  onClick={() => setSortOpen((prev) => !prev)}
                >
                  <span>Sort: {selectedSortLabel}</span>
                  <ChevronIcon open={sortOpen} />
                </button>

                {sortOpen ? (
                  <div className="sort-panel">
                    {sortOptions.map((option) => (
                      <button
                        key={option.key}
                        className={`sort-option ${
                          selectedSort === option.key ? "selected" : ""
                        }`}
                        onClick={() => {
                          setSelectedSort(option.key);
                          setSortOpen(false);
                        }}
                      >
                        <span>{option.label}</span>
                        {selectedSort === option.key ? <CheckIcon /> : null}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>

            <div key={selectedSort} className="catalog-grid fade-grid">
              {records.map((record, index) => (
                <div
                  key={record.id}
                  className="fade-card"
                  style={{ animationDelay: `${index * 35}ms` }}
                >
                  <RecordCard
                    record={record}
                    onOpen={() => onOpenRecord(record.id)}
                    inWishlist={wishlistIds.includes(record.id)}
                    onToggleWishlist={() => onToggleWishlist(record.id)}
                    inCompare={compareIds.includes(record.id)}
                    onToggleCompare={() => onToggleCompare(record.id)}
                    compareCount={compareIds.length}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DetailPage({
  record,
  relatedRecords,
  completeTheLookRecords,
  activeImageIndex,
  setActiveImageIndex,
  activeImageTone,
  activeImageLabel,
  selectedMode,
  setSelectedMode,
  selectedColor,
  setSelectedColor,
  quantity,
  setQuantity,
  detailTab,
  setDetailTab,
  ctaLoading,
  onAddToQueue,
  onOpenRecord,
  inWishlist,
  onToggleWishlist,
  inCompare,
  onToggleCompare,
  compareCount,
  onAddBundleToQueue,
  queueAndOpen,
}) {
  const [lookSelections, setLookSelections] = useState({});
  const [notifyOpen, setNotifyOpen] = useState(false);
  const [notifyEmail, setNotifyEmail] = useState("");
  const [notifySubmitted, setNotifySubmitted] = useState(false);

  useEffect(() => {
    const initial = {};
    completeTheLookRecords.forEach((item) => {
      initial[item.id] = false;
    });
    setLookSelections(initial);
    setNotifyOpen(false);
    setNotifyEmail("");
    setNotifySubmitted(false);
  }, [record.id, completeTheLookRecords]);

  const selectedLookItems = completeTheLookRecords.filter(
    (item) => lookSelections[item.id]
  );

  const lookTotal = selectedLookItems.reduce((sum, item) => sum + item.price, 0);

  const isRestricted =
    record.status.toLowerCase().includes("restricted") ||
    record.badge === "Restricted";

  function handleToggleLook(id) {
    setLookSelections((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function handleAddSelectedLook() {
    const ids = selectedLookItems.map((item) => item.id);
    if (ids.length === 0) return;
    onAddBundleToQueue(ids);
    queueAndOpen();
  }

  function handleNotifySubmit() {
    if (!notifyEmail.trim()) return;
    setNotifySubmitted(true);
  }

  return (
    <section className="detail-page">
      <div className="detail-shell">
        <div className="detail-breadcrumb">
          <span>Home</span>
          <span>/</span>
          <span>Records</span>
          <span>/</span>
          <span>{record.name}</span>
        </div>

        <div className="detail-layout">
          <div className="gallery-column">
            <div className="thumb-strip">
              {record.imageLabels.map((label, index) => (
                <button
                  key={label}
                  className={`thumb-card ${
                    activeImageIndex === index ? "active" : ""
                  }`}
                  onClick={() => setActiveImageIndex(index)}
                >
                  <div className={`thumb-visual tone-${record.imageTones[index]}`} />
                  <div className="thumb-label">{label}</div>
                </button>
              ))}
            </div>

            <div className="main-image-card">
              <div className={`main-image-view tone-${activeImageTone}`}>
                <div className="main-image-ring" />
                <div className="main-image-overlay">
                  <div className="main-image-badge">{record.status}</div>
                  <div className="main-image-label">{activeImageLabel}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="detail-column">
            <div className="detail-topline">{record.vendor}</div>
            <h1 className="detail-title">{record.name}</h1>

            <div className="detail-rating-row">
              <StarRating value={record.rating} />
              <span className="detail-rating-value">{record.rating.toFixed(1)}</span>
              <span className="detail-reviews">
                ({record.reviews.toLocaleString()} reviews)
              </span>
            </div>

            <div className="detail-circulation">
              {record.circulation.toLocaleString()} surfaced in the past cycle
            </div>

            <div className="detail-score-panel">
              <div>
                <div className="detail-score-label">System Score</div>
                <div className="detail-score-value">{record.score.toFixed(1)}</div>
              </div>
              <div className="detail-score-copy">
                Elevated by stability, readability, and comparison fit across
                recommendation layers.
              </div>
            </div>

            <div className="detail-action-row">
              <button
                className={`detail-mini-action ${inWishlist ? "active" : ""}`}
                onClick={onToggleWishlist}
              >
                {inWishlist ? "Saved to Wishlist" : "Save to Wishlist"}
              </button>
              <button
                className={`detail-mini-action ${inCompare ? "active" : ""}`}
                onClick={onToggleCompare}
                disabled={!inCompare && compareCount >= 3}
              >
                {inCompare
                  ? "Added to Compare"
                  : compareCount >= 3
                  ? "Compare Full"
                  : "Add to Compare"}
              </button>
            </div>

            <div className="selector-block">
              <div className="selector-head">
                <span className="selector-label">View mode</span>
                <button className="inline-link">Guide</button>
              </div>

              <div className="pill-selector-row">
                {record.modes.map((mode) => (
                  <button
                    key={mode}
                    className={`pill-selector ${
                      selectedMode === mode ? "active" : ""
                    }`}
                    onClick={() => setSelectedMode(mode)}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            <div className="selector-block">
              <div className="selector-head">
                <span className="selector-label">Palette</span>
                <span className="selector-current">
                  {record.palette[selectedColor]?.name || ""}
                </span>
              </div>

              <div className="color-selector-row">
                {record.palette.map((swatch, index) => (
                  <button
                    key={swatch.name}
                    className={`color-chip ${
                      selectedColor === index ? "active" : ""
                    }`}
                    style={{ background: swatch.hex }}
                    onClick={() => setSelectedColor(index)}
                    aria-label={swatch.name}
                  />
                ))}
              </div>
            </div>

            <div className="selector-block">
              <div className="selector-label">Quantity</div>
              <div className="quantity-row">
                <button
                  className="qty-btn"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  −
                </button>
                <div className="qty-value">{quantity}</div>
                <button
                  className="qty-btn"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  +
                </button>
              </div>
            </div>

            {!isRestricted ? (
              <>
                <button
                  className={`cta-button ${ctaLoading ? "loading" : ""}`}
                  onClick={onAddToQueue}
                  disabled={ctaLoading}
                >
                  {ctaLoading ? (
                    <>
                      <span className="spinner" />
                      <span>Adding...</span>
                    </>
                  ) : (
                    "Add to Queue"
                  )}
                </button>
                <div className="detail-subnote">
                  This is a fictional academic interface. The action above is a visual
                  interaction only.
                </div>
              </>
            ) : (
              <div className="notify-block">
                {!notifySubmitted ? (
                  <>
                    <button
                      className="cta-button notify"
                      onClick={() => setNotifyOpen((prev) => !prev)}
                    >
                      Notify Me When Available
                    </button>

                    {notifyOpen && (
                      <div className="notify-inline-form">
                        <input
                          value={notifyEmail}
                          onChange={(e) => setNotifyEmail(e.target.value)}
                          placeholder="Enter your email"
                          className="notify-input"
                        />
                        <button className="notify-submit" onClick={handleNotifySubmit}>
                          Submit
                        </button>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="notify-success">
                    <span className="notify-check">✓</span>
                    <span>You're on the list!</span>
                  </div>
                )}

                <div className="detail-subnote">
                  This restricted-state flow is fictional and included only to mirror
                  commerce-style stock behavior.
                </div>
              </div>
            )}

            <div className="detail-side-stack">
              <div className="side-box">
                <div className="side-box-title">Quick Details</div>
                <div className="side-spec-grid">
                  <SpecItem label="Visibility" value={record.quickFacts.visibility} />
                  <SpecItem label="Archive" value={record.quickFacts.archive} />
                  <SpecItem label="Timing" value={record.quickFacts.timing} />
                  <SpecItem
                    label="Review Window"
                    value={record.quickFacts.reviewWindow}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="detail-tabs-section">
          <div className="tabs-row">
            <button
              className={`tab-btn ${detailTab === "description" ? "active" : ""}`}
              onClick={() => setDetailTab("description")}
            >
              Description
            </button>
            <button
              className={`tab-btn ${detailTab === "metrics" ? "active" : ""}`}
              onClick={() => setDetailTab("metrics")}
            >
              Metrics
            </button>
            <button
              className={`tab-btn ${detailTab === "shipping" ? "active" : ""}`}
              onClick={() => setDetailTab("shipping")}
            >
              Shipping
            </button>
          </div>

          <div className="tab-panel">
            {detailTab === "description" && (
              <div className="tab-copy-block">
                <h3>Description</h3>
                <p>{record.description}</p>
                <p>{record.ingredients}</p>
              </div>
            )}

            {detailTab === "metrics" && (
              <div className="tab-metrics-grid">
                {Object.entries(record.specs).map(([key, value]) => (
                  <div key={key} className="tab-metric-card">
                    <div className="tab-metric-label">{formatLabel(key)}</div>
                    <div className="tab-metric-value">{value}</div>
                  </div>
                ))}
              </div>
            )}

            {detailTab === "shipping" && (
              <div className="tab-copy-block">
                <h3>Shipping</h3>
                <p>{record.shipping}</p>
                <p>
                  Queue behavior, movement language, and interface logistics are
                  purely symbolic and included only to strengthen the storefront
                  parody.
                </p>
              </div>
            )}
          </div>
        </div>

        <section className="complete-look-section">
          <div className="band-head">
            <div className="band-eyebrow">Complete the Look</div>
            <h2 className="band-title">Complementary records in the same surface logic</h2>
            <p className="band-text">
              Select related records and add only the checked set to the queue.
            </p>
          </div>

          <div className="complete-look-grid">
            {completeTheLookRecords.map((item) => (
              <div key={item.id} className="complete-look-card">
                <div className={`complete-look-thumb tone-${item.imageTones[0]}`} />
                <div className="complete-look-name">{item.name}</div>
                <div className="complete-look-price">${item.price.toFixed(2)}</div>
                <label className="complete-look-check">
                  <input
                    type="checkbox"
                    checked={!!lookSelections[item.id]}
                    onChange={() => handleToggleLook(item.id)}
                  />
                  <span>Select</span>
                </label>
              </div>
            ))}
          </div>

          <div className="complete-look-summary">
            <div className="complete-look-total">
              Running total: <strong>${lookTotal.toFixed(2)}</strong>
            </div>
            <button
              className="complete-look-btn"
              disabled={selectedLookItems.length === 0}
              onClick={handleAddSelectedLook}
            >
              Add Selected to Queue
            </button>
          </div>
        </section>

        <div className="related-section">
          <div className="band-head">
            <div className="band-eyebrow">Related Records</div>
            <h2 className="band-title">Frequently compared in adjacent systems</h2>
            <p className="band-text">
              This row extends the product-page language and keeps the site
              feeling like a full commercial platform.
            </p>
          </div>

          <div className="record-grid">
            {relatedRecords.map((item) => (
              <RecordCard
                key={item.id}
                record={item}
                onOpen={() => onOpenRecord(item.id)}
                inWishlist={false}
                onToggleWishlist={() => {}}
                inCompare={false}
                onToggleCompare={() => {}}
                hideCompare
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function QueuePage({
  items,
  subtotal,
  shippingFee,
  displayTotal,
  discountAmount,
  promoInput,
  setPromoInput,
  promoLoading,
  promoState,
  promoMessage,
  onApplyPromo,
  onUpdateQty,
  onOpenRecord,
}) {
  return (
    <section className="catalog-page">
      <div className="catalog-shell">
        <div className="catalog-head">
          <div className="catalog-copy">
            <div className="catalog-eyebrow">Checkout Layer</div>
            <h1 className="catalog-title">Queue</h1>
            <p className="catalog-text">
              This page simulates a checkout-style order summary while remaining
              entirely fictional and non-operational.
            </p>
          </div>
        </div>

        <div className="queue-layout">
          <div className="queue-main">
            {items.length > 0 ? (
              <div className="queue-list">
                {items.map((item) => (
                  <div key={item.id} className="queue-item-card">
                    <button
                      className={`queue-item-thumb tone-${item.imageTones[0]}`}
                      onClick={() => onOpenRecord(item.id)}
                    />
                    <div className="queue-item-copy">
                      <div className="queue-item-topline">{item.vendor}</div>
                      <div className="queue-item-name">{item.name}</div>
                      <div className="queue-item-subtitle">{item.subtitle}</div>
                      <div className="queue-item-price">${item.price.toFixed(2)}</div>
                    </div>

                    <div className="queue-item-actions">
                      <div className="quantity-row">
                        <button
                          className="qty-btn"
                          onClick={() => onUpdateQty(item.id, item.qty - 1)}
                        >
                          −
                        </button>
                        <div className="qty-value">{item.qty}</div>
                        <button
                          className="qty-btn"
                          onClick={() => onUpdateQty(item.id, item.qty + 1)}
                        >
                          +
                        </button>
                      </div>
                      <div className="queue-line-total">
                        ${item.lineTotal.toFixed(2)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state-card">
                <div className="catalog-eyebrow">No queued records</div>
                <h2 className="band-title">Your queue is empty.</h2>
                <p className="band-text">
                  Add a record from a detail page or from the Complete the Look module.
                </p>
              </div>
            )}
          </div>

          <aside className="queue-side">
            <div className="queue-summary-card">
              <div className="side-box-title">Order Summary</div>

              <div className="summary-line">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <div className="summary-line">
                <span>Platform handling</span>
                <span>${shippingFee.toFixed(2)}</span>
              </div>

              <div className="summary-line discount">
                <span>Promo discount</span>
                <span>-${discountAmount.toFixed(2)}</span>
              </div>

              <div className="summary-divider" />

              <div className="summary-total">
                <span>Total</span>
                <span>${displayTotal.toFixed(2)}</span>
              </div>

              <div className="promo-block">
                <div className="promo-label">Promo code</div>
                <div className="promo-input-row">
                  <input
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Enter code"
                    className="promo-input"
                  />
                  <button className="promo-apply-btn" onClick={onApplyPromo} disabled={promoLoading}>
                    {promoLoading ? <span className="spinner small" /> : "Apply"}
                  </button>
                </div>

                {promoState !== "idle" && (
                  <div className={`promo-message ${promoState}`}>
                    {promoMessage}
                  </div>
                )}
              </div>

              <button className="checkout-btn">Proceed to Final Review</button>
              <div className="detail-subnote">
                This is a fictional checkout page. No transaction, payment, or data submission occurs.
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function CategoriesPage({ categoryModules }) {
  return (
    <section className="catalog-page">
      <div className="catalog-shell">
        <div className="catalog-head">
          <div className="catalog-copy">
            <div className="catalog-eyebrow">Browse Layer</div>
            <h1 className="catalog-title">Categories</h1>
            <p className="catalog-text">
              The category page now feels more like a true browsing surface. It
              organizes navigation through larger tiles rather than placeholder text.
            </p>
          </div>
        </div>

        <div className="category-page-grid">
          {categoryModules.map((item) => (
            <div key={item.title} className="category-page-card">
              <div className={`category-icon large tone-${item.iconTone}`} />
              <div className="category-page-title">{item.title}</div>
              <div className="category-page-text">{item.text}</div>
              <button className="category-open-btn">Open Category</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function VendorsPage({ vendorModules }) {
  return (
    <section className="catalog-page">
      <div className="catalog-shell">
        <div className="catalog-head">
          <div className="catalog-copy">
            <div className="catalog-eyebrow">Institutional Layer</div>
            <h1 className="catalog-title">Vendors</h1>
            <p className="catalog-text">
              The vendor page now presents a clearer institutional directory with
              larger cards and a stronger storefront feel.
            </p>
          </div>
        </div>

        <div className="vendor-page-grid">
          {vendorModules.map((vendor) => (
            <div key={vendor.name} className="vendor-page-card">
              <div className="vendor-tag">{vendor.tag}</div>
              <div className="vendor-name">{vendor.name}</div>
              <div className="vendor-text">{vendor.text}</div>
              <button className="vendor-link">Open Vendor Page</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WishlistPage({
  records,
  onOpenRecord,
  onToggleWishlist,
  compareIds,
  onToggleCompare,
}) {
  return (
    <section className="catalog-page">
      <div className="catalog-shell">
        <div className="catalog-head">
          <div className="catalog-copy">
            <div className="catalog-eyebrow">Interaction Layer</div>
            <h1 className="catalog-title">Wishlist</h1>
            <p className="catalog-text">
              Saved records live here as a memory layer inside the fictional platform.
            </p>
          </div>
        </div>

        {records.length > 0 ? (
          <div className="catalog-grid">
            {records.map((record) => (
              <RecordCard
                key={record.id}
                record={record}
                onOpen={() => onOpenRecord(record.id)}
                inWishlist
                onToggleWishlist={() => onToggleWishlist(record.id)}
                inCompare={compareIds.includes(record.id)}
                onToggleCompare={() => onToggleCompare(record.id)}
                compareCount={compareIds.length}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state-card">
            <div className="catalog-eyebrow">No saved records</div>
            <h2 className="band-title">Your wishlist is empty.</h2>
            <p className="band-text">
              Click the heart icon on any card to save it here.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

function SearchOverlay({
  searchQuery,
  setSearchQuery,
  inputRef,
  onClose,
  results,
  onOpenRecord,
  onOpenCategories,
}) {
  return (
    <div className="search-overlay">
      <div className="search-backdrop" onClick={onClose} />
      <div className="search-panel">
        <div className="search-topbar">
          <div className="search-input-shell">
            <SearchIcon />
            <input
              ref={inputRef}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search records, categories, vendors, or system terms"
              className="search-live-input"
            />
          </div>
          <button className="search-close" onClick={onClose}>
            Close
          </button>
        </div>

        <div className="search-results-layout">
          <div className="search-section">
            <div className="search-section-title">Products</div>
            {results.products.length > 0 ? (
              <div className="search-results-list">
                {results.products.map((item) => (
                  <button
                    key={item.id}
                    className="search-result-row"
                    onClick={() => onOpenRecord(item.id)}
                  >
                    <div className={`search-result-thumb tone-${item.imageTones[0]}`} />
                    <div className="search-result-copy">
                      <div className="search-result-title">
                        {highlightMatch(item.name, searchQuery)}
                      </div>
                      <div className="search-result-subtitle">
                        {item.score.toFixed(1)} • {item.status}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="search-empty">No products matched.</div>
            )}
          </div>

          <div className="search-section">
            <div className="search-section-title">Categories</div>
            {results.categories.length > 0 ? (
              <div className="search-results-list">
                {results.categories.map((item) => (
                  <button
                    key={item.title}
                    className="search-result-row category"
                    onClick={onOpenCategories}
                  >
                    <div className={`search-category-icon tone-${item.iconTone}`} />
                    <div className="search-result-copy">
                      <div className="search-result-title">
                        {highlightMatch(item.title, searchQuery)}
                      </div>
                      <div className="search-result-subtitle">
                        {highlightMatch(item.text, searchQuery)}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="search-empty">No categories matched.</div>
            )}
          </div>
        </div>

        <div className="search-hint">
          Press <strong>Escape</strong> to close this overlay.
        </div>
      </div>
    </div>
  );
}

function CompareBar({ compareRecords, onRemove, onOpenCompare }) {
  return (
    <div className="compare-bar">
      <div className="compare-bar-left">
        <div className="compare-bar-label">Compare</div>
        <div className="compare-bar-items">
          {compareRecords.map((item) => (
            <div key={item.id} className="compare-pill">
              <div className={`compare-pill-thumb tone-${item.imageTones[0]}`} />
              <span>{item.name}</span>
              <button className="compare-pill-remove" onClick={() => onRemove(item.id)}>
                ×
              </button>
            </div>
          ))}
        </div>
      </div>
      <button className="compare-now-btn" onClick={onOpenCompare}>
        Compare Now
      </button>
    </div>
  );
}

function CompareModal({ modalRef, compareRecords, onClose, onOpenRecord }) {
  const rows = [
    { label: "Score", key: "score" },
    { label: "Rating", key: "rating" },
    { label: "Category", key: "category" },
    { label: "Vendor", key: "vendor" },
    { label: "Visibility", key: ["quickFacts", "visibility"] },
    { label: "Archive", key: ["quickFacts", "archive"] },
    { label: "Timing", key: ["quickFacts", "timing"] },
    { label: "Stability", key: ["specs", "stability"] },
    { label: "Variation", key: ["specs", "variation"] },
    { label: "Surface", key: ["specs", "surface"] },
    { label: "Audit State", key: ["specs", "auditState"] },
  ];

  function getValue(record, key) {
    if (Array.isArray(key)) {
      return record[key[0]][key[1]];
    }
    const value = record[key];
    return typeof value === "number" ? value.toFixed(1) : value;
  }

  function rowHasDifference(key) {
    const values = compareRecords.map((record) => getValue(record, key));
    return new Set(values).size > 1;
  }

  return (
    <div className="modal-overlay">
      <div className="modal-backdrop" onClick={onClose} />
      <div className="compare-modal" ref={modalRef}>
        <div className="compare-modal-head">
          <div>
            <div className="catalog-eyebrow">Comparison Table</div>
            <h2 className="band-title">Side-by-side system comparison</h2>
          </div>
          <button className="search-close" onClick={onClose}>
            Close
          </button>
        </div>

        <div className="compare-modal-grid">
          <div className="compare-label-column">
            <div className="compare-header-cell">Specs</div>
            {rows.map((row) => (
              <div
                key={row.label}
                className={`compare-label-cell ${
                  rowHasDifference(row.key) ? "different" : ""
                }`}
              >
                {row.label}
              </div>
            ))}
          </div>

          {compareRecords.map((record) => (
            <div key={record.id} className="compare-record-column">
              <button
                className="compare-record-head"
                onClick={() => {
                  onClose();
                  onOpenRecord(record.id);
                }}
              >
                <div className={`compare-record-thumb tone-${record.imageTones[0]}`} />
                <div className="compare-record-title">{record.name}</div>
              </button>

              {rows.map((row) => (
                <div
                  key={row.label}
                  className={`compare-value-cell ${
                    rowHasDifference(row.key) ? "different" : ""
                  }`}
                >
                  {getValue(record, row.key)}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function RecordCard({
  record,
  onOpen,
  inWishlist = false,
  onToggleWishlist = () => {},
  inCompare = false,
  onToggleCompare = () => {},
  compareCount = 0,
  hideCompare = false,
}) {
  return (
    <div className="record-card">
      <div className="record-image-shell">
        {record.badge ? <div className="record-badge">{record.badge}</div> : null}
        <button
          className={`record-heart ${inWishlist ? "active" : ""}`}
          aria-label="Save item"
          onClick={onToggleWishlist}
        >
          <HeartIcon />
        </button>
        <div className={`record-image tone-${record.imageTones[0]}`} />
      </div>

      <div className="record-body">
        <div className="record-status">{record.status}</div>
        <div className="record-name">{record.name}</div>
        <div className="record-score">
          Score {record.score.toFixed(1)} • ${record.price.toFixed(2)}
        </div>
        <div className="record-subtitle">{record.subtitle}</div>

        <div className="record-meta-row">
          <div className="record-meta-chip">{record.category}</div>
          <div className="record-meta-chip">{record.vendor}</div>
        </div>

        <div className="swatch-row">
          {record.palette.map((color, index) => (
            <span
              key={`${record.id}-${index}`}
              className="swatch"
              style={{ background: color.hex }}
            />
          ))}
        </div>

        {!hideCompare && (
          <label className="compare-check-row">
            <input
              type="checkbox"
              checked={inCompare}
              onChange={onToggleCompare}
              disabled={!inCompare && compareCount >= 3}
            />
            <span>
              {compareCount >= 3 && !inCompare ? "Compare full" : "Compare"}
            </span>
          </label>
        )}

        <button className="record-open-btn" onClick={onOpen}>
          Open Page
        </button>
      </div>
    </div>
  );
}

function StarRating({ value }) {
  return (
    <div className="star-row" aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = value >= star - 0.4;
        return (
          <svg key={star} viewBox="0 0 24 24" className={`star-icon ${filled ? "filled" : ""}`}>
            <path
              d="M12 3.8l2.5 5.2 5.7.8-4.1 4 1 5.7L12 16.8 6.9 19.5l1-5.7-4.1-4 5.7-.8L12 3.8z"
              fill="currentColor"
            />
          </svg>
        );
      })}
    </div>
  );
}

function SpecItem({ label, value }) {
  return (
    <div className="spec-item">
      <div className="spec-label">{label}</div>
      <div className="spec-value">{value}</div>
    </div>
  );
}

function SimplePage({ eyebrow, title, text }) {
  return (
    <section className="simple-page">
      <div className="simple-card">
        <div className="simple-eyebrow">{eyebrow}</div>
        <h1 className="simple-title">{title}</h1>
        <p className="simple-text">{text}</p>
      </div>
    </section>
  );
}

function IconButton({ label, icon, badge, onClick }) {
  return (
    <button className="icon-button" aria-label={label} onClick={onClick}>
      <span className="icon-wrap">{icon}</span>
      {badge ? <span className="icon-badge">{badge}</span> : null}
    </button>
  );
}

function ReadingLine({ progress }) {
  return <div className="reading-line" style={{ width: `${progress}%` }} />;
}

function highlightMatch(text, query) {
  if (!query.trim()) return text;
  const lowerText = text.toLowerCase();
  const lowerQuery = query.toLowerCase();
  const index = lowerText.indexOf(lowerQuery);
  if (index === -1) return text;

  const before = text.slice(0, index);
  const match = text.slice(index, index + query.length);
  const after = text.slice(index + query.length);

  return (
    <>
      {before}
      <mark className="search-highlight">{match}</mark>
      {after}
    </>
  );
}

function formatLabel(value) {
  const withSpaces = value.replace(/([A-Z])/g, " $1");
  return withSpaces.charAt(0).toUpperCase() + withSpaces.slice(1);
}

function ChevronIcon({ open }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`chevron-icon ${open ? "open" : ""}`}
      aria-hidden="true"
    >
      <path
        d="M6 9l6 6 6-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="check-icon" aria-hidden="true">
      <path
        d="M5 12.5l4.2 4.2L19 7.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="svg-icon" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M16 16l5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" className="svg-icon" aria-hidden="true">
      <path
        d="M12 20.5s-7-4.35-7-10.1A4.15 4.15 0 019.2 6.2c1.2 0 2.32.53 3.05 1.45A4 4 0 0115.3 6.2 4.15 4.15 0 0119.5 10.4c0 5.75-7.5 10.1-7.5 10.1z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" className="svg-icon" aria-hidden="true">
      <path
        d="M6 8h12l-1.2 11H7.2L6 8z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M9 9V7.7A3 3 0 0112 4.8a3 3 0 013 2.9V9"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

const globalStyles = `
  :root {
    --bg: #0c0d0f;
    --text: #f4f0e8;
    --muted: #b8afa1;
    --gold: #d4ba78;
    --gold-strong: #f0d28b;
    --shadow: 0 18px 48px rgba(0, 0, 0, 0.28);
    --radius-xl: 28px;
    --radius-lg: 22px;
    --nav-h: 96px;
    --nav-h-small: 74px;
  }

  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }

  body {
    margin: 0;
    background:
      radial-gradient(circle at 20% 0%, rgba(212, 186, 120, 0.08), transparent 24%),
      radial-gradient(circle at 80% 10%, rgba(255, 255, 255, 0.04), transparent 20%),
      linear-gradient(180deg, #0c0d0f 0%, #101318 100%);
    color: var(--text);
    font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  }

  button, input { font: inherit; }
  .app-shell { min-height: 100vh; }

  .reading-line {
    position: fixed;
    inset: 0 auto auto 0;
    height: 2px;
    background: linear-gradient(90deg, var(--gold), #f7e3ab);
    z-index: 120;
    opacity: 0.9;
    transition: width 0.08s linear;
  }

  .site-header {
    position: sticky;
    top: 0;
    z-index: 90;
    height: var(--nav-h);
    display: flex;
    align-items: center;
    transition: height 0.28s ease, background 0.28s ease, backdrop-filter 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease;
    background: transparent;
    border-bottom: 1px solid transparent;
  }

  .site-header.is-scrolled {
    height: var(--nav-h-small);
    background: rgba(10, 12, 16, 0.62);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border-bottom: 1px solid rgba(212, 186, 120, 0.14);
    box-shadow: 0 12px 36px rgba(0, 0, 0, 0.22);
  }

  .nav-inner {
    width: min(1440px, calc(100% - 40px));
    margin: 0 auto;
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    gap: 20px;
  }

  .brand-button {
    justify-self: start;
    display: inline-flex;
    align-items: center;
    gap: 12px;
    border: none;
    background: transparent;
    color: var(--text);
    cursor: pointer;
    padding: 0;
  }

  .brand-mark {
    width: 44px;
    height: 44px;
    border-radius: 999px;
    display: grid;
    place-items: center;
    border: 1px solid rgba(212, 186, 120, 0.28);
    background: rgba(255, 255, 255, 0.03);
    font-weight: 700;
    color: var(--gold-strong);
  }

  .brand-title {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 1.9rem;
    line-height: 0.9;
    letter-spacing: -0.05em;
  }

  .brand-subtitle {
    margin-top: 4px;
    font-size: 0.68rem;
    letter-spacing: 0.42em;
    color: var(--muted);
  }

  .main-nav {
    justify-self: center;
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 8px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid rgba(212, 186, 120, 0.08);
  }

  .nav-link {
    border: none;
    background: transparent;
    color: var(--muted);
    padding: 10px 16px;
    border-radius: 999px;
    cursor: pointer;
    transition: all 0.22s ease;
  }

  .nav-link:hover,
  .nav-link.active {
    color: var(--text);
    background: rgba(212, 186, 120, 0.1);
  }

  .nav-actions {
    justify-self: end;
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .icon-button {
    position: relative;
    width: 44px;
    height: 44px;
    border-radius: 999px;
    border: 1px solid rgba(212, 186, 120, 0.16);
    background: rgba(255, 255, 255, 0.03);
    color: var(--text);
    display: grid;
    place-items: center;
    cursor: pointer;
    transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease;
  }

  .icon-button:hover {
    transform: translateY(-1px);
    border-color: rgba(212, 186, 120, 0.32);
    background: rgba(212, 186, 120, 0.08);
  }

  .svg-icon, .check-icon, .chevron-icon {
    width: 19px;
    height: 19px;
    display: block;
  }

  .chevron-icon { transition: transform 0.2s ease; }
  .chevron-icon.open { transform: rotate(180deg); }

  .icon-badge {
    position: absolute;
    top: -4px;
    right: -2px;
    min-width: 18px;
    height: 18px;
    border-radius: 999px;
    padding: 0 5px;
    display: grid;
    place-items: center;
    background: var(--gold);
    color: #111;
    font-size: 0.68rem;
    font-weight: 700;
    line-height: 1;
  }

  .page-shell { min-height: calc(100vh - 220px); }

  .hero-section {
    position: relative;
    padding: 150px 20px 70px;
    overflow: hidden;
  }

  .hero-backdrop {
    position: absolute;
    inset: 0;
    background:
      linear-gradient(rgba(212, 186, 120, 0.06) 1px, transparent 1px),
      linear-gradient(90deg, rgba(212, 186, 120, 0.06) 1px, transparent 1px),
      radial-gradient(circle at 20% 22%, rgba(212, 186, 120, 0.12), transparent 20%),
      radial-gradient(circle at 78% 30%, rgba(255, 255, 255, 0.05), transparent 18%);
    background-size: 42px 42px, 42px 42px, auto, auto;
    pointer-events: none;
  }

  .hero-grid {
    position: relative;
    z-index: 1;
    width: min(1440px, 100%);
    margin: 0 auto;
    display: grid;
    grid-template-columns: 1.08fr 0.92fr;
    gap: 32px;
    align-items: center;
  }

  .hero-copy { max-width: 760px; }

  .hero-pill,
  .band-eyebrow,
  .simple-eyebrow,
  .catalog-eyebrow,
  .catalog-banner-eyebrow,
  .vendor-tag,
  .spotlight-eyebrow,
  .record-status,
  .thumb-label,
  .spec-label,
  .selector-label,
  .detail-topline,
  .tab-metric-label,
  .compare-bar-label,
  .search-section-title,
  .promo-label,
  .queue-item-topline {
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.18em;
    color: var(--muted);
  }

  .hero-pill {
    display: inline-flex;
    align-items: center;
    border: 1px solid rgba(212, 186, 120, 0.22);
    background: rgba(255, 255, 255, 0.03);
    border-radius: 999px;
    padding: 10px 16px;
  }

  .hero-title,
  .band-title,
  .simple-title,
  .catalog-title,
  .detail-title,
  .spotlight-title,
  .queue-item-name,
  .complete-look-name {
    font-family: Georgia, "Times New Roman", serif;
    letter-spacing: -0.05em;
  }

  .hero-title {
    margin: 18px 0 0;
    font-size: clamp(3.6rem, 8vw, 6.6rem);
    line-height: 0.93;
    max-width: 9ch;
  }

  .hero-text,
  .band-text,
  .simple-text,
  .catalog-text,
  .vendor-text,
  .category-text,
  .category-page-text,
  .record-subtitle,
  .spotlight-text,
  .detail-subnote,
  .tab-copy-block p,
  .search-empty,
  .queue-item-subtitle {
    color: var(--muted);
    line-height: 1.85;
  }

  .hero-text {
    margin: 22px 0 0;
    max-width: 680px;
    font-size: 1.05rem;
  }

  .hero-actions {
    margin-top: 30px;
    display: flex;
    gap: 14px;
    flex-wrap: wrap;
  }

  .btn {
    border-radius: 999px;
    padding: 14px 22px;
    font-weight: 600;
    cursor: pointer;
    transition: transform 0.22s ease, opacity 0.22s ease, background 0.22s ease;
  }

  .btn:hover,
  .record-open-btn:hover,
  .category-open-btn:hover,
  .qty-btn:hover,
  .tab-btn:hover,
  .thumb-card:hover {
    transform: translateY(-1px);
  }

  .btn-primary {
    border: none;
    background: linear-gradient(135deg, var(--gold), #f4dc9d);
    color: #111;
  }

  .btn-secondary {
    border: 1px solid rgba(212, 186, 120, 0.22);
    background: rgba(255, 255, 255, 0.03);
    color: var(--text);
  }

  .hero-ticker {
    margin-top: 26px;
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
    color: #c4b9a8;
    font-size: 0.78rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }

  .hero-visual-shell { display: grid; gap: 18px; }
  .hero-visual-row { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }

  .hero-visual-card,
  .metric-card,
  .record-card,
  .split-copy,
  .category-tile,
  .vendor-card,
  .spotlight-panel,
  .catalog-highlight,
  .catalog-banner,
  .sidebar-card,
  .simple-card,
  .vendor-page-card,
  .category-page-card,
  .main-image-card,
  .tab-panel,
  .thumb-card,
  .empty-state-card,
  .queue-item-card,
  .queue-summary-card,
  .complete-look-card {
    box-shadow: var(--shadow);
    background: linear-gradient(180deg, rgba(22, 26, 33, 0.96), rgba(15, 18, 24, 0.96));
    border: 1px solid rgba(212, 186, 120, 0.12);
  }

  .hero-visual-card {
    position: relative;
    overflow: hidden;
    border-radius: var(--radius-xl);
    padding: 22px;
    background:
      radial-gradient(circle at 28% 28%, rgba(212, 186, 120, 0.16), transparent 20%),
      radial-gradient(circle at 75% 65%, rgba(255, 255, 255, 0.05), transparent 24%),
      linear-gradient(180deg, rgba(26, 30, 37, 0.96), rgba(15, 17, 22, 0.96));
  }

  .hero-visual-card.large { min-height: 320px; }
  .hero-visual-card.small { min-height: 170px; }

  .visual-label {
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.18em;
    color: var(--muted);
  }

  .visual-title {
    margin-top: 10px;
    font-family: Georgia, "Times New Roman", serif;
    font-size: 1.8rem;
    line-height: 1.02;
    letter-spacing: -0.05em;
    max-width: 8ch;
  }

  .homepage-band,
  .catalog-page,
  .detail-page {
    width: min(1440px, calc(100% - 40px));
    margin: 0 auto;
  }

  .homepage-band { padding: 26px 0 56px; }
  .homepage-band-top { padding-top: 4px; }
  .catalog-page,
  .detail-page { padding: 150px 0 80px; }

  .metrics-grid,
  .record-grid,
  .catalog-grid,
  .vendor-grid,
  .vendor-page-grid,
  .category-page-grid,
  .complete-look-grid {
    display: grid;
    gap: 18px;
  }

  .metrics-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .record-grid,
  .catalog-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); margin-top: 26px; }
  .vendor-grid,
  .vendor-page-grid,
  .category-page-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); margin-top: 26px; }
  .complete-look-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); margin-top: 22px; }

  .metric-card { border-radius: var(--radius-lg); padding: 22px; }

  .metric-number {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 2.1rem;
    line-height: 1;
    letter-spacing: -0.05em;
    color: var(--gold-strong);
  }

  .metric-title {
    margin-top: 12px;
    font-size: 1rem;
    font-weight: 600;
  }

  .metric-text {
    margin-top: 10px;
    line-height: 1.75;
    color: var(--muted);
    font-size: 0.94rem;
  }

  .band-head,
  .catalog-copy { max-width: 860px; }

  .band-title,
  .simple-title,
  .catalog-title {
    margin: 14px 0 0;
    font-size: clamp(2.3rem, 5vw, 4rem);
    line-height: 0.98;
  }

  .band-text,
  .simple-text,
  .catalog-text {
    margin: 16px 0 0;
    font-size: 1rem;
  }

  .record-card {
    border-radius: var(--radius-xl);
    overflow: hidden;
  }

  .record-image-shell {
    position: relative;
    padding: 16px;
    border-bottom: 1px solid rgba(212, 186, 120, 0.08);
  }

  .record-image {
    aspect-ratio: 1 / 1;
    border-radius: 20px;
    border: 1px solid rgba(212, 186, 120, 0.1);
    transition: transform 0.28s ease;
  }

  .record-card:hover .record-image { transform: scale(1.03); }

  .record-badge {
    position: absolute;
    top: 26px;
    left: 26px;
    z-index: 2;
    border-radius: 999px;
    padding: 7px 12px;
    background: rgba(212, 186, 120, 0.16);
    color: var(--gold-strong);
    border: 1px solid rgba(212, 186, 120, 0.22);
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.14em;
  }

  .record-heart {
    position: absolute;
    top: 24px;
    right: 24px;
    z-index: 2;
    width: 38px;
    height: 38px;
    border-radius: 999px;
    border: 1px solid rgba(212, 186, 120, 0.18);
    background: rgba(12, 14, 18, 0.45);
    color: var(--text);
    display: grid;
    place-items: center;
    cursor: pointer;
  }

  .record-heart.active {
    background: rgba(212, 186, 120, 0.16);
    color: var(--gold-strong);
  }

  .record-body { padding: 18px 18px 20px; }
  .record-name {
    margin-top: 10px;
    font-size: 1.55rem;
    line-height: 1.05;
  }
  .record-score { margin-top: 10px; color: var(--gold-strong); font-weight: 700; }
  .record-subtitle { margin-top: 12px; font-size: 0.95rem; min-height: 72px; }

  .record-meta-row {
    margin-top: 12px;
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }

  .record-meta-chip {
    padding: 7px 10px;
    border-radius: 999px;
    border: 1px solid rgba(212, 186, 120, 0.14);
    background: rgba(255, 255, 255, 0.03);
    color: var(--muted);
    font-size: 0.72rem;
    line-height: 1.2;
  }

  .swatch-row {
    margin-top: 14px;
    display: flex;
    gap: 8px;
    align-items: center;
  }

  .swatch,
  .color-chip {
    width: 18px;
    height: 18px;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.16);
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.14);
  }

  .record-open-btn,
  .category-open-btn,
  .qty-btn,
  .tab-btn,
  .thumb-card,
  .pill-selector,
  .cta-button,
  .inline-link,
  .detail-mini-action,
  .promo-apply-btn,
  .complete-look-btn,
  .notify-submit,
  .checkout-btn {
    transition: background 0.22s ease, transform 0.22s ease, border-color 0.22s ease, opacity 0.22s ease;
  }

  .record-open-btn,
  .category-open-btn {
    margin-top: 18px;
    width: 100%;
    border: none;
    border-radius: 14px;
    padding: 13px 16px;
    background: rgba(212, 186, 120, 0.12);
    color: var(--text);
    cursor: pointer;
  }

  .record-open-btn:hover,
  .category-open-btn:hover { background: rgba(212, 186, 120, 0.18); }

  .compare-check-row {
    margin-top: 14px;
    display: flex;
    gap: 10px;
    align-items: center;
    color: var(--muted);
    font-size: 0.92rem;
  }

  .compare-check-row input { accent-color: var(--gold); }

  .split-band {
    display: grid;
    grid-template-columns: 0.95fr 1.05fr;
    gap: 24px;
    align-items: start;
  }

  .split-copy { border-radius: var(--radius-xl); padding: 28px; }
  .category-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }

  .category-tile,
  .category-page-card {
    border-radius: var(--radius-lg);
    padding: 22px;
  }

  .category-icon {
    width: 50px;
    height: 50px;
    border-radius: 14px;
    border: 1px solid rgba(212, 186, 120, 0.18);
  }

  .category-icon.large { width: 60px; height: 60px; }

  .category-title,
  .category-page-title,
  .vendor-name {
    margin-top: 16px;
    font-family: Georgia, "Times New Roman", serif;
    font-size: 1.5rem;
    line-height: 1.04;
    letter-spacing: -0.04em;
  }

  .category-page-title { font-size: 1.7rem; }
  .vendor-name { font-size: 1.65rem; margin-top: 12px; }

  .category-text,
  .category-page-text,
  .vendor-text {
    margin-top: 12px;
    font-size: 0.95rem;
  }

  .vendor-card,
  .vendor-page-card { border-radius: var(--radius-xl); padding: 24px; }

  .vendor-text { min-height: 116px; margin-top: 14px; }

  .vendor-link,
  .inline-link {
    margin-top: 8px;
    border: none;
    background: transparent;
    color: var(--gold-strong);
    cursor: pointer;
    padding: 0;
    font-weight: 600;
  }

  .spotlight-panel {
    border-radius: var(--radius-xl);
    background:
      radial-gradient(circle at 18% 20%, rgba(212, 186, 120, 0.12), transparent 20%),
      linear-gradient(180deg, rgba(23, 28, 35, 0.98), rgba(15, 18, 24, 0.98));
    padding: 34px;
  }

  .spotlight-title {
    margin-top: 14px;
    font-size: clamp(2rem, 4vw, 3.3rem);
    line-height: 0.98;
    max-width: 15ch;
  }

  .spotlight-text {
    margin-top: 16px;
    max-width: 860px;
    font-size: 1rem;
  }

  .catalog-head {
    display: grid;
    grid-template-columns: 1fr 340px;
    gap: 22px;
    align-items: end;
  }

  .catalog-highlight {
    border-radius: var(--radius-xl);
    padding: 22px;
  }

  .catalog-highlight-label {
    color: var(--muted);
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.18em;
  }

  .catalog-highlight-title {
    margin-top: 10px;
    font-family: Georgia, "Times New Roman", serif;
    font-size: 1.55rem;
    line-height: 1.04;
    letter-spacing: -0.04em;
  }

  .catalog-banner {
    margin-top: 26px;
    border-radius: var(--radius-xl);
    background:
      radial-gradient(circle at 18% 20%, rgba(212, 186, 120, 0.12), transparent 20%),
      linear-gradient(180deg, rgba(23, 28, 35, 0.98), rgba(15, 18, 24, 0.98));
    padding: 24px 26px;
    display: flex;
    justify-content: space-between;
    align-items: end;
    gap: 20px;
  }

  .catalog-banner-title {
    margin-top: 10px;
    font-family: Georgia, "Times New Roman", serif;
    font-size: 1.8rem;
    line-height: 1.04;
    letter-spacing: -0.04em;
    max-width: 16ch;
  }

  .catalog-banner-note {
    color: var(--muted);
    max-width: 280px;
    line-height: 1.7;
    text-align: right;
  }

  .catalog-layout {
    margin-top: 24px;
    display: grid;
    grid-template-columns: 280px 1fr;
    gap: 22px;
  }

  .catalog-sidebar {
    align-self: start;
    position: sticky;
    top: 108px;
  }

  .sidebar-card { border-radius: var(--radius-xl); padding: 22px; }

  .sidebar-title {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 1.55rem;
    letter-spacing: -0.04em;
  }

  .filter-block {
    margin-top: 22px;
    padding-top: 18px;
    border-top: 1px solid rgba(212, 186, 120, 0.1);
  }

  .filter-title {
    font-size: 0.82rem;
    text-transform: uppercase;
    letter-spacing: 0.16em;
    color: var(--muted);
  }

  .filter-option {
    margin-top: 12px;
    display: flex;
    align-items: center;
    gap: 10px;
    color: var(--text);
    font-size: 0.95rem;
  }

  .filter-option input { accent-color: var(--gold); }

  .catalog-toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
  }

  .toolbar-result-count { color: var(--muted); font-size: 0.95rem; letter-spacing: 0.03em; }

  .sort-shell { position: relative; }

  .sort-trigger {
    min-width: 230px;
    border-radius: 16px;
    border: 1px solid rgba(212, 186, 120, 0.16);
    background: linear-gradient(180deg, rgba(23, 28, 35, 0.98), rgba(15, 18, 24, 0.98));
    color: var(--text);
    padding: 14px 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    cursor: pointer;
    box-shadow: var(--shadow);
  }

  .sort-panel {
    position: absolute;
    top: calc(100% + 10px);
    right: 0;
    min-width: 260px;
    border-radius: 18px;
    overflow: hidden;
    border: 1px solid rgba(212, 186, 120, 0.16);
    background: linear-gradient(180deg, rgba(23, 28, 35, 0.99), rgba(14, 17, 22, 0.99));
    box-shadow: 0 22px 54px rgba(0, 0, 0, 0.34);
    z-index: 20;
  }

  .sort-option {
    width: 100%;
    border: none;
    background: transparent;
    color: var(--text);
    padding: 14px 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    cursor: pointer;
    border-bottom: 1px solid rgba(212, 186, 120, 0.08);
  }

  .sort-option:last-child { border-bottom: none; }
  .sort-option:hover,
  .sort-option.selected { background: rgba(212, 186, 120, 0.08); }

  .fade-grid .fade-card {
    opacity: 0;
    transform: translateY(10px);
    animation: fadeUp 0.38s ease forwards;
  }

  @keyframes fadeUp {
    to { opacity: 1; transform: translateY(0); }
  }

  .detail-shell { width: 100%; }
  .detail-breadcrumb {
    color: var(--muted);
    font-size: 0.82rem;
    letter-spacing: 0.06em;
    display: flex;
    gap: 10px;
    align-items: center;
    margin-bottom: 24px;
  }

  .detail-layout {
    display: grid;
    grid-template-columns: 1.05fr 0.95fr;
    gap: 28px;
    align-items: start;
  }

  .gallery-column {
    display: grid;
    grid-template-columns: 120px 1fr;
    gap: 16px;
    align-items: start;
  }

  .thumb-strip { display: grid; gap: 12px; }

  .thumb-card {
    border-radius: 18px;
    padding: 12px;
    cursor: pointer;
    text-align: left;
  }

  .thumb-card.active {
    border-color: rgba(212, 186, 120, 0.34);
    background: linear-gradient(180deg, rgba(28, 33, 40, 0.98), rgba(17, 21, 27, 0.98));
  }

  .thumb-visual {
    aspect-ratio: 1 / 1;
    border-radius: 14px;
    border: 1px solid rgba(212, 186, 120, 0.1);
  }

  .thumb-label {
    margin-top: 10px;
    display: block;
    line-height: 1.5;
  }

  .main-image-card {
    border-radius: var(--radius-xl);
    padding: 18px;
  }

  .main-image-view {
    position: relative;
    aspect-ratio: 1 / 1;
    border-radius: 24px;
    overflow: hidden;
    border: 1px solid rgba(212, 186, 120, 0.1);
    transform: translateZ(0);
  }

  .main-image-view::before {
    content: "";
    position: absolute;
    inset: 0;
    transition: transform 0.35s ease;
    background: inherit;
  }

  .main-image-view:hover::before {
    transform: scale(1.06);
  }

  .main-image-ring {
    position: absolute;
    inset: 24%;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.26);
    border-style: dashed;
    z-index: 2;
  }

  .main-image-overlay {
    position: absolute;
    inset: auto 20px 20px 20px;
    z-index: 3;
    display: flex;
    justify-content: space-between;
    gap: 12px;
    align-items: end;
  }

  .main-image-badge,
  .main-image-label {
    padding: 8px 12px;
    border-radius: 999px;
    background: rgba(12, 15, 18, 0.58);
    backdrop-filter: blur(10px);
  }

  .main-image-badge {
    border: 1px solid rgba(212, 186, 120, 0.18);
    color: var(--gold-strong);
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.14em;
  }

  .main-image-label {
    border: 1px solid rgba(255, 255, 255, 0.12);
    color: var(--text);
    font-size: 0.8rem;
  }

  .detail-column { display: grid; gap: 18px; }

  .detail-title {
    margin: 0;
    font-size: clamp(2.7rem, 5vw, 4.6rem);
    line-height: 0.96;
  }

  .detail-rating-row {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
  }

  .star-row { display: flex; gap: 4px; align-items: center; }

  .star-icon {
    width: 18px;
    height: 18px;
    color: rgba(212, 186, 120, 0.24);
  }

  .star-icon.filled { color: var(--gold-strong); }
  .detail-rating-value { font-weight: 700; }
  .detail-reviews,
  .detail-circulation { color: var(--muted); }

  .detail-score-panel {
    border-radius: var(--radius-lg);
    padding: 22px;
    background:
      radial-gradient(circle at 20% 20%, rgba(212, 186, 120, 0.1), transparent 18%),
      linear-gradient(180deg, rgba(23, 28, 35, 0.98), rgba(15, 18, 24, 0.98));
    border: 1px solid rgba(212, 186, 120, 0.12);
    display: grid;
    grid-template-columns: 180px 1fr;
    gap: 18px;
    align-items: center;
  }

  .detail-score-label {
    color: var(--muted);
    font-size: 0.78rem;
    text-transform: uppercase;
    letter-spacing: 0.18em;
  }

  .detail-score-value {
    margin-top: 8px;
    font-family: Georgia, "Times New Roman", serif;
    font-size: 3rem;
    line-height: 0.95;
    color: var(--gold-strong);
    letter-spacing: -0.05em;
  }

  .detail-score-copy { color: var(--muted); line-height: 1.8; }

  .detail-action-row {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
  }

  .detail-mini-action {
    border-radius: 999px;
    border: 1px solid rgba(212, 186, 120, 0.16);
    background: rgba(255,255,255,0.03);
    color: var(--text);
    padding: 10px 14px;
    cursor: pointer;
  }

  .detail-mini-action.active {
    background: rgba(212, 186, 120, 0.14);
    border-color: rgba(212, 186, 120, 0.34);
  }

  .selector-block {
    border-top: 1px solid rgba(212, 186, 120, 0.1);
    padding-top: 16px;
  }

  .selector-head {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    align-items: center;
    flex-wrap: wrap;
  }

  .selector-current { color: var(--text); font-size: 0.9rem; }

  .pill-selector-row,
  .color-selector-row {
    margin-top: 14px;
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
  }

  .pill-selector {
    border-radius: 999px;
    border: 1px solid rgba(212, 186, 120, 0.16);
    background: rgba(255, 255, 255, 0.03);
    color: var(--text);
    padding: 10px 14px;
    cursor: pointer;
  }

  .pill-selector.active {
    background: rgba(212, 186, 120, 0.14);
    border-color: rgba(212, 186, 120, 0.32);
  }

  .color-chip {
    width: 24px;
    height: 24px;
    cursor: pointer;
  }

  .color-chip.active {
    outline: 2px solid var(--gold-strong);
    outline-offset: 3px;
  }

  .quantity-row {
    margin-top: 12px;
    display: inline-grid;
    grid-template-columns: 44px 64px 44px;
    overflow: hidden;
    border-radius: 999px;
    border: 1px solid rgba(212, 186, 120, 0.16);
  }

  .qty-btn {
    border: none;
    background: rgba(255, 255, 255, 0.04);
    color: var(--text);
    height: 44px;
    cursor: pointer;
  }

  .qty-value {
    display: grid;
    place-items: center;
    background: rgba(255, 255, 255, 0.02);
    font-weight: 700;
  }

  .cta-button {
    margin-top: 4px;
    border: none;
    border-radius: 18px;
    padding: 16px 20px;
    background: linear-gradient(135deg, var(--gold), #f4dc9d);
    color: #111;
    font-weight: 700;
    cursor: pointer;
    display: inline-flex;
    gap: 10px;
    align-items: center;
    justify-content: center;
    min-height: 56px;
  }

  .cta-button.loading {
    opacity: 0.92;
    cursor: wait;
  }

  .cta-button.notify {
    width: 100%;
  }

  .spinner {
    width: 18px;
    height: 18px;
    border-radius: 999px;
    border: 2px solid rgba(17, 17, 17, 0.24);
    border-top-color: #111;
    animation: spin 0.8s linear infinite;
  }

  .spinner.small {
    width: 15px;
    height: 15px;
    border-width: 2px;
  }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  .detail-subnote {
    font-size: 0.9rem;
  }

  .notify-block {
    display: grid;
    gap: 14px;
  }

  .notify-inline-form {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 10px;
  }

  .notify-input,
  .promo-input {
    border-radius: 14px;
    border: 1px solid rgba(212, 186, 120, 0.16);
    background: rgba(255,255,255,0.03);
    color: var(--text);
    padding: 14px 16px;
    outline: none;
  }

  .notify-submit,
  .promo-apply-btn,
  .complete-look-btn,
  .checkout-btn {
    border: none;
    border-radius: 14px;
    background: rgba(212, 186, 120, 0.14);
    color: var(--text);
    padding: 14px 16px;
    cursor: pointer;
  }

  .notify-success {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    border-radius: 16px;
    border: 1px solid rgba(212, 186, 120, 0.16);
    background: rgba(212, 186, 120, 0.08);
    padding: 14px 16px;
  }

  .notify-check {
    width: 24px;
    height: 24px;
    border-radius: 999px;
    display: grid;
    place-items: center;
    background: rgba(212, 186, 120, 0.18);
    color: var(--gold-strong);
    font-weight: 700;
  }

  .detail-side-stack { display: grid; gap: 14px; }

  .side-box {
    border-radius: var(--radius-lg);
    padding: 18px;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(212, 186, 120, 0.12);
  }

  .side-box-title {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 1.25rem;
    letter-spacing: -0.03em;
  }

  .side-spec-grid {
    margin-top: 14px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
  }

  .spec-item { display: grid; gap: 6px; }
  .spec-value { font-weight: 700; }

  .detail-tabs-section { margin-top: 30px; }

  .tabs-row {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
  }

  .tab-btn {
    border: 1px solid rgba(212, 186, 120, 0.14);
    background: rgba(255, 255, 255, 0.03);
    color: var(--text);
    padding: 12px 16px;
    border-radius: 999px;
    cursor: pointer;
  }

  .tab-btn.active {
    background: rgba(212, 186, 120, 0.14);
    border-color: rgba(212, 186, 120, 0.32);
  }

  .tab-panel {
    margin-top: 18px;
    border-radius: var(--radius-xl);
    padding: 24px;
  }

  .tab-copy-block h3 {
    margin: 0;
    font-family: Georgia, "Times New Roman", serif;
    font-size: 1.8rem;
    letter-spacing: -0.04em;
  }

  .tab-copy-block p { margin-top: 14px; }

  .tab-metrics-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 18px;
  }

  .tab-metric-card {
    border-radius: 18px;
    border: 1px solid rgba(212, 186, 120, 0.12);
    background: rgba(255, 255, 255, 0.03);
    padding: 18px;
  }

  .tab-metric-value {
    margin-top: 10px;
    font-weight: 700;
    font-size: 1.05rem;
  }

  .complete-look-section {
    margin-top: 40px;
  }

  .complete-look-card {
    border-radius: 22px;
    padding: 18px;
  }

  .complete-look-thumb {
    aspect-ratio: 1 / 1;
    border-radius: 16px;
    border: 1px solid rgba(212, 186, 120, 0.12);
  }

  .complete-look-name {
    margin-top: 14px;
    font-size: 1.35rem;
    line-height: 1.02;
  }

  .complete-look-price {
    margin-top: 8px;
    color: var(--gold-strong);
    font-weight: 700;
  }

  .complete-look-check {
    margin-top: 12px;
    display: flex;
    gap: 10px;
    align-items: center;
    color: var(--muted);
  }

  .complete-look-check input {
    accent-color: var(--gold);
  }

  .complete-look-summary {
    margin-top: 18px;
    display: flex;
    justify-content: space-between;
    gap: 14px;
    align-items: center;
    flex-wrap: wrap;
  }

  .complete-look-total {
    color: var(--muted);
    font-size: 1rem;
  }

  .complete-look-btn:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  .related-section { margin-top: 40px; }

  .queue-layout {
    margin-top: 24px;
    display: grid;
    grid-template-columns: 1fr 360px;
    gap: 22px;
    align-items: start;
  }

  .queue-list {
    display: grid;
    gap: 18px;
  }

  .queue-item-card {
    border-radius: var(--radius-xl);
    padding: 18px;
    display: grid;
    grid-template-columns: 110px 1fr auto;
    gap: 16px;
    align-items: center;
  }

  .queue-item-thumb {
    width: 110px;
    aspect-ratio: 1 / 1;
    border-radius: 18px;
    border: 1px solid rgba(212,186,120,0.12);
    cursor: pointer;
  }

  .queue-item-name {
    margin-top: 6px;
    font-size: 1.55rem;
    line-height: 1.02;
  }

  .queue-item-subtitle {
    margin-top: 8px;
    font-size: 0.95rem;
  }

  .queue-item-price {
    margin-top: 10px;
    color: var(--gold-strong);
    font-weight: 700;
  }

  .queue-item-actions {
    display: grid;
    gap: 12px;
    justify-items: end;
  }

  .queue-line-total {
    font-weight: 700;
    font-size: 1.05rem;
  }

  .queue-summary-card {
    border-radius: var(--radius-xl);
    padding: 22px;
    position: sticky;
    top: 108px;
  }

  .summary-line,
  .summary-total {
    display: flex;
    justify-content: space-between;
    gap: 10px;
    align-items: center;
  }

  .summary-line {
    margin-top: 14px;
    color: var(--muted);
  }

  .summary-line.discount {
    color: var(--gold-strong);
  }

  .summary-divider {
    margin: 18px 0 0;
    height: 1px;
    background: rgba(212, 186, 120, 0.12);
  }

  .summary-total {
    margin-top: 16px;
    font-weight: 700;
    font-size: 1.08rem;
  }

  .promo-block {
    margin-top: 20px;
  }

  .promo-input-row {
    margin-top: 10px;
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 10px;
  }

  .promo-message {
    margin-top: 12px;
    border-radius: 14px;
    padding: 12px 14px;
    font-size: 0.94rem;
  }

  .promo-message.success {
    background: rgba(67, 160, 92, 0.14);
    border: 1px solid rgba(67, 160, 92, 0.26);
    color: #bde4c8;
  }

  .promo-message.error {
    background: rgba(185, 74, 72, 0.14);
    border: 1px solid rgba(185, 74, 72, 0.26);
    color: #f0b8b4;
  }

  .checkout-btn {
    margin-top: 20px;
    width: 100%;
    background: linear-gradient(135deg, var(--gold), #f4dc9d);
    color: #111;
    font-weight: 700;
  }

  .search-overlay {
    position: fixed;
    inset: 0;
    z-index: 110;
  }

  .search-backdrop {
    position: absolute;
    inset: 0;
    background: rgba(8, 10, 14, 0.7);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
  }

  .search-panel {
    position: relative;
    width: min(1320px, calc(100% - 40px));
    margin: 110px auto 0;
    border-radius: 28px;
    background: linear-gradient(180deg, rgba(21, 26, 32, 0.96), rgba(12, 15, 20, 0.98));
    border: 1px solid rgba(212, 186, 120, 0.14);
    box-shadow: 0 28px 70px rgba(0, 0, 0, 0.44);
    padding: 22px;
  }

  .search-topbar {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 14px;
    align-items: center;
  }

  .search-input-shell {
    display: flex;
    align-items: center;
    gap: 12px;
    border-radius: 18px;
    border: 1px solid rgba(212, 186, 120, 0.16);
    background: rgba(255, 255, 255, 0.03);
    padding: 0 16px;
    min-height: 64px;
  }

  .search-live-input {
    width: 100%;
    border: none;
    outline: none;
    background: transparent;
    color: var(--text);
    font-size: 1.08rem;
  }

  .search-close {
    border: 1px solid rgba(212, 186, 120, 0.16);
    background: rgba(255, 255, 255, 0.03);
    color: var(--text);
    border-radius: 16px;
    padding: 14px 16px;
    cursor: pointer;
  }

  .search-results-layout {
    margin-top: 22px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 18px;
  }

  .search-section {
    border-radius: 20px;
    border: 1px solid rgba(212, 186, 120, 0.12);
    background: rgba(255, 255, 255, 0.03);
    padding: 18px;
  }

  .search-results-list {
    margin-top: 14px;
    display: grid;
    gap: 12px;
  }

  .search-result-row {
    display: grid;
    grid-template-columns: 64px 1fr;
    gap: 12px;
    align-items: center;
    text-align: left;
    border: none;
    background: rgba(255, 255, 255, 0.02);
    border-radius: 16px;
    padding: 10px;
    color: var(--text);
    cursor: pointer;
  }

  .search-result-row.category {
    grid-template-columns: 52px 1fr;
  }

  .search-result-thumb,
  .search-category-icon {
    border-radius: 14px;
    aspect-ratio: 1 / 1;
    border: 1px solid rgba(212, 186, 120, 0.12);
  }

  .search-result-title { font-weight: 700; }

  .search-result-subtitle {
    margin-top: 4px;
    color: var(--muted);
    line-height: 1.6;
    font-size: 0.92rem;
  }

  .search-highlight {
    background: rgba(212, 186, 120, 0.18);
    color: var(--gold-strong);
    padding: 0 2px;
    border-radius: 4px;
  }

  .search-hint {
    margin-top: 16px;
    color: var(--muted);
    font-size: 0.9rem;
  }

  .compare-bar {
    position: fixed;
    left: 20px;
    right: 20px;
    bottom: 20px;
    z-index: 95;
    border-radius: 22px;
    background: rgba(12, 15, 20, 0.86);
    border: 1px solid rgba(212, 186, 120, 0.18);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    box-shadow: 0 24px 70px rgba(0,0,0,0.45);
    padding: 16px 18px;
    display: flex;
    justify-content: space-between;
    gap: 18px;
    align-items: center;
  }

  .compare-bar-left { display: grid; gap: 10px; }

  .compare-bar-items {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
  }

  .compare-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    border-radius: 999px;
    border: 1px solid rgba(212, 186, 120, 0.14);
    background: rgba(255,255,255,0.03);
    padding: 8px 10px;
    color: var(--text);
  }

  .compare-pill-thumb {
    width: 28px;
    height: 28px;
    border-radius: 999px;
    border: 1px solid rgba(212, 186, 120, 0.12);
  }

  .compare-pill-remove {
    border: none;
    background: transparent;
    color: var(--muted);
    cursor: pointer;
    font-size: 1rem;
  }

  .compare-now-btn {
    border: none;
    border-radius: 16px;
    padding: 14px 18px;
    background: linear-gradient(135deg, var(--gold), #f4dc9d);
    color: #111;
    font-weight: 700;
    cursor: pointer;
  }

  .modal-overlay {
    position: fixed;
    inset: 0;
    z-index: 115;
  }

  .modal-backdrop {
    position: absolute;
    inset: 0;
    background: rgba(5, 7, 10, 0.76);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
  }

  .compare-modal {
    position: relative;
    width: min(1380px, calc(100% - 40px));
    margin: 80px auto 0;
    border-radius: 28px;
    background: linear-gradient(180deg, rgba(21, 26, 32, 0.98), rgba(12, 15, 20, 0.99));
    border: 1px solid rgba(212, 186, 120, 0.16);
    box-shadow: 0 28px 80px rgba(0,0,0,0.5);
    padding: 24px;
    max-height: calc(100vh - 120px);
    overflow: auto;
  }

  .compare-modal-head {
    display: flex;
    justify-content: space-between;
    gap: 16px;
    align-items: start;
  }

  .compare-modal-grid {
    margin-top: 22px;
    display: grid;
    grid-template-columns: 220px repeat(3, minmax(0, 1fr));
    gap: 14px;
    align-items: start;
  }

  .compare-label-column,
  .compare-record-column {
    display: grid;
    gap: 10px;
  }

  .compare-header-cell,
  .compare-label-cell,
  .compare-value-cell,
  .compare-record-head {
    border-radius: 16px;
    border: 1px solid rgba(212, 186, 120, 0.12);
    background: rgba(255,255,255,0.03);
    padding: 14px;
    color: var(--text);
  }

  .compare-label-cell,
  .compare-value-cell {
    min-height: 56px;
    display: flex;
    align-items: center;
  }

  .compare-label-cell.different,
  .compare-value-cell.different {
    background: rgba(212, 186, 120, 0.08);
    border-color: rgba(212, 186, 120, 0.22);
  }

  .compare-record-head {
    text-align: left;
    cursor: pointer;
  }

  .compare-record-thumb {
    width: 100%;
    aspect-ratio: 1 / 1;
    border-radius: 14px;
    border: 1px solid rgba(212, 186, 120, 0.12);
  }

  .compare-record-title {
    margin-top: 12px;
    font-family: Georgia, "Times New Roman", serif;
    font-size: 1.3rem;
    letter-spacing: -0.03em;
  }

  .empty-state-card {
    margin-top: 26px;
    border-radius: var(--radius-xl);
    padding: 30px;
  }

  .back-to-top {
    position: fixed;
    right: 22px;
    bottom: 120px;
    z-index: 96;
    border: 1px solid rgba(212, 186, 120, 0.18);
    background: rgba(12, 15, 20, 0.84);
    color: var(--text);
    border-radius: 999px;
    padding: 12px 16px;
    cursor: pointer;
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    box-shadow: 0 16px 40px rgba(0,0,0,0.35);
  }

  .simple-page {
    width: min(1200px, calc(100% - 40px));
    margin: 0 auto;
    padding: 140px 0 90px;
  }

  .simple-card {
    border-radius: var(--radius-xl);
    padding: 34px;
  }

  .site-footer {
    border-top: 1px solid rgba(212, 186, 120, 0.12);
    background: rgba(11, 13, 16, 0.86);
    padding: 40px 20px 46px;
  }

  .footer-grid {
    width: min(1440px, 100%);
    margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 28px;
  }

  .footer-title {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 1.28rem;
    letter-spacing: -0.03em;
  }

  .footer-link {
    margin-top: 12px;
    color: var(--muted);
  }

  .footer-note p {
    margin: 12px 0 0;
    color: var(--muted);
    line-height: 1.8;
  }

  .tone-gold, .tone-gold::before,
  .tone-brass, .tone-brass::before,
  .tone-bone, .tone-bone::before,
  .tone-veil, .tone-veil::before,
  .tone-soft, .tone-soft::before,
  .tone-steel, .tone-steel::before,
  .tone-slate, .tone-slate::before,
  .tone-blue, .tone-blue::before,
  .tone-mist, .tone-mist::before,
  .tone-sage, .tone-sage::before,
  .tone-moss, .tone-moss::before,
  .tone-ember, .tone-ember::before,
  .tone-rust, .tone-rust::before,
  .tone-ash, .tone-ash::before,
  .tone-graphite, .tone-graphite::before,
  .tone-night, .tone-night::before,
  .tone-rose, .tone-rose::before,
  .tone-stone, .tone-stone::before {
    background-repeat: no-repeat;
    background-size: cover;
  }

  .tone-gold, .tone-gold::before {
    background:
      radial-gradient(circle at 28% 28%, rgba(212, 186, 120, 0.26), transparent 22%),
      radial-gradient(circle at 72% 68%, rgba(255, 255, 255, 0.08), transparent 28%),
      linear-gradient(180deg, #2a2417 0%, #18140d 100%);
  }

  .tone-brass, .tone-brass::before {
    background:
      radial-gradient(circle at 30% 25%, rgba(191, 169, 115, 0.22), transparent 22%),
      radial-gradient(circle at 70% 70%, rgba(255,255,255,0.06), transparent 24%),
      linear-gradient(180deg, #29231a 0%, #14110d 100%);
  }

  .tone-bone, .tone-bone::before {
    background:
      radial-gradient(circle at 30% 30%, rgba(216,210,197,0.18), transparent 24%),
      radial-gradient(circle at 72% 66%, rgba(255,255,255,0.08), transparent 26%),
      linear-gradient(180deg, #282522 0%, #141210 100%);
  }

  .tone-veil, .tone-veil::before,
  .tone-soft, .tone-soft::before,
  .tone-mist, .tone-mist::before {
    background:
      radial-gradient(circle at 28% 28%, rgba(228,223,214,0.16), transparent 24%),
      radial-gradient(circle at 72% 66%, rgba(255,255,255,0.08), transparent 26%),
      linear-gradient(180deg, #242729 0%, #15181a 100%);
  }

  .tone-steel, .tone-steel::before,
  .tone-slate, .tone-slate::before,
  .tone-blue, .tone-blue::before {
    background:
      radial-gradient(circle at 28% 28%, rgba(126,138,150,0.18), transparent 22%),
      radial-gradient(circle at 72% 66%, rgba(255,255,255,0.06), transparent 24%),
      linear-gradient(180deg, #1e242b 0%, #12171d 100%);
  }

  .tone-sage, .tone-sage::before,
  .tone-moss, .tone-moss::before {
    background:
      radial-gradient(circle at 28% 28%, rgba(123,143,134,0.18), transparent 22%),
      radial-gradient(circle at 72% 66%, rgba(255,255,255,0.06), transparent 24%),
      linear-gradient(180deg, #1d2522 0%, #121815 100%);
  }

  .tone-ember, .tone-ember::before,
  .tone-rust, .tone-rust::before,
  .tone-rose, .tone-rose::before {
    background:
      radial-gradient(circle at 28% 28%, rgba(184,120,96,0.18), transparent 22%),
      radial-gradient(circle at 72% 66%, rgba(255,255,255,0.06), transparent 24%),
      linear-gradient(180deg, #281b18 0%, #16100e 100%);
  }

  .tone-ash, .tone-ash::before,
  .tone-stone, .tone-stone::before {
    background:
      radial-gradient(circle at 28% 28%, rgba(181,184,179,0.16), transparent 22%),
      radial-gradient(circle at 72% 66%, rgba(255,255,255,0.06), transparent 24%),
      linear-gradient(180deg, #252726 0%, #141615 100%);
  }

  .tone-graphite, .tone-graphite::before,
  .tone-night, .tone-night::before {
    background:
      radial-gradient(circle at 28% 28%, rgba(60,71,79,0.16), transparent 22%),
      radial-gradient(circle at 72% 66%, rgba(255,255,255,0.05), transparent 24%),
      linear-gradient(180deg, #1a1f25 0%, #101419 100%);
  }

  @media (max-width: 1280px) {
    .record-grid,
    .catalog-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    .vendor-grid,
    .vendor-page-grid,
    .category-page-grid,
    .metrics-grid,
    .tab-metrics-grid,
    .complete-look-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .compare-modal-grid {
      grid-template-columns: 180px repeat(3, minmax(0, 1fr));
    }
  }

  @media (max-width: 1100px) {
    .nav-inner {
      grid-template-columns: 1fr;
      justify-items: center;
      gap: 14px;
      padding: 12px 0;
    }

    .brand-button,
    .nav-actions {
      justify-self: center;
    }

    .hero-title {
      max-width: none;
    }

    .hero-grid,
    .split-band,
    .catalog-head,
    .catalog-layout,
    .footer-grid,
    .detail-layout,
    .gallery-column,
    .search-results-layout,
    .compare-modal-grid,
    .queue-layout {
      grid-template-columns: 1fr;
    }

    .catalog-sidebar,
    .queue-summary-card {
      position: static;
    }

    .catalog-banner {
      flex-direction: column;
      align-items: start;
    }

    .catalog-banner-note {
      text-align: left;
      max-width: none;
    }

    .thumb-strip {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }

    .detail-score-panel {
      grid-template-columns: 1fr;
    }

    .queue-item-card {
      grid-template-columns: 110px 1fr;
    }

    .queue-item-actions {
      grid-column: 1 / -1;
      justify-items: start;
    }
  }

  @media (max-width: 760px) {
    .site-header {
      height: auto;
      padding: 10px 0;
    }

    .site-header.is-scrolled {
      height: auto;
    }

    .nav-inner {
      width: min(100% - 24px, 1440px);
    }

    .main-nav {
      width: 100%;
      justify-content: center;
      flex-wrap: wrap;
    }

    .hero-section,
    .catalog-page,
    .detail-page {
      padding-top: 170px;
    }

    .homepage-band,
    .simple-page,
    .catalog-page,
    .detail-page {
      width: min(100% - 24px, 1440px);
    }

    .hero-visual-row,
    .record-grid,
    .catalog-grid,
    .vendor-grid,
    .metrics-grid,
    .category-grid,
    .footer-grid,
    .vendor-page-grid,
    .category-page-grid,
    .tab-metrics-grid,
    .side-spec-grid,
    .complete-look-grid {
      grid-template-columns: 1fr;
    }

    .hero-visual-card.large,
    .hero-visual-card.small {
      min-height: 180px;
    }

    .catalog-toolbar {
      flex-direction: column;
      align-items: stretch;
    }

    .sort-trigger,
    .sort-panel {
      width: 100%;
      min-width: 0;
    }

    .detail-title {
      font-size: clamp(2.2rem, 8vw, 3.6rem);
    }

    .thumb-strip {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .search-panel,
    .compare-modal {
      width: min(100% - 24px, 1400px);
    }

    .compare-bar {
      left: 12px;
      right: 12px;
      bottom: 12px;
      flex-direction: column;
      align-items: stretch;
    }

    .back-to-top {
      right: 12px;
      bottom: 110px;
    }

    .notify-inline-form,
    .promo-input-row {
      grid-template-columns: 1fr;
    }

    .queue-item-card {
      grid-template-columns: 1fr;
    }

    .queue-item-thumb {
      width: 100%;
      max-width: 180px;
    }

    .complete-look-summary {
      flex-direction: column;
      align-items: stretch;
    }
  }
`;