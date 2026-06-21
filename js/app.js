// ============================================================
//  APP - 入口文件
// ============================================================
(function () {
  'use strict';

  // ====== AI 立即发明按钮 ======
  document.getElementById('btnInvent').addEventListener('click', function () {
    var d = window.inventDish();
    if (d) window.renderResultStreaming(d);
  });

  // ====== 冰箱救星按钮（随机选食材 + 立即发明） ======
  document.getElementById('btnRandom').addEventListener('click', function () {
    window.selectedIds.clear();
    var all = window.ING_DB.ingredients;
    var count = 3 + Math.floor(Math.random() * 3);
    var shuffled = all.slice().sort(function () { return Math.random() - 0.5; });
    for (var i = 0; i < count; i++) {
      window.selectedIds.add(shuffled[i].id);
    }
    window.renderGrid();
    window.renderFridge();
    document.getElementById('btnInvent').disabled = false;
    var d = window.inventDish();
    if (d) window.renderResultStreaming(d);
    document.querySelector('.tab-btn[data-tab="invent"]').click();
  });

  // ====== 清空冰箱按钮 ======
  document.getElementById('btnClear').addEventListener('click', function () {
    window.selectedIds.clear();
    window.renderGrid();
    window.renderFridge();
    document.getElementById('btnInvent').disabled = true;
    document.getElementById('inventResult').innerHTML = '';
  });

  // ====== 初始化 ======
  window.renderCatFilters();
  window.renderGrid();
  window.renderFridge();
  window.updatePantryBar();
})();
