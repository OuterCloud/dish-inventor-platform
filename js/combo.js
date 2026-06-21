// ============================================================
//  COMBO - 快速组合模块
// ============================================================
(function () {
  'use strict';

  var COMBO_RULES = {
    protein: {
      pick: [
        { cats: ['protein'], count: 1 },
        { cats: ['cruciferous', 'veggie'], count: 1 },
        { cats: ['spice'], count: 1 },
        { cats: ['protein', 'cruciferous', 'veggie', 'fungi', 'fat', 'spice'], count: 1 }
      ],
      goal: 'highp',
      label: '蛋白为主'
    },
    fiber: {
      pick: [
        { cats: ['cruciferous', 'veggie'], count: 2 },
        { cats: ['fungi'], count: 1 },
        { cats: ['fat'], count: 1 }
      ],
      goal: 'lowfat',
      label: '纤维为主'
    },
    carb: {
      pick: [
        { cats: ['carb'], count: 1 },
        { cats: ['carb', 'protein'], count: 1 },
        { cats: ['veggie', 'cruciferous'], count: 1 },
        { cats: ['spice'], count: 1 }
      ],
      goal: 'balanced',
      label: '碳水为主'
    }
  };

  function applyCombo(type) {
    var rule = COMBO_RULES[type];
    if (!rule) return;

    window.selectedIds.clear();
    var used = new Set();

    for (var g = 0; g < rule.pick.length; g++) {
      var group = rule.pick[g];
      var pool = window.ING_DB.ingredients.filter(function (i) {
        return group.cats.indexOf(i.category) !== -1 && !used.has(i.id);
      });
      var shuffled = pool.sort(function () { return Math.random() - 0.5; });
      for (var i = 0; i < group.count && i < shuffled.length; i++) {
        window.selectedIds.add(shuffled[i].id);
        used.add(shuffled[i].id);
      }
    }

    // 设置营养目标
    document.querySelectorAll('.goal-chip').forEach(function (c) { c.classList.remove('active'); });
    var goalChip = document.querySelector('.goal-chip[data-goal="' + rule.goal + '"]');
    if (goalChip) goalChip.classList.add('active');
    window.prefs.goal = rule.goal;

    window.renderGrid();
    window.renderFridge();
    window.updatePantryBar();
    document.getElementById('btnInvent').disabled = false;
  }

  // 绑定 combo-card 点击事件
  document.querySelectorAll('.combo-card').forEach(function (card) {
    card.addEventListener('click', function () {
      applyCombo(card.dataset.combo);
    });
  });

  // 暴露到 window 供其他模块使用
  window.COMBO_RULES = COMBO_RULES;
  window.applyCombo = applyCombo;
})();
