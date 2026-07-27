function session(){
  return ID.SESSION || { role: "manager", name: "Rohan Verma", email: "rohan@intellidine.ai" };
}

function updateShell(){
  const who = document.querySelector(".role-badge .who");
  if(who){
    who.innerHTML = `<b>${session().name}</b>Owner · ${ID.getState().restaurant.branch}`;
  }
  const topSub = document.querySelector(".topbar .sub");
  if(topSub){
    topSub.textContent = `${new Date().toLocaleDateString([], { weekday: 'long' }).toUpperCase()} · LIVE SERVICE`;
  }
}

function renderCopilot(){
  const el = document.getElementById("copilotList");
  const summary = ID.getSummary();
  const insights = [
    {
      icon: "📈",
      title: "Kitchen load is high",
      body: `${summary.activeOrders} active orders are moving through the restaurant right now.`,
      action: "Prioritize confirmed tables and clear ready tickets first",
    },
    {
      icon: "⚠️",
      title: "Low-stock items need review",
      body: `${summary.lowStock} ingredients are in the warning band or critical band.`,
      action: "Restock critical ingredients before the dinner rush peaks",
    },
    {
      icon: "⏱️",
      title: "Table turnover is slower on the back section",
      body: `Tables assigned to busy servers are staying occupied longer than the floor average.`,
      action: "Rebalance sections or free a busser to clean faster",
    },
    {
      icon: "💬",
      title: "Customer support is active",
      body: `${ID.COMPLAINTS.filter(item => item.status !== 'resolved').length} complaint(s) are awaiting follow-up.`,
      action: "Reply to unresolved complaints and close the loop",
    },
  ];
  el.innerHTML = insights.map(item => `
    <div class="copilot-item">
      <div class="ic">${item.icon}</div>
      <div class="body">
        <b>${item.title}</b>
        <p>${item.body}</p>
        <span class="action">→ ${item.action}</span>
      </div>
    </div>
  `).join("");
}

function renderMiniDishRank(){
  const el = document.getElementById("miniDishRank");
  const max = Math.max(...ID.TOP_DISHES.map(dish => dish.orders));
  el.innerHTML = ID.TOP_DISHES.slice(0,4).map((dish, index)=>`
    <div class="dish-rank">
      <span class="rank">${index + 1}</span>
      <div class="bar"><i style="width:${(dish.orders / max * 100).toFixed(0)}%"></i></div>
      <span class="val">${dish.orders}</span>
    </div>
  `).join("");
  const full = document.getElementById("dishRankFull");
  if(full){
    full.innerHTML = ID.TOP_DISHES.map((dish, index)=>`
      <div class="dish-rank">
        <span class="rank">${index + 1}</span>
        <span style="width:170px; flex-shrink:0; font-size:13px;">${dish.name}</span>
        <div class="bar"><i style="width:${(dish.orders / max * 100).toFixed(0)}%"></i></div>
        <span class="val">${dish.orders} orders</span>
      </div>
    `).join("");
  }
}

function riskColor(risk){
  return { low: "var(--ok)", med: "var(--warn)", high: "var(--warn)", critical: "var(--crit)" }[risk] || "var(--ok)";
}

function riskChip(risk){
  const map = { low: ["chip-ok", "Healthy"], med: ["chip-warn", "Watch"], high: ["chip-warn", "Low stock"], critical: ["chip-crit", "Critical"] };
  const pair = map[risk] || map.low;
  return `<span class="chip ${pair[0]}"><span class="chip-dot"></span>${pair[1]}</span>`;
}

