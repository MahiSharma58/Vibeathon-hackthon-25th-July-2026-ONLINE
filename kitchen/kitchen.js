const STAGES = [
  { key: "new", label: "New", icon: "🆕" },
  { key: "confirmed", label: "Confirmed", icon: "🧾" },
  { key: "delayed", label: "Delayed", icon: "⚠️" },
  { key: "preparing", label: "Preparing", icon: "👨‍🍳" },
  { key: "ready", label: "Ready", icon: "✅" },
];

const NEXT_STAGE = { new: "confirmed", confirmed: "preparing", delayed: "preparing", preparing: "ready", ready: null };
const NEXT_LABEL = { new: "Confirm from pass", confirmed: "Start preparing", delayed: "Resume prep", preparing: "Mark ready", ready: null };

function fmtTimer(min){
  if(min >= 0) return `${min}m elapsed`;
  return `${Math.abs(min)}m over`;
}

function updateShell(){
  const who = document.querySelector(".role-badge .who");
  if(who){
    who.innerHTML = `<b>${(ID.SESSION && ID.SESSION.name) || 'Main Kitchen'}</b>Kitchen Ops · Grill & Sauté`;
  }
  const orders = ID.KITCHEN_ORDERS;
  const chip = document.querySelector(".topbar .chip");
  if(chip){
    const delayed = orders.filter(order => order.stage === "delayed").length;
    chip.innerHTML = `<span class="chip-dot"></span>${delayed} delayed ticket${delayed===1?'':'s'}`;
  }
  const sub = document.getElementById("clock");
  if(sub){
    sub.textContent = `${orders.length} TICKETS ACTIVE · KITCHEN LOAD: ${orders.length > 6 ? 'HIGH' : 'MODERATE'}`;
  }
}

function renderKDS(){
  const orders = ID.KITCHEN_ORDERS;
  const wrap = document.getElementById("kdsCols");
  wrap.innerHTML = STAGES.map(stage=>{
    const list = orders.filter(order => {
      if(stage.key === "new") return order.stage === "new";
      return order.stage === stage.key;
    });
    return `
      <div class="kds-col">
        <div class="kds-col-head">
          <h3>${stage.icon} ${stage.label}</h3>
          <span class="kds-count">${list.length}</span>
        </div>
        <div class="kds-stack">
          ${list.map(order => renderTicket(order)).join("") || `<div class="text-faint" style="font-size:12px; padding:10px 4px;">Nothing here right now</div>`}
        </div>
      </div>`;
  }).join("");
  updateShell();
}

function renderTicket(order){
  const next = NEXT_STAGE[order.stage];
  const over = order.etaMin < 0;
  return `
    <div class="ticket panel ${order.stage}">
      <div class="ticket-head">
        <div>
          <div class="table">Table ${order.tableId}</div>
          <div class="order-id">${order.id}</div>
        </div>
        <span class="priority-flag priority-${order.priority}">${order.priority.toUpperCase()}</span>
      </div>
      <div class="ticket-items">
        <ul>
          ${order.items.map(item => `<li><span>${item.name}</span><span>×${item.qty}</span></li>`).join("")}
        </ul>
      </div>
      <div class="ticket-foot">
        <span class="ticket-timer ${over?'over':''}">${over ? `⏱ ${Math.abs(order.etaMin)}m over ETA` : `⏱ ETA ${order.etaMin}m`}</span>
        <span class="text-faint mono" style="font-size:10.5px;">${fmtTimer(order.placedMin)}</span>
      </div>
      <div class="ticket-actions">
        ${next ? `<button class="btn btn-primary btn-sm" onclick="advanceTicket('${order.id}')">${NEXT_LABEL[order.stage]}</button>` : `<button class="btn btn-ghost btn-sm" onclick="serveTicket('${order.id}')">Mark served</button>`}
      </div>
    </div>`;
}

function advanceTicket(id){
  const order = ID.KITCHEN_ORDERS.find(item => item.id === id);
  if(!order) return;
  const next = NEXT_STAGE[order.stage];
  if(!next) return;
  ID.advanceOrder(id, next, "Kitchen");
  toast("Ticket updated", `${id} → ${next}`, "🔥");
  renderKDS();
}

function serveTicket(id){
  ID.advanceOrder(id, "completed", "Kitchen");
  toast("Order served", `${id} delivered to the table.`, "✅");
  renderKDS();
}

function tickBoard(){
  // Mutate state properly through the state layer instead of a stale snapshot
  ID.updateState(function(state) {
    const active = state.orders.find(order => order.stage === "new" || order.stage === "confirmed" || order.stage === "delayed" || order.stage === "preparing");
    if(active){
      active.placedMin += 1;
      active.etaMin -= 1;
      if(active.etaMin < 0 && active.stage === "preparing"){
        active.stage = "delayed";
        active.kitchenStage = "delayed";
        toast("Ticket delayed", `${active.id} · Table ${active.tableId} slipped past ETA.`, "⚠️");
      }
    }
  });
  renderKDS();
}

window.addEventListener("id:state-changed", renderKDS);

setInterval(tickBoard, 20000);

document.addEventListener("DOMContentLoaded", ()=>{
  renderKDS();
});
