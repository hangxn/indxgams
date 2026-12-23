(function(){
  "use strict";

  /* Katalog sengaja dikosongkan: tidak ada game bawaan.
     Satu-satunya sumber game adalah games.json, yang hanya bisa diubah
     pemilik (akun GitHub hangxn) lewat Panel Admin. */
  var BUILTIN_GAMES = [];

  var GAMES = BUILTIN_GAMES.slice();

  var CATEGORIES = [
    { name:"Semua", icon:"apps" },
    { name:"MOBA", icon:"swords" },
    { name:"Battle Royale", icon:"paragliding" },
    { name:"RPG", icon:"auto_awesome" },
    { name:"FPS", icon:"target" },
    { name:"Olahraga", icon:"sports_soccer" },
    { name:"Sandbox", icon:"view_in_ar" },
    { name:"Strategi", icon:"castle" }
  ];


  var FAV_KEY = "indxgams-favorites";
  function loadFavorites(){ return new Set(safeLoadList(FAV_KEY, 200, 120)); }
  function saveFavorites(){
    try { localStorage.setItem(FAV_KEY, JSON.stringify(Array.from(state.favorites))); } catch(err){}
  }
  function pruneFavorites(){
    var ids = new Set(GAMES.map(function(g){ return g.id; }));
    var before = state.favorites.size;
    state.favorites.forEach(function(id){ if(!ids.has(id)) state.favorites.delete(id); });
    if(state.favorites.size !== before) saveFavorites();
  }
  /* Buang id tersimpan yang tidak ada di katalog saat ini (favorit,
     terakhir dilihat). Hanya dipanggil setelah katalog
     final, supaya game dari games.json tidak ikut terhapus saat loading.
     Katalog kosong juga membersihkan pencarian terakhir lama. */
  function pruneStoredGameState(){
    pruneFavorites();
    var ids = new Set(GAMES.map(function(g){ return g.id; }));
    var recent = state.recentlyViewed.filter(function(id){ return ids.has(id); });
    if(recent.length !== state.recentlyViewed.length){
      state.recentlyViewed = recent;
      safeSaveList(RECENT_VIEW_KEY, recent);
    }
    if(!GAMES.length && state.recentSearches.length){
      state.recentSearches = [];
      safeSaveList(RECENT_SEARCH_KEY, []);
    }
  }
  var RECENT_SEARCH_KEY = "indxgams-recent-searches";
  var RECENT_VIEW_KEY = "indxgams-recently-viewed";
  var state = { category:"Semua", query:"", sort:"populer", favOnly:false, favorites:loadFavorites(),
    recentSearches:safeLoadList(RECENT_SEARCH_KEY, 6, 60),
    recentlyViewed:safeLoadList(RECENT_VIEW_KEY, 6, 120) };
  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* Di GitHub Pages katalog diambil dari games.json; sebelum fetch selesai
     katalog belum final, jadi jangan prune favorit/riwayat dan jangan
     tampilkan klaim "belum ada game" lebih dulu. Di pratinjau lain tidak
     ada games.json, katalog kosong adalah keadaan final. */
  var catalogWillLoad = !!window.fetch && /\.github\.io$/.test(window.location.hostname);
  var catalogLoaded = !catalogWillLoad;

  function $(s, el){ return (el||document).querySelector(s); }
  function icon(name, cls){ return '<span class="ms' + (cls ? " " + cls : "") + '" aria-hidden="true">' + esc(name) + "</span>"; }
  /* Cover game hanya dari field cover (URL https) di games.json;
     ditampilkan via <img object-fit:cover> di wadah 16/10 (kartu),
     16/9 (banner detail), 16/10 (thumb) — di-crop proporsional,
     tidak pernah ditarik/gepeng. Tanpa cover: placeholder ikon kategori. */
  function coverSrc(g){
    return g.cover || "";
  }
  function hasArt(g){ return !!coverSrc(g); }
  function coverImg(g, cls){
    var src = coverSrc(g);
    return src ? '<img class="' + cls + '" src="' + esc(src) + '" alt="" data-icon="' + esc(g.icon) + '" loading="lazy" decoding="async" />' : "";
  }
  function parseDownloads(v){
    if(!v) return 0;
    var t = String(v).toLowerCase().replace(",", ".");
    var num = parseFloat(t) || 0;
    if(/\bm\b|m\+|miliar/.test(t)) return num * 1e9;
    if(/jt|juta/.test(t)) return num * 1e6;
    if(/rb|ribu|k\b/.test(t)) return num * 1e3;
    return num;
  }
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
  function highlight(text, q){
    var t = String(text == null ? "" : text);
    if(!q) return esc(t);
    var idx = t.toLowerCase().indexOf(q);
    if(idx === -1) return esc(t);
    return esc(t.slice(0, idx)) + "<mark>" + esc(t.slice(idx, idx + q.length)) + "</mark>" + esc(t.slice(idx + q.length));
  }
  function fuzzyScore(hay, q){
    hay = hay.toLowerCase(); q = q.toLowerCase();
    var idx = hay.indexOf(q);
    if(idx !== -1) return 1000 - idx;
    var hi = 0, score = 0, streak = 0;
    for(var i = 0; i < q.length; i++){
      var found = -1;
      for(var j = hi; j < hay.length; j++){ if(hay[j] === q[i]){ found = j; break; } }
      if(found === -1) return -1;
      streak = (found === hi && i > 0) ? streak + 1 : 0;
      score += 10 + streak * 6 - Math.min(8, found - hi);
      hi = found + 1;
    }
    return score;
  }
  function parseSize(v){
    if(!v) return Infinity;
    var t = String(v).toLowerCase().replace(",", ".");
    var num = parseFloat(t);
    if(!isFinite(num)) return Infinity;
    if(/gb/.test(t)) return num * 1024;
    if(/kb/.test(t)) return num / 1024;
    return num;
  }
  function safeLoadList(key, cap, maxLen){
    try {
      var arr = JSON.parse(localStorage.getItem(key) || "[]");
      if(!Array.isArray(arr)) return [];
      var out = [];
      for(var i = 0; i < arr.length && out.length < cap; i++){
        if(typeof arr[i] === "string" && arr[i] && arr[i].length <= maxLen && out.indexOf(arr[i]) === -1) out.push(arr[i]);
      }
      return out;
    } catch(err){ return []; }
  }
  function safeSaveList(key, arr){
    try { localStorage.setItem(key, JSON.stringify(arr)); } catch(err){}
  }
  /* Sumber download bebas dari host mana pun, wajib https. */
  function hostOf(url){
    try { return new URL(String(url || "").trim()).hostname.replace(/^www\./, ""); }
    catch(err){ return ""; }
  }
  function validHttpsUrl(url){
    try { return new URL(String(url || "").trim()).protocol === "https:"; }
    catch(err){ return false; }
  }
  /* Gambar game: URL https, atau file lokal repo assets/… (hasil upload
     cover pemilik ke folder assets/covers di GitHub). Path lain ditolak. */
  function validImageSrc(url){
    var u = String(url || "").trim();
    if(validHttpsUrl(u)) return true;
    return /^assets\/[A-Za-z0-9._\/-]+\.(webp|jpe?g|png|gif)$/i.test(u) && u.indexOf("..") === -1;
  }
  function parseDateMs(v){
    if(!v) return 0;
    var t = Date.parse(String(v).trim());
    return isFinite(t) ? t : 0;
  }
  function isNewGame(g){
    var t = parseDateMs(g.addedAt);
    if(!t) return false;
    var age = Date.now() - t;
    return age >= -86400000 && age <= 14 * 86400000;
  }
  function downloadLabel(g){
    if(g.sources && g.sources.length > 1) return "Download \u2022 " + g.sources.length + " sumber";
    return "Download" + (g.size ? " \u2022 " + g.size : "");
  }
  /* Tombol Download utama: 1 sumber langsung dibuka, >1 sumber
     membuka detail dan menggulir ke bagian Download. */
  function primaryDownloadHTML(g, cls, inSheet){
    var inner = '<span class="ms" aria-hidden="true">download</span>' + esc(downloadLabel(g));
    if(g.sources && g.sources.length > 1){
      return '<button class="' + cls + '" type="button" data-dl-open="' + esc(g.id) + '"' +
        (inSheet ? ' data-dl-insheet="1"' : "") +
        ' aria-label="Lihat ' + g.sources.length + ' sumber download ' + esc(g.name) + '">' + inner + "</button>";
    }
    return '<a class="' + cls + '" href="' + esc(g.url) + '" target="_blank" rel="noopener noreferrer">' + inner + "</a>";
  }
  function sourceBadgeHTML(official){
    return '<span class="source-badge ' + (official ? "official" : "unofficial") + '">' +
      (official ? "Resmi" : "Tidak resmi") + "</span>";
  }
  function formatDateID(v){
    var t = parseDateMs(v);
    if(!t) return String(v || "");
    try {
      return new Date(t).toLocaleDateString("id-ID", { day:"numeric", month:"long", year:"numeric" });
    } catch(err){ return String(v); }
  }

  /* Cover gagal dimuat -> placeholder .plain + ikon genre */
  document.addEventListener("error", function(e){
    var img = e.target;
    if(!img || !img.classList || !(img.classList.contains("cover-img") || img.classList.contains("sheet-cover-img") || img.classList.contains("thumb-img"))) return;
    var host = img.parentElement;
    var icon = img.getAttribute("data-icon") || "sports_esports";
    img.remove();
    if(!host) return;
    host.classList.add("plain");
    if(host.classList.contains("cover") || host.classList.contains("sheet-cover")){
      var big = document.createElement("span");
      big.className = "big-icon"; big.setAttribute("aria-hidden", "true");
      var ms = document.createElement("span");
      ms.className = "ms fill"; ms.setAttribute("aria-hidden","true"); ms.textContent = icon;
      big.appendChild(ms);
      host.insertBefore(big, host.firstChild);
    }
  }, true);

  /* ---------- ripple ---------- */
  document.addEventListener("pointerdown", function(e){
    var host = e.target.closest(".ripple-host, .btn, .dl-btn, .chip");
    if(!host) return;
    var rect = host.getBoundingClientRect();
    var d = Math.max(rect.width, rect.height) * 2;
    var r = document.createElement("span");
    r.className = "ripple";
    r.style.width = r.style.height = d + "px";
    r.style.left = (e.clientX - rect.left - d/2) + "px";
    r.style.top = (e.clientY - rect.top - d/2) + "px";
    host.classList.add("ripple-host");
    host.appendChild(r);
    setTimeout(function(){ r.remove(); }, 600);
  });

  /* ---------- chips ---------- */
  var chipsEl = $("#chips");
  function buildChips(){
    var present = [];
    CATEGORIES.forEach(function(c){
      if(c.name === "Semua" || GAMES.some(function(g){ return g.genre === c.name; })) present.push(c);
    });
    GAMES.forEach(function(g){
      if(!present.some(function(c){ return c.name === g.genre; })){
        present.push({ name:g.genre, icon:g.icon || "sports_esports" });
      }
    });
    if(!present.some(function(c){ return c.name === state.category; })) state.category = "Semua";
    chipsEl.innerHTML = "";
    present.forEach(function(cat){
      var b = document.createElement("button");
      b.className = "chip";
      b.type = "button";
      b.setAttribute("aria-pressed", cat.name === state.category ? "true" : "false");
      b.innerHTML = '<span class="ms" aria-hidden="true">' + esc(cat.icon) + '</span>' + esc(cat.name);
      b.addEventListener("click", function(){
        state.category = cat.name;
        state.favOnly = false;
        syncFavUI();
        chipsEl.querySelectorAll(".chip").forEach(function(c){ c.setAttribute("aria-pressed","false"); });
        b.setAttribute("aria-pressed","true");
        render();
        var kat = document.getElementById("katalog");
        if(kat && kat.getBoundingClientRect().top > window.innerHeight * 0.55){
          kat.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
        }
      });
      chipsEl.appendChild(b);
    });
  }

  /* ---------- catalog ---------- */
  var grid = $("#grid");

  function filtered(){
    var list = GAMES.filter(function(g){
      if(state.favOnly && !state.favorites.has(g.id)) return false;
      if(state.category !== "Semua" && g.genre !== state.category) return false;
      if(state.query){
        var hay = g.name + " " + g.dev + " " + g.genre + " " + g.tags.join(" ") + " " + (g.sources || []).map(function(s){ return s.label; }).join(" ");
        g._score = fuzzyScore(hay, state.query);
        if(g._score < 0) return false;
      }
      return true;
    });
    if(state.sort === "unduhan"){
      list.sort(function(a,b){ return parseDownloads(b.downloads) - parseDownloads(a.downloads); });
    } else if(state.sort === "ukuran"){
      list.sort(function(a,b){ return parseSize(a.size) - parseSize(b.size); });
    } else if(state.query && state.sort === "populer"){
      list.sort(function(a,b){ return (b._score || 0) - (a._score || 0); });
    } else if(state.sort === "rating"){
      list.sort(function(a,b){
        return (parseFloat(String(b.rating).replace(",",".")) || 0) - (parseFloat(String(a.rating).replace(",",".")) || 0);
      });
    } else if(state.sort === "terbaru"){
      list.sort(function(a,b){
        return Math.max(parseDateMs(b.addedAt), parseDateMs(b.updatedAt)) -
               Math.max(parseDateMs(a.addedAt), parseDateMs(a.updatedAt));
      });
    } else if(state.sort === "nama"){
      list.sort(function(a,b){ return a.name < b.name ? -1 : (a.name > b.name ? 1 : 0); });
    }
    return list;
  }

  function render(){
    var list = filtered();
    var label = state.favOnly ? "game favorit" : (state.category === "Semua" ? "game" : "game " + state.category);
    $("#resultCount").textContent = list.length
      ? "Menampilkan " + list.length + " " + label + (state.query ? ' untuk "' + state.query + '"' : "") + "."
      : "";

    if(!list.length){
      if(!catalogLoaded && !state.query && !state.favOnly){
        grid.innerHTML =
          '<div class="empty">' +
            '<span class="empty-art" aria-hidden="true"><span class="ms fill">sports_esports</span></span>' +
            "<h3>Memuat katalog\u2026</h3>" +
            "<p>Mengambil daftar game terbaru.</p>" +
          "</div>";
        return;
      }
      if(!GAMES.length){
        grid.innerHTML =
          '<div class="empty">' +
            '<span class="empty-art" aria-hidden="true">' +
              '<span class="ms fill empty-main">sports_esports</span>' +
              '<span class="ms fill empty-badge b1">swords</span>' +
              '<span class="ms fill empty-badge b2">paragliding</span>' +
              '<span class="ms fill empty-badge b3">sports_soccer</span>' +
            "</span>" +
            "<h3>Katalog sedang disiapkan</h3>" +
            "<p>Game pertama akan langsung tampil di sini.</p>" +
            '<button class="btn btn-tonal btn-small" id="emptyAdmin" type="button"><span class="ms" aria-hidden="true">lock</span>Panel pemilik</button>' +
          "</div>";
        return;
      }
      grid.innerHTML =
        '<div class="empty">' +
          '<span class="empty-art small" aria-hidden="true"><span class="ms fill empty-main">search_off</span></span>' +
          "<h3>" + (state.favOnly ? "Belum ada favorit" : "Game tidak ditemukan") + "</h3>" +
          "<p>" + (state.favOnly
            ? "Ketuk ikon hati di kartu game untuk menyimpannya di sini."
            : "Coba kata kunci lain atau reset filter kategorinya.") + "</p>" +
          '<button class="btn btn-tonal" id="resetFilter" type="button"><span class="ms" aria-hidden="true">restart_alt</span>Reset filter</button>' +
        "</div>";
      return;
    }

    grid.innerHTML = list.map(function(g){
      var fav = state.favorites.has(g.id);
      return '' +
      '<article class="card" data-card="' + esc(g.id) + '">' +
        '<div class="cover' + (hasArt(g) ? "" : " plain") + '">' +
          coverImg(g, "cover-img") +
          (hasArt(g) ? "" : '<span class="big-icon" aria-hidden="true"><span class="ms fill" aria-hidden="true">' + esc(g.icon) + "</span></span>") +
          (isNewGame(g) ? '<span class="new-badge"><span class="ms fill" aria-hidden="true">new_releases</span>Baru ditambah</span>' : "") +
          '<span class="genre"><span class="ms" aria-hidden="true">' + esc(g.icon) + '</span>' + esc(g.genre) + "</span>" +
          '<button class="fav-btn' + (fav ? " on" : "") + '" data-fav="' + esc(g.id) + '" type="button" aria-pressed="' + fav + '" aria-label="' + (fav ? "Hapus " : "Simpan ") + esc(g.name) + (fav ? " dari" : " ke") + ' favorit">' +
            '<span class="ms' + (fav ? " fill" : "") + '" aria-hidden="true">favorite</span></button>' +
        "</div>" +
        '<div class="card-body">' +
          '<h3><button class="card-title-btn" type="button" data-detail="' + esc(g.id) + '">' + highlight(g.name, state.query) + "</button></h3>" +
          '<div class="dev"><span class="ms fill" aria-hidden="true">verified</span>' + esc(g.dev) + "</div>" +
          '<div class="meta">' +
            '<span><span class="ms fill star" aria-hidden="true">star</span>' + esc(g.rating) + "</span>" +
            '<span><span class="ms" aria-hidden="true">download</span>' + esc(g.downloads) + "</span>" +
            '<span><span class="ms" aria-hidden="true">groups</span>' + esc(g.mode) + "</span>" +
            (g.size ? '<span><span class="ms" aria-hidden="true">storage</span>' + esc(g.size) + "</span>" : "") +
          "</div>" +
          '<p class="desc">' + esc(g.desc) + "</p>" +
          '<div class="card-foot">' +
            primaryDownloadHTML(g, "dl-btn") +
            '<button class="detail-btn" data-detail="' + esc(g.id) + '" type="button" aria-label="Lihat detail ' + esc(g.name) + '"><span class="ms" aria-hidden="true">info</span></button>' +
          "</div>" +
        "</div>" +
      "</article>";
    }).join("");

  }
  /* delegasi sekali: render ulang tidak memasang listener baru, fokus aman */
  grid.addEventListener("click", function(e){
    var fav = e.target.closest("[data-fav]");
    if(fav){ toggleFav(fav.getAttribute("data-fav")); return; }
    var dl = e.target.closest("[data-dl-open]");
    if(dl){ openDetail(dl.getAttribute("data-dl-open"), false, true); return; }
    var det = e.target.closest("[data-detail]");
    if(det){ openDetail(det.getAttribute("data-detail")); return; }
    if(e.target.closest("#resetFilter")) resetFilters();
    if(e.target.closest("#emptyAdmin")) openAdmin();
  });

  function resetFilters(){
    state.category = "Semua"; state.query = ""; state.favOnly = false;
    $("#search").value = "";
    $("#searchbar").classList.remove("has-text");
    chipsEl.querySelectorAll(".chip").forEach(function(c, i){
      c.setAttribute("aria-pressed", i === 0 ? "true" : "false");
    });
    syncFavUI();
    render();
  }

  /* ---------- favorites ---------- */
  function syncFavButtons(id){
    var g = GAMES.filter(function(x){ return x.id === id; })[0];
    var fav = state.favorites.has(id);
    document.querySelectorAll('[data-fav="' + id + '"]').forEach(function(btn){
      btn.classList.toggle("on", fav);
      btn.setAttribute("aria-pressed", fav ? "true" : "false");
      btn.setAttribute("aria-label", (fav ? "Hapus " : "Simpan ") + (g ? g.name : "") + (fav ? " dari" : " ke") + " favorit");
      var ms = btn.querySelector(".ms"); if(ms) ms.classList.toggle("fill", fav);
    });
    if(dialog.open){
      document.querySelectorAll(".sheet-fav-btn").forEach(function(big){
        big.classList.toggle("on", fav);
        big.setAttribute("aria-pressed", fav ? "true" : "false");
        big.setAttribute("aria-label", (fav ? "Hapus dari" : "Simpan ke") + " favorit");
        var bms = big.querySelector(".ms"); if(bms) bms.classList.toggle("fill", fav);
      });
    }
  }
  function toggleFav(id){
    var g = GAMES.filter(function(x){ return x.id === id; })[0];
    if(state.favorites.has(id)) state.favorites.delete(id); else state.favorites.add(id);
    saveFavorites();
    syncFavUI();
    /* update di tempat: fokus keyboard tidak hancur, animasi tidak replay */
    syncFavButtons(id);
    if(state.favOnly && !state.favorites.has(id)){
      render();
      var rc = $("#resultCount"); rc.setAttribute("tabindex","-1"); rc.focus();
    }
    if(g) toast(state.favorites.has(id) ? g.name + " disimpan ke favorit." : g.name + " dihapus dari favorit.", "favorite");
  }
  function syncFavUI(){
    var n = state.favorites.size;
    var badge = $("#favBadge");
    badge.textContent = n;
    badge.classList.toggle("show", n > 0);
    var navBadge = $("#favBadgeNav");
    if(navBadge){ navBadge.textContent = n; navBadge.classList.toggle("show", n > 0); }
    $("#favToggle").setAttribute("aria-pressed", state.favOnly ? "true" : "false");
    $("#favToggle").querySelector(".ms").classList.toggle("fill", state.favOnly);
    $("#favNav").classList.toggle("active", state.favOnly);
    $("#favNav").querySelector(".ms").classList.toggle("fill", state.favOnly);
    if(state.favOnly){
      document.querySelectorAll("[data-nav]").forEach(function(a){
        a.classList.remove("active");
        a.querySelector(".ms").classList.remove("fill");
      });
    }
    $("#catalogSub").textContent = state.favOnly
      ? "Game yang kamu simpan dengan ikon hati."
      : "Game pilihan, siap di-download.";
    moveNavIndicator();
  }
  function showFavorites(){
    state.favOnly = !state.favOnly;
    syncFavUI();
    render();
    document.getElementById("katalog").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  }
  $("#favToggle").addEventListener("click", showFavorites);
  $("#favNav").addEventListener("click", showFavorites);

  /* ---------- search & sort ---------- */
  var searchInput = $("#search");
  var searchTimer = null;
  searchInput.addEventListener("input", function(){
    $("#searchbar").classList.toggle("has-text", !!searchInput.value);
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function(){
      state.query = searchInput.value.trim().toLowerCase();
      render();
    }, 120);
  });
  $("#clearSearch").addEventListener("click", function(){
    searchInput.value = ""; state.query = "";
    $("#searchbar").classList.remove("has-text");
    render(); searchInput.focus();
  });
  $("#sort").addEventListener("change", function(e){
    state.sort = e.target.value;
    render();
  });

  /* ---------- top chart ---------- */
  function buildChart(){
    if(!GAMES.length){
      $("#chart").innerHTML =
        '<div class="chart-empty"><span class="ms" aria-hidden="true">leaderboard</span>' +
        "<p>" + (catalogLoaded
          ? "Belum ada game di Top Chart."
          : "Memuat Top Chart\u2026") + "</p></div>";
      return;
    }
    var top = GAMES.slice().sort(function(a, b){
      return parseDownloads(b.downloads) - parseDownloads(a.downloads);
    }).slice(0, 5);
    $("#chart").innerHTML = top.map(function(g, i){
      return '' +
      '<button class="chart-row" data-chart="' + esc(g.id) + '" type="button" aria-label="Lihat detail ' + esc(g.name) + '">' +
        '<span class="rank">' + (i+1) + "</span>" +
        '<span class="thumb' + (hasArt(g) ? "" : " plain") + '">' + coverImg(g, "thumb-img") + "</span>" +
        '<span class="chart-info"><b>' + esc(g.name) + "</b><small>" + esc(g.genre) + " \u2022 " + esc(g.dev) + "</small></span>" +
        '<span class="chart-meta"><span class="ms fill star" aria-hidden="true">star</span> ' + esc(g.rating) + "<small>" + esc(g.downloads) + " unduhan</small></span>" +
      "</button>";
    }).join("");
  }
  $("#chart").addEventListener("click", function(e){
    var btn = e.target.closest("[data-chart]");
    if(btn) openDetail(btn.getAttribute("data-chart"));
  });

  /* ---------- detail dialog ---------- */
  var dialog = $("#dialog");
  var sheet = $("#sheet");

  /* ---------- komentar per game: GitHub Issues hangxn/indxgams ----------
     Situs statis tanpa backend: satu issue terbuka = satu komentar.
     Issue dikenali dari label "game:<id>" atau awalan judul
     "[game:<id>]" (label hanya terpasang bila sudah ada di repo).
     Isi issue dirender sebagai teks polos ter-escape, bukan markdown,
     jadi HTML/script dari komentar tidak pernah dieksekusi.
     Moderasi pemilik: tutup/hapus issue di GitHub. */
  var COMMENTS_API = "https://api.github.com/repos/hangxn/indxgams/issues?state=open&per_page=100&sort=created&direction=desc";
  var COMMENTS_PAGE = "https://github.com/hangxn/indxgams/issues";
  var commentsCache = {};
  var commentsAbort = null;
  function commentTitlePrefix(g){ return "[game:" + g.id + "]"; }
  function writeCommentUrl(g){
    return COMMENTS_PAGE + "/new?title=" + encodeURIComponent(commentTitlePrefix(g) + " Komentar: ") +
      "&body=" + encodeURIComponent("Tulis komentarmu tentang " + g.name + " di sini.") +
      "&labels=" + encodeURIComponent("game:" + g.id);
  }
  function commentsSkeletonHTML(){
    return '<div class="comments-skeleton" role="status" aria-label="Memuat komentar"><span></span><span></span></div>';
  }
  function commentsHTML(g){
    return '<section class="comments" aria-label="Komentar ' + esc(g.name) + '">' +
      '<div class="comments-head"><h4 class="sheet-subhead">Komentar <span class="count-pill" id="commentsCount" hidden>0</span></h4>' +
      '<button class="comments-refresh" id="commentsRefresh" type="button" aria-label="Muat ulang komentar" title="Muat ulang komentar"><span class="ms" aria-hidden="true">restart_alt</span></button></div>' +
      '<div id="commentsList" aria-live="polite">' + commentsSkeletonHTML() + "</div>" +
      '<a class="btn btn-tonal comments-write" href="' + esc(writeCommentUrl(g)) + '" target="_blank" rel="noopener noreferrer"><span class="ms" aria-hidden="true">rate_review</span>Tulis komentar</a>' +
      '<p class="comments-note">Komentar memakai akun GitHub. Pemilik bisa menghapus komentar yang tidak pantas.</p>' +
    "</section>";
  }
  function relativeTimeID(v){
    var t = parseDateMs(v);
    if(!t) return "";
    var diff = Date.now() - t;
    if(diff < 60000) return "baru saja";
    var m = Math.floor(diff / 60000);
    if(m < 60) return m + " menit lalu";
    var h = Math.floor(m / 60);
    if(h < 24) return h + " jam lalu";
    var d = Math.floor(h / 24);
    if(d < 30) return d + " hari lalu";
    return formatDateID(v);
  }
  function commentItemHTML(issue, g){
    var user = issue.user || {};
    var login = String(user.login || "pengguna").slice(0, 60);
    var avatar = String(user.avatar_url || "");
    var avatarHTML = /^https:\/\/avatars\.githubusercontent\.com\//.test(avatar)
      ? '<img class="comment-avatar" src="' + esc(avatar) + '" alt="" loading="lazy" decoding="async" width="36" height="36" />'
      : '<span class="comment-avatar comment-avatar-fallback" aria-hidden="true"><span class="ms fill">account_circle</span></span>';
    var title = String(issue.title || "");
    var prefix = commentTitlePrefix(g);
    if(title.indexOf(prefix) === 0) title = title.slice(prefix.length);
    title = title.replace(/^\s*Komentar:\s*/i, "").trim().slice(0, 140);
    var body = String(issue.body || "").trim().slice(0, 1000);
    if(body === title) body = "";
    var textHTML = (title ? '<p class="comment-title">' + esc(title) + "</p>" : "") +
      (body ? '<p class="comment-text">' + esc(body) + "</p>" : "") ||
      '<p class="comment-text">(tanpa isi)</p>';
    var when = relativeTimeID(issue.created_at);
    return '<article class="comment">' + avatarHTML +
      '<div class="comment-main"><p class="comment-meta"><b>' + esc(login) + "</b>" +
      (when ? "<span>" + esc(when) + "</span>" : "") + "</p>" + textHTML + "</div></article>";
  }
  function renderComments(g, issues){
    if(sheet.getAttribute("data-game") !== g.id) return;
    var list = $("#commentsList");
    if(!list) return;
    var count = $("#commentsCount");
    if(count){ count.textContent = issues.length; count.hidden = false; }
    list.innerHTML = issues.length
      ? issues.map(function(issue){ return commentItemHTML(issue, g); }).join("")
      : '<p class="comments-empty"><span class="ms fill" aria-hidden="true">rate_review</span>Belum ada komentar. Jadi yang pertama!</p>';
  }
  function renderCommentsError(g){
    if(sheet.getAttribute("data-game") !== g.id) return;
    var list = $("#commentsList");
    if(!list) return;
    var count = $("#commentsCount");
    if(count) count.hidden = true;
    list.innerHTML = '<div class="comments-error"><p><span class="ms fill" aria-hidden="true">error</span>Komentar gagal dimuat. Coba lagi sebentar lagi.</p>' +
      '<div class="comments-error-actions">' +
      '<button class="btn btn-tonal btn-small" type="button" data-comment-retry><span class="ms" aria-hidden="true">restart_alt</span>Coba lagi</button>' +
      '<a class="btn btn-outline btn-small" href="' + COMMENTS_PAGE + '" target="_blank" rel="noopener noreferrer">Lihat di GitHub</a>' +
      "</div></div>";
  }
  function loadComments(g, force){
    if(!force && commentsCache[g.id]){ renderComments(g, commentsCache[g.id]); return; }
    var list = $("#commentsList");
    if(list) list.innerHTML = commentsSkeletonHTML();
    if(commentsAbort) commentsAbort.abort();
    if(!window.fetch){ renderCommentsError(g); return; }
    var ctrl = window.AbortController ? new AbortController() : null;
    commentsAbort = ctrl;
    fetch(COMMENTS_API, {
      headers: { "Accept": "application/vnd.github+json" },
      signal: ctrl ? ctrl.signal : undefined
    }).then(function(res){
      if(!res.ok) throw new Error("http " + res.status);
      return res.json();
    }).then(function(data){
      if(!Array.isArray(data)) throw new Error("bad data");
      var label = "game:" + g.id, prefix = commentTitlePrefix(g);
      var issues = data.filter(function(issue){
        if(!issue || issue.pull_request) return false;
        var labels = Array.isArray(issue.labels) ? issue.labels : [];
        var byLabel = labels.some(function(l){ return l && l.name === label; });
        return byLabel || String(issue.title || "").indexOf(prefix) === 0;
      }).sort(function(a, b){ return parseDateMs(b.created_at) - parseDateMs(a.created_at); });
      commentsCache[g.id] = issues;
      renderComments(g, issues);
    }).catch(function(err){
      if(err && err.name === "AbortError") return;
      renderCommentsError(g);
    });
  }
  function openDetail(id, keepOpen, scrollDownloads){
    var g = GAMES.filter(function(x){ return x.id === id; })[0];
    if(!g) return;
    var fav = state.favorites.has(g.id);
    var ratingNum = parseFloat(String(g.rating).replace(",",".")) || 0;
    /* stats ringkas satu baris; field kosong disembunyikan */
    var stats = [];
    if(ratingNum > 0) stats.push({ icon:"star", cls:"fill star", val:g.rating, label:"Rating" });
    if(g.downloads && g.downloads !== "\u2014") stats.push({ icon:"download", cls:"", val:g.downloads, label:"Unduhan" });
    if(g.size) stats.push({ icon:"storage", cls:"", val:g.size, label:"Ukuran" });
    else if(g.reviews) stats.push({ icon:"rate_review", cls:"", val:g.reviews, label:"Ulasan" });
    if(g.mode && g.mode !== "Android") stats.push({ icon:"groups", cls:"", val:g.mode, label:"Mode" });
    var statsHTML = stats.length
      ? '<div class="sheet-stats">' + stats.map(function(st){
          return '<div class="stat"><b><span class="ms ' + st.cls + '" aria-hidden="true">' + st.icon + "</span>" + esc(st.val) + "</b><small>" + st.label + "</small></div>";
        }).join("") + "</div>"
      : "";
    var ratingHTML = ratingNum > 0
      ? '<div class="rating-row"><div class="rating-bar" role="img" aria-label="Rating ' + esc(g.rating) + ' dari 5"><i style="width:' + Math.max(0, Math.min(100, ratingNum / 5 * 100)) + '%"></i></div><span>' + esc(g.rating) + " / 5</span></div>"
      : "";
    var longDesc = g.desc && g.desc.length > 170;
    var descHTML = g.desc
      ? '<p class="desc' + (longDesc ? " clamped" : "") + '" id="sheetDesc">' + esc(g.desc) + "</p>" +
        (longDesc ? '<button class="desc-more" id="descMore" type="button" aria-expanded="false">Selengkapnya</button>' : "")
      : "";
    var seenTag = {};
    var tags = g.tags.filter(function(t){
      var k = String(t).trim().toLowerCase();
      if(!k || k === g.genre.toLowerCase() || seenTag[k]) return false;
      seenTag[k] = true; return true;
    }).slice(0, 4);
    var tagsHTML = tags.length
      ? '<div class="tags">' + tags.map(function(t){ return '<span class="tag">' + esc(t) + "</span>"; }).join("") + "</div>"
      : "";
    function favBtn(id, cls){
      return '<button class="' + cls + ' sheet-fav-btn' + (fav ? " on" : "") + '" id="' + id + '" type="button" aria-pressed="' + fav + '" aria-label="' + (fav ? "Hapus dari" : "Simpan ke") + ' favorit"><span class="ms' + (fav ? " fill" : "") + '" aria-hidden="true">favorite</span></button>';
    }
    var shots = Array.isArray(g.screenshots) ? g.screenshots : [];
    var galleryHTML = shots.length
      ? '<h4 class="sheet-subhead">Screenshot</h4><div class="shot-row">' + shots.map(function(src, i){
          return '<button class="shot-btn" type="button" data-shot="' + i + '" aria-label="Lihat screenshot ' + (i+1) + ' ' + esc(g.name) + '"><img src="' + esc(src) + '" alt="" loading="lazy" decoding="async" /></button>';
        }).join("") + "</div>"
      : "";
    var versionLabel = g.version ? (/^v/i.test(g.version) ? g.version : "v" + g.version) : "";
    var versionHeadHTML = versionLabel
      ? '<div class="version-head"><b>' + esc(versionLabel) + "</b>" + sourceBadgeHTML(g.hasOfficial) + "</div>"
      : "";
    var downloadHTML = '<section class="download-sec" id="downloadSection" aria-label="Sumber download ' + esc(g.name) + '">' +
      '<h4 class="sheet-subhead" id="downloadHead" tabindex="-1">Download</h4>' +
      '<div class="source-list">' + g.sources.map(function(s){
        var size = s.size || (g.sources.length === 1 ? g.size : "");
        return '<a class="source-card" href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer" aria-label="Download ' + esc(g.name) + ' dari ' + esc(s.label) + (size ? ", " + esc(size) : "") + '">' +
          '<span class="source-main"><b>' + esc(s.label) + "</b>" +
          '<span class="source-note">' + esc(s.note || ("Dibuka di " + s.label)) + "</span>" +
          '<span class="source-chips"><span class="source-chip">' + esc(s.label) + "</span>" +
          sourceBadgeHTML(s.official) +
          (size ? '<span class="source-chip">' + esc(size) + "</span>" : "") +
          "</span></span>" +
          '<span class="source-dl" aria-hidden="true"><span class="ms">download</span></span></a>';
      }).join("") + "</div></section>";
    var sourceNames = [];
    g.sources.forEach(function(s){ if(sourceNames.indexOf(s.label) === -1) sourceNames.push(s.label); });
    var infoRows = [];
    if(versionLabel) infoRows.push(["update", "Versi", versionLabel]);
    infoRows.push(["account_circle", "Pengembang", g.dev]);
    infoRows.push(["category", "Kategori", g.genre]);
    if(sourceNames.length) infoRows.push(["link", "Sumber", sourceNames.join(", ")]);
    if(g.size) infoRows.push(["storage", "Ukuran", g.size]);
    if(g.mode && g.mode !== "Android") infoRows.push(["groups", "Mode", g.mode]);
    if(g.android) infoRows.push(["phone_android", "Persyaratan", g.android]);
    if(g.ram) infoRows.push(["memory", "RAM minimum", g.ram]);
    if(g.updatedAt) infoRows.push(["calendar_month", "Diperbarui", formatDateID(g.updatedAt)]);
    var infoHTML = '<h4 class="sheet-subhead">Info game</h4><dl class="info-table">' + infoRows.map(function(r){
      return '<div class="info-row"><dt><span class="ms" aria-hidden="true">' + r[0] + '</span>' + r[1] + '</dt><dd>' + esc(r[2]) + '</dd></div>';
    }).join("") + "</dl>";
    sheet.setAttribute("data-game", g.id);
    sheet.innerHTML =
      '<div class="sheet-cover' + (hasArt(g) ? "" : " plain") + '">' +
        coverImg(g, "sheet-cover-img") +
        (hasArt(g) ? "" : '<span class="big-icon" aria-hidden="true"><span class="ms fill" aria-hidden="true">' + esc(g.icon) + "</span></span>") +
        '<span class="sheet-handle" aria-hidden="true"></span>' +
        favBtn("sheetFav", "sheet-fav") +
        '<button class="icon-btn sheet-close" id="sheetClose" type="button" aria-label="Tutup detail"><span class="ms" aria-hidden="true">close</span></button>' +
      "</div>" +
      '<div class="sheet-body">' +
        '<h3 id="sheetTitle">' + esc(g.name) + "</h3>" +
        '<div class="dev"><span class="ms fill" aria-hidden="true">verified</span>' + esc(g.dev) + " \u2022 " + esc(g.genre) + "</div>" +
        versionHeadHTML +
        statsHTML + ratingHTML + descHTML + tagsHTML + galleryHTML + downloadHTML + infoHTML +
        similarHTML(g) + commentsHTML(g) +
      "</div>" +
      '<div class="sheet-bar">' +
        primaryDownloadHTML(g, "dl-btn", true) +
        favBtn("sheetFavBar", "bar-btn") +
        '<button class="bar-btn" id="sheetShare" type="button" aria-label="Bagikan ' + esc(g.name) + '"><span class="ms" aria-hidden="true">share</span></button>' +
      "</div>";
    $("#sheetClose").addEventListener("click", function(){ dialog.close(); });
    $("#sheetFav").addEventListener("click", function(){ toggleFav(g.id); });
    $("#sheetFavBar").addEventListener("click", function(){ toggleFav(g.id); });
    $("#sheetShare").addEventListener("click", function(){ shareGame(g); });
    var commentsRefresh = $("#commentsRefresh");
    if(commentsRefresh) commentsRefresh.addEventListener("click", function(){ loadComments(g, true); });
    loadComments(g);
    var more = $("#descMore");
    if(more) more.addEventListener("click", function(){
      var d = $("#sheetDesc");
      var open = d.classList.toggle("clamped") === false;
      more.textContent = open ? "Sembunyikan" : "Selengkapnya";
      more.setAttribute("aria-expanded", open ? "true" : "false");
    });
    if(!keepOpen) recordViewed(g.id);
    if(!keepOpen && !dialog.open) dialog.showModal();
    if(scrollDownloads) scrollSheetToDownloads();
  }
  function scrollSheetToDownloads(){
    var sec = $("#downloadSection");
    if(!sec) return;
    var top = sec.getBoundingClientRect().top - sheet.getBoundingClientRect().top + sheet.scrollTop - 10;
    sheet.scrollTo({ top: Math.max(0, top), behavior: reducedMotion ? "auto" : "smooth" });
    var head = $("#downloadHead");
    if(head) setTimeout(function(){ head.focus({ preventScroll:true }); }, reducedMotion ? 0 : 380);
  }
  sheet.addEventListener("click", function(e){
    if(e.target.closest("[data-dl-insheet]")){ scrollSheetToDownloads(); return; }
    if(e.target.closest("[data-comment-retry]")){
      var curRetry = GAMES.filter(function(x){ return x.id === sheet.getAttribute("data-game"); })[0];
      if(curRetry) loadComments(curRetry, true);
      return;
    }
    var shot = e.target.closest("[data-shot]");
    if(shot){
      var cur = GAMES.filter(function(x){ return x.id === sheet.getAttribute("data-game"); })[0];
      if(cur) openLightbox(cur, parseInt(shot.getAttribute("data-shot"), 10) || 0);
      return;
    }
    var btn = e.target.closest("[data-similar]");
    if(btn){ openDetail(btn.getAttribute("data-similar"), true); sheet.scrollTop = 0; }
  });
  dialog.addEventListener("close", function(){ if(commentsAbort) commentsAbort.abort(); });
  dialog.addEventListener("click", function(e){
    var rect = sheet.getBoundingClientRect();
    if(e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom){
      dialog.close();
    }
  });

  /* ---------- lightbox screenshot: geser / panah / Esc ---------- */
  var lightbox = $("#lightbox");
  var lbShots = [], lbIndex = 0, lbTouchX = null;
  function syncLightbox(){
    if(!lbShots.length) return;
    lbIndex = ((lbIndex % lbShots.length) + lbShots.length) % lbShots.length;
    $("#lightboxImg").src = lbShots[lbIndex];
    $("#lightboxCount").textContent = (lbIndex + 1) + " / " + lbShots.length;
    $("#lightboxPrev").disabled = lbShots.length < 2;
    $("#lightboxNext").disabled = lbShots.length < 2;
  }
  function openLightbox(g, idx){
    lbShots = Array.isArray(g.screenshots) ? g.screenshots.slice() : [];
    if(!lbShots.length || !lightbox) return;
    lbIndex = idx || 0;
    $("#lightboxImg").alt = "Screenshot " + g.name;
    syncLightbox();
    if(!lightbox.open) lightbox.showModal();
  }
  if(lightbox){
    $("#lightboxClose").addEventListener("click", function(){ lightbox.close(); });
    $("#lightboxPrev").addEventListener("click", function(){ lbIndex--; syncLightbox(); });
    $("#lightboxNext").addEventListener("click", function(){ lbIndex++; syncLightbox(); });
    lightbox.addEventListener("click", function(e){
      var rect = $("#lightboxBody").getBoundingClientRect();
      if(e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) lightbox.close();
    });
    lightbox.addEventListener("touchstart", function(e){
      lbTouchX = e.changedTouches && e.changedTouches[0] ? e.changedTouches[0].clientX : null;
    }, { passive:true });
    lightbox.addEventListener("touchend", function(e){
      if(lbTouchX === null || !e.changedTouches || !e.changedTouches[0]) return;
      var dx = e.changedTouches[0].clientX - lbTouchX;
      lbTouchX = null;
      if(Math.abs(dx) < 42) return;
      lbIndex += dx < 0 ? 1 : -1;
      syncLightbox();
    }, { passive:true });
  }

  /* ---------- panel privasi: gerbang sandi + admin (pemilik saja) ----------
     Sandi tidak pernah ditulis di kode — hanya hash SHA-256-nya.
     Ini gerbang tambahan di tampilan; keamanan aslinya tetap login
     GitHub sebagai hangxn untuk mengubah games.json. */
  var ADMIN_HASH = "a6d8d576cc05aecba3b282d34772686ed11e3cba2b3a098180648abb57cf51c9";
  var UNLOCK_KEY = "indxgams-panel-unlocked";
  var adminDialog = $("#adminDialog");
  var lockView = $("#lockView");
  var adminContent = $("#adminContent");
  var lockPass = $("#lockPass");
  function isUnlocked(){
    try { return sessionStorage.getItem(UNLOCK_KEY) === ADMIN_HASH; } catch(err){ return false; }
  }
  var ATTEMPT_KEY = "indxgams-panel-attempts";
  var LOCKUNTIL_KEY = "indxgams-panel-lockuntil";
  var autoLockTimer = null, lockCountdownTimer = null;
  function setUnlocked(on){
    try {
      if(on) sessionStorage.setItem(UNLOCK_KEY, ADMIN_HASH);
      else sessionStorage.removeItem(UNLOCK_KEY);
    } catch(err){}
    if(autoLockTimer){ clearTimeout(autoLockTimer); autoLockTimer = null; }
    if(on){
      /* kunci otomatis setelah 5 menit terbuka */
      autoLockTimer = setTimeout(function(){
        setUnlocked(false);
        if(adminDialog.open) adminDialog.close();
        showLockView();
        toast("Panel admin dikunci otomatis demi keamanan.", "lock");
      }, 5 * 60 * 1000);
    }
  }
  function constTimeEqual(a, b){
    if(typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
    var diff = 0;
    for(var i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
    return diff === 0;
  }
  function lockRemainingMs(){
    try {
      var until = parseInt(sessionStorage.getItem(LOCKUNTIL_KEY) || "0", 10);
      return isFinite(until) ? Math.max(0, until - Date.now()) : 0;
    } catch(err){ return 0; }
  }
  function syncLockThrottle(){
    var remain = lockRemainingMs();
    var btn = $("#lockSubmit");
    if(lockCountdownTimer){ clearInterval(lockCountdownTimer); lockCountdownTimer = null; }
    if(remain <= 0){ lockPass.disabled = false; if(btn) btn.disabled = false; return; }
    lockPass.disabled = true; if(btn) btn.disabled = true;
    function tick(){
      var r = lockRemainingMs();
      if(r <= 0){
        clearInterval(lockCountdownTimer); lockCountdownTimer = null;
        lockPass.disabled = false; if(btn) btn.disabled = false;
        $("#lockErrText").textContent = "Boleh coba lagi sekarang.";
        return;
      }
      $("#lockErrText").textContent = "Terlalu banyak percobaan salah. Coba lagi dalam " + Math.ceil(r / 1000) + " detik.";
      $("#lockErr").classList.add("show");
    }
    tick();
    lockCountdownTimer = setInterval(tick, 500);
  }
  function showLockView(){
    adminDialog.setAttribute("aria-label", "Panel privasi");
    adminContent.hidden = true;
    lockView.hidden = false;
    lockPass.value = "";
    lockPass.type = "password";
    var tgl = $("#passToggle");
    tgl.setAttribute("aria-pressed", "false");
    tgl.setAttribute("aria-label", "Tampilkan sandi");
    tgl.querySelector(".ms").textContent = "visibility";
    $("#lockErr").classList.remove("show");
    syncLockThrottle();
  }
  function showAdminView(){
    adminDialog.setAttribute("aria-label", "Panel admin");
    lockView.hidden = true;
    adminContent.hidden = false;
  }
  function openAdmin(e){
    if(e) e.preventDefault();
    if(isUnlocked()){ showAdminView(); setUnlocked(true); } else showLockView();
    if(!adminDialog.open) adminDialog.showModal();
    if(!isUnlocked()) setTimeout(function(){ lockPass.focus(); }, 60);
  }
  function sha256Hex(text){
    if(!(window.crypto && crypto.subtle && window.TextEncoder)) return Promise.reject(new Error("crypto unavailable"));
    return crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)).then(function(buf){
      return Array.prototype.map.call(new Uint8Array(buf), function(b){
        return ("0" + b.toString(16)).slice(-2);
      }).join("");
    });
  }
  $("#lockForm").addEventListener("submit", function(e){
    e.preventDefault();
    if(lockRemainingMs() > 0){ syncLockThrottle(); return; }
    var btn = $("#lockSubmit");
    btn.disabled = true;
    sha256Hex(lockPass.value).then(function(hex){
      btn.disabled = false;
      if(constTimeEqual(hex, ADMIN_HASH)){
        try { sessionStorage.removeItem(ATTEMPT_KEY); sessionStorage.removeItem(LOCKUNTIL_KEY); } catch(err){}
        lockPass.removeAttribute("aria-invalid");
        setUnlocked(true);
        $("#lockErr").classList.remove("show");
        showAdminView();
        lockPass.value = "";
      } else {
        var attempts = 0;
        try {
          attempts = (parseInt(sessionStorage.getItem(ATTEMPT_KEY) || "0", 10) || 0) + 1;
          sessionStorage.setItem(ATTEMPT_KEY, String(attempts));
          if(attempts >= 5){
            sessionStorage.setItem(LOCKUNTIL_KEY, String(Date.now() + 60000));
            sessionStorage.setItem(ATTEMPT_KEY, "0");
          }
        } catch(err){}
        lockPass.value = "";
        if(lockRemainingMs() > 0){ syncLockThrottle(); }
        else $("#lockErrText").textContent = "Sandi salah. Panel tetap terkunci." + (attempts >= 3 ? " Sisa percobaan sebelum jeda: " + (5 - attempts) + "." : "");
        $("#lockErr").classList.add("show");
        lockPass.setAttribute("aria-invalid", "true");
        lockView.classList.remove("shake");
        void lockView.offsetWidth;
        lockView.classList.add("shake");
        lockPass.select();
        lockPass.focus();
      }
    }).catch(function(){
      btn.disabled = false;
      $("#lockErrText").textContent = "Browser ini tidak mendukung verifikasi sandi.";
      $("#lockErr").classList.add("show");
    });
  });
  $("#passToggle").addEventListener("click", function(){
    var show = lockPass.type === "password";
    lockPass.type = show ? "text" : "password";
    this.setAttribute("aria-pressed", show ? "true" : "false");
    this.setAttribute("aria-label", show ? "Sembunyikan sandi" : "Tampilkan sandi");
    this.querySelector(".ms").textContent = show ? "visibility_off" : "visibility";
    lockPass.focus();
  });
  $("#lockCancel").addEventListener("click", function(){ adminDialog.close(); });
  $("#adminLockAgain").addEventListener("click", function(){
    setUnlocked(false);
    adminDialog.close();
    showLockView();
  });
  $("#adminOpen").addEventListener("click", openAdmin);
  $("#adminLink").addEventListener("click", openAdmin);
  $("#adminClose").addEventListener("click", function(){ adminDialog.close(); });
  adminDialog.addEventListener("close", function(){
    lockPass.value = "";
    lockPass.type = "password";
  });
  adminDialog.addEventListener("click", function(e){
    var rect = $("#adminSheet").getBoundingClientRect();
    if(e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom){
      adminDialog.close();
    }
  });
  function adminMsg(text, isErr){
    var m = $("#admMsg");
    $("#admMsgText").textContent = text;
    m.querySelector(".ms").textContent = isErr ? "error" : "check_circle";
    m.classList.toggle("err", !!isErr);
    m.classList.add("show");
  }
  /* ---------- upload cover: resize + kompres di browser ---------- */
  var admCoverBlob = null, admCoverExt = "webp", admCoverPreviewUrl = "";
  function admCoverFileName(){
    var slug = slugify($("#admName").value.trim() || "cover-game");
    return slug + "." + admCoverExt;
  }
  function syncAdmCoverUI(){
    var has = !!admCoverBlob;
    $("#admCoverDownload").disabled = !has;
    $("#admCoverClear").hidden = !has;
    $("#admCoverEmpty").hidden = has;
    $("#admCoverPreview").hidden = !has;
    $("#admCoverInfo").hidden = !has;
    if(has) $("#admCoverDownload").innerHTML = '<span class="ms" aria-hidden="true">download</span>Unduh ' + esc(admCoverFileName());
  }
  function clearAdmCover(){
    admCoverBlob = null;
    if(admCoverPreviewUrl){ URL.revokeObjectURL(admCoverPreviewUrl); admCoverPreviewUrl = ""; }
    $("#admCoverFile").value = "";
    $("#admCoverPreview").removeAttribute("src");
    syncAdmCoverUI();
  }
  $("#admCoverClear").addEventListener("click", clearAdmCover);
  $("#admName").addEventListener("input", syncAdmCoverUI);
  $("#admCoverDownload").addEventListener("click", function(){
    if(!admCoverBlob) return;
    var a = document.createElement("a");
    a.href = URL.createObjectURL(admCoverBlob);
    a.download = admCoverFileName();
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function(){ URL.revokeObjectURL(a.href); }, 4000);
    adminMsg("Gambar " + admCoverFileName() + " diunduh. Upload file itu ke folder assets/covers di GitHub, lalu tempel snippet-nya ke games.json.", false);
  });
  $("#admCoverFile").addEventListener("change", function(e){
    var file = e.target.files && e.target.files[0];
    if(!file) return;
    if(!/^image\//.test(file.type || "")){
      adminMsg("File itu bukan gambar. Pilih file gambar (JPG, PNG, atau WebP).", true);
      e.target.value = ""; return;
    }
    if(file.size > 10 * 1024 * 1024){
      adminMsg("Gambar terlalu besar (maks. 10 MB). Pilih gambar yang lebih kecil.", true);
      e.target.value = ""; return;
    }
    var url = URL.createObjectURL(file);
    var img = new Image();
    img.onload = function(){
      var scale = Math.min(1, 1280 / img.naturalWidth);
      var w = Math.max(1, Math.round(img.naturalWidth * scale));
      var hgt = Math.max(1, Math.round(img.naturalHeight * scale));
      var canvas = document.createElement("canvas");
      canvas.width = w; canvas.height = hgt;
      canvas.getContext("2d").drawImage(img, 0, 0, w, hgt);
      URL.revokeObjectURL(url);
      function done(blob, ext){
        if(!blob){ adminMsg("Gagal mengolah gambar di browser ini. Coba gambar lain.", true); return; }
        admCoverBlob = blob; admCoverExt = ext;
        if(admCoverPreviewUrl) URL.revokeObjectURL(admCoverPreviewUrl);
        admCoverPreviewUrl = URL.createObjectURL(blob);
        $("#admCoverPreview").src = admCoverPreviewUrl;
        $("#admCoverInfo").textContent = "Siap: " + img.naturalWidth + "\u00d7" + img.naturalHeight +
          " \u2192 " + w + "\u00d7" + hgt + "px, " + Math.max(1, Math.round(blob.size / 1024)) + " KB (" + ext.toUpperCase() + ").";
        syncAdmCoverUI();
        adminMsg("Cover teroptimasi. Ketuk tombol unduh, upload filenya ke assets/covers di GitHub.", false);
      }
      if(canvas.toBlob){
        canvas.toBlob(function(blob){
          if(blob && blob.type === "image/webp") done(blob, "webp");
          else canvas.toBlob(function(jpg){ done(jpg, "jpg"); }, "image/jpeg", 0.85);
        }, "image/webp", 0.82);
      } else {
        adminMsg("Browser ini tidak mendukung pengolahan gambar.", true);
      }
    };
    img.onerror = function(){
      URL.revokeObjectURL(url);
      adminMsg("Gambar tidak bisa dibaca. Coba file gambar lain.", true);
      e.target.value = "";
    };
    img.src = url;
  });
  /* Sumber download admin: satu per baris
     Label | URL | Ukuran | Catatan | resmi/tidak (3 terakhir opsional).
     Baris URL saja juga diterima; label diambil dari host-nya. */
  function parseAdminSources(text){
    var lines = String(text || "").split(/\n/).map(function(x){ return x.trim(); }).filter(Boolean);
    if(!lines.length) return { error:"Isi minimal satu sumber download." };
    if(lines.length > 8) return { error:"Sumber download maks. 8 baris." };
    var sources = [];
    for(var i = 0; i < lines.length; i++){
      var parts = lines[i].split("|").map(function(x){ return x.trim(); });
      var label, url, size, note, flag;
      if(parts.length === 1 && validHttpsUrl(parts[0])){
        url = parts[0]; label = hostOf(url); size = ""; note = ""; flag = "";
      } else {
        label = parts[0] || ""; url = parts[1] || ""; size = parts[2] || "";
        note = parts[3] || ""; flag = (parts[4] || "").toLowerCase();
      }
      if(!label) return { error:"Baris " + (i + 1) + ": label sumber wajib diisi (contoh: PixelDrain)." };
      if(!validHttpsUrl(url)) return { error:"Baris " + (i + 1) + ": URL wajib https:// yang valid." };
      if(flag && flag !== "resmi" && flag !== "tidak")
        return { error:"Baris " + (i + 1) + ": kolom terakhir isi \u201cresmi\u201d atau \u201ctidak\u201d." };
      var src = { label:label.slice(0, 60), url:url };
      if(size) src.size = size.slice(0, 30);
      if(note) src.note = note.slice(0, 120);
      src.official = flag === "resmi";
      sources.push(src);
    }
    return { sources:sources };
  }
  $("#adminForm").addEventListener("submit", function(e){
    e.preventDefault();
    var name = $("#admName").value.trim();
    $("#admName").removeAttribute("aria-invalid");
    $("#admDownloadsList").removeAttribute("aria-invalid");
    if(!name){ adminMsg("Nama game wajib diisi.", true); $("#admName").setAttribute("aria-invalid","true"); $("#admName").focus(); return; }
    var parsed = parseAdminSources($("#admDownloadsList").value);
    if(parsed.error){
      adminMsg(parsed.error, true);
      $("#admDownloadsList").setAttribute("aria-invalid","true");
      $("#admDownloadsList").focus();
      return;
    }
    var obj = { name:name, category:$("#admCategory").value };
    var developer = $("#admDeveloper").value.trim();
    if(developer) obj.developer = developer;
    var rating = $("#admRating").value.trim();
    var downloads = $("#admDownloads").value.trim();
    var size = $("#admSize").value.trim();
    var desc = $("#admDesc").value.trim();
    if(rating) obj.rating = rating;
    if(downloads) obj.downloadCount = downloads;
    if(size) obj.size = size;
    if(desc) obj.description = desc;
    if(admCoverBlob){
      obj.cover = "assets/covers/" + admCoverFileName();
    } else {
      var coverUrl = $("#admCoverUrl").value.trim();
      if(coverUrl){
        if(!validImageSrc(coverUrl)){ adminMsg("URL cover harus https:// atau path assets/covers/nama-file.webp.", true); $("#admCoverUrl").focus(); return; }
        obj.cover = coverUrl;
      }
    }
    var shotsRaw = $("#admShots").value.split(/[\n,]+/).map(function(x){ return x.trim(); }).filter(Boolean);
    if(shotsRaw.length > 4){ adminMsg("Screenshot maks. 4 URL.", true); $("#admShots").focus(); return; }
    for(var si = 0; si < shotsRaw.length; si++){
      if(!validImageSrc(shotsRaw[si])){ adminMsg("URL screenshot harus https:// atau path assets/\u2026 yang valid.", true); $("#admShots").focus(); return; }
    }
    if(shotsRaw.length) obj.screenshots = shotsRaw;
    var version = $("#admVersion").value.trim();
    var updated = $("#admUpdated").value.trim();
    var android = $("#admAndroid").value.trim();
    var ram = $("#admRam").value.trim();
    if(version) obj.version = version;
    if(updated) obj.updatedAt = updated;
    if(android) obj.android = android;
    if(ram) obj.ram = ram;
    var today = new Date();
    obj.addedAt = today.getFullYear() + "-" + ("0" + (today.getMonth() + 1)).slice(-2) + "-" + ("0" + today.getDate()).slice(-2);
    obj.downloads = parsed.sources;
    $("#admOut").value = JSON.stringify(obj, null, 2) + ",";
    adminMsg(admCoverBlob ? "Snippet siap. Jangan lupa: unduh gambar cover-nya, upload ke assets/covers di GitHub, lalu tempel snippet ke games.json dan commit." : "Snippet siap. Salin, lalu tempel ke games.json di GitHub dan commit.", false);
  });
  $("#admCopy").addEventListener("click", function(){
    var out = $("#admOut");
    if(!out.value.trim()){ adminMsg("Buat snippet-nya dulu, baru disalin.", true); return; }
    function done(){ adminMsg("Snippet tersalin. Tempel ke games.json, lalu commit di GitHub.", false); }
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(out.value).then(done).catch(function(){
        out.select(); document.execCommand("copy"); done();
      });
    } else {
      out.select(); document.execCommand("copy"); done();
    }
  });

  /* ---------- katalog dari games.json (diubah pemilik via GitHub) ----------
     Format: array objek. Wajib: name + downloads[] (sumber download)
     atau downloadUrl lama. Opsional: category, developer, rating,
     downloadCount, size, mode,
     description, cover (URL https atau assets/covers/…), screenshots
     (array URL https / assets/…), version, updatedAt, addedAt, android,
     ram, icon (nama Material Symbol), tags (array).
     games.json adalah SATU-SATUNYA sumber katalog — tidak ada game bawaan.
     Entri dengan id/slug/nama yang sama didedupe (entri terakhir menang).
     Jika games.json kosong/tidak bisa dimuat, katalog tampil kosong
     dengan empty state, bukan game contoh. */
  var CATEGORY_ICONS = {};
  CATEGORIES.forEach(function(c){ CATEGORY_ICONS[c.name] = c.icon; });
  function slugify(t){
    return t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "game";
  }
  /* Sumber download: downloads: [{label,url,size,note,official}] maks. 8,
     URL https host bebas. Format lama downloadUrl (Google Play) menjadi
     satu sumber resmi berlabel Google Play. Jumlah unduhan: downloadCount,
     atau downloads versi lama yang berupa teks ("500 jt+"). */
  function normalizeSources(raw){
    var out = [];
    if(Array.isArray(raw.downloads)){
      raw.downloads.forEach(function(s){
        if(out.length >= 8 || !s) return;
        var url = String((typeof s === "string" ? s : (s.url || s.link)) || "").trim();
        if(!validHttpsUrl(url)) return;
        var label = typeof s === "string" ? "" : String(s.label || s.name || "").trim();
        out.push({
          label: (label || hostOf(url) || "Download").slice(0, 60),
          url: url,
          size: typeof s === "string" ? "" : String(s.size || "").trim().slice(0, 30),
          note: typeof s === "string" ? "" : String(s.note || "").trim().slice(0, 120),
          official: typeof s === "string" ? false : s.official === true
        });
      });
    }
    if(!out.length){
      var legacy = String(raw.downloadUrl || raw.url || raw.link || "").trim();
      if(validHttpsUrl(legacy)){
        var isPlay = hostOf(legacy) === "play.google.com";
        out.push({ label: isPlay ? "Google Play" : (hostOf(legacy) || "Download"),
          url: legacy, size: "", note: "", official: isPlay });
      }
    }
    return out;
  }
  function normalizeGame(raw){
    if(!raw || typeof raw !== "object") return null;
    var name = String(raw.name || "").trim();
    var sources = normalizeSources(raw);
    if(!name || !sources.length) return null;
    var genre = String(raw.category || raw.genre || "Lainnya").trim() || "Lainnya";
    var icon = String(raw.icon || "").trim();
    if(!/^[a-z0-9_]+$/.test(icon)) icon = CATEGORY_ICONS[genre] || "sports_esports";
    var count = raw.downloadCount != null && String(raw.downloadCount).trim()
      ? String(raw.downloadCount).trim()
      : (typeof raw.downloads === "string" && raw.downloads.trim() ? raw.downloads.trim() : "\u2014");
    return {
      id: slugify(String(raw.id || name)),
      name: name,
      dev: String(raw.developer || raw.dev || "indxgams").trim() || "indxgams",
      genre: genre,
      icon: icon,
      rating: raw.rating != null && String(raw.rating).trim() ? String(raw.rating).trim() : "\u2014",
      reviews: raw.reviews != null ? String(raw.reviews).trim() : "",
      downloads: count,
      size: raw.size != null ? String(raw.size).trim() : "",
      mode: String(raw.mode || "Android").trim() || "Android",
      cover: validImageSrc(raw.cover) ? String(raw.cover).trim() : "",
      screenshots: Array.isArray(raw.screenshots)
        ? raw.screenshots.map(function(x){ return String(x).trim(); }).filter(validImageSrc).slice(0, 8) : [],
      version: raw.version != null ? String(raw.version).trim() : "",
      updatedAt: raw.updatedAt != null ? String(raw.updatedAt).trim() : "",
      addedAt: raw.addedAt != null ? String(raw.addedAt).trim() : "",
      android: raw.android != null ? String(raw.android).trim() : "",
      ram: raw.ram != null ? String(raw.ram).trim() : "",
      desc: String(raw.description || raw.desc || "").trim(),
      tags: Array.isArray(raw.tags) ? raw.tags.map(String) : [genre],
      sources: sources,
      hasOfficial: sources.some(function(s){ return s.official; }),
      url: sources[0].url
    };
  }
  function refreshCatalog(){
    if(catalogLoaded) pruneStoredGameState();
    buildChips();
    buildChart();
    buildSpotlight();
    buildTrending();
    buildRecent();
    renderRecentSearches();
    $("#heroCount").textContent = catalogLoaded ? GAMES.length + " game" : "Memuat game\u2026";
    var hint = $("#adminCatalogHint");
    if(hint){
      hint.innerHTML = GAMES.length
        ? "<b>Katalog saat ini berisi " + GAMES.length + " game</b> dari games.json. Tambahkan game berikutnya satu per satu: buat snippet di bawah, tempel ke games.json di GitHub, lalu commit."
        : "<b>Katalog saat ini kosong.</b> Game pertama yang kamu buat snippet-nya di bawah, lalu kamu tempel dan commit ke <b>games.json</b> di GitHub, akan langsung tampil di katalog. Tambahkan game berikutnya satu per satu dengan cara yang sama.";
    }
    syncFavUI();
    render();
  }
  function loadGamesJson(){
    /* games.json hanya ada di repo GitHub Pages. Di pratinjau lain file itu
       memang tidak ada, jadi jangan fetch — katalog kosong tampil dengan
       empty state dan konsol tetap bersih tanpa 404. */
    if(!catalogWillLoad) return;
    fetch("games.json", { cache:"no-cache" }).then(function(res){
      if(!res.ok) throw new Error("games.json " + res.status);
      return res.json();
    }).then(function(data){
      var arr = Array.isArray(data) ? data : (data && Array.isArray(data.games) ? data.games : []);
      /* Dedupe berdasarkan id, slug id, atau slug nama; entri terakhir
         menggantikan entri sebelumnya di posisi yang sama. */
      var list = [];
      function keysOf(g){ return [g.id, slugify(g.id), slugify(g.name)]; }
      arr.forEach(function(raw){
        var g = normalizeGame(raw);
        if(!g) return;
        var gKeys = keysOf(g);
        var idx = -1;
        for(var i = 0; i < list.length; i++){
          var mKeys = keysOf(list[i]);
          if(gKeys.some(function(k){ return mKeys.indexOf(k) !== -1; })){ idx = i; break; }
        }
        if(idx === -1) list.push(g); else list[idx] = g;
      });
      GAMES = list;
      catalogLoaded = true;
      refreshCatalog();
    }).catch(function(err){
      catalogLoaded = true;
      GAMES = [];
      refreshCatalog();
      if(window.console && console.warn) console.warn("indxgams: games.json tidak bisa dimuat, katalog ditampilkan kosong.", err);
    });
  }

  /* ---------- bottom nav state ---------- */
  function setActiveNav(id){
    document.querySelectorAll("[data-nav]").forEach(function(a){
      var on = a.getAttribute("data-nav") === id && !state.favOnly;
      a.classList.toggle("active", on);
      a.querySelector(".ms").classList.toggle("fill", on);
    });
    moveNavIndicator();
  }
  document.querySelectorAll("[data-nav]").forEach(function(a){
    a.addEventListener("click", function(){
      state.favOnly = false;
      syncFavUI();
      render();
      setActiveNav(a.getAttribute("data-nav"));
    });
  });
  if("IntersectionObserver" in window){
    var spy = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting) setActiveNav(en.target.id);
      });
    }, { rootMargin:"-38% 0px -55% 0px" });
    ["beranda","katalog","topchart"].forEach(function(id){
      var el = document.getElementById(id);
      if(el) spy.observe(el);
    });
  }

  /* ---------- navigation bar: pill indikator Material ---------- */
  function moveNavIndicator(){
    var nav = $("#bottomNav"), ind = $("#navIndicator");
    if(!nav || !ind) return;
    requestAnimationFrame(function(){
      var active = nav.querySelector(".active");
      if(!active){ ind.style.opacity = "0"; return; }
      ind.style.transform = "translateX(" + (active.offsetLeft + (active.offsetWidth - ind.offsetWidth) / 2) + "px)";
      ind.style.opacity = "1";
    });
  }
  window.addEventListener("resize", moveNavIndicator);
  window.addEventListener("load", moveNavIndicator);
  setTimeout(moveNavIndicator, 450);

  /* top app bar: permukaan naik saat halaman digeser */
  var headerEl = $("#appHeader");
  var scrollTicking = false;
  var backTopBtn = $("#backTop");
  function onScrollFrame(){
    scrollTicking = false;
    var y = window.scrollY || 0;
    headerEl.classList.toggle("scrolled", y > 24);
    if(backTopBtn){
      var showTop = y > 600;
      if(showTop && backTopBtn.hidden){
        backTopBtn.hidden = false;
        requestAnimationFrame(function(){ backTopBtn.classList.add("show"); });
      } else if(!showTop && !backTopBtn.hidden){
        backTopBtn.classList.remove("show");
        backTopBtn.hidden = true;
      }
    }
  }
  if(backTopBtn) backTopBtn.addEventListener("click", function(){
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  });

  /* bar search+chips: tandai saat menempel di bawah app bar */
  var filterBar = $("#filterBar"), filterSentinel = $("#filterSentinel");
  if(filterBar && filterSentinel && "IntersectionObserver" in window){
    var appbarH = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--appbar-h"), 10) || 64;
    new IntersectionObserver(function(entries){
      filterBar.classList.toggle("stuck", !entries[0].isIntersecting && entries[0].boundingClientRect.top < appbarH);
    }, { rootMargin: "-" + (appbarH + 1) + "px 0px 0px 0px" }).observe(filterSentinel);
  }

  /* tombol cari di app bar (HP): lompat ke search + fokus */
  var searchOpenBtn = $("#searchOpen");
  if(searchOpenBtn) searchOpenBtn.addEventListener("click", function(){
    document.getElementById("searchbar").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
    setTimeout(function(){ searchInput.focus(); }, reducedMotion ? 0 : 350);
  });

  /* bagikan situs (footer): Web Share, fallback salin link */
  var shareSiteBtn = $("#shareSite");
  if(shareSiteBtn) shareSiteBtn.addEventListener("click", function(){
    var data = { title: "indxgams — Download Game Android",
      text: "Download game Android pilihan.",
      url: "https://hangxn.github.io/indxgams/" };
    if(navigator.share){
      navigator.share(data).catch(function(err){
        if(err && err.name === "AbortError") return;
        copyText(data.url, "Link indxgams tersalin, siap dibagikan.");
      });
    } else {
      copyText(data.url, "Link indxgams tersalin, siap dibagikan.");
    }
  });
  window.addEventListener("scroll", function(){
    if(!scrollTicking){ scrollTicking = true; requestAnimationFrame(onScrollFrame); }
  }, { passive:true });
  onScrollFrame();

  /* ---------- toast ---------- */
  function toast(text, icon, actionLabel, actionFn){
    var wrap = $("#toastWrap"); if(!wrap) return;
    var el = document.createElement("div");
    el.className = "toast"; el.setAttribute("role", "status");
    var ms = document.createElement("span"); ms.className = "ms fill"; ms.setAttribute("aria-hidden","true"); ms.textContent = icon || "check_circle";
    var tx = document.createElement("span"); tx.textContent = text;
    el.appendChild(ms); el.appendChild(tx);
    if(actionLabel && actionFn){
      var b = document.createElement("button"); b.type = "button"; b.textContent = actionLabel;
      b.addEventListener("click", function(){ actionFn(); dismiss(); });
      el.appendChild(b);
    }
    wrap.appendChild(el);
    while(wrap.children.length > 3) wrap.firstChild.remove();
    var gone = false;
    function dismiss(){ if(gone) return; gone = true; el.classList.add("out"); setTimeout(function(){ el.remove(); }, 320); }
    setTimeout(dismiss, actionLabel ? 7000 : 3600);
  }
  function copyText(text, okMsg){
    function done(){ toast(okMsg || "Tersalin.", "content_copy"); }
    function fail(){ toast("Gagal menyalin. Salin manual dari kolomnya ya.", "error"); }
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(done).catch(fail);
    } else {
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy") ? done() : fail(); } catch(err){ fail(); }
      ta.remove();
    }
  }
  function shareGame(g){
    var data = { title: g.name + " — indxgams", text: "Download " + g.name + " lewat indxgams.", url: g.url };
    if(navigator.share){
      navigator.share(data).catch(function(err){
        if(err && err.name === "AbortError") return;
        copyText(g.url, "Link " + g.name + " tersalin, siap dibagikan.");
      });
    } else {
      copyText(g.url, "Link " + g.name + " tersalin, siap dibagikan.");
    }
  }

  /* ---------- pilihan hari ini + tren + terakhir dilihat ---------- */
  function railCard(g){
    return '<button class="trend-card" type="button" data-rail="' + esc(g.id) + '" aria-label="Lihat detail ' + esc(g.name) + '">' +
      '<span class="tc-cover' + (hasArt(g) ? "" : " plain") + '">' + coverImg(g, "cover-img") + '</span>' +
      '<span class="tc-body"><b>' + esc(g.name) + '</b>' +
      '<small><span><span class="ms fill star" aria-hidden="true">star</span> ' + esc(g.rating) + '</span><span>' + esc(g.downloads) + ' unduhan</span><span>' + esc(g.genre) + '</span></small></span></button>';
  }
  function bindRail(el){
    if(!el || el._bound) return; el._bound = true;
    el.addEventListener("click", function(e){
      var btn = e.target.closest("[data-rail]");
      if(btn) openDetail(btn.getAttribute("data-rail"));
    });
  }
  function buildSpotlight(){
    var host = $("#spotlight"); if(!host) return;
    var sec = $("#spotlightSec");
    if(sec) sec.hidden = !GAMES.length;
    if(!GAMES.length){ host.innerHTML = ""; return; }
    var day = Math.floor(Date.now() / 86400000);
    var pool = GAMES.slice().sort(function(a,b){ return parseDownloads(b.downloads) - parseDownloads(a.downloads); });
    var g = pool[day % pool.length];
    host.innerHTML =
      '<article class="spotlight">' +
        (hasArt(g) ? '<img class="spot-img" src="' + esc(coverSrc(g)) + '" alt="" loading="lazy" decoding="async" />' : '') +
        '<div class="spot-in">' +
          '<span class="hero-chip"><span class="ms fill" aria-hidden="true">today</span>Pilihan hari ini • ' + esc(g.genre) + '</span>' +
          '<h3>' + esc(g.name) + '</h3><p>' + esc(g.desc) + '</p>' +
          '<div class="spot-actions">' +
            primaryDownloadHTML(g, "btn btn-filled") +
            '<button class="btn btn-tonal" type="button" id="spotDetail"><span class="ms" aria-hidden="true">info</span>Lihat detail</button>' +
          '</div>' +
        '</div></article>';
    var b = $("#spotDetail");
    if(b) b.addEventListener("click", function(){ openDetail(g.id); });
    var dlb = host.querySelector("[data-dl-open]");
    if(dlb) dlb.addEventListener("click", function(){ openDetail(g.id, false, true); });
  }
  function buildTrending(){
    var rail = $("#trendRail"); if(!rail) return;
    var sec = $("#trendingSec");
    if(sec) sec.hidden = !GAMES.length;
    if(!GAMES.length){ rail.innerHTML = ""; return; }
    var top = GAMES.slice().sort(function(a,b){ return parseDownloads(b.downloads) - parseDownloads(a.downloads); }).slice(0, 8);
    rail.innerHTML = top.map(railCard).join("");
    bindRail(rail);
  }
  function recordViewed(id){
    state.recentlyViewed = [id].concat(state.recentlyViewed.filter(function(x){ return x !== id; })).slice(0, 6);
    safeSaveList(RECENT_VIEW_KEY, state.recentlyViewed);
    buildRecent();
  }
  function buildRecent(){
    var sec = $("#recentSec"), rail = $("#recentRail");
    if(!sec || !rail) return;
    var games = state.recentlyViewed.map(function(id){
      return GAMES.filter(function(g){ return g.id === id; })[0];
    }).filter(Boolean);
    sec.hidden = !games.length;
    var rc = $("#recentCount");
    if(rc){ rc.textContent = games.length; rc.hidden = !games.length; }
    rail.innerHTML = games.map(railCard).join("");
    bindRail(rail);
  }
  var clearRecentBtn = $("#clearRecent");
  if(clearRecentBtn) clearRecentBtn.addEventListener("click", function(){
    state.recentlyViewed = [];
    safeSaveList(RECENT_VIEW_KEY, []);
    buildRecent();
    toast("Riwayat terakhir dilihat dibersihkan.", "delete_sweep");
  });

  /* ---------- game serupa ---------- */
  function similarHTML(g){
    var sim = GAMES.filter(function(x){ return x.id !== g.id && x.genre === g.genre; }).slice(0, 6);
    if(!sim.length) sim = GAMES.filter(function(x){ return x.id !== g.id; }).slice(0, 4);
    if(!sim.length) return "";
    return '<h4 class="sheet-subhead">Game serupa</h4><div class="similar-row">' + sim.map(function(x){
      return '<button class="similar-card" type="button" data-similar="' + esc(x.id) + '" aria-label="Lihat detail ' + esc(x.name) + '">' +
        '<span class="sc-cover' + (hasArt(x) ? "" : " plain") + '">' + coverImg(x, "cover-img") + '</span>' +
        '<b>' + esc(x.name) + '</b><small><span class="ms fill star" aria-hidden="true">star</span> ' + esc(x.rating) + ' \u2022 ' + esc(x.genre) + '</small></button>';
    }).join("") + '</div>';
  }

  /* ---------- pencarian terakhir ---------- */
  function renderRecentSearches(){
    var host = $("#recentSearch"); if(!host) return;
    if(!state.recentSearches.length){ host.hidden = true; host.innerHTML = ""; return; }
    host.hidden = false;
    host.innerHTML = '<span class="rs-label"><span class="ms" aria-hidden="true">history</span>Pencarian terakhir</span>' +
      state.recentSearches.map(function(q){
        return '<button class="rs-chip" type="button" data-rs="' + esc(q) + '">' + esc(q) + '</button>';
      }).join("") +
      '<button class="rs-clear" type="button" id="rsClear">Hapus</button>';
    bindRecentSearches(host);
  }
  var rsBound = false;
  function bindRecentSearches(host){
    if(rsBound) return; rsBound = true;
    host.addEventListener("click", function(e){
      var btn = e.target.closest("[data-rs]");
      if(btn){
        var q = btn.getAttribute("data-rs");
        searchInput.value = q; state.query = q.toLowerCase();
        $("#searchbar").classList.add("has-text");
        render();
        document.getElementById("katalog").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
        return;
      }
      if(e.target.closest("#rsClear")){
        state.recentSearches = []; safeSaveList(RECENT_SEARCH_KEY, []); renderRecentSearches();
      }
    });
  }
  function saveRecentSearch(q){
    q = String(q || "").trim().slice(0, 60);
    if(q.length < 2) return;
    state.recentSearches = [q].concat(state.recentSearches.filter(function(x){
      return x.toLowerCase() !== q.toLowerCase();
    })).slice(0, 6);
    safeSaveList(RECENT_SEARCH_KEY, state.recentSearches);
    renderRecentSearches();
  }
  searchInput.addEventListener("keydown", function(e){
    if(e.key === "Enter"){ e.preventDefault(); saveRecentSearch(searchInput.value); }
  });

  /* ---------- pengaturan tema warna ---------- */
  var themeDialog = $("#themeDialog");
  function syncThemeUI(){
    if(!window.IndxTheme) return;
    var st = window.IndxTheme.current();
    document.querySelectorAll("#swatches .swatch[data-seed]").forEach(function(b){
      b.setAttribute("aria-pressed", b.getAttribute("data-seed") === st.seed ? "true" : "false");
    });
    var custom = $("#customSwatch");
    if(custom){
      custom.setAttribute("data-selected", st.seed === "custom" ? "true" : "false");
      if(st.seed === "custom" && window.IndxTheme.validHex(st.custom)){
        $("#customColor").value = st.custom;
      }
    }
    document.querySelectorAll("[data-mode-choice]").forEach(function(b){
      b.setAttribute("aria-pressed", b.getAttribute("data-mode-choice") === st.mode ? "true" : "false");
    });
  }
  function setTheme(patch){
    if(!window.IndxTheme) return;
    var st = window.IndxTheme.current();
    var next = { seed: st.seed, custom: st.custom, mode: st.mode };
    for(var k in patch) next[k] = patch[k];
    window.IndxTheme.apply(next);
    window.IndxTheme.save(next);
    syncThemeUI();
    moveNavIndicator();
  }
  var themeOpenBtn = $("#themeOpen");
  if(themeOpenBtn) themeOpenBtn.addEventListener("click", function(){
    syncThemeUI();
    if(themeDialog && !themeDialog.open) themeDialog.showModal();
  });
  var themeCloseBtn = $("#themeClose");
  if(themeCloseBtn) themeCloseBtn.addEventListener("click", function(){ themeDialog.close(); });
  if(themeDialog) themeDialog.addEventListener("click", function(e){
    var rect = $("#themeSheet").getBoundingClientRect();
    if(e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom){
      themeDialog.close();
    }
  });
  document.querySelectorAll("#swatches .swatch[data-seed]").forEach(function(b){
    b.addEventListener("click", function(){ setTheme({ seed: b.getAttribute("data-seed") }); });
  });
  var customColorInput = $("#customColor");
  if(customColorInput){
    customColorInput.addEventListener("input", function(){
      if(window.IndxTheme && window.IndxTheme.validHex(customColorInput.value)){
        setTheme({ seed: "custom", custom: customColorInput.value.toLowerCase() });
      }
    });
  }
  document.querySelectorAll("[data-mode-choice]").forEach(function(b){
    b.addEventListener("click", function(){ setTheme({ mode: b.getAttribute("data-mode-choice") }); });
  });
  syncThemeUI();

  /* ---------- keyboard ---------- */
  document.addEventListener("keydown", function(e){
    var tag = (e.target && e.target.tagName) || "";
    var typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (e.target && e.target.isContentEditable);
    if(e.key === "/" && !typing){
      e.preventDefault();
      searchInput.focus(); searchInput.select();
      document.getElementById("searchbar").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
      return;
    }
    if(lightbox && lightbox.open && (e.key === "ArrowRight" || e.key === "ArrowLeft")){
      e.preventDefault();
      lbIndex += e.key === "ArrowRight" ? 1 : -1;
      syncLightbox();
      return;
    }
    if(e.key === "Escape"){
      [lightbox, dialog, adminDialog, themeDialog].forEach(function(d){ if(d && d.open) d.close(); });
      return;
    }
    var card = e.target && e.target.closest ? e.target.closest(".card") : null;
    if(card && (e.key.indexOf("Arrow") === 0)){
      var cards = Array.prototype.slice.call(grid.querySelectorAll(".card"));
      var i = cards.indexOf(card);
      var dir = (e.key === "ArrowRight" || e.key === "ArrowDown") ? 1 : -1;
      var next = cards[i + dir];
      if(next){
        e.preventDefault();
        var sel = e.target.closest("[data-fav]") ? "[data-fav]" : "[data-detail]";
        var t = next.querySelector(sel) || next.querySelector("[data-detail]");
        if(t) t.focus();
      }
    }
  });

  /* ---------- online / offline ---------- */
  function syncOnline(showToast){
    var pill = $("#offlinePill");
    if(pill) pill.hidden = navigator.onLine;
    if(showToast) toast(navigator.onLine ? "Koneksi kembali. Selamat mabar!" : "Kamu offline. Sambungkan internet untuk memuat katalog.", navigator.onLine ? "wifi" : "wifi_off");
  }
  window.addEventListener("online", function(){ syncOnline(true); });
  window.addEventListener("offline", function(){ syncOnline(true); });
  syncOnline(false);

  /* ---------- jaring pengaman error ---------- */
  var errorToastShown = false;
  window.addEventListener("error", function(){
    if(errorToastShown) return; errorToastShown = true;
    toast("Ada yang tidak beres di halaman ini.", "error", "Muat ulang", function(){ window.location.reload(); });
  });
  window.addEventListener("unhandledrejection", function(){
    if(errorToastShown) return; errorToastShown = true;
    toast("Ada yang tidak beres di halaman ini.", "error", "Muat ulang", function(){ window.location.reload(); });
  });

  /* ---------- tombol pasang + pembersihan otomatis (GitHub Pages) ----------
     indxgams TIDAK memakai service worker lagi: katalog selalu diambil
     segar dari jaringan, jadi game yang dihapus pemilik tidak akan
     nyangkut di HP pengunjung. HP yang masih memegang service worker
     dan cache versi lama dibersihkan otomatis di sini: semua registrasi
     di-unregister, semua cache dihapus, lalu halaman dimuat ulang SEKALI
     (dijaga flag sessionStorage) hanya jika memang ada sisa lama yang
     dibersihkan. Pengunjung baru tidak mengalami reload apa pun. */
  var deferredInstall = null;
  window.addEventListener("beforeinstallprompt", function(e){
    e.preventDefault();
    deferredInstall = e;
    var btn = $("#installBtn"); if(btn) btn.hidden = false;
  });
  var installBtn = $("#installBtn");
  if(installBtn) installBtn.addEventListener("click", function(){
    if(!deferredInstall) return;
    deferredInstall.prompt();
    deferredInstall.userChoice.then(function(){
      deferredInstall = null; installBtn.hidden = true;
    }).catch(function(){});
  });
  if(/\.github\.io$/.test(window.location.hostname)){
    var manifest = document.createElement("link");
    manifest.rel = "manifest"; manifest.href = "manifest.webmanifest";
    document.head.appendChild(manifest);
    (function cleanLegacyServiceWorker(){
      var jobs = [];
      var found = false;
      try { sessionStorage.removeItem("indxgams-sw-reloaded-v6"); } catch(err){}
      /* kunci penyimpanan era katalog lama yang tidak dikenal lagi ikut
         dibuang; tema, favorit, dan riwayat yang masih dipakai dipertahankan
         (favorit/riwayat game yang sudah tidak ada di katalog di-prune
         terpisah setelah games.json termuat). */
      try {
        var keepKeys = { "indxgams-theme":1, "indxgams-favorites":1,
          "indxgams-recent-searches":1, "indxgams-recently-viewed":1 };
        var staleKeys = [];
        for(var i = 0; i < localStorage.length; i++){
          var k = localStorage.key(i);
          if(k && k.indexOf("indxgams-") === 0 && !keepKeys[k]) staleKeys.push(k);
        }
        staleKeys.forEach(function(k){ localStorage.removeItem(k); });
      } catch(err){}
      if("serviceWorker" in navigator && navigator.serviceWorker.getRegistrations){
        jobs.push(navigator.serviceWorker.getRegistrations().then(function(regs){
          if(regs.length) found = true;
          return Promise.all(regs.map(function(reg){
            return reg.unregister().catch(function(){ return false; });
          }));
        }).catch(function(){}));
      }
      if(window.caches && caches.keys){
        jobs.push(caches.keys().then(function(keys){
          if(keys.length) found = true;
          return Promise.all(keys.map(function(key){
            return caches.delete(key).catch(function(){ return false; });
          }));
        }).catch(function(){}));
      }
      if(!jobs.length) return;
      Promise.all(jobs).then(function(){
        if(!found) return;
        var cleaned = false;
        try { cleaned = sessionStorage.getItem("indxgams-cleaned-v7") === "1"; } catch(err){}
        if(cleaned) return;
        try { sessionStorage.setItem("indxgams-cleaned-v7", "1"); } catch(err){}
        window.location.reload();
      }).catch(function(){});
    })();
  }


  /* katalog kosong/loading langsung tampil; games.json menyusul */
  refreshCatalog();
  loadGamesJson();

  /* fallback: ikon tidak boleh hilang selamanya kalau font gagal */
  setTimeout(function(){ document.documentElement.classList.add("icons-ready"); }, 1500);
  if(document.fonts && document.fonts.load){
    document.fonts.load('24px "Material Symbols Rounded"').then(function(loaded){
      if(loaded && loaded.length) document.documentElement.classList.add("icons-ready");
      moveNavIndicator();
    }).catch(function(){ document.documentElement.classList.add("icons-ready"); });
  } else {
    document.documentElement.classList.add("icons-ready");
  }
})();
