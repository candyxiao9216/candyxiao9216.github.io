export type Stop = { time: string; type: string; title: string; text: string };
export type Day = { date: string; title: string; pace: string; note: string; stops: Stop[]; feature?: { name: string; kicker: string; text: string; image: string; source: string; sourceUrl: string; badges: string[] } };
export type Trip = {
  slug: string; city: string; english: string; subtitle: string; price: string; flight: string; color: string; hero: string;
  verdict: string; highlights: string[]; flightOut: string; flightBack: string;
  hotels: { name: string; nights: string; room: string; price: string; detail: string; image: string; url: string }[];
  days: Day[]; budget: { name: string; value: string; share: number }[]; total: string; tips: string[];
};

const images = {
  gardens: "https://images.unsplash.com/photo-1555752197-1e2ec4b5f4e0?auto=format&fit=crop&w=1800&q=88",
  sentosa: "https://images.unsplash.com/photo-1700798544552-ec7f7244e3cd?auto=format&fit=crop&w=1800&q=86",
  jungle: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1800&q=86",
  sunset: "https://static.esquire.de/2048x1536/focal_1500x1500%3A1501x1501/images/2024-01/kota-kinabalu-1436614603.jpg",
  rasa: "https://cdn.audleytravel.com/1400/1001/60/16002299-aerial-view-at-dusk-shangrilas-rasa-ria-resort-and-spa.jpg",
  hyatt: "https://www.optionstheedge.com/sites/default/files/styles/banner/public/field/featured-image/2023/hyatt_centric_kota_kinabalu_-_rooftop_swimming_pool.jpg?itok=NMHBR-Hb",
  sofitel: "https://secretlifeoffatbacks.com/wp-content/uploads/2020/03/SofitelSingaporeSentosa2020-2.jpg",
};

