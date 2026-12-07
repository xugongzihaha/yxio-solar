/**
 * =====================================================================
 * YXIO SOLAR B2B LANDING PAGE — SINGLE PLACE CONFIGURATION
 * 上线前只需要修改下方 CONFIG 里的 WhatsApp 号码、视频链接和装柜实测数据即可！
 * =====================================================================
 */
const CONFIG = {
  // 1. 填入你的真实 WhatsApp 号码（带国家区号，不带 + 号和空格，例如 "8613800138000"）
  whatsappNumber: "8617630000313",

  // 2. 外贸接单邮箱
  salesEmail: "xugongzihaha@gmail.com",

  // 3. 工厂视频配置（二选一，填入后页面自动显示视频播放器）：
  //    - 方式 A（推荐）：把抖音工厂视频上传到 YouTube 后，填入 Embed 链接，如 "https://www.youtube.com/embed/YOUR_VIDEO_ID"
  //    - 方式 B：把导出的工厂 MP4 放到本目录下 assets/factory-tour.mp4，然后填 "assets/factory-tour.mp4"
  //    - 留空 "" 时自动显示“预约工厂实景视频验厂”卡片
  factoryVideoUrl: "assets/factory-tour.mp4",

  // 4. 装柜参考数据说明：
  //    下方各型号 pcsPer40HQ 为行业同尺寸常规参考值，上线前请与工厂物流核对最新托盘/装柜片数后修改。
  products: [
    {
      id: "182-72-topcon",
      name: "182-72 N-Type TOPCon",
      badge: "Route A Best Seller",
      badgeType: "hot",
      featured: true,
      categories: ["all", "hot"],
      powerRange: "575W – 595W",
      midWatt: 585,
      efficiency: "Up to 23.0%",
      cells: "144 Half-Cell (182mm)",
      glass: "Single / Double Glass (Bifacial +25%)",
      dimensions: "2278 × 1134 × 30 mm",
      pcsPer40HQ: 720, // 请按工厂实际装柜清单微调（常见 36pcs/托 × 20托 = 720片）
      bestFor: "Distributors, installers & C&I rooftops in Pakistan, Africa, Middle East, SE Asia & LatAm."
    },
    {
      id: "210r-66-topcon",
      name: "210R-66 N-Type TOPCon",
      badge: "High 40HQ Loading",
      badgeType: "hot",
      featured: true,
      categories: ["all", "hot", "utility"],
      powerRange: "605W – 625W",
      midWatt: 615,
      efficiency: "Up to 23.1%",
      cells: "132 Half-Cell (210R Rectangular)",
      glass: "Double Glass (Bifacial +25%)",
      dimensions: "2382 × 1134 × 30 mm",
      pcsPer40HQ: 720, // 矩形片高装箱率主力款，请按工厂物流表核准
      bestFor: "Freight-sensitive container importers & C&I EPCs seeking lower $/W shipping cost."
    },
    {
      id: "182-78-topcon",
      name: "182-78 N-Type TOPCon",
      badge: "C&I / Utility",
      badgeType: "blue",
      featured: false,
      categories: ["all", "utility"],
      powerRange: "625W – 645W",
      midWatt: 635,
      efficiency: "Up to 23.1%",
      cells: "156 Half-Cell (182mm)",
      glass: "Single / Double Glass",
      dimensions: "2465 × 1134 × 30 mm",
      pcsPer40HQ: 620, // 请按工厂物流表核准
      bestFor: "Commercial factories, solar farms & high-output EPC projects."
    },
    {
      id: "210-66-topcon",
      name: "210-66 N-Type TOPCon",
      badge: "Utility Powerhouse",
      badgeType: "blue",
      featured: false,
      categories: ["all", "utility"],
      powerRange: "705W – 725W",
      midWatt: 715,
      efficiency: "Up to 23.3%",
      cells: "132 Half-Cell (210mm)",
      glass: "Double Glass (Bifacial +25%)",
      dimensions: "2384 × 1303 × 33 mm",
      pcsPer40HQ: 594, // 请按工厂物流表核准（常见 33pcs/托 × 18托）
      bestFor: "Utility-scale ground-mount solar stations & desert EPC bids."
    },
    {
      id: "182-54-allblack",
      name: "182-54 All-Black TOPCon",
      badge: "CE / UKCA / MCS",
      badgeType: "blue",
      featured: false,
      categories: ["all", "rooftop"],
      powerRange: "425W – 445W",
      midWatt: 435,
      efficiency: "Up to 22.8%",
      cells: "108 Half-Cell (182mm)",
      glass: "Double Glass Full Black (23.0 kg)",
      dimensions: "1722 × 1134 × 30 mm",
      pcsPer40HQ: 936, // 请按工厂物流表核准（常见 36pcs/托 × 26托）
      bestFor: "Premium residential & commercial rooftops in Europe, UK, and high-end estates."
    }
  ]
};