function renderInventory(){
  const el = document.getElementById("inventoryList");
  el.innerHTML = ID.INVENTORY.map(item => {
    const pct = Math.min(100, (item.stock / (item.unit === "kg" ? 40 : 15)) * 100);
    return `
      <div class="ingredient-row">
        <span class="ing-name">${item.name}</span>
        <div class="ing-bar"><i style="width:${pct.toFixed(0)}%; background:${riskColor(item.risk)};"></i></div>
        <span class="ing-meta">${item.stock}${item.unit} · depletes ${item.depletion}</span>
        <button class="btn btn-ghost btn-sm" onclick="restockItem('${item.id}')">Restock</button>
        ${riskChip(item.risk)}
      </div>`;
  }).join("");
}

function renderMetrics(){
  const summary = ID.getSummary();
  document.getElementById("managerRevenue").textContent = `₹${summary.revenue.toLocaleString()}`;
  document.getElementById("managerOrders").textContent = String(summary.activeOrders);
  document.getElementById("managerOccupancy").textContent = `${Math.round((summary.occupiedTables / ID.TABLES.length) * 100)}%`;
  document.getElementById("managerWait").textContent = `${Math.max(8, 10 + summary.kitchenDelayed)} min`;
  document.getElementById("managerRevenueDelta").textContent = `▲ ${summary.activeOrders > 0 ? Math.min(18, summary.activeOrders * 2) : 0}% vs early shift`;
  document.getElementById("managerOrdersDelta").textContent = `${summary.activeOrders} running tickets across floor and pass`;
  document.getElementById("managerOccupancyDelta").textContent = `${ID.TABLES.filter(table => table.status === 'free').length} tables free`;
  document.getElementById("managerWaitDelta").textContent = `${summary.kitchenDelayed} delayed order${summary.kitchenDelayed === 1 ? '' : 's'} in kitchen`;
}

function renderTables(){
  const el = document.getElementById("tableBoard");
  const ordered = ID.TABLES.map(table => {
    const activeOrders = ID.KITCHEN_ORDERS.filter(order => order.tableId === table.id && order.stage !== 'completed').length;
    return `<div class="request-row" style="padding:12px 0; border-bottom:1px solid var(--hairline);">
      <div class="ic">🪑</div>
      <div style="flex:1;">
        <div style="display:flex; justify-content:space-between; gap:8px; align-items:center;">
          <b style="font-size:13px;">Table ${table.id}</b>
          ${statusChip(table.status)}
        </div>
        <p class="text-faint" style="font-size:11.5px; margin-top:3px;">Waiter ${table.waiter} · ${table.guests || 0} guest(s) · ${table.since || 'open'}</p>
        <p class="text-dim" style="font-size:12px; margin-top:4px;">${activeOrders} active order${activeOrders === 1 ? '' : 's'}</p>
      </div>
    </div>`;
  }).join("");
  el.innerHTML = ordered;
}

function statusChip(status){
  const map = {
    free: ["chip-ok", "Free"],
    occupied: ["chip-neutral", "Occupied"],
    waiting: ["chip-warn", "Waiting"],
    cleaning: ["chip-ai", "Cleaning"],
  };
  const pair = map[status] || map.free;
  return `<span class="chip ${pair[0]}"><span class="chip-dot"></span>${pair[1]}</span>`;
}

function renderActivity(){
  const el = document.getElementById("activityFeed");
  el.innerHTML = ID.ACTIVITY_FEED.slice(0, 10).map(entry => `
    <div class="request-row" style="padding:12px 0; border-bottom:1px solid var(--hairline);">
      <div class="ic">${entry.category === 'customer' ? '🍽️' : entry.category === 'waiter' ? '🧑‍🍳' : entry.category === 'kitchen' ? '🔥' : entry.category === 'manager' ? '📊' : '✦'}</div>
      <div style="flex:1;">
        <div style="display:flex; justify-content:space-between; gap:8px; align-items:center;">
          <b style="font-size:13px;">${entry.message}</b>
          <span class="text-faint mono" style="font-size:10.5px;">${entry.time}</span>
        </div>
        <p class="text-dim" style="font-size:12px; margin-top:4px;">${entry.meta || 'Live restaurant update'}</p>
      </div>
    </div>
  `).join("");
}

