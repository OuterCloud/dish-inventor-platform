// ============================================================
//  INVENT - AI 发明引擎
// ============================================================
(function () {
  'use strict';

  // ====== 常量 ======
  var DISH_NAMES = {
    protein:     ['碗', '煲', '饭', '锅', '盘', '塔', '卷', '饼', '一锅出'],
    carb:        ['粥', '碗', '饭', '塔', '饼', '一锅出'],
    cruciferous: ['碗', '沙拉', '塔', '盘', '一锅出'],
    veggie:      ['碗', '沙拉', '塔', '盘', '卷', '一锅出'],
    fungi:       ['煲', '汤', '碗', '盘', '一锅出'],
    fat:         ['碗', '塔', '沙拉', '酱'],
    spice:       ['风味', '香', '辣', '清新']
  };

  var STYLES = ['地中海风', '亚洲家常', '轻食碗', '一锅出', '日式简约', '墨西哥风', '北欧极简', '泰式酸辣'];
  var MODE_STEPS = { quick: [3, 5], normal: [4, 7], fancy: [6, 9] };
  var MODE_TIME = { quick: [8, 15], normal: [15, 25], fancy: [25, 40] };

  // ====== 发明菜品主函数 ======
  function inventDish() {
    var items = window.ING_DB.ingredients.filter(function (i) { return window.selectedIds.has(i.id); });
    if (items.length < 2) return null;

    // 统计各分类数量，找出主分类
    var catCount = {};
    items.forEach(function (i) { catCount[i.category] = (catCount[i.category] || 0) + 1; });
    var mainCat = Object.entries(catCount).sort(function (a, b) { return b[1] - a[1]; })[0][0];

    var style = STYLES[Math.floor(Math.random() * STYLES.length)];
    var spices = items.filter(function (i) { return i.category === 'spice'; });

    // 风味桥梁：优先用已选的调味剂，否则随机选一个
    var bridge;
    if (spices.length > 0) {
      bridge = spices[Math.floor(Math.random() * spices.length)];
    } else {
      var allSpices = window.ING_DB.ingredients.filter(function (i) { return i.category === 'spice'; });
      bridge = allSpices[Math.floor(Math.random() * allSpices.length)];
    }

    var mains = items.filter(function (i) { return i.category !== 'spice'; }).slice(0, 3);
    var suffixes = DISH_NAMES[mainCat] || ['碗'];
    var suffix = suffixes[Math.floor(Math.random() * suffixes.length)];
    var dishName = mains.map(function (i) { return i.name; }).join('') + suffix;

    // 生成故事
    var stories = [
      '这是一道为' + mains.map(function (i) { return i.name; }).join('、') + '的奇妙相遇而生的菜：' + bridge.name + '作为风味桥梁，把' + mains[0].name + '的' + mains[0].flavor[0] + '与' + (mains[1] ? mains[1].name : mains[0].name) + '的' + (mains[1] ? mains[1].flavor[0] : mains[0].flavor[0]) + '完美连接。',
      '灵感来自' + style + '的餐桌哲学：用最简单的食材，做出最有层次的味道。' + bridge.name + '是这道菜的灵魂。',
      '当' + mains[0].name + '遇上' + (mains[1] ? mains[1].name : mains[0].name) + '，再加上' + bridge.name + '的点睛，一道全新的' + style + '美味就此诞生。',
      '这是一道为「冰箱救星」时刻准备的菜：' + mains.map(function (i) { return i.name; }).join('、') + '的组合，在' + bridge.name + '的调和下焕发出意想不到的风味。'
    ];

    var steps = generateStepsV2(items, bridge, style);
    var nutri = calcNutri(items);

    var timeRange = MODE_TIME[window.prefs.mode];
    var time = timeRange[0] + Math.floor(Math.random() * (timeRange[1] - timeRange[0]));

    // 口味标签
    var flavorTags = [];
    if (window.prefs.flavors.has('spicy')) flavorTags.push('微辣');
    if (window.prefs.flavors.has('mild')) flavorTags.push('清淡');
    if (window.prefs.flavors.has('sour')) flavorTags.push('酸爽');
    if (window.prefs.flavors.has('sweet')) flavorTags.push('微甜');
    if (window.prefs.flavors.has('savory')) flavorTags.push('咸香');
    if (!flavorTags.length) flavorTags.push('家常');

    return {
      id: 'dish_' + Date.now(),
      name: dishName,
      story: stories[Math.floor(Math.random() * stories.length)],
      style: style,
      mode: window.prefs.mode,
      time: time,
      items: items,
      bridge: bridge,
      steps: steps,
      nutri: nutri,
      flavorTags: flavorTags,
      created: new Date().toLocaleDateString('zh-CN')
    };
  }

  // ====== 生成做法步骤 ======
  function generateStepsV2(items, bridge, style) {
    var mains = items.filter(function (i) { return i.category !== 'spice'; });
    var stepRange = MODE_STEPS[window.prefs.mode];
    var stepCount = stepRange[0] + Math.floor(Math.random() * (stepRange[1] - stepRange[0] + 1));
    var steps = [];

    steps.push('将' + mains.slice(0, 2).map(function (i) { return i.name; }).join('、') + '洗净、切好备用。');
    if (bridge) {
      steps.push(bridge.name + bridge.methods[0] + '，作为整道菜的风味基底。');
    }
    if (mains.length >= 2) {
      var m = mains[0].methods[Math.floor(Math.random() * mains[0].methods.length)];
      steps.push('热锅少油，先' + m + mains[0].name + '至表面微焦。');
      steps.push('加入' + mains[1].name + '一起翻炒，让两种食材的风味互相渗透。');
    }
    var others = mains.slice(2);
    if (others.length) {
      steps.push('放入' + others.map(function (i) { return i.name; }).join('、') + '，继续翻炒至断生。');
    }
    var extra = items.filter(function (i) { return i.category === 'spice' && i.id !== bridge.id; });
    if (extra.length) {
      steps.push('撒上' + extra.map(function (i) { return i.name; }).join('、') + '调味，翻匀。');
    }
    if (window.prefs.mode === 'fancy') {
      steps.push('调整摆盘，用新鲜香草点缀，提升视觉层次。');
    }
    steps.push('出锅装盘，趁热享用。');

    // 裁剪步骤数到目标范围
    while (steps.length > stepCount + 1) {
      steps.splice(Math.floor(Math.random() * steps.length) + 1, 1);
    }
    return steps;
  }

  // ====== 计算营养估算 ======
  function calcNutri(items) {
    var kcal = 0, p = 0, f = 0, c = 0, fb = 0;
    items.forEach(function (i) {
      var n = i.nutri;
      var r = 0.5 + Math.random() * 0.5;
      kcal += n.kcal * r;
      p += n.p * r;
      f += n.f * r;
      c += n.c * r;
      fb += n.fb * r;
    });
    // 应用营养目标调整
    if (window.prefs.goal === 'lowfat') f = Math.round(f * 0.6);
    if (window.prefs.goal === 'highp') p = Math.round(p * 1.3);
    if (window.prefs.goal === 'lowcarb') c = Math.round(c * 0.5);
    return {
      kcal: Math.round(kcal),
      p: Math.round(p),
      f: Math.round(f),
      c: Math.round(c),
      fb: Math.round(fb)
    };
  }

  // ====== 暴露到 window ======
  window.inventDish = inventDish;
  window.generateStepsV2 = generateStepsV2;
  window.calcNutri = calcNutri;
})();
