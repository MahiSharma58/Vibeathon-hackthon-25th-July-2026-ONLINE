/* ==========================================================================
   IntelliDine AI — shared front-end utilities
========================================================================== */

/* ---------- toasts ---------- */
function toast(title, body, icon){
  icon = icon || "🔔";
  let stack = document.querySelector(".toast-stack");
  if(!stack){
    stack = document.createElement("div");
    stack.className = "toast-stack";
    document.body.appendChild(stack);
  }
  const el = document.createElement("div");
  el.className = "toast";
  el.innerHTML = `<span class="ic">${icon}</span><div class="msg"><b>${title}</b><span>${body||""}</span></div>`;
  stack.appendChild(el);
  setTimeout(()=>{ el.style.transition="opacity .35s, transform .35s"; el.style.opacity="0"; el.style.transform="translateX(30px)"; setTimeout(()=>el.remove(),350); }, 3600);
}

/* ---------- reveal on scroll ---------- */
function initReveal(){
  const items = document.querySelectorAll(".reveal");
  if(!items.length) return;
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold:0.15 });
  items.forEach(i=>io.observe(i));
}

/* ---------- tabs (generic) ---------- */
function initTabs(root){
  root = root || document;
  root.querySelectorAll("[data-tabs]").forEach(group=>{
    const tabs = group.querySelectorAll(".tab");
    const panes = document.querySelectorAll(`[data-pane-group="${group.dataset.tabs}"]`);
    tabs.forEach(tab=>{
      tab.addEventListener("click", ()=>{
        tabs.forEach(t=>t.classList.remove("active"));
        tab.classList.add("active");
        panes.forEach(p=>p.classList.toggle("active", p.dataset.pane===tab.dataset.tab));
      });
    });
  });
}

/* ---------- mobile nav active state ---------- */
function markActiveNav(){
  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("[data-nav]").forEach(a=>{
    if(a.getAttribute("data-nav")===path) a.classList.add("active");
  });
}

function applyTheme(theme){
  const next = theme === "light" ? "light" : "dark";
  document.body.setAttribute("data-theme", next);
  document.querySelectorAll("[data-theme-toggle]").forEach(btn=>{
    btn.textContent = next === "dark" ? "☀ Light" : "🌙 Dark";
  });
}

function hydrateTheme(){
  if(window.ID && typeof ID.THEME !== "undefined") applyTheme(ID.THEME);
}

function injectThemeToggle(){
  const anchors = [document.querySelector(".topnav-inner"), document.querySelector(".topbar")].filter(Boolean);
  anchors.forEach(anchor=>{
    if(anchor.querySelector("[data-theme-toggle]")) return;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn btn-ghost btn-sm";
    button.setAttribute("data-theme-toggle", "true");
    button.textContent = ID && ID.THEME === "light" ? "🌙 Dark" : "☀ Light";
    button.addEventListener("click", ()=>{
      if(!window.ID || typeof ID.toggleTheme !== "function") return;
      const next = ID.toggleTheme();
      applyTheme(next);
      toast("Theme updated", `${next === "dark" ? "Dark" : "Light"} mode is active.`, next === "dark" ? "🌙" : "☀️");
    });
    anchor.appendChild(button);
  });
}

function injectRoleBadge(){
  const topbar = document.querySelector(".topbar");
  if(!topbar || topbar.querySelector("[data-role-session]")) return;
  const session = window.ID && ID.SESSION;
  const badge = document.createElement("div");
  badge.setAttribute("data-role-session", "true");
  badge.className = "chip chip-neutral";
  badge.style.marginLeft = "auto";
  badge.innerHTML = `<span class="chip-dot"></span>${session ? session.role.toUpperCase() : "GUEST"}`;
  topbar.appendChild(badge);
}

function initRouteProtection(){
  if(window.ID && typeof ID.guardRoute === "function") ID.guardRoute();
}

function wireStateEvents(){
  window.addEventListener("id:state-changed", ()=>{
    hydrateTheme();
  });
}

