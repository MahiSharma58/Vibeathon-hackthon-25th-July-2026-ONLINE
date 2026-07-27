function session(){
  return ID.SESSION || { role: "waiter", name: "Meera R.", section: "Floor 1" };
}

function myTables(){
  return ID.TABLES.filter(table => table.waiter === session().name);
}

function statusChip(status){
  const map = {
    free: { cls: "chip-ok", label: "Free" },
    occupied: { cls: "chip-neutral", label: "Occupied" },
    waiting: { cls: "chip-warn", label: "Needs attention" },
    cleaning: { cls: "chip-ai", label: "Cleaning" },
  };
  const state = map[status] || map.free;
  return `<span class="chip ${state.cls}"><span class="chip-dot"></span>${state.label}</span>`;
}

function updateShell(){
  const who = document.querySelector(".role-badge .who");
  if(who){
    who.innerHTML = `<b>${session().name}</b>Waiter · ${session().section || 'Floor 1'}`;
  }
  const chip = document.querySelector(".topbar .chip");
  if(chip){
    chip.innerHTML = `<span class="chip-dot"></span>On shift · ${myTables().length} tables`;
  }
}

function renderTables(){
  const el = document.getElementById("waiterTables");
  el.innerHTML = myTables().map(table=>{
    const order = ID.KITCHEN_ORDERS.find(item => item.tableId === table.id && item.stage !== "completed");
    return `
      <div class="tbl-card panel ${table.status==='waiting'?'alert':''}">
        ${table.status==='waiting' ? '<span class="ping"></span>' : ''}
        <div class="tnum">T${table.id}</div>
        <div class="tstatus">${statusChip(table.status)}</div>
        <div class="tguests">${table.guests>0 ? table.guests + " guests · since " + table.since : "Ready to seat"}</div>
        <div style="margin-top:10px; display:flex; gap:8px; justify-content:center; flex-wrap:wrap;">
          ${table.status === 'waiting' ? `<button class="btn btn-primary btn-sm" onclick="updateTableState(${table.id}, 'occupied')">Seat</button>` : ''}
          <button class="btn btn-ghost btn-sm" onclick="updateTableState(${table.id}, 'cleaning')">Clean</button>
        </div>
        ${order ? `<div class="text-faint" style="font-size:11px; margin-top:10px;">${order.id} · ${order.stage}</div>` : ''}
      </div>`;
  }).join("");
}

function renderRequests(){
  const el = document.getElementById("requestList");
  el.innerHTML = ID.WAITER_REQUESTS.map((request, index)=>`
    <div class="request-row" style="${index>0?'border-top:1px solid var(--hairline);':''}">
      <div class="ic">${request.type==='Bill Request'?'💳':request.type==='Order Delay'?'⏱️':request.type==='Feedback'?'⭐':'🔔'}</div>
      <div style="flex:1;">
        <div style="display:flex; justify-content:space-between; gap:8px; align-items:center;">
          <b style="font-size:13px;">Table ${request.table} · ${request.type}</b>
          <span class="text-faint mono" style="font-size:10.5px; white-space:nowrap;">${request.time}</span>
        </div>
        <p class="text-dim" style="font-size:12.5px; margin-top:3px;">${request.note}</p>
        <button class="btn btn-ghost btn-sm" style="margin-top:8px;" onclick="resolveRequest('${request.id}', this)">${request.urgent ? 'Attend now' : 'Mark handled'}</button>
      </div>
    </div>
  `).join("");
}

