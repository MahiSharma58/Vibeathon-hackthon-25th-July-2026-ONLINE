let activeCat = "All";
let activeFilters = new Set();

function currentSession(){
  return ID.SESSION || { role: "customer", name: "Guest", tableId: 8, cartKey: "table-8" };
}

function spiceLabel(n){ return n===0 ? "No spice" : "🌶".repeat(n); }

function currentTableLabel(){
  const session = currentSession();
  return session.tableId ? `Table ${session.tableId}` : "Table 8";
}

function renderHeader(){
  const chip = document.querySelector(".topnav .chip");
  if(chip){
    chip.innerHTML = `<span class="chip-dot"></span>${currentTableLabel()} · Live dining`;
  }
  const title = document.querySelector(".topnav .brand .text-faint");
  if(title) title.textContent = ` ${currentSession().name || "Guest"}`;
}

function renderCategories(){
  const rail = document.getElementById("catRail");
  rail.innerHTML = ID.CATEGORIES.map(category => `<div class="cat-pill ${category===activeCat?'active':''}" data-cat="${category}">${category}</div>`).join("");
  rail.querySelectorAll(".cat-pill").forEach(pill=>{
    pill.addEventListener("click", ()=>{
      activeCat = pill.dataset.cat;
      renderCategories();
      renderDishes();
    });
  });
}

function passesFilters(dish){
  if(activeCat!=="All" && dish.cat!==activeCat) return false;
  if(activeFilters.has("veg") && !dish.veg) return false;
  if(activeFilters.has("avail") && !dish.avail) return false;
  if(activeFilters.has("mild") && dish.spice>1) return false;
  return true;
}

function recommendation(){
  const session = currentSession();
  const dish = ID.MENU.find(item => item.veg && item.avail && item.price <= 420 && item.spice <= 2) || ID.MENU.find(item => item.avail) || ID.MENU[0];
  const tableNo = session.tableId || 8;
  return {
    dish,
    reason: tableNo % 2 === 0 ? "Your table has leaned toward balanced, comfort-forward dishes." : "Based on the current dining pace, this dish is moving quickly from the pass.",
    why: [
      `Fits your table budget`,
      `Preparation time is ${dish.prepMin} min`,
      `${dish.veg ? "Vegetarian" : "Chef-special"}`,
      dish.avail ? `Available now` : `Temporarily unavailable`,
    ],
  };
}

function renderRecommendation(){
  const rec = recommendation();
  const box = document.getElementById("recommendationBlock");
  if(!box) return;
  box.innerHTML = `
    <div class="ai-reco panel">
      <div class="ai-reco-head">
        <div class="ic">✦</div>
        <div>
          <div style="font-weight:600; font-size:14.5px;">IntelliDine recommends: <span style="color:var(--ai);">${rec.dish.name}</span></div>
          <div class="text-faint" style="font-size:11.5px;">${rec.reason}</div>
        </div>
      </div>
      <p class="text-dim" style="font-size:13px; margin-bottom:10px;">${rec.dish.description}</p>
      <div class="ai-reason-grid">
        <div class="ai-reason"><div class="k">Budget</div><div class="v">₹${rec.dish.price}</div></div>
        <div class="ai-reason"><div class="k">Taste</div><div class="v">94%</div></div>
        <div class="ai-reason"><div class="k">Diet</div><div class="v">${rec.dish.diet}</div></div>
        <div class="ai-reason"><div class="k">Ready in</div><div class="v">${rec.dish.prepMin} min</div></div>
      </div>
      <button class="btn btn-primary btn-sm" style="margin-top:16px;" onclick="quickAdd('${rec.dish.id}')">Add to order — ₹${rec.dish.price}</button>
      <div class="text-faint" style="font-size:11.5px; margin-top:10px;">${rec.why.join(" · ")}</div>
    </div>`;
}

function dishMeta(dish){
  const ingredients = (dish.ingredients || []).slice(0,4).join(", ");
  const allergens = dish.allergens && dish.allergens.length ? `⚠ ${dish.allergens.join(", ")}` : "Allergen light";
  return `${ingredients}${ingredients ? " · " : ""}${allergens}`;
}

function renderDishes(){
  const grid = document.getElementById("dishGrid");
  const dishes = ID.MENU.filter(passesFilters);
  const cart = ID.getCart();
  if(!dishes.length){
    grid.innerHTML = `<div class="text-faint" style="grid-column:1/-1; padding:40px 0; text-align:center;">No dishes match those filters right now.</div>`;
    return;
  }
  grid.innerHTML = dishes.map(dish=>{
    const inCart = cart.find(item => item.id === dish.id);
    const qty = inCart ? inCart.qty : 0;
    return `
      <div class="dish-card panel reveal in">
        <div class="dish-thumb" style="background:linear-gradient(160deg, rgba(228,101,47,.18), rgba(141,122,240,.08));">
          ${dish.imageHint || dish.emoji}
          <span class="avail-chip chip ${dish.avail?'chip-ok':'chip-crit'}">${dish.avail?'Available':'Sold out'}</span>
          <span class="spice mono text-faint">${spiceLabel(dish.spice)}</span>
        </div>
        <div class="dish-name">${dish.name}</div>
        <p class="text-faint" style="font-size:12px; line-height:1.4;">${dish.description}</p>
        <div class="dish-meta">
          ${dish.tags.map(tag => `<span class="dish-tag">${tag}</span>`).join("")}
          <span class="dish-tag">${dish.diet}</span>
          <span class="dish-tag">${dish.prepMin} min</span>
          <span class="dish-tag">${dishMeta(dish)}</span>
        </div>
        <div class="dish-foot">
          <span class="dish-price">₹${dish.price}</span>
          ${dish.avail ? (
            qty > 0
              ? `<div class="add-pill"><button class="qty-btn" onclick="changeQty('${dish.id}',-1)">−</button><span class="count">${qty}</span><button class="qty-btn" onclick="changeQty('${dish.id}',1)">+</button></div>`
              : `<button class="btn btn-primary btn-sm" onclick="changeQty('${dish.id}',1)">Add</button>`
          ) : `<button class="btn btn-ghost btn-sm" disabled>Unavailable</button>`}
        </div>
      </div>`;
  }).join("");
}

