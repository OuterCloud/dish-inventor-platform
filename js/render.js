// ============================================================
//  RENDER - 渲染模块
// ============================================================
(function () {
  'use strict';

  // ====== 流式渲染结果卡片 ======
  function renderResultStreaming(dish) {
    window.currentResult = dish;
    var el = document.getElementById('inventResult');
    var mains = dish.items.filter(function (i) { return i.category !== 'spice'; });
    var spices = dish.items.filter(function (i) { return i.category === 'spice'; });
    var modeLabel = { quick: '快手版', normal: '标准版', fancy: '精致版' }[dish.mode];

    el.innerHTML =
      '<div class="result-card" id="resultCard">' +
        '<div class="dish-name" id="streamName"></div>' +
        '<div class="dish-story" id="streamStory"></div>' +
        '<div class="meta-row" id="streamMeta"></div>' +
        '<h4>主要食材</h4>' +
        '<div class="ing-list" id="streamIng"></div>' +
        '<div class="bridge-vis" id="streamBridge" style="display:none"></div>' +
        '<h4>做法</h4>' +
        '<ol class="steps" id="streamSteps"></ol>' +
        '<h4>营养估算</h4>' +
        '<div class="nutri-note" id="streamNutri"></div>' +
        '<div class="nutri-chart-wrap" id="nutriChart"></div>' +
        '<div class="feedback-row" id="streamFeedback" style="display:none"></div>' +
        '<div class="action-row" id="streamActions" style="display:none"></div>' +
      '</div>';

    // 流式输出菜名
    streamText('streamName', dish.name, 20);

    setTimeout(function () {
      // 流式输出故事
      streamText('streamStory', dish.story, 8);

      setTimeout(function () {
        // 元信息标签
        var metaHtml = [
          '<span class="meta-tag">' + dish.style + '</span>',
          '<span class="meta-tag">' + modeLabel + '</span>',
          '<span class="meta-tag">约 ' + dish.time + ' 分钟</span>',
          '<span class="meta-tag">' + (mains.length + spices.length) + ' 种食材</span>'
        ];
        dish.flavorTags.forEach(function (t) {
          metaHtml.push('<span class="meta-tag">' + t + '</span>');
        });
        document.getElementById('streamMeta').innerHTML = metaHtml.join('');

        // 食材列表
        var ingHtml = mains.map(function (i) {
          return '<span class="ing-chip main">' + window.ING_DB.categories[i.category].icon + ' ' + i.name + '</span>';
        }).join('');
        ingHtml += spices.map(function (i) {
          return '<span class="ing-chip spice">' + window.ING_DB.categories[i.category].icon + ' ' + i.name + '</span>';
        }).join('');
        document.getElementById('streamIng').innerHTML = ingHtml;

        // 风味桥接可视化
        renderBridgeVis(dish, mains);

        // 流式输出步骤
        streamSteps(dish.steps, function () {
          // 营养文字
          var nutriText = '热量 ≈ ' + dish.nutri.kcal + ' kcal · 蛋白质 ≈ ' + dish.nutri.p + 'g · 脂肪 ≈ ' + dish.nutri.f + 'g · 碳水 ≈ ' + dish.nutri.c + 'g · 纤维 ≈ ' + dish.nutri.fb + 'g';
          if (window.prefs.goal !== 'none') {
            var goalLabels = { balanced: '均衡', lowfat: '低脂', highp: '高蛋白', lowcarb: '低碳水' };
            nutriText += ' · [' + goalLabels[window.prefs.goal] + '模式]';
          }
          document.getElementById('streamNutri').textContent = nutriText;

          // 营养雷达图
          setTimeout(function () { renderNutriChart(dish.nutri); }, 50);

          // 反馈按钮
          renderFeedback(dish);

          // 操作按钮
          document.getElementById('streamActions').style.display = 'flex';
          document.getElementById('streamActions').innerHTML =
            '<button class="btn btn-primary btn-sm" id="btnSave">收藏这道菜</button>' +
            '<button class="btn btn-secondary btn-sm" id="btnAgain">再来一道</button>' +
            '<button class="btn btn-secondary btn-sm" id="btnShare">复制分享</button>';

          document.getElementById('btnSave').addEventListener('click', window.saveRecipe);
          document.getElementById('btnAgain').addEventListener('click', function () {
            var d = window.inventDish();
            if (d) renderResultStreaming(d);
          });
          document.getElementById('btnShare').addEventListener('click', function () {
            var t = '【' + dish.name + '】(' + modeLabel + ')\n' +
              dish.story + '\n\n' +
              '食材：' + dish.items.map(function (i) { return i.name; }).join('、') + '\n' +
              '风味桥接：' + dish.bridge.name + '\n\n' +
              '做法：\n' + dish.steps.map(function (s, i) { return (i + 1) + '. ' + s; }).join('\n') + '\n\n' +
              '营养：热量≈' + dish.nutri.kcal + 'kcal';
            navigator.clipboard.writeText(t).then(function () { alert('已复制到剪贴板！'); });
          });
        });
      }, 400);
    }, 300);
  }

  // ====== 流式输出文字 ======
  function streamText(elId, text, speed) {
    var el = document.getElementById(elId);
    if (!el) return;
    el.innerHTML = '';
    var i = 0;
    var iv = setInterval(function () {
      if (i < text.length) {
        el.textContent += text[i];
        i++;
      } else {
        clearInterval(iv);
      }
    }, speed);
  }

  // ====== 流式输出步骤 ======
  function streamSteps(steps, cb) {
    var el = document.getElementById('streamSteps');
    el.innerHTML = '';
    var idx = 0;
    var iv = setInterval(function () {
      if (idx < steps.length) {
        var li = document.createElement('li');
        li.textContent = steps[idx];
        li.style.opacity = '0';
        li.style.transition = 'opacity 0.3s';
        el.appendChild(li);
        requestAnimationFrame(function () { li.style.opacity = '1'; });
        idx++;
      } else {
        clearInterval(iv);
        if (cb) cb();
      }
    }, 350);
  }

  // ====== 风味桥接可视化 ======
  function renderBridgeVis(dish, mains) {
    var vis = document.getElementById('streamBridge');
    vis.style.display = 'block';
    var nodes = mains.slice(0, 2);
    var node0 = nodes[0];
    var node1 = nodes[1] || nodes[0];
    var cat0 = window.ING_DB.categories[node0.category];
    var cat1 = window.ING_DB.categories[node1.category];

    vis.innerHTML =
      '<h4>风味桥接可视化</h4>' +
      '<div class="bridge-flow">' +
        '<div class="bridge-node ing"><span class="b-icon">' + cat0.icon + '</span>' + node0.name + '<span class="b-flavor">' + node0.flavor[0] + '</span></div>' +
        '<span class="bridge-arrow">&#8594;</span>' +
        '<div class="bridge-node bridge-center"><span class="b-label">风味桥梁</span>' + dish.bridge.name + '</div>' +
        '<span class="bridge-arrow">&#8594;</span>' +
        '<div class="bridge-node ing"><span class="b-icon">' + cat1.icon + '</span>' + node1.name + '<span class="b-flavor">' + node1.flavor[0] + '</span></div>' +
        '<span class="bridge-arrow">&#8594;</span>' +
        '<div class="bridge-node result">「' + dish.name + '」</div>' +
      '</div>' +
      '<p style="font-size:0.78rem;color:var(--muted);margin-top:0.5rem">' + dish.bridge.pairing + '</p>';
  }

  // ====== 反馈按钮 ======
  function renderFeedback(dish) {
    var el = document.getElementById('streamFeedback');
    el.style.display = 'flex';
    var existing = window.feedbackMap[dish.id] || '';

    el.innerHTML =
      '<span>你觉得这道菜：</span>' +
      '<button class="fb-btn ' + (existing === 'good' ? 'active good' : '') + '" data-dish="' + dish.id + '" data-r="good">好吃</button>' +
      '<button class="fb-btn ' + (existing === 'ok' ? 'active ok' : '') + '" data-dish="' + dish.id + '" data-r="ok">一般</button>' +
      '<button class="fb-btn ' + (existing === 'bad' ? 'active bad' : '') + '" data-dish="' + dish.id + '" data-r="bad">难吃</button>';

    el.querySelectorAll('.fb-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        el.querySelectorAll('.fb-btn').forEach(function (b) {
          b.classList.remove('active', 'good', 'ok', 'bad');
        });
        btn.classList.add('active', btn.dataset.r);
        window.feedbackMap[dish.id] = btn.dataset.r;
        // 同步更新已保存的菜谱
        var saved = window.savedRecipes.find(function (r) { return r.id === dish.id; });
        if (saved) saved.rating = btn.dataset.r;
      });
    });
  }

  // ====== 营养雷达图 (ECharts) ======
  function renderNutriChart(n) {
    var dom = document.getElementById('nutriChart');
    if (!dom) return;
    var chart = echarts.init(dom, null, { renderer: 'svg' });
    var maxVal = Math.max(n.p, n.f, n.c, n.fb, 10);

    chart.setOption({
      animation: true,
      animationDuration: 800,
      tooltip: { trigger: 'item', appendToBody: true },
      radar: {
        indicator: [
          { name: '蛋白质', max: maxVal * 1.5 },
          { name: '脂肪', max: maxVal * 1.5 },
          { name: '碳水', max: maxVal * 1.5 },
          { name: '纤维', max: maxVal * 1.5 }
        ],
        shape: 'polygon',
        splitNumber: 4,
        axisName: { color: '#7a6a5a', fontSize: 12, fontFamily: 'Outfit' },
        splitLine: { lineStyle: { color: '#e2d6bf' } },
        splitArea: { show: true, areaStyle: { color: ['#faf6ef', '#f1e9d8'] } },
        axisLine: { lineStyle: { color: '#e2d6bf' } }
      },
      series: [{
        type: 'radar',
        data: [{
          value: [n.p, n.f, n.c, n.fb],
          name: '营养分布',
          areaStyle: { color: 'rgba(192,83,43,0.15)' },
          lineStyle: { color: '#c0532b', width: 2 },
          itemStyle: { color: '#c0532b' }
        }]
      }]
    });

    window.addEventListener('resize', function () { chart.resize(); });
  }

  // ====== 暴露到 window ======
  window.renderResultStreaming = renderResultStreaming;
  window.streamText = streamText;
  window.streamSteps = streamSteps;
  window.renderBridgeVis = renderBridgeVis;
  window.renderFeedback = renderFeedback;
  window.renderNutriChart = renderNutriChart;
})();