function renderOrders(){
  const el = document.getElementById("orderStatusList");
  const orders = ID.KITCHEN_ORDERS.filter(order => myTables().some(table => table.id === order.tableId) && order.stage !== 'completed');
  if(!orders.length){
    el.innerHTML = `<div class="text-faint" style="padding:24px 0; text-align:center;">No active orders for your tables right now.</div>`;
    return;
  }
  el.innerHTML = orders.map(order=>{
    const stageMap = { new:["chip-ai", "Awaiting confirmation"], confirmed:["chip-warn", "Kitchen notified"], preparing:["chip-warn", "Preparing"], delayed:["chip-crit", "Delayed"], ready:["chip-ok", "Ready to serve"], served:["chip-neutral", "Served"], completed:["chip-ok", "Completed"] };
    const stage = stageMap[order.stage] || ["chip-neutral", order.stage];
    const actionLabel = order.stage === 'new' ? 'Confirm order' : order.stage === 'confirmed' ? 'Send to kitchen' : order.stage === 'preparing' ? 'Mark ready' : order.stage === 'delayed' ? 'Resume kitchen' : order.stage === 'ready' ? 'Serve table' : 'Close order';
    return `<div class="cart-item">
      <div class="ic">🍴</div>
      <div class="info">
        <div class="name">${order.id} · Table ${order.tableId}</div>
        <div class="note">${order.items.map(item => item.qty + '× ' + item.name).join(', ')} · Wait ${Math.max(4, order.etaMin)} min</div>
      </div>
      <div style="display:flex; flex-direction:column; gap:8px; align-items:flex-end;">
        <span class="chip ${stage[0]}"><span class="chip-dot"></span>${stage[1]}</span>
        <button class="btn btn-primary btn-sm" onclick="advanceOrderState('${order.id}')">${actionLabel}</button>
      </div>
    </div>`;
  }).join("");
}

function resolveRequest(id, btn){
  const row = btn.closest(".request-row");
  row.style.transition = "opacity .3s, transform .3s";
  row.style.opacity = "0";
  row.style.transform = "translateX(20px)";
  toast("Request resolved", "Guest has been notified.", "✅");
  setTimeout(()=>row.remove(), 300);
}

function updateTableState(id, status){
  ID.updateTable(id, { status, since: status === 'occupied' ? new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) : ID.findTable(id).since });
  toast("Table updated", `Table ${id} is now ${status}.`, "🪑");
  renderTables();
}

function advanceOrderState(orderId){
  const order = ID.KITCHEN_ORDERS.find(item => item.id === orderId);
  if(!order) return;
  const nextMap = { new: 'confirmed', confirmed: 'preparing', preparing: 'ready', delayed: 'preparing', ready: 'served', served: 'completed' };
  const next = nextMap[order.stage] || 'completed';
  ID.advanceOrder(orderId, next, session().name);
  if(next === 'ready'){
    toast('Order ready', `Table ${order.tableId} can be served.`, '🍽️');
  } else {
    toast('Order updated', `${order.id} moved to ${next}.`, '🔥');
  }
  renderAll();
}

function renderAll(){
  updateShell();
  renderTables();
  renderRequests();
  renderOrders();
}

function switchWaiterTab(tabName){
  document.querySelectorAll("[data-waiter-tab]").forEach(item => {
    item.classList.toggle("active", item.dataset.waiterTab === tabName);
  });
  
  const tablesSection = document.querySelector(".grid[style*='1.5fr 1fr']");
  const requestsSection = document.getElementById("requestList");
  const ordersSection = document.getElementById("orderStatusList");
  
  if(tabName === "tables"){
    if(tablesSection) tablesSection.style.display = "grid";
    if(requestsSection && requestsSection.parentElement) requestsSection.parentElement.parentElement.style.display = "block";
    if(ordersSection && ordersSection.parentElement) ordersSection.parentElement.style.display = "block";
  } else if(tabName === "requests"){
    if(tablesSection) tablesSection.style.display = "none";
    if(requestsSection && requestsSection.parentElement) requestsSection.parentElement.parentElement.style.display = "block";
    if(ordersSection && ordersSection.parentElement) ordersSection.parentElement.style.display = "none";
  } else if(tabName === "orders"){
    if(tablesSection) tablesSection.style.display = "none";
    if(requestsSection && requestsSection.parentElement) requestsSection.parentElement.parentElement.style.display = "none";
    if(ordersSection && ordersSection.parentElement) ordersSection.parentElement.style.display = "block";
  }
}

function wireWaiterTabs(){
  document.querySelectorAll("[data-waiter-tab]").forEach(item => {
    item.addEventListener("click", () => switchWaiterTab(item.dataset.waiterTab));
  });
}

window.addEventListener("id:state-changed", renderAll);

document.addEventListener("DOMContentLoaded", ()=>{
  wireWaiterTabs();
  renderAll();
  setTimeout(()=>{ toast("Order ready", "Table 2 · Truffle Mushroom Risotto ready to serve.", "🍽️"); }, 5000);
});
