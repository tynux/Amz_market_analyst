const currencyMap = {
  US: "$",
  UK: "£",
  DE: "€",
  JP: "¥",
};

const demoProducts = [
  {
    asin: "B0C7D4KX9P",
    marketplace: "US",
    title: "AeroPress Clear Coffee Maker, Tritan Portable Manual Coffee Press",
    price: 49.95,
    rating: 4.7,
    reviews: 1412,
    brand: "AeroPress",
    seller: "AeroPress Official Store",
    storeAddress: "Palo Alto, CA, United States",
    category: "portable coffee maker",
    categoryPath: "Home & Kitchen > Kitchen & Dining > Coffee Makers",
    bsrRank: 1245,
    monthlySales: 1850,
    monthlyRevenue: 92407.5,
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 420 420'%3E%3Crect width='420' height='420' fill='%23f8fafc'/%3E%3Crect x='145' y='62' width='130' height='250' rx='24' fill='%23dbeafe' stroke='%230f766e' stroke-width='10'/%3E%3Crect x='165' y='96' width='90' height='182' rx='16' fill='%23ffffff'/%3E%3Cpath d='M128 318h164v42H128z' fill='%23111827'/%3E%3Ccircle cx='210' cy='190' r='36' fill='%23f59e0b'/%3E%3Ctext x='210' y='392' text-anchor='middle' font-family='Arial' font-size='24' fill='%2317202a'%3EAeroPress%3C/text%3E%3C/svg%3E",
    link: "https://www.amazon.com/dp/B0C7D4KX9P",
  },
  {
    asin: "B0B9RZQ8YF",
    marketplace: "US",
    title: "Portable French Press Coffee Maker with Stainless Filter for Travel",
    price: 34.99,
    rating: 4.4,
    reviews: 2650,
    brand: "BeanTrail",
    seller: "BeanTrail Direct",
    storeAddress: "Shenzhen, Guangdong, China",
    category: "portable coffee maker",
    categoryPath: "Home & Kitchen > Kitchen & Dining > Coffee Makers",
    bsrRank: 890,
    monthlySales: 3200,
    monthlyRevenue: 111968,
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 420 420'%3E%3Crect width='420' height='420' fill='%23f1f5f9'/%3E%3Crect x='124' y='74' width='150' height='248' rx='22' fill='%23e0f2fe' stroke='%230ea5e9' stroke-width='9'/%3E%3Crect x='151' y='104' width='96' height='156' rx='14' fill='%23ffffff'/%3E%3Cpath d='M274 142h42c25 0 25 72 0 72h-42' fill='none' stroke='%230f172a' stroke-width='14'/%3E%3Cpath d='M138 324h132v30H138z' fill='%230f172a'/%3E%3C/svg%3E",
    link: "https://www.amazon.com/dp/B0B9RZQ8YF",
  },
  {
    asin: "B09V3C8N2L",
    marketplace: "US",
    title: "Manual Espresso Maker Compact Hand Pressure Coffee Machine",
    price: 59.99,
    rating: 4.2,
    reviews: 980,
    brand: "Wacaco",
    seller: "Outdoor Brew Co",
    storeAddress: "Hong Kong",
    category: "portable espresso maker",
    categoryPath: "Home & Kitchen > Kitchen & Dining > Espresso Machines",
    bsrRank: 1510,
    monthlySales: 1240,
    monthlyRevenue: 74387.6,
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 420 420'%3E%3Crect width='420' height='420' fill='%23fff7ed'/%3E%3Crect x='168' y='62' width='84' height='270' rx='38' fill='%23111827'/%3E%3Crect x='185' y='90' width='50' height='98' rx='20' fill='%23f8fafc'/%3E%3Ccircle cx='210' cy='270' r='36' fill='%23f97316'/%3E%3Cpath d='M150 340h120' stroke='%23111827' stroke-width='18'/%3E%3C/svg%3E",
    link: "https://www.amazon.com/dp/B09V3C8N2L",
  },
  {
    asin: "B07YVL8SF3",
    marketplace: "US",
    title: "Collapsible Pour Over Coffee Dripper with Reusable Metal Filter",
    price: 18.99,
    rating: 4.5,
    reviews: 7140,
    brand: "SeaBrew",
    seller: "Nomad Supply LLC",
    storeAddress: "Austin, TX, United States",
    category: "portable coffee maker",
    categoryPath: "Sports & Outdoors > Camping & Hiking > Camp Kitchen",
    bsrRank: 520,
    monthlySales: 5200,
    monthlyRevenue: 98748,
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 420 420'%3E%3Crect width='420' height='420' fill='%23ecfdf5'/%3E%3Cpath d='M130 105h160l-34 175H164z' fill='%23d1fae5' stroke='%230f766e' stroke-width='10'/%3E%3Cpath d='M158 140h104M150 178h120M142 216h136' stroke='%230f766e' stroke-width='9'/%3E%3Crect x='146' y='292' width='128' height='42' rx='8' fill='%23111827'/%3E%3C/svg%3E",
    link: "https://www.amazon.com/dp/B07YVL8SF3",
  },
  {
    asin: "B08QJ7N9FK",
    marketplace: "US",
    title: "Single Serve Travel Coffee Brewer with Paperless Filter and Mug",
    price: 27.5,
    rating: 4.1,
    reviews: 1843,
    brand: "TrailMug",
    seller: "TrailMug",
    storeAddress: "Wilmington, DE, United States",
    category: "portable coffee maker",
    categoryPath: "Home & Kitchen > Kitchen & Dining > Coffee Makers",
    bsrRank: 2105,
    monthlySales: 2100,
    monthlyRevenue: 57750,
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 420 420'%3E%3Crect width='420' height='420' fill='%23fefce8'/%3E%3Crect x='142' y='170' width='136' height='126' rx='18' fill='%23fde68a' stroke='%23a16207' stroke-width='9'/%3E%3Cpath d='M278 196h34c24 0 24 64 0 64h-34' fill='none' stroke='%23a16207' stroke-width='13'/%3E%3Cpath d='M158 120h104l-20 50h-64z' fill='%23ffffff' stroke='%23a16207' stroke-width='9'/%3E%3C/svg%3E",
    link: "https://www.amazon.com/dp/B08QJ7N9FK",
  },
  {
    asin: "B0BMG8Q67R",
    marketplace: "US",
    title: "Vacuum Insulated Travel Coffee Press 16 oz Stainless Steel",
    price: 42.99,
    rating: 4.6,
    reviews: 3560,
    brand: "Bodum",
    seller: "Kitchen Essentials Online",
    storeAddress: "Newark, NJ, United States",
    category: "portable coffee maker",
    categoryPath: "Home & Kitchen > Kitchen & Dining > Coffee Makers",
    bsrRank: 760,
    monthlySales: 2860,
    monthlyRevenue: 122951.4,
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 420 420'%3E%3Crect width='420' height='420' fill='%23f8fafc'/%3E%3Crect x='156' y='82' width='108' height='244' rx='28' fill='%23cbd5e1' stroke='%23475569' stroke-width='10'/%3E%3Crect x='172' y='110' width='76' height='168' rx='22' fill='%23ffffff' opacity='.7'/%3E%3Cpath d='M174 66h72' stroke='%23475569' stroke-width='18'/%3E%3C/svg%3E",
    link: "https://www.amazon.com/dp/B0BMG8Q67R",
  },
  {
    asin: "B0CB6QY29V",
    marketplace: "US",
    title: "Ultra Lightweight Camping Coffee Maker Set with Scoop and Case",
    price: 31.95,
    rating: 4.3,
    reviews: 1140,
    brand: "CampSip",
    seller: "CampSip Global",
    storeAddress: "Guangzhou, Guangdong, China",
    category: "camping coffee maker",
    categoryPath: "Sports & Outdoors > Camping & Hiking > Camp Kitchen",
    bsrRank: 1890,
    monthlySales: 1720,
    monthlyRevenue: 54954,
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 420 420'%3E%3Crect width='420' height='420' fill='%23eef2ff'/%3E%3Cpath d='M120 220c20-90 160-90 180 0l-22 98H142z' fill='%23c7d2fe' stroke='%234f46e5' stroke-width='10'/%3E%3Ccircle cx='210' cy='198' r='42' fill='%23ffffff'/%3E%3Cpath d='M124 330h172' stroke='%23111827' stroke-width='18'/%3E%3C/svg%3E",
    link: "https://www.amazon.com/dp/B0CB6QY29V",
  },
  {
    asin: "B09KLB2D8M",
    marketplace: "US",
    title: "Electric Mini Coffee Grinder USB Rechargeable Burr Grinder",
    price: 39.99,
    rating: 4.0,
    reviews: 2980,
    brand: "GrindLab",
    seller: "GrindLab Store",
    storeAddress: "Yiwu, Zhejiang, China",
    category: "coffee grinder",
    categoryPath: "Home & Kitchen > Kitchen & Dining > Coffee Grinders",
    bsrRank: 1330,
    monthlySales: 2400,
    monthlyRevenue: 95976,
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 420 420'%3E%3Crect width='420' height='420' fill='%23fdf2f8'/%3E%3Crect x='150' y='74' width='120' height='248' rx='32' fill='%23fbcfe8' stroke='%23be123c' stroke-width='10'/%3E%3Ccircle cx='210' cy='140' r='34' fill='%23ffffff'/%3E%3Crect x='170' y='190' width='80' height='84' rx='18' fill='%23ffffff' opacity='.85'/%3E%3C/svg%3E",
    link: "https://www.amazon.com/dp/B09KLB2D8M",
  },
  {
    asin: "B083QPX78G",
    marketplace: "US",
    title: "Cold Brew Coffee Maker Jar with Stainless Steel Filter",
    price: 24.99,
    rating: 4.6,
    reviews: 9820,
    brand: "County Line Kitchen",
    seller: "Home Jar Market",
    storeAddress: "Chicago, IL, United States",
    category: "cold brew coffee maker",
    categoryPath: "Home & Kitchen > Kitchen & Dining > Cold Brew Coffee Makers",
    bsrRank: 430,
    monthlySales: 6100,
    monthlyRevenue: 152439,
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 420 420'%3E%3Crect width='420' height='420' fill='%23f0fdfa'/%3E%3Crect x='142' y='82' width='136' height='248' rx='24' fill='%23ccfbf1' stroke='%230f766e' stroke-width='10'/%3E%3Crect x='162' y='122' width='96' height='158' rx='16' fill='%237c2d12'/%3E%3Cpath d='M154 64h112' stroke='%230f766e' stroke-width='18'/%3E%3C/svg%3E",
    link: "https://www.amazon.com/dp/B083QPX78G",
  },
  {
    asin: "B0BDY7NQ55",
    marketplace: "US",
    title: "Portable Coffee Maker with Double Wall Cup and Fine Mesh Filter",
    price: 29.99,
    rating: 4.2,
    reviews: 640,
    brand: "BrewAnywhere",
    seller: "BrewAnywhere Inc",
    storeAddress: "Sheridan, WY, United States",
    category: "portable coffee maker",
    categoryPath: "Home & Kitchen > Kitchen & Dining > Coffee Makers",
    bsrRank: 2650,
    monthlySales: 980,
    monthlyRevenue: 29390.2,
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 420 420'%3E%3Crect width='420' height='420' fill='%23f5f3ff'/%3E%3Crect x='144' y='96' width='132' height='216' rx='30' fill='%23ddd6fe' stroke='%237c3aed' stroke-width='10'/%3E%3Cpath d='M170 132h80M170 168h80M170 204h80' stroke='%23ffffff' stroke-width='12'/%3E%3Ccircle cx='210' cy='270' r='26' fill='%23f59e0b'/%3E%3C/svg%3E",
    link: "https://www.amazon.com/dp/B0BDY7NQ55",
  },
];