function complaintStatusChip(status){
  const map = {
    submitted: ["chip-warn", "Submitted"],
    under_review: ["chip-ai", "Under Review"],
    in_progress: ["chip-crit", "In Progress"],
    resolved: ["chip-ok", "Resolved"],
  };
  const pair = map[status] || ["chip-neutral", status];
  return `<span class="chip ${pair[0]}"><span class="chip-dot"></span>${pair[1]}</span>`;
}

function renderComplaints(){
  const el = document.getElementById("complaintBoard");
  el.innerHTML = ID.COMPLAINTS.map(item => `
    <div class="request-row" style="padding:14px 0; border-bottom:1px solid var(--hairline); align-items:flex-start;">
      <div class="ic">${item.type === 'Payment problem' ? '💳' : item.type === 'Table problem' ? '🪑' : item.type === 'Service problem' ? '🛎️' : '⚠️'}</div>
      <div style="flex:1;">
        <div style="display:flex; justify-content:space-between; gap:8px; align-items:center; flex-wrap:wrap;">
          <b style="font-size:13px;">${item.type} · Table ${item.tableId} · ${item.id}</b>
          ${complaintStatusChip(item.status)}
        </div>
        <p class="text-dim" style="font-size:12.5px; margin-top:4px;">${item.description}</p>
        <p class="text-faint" style="font-size:11.5px; margin-top:4px;">Customer: ${item.customerName} · ${item.mobile || 'no mobile'} · Order ${item.orderId || 'n/a'}</p>
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;">
          <button class="btn btn-ghost btn-sm" onclick="advanceComplaint('${item.id}')">Next status</button>
          <button class="btn btn-primary btn-sm" onclick="replyComplaint('${item.id}')">Reply</button>
        </div>
        ${item.managerReply ? `<p class="text-faint" style="font-size:11.5px; margin-top:8px;">Reply: ${item.managerReply}</p>` : ''}
      </div>
    </div>
  `).join("") || `<div class="text-faint" style="padding:18px 0; text-align:center;">No complaints open right now.</div>`;
}

function renderStaffActivity(){
  const el = document.getElementById("staffActivityList");
  if(!el) return;
  
  const waiters = ID.STATE.waiters || [];
  el.innerHTML = waiters.map(waiter => {
    const assignedTables = ID.TABLES.filter(table => table.waiter === waiter.name);
    const activeOrders = ID.KITCHEN_ORDERS.filter(order => assignedTables.some(table => table.id === order.tableId) && order.stage !== 'completed').length;
    
    return `
      <div class="request-row" style="padding:12px 0; border-bottom:1px solid var(--hairline);">
        <div class="ic">🧑‍🍳</div>
        <div style="flex:1;">
          <div style="display:flex; justify-content:space-between; gap:8px; align-items:center;">
            <b style="font-size:13px;">${waiter.name}</b>
            <span class="chip chip-ok"><span class="chip-dot"></span>On shift</span>
          </div>
          <p class="text-dim" style="font-size:12px; margin-top:3px;">${waiter.section} · ${assignedTables.length} tables · ${activeOrders} active orders</p>
        </div>
      </div>`;
  }).join("");
}

function advanceComplaint(id){
  const complaint = ID.COMPLAINTS.find(item => item.id === id);
  if(!complaint) return;
  const next = { submitted: 'under_review', under_review: 'in_progress', in_progress: 'resolved', resolved: 'resolved' }[complaint.status];
  ID.updateComplaint(id, { status: next });
  toast('Complaint updated', `${id} moved to ${next.replace('_', ' ')}`, '📝');
  renderComplaints();
  renderMetrics();
}

function replyComplaint(id){
  const response = prompt('Write a manager reply for this complaint');
  if(response === null) return;
  if(!response.trim()) return;
  ID.updateComplaint(id, { managerReply: response.trim(), status: ID.COMPLAINTS.find(item => item.id === id).status === 'submitted' ? 'under_review' : ID.COMPLAINTS.find(item => item.id === id).status });
  toast('Reply sent', `Complaint ${id} now has a manager response.`, '💬');
  renderComplaints();
}

