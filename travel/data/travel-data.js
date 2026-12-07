/**
 * 旅途总览统一数据配置
 * 状态说明:
 *   visited  -> 已点亮（去过）
 *   planned  -> 计划中（即将出发）
 *   wishlist -> 待点亮（想去清单）
 */

window.TRAVEL_DATA = {
  trips: [
    {
      id: "2026-10-weifang",
      title: "风筝之都的慢周末：潍坊三日游",
      subtitle: "风筝博物馆 · 泰华城 · 烤肉放题 · 白浪绿洲湿地公园",
      status: "visited",
      statusLabel: "已点亮",
      dateRange: "2026.10.04 — 2026.10.06",
      year: "2026",
      days: "3天2晚",
      regionTag: "SHANDONG · AUTUMN",
      citiesLabel: "潍坊",
      transport: "城内步行/骑行",
      budget: "烤肉放题 ¥300+",
      summary: "牛肉火锅集合、逛风筝博物馆与泰华城买秋日裙子，第二天睡到11点炫烤肉山竹猕猴桃，去白浪绿洲蹬观光车追夕阳棉花糖，第三天人民公园散步后奔赴青岛。",
      url: "trips/2026-10-weifang/index.html",
      coverImage: "trips/2026-10-weifang/images/bbq-seafood.webp",
      coverTheme: "linear-gradient(155deg, #d1eadc 0%, #eaf3e0 55%, #fcf4dc 100%)"
    },
    {
      id: "2026-10-qingdao",
      title: "红瓦绿树与血色晚霞：青岛四日游",
      subtitle: "信号山 · 天主教堂 · 八大关赶海 · 小麦岛 · 崂山",
      status: "visited",
      statusLabel: "已点亮",
      dateRange: "2026.10.06 — 2026.10.10",
      year: "2026",
      days: "4天3晚",
      regionTag: "SHANDONG · SEA",
      citiesLabel: "青岛",
      transport: "地铁 / 步行 / 打车",
      budget: "海鲜 & 地铁",
      summary: "剥皮皮虾、爬信号山、走陡坡吃小炒鸡；天主教堂拍大片、夜里摸黑赶海抓螃蟹；小麦岛看血红晚霞喝海鲜疙瘩汤，最后钻崂山弥天洞看山海。",
      url: "trips/2026-10-qingdao/index.html",
      coverImage: "trips/2026-10-qingdao/images/IMG20261008174534.webp",
      coverTheme: "linear-gradient(155deg, #dcedf5 0%, #eaf4f0 55%, #fbead6 100%)"
    },
    {
      id: "2027-new-year",
      title: "秦岭雪景与关中慢行",
      subtitle: "眉县 · 太白山 · 鳌山 & 西安夜游",
      status: "planned", // visited | planned
      statusLabel: "计划中",
      dateRange: "2026.12.31 — 2027.01.05",
      year: "2027",
      days: "6天5晚",
      regionTag: "SHAANXI · WINTER",
      citiesLabel: "宝鸡(眉县) · 西安",
      transport: "纯电自驾",
      budget: "约 ¥2,500/人",
      summary: "从杨陵南接站出发，走进眉县、太白山与鳌山雪场，1.3 一路向东返西安逛大唐不夜城。",
      url: "2027-new-year/index.html",
      coverTheme: "linear-gradient(155deg, #c2e5e8 0%, #dcf0e4 55%, #f5f3df 100%)"
    }
  ],

  /**
   * 市级点亮数据（精准到地级市/区县）
   * provinceName 必须与 china.json 中的省份全称一致，以便下钻市级地图
   * geoCityName 用于下钻到省内市级地图时高亮对应地级市（需与 DataV 市级 GeoJSON 的 name 一致）
   */
  cities: [
    {
      id: "weifang",
      name: "潍坊",
      geoCityName: "潍坊市",
      province: "山东省",
      coords: [119.161, 36.706],
      status: "visited",
      date: "2026.10.04 — 2026.10.06",
      title: "风筝博物馆 · 烤肉放题 & 白浪绿洲夕阳",
      desc: "吃牛肉火锅、逛风筝博物馆与泰华城，睡到十一点炫山竹猕猴桃烤肉自助，白浪绿洲蹬观光车拍棉花糖夕阳，人民公园散步后前往青岛。",
      tripId: "2026-10-weifang",
      coverImage: "trips/2026-10-weifang/images/bbq-seafood.webp",
      tags: ["已点亮", "白浪绿洲", "烤肉放题", "风筝博物馆"]
    },
    {
      id: "qingdao",
      name: "青岛",
      geoCityName: "青岛市",
      province: "山东省",
      coords: [120.382, 36.067],
      status: "visited",
      date: "2026.10.06 — 2026.10.10",
      title: "信号山陡坡 · 小麦岛晚霞 & 崂山弥天洞",
      desc: "信号山与栈桥吹海风、天主教堂买大海星、八大关摸黑赶海抓螃蟹、小麦岛看绝美血红晚霞喝海鲜疙瘩汤，最后地铁两小时去崂山钻弥天洞。",
      tripId: "2026-10-qingdao",
      coverImage: "trips/2026-10-qingdao/images/IMG20261008174534.webp",
      tags: ["已点亮", "小麦岛晚霞", "夜里赶海", "崂山弥天洞"]
    },
    {
      id: "baoji-meixian",
      name: "宝鸡 · 眉县",
      geoCityName: "宝鸡市",
      province: "陕西省",
      coords: [107.752, 34.272],
      status: "planned",
      date: "2026.12.31 — 2027.01.02",
      title: "太白山雪原 · 汤峪温泉 · 鳌山滑雪",
      desc: "元旦跨年第一站：县城吃农家暖锅与快充，登太白山天圆地方、泡汤峪温泉、去鳌山滑雪。",
      tripId: "2027-new-year",
      tags: ["太白山", "鳌山滑雪", "温泉"]
    },
    {
      id: "xian",
      name: "西安",
      geoCityName: "西安市",
      province: "陕西省",
      coords: [108.940, 34.341],
      status: "planned",
      date: "2027.01.03 — 2027.01.05",
      title: "关中东返 · 昆明池日落 & 大唐不夜城",
      desc: "顺路逛秦岭植物园、昆明池七夕公园看芦苇日落，晚上夜游大唐不夜城后回创新港。",
      tripId: "2027-new-year",
      tags: ["昆明池", "大唐不夜城", "自驾"]
    }
  ],

  provinceAdcodes: {
    "北京市": 110000, "天津市": 120000, "河北省": 130000, "山西省": 140000,
    "内蒙古自治区": 150000, "辽宁省": 210000, "吉林省": 220000, "黑龙江省": 230000,
    "上海市": 310000, "江苏省": 320000, "浙江省": 330000, "安徽省": 340000,
    "福建省": 350000, "江西省": 360000, "山东省": 370000, "河南省": 410000,
    "湖北省": 420000, "湖南省": 430000, "广东省": 440000, "广西壮族自治区": 450000,
    "海南省": 460000, "重庆市": 500000, "四川省": 510000, "贵州省": 520000,
    "云南省": 530000, "西藏自治区": 540000, "陕西省": 610000, "甘肃省": 620000,
    "青海省": 630000, "宁夏回族自治区": 640000, "新疆维吾尔自治区": 650000,
    "台湾省": 710000, "香港特别行政区": 810000, "澳门特别行政区": 820000
  }
};

