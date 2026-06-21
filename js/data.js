// ============================================================
//  DATA - 食材数据库
// ============================================================
window.ING_DB = {
  categories: {
    protein:     { name: "优质蛋白",   icon: "🥩", color: "var(--c-protein)" },
    carb:        { name: "复杂碳水",   icon: "🌾", color: "var(--c-carb)" },
    cruciferous: { name: "十字花科",   icon: "🥦", color: "var(--c-cruci)" },
    veggie:      { name: "嫩脆蔬菜",   icon: "🥒", color: "var(--c-veg)" },
    fungi:       { name: "深色真菌",   icon: "🍄", color: "var(--c-fungi)" },
    fat:         { name: "优质油脂/坚果", icon: "🥜", color: "var(--c-fat)" },
    spice:       { name: "天然调味剂", icon: "🌿", color: "var(--c-spice)" }
  },
  ingredients: [
    // ===== 优质蛋白 (p01-p10) =====
    { id: "p01", name: "鸡胸肉",   category: "protein", flavor: ["鲜", "咸", "甘"],       methods: ["煎", "烤", "白灼", "蒸"],   pairing: "配柠檬汁、迷迭香、黑胡椒去腥提香",           nutri: { kcal: 133, p: 24, f: 2,   c: 0,  fb: 0 } },
    { id: "p02", name: "虾仁",     category: "protein", flavor: ["鲜甜", "海洋"],         methods: ["白灼", "煎", "炒"],         pairing: "配大蒜、柠檬、橄榄油提鲜",                     nutri: { kcal: 99,  p: 21, f: 1,   c: 1,  fb: 0 } },
    { id: "p03", name: "三文鱼",   category: "protein", flavor: ["鲜", "脂香", "厚"],      methods: ["煎", "烤", "低温"],         pairing: "配柠檬、迷迭香、黑胡椒解腻",                   nutri: { kcal: 208, p: 20, f: 13,  c: 0,  fb: 0 } },
    { id: "p04", name: "鳕鱼",     category: "protein", flavor: ["清", "嫩", "鲜"],         methods: ["蒸", "煎", "烤"],           pairing: "配姜、葱、香菜衬清香",                         nutri: { kcal: 105, p: 23, f: 1,   c: 0,  fb: 0 } },
    { id: "p05", name: "瘦牛肉",   category: "protein", flavor: ["浓郁", "厚重"],          methods: ["煎", "炖", "炒"],           pairing: "配孜然、洋葱、黑胡椒增香",                     nutri: { kcal: 172, p: 26, f: 7,   c: 0,  fb: 0 } },
    { id: "p06", name: "豆腐",     category: "protein", flavor: ["温和", "豆香"],           methods: ["煎", "蒸", "煮"],           pairing: "配香菇、酱油、葱花百搭",                       nutri: { kcal: 76,  p: 8,  f: 4,   c: 2,  fb: 0.4 } },
    { id: "p07", name: "鸡蛋",     category: "protein", flavor: ["柔滑", "蛋香"],           methods: ["煎", "炒", "蒸", "煮"],     pairing: "几乎与所有食材搭配",                           nutri: { kcal: 143, p: 13, f: 10,  c: 1,  fb: 0 } },
    { id: "p08", name: "希腊酸奶", category: "protein", flavor: ["微酸", "浓厚", "奶香"],    methods: ["凉拌", "酱汁", "蘸料"],     pairing: "代替沙拉酱配蔬菜或谷物",                       nutri: { kcal: 59,  p: 10, f: 0.4, c: 3.6, fb: 0 } },
    { id: "p09", name: "鹰嘴豆",   category: "protein", flavor: ["坚果香", "糯"],           methods: ["煮", "烤", "泥"],           pairing: "配柠檬、孜然、橄榄油做地中海风",                 nutri: { kcal: 164, p: 9,  f: 2.6, c: 27, fb: 7.6 } },
    { id: "p10", name: "毛豆",     category: "protein", flavor: ["清甜", "豆香"],           methods: ["煮", "炒", "凉拌"],         pairing: "配蒜末、海盐做下酒菜",                         nutri: { kcal: 121, p: 11, f: 5,   c: 9,  fb: 4.2 } },

    // ===== 复杂碳水 (c01-c10) =====
    { id: "c01", name: "燕麦",     category: "carb", flavor: ["麦香", "糯"],             methods: ["煮", "烘焙"],               pairing: "配酸奶、坚果做早餐底",                         nutri: { kcal: 379, p: 13, f: 7,   c: 68, fb: 10 } },
    { id: "c02", name: "糙米",     category: "carb", flavor: ["米香", "嚼劲"],            methods: ["蒸", "煮"],                 pairing: "作为饭底吸收酱汁",                             nutri: { kcal: 362, p: 7,  f: 2.7, c: 76, fb: 3.4 } },
    { id: "c03", name: "红薯",     category: "carb", flavor: ["甜", "糯"],               methods: ["蒸", "烤", "煮"],           pairing: "配肉桂、希腊酸奶做甜咸碗",                     nutri: { kcal: 86,  p: 1.6, f: 0.1, c: 20, fb: 3 } },
    { id: "c04", name: "藜麦",     category: "carb", flavor: ["坚果香", "Q弹"],           methods: ["煮"],                      pairing: "做沙拉底，配柠檬汁清爽",                       nutri: { kcal: 368, p: 14, f: 6,   c: 64, fb: 7 } },
    { id: "c05", name: "玉米",     category: "carb", flavor: ["甜", "清香"],              methods: ["煮", "烤", "炒"],           pairing: "配黄油或黑胡椒香气倍增",                       nutri: { kcal: 86,  p: 3.3, f: 1.2, c: 19, fb: 2.7 } },
    { id: "c06", name: "全麦面包", category: "carb", flavor: ["麦香", "酥"],              methods: ["烤", "三明治"],             pairing: "作为碗底吸汁，做早午餐",                       nutri: { kcal: 247, p: 13, f: 3.4, c: 41, fb: 7 } },
    { id: "c07", name: "黑豆",     category: "carb", flavor: ["豆香", "厚重"],            methods: ["煮", "炖", "泥"],           pairing: "配孜然、辣椒做墨西哥风",                       nutri: { kcal: 341, p: 21, f: 1.5, c: 62, fb: 15 } },
    { id: "c08", name: "红豆",     category: "carb", flavor: ["甜糯"],                     methods: ["煮", "炖", "泥"],           pairing: "做粥或与小米合作",                             nutri: { kcal: 329, p: 20, f: 0.6, c: 63, fb: 7.7 } },
    { id: "c09", name: "小米",     category: "carb", flavor: ["米香", "清"],              methods: ["煮", "蒸"],                 pairing: "做粥或碗底，配南瓜更甜",                       nutri: { kcal: 361, p: 9,  f: 3.1, c: 75, fb: 3.4 } },
    { id: "c10", name: "荞麦面",   category: "carb", flavor: ["麦香", "凉爽"],             methods: ["煮", "凉拌"],               pairing: "配芝麻酱、黄瓜做日式冷面",                     nutri: { kcal: 343, p: 13, f: 3.4, c: 72, fb: 10 } },

    // ===== 十字花科 (v01-v06) =====
    { id: "v01", name: "西蓝花",   category: "cruciferous", flavor: ["微苦", "清甜"],     methods: ["焯", "烤", "炒"],           pairing: "配大蒜、橄榄油中和苦味",                       nutri: { kcal: 34,  p: 2.8, f: 0.4, c: 7,  fb: 2.6 } },
    { id: "v02", name: "花菜",     category: "cruciferous", flavor: ["温和", "清香"],      methods: ["炒", "烤", "蒸"],           pairing: "配黑胡椒、孜然、橄榄油烤香",                   nutri: { kcal: 25,  p: 1.9, f: 0.3, c: 5,  fb: 2 } },
    { id: "v03", name: "羽衣甘蓝", category: "cruciferous", flavor: ["微苦", "脆"],        methods: ["凉拌", "烤", "炒"],         pairing: "配橄榄油、柠檬做沙拉",                         nutri: { kcal: 49,  p: 4.3, f: 0.9, c: 9,  fb: 3.6 } },
    { id: "v04", name: "抱子甘蓝", category: "cruciferous", flavor: ["微苦", "坚果香"],   methods: ["烤", "炒"],                 pairing: "对半切烤，配蒜末和盐",                         nutri: { kcal: 43,  p: 3.4, f: 0.3, c: 9,  fb: 3.8 } },
    { id: "v05", name: "紫甘蓝",   category: "cruciferous", flavor: ["脆", "清甜"],        methods: ["凉拌", "炒"],               pairing: "配苹果醋做酸甜凉拌",                         nutri: { kcal: 31,  p: 1.4, f: 0.2, c: 7,  fb: 2.1 } },
    { id: "v06", name: "小白菜",   category: "cruciferous", flavor: ["清甜", "水嫩"],      methods: ["炒", "煮", "汤"],           pairing: "配蒜末、虾米清炒",                             nutri: { kcal: 13,  p: 1.5, f: 0.2, c: 2.2, fb: 1 } },

    // ===== 嫩脆蔬菜 (g01-g08) =====
    { id: "g01", name: "芦笋",     category: "veggie", flavor: ["清香", "脆"],             methods: ["炒", "烤", "焯"],           pairing: "配虾仁、柠檬汁做地中海风",                     nutri: { kcal: 20,  p: 2.2, f: 0.1, c: 4,  fb: 2.1 } },
    { id: "g02", name: "西葫芦",   category: "veggie", flavor: ["清淡", "水嫩"],           methods: ["煎", "烤", "炒"],           pairing: "切片煎香，撒罗勒和盐",                         nutri: { kcal: 17,  p: 1.2, f: 0.3, c: 3.1, fb: 1 } },
    { id: "g03", name: "秋葵",     category: "veggie", flavor: ["清", "略黏"],             methods: ["焯", "烤", "凉拌"],         pairing: "焯后配酱油、芥末做凉拌",                       nutri: { kcal: 33,  p: 1.9, f: 0.2, c: 7,  fb: 3.2 } },
    { id: "g04", name: "彩椒",     category: "veggie", flavor: ["清甜", "脆"],             methods: ["炒", "烤", "凉拌"],         pairing: "配橄榄油、罗勒做地中海拌",                     nutri: { kcal: 31,  p: 1,   f: 0.3, c: 6,  fb: 2.1 } },
    { id: "g05", name: "生菜",     category: "veggie", flavor: ["脆", "清甜"],             methods: ["生食", "凉拌"],             pairing: "做沙拉底或包菜",                               nutri: { kcal: 15,  p: 1.4, f: 0.2, c: 2.9, fb: 1.3 } },
    { id: "g06", name: "黄瓜",     category: "veggie", flavor: ["清爽", "水分"],            methods: ["凉拌", "生食", "汤"],       pairing: "配酸奶、薄荷做希腊风",                         nutri: { kcal: 15,  p: 0.7, f: 0.1, c: 3.6, fb: 0.5 } },
    { id: "g07", name: "芹菜",     category: "veggie", flavor: ["香", "脆"],               methods: ["炒", "凉拌", "汤"],         pairing: "配豆腐干、花生米清炒",                         nutri: { kcal: 16,  p: 0.7, f: 0.2, c: 3,  fb: 1.6 } },
    { id: "g08", name: "豆芽",     category: "veggie", flavor: ["脆", "清甜"],             methods: ["炒", "凉拌"],               pairing: "配蒜末、辣椒急火快炒",                         nutri: { kcal: 30,  p: 3,   f: 0.2, c: 5.9, fb: 1.8 } },

    // ===== 深色真菌 (f01-f06) =====
    { id: "f01", name: "香菇",     category: "fungi", flavor: ["浓鲜", "木质"],            methods: ["炒", "炖", "汤"],           pairing: "配豆腐、青菜煮汤极鲜",                         nutri: { kcal: 34,  p: 2.2, f: 0.5, c: 7,  fb: 2.5 } },
    { id: "f02", name: "白玉菇",   category: "fungi", flavor: ["清鲜", "脆"],             methods: ["炒", "汤", "凉拌"],         pairing: "配青菜、瘦肉清炒",                             nutri: { kcal: 22,  p: 2.7, f: 0.3, c: 3.3, fb: 1.5 } },
    { id: "f03", name: "口蘑",     category: "fungi", flavor: ["奶香", "厚"],              methods: ["煎", "烤", "炒"],           pairing: "配黄油、黑胡椒做西式蘑菇",                     nutri: { kcal: 22,  p: 3.1, f: 0.3, c: 3.3, fb: 1 } },
    { id: "f04", name: "黑木耳",   category: "fungi", flavor: ["清", "嚼劲"],              methods: ["凉拌", "炒", "汤"],         pairing: "泡发后配醋、蒜做凉拌",                         nutri: { kcal: 25,  p: 1.5, f: 0.2, c: 6,  fb: 7 } },
    { id: "f05", name: "猴头菇",   category: "fungi", flavor: ["温和", "肉感"],            methods: ["煎", "炖", "炒"],           pairing: "撕成块煎香，模拟肉感",                         nutri: { kcal: 24,  p: 2,   f: 0.2, c: 5,  fb: 2 } },
    { id: "f06", name: "平菇",     category: "fungi", flavor: ["鲜", "软嫩"],             methods: ["炒", "汤", "煎"],           pairing: "撕条快炒，配青椒",                             nutri: { kcal: 33,  p: 3.3, f: 0.4, c: 6,  fb: 2.3 } },

    // ===== 优质油脂/坚果 (o01-o08) =====
    { id: "o01", name: "牛油果",   category: "fat", flavor: ["奶油", "醇厚"],             methods: ["生食", "泥", "拌"],         pairing: "配柠檬、海盐做酱泥",                           nutri: { kcal: 160, p: 2,   f: 15,  c: 9,  fb: 7 } },
    { id: "o02", name: "核桃",     category: "fat", flavor: ["坚果香", "脆"],             methods: ["生食", "烤", "碾碎"],       pairing: "撒在沙拉/燕麦上增脆",                           nutri: { kcal: 654, p: 15,  f: 65,  c: 14, fb: 7 } },
    { id: "o03", name: "杏仁",     category: "fat", flavor: ["微甜", "坚果香"],           methods: ["生食", "烤", "碾碎"],       pairing: "切片烤香撒沙拉",                               nutri: { kcal: 579, p: 21,  f: 50,  c: 22, fb: 12.5 } },
    { id: "o04", name: "腰果",     category: "fat", flavor: ["奶香", "脆"],               methods: ["炒", "酱"],                 pairing: "配鸡肉炒，做亚洲风味",                         nutri: { kcal: 553, p: 18,  f: 44,  c: 30, fb: 3.3 } },
    { id: "o05", name: "奇亚籽",   category: "fat", flavor: ["微微膨胀感"],               methods: ["浸泡", "撒"],               pairing: "泡牛奶或酸奶做布丁",                           nutri: { kcal: 486, p: 17,  f: 31,  c: 42, fb: 34 } },
    { id: "o06", name: "亚麻籽",   category: "fat", flavor: ["坚果", "微苦"],             methods: ["碾碎", "撒"],               pairing: "碾碎拌入燕麦或酸奶",                           nutri: { kcal: 534, p: 18,  f: 42,  c: 29, fb: 27 } },
    { id: "o07", name: "橄榄油",   category: "fat", flavor: ["果香", "微辛"],             methods: ["凉拌", "低温煎"],           pairing: "沙拉、酱汁的灵魂",                             nutri: { kcal: 884, p: 0,   f: 100, c: 0,  fb: 0 } },
    { id: "o08", name: "南瓜子",   category: "fat", flavor: ["香脆", "微甜"],             methods: ["生食", "烤", "碾碎"],       pairing: "撒沙拉/谷物碗增脆",                           nutri: { kcal: 559, p: 30,  f: 49,  c: 11, fb: 6 } },

    // ===== 天然调味剂 (s01-s12) =====
    { id: "s01", name: "大蒜",     category: "spice", flavor: ["辛香"],                   methods: ["爆香", "蒜末", "蒜泥"],     pairing: "几乎所有热菜起锅前必备",                       nutri: { kcal: 149, p: 6,   f: 0.5, c: 33, fb: 2 } },
    { id: "s02", name: "姜",       category: "spice", flavor: ["辛", "暖"],               methods: ["爆香", "汤底", "泥"],       pairing: "鱼虾、肉类去腥",                               nutri: { kcal: 80,  p: 1.8, f: 0.8, c: 18, fb: 2 } },
    { id: "s03", name: "洋葱",     category: "spice", flavor: ["甜", "辛"],               methods: ["炒", "烤", "凉拌"],         pairing: "煎到焦糖化是西餐风味基底",                     nutri: { kcal: 40,  p: 1.1, f: 0.1, c: 9.3, fb: 1.7 } },
    { id: "s04", name: "柠檬",     category: "spice", flavor: ["酸", "清香"],              methods: ["挤汁", "皮屑"],             pairing: "提鲜解腻，连接肉与蔬菜",                       nutri: { kcal: 29,  p: 1.1, f: 0.3, c: 9,  fb: 2.8 } },
    { id: "s05", name: "迷迭香",   category: "spice", flavor: ["针叶", "松木"],           methods: ["烤", "煎", "炖"],           pairing: "配鸡肉、土豆、橄榄油",                         nutri: { kcal: 131, p: 3.3, f: 5.9, c: 21, fb: 14 } },
    { id: "s06", name: "罗勒",     category: "spice", flavor: ["甜香", "清新"],            methods: ["生撒", "酱"],               pairing: "番茄+罗勒=经典意式",                           nutri: { kcal: 23,  p: 3.2, f: 0.6, c: 2.7, fb: 1.6 } },
    { id: "s07", name: "孜然",     category: "spice", flavor: ["浓郁", "烟熏"],            methods: ["烤", "炒"],                 pairing: "配牛羊肉、鹰嘴豆",                             nutri: { kcal: 375, p: 18,  f: 22,  c: 44, fb: 11 } },
    { id: "s08", name: "肉桂",     category: "spice", flavor: ["甜辛", "暖"],             methods: ["撒", "煮"],                 pairing: "配红薯/燕麦带出甜感",                           nutri: { kcal: 247, p: 4,   f: 1.2, c: 81, fb: 53 } },
    { id: "s09", name: "黑胡椒",   category: "spice", flavor: ["辛", "木香"],             methods: ["撒", "研磨"],               pairing: "提味万能，几乎不出错",                         nutri: { kcal: 251, p: 10,  f: 3.3, c: 64, fb: 25 } },
    { id: "s10", name: "薄荷",     category: "spice", flavor: ["凉", "清新"],             methods: ["生撒", "泡"],               pairing: "配酸奶、黄瓜做希腊风",                         nutri: { kcal: 70,  p: 3.8, f: 0.9, c: 15, fb: 8 } },
    { id: "s11", name: "百里香",   category: "spice", flavor: ["微辛", "草香"],            methods: ["炖", "烤"],                 pairing: "配鸡肉、蘑菇、土豆",                           nutri: { kcal: 101, p: 5.6, f: 1.7, c: 24, fb: 14 } },
    { id: "s12", name: "香菜",     category: "spice", flavor: ["清香", "辛"],              methods: ["生撒", "拌"],               pairing: "亚洲风味的画龙点睛",                           nutri: { kcal: 23,  p: 2.1, f: 0.5, c: 3.7, fb: 2.8 } }
  ]
};