/* ==========================================================================
   THE RESTAURANT PULSE — signature living visualization.
   Draws an ECG-style activity waveform plus small "order" dots travelling
   Customer -> Waiter -> Kitchen -> Ready along a base line. Used (in
   different sizes) on the landing hero and inside dashboards, so the same
   motif recurs everywhere: the system is always visibly "alive".
========================================================================== */
function initPulse(canvas, opts){
  opts = opts || {};
  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio||1, 2);
  let W,H;
  const stations = opts.stations || ["Customer","Waiter","Kitchen","Ready"];
  const accent = opts.accent || "#E4652F";
  const accent2 = opts.accent2 || "#8D7AF0";
  const lineColor = opts.lineColor || "rgba(243,236,223,0.5)";
  const bg = opts.transparent ? null : null;

  function resize(){
    const rect = canvas.getBoundingClientRect();
    W = rect.width; H = rect.height || canvas.height;
    canvas.width = W*dpr; canvas.height = H*dpr;
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  resize();
  window.addEventListener("resize", resize);

  // moving order dots
  const dots = [];
  function spawnDot(){
    dots.push({ t:0, speed: 0.0028 + Math.random()*0.0018, lane: Math.random()*0.5+0.25 });
  }
  for(let i=0;i<3;i++){ spawnDot(); dots[dots.length-1].t = Math.random(); }

  let tPrev = performance.now();
  let spawnTimer = 0;

  function drawWave(baseY, amp, phase, color, width){
    ctx.beginPath();
    for(let x=0;x<=W;x+=4){
      const p = x/W;
      // ecg-like spikes near station points
      let y = baseY;
      const spikePositions = [0.15,0.4,0.62,0.85];
      let spike = 0;
      spikePositions.forEach((sp,idx)=>{
        const d = Math.abs(p-sp);
        const localT = (phase*0.6 + idx*1.7) % (Math.PI*2);
        const pulseFactor = (Math.sin(localT)*0.5+0.5);
        spike += Math.max(0, 1-d*22) * amp * (0.5+pulseFactor);
      });
      y -= spike;
      y += Math.sin(p*14 + phase) * 1.2;
      if(x===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
    }
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineJoin="round"; ctx.lineCap="round";
    ctx.stroke();
  }

  function frame(now){
    const dt = now - tPrev; tPrev = now;
    const phase = now/700;
    ctx.clearRect(0,0,W,H);

    // station gridlines + labels
    const baseY = H*0.62;
    ctx.strokeStyle = "rgba(243,236,223,0.08)";
    ctx.lineWidth=1;
    ctx.beginPath(); ctx.moveTo(0,baseY); ctx.lineTo(W,baseY); ctx.stroke();

    // background wave (ai/prediction layer, subtler, behind)
    drawWave(baseY-2, 22, phase*0.8+2, "rgba(141,122,240,0.35)", 1.5);
    // main activity wave
    drawWave(baseY, 30, phase, accent, 2.2);

    // station markers
    const stationX = [0.08,0.36,0.64,0.92];
    ctx.font = "600 10px 'IBM Plex Mono', monospace";
    stationX.forEach((sx,i)=>{
      const x = sx*W;
      ctx.beginPath();
      ctx.arc(x, baseY, 4.5, 0, Math.PI*2);
      ctx.fillStyle = i===2 ? accent : "rgba(243,236,223,0.55)";
      ctx.fill();
      if(opts.showLabels!==false){
        ctx.fillStyle = "rgba(243,236,223,0.55)";
        ctx.textAlign = i===0?"left":(i===stationX.length-1?"right":"center");
        ctx.fillText(stations[i], x, H-10);
      }
    });

    // traveling order dots
    spawnTimer += dt;
    if(spawnTimer>1400 && dots.length<6){ spawnDot(); spawnTimer=0; }
    for(let i=dots.length-1;i>=0;i--){
      const d = dots[i];
      d.t += d.speed*dt;
      if(d.t>=1){ dots.splice(i,1); continue; }
      const x = d.t*W;
      const y = baseY - 30*Math.max(0, 1-Math.min(...stationX.map(sx=>Math.abs(d.t-sx)))*22)*0.6 - 8;
      ctx.beginPath();
      ctx.arc(x, y, 3.2, 0, Math.PI*2);
      ctx.fillStyle = accent2;
      ctx.shadowColor = accent2; ctx.shadowBlur = 8;
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

document.addEventListener("DOMContentLoaded", ()=>{
  initRouteProtection();
  initReveal();
  initTabs();
  markActiveNav();
  hydrateTheme();
  injectThemeToggle();
  injectRoleBadge();
  wireStateEvents();
  document.querySelectorAll("[data-pulse]").forEach(c=>{
    initPulse(c, {
      accent: c.dataset.accent, showLabels: c.dataset.labels!=="false",
      stations: c.dataset.stations ? c.dataset.stations.split(",") : undefined
    });
  });
});