function changeQty(id, delta){
  ID.addToCart(id, delta);
  const dish = ID.findDish(id);
  if(delta > 0) toast("Added to order", dish.name, "✅");
  else if(delta < 0) toast("Updated cart", dish.name, "🧾");
  renderDishes();
  renderCart();
}

function quickAdd(id){
  changeQty(id, 1);
}

function renderCart(){
  const cart = ID.getCart();
  const count = ID.cartCount();
  const countLabel = document.getElementById("cartCountLbl");
  const totalLabel = document.getElementById("cartTotalLbl");
  if(countLabel) countLabel.textContent = `${count} item${count===1?'':'s'}`;
  if(totalLabel) totalLabel.textContent = `₹${ID.cartTotal()}`;
  const fab = document.getElementById("cartFab");
  if(fab) fab.style.display = count>0 ? "flex" : "none";

  const itemsEl = document.getElementById("cartItems");
  if(!itemsEl) return;
  if(!cart.length){
    itemsEl.innerHTML = `<div class="text-faint" style="padding:30px 0; text-align:center; font-size:13px;">Your table cart is empty. Add a dish to get started.</div>`;
  } else {
    itemsEl.innerHTML = cart.map(item=>{
      const dish = ID.findDish(item.id);
      return `<div class="cart-item">
        <div class="ic">${dish.imageHint || dish.emoji}</div>
        <div class="info">
          <div class="name">${dish.name}</div>
          <div class="note">₹${dish.price} × ${item.qty} · ${dish.prepMin} min · ${dish.diet}</div>
        </div>
        <div class="add-pill"><button class="qty-btn" onclick="changeQty('${dish.id}',-1)">−</button><span class="count">${item.qty}</span><button class="qty-btn" onclick="changeQty('${dish.id}',1)">+</button></div>
      </div>`;
    }).join("");
  }
  const subtotal = ID.cartTotal();
  const tax = Math.round(subtotal * 0.05);
  const subtotalEl = document.getElementById("sumSubtotal");
  const taxEl = document.getElementById("sumTax");
  const totalEl = document.getElementById("sumTotal");
  if(subtotalEl) subtotalEl.textContent = `₹${subtotal}`;
  if(taxEl) taxEl.textContent = `₹${tax}`;
  if(totalEl) totalEl.textContent = `₹${subtotal + tax}`;
}

function toggleCart(open){
  const drawer = document.getElementById("cartDrawer");
  const scrim = document.getElementById("scrim");
  if(drawer) drawer.classList.toggle("open", open);
  if(scrim) scrim.classList.toggle("show", open);
}

function renderDiningContext(){
  renderHeader();
  const status = ID.getSummary();
  const waitChip = document.querySelector(".chip.chip-warn");
  if(waitChip){
    const baseWait = Math.max(4, 8 + status.activeOrders);
    const kitchenLoadBonus = status.kitchenDelayed > 0 ? status.kitchenDelayed * 2 : 0;
    waitChip.innerHTML = `⏱ Estimated wait to table: <b style="margin-left:4px;">${baseWait + kitchenLoadBonus} min</b>`;
  }
  
  // Update dining intelligence banner with dynamic data
  const intelBanner = document.querySelector(".panel[style*='linear-gradient']");
  if(intelBanner){
    const intelText = intelBanner.querySelector(".text-dim");
    if(intelText){
      const loadFactor = status.activeOrders > 5 ? "slower" : "faster";
      const percentage = status.activeOrders > 5 ? "12%" : "18%";
      intelText.innerHTML = `Based on current kitchen pace and table preferences, preparation time is <b>${percentage} ${loadFactor}</b> than average tonight.`;
    }
  }
}

function bindFilters(){
  document.querySelectorAll(".filter-chip").forEach(chip=>{
    chip.addEventListener("click", ()=>{
      const filter = chip.dataset.filter;
      if(activeFilters.has(filter)){
        activeFilters.delete(filter);
        chip.classList.remove("active");
      } else {
        activeFilters.add(filter);
        chip.classList.add("active");
      }
      renderDishes();
    });
  });
}

window.addEventListener("id:cart-changed", renderCart);
window.addEventListener("id:state-changed", ()=>{
  renderDiningContext();
  renderRecommendation();
  renderCart();
});

document.addEventListener("DOMContentLoaded", ()=>{
  renderDiningContext();
  renderCategories();
  renderRecommendation();
  bindFilters();
  renderDishes();
  renderCart();
});
