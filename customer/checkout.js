let splitN = 1;
const STAGES = [
  { key: "new", label: "Customer ordered", sub: "Request placed" },
  { key: "confirmed", label: "Waiter confirmed", sub: "Table acknowledged" },
  { key: "preparing", label: "Kitchen preparing", sub: "Food in progress" },
  { key: "ready", label: "Ready", sub: "Food is at the pass" },
  { key: "served", label: "Served", sub: "At the table" },
  { key: "completed", label: "Completed", sub: "Dining closed" },
];

function session(){
  return ID.SESSION || { role: "customer", name: "Guest", mobile: "", tableId: 8 };
}

function currentOrder(){
  const sess = session();
  return ID.STATE.orders.find(order => order.id === sess.currentOrderId)
    || ID.STATE.orders.find(order => order.tableId === sess.tableId && order.customerName === sess.name)
    || ID.STATE.orders.find(order => order.tableId === sess.tableId)
    || null;
}

function renderReview(){
  const cart = ID.getCart();
  const el = document.getElementById("reviewItems");
  if(!el) return;
  if(!cart.length){
    el.innerHTML = `<div class="text-faint" style="padding:30px 0; text-align:center;">No items yet — <a href="menu.html" style="color:var(--amber);">go back to the menu</a>.</div>`;
  } else {
    el.innerHTML = cart.map(item => {
      const dish = ID.findDish(item.id);
      return `<div class="cart-item">
        <div class="ic">${dish.imageHint || dish.emoji}</div>
        <div class="info"><div class="name">${dish.name}</div><div class="note">₹${dish.price} × ${item.qty} · ${dish.prepMin} min</div></div>
        <div class="mono" style="font-weight:600;">₹${dish.price * item.qty}</div>
      </div>`;
    }).join("");
  }
  const subtotal = ID.cartTotal();
  const tax = Math.round(subtotal * 0.05);
  document.getElementById("rSubtotal").textContent = `₹${subtotal}`;
  document.getElementById("rTax").textContent = `₹${tax}`;
  document.getElementById("rTotal").textContent = `₹${subtotal + tax}`;
  updateSplitPreview();
}

function changeSplit(delta){
  splitN = Math.max(1, Math.min(8, splitN + delta));
  document.getElementById("splitCount").textContent = splitN;
  updateSplitPreview();
}

function updateSplitPreview(){
  const total = ID.cartTotal() + Math.round(ID.cartTotal() * 0.05);
  const per = (total / splitN).toFixed(2);
  document.getElementById("splitPreview").textContent = splitN > 1 ? `≈ ₹${per} per guest across ${splitN} guests` : "Paying as one bill";
}

function flowState(order){
  if(!order) return 0;
  return Math.min(5, {
    new: 0,
    confirmed: 1,
    preparing: 2,
    ready: 3,
    served: 4,
    completed: 5,
  }[order.stage] ?? 0);
}

function renderFlow(order){
  const stageIndex = flowState(order);
  const el = document.getElementById("flowSteps");
  if(!el || !order){
    if(el) el.innerHTML = `<div class="text-faint" style="padding:24px 0; text-align:center;">No live order yet. Place your order to see the journey here.</div>`;
    return;
  }
  el.innerHTML = STAGES.map((stage, index) => {
    const cls = index < stageIndex ? "done" : (index === stageIndex ? "current" : "");
    return `<div class="of-step ${cls}">
      <div class="of-line ${index <= stageIndex ? 'done' : ''}"></div>
      <div class="of-node">${index < stageIndex ? '✓' : (index===0?'🧾':index===1?'🧑‍🍳':index===2?'🔥':index===3?'🍽️':index===4?'✅':'🎉')}</div>
      <div class="of-label">${stage.label}</div>
      <div class="of-sub">${stage.sub}</div>
    </div>`;
  }).join("");
  document.getElementById("orderId").textContent = order.id;
  document.getElementById("waitVal").textContent = `${Math.max(4, order.etaMin || 0)} min`;
}

function renderComplaintList(){
  const el = document.getElementById("complaintList");
  if(!el) return;
  const sess = session();
  const complaints = ID.COMPLAINTS.filter(item => item.tableId === sess.tableId || item.mobile === sess.mobile);
  if(!complaints.length){
    el.innerHTML = `<div class="text-faint" style="padding:18px 0; text-align:center;">No complaints submitted yet.</div>`;
    return;
  }
  el.innerHTML = complaints.map(complaint => {
    const statusMap = {
      submitted: ["chip-warn", "Submitted"],
      under_review: ["chip-ai", "Under Review"],
      in_progress: ["chip-crit", "In Progress"],
      resolved: ["chip-ok", "Resolved"],
    }[complaint.status] || ["chip-neutral", complaint.status];
    return `<div class="request-row" style="border-top:1px solid var(--hairline);">
      <div class="ic">${complaint.type === "Food problem" ? "🍲" : complaint.type === "Payment problem" ? "💳" : complaint.type === "Table problem" ? "🪑" : complaint.type === "Service problem" ? "🛎️" : "⚠️"}</div>
      <div style="flex:1;">
        <div style="display:flex; justify-content:space-between; gap:8px; align-items:center;">
          <b style="font-size:13px;">${complaint.type}</b>
          <span class="chip ${statusMap[0]}"><span class="chip-dot"></span>${statusMap[1]}</span>
        </div>
        <p class="text-dim" style="font-size:12.5px; margin-top:4px;">${complaint.description}</p>
        <p class="text-faint" style="font-size:11.5px; margin-top:4px;">${complaint.managerReply || 'Awaiting manager response.'}</p>
      </div>
    </div>`;
  }).join("");
}

