(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const editor = $("editor"), gutter = $("gutter"), consoleEl = $("console");
  const runBtn = $("run"), stopBtn = $("stop"), badge = $("status-badge");
  const search = $("search"), list = $("lesson-list"), panel = $("lesson-panel");
  const stdinEl = $("stdin"), autorun = $("autorun"), cursorInfo = $("cursor");

  const KEY_CODE = "pyplay.editor";
  const KEY_LESSON = "pyplay.lesson";

  let worker = null, ready = false, running = false, booted = false;
  let currentId = null, autoTimer = null;

  /* ---------- status ---------- */
  function setBadge(text, cls) {
    badge.textContent = text;
    badge.className = "badge " + cls;
  }
  function setButtons() {
    runBtn.disabled = !ready || running;
    stopBtn.disabled = !running;
  }

  /* ---------- worker ---------- */
  function spawn() {
    worker = new Worker("js/worker.js");
    worker.onmessage = onWorker;
    worker.onerror = () => { setBadge("Gagal memuat", "badge-err"); };
    worker.postMessage({ type: "boot" });
  }

  function onWorker(e) {
    const m = e.data;
    switch (m.type) {
      case "ready":
        ready = true; booted = true;
        setBadge("Siap dijalankan", "badge-ok");
        setButtons();
        break;
      case "bootfail":
        setBadge("Runtime gagal dimuat", "badge-err");
        write("err", "Gagal memuat Python runtime.\n" + m.data);
        break;
      case "stdout":
        write("out", m.data);
        break;
      case "stderr":
        write("err", m.data);
        break;
      case "error":
        showError(m.data);
        break;
      case "done":
        finish(true);
        break;
    }
  }

  function boot() {
    setBadge("Memuat runtime…", "badge-load");
    write("sys", "Menyiapkan Python runtime (sekali saja, lalu di-cache)…");
    spawn();
  }

  /* ---------- console ---------- */
  function write(cls, text) {
    const hint = consoleEl.querySelector(".console-hint");
    if (hint) hint.remove();
    const span = document.createElement("span");
    span.className = cls;
    span.textContent = text;
    consoleEl.appendChild(span);
    consoleEl.scrollTop = consoleEl.scrollHeight;
  }

  function clearConsole() {
    consoleEl.textContent = "";
  }

  function showError(tb) {
    write("trace", tb.endsWith("\n") ? tb : tb + "\n");
    const matches = [...tb.matchAll(/line (\d+)/g)];
    if (matches.length) {
      const line = Number(matches[matches.length - 1][1]);
      markLine(line);
      scrollToLine(line);
    }
    finish(false);
  }

  function finish(ok) {
    running = false;
    setButtons();
    if (ok) {
      const d = document.createElement("div");
      d.className = "exit-ok";
      d.textContent = "✓ Selesai tanpa error";
      consoleEl.appendChild(d);
      consoleEl.scrollTop = consoleEl.scrollHeight;
    }
  }

  /* ---------- run / stop ---------- */
  function run() {
    if (!ready || running) return;
    running = true;
    setButtons();
    clearConsole();
    clearMarks();
    const stdin = stdinEl.value.length ? stdinEl.value.split("\n") : [];
    worker.postMessage({ type: "run", code: editor.value, stdin });
  }

  function stop() {
    if (!running) return;
    worker.terminate();
    running = false;
    ready = false;
    setButtons();
    write("sys", "⏹ Eksekusi dihentikan. Menyiapkan ulang runtime…");
    setBadge("Memuat ulang…", "badge-load");
    spawn();
  }

  /* ---------- gutter ---------- */
  function renderGutter() {
    const count = editor.value.split("\n").length;
    let html = "";
    for (let i = 1; i <= count; i++) html += i + "\n";
    gutter.innerHTML = "";
    gutter.textContent = html;
    gutter.scrollTop = editor.scrollTop;
  }

  function clearMarks() {
    gutter.querySelectorAll(".errline").forEach((n) => n.classList.remove("errline"));
  }

  function markLine(n) {
    renderGutter();
    const lines = gutter.textContent.split("\n");
    gutter.innerHTML = "";
    lines.forEach((t, i) => {
      const span = document.createElement("span");
      span.textContent = t || " ";
      if (i + 1 === n) span.className = "errline";
      gutter.appendChild(span);
      gutter.appendChild(document.createTextNode("\n"));
    });
  }

  function scrollToLine(n) {
    const lh = 20.15;
    const target = (n - 1) * lh;
    editor.scrollTop = Math.max(0, target - editor.clientHeight / 3);
    gutter.scrollTop = editor.scrollTop;
  }

  function updateCursor() {
    const upto = editor.value.slice(0, editor.selectionStart);
    const lines = upto.split("\n");
    cursorInfo.textContent = `baris ${lines.length}, kolom ${lines[lines.length - 1].length + 1}`;
  }

  /* ---------- sidebar ---------- */
  function renderList(filter = "") {
    const q = filter.trim().toLowerCase();
    list.innerHTML = "";
    const cats = [...new Set(LESSONS.map((l) => l.cat))];
    cats.forEach((cat) => {
      const items = LESSONS.filter(
        (l) => l.cat === cat &&
          (!q || l.title.toLowerCase().includes(q) || l.desc.toLowerCase().includes(q))
      );
      if (!items.length) return;
      const h = document.createElement("div");
      h.className = "cat";
      h.textContent = cat;
      list.appendChild(h);
      items.forEach((l) => {
        const b = document.createElement("button");
        b.className = "lesson-link" + (l.id === currentId ? " active" : "");
        b.textContent = l.title;
        b.onclick = () => openLesson(l.id);
        list.appendChild(b);
      });
    });
    if (!list.children.length) {
      const p = document.createElement("p");
      p.className = "placeholder";
      p.style.padding = "10px";
      p.textContent = "Tidak ada materi cocok.";
      list.appendChild(p);
    }
  }

  /* ---------- lesson panel ---------- */
  function openLesson(id) {
    const l = LESSONS.find((x) => x.id === id);
    if (!l) return;
    currentId = id;
    localStorage.setItem(KEY_LESSON, id);
    renderList(search.value);

    panel.innerHTML = "";
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = l.cat;
    const h2 = document.createElement("h2");
    h2.textContent = l.title;
    const body = document.createElement("div");
    body.innerHTML = l.desc;

    const pre = document.createElement("pre");
    pre.textContent = l.code;

    const btn = document.createElement("button");
    btn.className = "try";
    btn.textContent = "Coba di editor";
    btn.onclick = () => {
      editor.value = l.code;
      renderGutter();
      save();
      clearConsole();
      clearMarks();
      editor.focus();
    };

    panel.append(chip, h2, body, pre, btn);
  }

  /* ---------- persistence ---------- */
  function save() {
    try { localStorage.setItem(KEY_CODE, editor.value); } catch (e) {}
  }

  /* ---------- events ---------- */
  editor.addEventListener("input", () => {
    renderGutter();
    updateCursor();
    save();
    clearMarks();
    if (autorun.checked) {
      clearTimeout(autoTimer);
      autoTimer = setTimeout(run, 1200);
    }
  });

  editor.addEventListener("scroll", () => { gutter.scrollTop = editor.scrollTop; });

  editor.addEventListener("keydown", (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const s = editor.selectionStart, en = editor.selectionEnd;
      editor.setRangeText("    ", s, en, "end");
      renderGutter(); updateCursor(); save();
    }
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      run();
    }
  });

  editor.addEventListener("click", updateCursor);
  editor.addEventListener("keyup", updateCursor);

  runBtn.onclick = run;
  stopBtn.onclick = stop;
  $("clear").onclick = () => { clearConsole(); clearMarks(); };
  search.addEventListener("input", () => renderList(search.value));

  /* ---------- init ---------- */
  renderGutter();
  const savedCode = localStorage.getItem(KEY_CODE);
  if (savedCode) editor.value = savedCode;
  renderGutter();
  updateCursor();

  const savedLesson = localStorage.getItem(KEY_LESSON);
  if (savedLesson && LESSONS.some((l) => l.id === savedLesson)) openLesson(savedLesson);
  renderList();

  boot();
})();