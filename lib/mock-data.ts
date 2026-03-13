import type { Trip, PublicGuideItem } from "./types";

export const MOCK_TRIPS: Trip[] = [
  {
    id: "t1",
    createdAt: "2025-03-10T10:00:00Z",
    request: {
      departure: "上海",
      destination: "杭州",
      days: 3,
      preferences: ["自然风光", "美食"],
    },
    status: "completed",
    visibility: "public",
    equipment: [
      "特斯拉随车充 / 充电转接头",
      "手机支架与车载充电线",
      "遮阳帘 / 天窗遮阳",
      "应急补胎 kit",
      "饮用水与轻便零食",
      "驾驶证、行驶证、身份证",
    ],
    totalDistanceKm: 360,
    estimatedElectricityCost: 85,
    estimatedFoodCost: 900,
    destinationGuide:
      "杭州以西湖闻名，建议环湖骑行或步行。灵隐寺、龙井村适合半日游，河坊街可体验小吃与手信。特斯拉超充分布在西湖文化广场、西溪等地，建议提前在 App 内规划充电点。",
    spots: [
      {
        id: "s1",
        type: "scenic",
        name: "西湖断桥",
        description: "白堤起点，经典打卡地，建议清晨或傍晚前往人少景美。",
        location: "杭州西湖区",
        order: 1,
        estimatedCost: 0,
        arrivedAt: "2025-03-10T14:30:00Z",
        actualCost: 0,
      },
      {
        id: "s2",
        type: "food",
        name: "楼外楼",
        description: "西湖醋鱼、东坡肉等杭帮菜名店，临湖景观位需提前预约。",
        location: "杭州西湖区孤山路",
        order: 2,
        estimatedCost: 350,
        arrivedAt: "2025-03-10T19:00:00Z",
        actualCost: 380,
      },
      {
        id: "s3",
        type: "scenic",
        name: "灵隐寺",
        description: "千年古刹，飞来峰造像与寺庙建筑值得细逛，建议预留 3 小时。",
        location: "杭州西湖区灵隐路",
        order: 3,
        estimatedCost: 75,
        arrivedAt: "2025-03-11T09:00:00Z",
        actualCost: 75,
      },
      {
        id: "s4",
        type: "food",
        name: "龙井草堂",
        description: "龙井村附近农家菜，茶香鸡、龙井虾仁地道。",
        location: "杭州西湖区龙井村",
        order: 4,
        estimatedCost: 280,
        actualCost: 260,
      },
    ],
  },
  {
    id: "t2",
    createdAt: "2025-03-12T08:00:00Z",
    request: {
      departure: "北京",
      destination: "北戴河",
      days: 2,
      preferences: ["海滨", "亲子"],
    },
    status: "ongoing",
    visibility: "private",
    equipment: [
      "随车充与充电转接头",
      "沙滩装备（帐篷、防晒）",
      "儿童安全座椅检查",
      "应急药品与饮用水",
    ],
    totalDistanceKm: 280,
    estimatedElectricityCost: 65,
    estimatedFoodCost: 600,
    destinationGuide:
      "北戴河海滨适合周末短途，老虎石、鸽子窝可看日出。特斯拉在秦皇岛有超充，建议在市区补电后再去海边。",
    spots: [
      {
        id: "s5",
        type: "scenic",
        name: "老虎石海上公园",
        description: "礁石与海滩，适合拍照与踏浪。",
        location: "北戴河区",
        order: 1,
        estimatedCost: 25,
        arrivedAt: "2025-03-12T12:00:00Z",
        actualCost: 25,
      },
      {
        id: "s6",
        type: "food",
        name: "深海渔港",
        description: "海鲜大排档，新鲜实惠。",
        location: "北戴河区",
        order: 2,
        estimatedCost: 200,
      },
    ],
  },
  {
    id: "t3",
    createdAt: "2025-03-13T09:00:00Z",
    request: {
      departure: "深圳",
      destination: "广州",
      days: 2,
      preferences: ["美食", "城市漫步"],
    },
    status: "draft",
    visibility: "private",
    equipment: [
      "随车充与转接头",
      "手机支架与充电线",
      "驾驶证与行驶证",
    ],
    totalDistanceKm: 140,
    estimatedElectricityCost: 35,
    estimatedFoodCost: 500,
    destinationGuide:
      "广州早茶、烧腊、糖水不可错过。可逛珠江新城、沙面、永庆坊，特斯拉超充覆盖主要商圈。",
    spots: [
      {
        id: "s7",
        type: "food",
        name: "陶陶居",
        description: "老字号早茶，虾饺、叉烧包必点。",
        location: "广州天河区",
        order: 1,
        estimatedCost: 150,
      },
      {
        id: "s8",
        type: "scenic",
        name: "永庆坊",
        description: "骑楼与文艺小店，适合下午逛。",
        location: "广州荔湾区",
        order: 2,
        estimatedCost: 0,
      },
    ],
  },
];

export const MOCK_PUBLIC_GUIDES: PublicGuideItem[] = [
  {
    id: "t1",
    title: "上海 → 杭州 3日游",
    departure: "上海",
    destination: "杭州",
    days: 3,
    createdAt: "2025-03-10T10:00:00Z",
    totalDistanceKm: 360,
    spotsCount: 4,
  },
  {
    id: "pg2",
    title: "成都 → 峨眉山 2日游",
    departure: "成都",
    destination: "峨眉山",
    days: 2,
    createdAt: "2025-03-08T08:00:00Z",
    totalDistanceKm: 160,
    spotsCount: 3,
  },
];

export function getTripById(id: string): Trip | undefined {
  return MOCK_TRIPS.find((t) => t.id === id);
}

export function getPublicGuides(): PublicGuideItem[] {
  const fromTrips = MOCK_TRIPS.filter(
    (t) => t.visibility === "public" && t.status === "completed"
  ).map((t) => ({
    id: t.id,
    title: `${t.request.departure} → ${t.request.destination} ${t.request.days}日游`,
    departure: t.request.departure,
    destination: t.request.destination,
    days: t.request.days,
    createdAt: t.createdAt,
    totalDistanceKm: t.totalDistanceKm,
    spotsCount: t.spots.length,
  }));
  const seen = new Set(fromTrips.map((g) => g.id));
  const extra = MOCK_PUBLIC_GUIDES.filter((g) => !seen.has(g.id));
  return [...fromTrips, ...extra].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}
