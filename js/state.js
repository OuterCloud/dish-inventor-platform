// ============================================================
//  STATE - 全局状态管理
// ============================================================
(function () {
  'use strict';

  // 共享全局状态
  window.selectedIds = new Set();
  window.savedRecipes = [];
  window.currentResult = null;
  window.activeCat = 'all';
  window.prefs = { mode: 'quick', flavors: new Set(), goal: 'none' };
  window.feedbackMap = {}; // dishId -> 'good'|'ok'|'bad'

  // ============================================================
  //  TABS - 标签页切换
  // ============================================================
  document.querySelectorAll('.tab-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.tab-btn').forEach(function (b) { b.classList.remove('active'); });
      document.querySelectorAll('.section').forEach(function (s) { s.classList.remove('active'); });
      btn.classList.add('active');
      document.getElementById(btn.dataset.tab).classList.add('active');
      if (btn.dataset.tab === 'saved') {
        window.renderSaved();
      }
    });
  });

  // ============================================================
  //  PREFERENCES - 偏好设置事件绑定
  // ============================================================

  // 做法模式切换
  document.querySelectorAll('#modeToggle .mode-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('#modeToggle .mode-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      window.prefs.mode = btn.dataset.mode;
    });
  });

  // 口味偏好 chip 切换
  document.querySelectorAll('.pref-chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      chip.classList.toggle('active');
      if (chip.classList.contains('active')) {
        window.prefs.flavors.add(chip.dataset.pref);
      } else {
        window.prefs.flavors.delete(chip.dataset.pref);
      }
    });
  });

  // 营养目标 chip 切换（单选）
  document.querySelectorAll('.goal-chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      document.querySelectorAll('.goal-chip').forEach(function (c) { c.classList.remove('active'); });
      chip.classList.add('active');
      window.prefs.goal = chip.dataset.goal;
    });
  });

  // 清空 chips 按钮（口味偏好 / 营养目标）
  document.querySelectorAll('.clear-chips-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = btn.dataset.target;
      if (target === 'flavors') {
        window.prefs.flavors.clear();
        document.querySelectorAll('.pref-chip').forEach(function (c) { c.classList.remove('active'); });
      } else if (target === 'goal') {
        window.prefs.goal = 'none';
        document.querySelectorAll('.goal-chip').forEach(function (c) { c.classList.remove('active'); });
        document.querySelector('.goal-chip[data-goal="none"]')?.classList.add('active');
      }
    });
  });
})();
