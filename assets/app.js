(function(){
  "use strict";

  var BUILTIN_GAMES = [
    { id:"mlbb", cover:"assets/covers/mlbb.webp", name:"Mobile Legends: Bang Bang", dev:"MOONTON", genre:"MOBA", icon:"swords",
      rating:"3,8", reviews:"38 jt", downloads:"500 jt+", mode:"5v5 Online", tile:[0,0],
      desc:"MOBA 5v5 paling populer di Indonesia. Matchmaking cepat, pertandingan sekitar 10 menit — laning, jungling, team fight, hancurkan turret lawan bareng squad-mu.",
      tags:["5v5","Ranked","Mabar","Esports"],
      url:"https://play.google.com/store/apps/details?id=com.mobile.legends&hl=id&gl=AL" },
    { id:"pubg", cover:"assets/covers/pubg.webp", name:"PUBG MOBILE", dev:"Level Infinite", genre:"Battle Royale", icon:"paragliding",
      rating:"4,3", reviews:"48,9 jt", downloads:"1 M+", mode:"100 Pemain", tile:[1,0],
      desc:"Battle royale orisinal di mobile. Terjun ke Erangel dan map lainnya, loot senjata terbaik, dan jadilah yang terakhir bertahan di antara 100 pemain.",
      tags:["Battle Royale","Shooter","Squad","Realistis"],
      url:"https://play.google.com/store/apps/details/PUBG_MOBILE_1_5_Z%C3%9CNDUNG?id=com.tencent.ig&hl=id" },
    { id:"genshin", cover:"assets/covers/genshin.webp", name:"Genshin Impact", dev:"COGNOSPHERE PTE. LTD.", genre:"RPG", icon:"auto_awesome",
      rating:"3,3", reviews:"5,02 jt", downloads:"100 jt+", mode:"Open World", tile:[2,0],
      desc:"Jelajahi Teyvat, dunia open-world penuh tujuh elemen. Panjat, berenang, dan meluncur bebas sambil mengungkap misteri saudaramu yang hilang.",
      tags:["Open World","Anime","Elemen","Cerita"],
      url:"https://play.google.com/store/apps/details?id=com.miHoYo.GenshinImpact&hl=id" },
    { id:"ffmax", cover:"assets/covers/ffmax.webp", name:"Free Fire MAX", dev:"GARENA INTERNATIONAL I", genre:"Battle Royale", icon:"local_fire_department",
      rating:"4,5", reviews:"31,8 jt", downloads:"500 jt+", mode:"50 Pemain", tile:[3,0],
      desc:"Survival shooter serba cepat: 50 pemain, satu pulau, 10 menit per pertandingan. Grafis HD tapi tetap ringan untuk banyak HP.",
      tags:["Battle Royale","Cepat","Ringan","Clash Squad"],
      url:"https://play.google.com/store/apps/details?id=com.dts.freefiremax&hl=in&gl=US" },
    { id:"roblox", cover:"assets/covers/roblox.webp", name:"Roblox", dev:"Roblox Corporation", genre:"Sandbox", icon:"view_in_ar",
      rating:"4,3", reviews:"54,8 jt", downloads:"1 M+", mode:"Multiplayer", tile:[4,0],
      desc:"Jutaan game buatan komunitas dalam satu aplikasi — obby, tycoon, roleplay, sampai simulasi. Main gratis bareng teman dari seluruh dunia.",
      tags:["Sandbox","Komunitas","Kreatif","Semua Genre"],
      url:"https://play.google.com/store/apps/details/roblox?id=com.roblox.client&hl=id" },
    { id:"codm", cover:"assets/covers/codm.webp", name:"Call of Duty: Mobile - Garena", dev:"Garena Mobile Private", genre:"FPS", icon:"target",
      rating:"4,0", reviews:"3,85 jt", downloads:"50 jt+", mode:"FPS Online", tile:[0,1],
      desc:"FPS legendaris versi mobile untuk region Garena: mode multiplayer klasik, battle royale, map ikonik, dan loadout senjata yang bisa diutak-atik.",
      tags:["FPS","Multiplayer","Battle Royale","Ranked"],
      url:"https://play.google.com/store/apps/details?id=com.garena.game.codm" },
    { id:"efootball", cover:"assets/covers/efootball.webp", name:"eFootball™", dev:"KONAMI", genre:"Olahraga", icon:"sports_soccer",
      rating:"4,1", reviews:"19,4 jt", downloads:"100 jt+", mode:"Sepak Bola", tile:[1,1],
      desc:"Sepak bola realistis dari KONAMI. Bangun tim impianmu, mainkan event mingguan, dan adu strategi melawan pemain lain. Siapkan sekitar 3,2 GB ruang kosong.",
      tags:["Sepak Bola","Tim Impian","Online","Event"],
      url:"https://play.google.com/store/apps/details/eFootball_2024?id=jp.konami.pesam&hl=id" },
    { id:"hsr", cover:"assets/covers/hsr.webp", name:"Honkai: Star Rail", dev:"COGNOSPHERE PTE. LTD.", genre:"RPG", icon:"rocket_launch",
      rating:"3,7", reviews:"504 rb", downloads:"10 jt+", mode:"Turn-Based", tile:[2,1],
      desc:"Naik Astral Express dan jelajahi galaksi. RPG turn-based sinematik dengan cerita sci-fi fantasi dan pertarungan strategi yang memuaskan.",
      tags:["Turn-Based","Anime","Sci-Fi","Cerita"],
      url:"https://play.google.com/store/apps/details?id=com.HoYoverse.hkrpgoversea&hl=en_SG" },
    { id:"coc", cover:"assets/covers/coc.webp", name:"Clash of Clans", dev:"Supercell", genre:"Strategi", icon:"castle",
      rating:"4,5", reviews:"61,1 jt", downloads:"500 jt+", mode:"Bangun & Serang", tile:[3,1],
      desc:"Bangun desa, latih pasukan, dan serang markas pemain lain. Strategi legendaris Supercell yang masih ramai clan war sampai sekarang.",
      tags:["Strategi","Clan War","Bangun Desa","Klasik"],
      url:"https://play.google.com/store/apps/details?id=com.supercell.clashofclans&hl=id-ID" },
    { id:"wuwa", cover:"assets/covers/wuwa.webp", name:"Wuthering Waves", dev:"HK KURO GAMES LIMITED", genre:"RPG", icon:"waves",
      rating:"4,4", reviews:"504 rb", downloads:"10 jt+", mode:"Open World", tile:[4,1],
      desc:"Action RPG open-world dengan combat cepat dan bebas di Solaris-3. Pemenang Players' Voice di The Game Awards — wajib coba buat pecinta anime RPG.",
      tags:["Open World","Anime","Action","Cerita"],
      url:"https://play.google.com/store/apps/details?id=com.kurogame.wutheringwaves.global" }
  ];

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
  var RECENT_SEARCH_KEY = "indxgams-recent-searches";
  var RECENT_VIEW_KEY = "indxgams-recently-viewed";
  var state = { category:"Semua", query:"", sort:"populer", favOnly:false, favorites:loadFavorites(),
    compare:new Set(), recentSearches:safeLoadList(RECENT_SEARCH_KEY, 6, 60),
    recentlyViewed:safeLoadList(RECENT_VIEW_KEY, 6, 120) };
  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function $(s, el){ return (el||document).querySelector(s); }
  function icon(name, cls){ return '<span class="ms' + (cls ? " " + cls : "") + '" aria-hidden="true">' + esc(name) + "</span>"; }
  /* Artwork tiap game file persegi terpisah; ditampilkan via <img object-fit:cover>
     di wadah 16/10 (kartu), 16/9 (banner detail), 16/10 (thumb) — di-crop
     proporsional, tidak pernah ditarik/gepeng. tile lama [kolom,baris] dari
     games.json dipetakan ke file artwork yang sama. */
  var TILE_COVERS = ["mlbb","pubg","genshin","ffmax","roblox","codm","efootball","hsr","coc","wuwa"];
  function coverSrc(g){
    if(g.cover) return g.cover;
    if(g.tile){
      var idx = g.tile[1] * 5 + g.tile[0];
      if(TILE_COVERS[idx]) return "assets/covers/" + TILE_COVERS[idx] + ".webp";
    }
    return "";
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
  /* Link download hanya boleh Google Play resmi — menegakkan klaim "100% link resmi". */
  function validPlayUrl(url){
    try {
      var u = new URL(String(url || "").trim());
      return u.protocol === "https:" && u.hostname === "play.google.com";
    } catch(err){ return false; }
  }
  function validHttpsUrl(url){
    try { return new URL(String(url || "").trim()).protocol === "https:"; }
    catch(err){ return false; }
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
        var hay = g.name + " " + g.dev + " " + g.genre + " " + g.tags.join(" ");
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
    } else if(state.sort === "nama"){
      list.sort(function(a,b){ return a.name.localeCompare(b.name); });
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
      grid.innerHTML =
        '<div class="empty">' +
          '<span class="ms" aria-hidden="true">search_off</span>' +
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
            '<a class="dl-btn" href="' + esc(g.url) + '" target="_blank" rel="noopener noreferrer"><span class="ms" aria-hidden="true">download</span>Download</a>' +
            '<button class="compare-btn' + (state.compare.has(g.id) ? " on" : "") + '" data-compare="' + esc(g.id) + '" type="button" aria-pressed="' + state.compare.has(g.id) + '" aria-label="Bandingkan ' + esc(g.name) + '"><span class="ms" aria-hidden="true">compare_arrows</span></button>' +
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
    var cmp = e.target.closest("[data-compare]");
    if(cmp){ toggleCompare(cmp.getAttribute("data-compare")); return; }
    var det = e.target.closest("[data-detail]");
    if(det){ openDetail(det.getAttribute("data-detail")); return; }
    if(e.target.closest("#resetFilter")) resetFilters();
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
    var big = $("#sheetFav");
    if(big && dialog.open){
      big.classList.toggle("on", fav);
      big.setAttribute("aria-pressed", fav ? "true" : "false");
      big.setAttribute("aria-label", (fav ? "Hapus dari" : "Simpan ke") + " favorit");
      var bms = big.querySelector(".ms"); if(bms) bms.classList.toggle("fill", fav);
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
      : "Game Android terpopuler, siap di-download gratis dari Google Play.";
    moveNavIndicator();
  }
  function showFavorites(){
    state.favOnly = !state.favOnly;
    syncFavUI();
    render();
    document.getElementById("katalog").scrollIntoView({ behavior:"smooth" });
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
  function openDetail(id, keepOpen){
    var g = GAMES.filter(function(x){ return x.id === id; })[0];
    if(!g) return;
    var fav = state.favorites.has(g.id);
    sheet.setAttribute("data-game", g.id);
    sheet.innerHTML =
      '<div class="sheet-cover' + (hasArt(g) ? "" : " plain") + '">' +
        coverImg(g, "sheet-cover-img") +
        (hasArt(g) ? "" : '<span class="big-icon" aria-hidden="true"><span class="ms fill" aria-hidden="true">' + esc(g.icon) + "</span></span>") +
        '<button class="icon-btn sheet-close" id="sheetClose" type="button" aria-label="Tutup detail"><span class="ms" aria-hidden="true">close</span></button>' +
      "</div>" +
      '<div class="sheet-body">' +
        '<h3 id="sheetTitle">' + esc(g.name) + "</h3>" +
        '<div class="dev" style="margin-top:6px"><span class="ms fill" aria-hidden="true">verified</span>' + esc(g.dev) + " • " + esc(g.genre) + "</div>" +
        '<div class="sheet-stats">' +
          '<div class="stat"><b><span class="ms fill star" aria-hidden="true">star</span>' + esc(g.rating) + "</b><small>Rating Play</small></div>" +
          (g.size
            ? '<div class="stat"><b><span class="ms" aria-hidden="true">storage</span>' + esc(g.size) + "</b><small>Ukuran</small></div>"
            : '<div class="stat"><b><span class="ms" aria-hidden="true">rate_review</span>' + esc(g.reviews || "\u2014") + "</b><small>Ulasan</small></div>") +
          '<div class="stat"><b><span class="ms" aria-hidden="true">download</span>' + esc(g.downloads) + "</b><small>Unduhan</small></div>" +
          '<div class="stat"><b><span class="ms" aria-hidden="true">groups</span>' + esc(g.mode) + "</b><small>Mode</small></div>" +
        "</div>" +
        '<p class="desc">' + esc(g.desc) + "</p>" +
        '<div class="tags">' + g.tags.map(function(t){
          return '<span class="tag"><span class="ms" aria-hidden="true">sell</span>' + esc(t) + "</span>";
        }).join("") + "</div>" +
        '<div class="sheet-actions">' +
          '<a class="dl-btn" href="' + esc(g.url) + '" target="_blank" rel="noopener noreferrer"><span class="ms" aria-hidden="true">download</span>Download sekarang</a>' +
          '<button class="fav-big' + (fav ? " on" : "") + '" id="sheetFav" type="button" aria-pressed="' + fav + '" aria-label="' + (fav ? "Hapus dari" : "Simpan ke") + ' favorit"><span class="ms' + (fav ? " fill" : "") + '" aria-hidden="true">favorite</span></button>' +
        "</div>" +
        '<div class="rating-bar" role="img" aria-label="Rating ' + esc(g.rating) + ' dari 5"><i style="width:' + Math.max(0, Math.min(100, (parseFloat(String(g.rating).replace(",",".")) || 0) / 5 * 100)) + '%"></i></div>' +
        '<p class="rating-note">Rating ' + esc(g.rating) + ' dari 5 di Google Play</p>' +
        '<div class="share-row">' +
          '<button class="btn btn-tonal" id="sheetShare" type="button"><span class="ms" aria-hidden="true">share</span>Bagikan</button>' +
          '<button class="btn btn-tonal" id="sheetCopy" type="button"><span class="ms" aria-hidden="true">link</span>Salin link</button>' +
          '<button class="btn btn-tonal" id="sheetCompare" type="button" aria-pressed="' + state.compare.has(g.id) + '"><span class="ms" aria-hidden="true">compare_arrows</span>' + (state.compare.has(g.id) ? "Dipilih" : "Bandingkan") + '</button>' +
        '</div>' +
        similarHTML(g) +
        '<p class="sheet-note"><span class="ms fill" aria-hidden="true">shield</span>Gratis \u2022 Link download resmi dari pemilik indxgams</p>' +
      "</div>";
    $("#sheetClose").addEventListener("click", function(){ dialog.close(); });
    $("#sheetFav").addEventListener("click", function(){ toggleFav(g.id); });
    $("#sheetShare").addEventListener("click", function(){ shareGame(g); });
    $("#sheetCopy").addEventListener("click", function(){ copyText(g.url, "Link download " + g.name + " tersalin."); });
    $("#sheetCompare").addEventListener("click", function(){ toggleCompare(g.id); });
    if(!keepOpen) recordViewed(g.id);
    if(!keepOpen && !dialog.open) dialog.showModal();
  }
  sheet.addEventListener("click", function(e){
    var btn = e.target.closest("[data-similar]");
    if(btn){ openDetail(btn.getAttribute("data-similar"), true); sheet.scrollTop = 0; }
  });
  dialog.addEventListener("click", function(e){
    var rect = sheet.getBoundingClientRect();
    if(e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom){
      dialog.close();
    }
  });

  /* ---------- panel privasi: gerbang sandi + admin (pemilik saja) ----------
     Sandi tidak pernah ditulis di kode — hanya hash SHA-256-nya.
     Ini gerbang tambahan di tampilan; keamanan aslinya tetap login
     GitHub sebagai hangxn untuk mengubah games.json. */
  var ADMIN_HASH = "b010746310e45eed49c86c744a477d4380d68a0dbd0539bb21a44f4346f12d86";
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
  $("#adminForm").addEventListener("submit", function(e){
    e.preventDefault();
    var name = $("#admName").value.trim();
    var url = $("#admUrl").value.trim();
    $("#admName").removeAttribute("aria-invalid"); $("#admUrl").removeAttribute("aria-invalid");
    if(!name){ adminMsg("Nama game wajib diisi.", true); $("#admName").setAttribute("aria-invalid","true"); $("#admName").focus(); return; }
    if(!validPlayUrl(url)){ adminMsg("Link download wajib link Google Play resmi (https://play.google.com/…). Link lain ditolak.", true); $("#admUrl").setAttribute("aria-invalid","true"); $("#admUrl").focus(); return; }
    var obj = { name:name, category:$("#admCategory").value };
    var rating = $("#admRating").value.trim();
    var downloads = $("#admDownloads").value.trim();
    var size = $("#admSize").value.trim();
    var desc = $("#admDesc").value.trim();
    if(rating) obj.rating = rating;
    if(downloads) obj.downloads = downloads;
    if(size) obj.size = size;
    if(desc) obj.description = desc;
    obj.downloadUrl = url;
    $("#admOut").value = JSON.stringify(obj, null, 2) + ",";
    adminMsg("Snippet siap. Salin, lalu tempel ke games.json di GitHub dan commit.", false);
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
     Format: array objek. Wajib: name, downloadUrl.
     Opsional: category, developer, rating, downloads, size, mode,
     description, cover (URL gambar), icon (nama Material Symbol), tags (array).
     MERGE, bukan replace: game bawaan selalu tampil, game dari games.json
     ditambahkan di sampingnya. Entri games.json dengan id/slug/nama yang sama
     dengan game bawaan menimpa (override) entri bawaan tersebut.
     Jika games.json kosong/tidak bisa dimuat (mis. pratinjau), katalog bawaan dipakai. */
  var CATEGORY_ICONS = {};
  CATEGORIES.forEach(function(c){ CATEGORY_ICONS[c.name] = c.icon; });
  function slugify(t){
    return t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "game";
  }
  function normalizeGame(raw){
    if(!raw || typeof raw !== "object") return null;
    var name = String(raw.name || "").trim();
    var url = String(raw.downloadUrl || raw.url || raw.link || "").trim();
    if(!name || !validPlayUrl(url)) return null; /* hanya link Google Play resmi */
    var genre = String(raw.category || raw.genre || "Lainnya").trim() || "Lainnya";
    var icon = String(raw.icon || "").trim();
    if(!/^[a-z0-9_]+$/.test(icon)) icon = CATEGORY_ICONS[genre] || "sports_esports";
    return {
      id: slugify(String(raw.id || name)),
      name: name,
      dev: String(raw.developer || raw.dev || "indxgams").trim() || "indxgams",
      genre: genre,
      icon: icon,
      rating: raw.rating != null && String(raw.rating).trim() ? String(raw.rating).trim() : "\u2014",
      reviews: raw.reviews != null ? String(raw.reviews).trim() : "",
      downloads: raw.downloads != null && String(raw.downloads).trim() ? String(raw.downloads).trim() : "\u2014",
      size: raw.size != null ? String(raw.size).trim() : "",
      mode: String(raw.mode || "Android").trim() || "Android",
      tile: (Array.isArray(raw.tile) && raw.tile.length === 2) ? raw.tile : null,
      cover: validHttpsUrl(raw.cover) ? String(raw.cover).trim() : "",
      desc: String(raw.description || raw.desc || "").trim(),
      tags: Array.isArray(raw.tags) ? raw.tags.map(String) : [genre],
      url: url
    };
  }
  function refreshCatalog(){
    pruneFavorites();
    buildChips();
    buildChart();
    buildSpotlight();
    buildTrending();
    buildRecent();
    renderRecentSearches();
    syncCompareUI();
    $("#heroCount").textContent = GAMES.length + " game pilihan";
    syncFavUI();
    render();
  }
  function loadGamesJson(){
    /* games.json hanya ada di repo GitHub Pages. Di pratinjau lain file itu
       memang tidak ada, jadi jangan fetch — katalog bawaan langsung dipakai
       dan konsol tetap bersih tanpa 404. */
    if(!window.fetch || !/\.github\.io$/.test(window.location.hostname)) return;
    fetch("games.json", { cache:"no-cache" }).then(function(res){
      if(!res.ok) throw new Error("games.json " + res.status);
      return res.json();
    }).then(function(data){
      var arr = Array.isArray(data) ? data : (data && Array.isArray(data.games) ? data.games : []);
      if(!arr.length) return; /* games.json kosong: katalog bawaan tetap tampil */
      /* Merge: mulai dari katalog bawaan, tambahkan game games.json.
         Dedupe/override berdasarkan id, slug id, atau slug nama. */
      var merged = BUILTIN_GAMES.slice();
      function keysOf(g){ return [g.id, slugify(g.id), slugify(g.name)]; }
      arr.forEach(function(raw){
        var g = normalizeGame(raw);
        if(!g) return;
        var gKeys = keysOf(g);
        var idx = -1;
        for(var i = 0; i < merged.length; i++){
          var mKeys = keysOf(merged[i]);
          if(gKeys.some(function(k){ return mKeys.indexOf(k) !== -1; })){ idx = i; break; }
        }
        if(idx === -1){
          merged.push(g);
        } else {
          /* Override entri yang sama di posisi semula; artwork bawaan
             dipertahankan kalau entri baru tidak membawa cover/tile. */
          if(!g.cover && !g.tile && merged[idx].tile) g.tile = merged[idx].tile;
          merged[idx] = g;
        }
      });
      GAMES = merged;
      refreshCatalog();
    }).catch(function(err){
      if(window.console && console.warn) console.warn("indxgams: games.json tidak bisa dimuat, katalog bawaan dipakai.", err);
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
      text: "Katalog game Android populer. Semua tombol download menuju Google Play resmi.",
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
    var data = { title: g.name + " — indxgams", text: "Download " + g.name + " dari Google Play resmi lewat indxgams.", url: g.url };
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
    var host = $("#spotlight"); if(!host || !GAMES.length) return;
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
            '<a class="btn btn-filled" href="' + esc(g.url) + '" target="_blank" rel="noopener noreferrer"><span class="ms" aria-hidden="true">download</span>Download</a>' +
            '<button class="btn btn-tonal" type="button" id="spotDetail"><span class="ms" aria-hidden="true">info</span>Lihat detail</button>' +
          '</div>' +
        '</div></article>';
    var b = $("#spotDetail");
    if(b) b.addEventListener("click", function(){ openDetail(g.id); });
  }
  function buildTrending(){
    var rail = $("#trendRail"); if(!rail) return;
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
        '<b>' + esc(x.name) + '</b><small>★ ' + esc(x.rating) + ' • ' + esc(x.genre) + '</small></button>';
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

  /* ---------- mode banding (maks 2 game) ---------- */
  function toggleCompare(id){
    var g = GAMES.filter(function(x){ return x.id === id; })[0];
    if(state.compare.has(id)){
      state.compare.delete(id);
      if(g) toast(g.name + " dikeluarkan dari perbandingan.", "compare_arrows");
    } else {
      if(state.compare.size >= 2){
        toast("Maksimal 2 game. Keluarkan satu dulu ya.", "info");
        return;
      }
      state.compare.add(id);
      if(g) toast(state.compare.size === 2 ? "Dua game siap dibandingkan." : g.name + " dipilih. Pilih satu game lagi.", "compare_arrows");
    }
    syncCompareUI(); syncCompareButtons();
  }
  function syncCompareButtons(){
    document.querySelectorAll("[data-compare]").forEach(function(btn){
      var on = state.compare.has(btn.getAttribute("data-compare"));
      btn.classList.toggle("on", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    var sc = $("#sheetCompare");
    if(sc && dialog.open){
      var cur = sheet.getAttribute("data-game");
      var on2 = cur && state.compare.has(cur);
      sc.setAttribute("aria-pressed", on2 ? "true" : "false");
      sc.innerHTML = icon("compare_arrows") + (on2 ? "Dipilih" : "Bandingkan");
    }
  }
  function syncCompareUI(){
    var tray = $("#compareTray"); if(!tray) return;
    var games = Array.from(state.compare).map(function(id){
      return GAMES.filter(function(g){ return g.id === id; })[0];
    }).filter(Boolean);
    tray.hidden = !games.length;
    $("#compareLabel").textContent = games.length === 2 ? "Siap dibandingkan" : "Pilih 1 game lagi";
    $("#compareNames").textContent = games.map(function(g){ return g.name; }).join("  vs  ");
    $("#compareGo").disabled = games.length !== 2;
  }
  var compareClearBtn = $("#compareClear");
  if(compareClearBtn) compareClearBtn.addEventListener("click", function(){
    state.compare.clear(); syncCompareUI(); syncCompareButtons();
    toast("Pilihan banding dibersihkan.", "close");
  });
  var compareGoBtn = $("#compareGo");
  if(compareGoBtn) compareGoBtn.addEventListener("click", function(){
    var games = Array.from(state.compare).map(function(id){
      return GAMES.filter(function(g){ return g.id === id; })[0];
    }).filter(Boolean);
    if(games.length !== 2) return;
    var a = games[0], b = games[1];
    function num(v){ return parseFloat(String(v).replace(",", ".")) || 0; }
    function col(g, other){
      function row(label, val, win){
        return '<div class="cmp-row"><span>' + label + '</span><b' + (win ? ' class="win"' : '') + '>' + esc(val) + '</b></div>';
      }
      return '<div class="compare-col">' +
        '<div class="cc-cover' + (hasArt(g) ? "" : " plain") + '">' + coverImg(g, "cover-img") + '</div>' +
        '<div class="cc-body"><h4>' + esc(g.name) + '</h4>' +
        row("Rating", g.rating, num(g.rating) > num(other.rating)) +
        row("Unduhan", g.downloads, parseDownloads(g.downloads) > parseDownloads(other.downloads)) +
        row("Ukuran", g.size || "—", parseSize(g.size) < parseSize(other.size)) +
        row("Kategori", g.genre, false) +
        row("Mode", g.mode, false) +
        row("Developer", g.dev, false) +
        '<a class="dl-btn" style="margin-top:14px" href="' + esc(g.url) + '" target="_blank" rel="noopener noreferrer"><span class="ms" aria-hidden="true">download</span>Download</a>' +
        '</div></div>';
    }
    $("#compareSheet").innerHTML =
      '<h3 id="compareTitle">Bandingkan game</h3>' +
      '<p style="color:var(--on-surface-variant);margin:0">Yang unggul di tiap baris ditandai warna tema.</p>' +
      '<div class="compare-grid">' + col(a, b) + col(b, a) + '</div>' +
      '<div class="admin-actions" style="margin-top:20px"><button class="btn btn-tonal" type="button" id="compareClose">Tutup</button></div>';
    $("#compareClose").addEventListener("click", function(){ $("#compareDialog").close(); });
    var cd = $("#compareDialog");
    if(!cd.open) cd.showModal();
  });
  var compareDialogEl = $("#compareDialog");
  if(compareDialogEl) compareDialogEl.addEventListener("click", function(e){
    var rect = $("#compareSheet").getBoundingClientRect();
    if(e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) compareDialogEl.close();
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
    if(e.key === "Escape"){
      [dialog, adminDialog, compareDialogEl, themeDialog].forEach(function(d){ if(d && d.open) d.close(); });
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
        var sel = e.target.closest("[data-fav]") ? "[data-fav]" : e.target.closest("[data-compare]") ? "[data-compare]" : "[data-detail]";
        var t = next.querySelector(sel) || next.querySelector("[data-detail]");
        if(t) t.focus();
      }
    }
  });

  /* ---------- online / offline ---------- */
  function syncOnline(showToast){
    var pill = $("#offlinePill");
    if(pill) pill.hidden = navigator.onLine;
    if(showToast) toast(navigator.onLine ? "Koneksi kembali. Selamat mabar!" : "Kamu offline. Katalog tetap bisa dibuka.", navigator.onLine ? "wifi" : "wifi_off");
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

  /* ---------- PWA (hanya di GitHub Pages) + tombol pasang ---------- */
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
    if("serviceWorker" in navigator){
      if(navigator.serviceWorker.controller){
        var swUpdated = false;
        navigator.serviceWorker.addEventListener("controllerchange", function(){
          if(swUpdated) return; swUpdated = true;
          toast("Versi baru indxgams tersedia.", "refresh", "Muat ulang", function(){ window.location.reload(); });
        });
      }
      window.addEventListener("load", function(){
        navigator.serviceWorker.register("sw.js").catch(function(){});
      });
    }
  }


  /* katalog bawaan langsung tampil; games.json menyusul tanpa CLS */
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
