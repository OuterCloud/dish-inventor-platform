// ============================================================
//  SAVED - 已保存菜谱模块
// ============================================================
(function () {
  'use strict';

  // ====== 收藏当前结果 ======
  function saveRecipe() {
    if (!window.currentResult) return;
    var exists = window.savedRecipes.find(function (r) { return r.id === window.currentResult.id; });
    if (exists) {
      alert('这道菜已经在菜谱本里了！');
      return;
    }
    window.savedRecipes.push({
      id: window.currentResult.id,
      name: window.currentResult.name,
      story: window.currentResult.story,
      style: window.currentResult.style,
      mode: window.currentResult.mode,
      time: window.currentResult.time,
      items: window.currentResult.items,
      bridge: window.currentResult.bridge,
      steps: window.currentResult.steps,
      nutri: window.currentResult.nutri,
      flavorTags: window.currentResult.flavorTags,
      created: window.currentResult.created,
      rating: window.feedbackMap[window.currentResult.id] || ''
    });
    alert('已收藏到「我的菜谱本」！');
  }

  // ====== 渲染已保存菜谱列表 ======
  function renderSaved() {
    var grid = document.getElementById('savedGrid');
    var empty = document.getElementById('savedEmpty');

    if (!window.savedRecipes.length) {
      grid.innerHTML = '';
      empty.style.display = 'block';
      return;
    }

    empty.style.display = 'none';

    var ratingLabel = { good: '👍 好吃', ok: '😐 一般', bad: '👎 难吃', '': '未评价' };
    var ratingColor = { good: '#5e7a4f', ok: '#d4a843', bad: '#c0532b', '': 'var(--muted)' };
    var modeLabel = { quick: '快手', normal: '标准', fancy: '精致' };

    grid.innerHTML = window.savedRecipes.map(function (r, idx) {
      return '<div class="saved-card" data-idx="' + idx + '">' +
        '<div class="saved-name">' + r.name + '</div>' +
        '<div class="saved-meta">' + r.style + ' · ' + (modeLabel[r.mode] || r.mode) + ' · ' + r.time + '分钟 · ' + r.created + '</div>' +
        '<div class="saved-ing">' + r.items.map(function (i) { return i.name; }).join('、') + '</div>' +
        '<div class="saved-rating" style="color:' + (ratingColor[r.rating] || 'var(--muted)') + '">' + (ratingLabel[r.rating] || '未评价') + '</div>' +
        '<div class="saved-actions">' +
          '<button data-action="view" data-idx="' + idx + '">查看详情</button>' +
          '<button data-action="del" data-idx="' + idx + '">删除</button>' +
        '</div>' +
      '</div>';
    }).join('');

    grid.querySelectorAll('.saved-card').forEach(function (card) {
      card.addEventListener('click', function (e) {
        var action = e.target.dataset.action;
        var idx = parseInt(e.target.dataset.idx);
        if (action === 'view') {
          window.renderResultStreaming(window.savedRecipes[idx]);
          document.querySelector('.tab-btn[data-tab="invent"]').click();
        } else if (action === 'del') {
          window.savedRecipes.splice(idx, 1);
          renderSaved();
        }
      });
    });
  }

  // ====== 清空全部已保存菜谱 ======
  document.getElementById('btnClearSaved').addEventListener('click', function () {
    if (!window.savedRecipes.length) return;
    if (confirm('确定要清空所有收藏的菜谱吗？')) {
      window.savedRecipes = [];
      renderSaved();
    }
  });

  // ====== 暴露到 window ======
  window.saveRecipe = saveRecipe;
  window.renderSaved = renderSaved;
})();