// =====================================================================
// Traffic Source / UTM Tracking (自动识别从 TikTok / FB / YT / X 来的询盘)
// =====================================================================
function getTrafficSource() {
  const params = new URLSearchParams(window.location.search);
  const src = params.get("utm_source") || params.get("src") || "";
  const camp = params.get("utm_campaign") || params.get("vid") || "";
  if (!src) return "Direct / Website";
  return camp ? `${src} (${camp})` : src;
}

const TRAFFIC_SOURCE = getTrafficSource();

function buildWhatsAppUrl(message) {
  const cleanNumber = CONFIG.whatsappNumber.replace(/[^\d]/g, "");
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

function showToast(text) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = text;
  toast.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.hidden = true;
  }, 2800);
}

// =====================================================================
// Render Products & Filter
// =====================================================================
function renderProducts(filter = "all") {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  const list = CONFIG.products.filter((p) => p.categories.includes(filter));
  grid.innerHTML = list
    .map(
      (p) => `
      <article class="product-card ${p.featured ? "featured" : ""}">
        <div>
          <div class="p-badges">
            <span class="p-badge ${p.badgeType === "hot" ? "p-badge-hot" : "p-badge-blue"}">${p.badge}</span>
            <span class="p-badge">OEM Ready</span>
          </div>
          <h3 class="p-title">${p.name}</h3>
          <div class="p-power">${p.powerRange}</div>
          <ul class="p-specs">
            <li><span>Max Efficiency</span><strong>${p.efficiency}</strong></li>
            <li><span>Cell Layout</span><strong>${p.cells}</strong></li>
            <li><span>Structure</span><strong>${p.glass}</strong></li>
            <li><span>Dimensions</span><strong>${p.dimensions}</strong></li>
            <li><span>Ref. 40HQ Load</span><strong>~${p.pcsPer40HQ} pcs*</strong></li>
          </ul>
          <p class="p-use"><strong>Ideal for:</strong> ${p.bestFor}</p>
        </div>
        <div class="p-actions">
          <button type="button" class="btn btn-whatsapp btn-sm" style="flex:1" data-select-model="${p.id}">
            Quote This Model
          </button>
          <a href="#rfq" class="btn btn-outline btn-sm" data-fill-rfq="${p.id}">Estimate 40HQ</a>
        </div>
      </article>
    `
    )
    .join("");
}