function restockItem(id){
  ID.restockInventory(id, 5);
  toast('Inventory updated', 'Stock replenished for the selected ingredient.', '📦');
  renderInventory();
}

function renderCharts(){
  drawBarChart(document.getElementById("chartPeak"), ID.PEAK_HOURS.map(point => point.h), ID.PEAK_HOURS.map(point => point.v), "#E4652F");
  drawLineChart(document.getElementById("chartRevenue"), ID.REVENUE_WEEK.map(point => point.d), ID.REVENUE_WEEK.map(point => point.v), "#8D7AF0");
}

function drawBarChart(canvas, labels, values, color){
  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = canvas.clientWidth || canvas.width;
  const height = canvas.clientHeight || canvas.height;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);
  const max = Math.max(...values, 1);
  const pad = { top: 12, right: 12, bottom: 24, left: 28 };
  const chartW = width - pad.left - pad.right;
  const chartH = height - pad.top - pad.bottom;
  ctx.strokeStyle = "rgba(243,236,223,0.08)";
  ctx.beginPath();
  ctx.moveTo(pad.left, pad.top);
  ctx.lineTo(pad.left, pad.top + chartH);
  ctx.lineTo(pad.left + chartW, pad.top + chartH);
  ctx.stroke();
  const barW = chartW / labels.length * 0.68;
  labels.forEach((label, index) => {
    const x = pad.left + (chartW / labels.length) * index + ((chartW / labels.length) - barW) / 2;
    const barH = (values[index] / max) * (chartH - 20);
    const y = pad.top + chartH - barH;
    ctx.fillStyle = color;
    roundRect(ctx, x, y, barW, barH, 6);
    ctx.fill();
    ctx.fillStyle = getComputedStyle(document.body).getPropertyValue('--ink-faint').trim() || '#8C8275';
    ctx.font = "11px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(label, x + barW / 2, height - 8);
  });
}

function drawLineChart(canvas, labels, values, color){
  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = canvas.clientWidth || canvas.width;
  const height = canvas.clientHeight || canvas.height;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);
  const max = Math.max(...values, 1);
  const pad = { top: 16, right: 12, bottom: 24, left: 30 };
  const chartW = width - pad.left - pad.right;
  const chartH = height - pad.top - pad.bottom;
  const points = values.map((value, index) => ({
    x: pad.left + (chartW / (values.length - 1 || 1)) * index,
    y: pad.top + chartH - (value / max) * (chartH - 12),
  }));
  ctx.strokeStyle = "rgba(243,236,223,0.08)";
  ctx.beginPath();
  ctx.moveTo(pad.left, pad.top);
  ctx.lineTo(pad.left, pad.top + chartH);
  ctx.lineTo(pad.left + chartW, pad.top + chartH);
  ctx.stroke();
  const gradient = ctx.createLinearGradient(0, pad.top, 0, pad.top + chartH);
  gradient.addColorStop(0, "rgba(141,122,240,0.22)");
  gradient.addColorStop(1, "rgba(141,122,240,0.02)");
  ctx.beginPath();
  points.forEach((point, index) => {
    if(index === 0) ctx.moveTo(point.x, point.y);
    else ctx.lineTo(point.x, point.y);
  });
  ctx.lineTo(points[points.length - 1].x, pad.top + chartH);
  ctx.lineTo(points[0].x, pad.top + chartH);
  ctx.closePath();
  ctx.fillStyle = gradient;
  ctx.fill();
  ctx.beginPath();
  points.forEach((point, index) => {
    if(index === 0) ctx.moveTo(point.x, point.y);
    else ctx.lineTo(point.x, point.y);
  });
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.stroke();
  points.forEach(point => {
    ctx.beginPath();
    ctx.arc(point.x, point.y, 3, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  });
  ctx.fillStyle = getComputedStyle(document.body).getPropertyValue('--ink-faint').trim() || '#8C8275';
  ctx.font = "11px Inter, sans-serif";
  ctx.textAlign = "center";
  labels.forEach((label, index) => ctx.fillText(label, points[index].x, height - 8));
}