/**
 * 在任意旅程页面渲染顶部的「快速切换旅程」下拉框与底部上一篇/下一篇导航
 */
window.initTravelQuickNav = function (currentTripId, travelRootPrefix) {
  const trips = window.TRAVEL_DATA.trips || [];
  const select = document.getElementById("quick-trip-select");
  if (select) {
    select.innerHTML = `<option value="">快速切换旅程 (${trips.length})</option>` +
      trips.map(t => {
        const prefix = t.status === "visited" ? "● " : "◎ ";
        const selected = t.id === currentTripId ? "selected" : "";
        return `<option value="${travelRootPrefix}${t.url}" ${selected}>${prefix}${t.title}（${t.citiesLabel}）</option>`;
      }).join("");
    select.addEventListener("change", function () {
      if (this.value) window.location.href = this.value;
    });
  }

  const pager = document.getElementById("trip-pager");
  if (pager && trips.length > 0) {
    const idx = trips.findIndex(t => t.id === currentTripId);
    const prev = idx > 0 ? trips[idx - 1] : null;
    const next = idx >= 0 && idx < trips.length - 1 ? trips[idx + 1] : null;
    pager.innerHTML = `
      <div>${prev ? `<a class="btn btn-ghost" href="${travelRootPrefix}${prev.url}">← 上一段：${prev.title}</a>` : `<a class="btn btn-ghost" href="${travelRootPrefix}index.html">← 返回旅途总览</a>`}</div>
      <div>${next ? `<a class="btn btn-primary" href="${travelRootPrefix}${next.url}">下一段：${next.title} →</a>` : `<a class="btn btn-ghost" href="${travelRootPrefix}index.html">回到地图首页 ↑</a>`}</div>
    `;
  }
};
