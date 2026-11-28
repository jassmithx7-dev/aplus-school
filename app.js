(function () {
  var KEY = "aplus-progress-v1";
  var state = {};
  try { state = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { state = {}; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function check(id, label, extraCls) {
    var row = el("label", "check" + (extraCls ? " " + extraCls : ""));
    var box = document.createElement("input");
    box.type = "checkbox";
    box.dataset.key = id;
    box.checked = !!state[id];
    box.addEventListener("change", function () {
      if (box.checked) state[id] = 1; else delete state[id];
      save(); update();
    });
    row.appendChild(box);
    row.appendChild(el("span", null, label));
    return row;
  }

  function videoCard(v, key) {
    var card = el("div", "video");
    var a = document.createElement("a");
    a.href = "https://www.youtube.com/watch?v=" + v.id;
    a.target = "_blank";
    a.rel = "noopener";
    var img = document.createElement("img");
    img.src = "https://i.ytimg.com/vi/" + v.id + "/mqdefault.jpg";
    img.alt = "";
    img.loading = "lazy";
    img.onerror = function () {
      var ph = el("span", "ph", "▶ Watch on YouTube");
      img.replaceWith(ph);
    };
    a.appendChild(img);
    a.appendChild(el("span", "vtitle", v.title));
    card.appendChild(a);
    card.appendChild(check(key, "Watched", "small"));
    return card;
  }

  var content = document.getElementById("content");
  var toc = document.getElementById("toc");

  window.CURRICULUM.forEach(function (wk) {
    var link = document.createElement("a");
    link.href = "#" + wk.id;
    link.textContent = wk.weeks;
    link.dataset.week = wk.id;
    toc.appendChild(link);

    var sec = el("section", "week");
    sec.id = wk.id;
    var head = el("div", "whead");
    head.appendChild(el("p", "eyebrow", wk.weeks + " · " + wk.dates));
    head.appendChild(el("h2", null, wk.title));
    head.appendChild(el("p", "goal", wk.goal));
    sec.appendChild(head);

    wk.sections.forEach(function (s, si) {
      var block = el("div", "topic");
      block.appendChild(el("h3", null, s.heading));
      var ul = el("ul");
      s.learn.forEach(function (t) { ul.appendChild(el("li", null, t)); });
      block.appendChild(ul);
      var grid = el("div", "videos");
      s.videos.forEach(function (v) { grid.appendChild(videoCard(v, wk.id + "-v-" + v.id)); });
      block.appendChild(grid);
      var more = document.createElement("a");
      more.className = "more";
      more.href = "https://www.youtube.com/results?search_query=" + encodeURIComponent(s.search);
      more.target = "_blank";
      more.rel = "noopener";
      more.textContent = "Find more on YouTube →";
      block.appendChild(more);
      sec.appendChild(block);
    });

    var doBox = el("div", "do");
    doBox.appendChild(el("h3", null, "Do this"));
    wk.tasks.forEach(function (t, i) { doBox.appendChild(check(wk.id + "-t-" + i, t)); });
    sec.appendChild(doBox);

    var st = el("div", "selftest");
    st.appendChild(el("h3", null, "Self-test"));
    st.appendChild(el("p", null, wk.selftest));
    if (wk.answer) {
      var det = el("details", "answer");
      det.appendChild(el("summary", null, "Show answer"));
      det.appendChild(el("div", "answer-body", wk.answer));
      st.appendChild(det);
    }
    st.appendChild(check(wk.id + "-st", "I can answer this without notes"));
    sec.appendChild(st);

    content.appendChild(sec);
  });

  var fin = el("section", "week final");
  fin.id = "final";
  fin.appendChild(el("h2", null, "Ready for day one"));
  fin.appendChild(el("p", "goal", "If you can do all of these without notes, you're ahead of most new hires."));
  window.FINAL_CHECK.forEach(function (t, i) { fin.appendChild(check("final-" + i, t)); });
  content.appendChild(fin);

  var res = el("section", "week");
  res.id = "resources";
  res.appendChild(el("h2", null, "Reference links"));
  var rl = el("ul");
  window.RESOURCES.forEach(function (r) {
    var li = el("li"); var a = document.createElement("a");
    a.href = r.url; a.target = "_blank"; a.rel = "noopener"; a.textContent = r.name;
    li.appendChild(a); rl.appendChild(li);
  });
  res.appendChild(rl);
  content.appendChild(res);

  ["final", "resources"].forEach(function (id) {
    var a = document.createElement("a");
    a.href = "#" + id;
    a.textContent = id === "final" ? "Day one" : "Links";
    toc.appendChild(a);
  });

  function update() {
    var boxes = document.querySelectorAll("input[type=checkbox]");
    var done = 0;
    boxes.forEach(function (b) { if (b.checked) done++; });
    var pct = boxes.length ? Math.round(done / boxes.length * 100) : 0;
    document.getElementById("barFill").style.width = pct + "%";
    document.getElementById("barText").textContent = pct + "% complete (" + done + "/" + boxes.length + ")";
    window.CURRICULUM.forEach(function (wk) {
      var wb = document.querySelectorAll("#" + wk.id + " input[type=checkbox]");
      var all = wb.length > 0;
      wb.forEach(function (b) { if (!b.checked) all = false; });
      var link = toc.querySelector('[data-week="' + wk.id + '"]');
      if (link) link.classList.toggle("done", all);
    });
  }

  document.getElementById("reset").addEventListener("click", function () {
    if (!confirm("Clear all checkboxes?")) return;
    state = {}; save();
    document.querySelectorAll("input[type=checkbox]").forEach(function (b) { b.checked = false; });
    update();
  });

  update();
})();