const state = {
  marketplace: "US",
  target: demoProducts[0],
  products: [...demoProducts],
  minScore: 55,
  view: "cards",
};

const el = {
  asinForm: document.querySelector("#asinForm"),
  asinInput: document.querySelector("#asinInput"),
  marketplaceInput: document.querySelector("#marketplaceInput"),
  imageInput: document.querySelector("#imageInput"),
  csvInput: document.querySelector("#csvInput"),
  loadDemoButton: document.querySelector("#loadDemoButton"),
  reportButton: document.querySelector("#reportButton"),
  copyReportButton: document.querySelector("#copyReportButton"),
  downloadReportButton: document.querySelector("#downloadReportButton"),
  scoreInput: document.querySelector("#scoreInput"),
  scoreOutput: document.querySelector("#scoreOutput"),
  targetImage: document.querySelector("#targetImage"),
  targetFacts: document.querySelector("#targetFacts"),
  cardsView: document.querySelector("#cardsView"),
  tableView: document.querySelector("#tableView"),
  reportView: document.querySelector("#reportView"),
  competitorTable: document.querySelector("#competitorTable"),
  reportOutput: document.querySelector("#reportOutput"),
  competitorTemplate: document.querySelector("#competitorTemplate"),
  metricCount: document.querySelector("#metricCount"),
  metricMedian: document.querySelector("#metricMedian"),
  metricRange: document.querySelector("#metricRange"),
  metricRating: document.querySelector("#metricRating"),
  metricReviews: document.querySelector("#metricReviews"),
  metricMonthlySales: document.querySelector("#metricMonthlySales"),
  metricMonthlyRevenue: document.querySelector("#metricMonthlyRevenue"),
};