export const trips: Trip[] = [
  {
    slug: "singapore", city: "新加坡", english: "SINGAPORE", subtitle: "城市里的雨林假期", price: "约 ¥55,500", flight: "直飞约 4 小时", color: "jade", hero: images.gardens,
    verdict: "动物体验最稳定、照顾宝宝最方便。两段酒店把雨林和海岛度假兼顾起来，雨天也有足够的室内备选。",
    highlights: ["动物体验 5/5", "宝宝便利 5/5", "度假松弛 4/5"],
    flightOut: "9/30 · ZH239｜深圳 08:15 → 新加坡 12:20",
    flightBack: "10/4 · ZH240｜新加坡 13:30 → 深圳 17:40",
    hotels: [
      { name: "Mandai Rainforest Resort", nights: "2 晚", room: "Family Sanctuary + Double Double", price: "约 ¥13,100", detail: "住在万态野生动物世界旁，抵达后不再奔波；雨林步道、泳池和动物园集中在一个区域。", image: images.jungle, url: "https://www.mandai.com/en/mandai-rainforest-resort.html" },
      { name: "Sofitel Singapore Sentosa", nights: "2 晚", room: "Luxury Garden Room", price: "约 ¥8,650", detail: "法式度假氛围、热带花园和海滩兼备，适合后半程彻底放慢。", image: images.sofitel, url: "https://all.accor.com/hotel/9474/index.en.shtml" },
    ],
    days: [
      { date: "9 月 30 日 · 星期三", title: "从深圳，走进雨林", pace: "轻松", note: "今天的原则：抵达后不再安排景点。", stops: [
        { time: "06:15", type: "出发", title: "深圳机场集合", text: "预留托运和带娃安检时间；婴儿车尽量申请登机口托运。" },
        { time: "08:15", type: "航班", title: "ZH239 深圳 → 新加坡", text: "12:20 抵达，飞行约 4 小时 05 分。起降时让宝宝喝奶或饮水缓解耳压。" },
        { time: "13:30", type: "入住", title: "前往 Mandai Rainforest Resort", text: "六座车约 30 分钟。办理入住、午餐、午睡，下午只在酒店花园和泳池活动。" },
        { time: "17:30", type: "慢时光", title: "树影晚餐与雨林入夜", text: "酒店用餐后早些休息，今晚不安排夜间动物园。" },
      ], feature: { name: "万态雨林", kicker: "入住即进入自然", text: "这片区域把新加坡动物园、河川生态园和雨林度假酒店连在一起。对带宝宝和长辈的家庭来说，最大的价值是减少车程与换乘。", image: images.jungle, source: "Unsplash", sourceUrl: "https://unsplash.com/", badges: ["婴儿车友好", "鸟类与热带植物", "步行量可控"] } },
      { date: "10 月 1 日 · 星期四", title: "和动物们说早安", pace: "舒缓", note: "动物园只逛半天，午睡优先。", stops: [
        { time: "08:00", type: "早餐", title: "酒店早餐", text: "早点出发避开午间高温，准备遮阳帽、水和宝宝零食。" },
        { time: "09:00", type: "动物", title: "新加坡动物园", text: "重点看红毛猩猩、亚洲象和热带雨林动物；多坐园内电车，不追求全部逛完。" },
        { time: "12:30", type: "休息", title: "回酒店午餐与午睡", text: "预留 3 小时完整休息，长辈也能恢复体力。" },
        { time: "16:00", type: "可选", title: "河川生态园", text: "宝宝状态好再去；否则留在酒店泳池和花园。" },
      ], feature: { name: "新加坡动物园", kicker: "开放式热带动物园", text: "园区以自然栖息地式展区著称，树荫多且有电车。建议只选 3–4 个家庭最感兴趣的动物区域。", image: images.jungle, source: "Mandai Wildlife Reserve", sourceUrl: "https://www.mandai.com/en/singapore-zoo.html", badges: ["3 岁以下免票", "可乘电车", "建议 3 小时"] } },
      { date: "10 月 2 日 · 星期五", title: "从雨林搬到海边", pace: "很轻松", note: "换酒店也是今天唯一的移动任务。", stops: [
        { time: "08:30", type: "慢早晨", title: "雨林早餐与散步", text: "不设闹钟式赶路，退房前再享受一次泳池或林间步道。" },
        { time: "11:00", type: "换酒店", title: "Mandai → Sentosa", text: "六座车约 40 分钟，直接前往索菲特寄存行李。" },
        { time: "13:00", type: "休息", title: "午餐、入住与午睡", text: "下午不跨岛，让宝宝和长辈适应新酒店。" },
        { time: "17:00", type: "海边", title: "Tanjong Beach 日落散步", text: "沙滩停留 60–90 分钟，回酒店用晚餐。" },
      ], feature: { name: "圣淘沙慢生活", kicker: "后半程只负责放松", text: "避开主题乐园式赶场，把圣淘沙当成一座海边花园：泳池、草坪、孔雀和傍晚海风，就是今天的全部。", image: images.sentosa, source: "Unsplash", sourceUrl: "https://unsplash.com/s/photos/sentosa-island", badges: ["沙滩玩水", "酒店孔雀", "午睡友好"] } },
      { date: "10 月 3 日 · 星期六", title: "云雾森林与花穹", pace: "适中", note: "唯一一个城市观光日，午后回酒店。", stops: [
        { time: "09:30", type: "出发", title: "前往滨海湾", text: "约车 25 分钟，错开通勤时间。" },
        { time: "10:00", type: "植物", title: "花穹 + 云雾林", text: "室内有空调、推车友好。看高山植物和室内瀑布，控制在 2 小时内。" },
        { time: "12:15", type: "午餐", title: "滨海湾简餐", text: "选择方便宝宝椅的餐厅，吃完直接回酒店。" },
        { time: "14:30", type: "度假", title: "午睡、泳池与自由时间", text: "其余时间不再加景点；父母可轮流 SPA。" },
      ], feature: { name: "Gardens by the Bay", kicker: "一座会呼吸的未来花园", text: "花穹展示不同气候带植物，云雾林以室内瀑布和山地植被为核心。下雨或炎热时尤其适合全家。", image: images.gardens, source: "Unsplash · Joe Green", sourceUrl: "https://unsplash.com/photos/iDWEN7erEAU", badges: ["室内避雨", "推车畅行", "建议 2 小时"] } },
      { date: "10 月 4 日 · 星期日", title: "在机场花园告别", pace: "轻松", note: "机场本身就是最后一个景点。", stops: [
        { time: "08:00", type: "早餐", title: "海岛最后的早晨", text: "早餐后在花园或海边短走，不再安排远处景点。" },
        { time: "10:30", type: "出发", title: "退房前往樟宜机场", text: "预留充足时间托运、安检和照顾宝宝。" },
        { time: "11:15", type: "花园", title: "星耀樟宜简短停留", text: "看雨漩涡、午餐；根据航站楼和排队情况灵活取舍。" },
        { time: "13:30", type: "返程", title: "ZH240 新加坡 → 深圳", text: "17:40 抵达深圳，结束 5 天 4 晚假期。" },
      ] },
    ],
    budget: [{ name: "往返机票", value: "¥20,000", share: 36 }, { name: "两段酒店", value: "¥21,750", share: 39 }, { name: "交通·门票·餐饮", value: "¥7,980", share: 14 }, { name: "保险·流量·预留", value: "¥5,800", share: 11 }], total: "约 ¥55,500",
    tips: ["中国普通护照可免签停留不超过 30 天；全员护照建议至少有 6 个月有效期。", "10 月可能有阵雨，把动物园安排在上午；花穹、云雾林可作为雨天主力。", "18 个月宝宝无需购买动物园和滨海湾花园儿童票，但酒店早餐与婴儿床政策需下单前确认。", "金额为 2026 年 8 月规划估算，不含购物与 SPA，国庆价格会实时变化。"],
  },
  {
    slug: "kota-kinabalu", city: "亚庇", english: "KOTA KINABALU", subtitle: "婆罗洲的雨林与落日", price: "约 ¥43,400", flight: "直飞约 3 小时", color: "sunset", hero: images.sunset,
    verdict: "更像真正的度假：前三晚住进自然保护区旁，行程以海滩、森林和午睡为中心；最后一晚进城，看本地生活。",
    highlights: ["度假松弛 5/5", "自然体验 5/5", "预算友好 5/5"],
    flightOut: "9/30 · 亚航｜深圳 13:40 → 亚庇 16:50",
    flightBack: "10/4 · AK1520｜亚庇 09:20 → 深圳 12:35",
    hotels: [
      { name: "Shangri-La Rasa Ria", nights: "3 晚", room: "Ocean Wing · 海景房", price: "约 ¥12,300", detail: "约 400 英亩自然环境、3 公里海滩和酒店自然保护区，是整趟旅程的核心。", image: images.rasa, url: "https://www.shangri-la.com/kotakinabalu/rasariaresort/" },
      { name: "Hyatt Centric Kota Kinabalu", nights: "1 晚", room: "海景房", price: "约 ¥3,030", detail: "最后一晚住进市中心，屋顶泳池看海，步行感受亚庇滨水生活。", image: images.hyatt, url: "https://www.hyatt.com/hyatt-centric/en-US/bkict-hyatt-centric-kota-kinabalu" },
    ],
    days: [
      { date: "9 月 30 日 · 星期三", title: "落地婆罗洲", pace: "轻松", note: "抵达即度假，今晚只吃饭和睡觉。", stops: [
        { time: "11:00", type: "集合", title: "深圳机场集合", text: "亚航为低成本航空，提前核对托运行李、座位和婴儿用品政策。" },
        { time: "13:40", type: "航班", title: "深圳 → 亚庇", text: "直飞约 3 小时 10 分，16:50 抵达。" },
        { time: "17:40", type: "接送", title: "前往 Rasa Ria", text: "酒店六座车约 45–60 分钟，建议预订儿童座椅。" },
        { time: "19:00", type: "入住", title: "海边晚餐，早点休息", text: "不追日落、不加活动，让宝宝和长辈先适应。" },
      ], feature: { name: "Shangri-La Rasa Ria", kicker: "海滩背后的热带森林", text: "度假村连接长海滩、花园和自然保护区。动物不是表演式展览，体验更接近在原生环境里寻找鸟类、昆虫和小型野生动物。", image: images.rasa, source: "Audley Travel", sourceUrl: "https://www.audleytravel.com/borneo/accommodation/shangrilas-rasa-ria-resort", badges: ["3 公里海滩", "自然保护区", "亲子活动丰富"] } },
      { date: "10 月 1 日 · 星期四", title: "在森林里醒来", pace: "舒缓", note: "上午亲近自然，下午完整留给午睡和泳池。", stops: [
        { time: "08:00", type: "早餐", title: "Ocean Wing 慢早餐", text: "先观察宝宝精神状态，再决定步道长度。" },
        { time: "09:30", type: "自然", title: "Discovery Centre 轻自然体验", text: "选择酒店最短、最平缓的自然讲解路线；遇雨立即改为室内活动。" },
        { time: "12:00", type: "午休", title: "午餐与长午睡", text: "13:00–15:30 不安排任何移动。" },
        { time: "16:00", type: "度假", title: "泳池、草坪与日落", text: "17:00 前到海边，宝宝玩沙，长辈就近坐着看日落。" },
      ], feature: { name: "Rasa Ria 自然保护区", kicker: "不赶路的自然课堂", text: "适合以轻量方式认识婆罗洲生态。婴儿车未必适合所有林间路段，建议带轻便背带并只参加低强度项目。", image: images.jungle, source: "Unsplash", sourceUrl: "https://unsplash.com/s/photos/borneo-rainforest", badges: ["鸟类观察", "需备背带", "雨后注意防滑"] } },
      { date: "10 月 2 日 · 星期五", title: "把一天交给海风", pace: "很轻松", note: "没有必去景点的一天。", stops: [
        { time: "08:30", type: "自由", title: "睡到自然醒", text: "早餐后沿花园散步，看看海边植物和晨间鸟类。" },
        { time: "10:30", type: "玩水", title: "泳池与浅滩", text: "避开正午暴晒，宝宝每次玩水时间不宜过长。" },
        { time: "13:00", type: "午休", title: "全家午睡", text: "父母可轮流预约 SPA，费用不计入基础预算。" },
        { time: "17:00", type: "日落", title: "婆罗洲落日与沙滩晚餐", text: "这是全程最值得留白的一晚。" },
      ], feature: { name: "达利特湾海滩", kicker: "今天不需要完成任务", text: "宽阔沙滩、浅色海面和日落是这里最奢侈的内容。对三代同行而言，没有车程的一天往往比多一个景点更珍贵。", image: images.sunset, source: "Esquire Germany", sourceUrl: "https://www.esquire.de/life/reisen/7-orte-schoenste-sonnenuntergang", badges: ["宝宝玩沙", "步行量极少", "日落约 17:50"] } },
      { date: "10 月 3 日 · 星期六", title: "从雨林回到小城", pace: "轻松", note: "只换一次酒店，下午感受本地生活。", stops: [
        { time: "08:00", type: "慢早晨", title: "最后一次海边早餐", text: "早餐后自由活动，11 点退房。" },
        { time: "11:15", type: "换酒店", title: "Rasa Ria → Hyatt Centric", text: "车程约 45 分钟；到店寄存行李后吃午餐。" },
        { time: "13:30", type: "休息", title: "入住与午睡", text: "等待房间期间不安排远距离活动。" },
        { time: "17:00", type: "城市", title: "屋顶泳池、滨水区与本地晚餐", text: "步行看海边日落，晚餐可选沙巴海鲜或肉骨茶。" },
      ], feature: { name: "Hyatt Centric 亚庇", kicker: "一晚刚刚好的城市感", text: "由隈研吾设计，屋顶泳池把海、岛屿与城市天际线放在同一画面里。这里适合作为返程前的轻量城市收尾。", image: images.hyatt, source: "Options, The Edge", sourceUrl: "https://www.optionstheedge.com/topic/travel/discover-best-sabah-kengo-kuma-designed-hyatt-centric-kota-kinabalu", badges: ["屋顶泳池", "市中心便利", "海景日落"] } },
      { date: "10 月 4 日 · 星期日", title: "赶一场清晨市集", pace: "较早起", note: "如全家疲惫，直接取消市集。", stops: [
        { time: "06:45", type: "可选", title: "加雅街周日市集", text: "只逛 30–40 分钟，买水果和本地小吃；下雨或宝宝未醒就跳过。" },
        { time: "07:40", type: "出发", title: "酒店 → 亚庇机场", text: "六座车约 20 分钟，提前完成线上值机。" },
        { time: "09:20", type: "返程", title: "AK1520 亚庇 → 深圳", text: "12:35 抵达深圳，下午即可回家休息。" },
      ] },
    ],
    budget: [{ name: "往返机票", value: "¥16,500", share: 38 }, { name: "两段酒店", value: "¥15,330", share: 35 }, { name: "交通·活动·餐饮", value: "¥6,750", share: 16 }, { name: "保险·流量·预留", value: "¥4,800", share: 11 }], total: "约 ¥43,400",
    tips: ["中国普通护照赴马来西亚可免签停留不超过 30 天；护照建议至少有 6 个月有效期。", "林间路线不保证全程适合婴儿车，带轻便背带；防蚊用品选择婴幼儿可用型号。", "10 月可能有阵雨，所有自然活动以酒店当日天气与安全建议为准。", "金额为 2026 年 8 月规划估算，不含购物与 SPA；亚航行李、选座和餐食需单独确认。"],
  },
];

export function getTrip(slug: string) { return trips.find((trip) => trip.slug === slug); }
