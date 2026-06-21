// ============================================================
//  PANTRY - 食材库/冰箱模块
// ============================================================
(function () {
  'use strict';

  // ====== 渲染分类过滤器 ======
  function renderCatFilters() {
    var el = document.getElementById('catFilters');
    var h = '<span class="cat-filter active" data-cat="all">全部</span>';
    var cats = Object.entries(window.ING_DB.categories);
    for (var i = 0; i < cats.length; i++) {
      var k = cats[i][0], v = cats[i][1];
      h += '<span class="cat-filter" data-cat="' + k + '">' + v.icon + ' ' + v.name + '</span>';
    }
    el.innerHTML = h;

    el.querySelectorAll('.cat-filter').forEach(function (f) {
      f.addEventListener('click', function () {
        el.querySelectorAll('.cat-filter').forEach(function (x) { x.classList.remove('active'); });
        f.classList.add('active');
        window.activeCat = f.dataset.cat;
        window.renderGrid();
      });
    });
  }

  // ====== 渲染食材网格 ======
  function renderGrid() {
    var el = document.getElementById('ingGrid');
    var items = window.ING_DB.ingredients;
    if (window.activeCat !== 'all') {
      items = items.filter(function (i) { return i.category === window.activeCat; });
    }
    el.innerHTML = items.map(function (ing) {
      var cat = window.ING_DB.categories[ing.category];
      var sel = window.selectedIds.has(ing.id) ? 'selected' : '';
      return '<div class="ing-card ' + sel + '" data-id="' + ing.id + '">' +
        '<div class="check">&#10003;</div>' +
        '<div class="icon">' + cat.icon + '</div>' +
        '<div class="name">' + ing.name + '</div>' +
        '<div class="cat-tag">' + cat.name + '</div>' +
        '</div>';
    }).join('');

    el.querySelectorAll('.ing-card').forEach(function (c) {
      c.addEventListener('click', function () { toggleIngredient(c.dataset.id); });
      c.addEventListener('dblclick', function () { showDetail(c.dataset.id); });
    });
  }

  // ====== 切换食材选中状态 ======
  function toggleIngredient(id) {
    if (window.selectedIds.has(id)) {
      window.selectedIds.delete(id);
    } else {
      if (window.selectedIds.size >= 6) {
        alert('最多选 6 种食材');
        return;
      }
      window.selectedIds.add(id);
    }
    window.renderGrid();
    window.renderFridge();
    window.updatePantryBar();
    document.getElementById('btnInvent').disabled = window.selectedIds.size < 2;
  }

  // ====== 更新底部操作栏 ======
  function updatePantryBar() {
    var count = window.selectedIds.size;
    document.getElementById('pantryCount').innerHTML = '已选 <strong>' + count + '</strong> / 6 种';
    var hint = document.getElementById('pantryHint');
    var btn = document.getElementById('btnGoInvent');
    if (count === 0) {
      hint.textContent = '点选食材，至少选 2 种即可开始发明';
      hint.className = 'pantry-hint';
      btn.disabled = true;
    } else if (count === 1) {
      hint.textContent = '再选 1 种就可以发明了';
      hint.className = 'pantry-hint';
      btn.disabled = true;
    } else {
      hint.textContent = '已选 ' + count + ' 种食材，可以开始发明了！';
      hint.className = 'pantry-hint ready';
      btn.disabled = false;
    }
  }

  // ====== 随机挑选 N 种食材 ======
  function randomPick(n) {
    window.selectedIds.clear();
    var all = window.ING_DB.ingredients.slice().sort(function () { return Math.random() - 0.5; });
    for (var i = 0; i < n && i < all.length; i++) {
      window.selectedIds.add(all[i].id);
    }
    window.renderGrid();
    window.renderFridge();
    window.updatePantryBar();
    document.getElementById('btnInvent').disabled = false;
  }

  // ====== 跳转到 AI 发明页 ======
  function goToInvent() {
    document.querySelector('.tab-btn[data-tab="invent"]').click();
  }

  // ====== 渲染冰箱食材列表 ======
  function renderFridge() {
    var el = document.getElementById('fridgeItems');
    if (!window.selectedIds.size) {
      el.innerHTML = '<span class="fridge-empty">还没选食材，去「食材库」挑几个吧</span>';
      return;
    }
    el.innerHTML = window.ING_DB.ingredients
      .filter(function (i) { return window.selectedIds.has(i.id); })
      .map(function (i) {
        var cat = window.ING_DB.categories[i.category];
        return '<span class="fridge-item" data-id="' + i.id + '">' +
          cat.icon + ' ' + i.name +
          '<span class="x">&times;</span></span>';
      }).join('');

    el.querySelectorAll('.fridge-item .x').forEach(function (x) {
      x.addEventListener('click', function (e) {
        e.stopPropagation();
        toggleIngredient(x.parentElement.dataset.id);
      });
    });
    el.querySelectorAll('.fridge-item').forEach(function (i) {
      i.addEventListener('click', function () { showDetail(i.dataset.id); });
    });
  }

  // ====== 显示食材详情弹窗 ======
  function showDetail(id) {
    var ing = window.ING_DB.ingredients.find(function (i) { return i.id === id; });
    if (!ing) return;
    var cat = window.ING_DB.categories[ing.category];
    var n = ing.nutri;
    document.getElementById('modalContent').innerHTML =
      '<h3>' + cat.icon + ' ' + ing.name + '</h3>' +
      '<div class="detail-row"><strong>分类：</strong>' + cat.name + '</div>' +
      '<div class="detail-row"><strong>风味：</strong>' + ing.flavor.join('、') + '</div>' +
      '<div class="detail-row"><strong>推荐做法：</strong>' + ing.methods.join('、') + '</div>' +
      '<div class="detail-row"><strong>搭配建议：</strong>' + ing.pairing + '</div>' +
      '<div class="detail-row"><strong>营养（每100g）：</strong>热量 ' + n.kcal + 'kcal · 蛋白质 ' + n.p + 'g · 脂肪 ' + n.f + 'g · 碳水 ' + n.c + 'g · 纤维 ' + n.fb + 'g</div>';
    document.getElementById('modalOverlay').classList.add('show');
  }

  // ====== 弹窗事件 ======
  document.getElementById('modalClose').addEventListener('click', function () {
    document.getElementById('modalOverlay').classList.remove('show');
  });
  document.getElementById('modalOverlay').addEventListener('click', function (e) {
    if (e.target === document.getElementById('modalOverlay')) {
      document.getElementById('modalOverlay').classList.remove('show');
    }
  });

  // ====== 食材库底部栏事件绑定 ======
  document.querySelectorAll('.random-n-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      randomPick(parseInt(btn.dataset.n));
    });
  });
  document.getElementById('btnGoInvent').addEventListener('click', goToInvent);
  document.getElementById('btnClearPantry').addEventListener('click', function () {
    window.selectedIds.clear();
    window.renderGrid();
    window.renderFridge();
    window.updatePantryBar();
    document.getElementById('btnInvent').disabled = true;
  });

  // ====== 暴露到 window ======
  window.renderCatFilters = renderCatFilters;
  window.renderGrid = renderGrid;
  window.toggleIngredient = toggleIngredient;
  window.updatePantryBar = updatePantryBar;
  window.randomPick = randomPick;
  window.goToInvent = goToInvent;
  window.renderFridge = renderFridge;
  window.showDetail = showDetail;
})();