function formatCurrency(value) {
  const prefix = currencyMap[state.marketplace] || "$";
  if (state.marketplace === "JP") {
    return `${prefix}${Math.round(value).toLocaleString("en-US")}`;
  }
  return `${prefix}${toNumber(value).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function toNumber(value, fallback = 0) {
  const parsed = Number(String(value ?? "").replace(/[^\d.-]/g, ""));
  return Number.isFinite(parsed) ? parsed : fallback;
}

function formatInteger(value) {
  return Math.round(toNumber(value)).toLocaleString("en-US");
}

function formatBsr(value) {
  const rank = toNumber(value);
  return rank ? `#${formatInteger(rank)}` : "暂无";
}

function monthlyRevenueFor(product) {
  const explicitRevenue = toNumber(product.monthlyRevenue);
  return explicitRevenue || toNumber(product.price) * toNumber(product.monthlySales);
}

function categoryFor(product) {
  return product.categoryPath || product.category || "Unknown";
}

function normalizeText(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenSet(value) {
  return new Set(
    normalizeText(value)
      .split(" ")
      .filter((word) => word.length > 2),
  );
}

function similarityScore(product) {
  if (product.asin === state.target.asin) return 100;

  const targetTokens = tokenSet(`${state.target.title} ${state.target.category}`);
  const productTokens = tokenSet(`${product.title} ${product.category}`);
  const overlap = [...productTokens].filter((word) => targetTokens.has(word)).length;
  const textScore = targetTokens.size ? (overlap / targetTokens.size) * 45 : 0;
  const categoryScore = product.category === state.target.category ? 25 : 10;
  const priceDelta = Math.abs(toNumber(product.price) - toNumber(state.target.price));
  const priceBase = Math.max(toNumber(state.target.price), 1);
  const priceScore = Math.max(0, 20 - (priceDelta / priceBase) * 20);
  const ratingScore = Math.min(10, toNumber(product.rating) * 2);

  return Math.round(Math.min(98, textScore + categoryScore + priceScore + ratingScore));
}

function getCompetitors() {
  return state.products
    .filter((product) => product.asin !== state.target.asin)
    .map((product) => ({ ...product, score: similarityScore(product) }))
    .filter((product) => product.score >= state.minScore)
    .sort((a, b) => b.score - a.score || b.reviews - a.reviews);
}

function calculateStats(products) {
  const prices = products.map((item) => toNumber(item.price)).sort((a, b) => a - b);
  const median =
    prices.length === 0
      ? 0
      : prices.length % 2
        ? prices[Math.floor(prices.length / 2)]
        : (prices[prices.length / 2 - 1] + prices[prices.length / 2]) / 2;
  const averageRating = products.length
    ? products.reduce((sum, item) => sum + toNumber(item.rating), 0) / products.length
    : 0;
  const averageReviews = products.length
    ? products.reduce((sum, item) => sum + toNumber(item.reviews), 0) / products.length
    : 0;
  const monthlySales = products.reduce((sum, item) => sum + toNumber(item.monthlySales), 0);
  const monthlyRevenue = products.reduce((sum, item) => sum + monthlyRevenueFor(item), 0);

  return {
    count: products.length,
    min: prices[0] || 0,
    max: prices[prices.length - 1] || 0,
    median,
    averageRating,
    averageReviews,
    monthlySales,
    monthlyRevenue,
  };
}

function imageFor(product) {
  return (
    product.image ||
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 420 420'%3E%3Crect width='420' height='420' fill='%23f8fafc'/%3E%3Cpath d='M120 292h180V132H120z' fill='%23e2e8f0' stroke='%2394a3b8' stroke-width='10'/%3E%3Ccircle cx='174' cy='184' r='24' fill='%23ffffff'/%3E%3Cpath d='M136 270l62-64 38 38 28-28 36 54z' fill='%23ffffff'/%3E%3C/svg%3E"
  );
}

function renderTarget() {
  el.targetImage.src = imageFor(state.target);
  el.targetImage.alt = `${state.target.asin} 产品图片`;
  const facts = [
    ["ASIN", state.target.asin],
    ["标题", state.target.title],
    ["类目", categoryFor(state.target)],
    ["BSR 排名", formatBsr(state.target.bsrRank)],
    ["价格", formatCurrency(state.target.price)],
    ["月销量", formatInteger(state.target.monthlySales)],
    ["月销售额", formatCurrency(monthlyRevenueFor(state.target))],
    ["评分", `${state.target.rating} / 5`],
    ["评论数", formatInteger(state.target.reviews)],
    ["品牌", state.target.brand],
    ["卖家", state.target.seller],
    ["注册地址", state.target.storeAddress],
  ];
  el.targetFacts.innerHTML = facts
    .map(([term, value]) => `<dt>${term}</dt><dd>${escapeHtml(value)}</dd>`)
    .join("");
}

function renderMetrics(competitors) {
  const stats = calculateStats(competitors);
  el.metricCount.textContent = stats.count.toLocaleString("en-US");
  el.metricMedian.textContent = formatCurrency(stats.median);
  el.metricRange.textContent = `区间 ${formatCurrency(stats.min)} - ${formatCurrency(stats.max)}`;
  el.metricRating.textContent = stats.averageRating.toFixed(1);
  el.metricReviews.textContent = formatInteger(stats.averageReviews);
  el.metricMonthlySales.textContent = formatInteger(stats.monthlySales);
  el.metricMonthlyRevenue.textContent = formatCurrency(stats.monthlyRevenue);
}

function renderCards(competitors) {
  el.cardsView.innerHTML = "";
  if (!competitors.length) {
    el.cardsView.innerHTML = `<div class="empty-state">没有达到当前相似度阈值的竞品。降低筛选值或导入更多数据后再试。</div>`;
    return;
  }

  competitors.forEach((product) => {
    const node = el.competitorTemplate.content.cloneNode(true);
    const card = node.querySelector(".product-card");
    const imageLink = node.querySelector(".product-image-link");
    const image = node.querySelector("img");
    const title = node.querySelector("h3");
    const price = node.querySelector(".price-row strong");
    const rating = node.querySelector(".price-row span");
    const asin = node.querySelector(".asin-chip");
    const score = node.querySelector(".score-chip");
    const facts = node.querySelector("dl");
    const link = node.querySelector(".text-link");

    card.dataset.asin = product.asin;
    imageLink.href = product.link;
    image.src = imageFor(product);
    image.alt = `${product.asin} 产品图片`;
    title.textContent = product.title;
    price.textContent = formatCurrency(product.price);
    rating.textContent = `${product.rating} 分 / ${formatInteger(product.reviews)} 评论`;
    asin.textContent = product.asin;
    score.textContent = `${product.score}%`;
    facts.innerHTML = [
      ["BSR", formatBsr(product.bsrRank)],
      ["类目", categoryFor(product)],
      ["月销", formatInteger(product.monthlySales)],
      ["月销售额", formatCurrency(monthlyRevenueFor(product))],
      ["品牌", product.brand],
      ["卖家", product.seller],
      ["地址", product.storeAddress],
    ]
      .map(([term, value]) => `<dt>${term}</dt><dd>${escapeHtml(value)}</dd>`)
      .join("");
    link.href = product.link;

    el.cardsView.appendChild(node);
  });
}

function renderTable(competitors) {
  el.competitorTable.innerHTML = competitors
    .map(
      (product) => `
        <tr>
          <td>${escapeHtml(product.asin)}</td>
          <td>${escapeHtml(product.title)}</td>
          <td>${formatBsr(product.bsrRank)}</td>
          <td>${escapeHtml(categoryFor(product))}</td>
          <td>${formatCurrency(product.price)}</td>
          <td>${formatInteger(product.monthlySales)}</td>
          <td>${formatCurrency(monthlyRevenueFor(product))}</td>
          <td>${product.rating}</td>
          <td>${formatInteger(product.reviews)}</td>
          <td>${escapeHtml(product.brand)}</td>
          <td>${escapeHtml(product.seller)}</td>
          <td>${escapeHtml(product.storeAddress)}</td>
          <td><a href="${escapeAttribute(product.link)}" target="_blank" rel="noreferrer">打开</a></td>
        </tr>
      `,
    )
    .join("");
}

function renderReport(competitors) {
  el.reportOutput.textContent = buildReport(competitors);
}

function buildReport(competitors) {
  const stats = calculateStats(competitors);
  const topProducts = competitors.slice(0, 5);
  const brands = countBy(competitors, "brand");
  const sellersByRegion = competitors.reduce((acc, product) => {
    const region = product.storeAddress.split(",").at(-1)?.trim() || "Unknown";
    acc[region] = (acc[region] || 0) + 1;
    return acc;
  }, {});
  const targetPrice = toNumber(state.target.price);
  const pricePosition =
    targetPrice > stats.median * 1.15
      ? "目标产品价格高于市场中位数，适合强调品牌、材质、专利或套装价值。"
      : targetPrice < stats.median * 0.85
        ? "目标产品价格低于市场中位数，可用作引流款，但需要关注利润和低价心智。"
        : "目标产品价格接近市场中位数，适合通过图片、标题和评价资产争取转化。";
  const reviewPosition =
    state.target.reviews < stats.averageReviews * 0.5
      ? "评论量明显低于同类平均值，冷启动阶段应优先积累高质量评价和问答内容。"
      : "评论量已具备一定竞争力，后续重点应放在转化率、复购和广告效率。";

  return `# ${state.target.asin} 同类产品市场调研报告

## 1. 目标产品概况
- 标题：${state.target.title}
- 品牌：${state.target.brand}
- 类目：${categoryFor(state.target)}
- BSR 排名：${formatBsr(state.target.bsrRank)}
- 价格：${formatCurrency(state.target.price)}
- 月销量 / 月销售额：${formatInteger(state.target.monthlySales)} / ${formatCurrency(monthlyRevenueFor(state.target))}
- 评分 / 评论数：${state.target.rating} / ${formatInteger(state.target.reviews)}
- 卖家：${state.target.seller}
- 店铺注册地址：${state.target.storeAddress}
- 链接：${state.target.link}

## 2. 同类市场概览
- 纳入分析竞品：${stats.count} 个
- 价格区间：${formatCurrency(stats.min)} - ${formatCurrency(stats.max)}
- 价格中位数：${formatCurrency(stats.median)}
- 月销售数量：${formatInteger(stats.monthlySales)}
- 月销售金额：${formatCurrency(stats.monthlyRevenue)}
- 平均评分：${stats.averageRating.toFixed(1)}
- 平均评论数：${formatInteger(stats.averageReviews)}
- 主要品牌：${formatCountMap(brands)}
- 店铺注册地分布：${formatCountMap(sellersByRegion)}

## 3. 重点竞品
${topProducts
  .map(
    (product, index) =>
      `${index + 1}. ${product.asin}｜${product.brand}｜${formatCurrency(product.price)}｜${formatInteger(product.monthlySales)} 月销｜${formatCurrency(monthlyRevenueFor(product))} 月销售额｜${formatBsr(product.bsrRank)}｜相似度 ${product.score}%\n   类目：${categoryFor(product)}\n   ${product.title}\n   评分 / 评论数：${product.rating} / ${formatInteger(product.reviews)}\n   卖家：${product.seller}；注册地址：${product.storeAddress}\n   链接：${product.link}`,
  )
  .join("\n")}

## 4. 竞争判断
- 价格定位：${pricePosition}
- 评价资产：${reviewPosition}
- 图片策略：首图应清晰呈现产品形态、核心配件和使用场景；辅图建议覆盖尺寸、材质、清洗方式、便携性和对比图。
- 标题策略：标题中应保留核心类目词，并补充主要使用场景、材质或容量卖点，避免只堆关键词。

## 5. 建议行动
- 建立竞品监控表：每周更新价格、评分、评论数、卖家变化和图片改版。
- 针对评论高但评分低的竞品，提炼用户痛点作为详情页卖点。
- 对价格明显低于中位数的竞品单独评估是否存在轻配、非品牌、跨境低价或清仓因素。
- 优先对相似度高且评论增长快的竞品做图片结构和广告词拆解。

## 6. 数据说明
当前报告基于工作台导入或内置示例数据生成。生产环境建议接入 Amazon Product Advertising API、Keepa、Helium 10、卖家精灵或合规数据服务，并保留采集时间、站点、币种和数据源字段。`;
}

function countBy(items, key) {
  return items.reduce((acc, item) => {
    const value = item[key] || "Unknown";
    acc[value] = (acc[value] || 0) + 1;
    return acc;
  }, {});
}

function formatCountMap(map) {
  const entries = Object.entries(map).sort((a, b) => b[1] - a[1]);
  if (!entries.length) return "暂无数据";
  return entries.map(([name, count]) => `${name} ${count}`).join("；");
}

function render() {
  const competitors = getCompetitors();
  renderTarget();
  renderMetrics(competitors);
  renderCards(competitors);
  renderTable(competitors);
  renderReport(competitors);
}

function analyzeTarget(event) {
  event.preventDefault();
  const asin = el.asinInput.value.trim().toUpperCase();
  state.marketplace = el.marketplaceInput.value;
  const existing = state.products.find((product) => product.asin.toUpperCase() === asin);
  state.target =
    existing ||
    createSyntheticTarget({
      asin,
      marketplace: state.marketplace,
      image: el.imageInput.value.trim(),
    });

  if (!existing) {
    state.products = [state.target, ...state.products.filter((product) => product.asin !== asin)];
  }

  if (el.imageInput.value.trim()) {
    state.target.image = el.imageInput.value.trim();
  }

  render();
}

function createSyntheticTarget({ asin, marketplace, image }) {
  return {
    asin: asin || "UNKNOWN-ASIN",
    marketplace,
    title: "目标产品：Portable Coffee Maker with Travel Brewing System",
    price: 39.99,
    rating: 4.3,
    reviews: 0,
    brand: "待补充品牌",
    seller: "待补充卖家",
    storeAddress: "待补充注册地址",
    category: "portable coffee maker",
    categoryPath: "待补充类目",
    bsrRank: 0,
    monthlySales: 0,
    monthlyRevenue: 0,
    image,
    link: `https://www.amazon.com/dp/${encodeURIComponent(asin || "")}`,
  };
}

function normalizeHeader(header) {
  const raw = String(header || "").trim().toLowerCase();
  const compact = raw.replace(/\s+/g, "");
  if (compact.includes("月销量") || compact.includes("月销售数量")) return "monthlysales";
  if (compact.includes("月销售额") || compact.includes("月销售金额")) return "monthlyrevenue";
  if (compact.includes("bsr") || compact.includes("排名")) return "bsrrank";
  if (compact.includes("类目路径")) return "categorypath";
  if (compact.includes("类目")) return "category";
  if (compact.includes("注册地址")) return "storeaddress";
  if (compact.includes("评论数")) return "reviews";
  if (compact.includes("评分")) return "rating";
  if (compact.includes("价格")) return "price";
  if (compact.includes("品牌")) return "brand";
  if (compact.includes("卖家")) return "seller";
  if (compact.includes("图片")) return "image";
  if (compact.includes("链接")) return "link";
  if (compact.includes("标题")) return "title";
  return normalizeText(raw).replace(/\s+/g, "");
}

function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    const next = text[i + 1];
    if (char === '"' && quoted && next === '"') {
      cell += '"';
      i += 1;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === "," && !quoted) {
      row.push(cell);
      cell = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && next === "\n") i += 1;
      row.push(cell);
      if (row.some((value) => value.trim())) rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }

  row.push(cell);
  if (row.some((value) => value.trim())) rows.push(row);

  const [headers = [], ...records] = rows;
  const normalizedHeaders = headers.map((header) => normalizeHeader(header));

  return records.map((record) => {
    const item = {};
    normalizedHeaders.forEach((header, index) => {
      item[header] = record[index]?.trim() || "";
    });

    return {
      asin: item.asin || item.productasin || crypto.randomUUID().slice(0, 10).toUpperCase(),
      marketplace: item.marketplace || state.marketplace,
      title: item.title || item.producttitle || "未命名产品",
      price: toNumber(item.price),
      rating: toNumber(item.rating),
      reviews: toNumber(item.reviews || item.reviewcount),
      brand: item.brand || "Unknown",
      seller: item.seller || "Unknown",
      storeAddress: item.storeaddress || item.address || "Unknown",
      category: item.category || state.target.category,
      categoryPath: item.categorypath || item.category || state.target.categoryPath,
      bsrRank: toNumber(item.bsrrank || item.bsr || item.rank),
      monthlySales: toNumber(item.monthlysales || item.monthlysalesquantity || item.sales),
      monthlyRevenue: toNumber(
        item.monthlyrevenue || item.monthlysalesamount || item.revenue || item.salesamount,
      ),
      image: item.image || item.imageurl,
      link: item.link || item.url || `https://www.amazon.com/dp/${item.asin || ""}`,
    };
  });
}