// =====================================================================
// Render Factory Video Slot
// =====================================================================
function renderFactoryVideo() {
  const slot = document.getElementById("factoryVideoSlot");
  if (!slot) return;

  const url = (CONFIG.factoryVideoUrl || "").trim();
  if (!url) {
    slot.innerHTML = `
      <div class="video-placeholder">
        <div class="play-badge" aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="#38bdf8"><path d="M8 5v14l11-7z"/></svg>
        </div>
        <h3>5GW Automated Factory Walkthrough</h3>
        <p>Automated stringing, Stäubli robotics, dual-EL inspection, and 40HQ container loading from our Shangqiu, Henan plant.</p>
        <button type="button" class="btn btn-whatsapp btn-sm" data-wa-quick="videoAudit">
          Request Factory Video on WhatsApp →
        </button>
      </div>
    `;
    return;
  }

  if (url.endsWith(".mp4") || url.endsWith(".webm")) {
    slot.innerHTML = `<video controls playsinline preload="metadata" src="${url}"></video>`;
  } else {
    slot.innerHTML = `<iframe src="${url}" title="YXIO SOLAR 5GW Factory Tour" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
  }
}

// =====================================================================
// RFQ Builder Logic
// =====================================================================
function getRfqMessage() {
  const modelId = document.getElementById("rfqModel").value;
  const product = CONFIG.products.find((p) => p.id === modelId) || CONFIG.products[0];
  const containers = Math.max(1, parseInt(document.getElementById("rfqContainers").value || "1", 10));
  const country = (document.getElementById("rfqCountry").value || "[Destination Country / Port]").trim();
  const incoterm = document.getElementById("rfqIncoterm").value;
  const oem = document.getElementById("rfqOem").value;
  const company = (document.getElementById("rfqCompany").value || "").trim();
  const notes = (document.getElementById("rfqNotes").value || "").trim();

  const estPanels = product.pcsPer40HQ * containers;
  const estKw = Math.round((estPanels * product.midWatt) / 1000);

  document.getElementById("estPanels").textContent = `~${estPanels.toLocaleString()} pcs`;
  document.getElementById("estCapacity").textContent = `~${estKw.toLocaleString()} kW (${(estKw / 1000).toFixed(2)} MW)`;
  document.getElementById("estDims").textContent = product.dimensions;
  document.getElementById("estEff").textContent = product.efficiency;

  const lines = [
    "Hello YXIO SOLAR Factory Sales Team,",
    "I would like to request a B2B factory quotation:",
    "",
    `- Model: ${product.name} (${product.powerRange})`,
    `- Quantity: ${containers}x 40HQ Container (~${estPanels.toLocaleString()} pcs / ~${estKw.toLocaleString()} kW)`,
    `- Destination: ${country}`,
    `- Trade Term: ${incoterm}`,
    `- Branding: ${oem}`
  ];
  if (company) lines.push(`- Buyer / Company: ${company}`);
  if (notes) lines.push(`- Notes: ${notes}`);
  lines.push(`- Source: ${TRAFFIC_SOURCE}`);
  lines.push("", "Please share updated FOB/CIF pricing, English datasheet & exact 40HQ loading list.");

  const message = lines.join("\n");
  document.getElementById("rfqPreview").textContent = message;

  const emailSubject = `B2B RFQ: ${product.name} (${containers}x 40HQ) - ${country}`;
  const emailHref = `mailto:${CONFIG.salesEmail}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(message)}`;
  document.getElementById("emailRfqBtn").setAttribute("href", emailHref);

  return message;
}

// =====================================================================
// Init Event Listeners
// =====================================================================
document.addEventListener("DOMContentLoaded", () => {
  // Show channel badge if arrived via UTM link
  if (TRAFFIC_SOURCE !== "Direct / Website") {
    const badge = document.getElementById("channelBadge");
    if (badge) {
      badge.textContent = `Via ${TRAFFIC_SOURCE}`;
      badge.hidden = false;
    }
  }

  // Footer email sync
  const footerEmail = document.getElementById("footerEmail");
  if (footerEmail) {
    footerEmail.textContent = CONFIG.salesEmail;
    footerEmail.href = `mailto:${CONFIG.salesEmail}`;
  }

  // Render products & video
  renderProducts("all");
  renderFactoryVideo();

  // Populate RFQ model select
  const rfqSelect = document.getElementById("rfqModel");
  rfqSelect.innerHTML = CONFIG.products
    .map((p) => `<option value="${p.id}">${p.name} (${p.powerRange})</option>`)
    .join("");
  getRfqMessage();

  // Filter buttons
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProducts(btn.dataset.filter);
    });
  });

  // Live RFQ preview updates
  ["rfqModel", "rfqContainers", "rfqCountry", "rfqIncoterm", "rfqOem", "rfqCompany", "rfqNotes"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", getRfqMessage);
    if (el) el.addEventListener("change", getRfqMessage);
  });

  // Quick Hero Form Submit
  document.getElementById("quickRfqForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const model = document.getElementById("qModel").value;
    const port = document.getElementById("qPort").value.trim() || "TBD";
    const qty = document.getElementById("qQty").value;
    const oem = document.getElementById("qOem").value;

    const msg = [
      "Hello YXIO SOLAR Factory Team,",
      "Please send FOB/CIF pricing and English datasheet:",
      `- Model: ${model}`,
      `- Destination Port: ${port}`,
      `- Order Volume: ${qty}`,
      `- Branding: ${oem}`,
      `- Source: ${TRAFFIC_SOURCE}`
    ].join("\n");

    window.open(buildWhatsAppUrl(msg), "_blank", "noopener");
  });

  // Full RFQ Builder Submit
  document.getElementById("rfqBuilderForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = getRfqMessage();
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener");
  });

  // Copy RFQ text
  document.getElementById("copyRfqBtn").addEventListener("click", async () => {
    const msg = getRfqMessage();
    try {
      await navigator.clipboard.writeText(msg);
      showToast("RFQ text copied! Paste directly into WhatsApp or Email.");
    } catch {
      showToast("Copy failed — please select text from the preview box.");
    }
  });

  // Delegate clicks for product cards & quick WhatsApp buttons
  document.body.addEventListener("click", (e) => {
    const quickBtn = e.target.closest("[data-wa-quick]");
    if (quickBtn) {
      const type = quickBtn.dataset.waQuick;
      const msg =
        type === "videoAudit"
          ? `Hello YXIO SOLAR Factory Team, I saw your 5GW plant profile (Source: ${TRAFFIC_SOURCE}). Could you share your factory walkthrough video and arrange a quick live video verification?`
          : `Hello YXIO SOLAR Factory Team, I am a B2B solar buyer (Source: ${TRAFFIC_SOURCE}). Please send your latest N-Type TOPCon wholesale price list and OEM details.`;
      window.open(buildWhatsAppUrl(msg), "_blank", "noopener");
      return;
    }

    const selectBtn = e.target.closest("[data-select-model]");
    if (selectBtn) {
      const product = CONFIG.products.find((p) => p.id === selectBtn.dataset.selectModel);
      if (product) {
        const msg = [
          `Hello YXIO SOLAR Factory Team,`,
          `Please send FOB/CIF factory price, datasheet, and 40HQ container loading for:`,
          `- Model: ${product.name} (${product.powerRange})`,
          `- OEM Supported? Please share MOQ.`,
          `- Source: ${TRAFFIC_SOURCE}`
        ].join("\n");
        window.open(buildWhatsAppUrl(msg), "_blank", "noopener");
      }
      return;
    }

    const fillBtn = e.target.closest("[data-fill-rfq]");
    if (fillBtn) {
      rfqSelect.value = fillBtn.dataset.fillRfq;
      getRfqMessage();
    }
  });
});