function roundRect(ctx, x, y, width, height, radius){
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function generateQRCode(){
  const tableId = document.getElementById("qrTableSelect").value;
  const display = document.getElementById("qrCodeDisplay");
  const canvas = document.getElementById("qrCodeCanvas");
  const tableNumber = document.getElementById("qrTableNumber");
  
  // Generate a simple visual QR code representation
  const qrSize = 150;
  const qrHTML = `
    <div style="
      width: ${qrSize}px;
      height: ${qrSize}px;
      background: white;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(25, 1fr);
      gap: 1px;
      padding: 10px;
      border-radius: 8px;
    ">
      ${generateQRPattern(tableId)}
    </div>
  `;
  
  canvas.innerHTML = qrHTML;
  tableNumber.textContent = tableId;
  display.style.display = "block";
  
  toast("QR Code Generated", `Table ${tableId} QR code ready for printing`, "📱");
}

function generateQRPattern(tableId){
  // Simple visual pattern that looks like a QR code
  let pattern = "";
  const seed = parseInt(tableId) * 7;
  for(let i = 0; i < 625; i++){
    const isBlack = (i + seed) % 3 === 0 || (i * seed) % 7 === 0;
    // Add corner markers
    const isCorner = (i < 50 && (i % 25 < 7 || i < 175 && i % 25 < 7)) || 
                     (i > 574 && (i % 25 > 17 || i > 599 && i % 25 > 17)) ||
                     (i % 25 < 7 && i > 549);
    pattern += `<div style="background: ${isCorner || isBlack ? '#000' : '#fff'}; width: 100%; height: 100%;"></div>`;
  }
  return pattern;
}

function printQRCode(){
  const tableId = document.getElementById("qrTableSelect").value;
  const printWindow = window.open("", "_blank");
  printWindow.document.write(`
    <html>
    <head>
      <title>Table ${tableId} QR Code - IntelliDine AI</title>
      <style>
        body { font-family: Arial, sans-serif; text-align: center; padding: 40px; }
        .qr-container { margin: 20px auto; display: inline-block; }
        h1 { margin-bottom: 10px; }
        p { color: #666; margin-bottom: 30px; }
      </style>
    </head>
    <body>
      <h1>Table ${tableId}</h1>
      <p>Scan to order from IntelliDine AI</p>
      <div class="qr-container">${document.getElementById("qrCodeCanvas").innerHTML}</div>
      <p><strong>IntelliDine AI - Restaurant Operating System</strong></p>
      <script>window.onload = function() { window.print(); }</script>
    </body>
    </html>
  `);
  printWindow.document.close();
}

function renderAll(){
  updateShell();
  renderMetrics();
  renderCopilot();
  renderMiniDishRank();
  renderTables();
  renderActivity();
  renderComplaints();
  renderInventory();
  renderStaffActivity();
}

function wireSidebarTabs(){
  document.querySelectorAll("[data-tab-nav]").forEach(item => {
    item.addEventListener("click", ()=>{
      document.querySelectorAll("[data-tab-nav]").forEach(link => link.classList.remove("active"));
      item.classList.add("active");
      const tab = document.querySelector(`.tab[data-tab="${item.dataset.tabNav}"]`);
      if(tab) tab.click();
    });
  });
}

window.addEventListener("id:state-changed", ()=>{
  renderAll();
  renderCharts();
});

document.addEventListener("DOMContentLoaded", ()=>{
  wireSidebarTabs();
  renderAll();
  renderCharts();
});