function importCsv(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.addEventListener("load", () => {
    const imported = parseCsv(String(reader.result || ""));
    state.products = mergeProducts(state.products, imported);
    render();
  });
  reader.readAsText(file);
}

function mergeProducts(current, incoming) {
  const map = new Map(current.map((product) => [product.asin, product]));
  incoming.forEach((product) => {
    map.set(product.asin, { ...map.get(product.asin), ...product });
  });
  return [...map.values()];
}

function setView(view) {
  state.view = view;
  document.querySelectorAll(".tab").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === view);
  });
  el.cardsView.classList.toggle("hidden", view !== "cards");
  el.tableView.classList.toggle("hidden", view !== "table");
  el.reportView.classList.toggle("hidden", view !== "report");
}

async function copyReport() {
  const report = el.reportOutput.textContent;
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(report);
  } else {
    const textarea = document.createElement("textarea");
    textarea.value = report;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
  }
  el.copyReportButton.textContent = "已复制";
  window.setTimeout(() => {
    el.copyReportButton.textContent = "复制报告";
  }, 1200);
}

function downloadReport() {
  const blob = new Blob([el.reportOutput.textContent], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${state.target.asin}-market-report.md`;
  link.click();
  URL.revokeObjectURL(url);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttribute(value) {
  return escapeHtml(value).replaceAll("`", "&#096;");
}

el.asinForm.addEventListener("submit", analyzeTarget);
el.csvInput.addEventListener("change", importCsv);
el.loadDemoButton.addEventListener("click", () => {
  state.products = [...demoProducts];
  state.target = demoProducts[0];
  el.asinInput.value = state.target.asin;
  el.imageInput.value = "";
  render();
});
el.reportButton.addEventListener("click", () => {
  setView("report");
  render();
});
el.copyReportButton.addEventListener("click", copyReport);
el.downloadReportButton.addEventListener("click", downloadReport);
el.scoreInput.addEventListener("input", () => {
  state.minScore = Number(el.scoreInput.value);
  el.scoreOutput.textContent = `${state.minScore}%`;
  render();
});
document.querySelectorAll(".tab").forEach((button) => {
  button.addEventListener("click", () => setView(button.dataset.view));
});

render();