function renderComplaintSummary(){
  const order = currentOrder();
  const form = document.getElementById("complaintOrderId");
  if(form) form.textContent = order ? order.id : "No active order";
  const table = document.getElementById("complaintTable");
  if(table) table.textContent = `Table ${session().tableId || 8}`;
}

function placeOrder(){
  if(!ID.getCart().length){ toast("Your order is empty", "Add a dish first.", "⚠️"); return; }
  const sess = session();
  const order = ID.placeOrder({
    name: sess.name,
    mobile: sess.mobile,
    tableId: sess.tableId,
    guests: 2,
    note: "Placed from customer checkout",
  });
  if(!order) return;
  document.getElementById("reviewState").style.display = "none";
  document.getElementById("trackState").style.display = "block";
  document.getElementById("complaintState").style.display = "block";
  toast("Order placed!", `#${order.id} sent straight to the restaurant flow.`, "🔥");
  renderTracking();
}

function submitComplaint(){
  const type = document.getElementById("issueType").value;
  const description = document.getElementById("issueDescription").value.trim();
  if(!description){
    toast("Write a short description", "Tell us what needs attention.", "⚠️");
    return;
  }
  const sess = session();
  const complaint = ID.createComplaint({
    type,
    description,
    tableId: sess.tableId,
    orderId: currentOrder() ? currentOrder().id : "",
    customerName: sess.name,
    mobile: sess.mobile,
    priority: type === "Payment problem" ? "high" : "medium",
  });
  document.getElementById("issueDescription").value = "";
  toast("Complaint submitted", `Ticket ${complaint.id} is now in the manager queue.`, "📝");
  renderComplaintList();
}

function renderTracking(){
  const order = currentOrder();
  const reviewState = document.getElementById("reviewState");
  const trackState = document.getElementById("trackState");
  const complaintState = document.getElementById("complaintState");
  if(order){
    reviewState.style.display = "none";
    trackState.style.display = "block";
    complaintState.style.display = "block";
    renderFlow(order);
  } else {
    reviewState.style.display = "block";
    trackState.style.display = "none";
    complaintState.style.display = "block";
    document.getElementById("flowSteps").innerHTML = `<div class="text-faint" style="padding:24px 0; text-align:center;">Your active order will appear here after checkout.</div>`;
  }
  document.querySelector(".chip.chip-ok").innerHTML = `<span class="chip-dot"></span>Table ${session().tableId || 8}`;
  const tableOrder = order || { waiter: 'Team', tableId: session().tableId || 8 };
  document.getElementById("tableStatusValue").textContent = `Table ${session().tableId || 8} · ${order ? 'Order active' : 'Seated'}`;
  document.getElementById("tableStatusSub").textContent = `Waiter: ${tableOrder.waiter || 'Team'}`;
  renderComplaintSummary();
  renderComplaintList();
}

function startNewOrder(){
  ID.clearCart();
  const sess = session();
  if(sess){
    delete sess.currentOrderId;
    ID.saveSession(sess);
  }
  location.href = "menu.html";
}

function bindStars(){
  document.querySelectorAll("#stars span").forEach(star=>{
    star.addEventListener("click", ()=>{
      const value = parseInt(star.dataset.star, 10);
      document.querySelectorAll("#stars span").forEach(item=>{
        item.textContent = parseInt(item.dataset.star, 10) <= value ? "★" : "☆";
        item.style.color = parseInt(item.dataset.star, 10) <= value ? "var(--amber)" : "var(--ink)";
      });
      toast("Thanks for the rating", `You rated this visit ${value} star${value===1 ? '' : 's'}.`, "⭐");
    });
  });
}

window.addEventListener("id:state-changed", renderTracking);
window.addEventListener("id:cart-changed", renderReview);

document.addEventListener("DOMContentLoaded", ()=>{
  renderReview();
  renderTracking();
  bindStars();
  document.getElementById("placeOrderBtn").addEventListener("click", placeOrder);
  document.getElementById("submitComplaintBtn").addEventListener("click", submitComplaint);
  document.getElementById("startNewOrderBtn").addEventListener("click", startNewOrder);
});
