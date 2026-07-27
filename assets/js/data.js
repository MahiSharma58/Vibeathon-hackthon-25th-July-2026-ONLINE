/* ==========================================================================
   IntelliDine AI — shared mock data + lightweight state layer
   Everything lives under window.ID (IntelliDine Data) so every page —
   customer, waiter, kitchen, manager — reads from the same "restaurant".
   Structures are written to look API-ready (flat objects/arrays with ids)
   so swapping in a real backend later is a data-source change, not a
   UI rewrite.
========================================================================== */
(function(){

  const MENU = [
    { id:"d1", name:"Paneer Tikka Masala", cat:"Mains", price:340, spice:2, veg:true, tags:["Chef's Pick"], allergens:["Dairy"], avail:true, prepMin:14, emoji:"🍛" },
    { id:"d2", name:"Butter Chicken", cat:"Mains", price:420, spice:1, veg:false, tags:["Bestseller"], allergens:["Dairy"], avail:true, prepMin:16, emoji:"🍗" },
    { id:"d3", name:"Hakka Noodles", cat:"Mains", price:260, spice:2, veg:true, tags:[], allergens:["Gluten","Soy"], avail:true, prepMin:11, emoji:"🍜" },
    { id:"d4", name:"Tandoori Prawns", cat:"Starters", price:480, spice:3, veg:false, tags:["Limited"], allergens:["Shellfish"], avail:false, prepMin:15, emoji:"🍤" },
    { id:"d5", name:"Crispy Corn Chaat", cat:"Starters", price:220, spice:2, veg:true, tags:[], allergens:[], avail:true, prepMin:9, emoji:"🌽" },
    { id:"d6", name:"Golden Dragon Rolls", cat:"Starters", price:260, spice:1, veg:true, tags:["New"], allergens:["Gluten"], avail:true, prepMin:10, emoji:"🥟" },
    { id:"d7", name:"Truffle Mushroom Risotto", cat:"Mains", price:390, spice:0, veg:true, tags:["Chef's Pick"], allergens:["Dairy"], avail:true, prepMin:18, emoji:"🍚" },
    { id:"d8", name:"Charcoal Grilled Salmon", cat:"Mains", price:560, spice:0, veg:false, tags:[], allergens:["Fish"], avail:true, prepMin:19, emoji:"🐟" },
    { id:"d9", name:"Belgian Dark Chocolate Fondant", cat:"Desserts", price:230, spice:0, veg:true, tags:["Bestseller"], allergens:["Dairy","Gluten","Egg"], avail:true, prepMin:12, emoji:"🍫" },
    { id:"d10", name:"Saffron Kulfi", cat:"Desserts", price:170, spice:0, veg:true, tags:[], allergens:["Dairy","Nuts"], avail:true, prepMin:4, emoji:"🍨" },
    { id:"d11", name:"Masala Chai Creme Brulee", cat:"Desserts", price:210, spice:0, veg:true, tags:["New"], allergens:["Dairy","Egg"], avail:true, prepMin:8, emoji:"🍮" },
    { id:"d12", name:"Cold Pressed Watermelon Cooler", cat:"Beverages", price:140, spice:0, veg:true, tags:[], allergens:[], avail:true, prepMin:3, emoji:"🍹" },
    { id:"d13", name:"Virgin Espresso Mojito", cat:"Beverages", price:180, spice:0, veg:true, tags:["New"], allergens:[], avail:true, prepMin:5, emoji:"🥤" },
    { id:"d14", name:"Sourdough Garlic Bread", cat:"Starters", price:190, spice:0, veg:true, tags:[], allergens:["Gluten"], avail:true, prepMin:8, emoji:"🥖" },
  ];

  const CATEGORIES = ["All","Starters","Mains","Desserts","Beverages"];

  const TABLES = [
    { id:1,  status:"free",     guests:0, waiter:"Meera R." },
    { id:2,  status:"occupied", guests:3, waiter:"Meera R.", since:"7:12 PM" },
    { id:3,  status:"occupied", guests:2, waiter:"Arjun K.", since:"7:40 PM" },
    { id:4,  status:"waiting",  guests:4, waiter:"Meera R.", since:"7:52 PM" },
    { id:5,  status:"free",     guests:0, waiter:"Arjun K." },
    { id:6,  status:"occupied", guests:5, waiter:"Meera R.", since:"7:05 PM" },
    { id:7,  status:"free",     guests:0, waiter:"Priya S." },
    { id:8,  status:"occupied", guests:2, waiter:"Priya S.", since:"8:01 PM" },
    { id:9,  status:"cleaning", guests:0, waiter:"Priya S." },
    { id:10, status:"occupied", guests:6, waiter:"Arjun K.", since:"6:48 PM" },
    { id:11, status:"waiting",  guests:2, waiter:"Priya S.", since:"8:10 PM" },
    { id:12, status:"occupied", guests:3, waiter:"Meera R.", since:"7:58 PM" },
    { id:13, status:"free",     guests:0, waiter:"Arjun K." },
    { id:14, status:"occupied", guests:4, waiter:"Priya S.", since:"7:30 PM" },
    { id:15, status:"free",     guests:0, waiter:"Meera R." },
  ];

  const KITCHEN_ORDERS = [
    { id:"K-241", table:8,  items:[{n:"Butter Chicken",q:2},{n:"Garlic Naan",q:3}], stage:"new", priority:"high", placedMin:1, etaMin:16 },
    { id:"K-240", table:3,  items:[{n:"Paneer Tikka Masala",q:1},{n:"Jeera Rice",q:1}], stage:"preparing", priority:"med", placedMin:6, etaMin:8 },
    { id:"K-238", table:10, items:[{n:"Charcoal Grilled Salmon",q:2}], stage:"preparing", priority:"high", placedMin:11, etaMin:3 },
    { id:"K-236", table:6,  items:[{n:"Hakka Noodles",q:2},{n:"Golden Dragon Rolls",q:1}], stage:"delayed", priority:"high", placedMin:19, etaMin:-4 },
    { id:"K-234", table:2,  items:[{n:"Truffle Mushroom Risotto",q:1}], stage:"ready", priority:"low", placedMin:22, etaMin:0 },
    { id:"K-233", table:14, items:[{n:"Tandoori Prawns",q:1},{n:"Sourdough Garlic Bread",q:2}], stage:"ready", priority:"med", placedMin:20, etaMin:0 },
    { id:"K-231", table:12, items:[{n:"Crispy Corn Chaat",q:2}], stage:"new", priority:"low", placedMin:2, etaMin:9 },
  ];

  const INVENTORY = [
    { id:"i1", name:"Tomatoes",       stock:18, unit:"kg", depletion:"Tonight, 9:40 PM", demand:"high",   risk:"low"  },
    { id:"i2", name:"Paneer",         stock:6,  unit:"kg", depletion:"Tonight, 8:50 PM", demand:"high",   risk:"high" },
    { id:"i3", name:"Basmati Rice",   stock:34, unit:"kg", depletion:"Tomorrow, 1:20 PM", demand:"med",  risk:"low"  },
    { id:"i4", name:"Salmon Fillets", stock:9,  unit:"pcs", depletion:"Tonight, 9:10 PM", demand:"high",  risk:"high" },
    { id:"i5", name:"Mozzarella",     stock:4,  unit:"kg", depletion:"Tonight, 8:30 PM", demand:"med",   risk:"high" },
    { id:"i6", name:"Prawns",         stock:2,  unit:"kg", depletion:"Already low",       demand:"high",  risk:"critical" },
    { id:"i7", name:"Dark Chocolate", stock:11, unit:"kg", depletion:"Tomorrow, 6:00 PM", demand:"low",  risk:"low"  },
  ];

  const AI_INSIGHTS = [
    { icon:"📈", title:"Paneer Tikka demand rising", body:"Expected to increase 32% between 7:00–9:00 PM based on today's reservation pattern.", action:"Prep extra paneer marinade before 6:30 PM" },
    { icon:"⚠️", title:"Prawns running critical", body:"Current stock covers roughly 6 more orders at tonight's pace.", action:"Move Tandoori Prawns to 86 list or reorder now" },
    { icon:"⏱️", title:"Kitchen load climbing", body:"Average ticket time is up 4 min over the last hour — table 6 is past SLA.", action:"Reassign a support chef to the grill station" },
    { icon:"💬", title:"Sentiment dip on desserts", body:"Two recent reviews mention slow dessert delivery after 8 PM.", action:"Stage kulfi & fondant plating in advance during peak" },
  ];

  const PEAK_HOURS = [
    {h:"12p",v:32},{h:"1p",v:58},{h:"2p",v:41},{h:"3p",v:18},{h:"4p",v:12},
    {h:"5p",v:22},{h:"6p",v:47},{h:"7p",v:82},{h:"8p",v:96},{h:"9p",v:74},{h:"10p",v:38}
  ];

  const TOP_DISHES = [
    {name:"Butter Chicken", orders:184},
    {name:"Paneer Tikka Masala", orders:151},
    {name:"Choc. Fondant", orders:122},
    {name:"Hakka Noodles", orders:98},
    {name:"Truffle Risotto", orders:76},
  ];

  const REVENUE_WEEK = [
    {d:"Mon",v:42000},{d:"Tue",v:38500},{d:"Wed",v:45200},{d:"Thu",v:51000},
    {d:"Fri",v:68400},{d:"Sat",v:81200},{d:"Sun",v:73900}
  ];

  const WAITER_REQUESTS = [
    { id:"r1", table:6, type:"Assistance", note:"Guest requesting water refill", time:"2 min ago", urgent:false },
    { id:"r2", table:11, type:"Bill Request", note:"Table ready to pay & split bill 2 ways", time:"1 min ago", urgent:true },
    { id:"r3", table:8, type:"Order Delay", note:"Kitchen flagged 4 min delay on Butter Chicken", time:"just now", urgent:true },
    { id:"r4", table:2, type:"Feedback", note:"Guest left a 5★ rating for the risotto", time:"6 min ago", urgent:false },
  ];

  function pad(n){ return n<10 ? "0"+n : ""+n; }

  // Initial window.ID — methods are added later by the state layer below
  window.ID = {
    pad
  };

  const STATE_KEY = "id_restaurant_state";
  const SESSION_KEY = "id_session";
  const API_BASE = window.ID_API_BASE || (location.protocol === "file:" ? "http://localhost:5000/api" : `${location.origin}/api`);
  let syncTimer = null;

  function deepClone(value){
    return JSON.parse(JSON.stringify(value));
  }

  function dishPrice(items){
    return items.reduce((sum, item)=>{
      const dish = MENU.find(d=>d.id===item.id);
      return sum + (dish ? dish.price * item.qty : 0);
    }, 0);
  }

  function makeActivity(message, category, meta){
    return {
      id: `act-${Date.now()}-${Math.floor(Math.random()*900)}`,
      message,
      category: category || "system",
      meta: meta || "",
      time: new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }),
    };
  }

  function defaultOrders(){
    return KITCHEN_ORDERS.map((order, index)=>{
      const table = TABLES.find(t=>t.id===order.table) || { waiter:"Team" };
      const stageMap = { new:"new", preparing:"preparing", delayed:"delayed", ready:"ready" };
      return {
        id: order.id,
        tableId: order.table,
        table: order.table,
        waiter: table.waiter,
        customerName: `Guest ${order.table}`,
        mobile: "",
        items: order.items.map(item=>{
          const dish = MENU.find(d=>d.name===item.n);
          return {
            id: dish ? dish.id : `custom-${index}-${item.n}`,
            name: item.n,
            qty: item.q,
            price: dish ? dish.price : 0,
          };
        }),
        stage: stageMap[order.stage] || "new",
        kitchenStage: order.stage,
        priority: order.priority,
        placedMin: order.placedMin,
        etaMin: order.etaMin,
        total: dishPrice(order.items.map(item=>{
          const dish = MENU.find(d=>d.name===item.n);
          return { id: dish ? dish.id : item.n, qty: item.q };
        })),
        source: "seed",
        status: order.stage === "ready" ? "ready" : (order.stage === "delayed" ? "delayed" : "active"),
        createdAt: Date.now() - (index * 600000),
      };
    });
  }

  function menuExtras(dish){
    const ingredients = {
      d1: ["Paneer", "Tomato gravy", "Capsicum", "Kasuri methi"],
      d2: ["Chicken", "Butter sauce", "Cream", "Kasuri methi"],
      d3: ["Noodles", "Soy", "Garlic", "Spring onion"],
      d4: ["Prawns", "Tandoori spices", "Yogurt", "Coriander"],
      d5: ["Sweet corn", "Onion", "Chaat masala", "Lime"],
      d6: ["Vegetable rolls", "Chili mayo", "Cabbage", "Sesame"],
      d7: ["Arborio rice", "Mushroom", "Truffle oil", "Parmesan"],
      d8: ["Salmon", "Herbs", "Lemon butter", "Charcoal rub"],
      d9: ["Chocolate", "Cream", "Vanilla", "Berry compote"],
      d10: ["Saffron", "Milk", "Cardamom", "Pistachio"],
      d11: ["Chai spice", "Cream", "Egg", "Caramel"],
      d12: ["Watermelon", "Mint", "Citrus", "Sea salt"],
      d13: ["Espresso", "Mint", "Lime", "Soda"],
      d14: ["Sourdough", "Garlic", "Butter", "Parsley"],
    }[dish.id] || [];
    const diet = dish.veg ? "Vegetarian" : "Non-vegetarian";
    return {
      ...dish,
      ingredients,
      diet,
      description: dish.tags.includes("Chef's Pick") ? "Chef-curated and popular with guests tonight." : (dish.tags.includes("Bestseller") ? "One of the restaurant's most-ordered dishes." : "Freshly prepared to order."),
      imageHint: dish.emoji,
    };
  }

  function defaultComplaints(){
    return [
      {
        id: "cmp-501",
        customerName: "Ananya S.",
        mobile: "9876543210",
        tableId: 6,
        orderId: "K-236",
        type: "Order problem",
        description: "Order is running late and one item is missing from the ticket.",
        status: "under_review",
        priority: "high",
        managerReply: "Kitchen escalated. We are re-plating the missing item now.",
        createdAt: Date.now() - 14 * 60000,
      },
    ];
  }

  function createInitialState(){
    return {
      theme: "dark",
      restaurant: {
        name: "IntelliDine AI",
        branch: "Bandra outlet",
        activeTableId: 8,
        serviceMode: "live",
      },
      currentSession: null,
      nextOrderId: 1042,
      nextComplaintId: 502,
      carts: {},
      menu: MENU.map(menuExtras),
      orders: defaultOrders(),
      complaints: defaultComplaints(),
      activities: [
        makeActivity("Table 8 scanned the QR and opened the menu", "customer", "Table 8"),
        makeActivity("Waiter Priya S. confirmed a new table request", "waiter", "Table 11"),
        makeActivity("Kitchen received Order K-236", "kitchen", "Table 6"),
        makeActivity("Inventory flagged prawns as critically low", "manager", "Kitchen"),
      ],
      notifications: [],
      tables: deepClone(TABLES),
      waiters: [
        { name: "Meera R.", mobile: "9991112233", password: "serve123", section: "Floor 1" },
        { name: "Arjun K.", mobile: "9992223344", password: "serve123", section: "Floor 2" },
        { name: "Priya S.", mobile: "9993334455", password: "serve123", section: "Floor 3" },
      ],
      managers: [
        { email: "rohan@intellidine.ai", password: "owner123", name: "Rohan Verma" },
      ],
      inventory: deepClone(INVENTORY),
      aiInsights: deepClone(AI_INSIGHTS),
      peakHours: deepClone(PEAK_HOURS),
      topDishes: deepClone(TOP_DISHES),
      revenueWeek: deepClone(REVENUE_WEEK),
      waiterRequests: deepClone(WAITER_REQUESTS),
    };
  }

  function loadState(){
    try{
      const saved = JSON.parse(localStorage.getItem(STATE_KEY) || "null");
      if(saved) return saved;
    }catch(err){ }
    return createInitialState();
  }

  let state = loadState();

  function stateForBackend(){
    const payload = deepClone(state);
    payload.currentSession = null;
    return payload;
  }

  async function hydrateFromBackend(){
    try{
      const response = await fetch(`${API_BASE}/state`, { headers: { Accept: "application/json" } });
      if(!response.ok) return null;
      const remoteState = await response.json();
      const session = state.currentSession || loadSession();
      state = {
        ...createInitialState(),
        ...remoteState,
        currentSession: session,
      };
      localStorage.setItem(STATE_KEY, JSON.stringify(state));
      window.dispatchEvent(new CustomEvent("id:state-changed"));
      return state;
    }catch(err){
      return null;
    }
  }

  async function syncStateToBackend(){
    try{
      await fetch(`${API_BASE}/state`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ state: stateForBackend() }),
      });
    }catch(err){
      return null;
    }
  }

  function scheduleBackendSync(){
    clearTimeout(syncTimer);
    syncTimer = setTimeout(syncStateToBackend, 250);
  }

  function persistState(){
    localStorage.setItem(STATE_KEY, JSON.stringify(state));
    window.dispatchEvent(new CustomEvent("id:state-changed"));
    scheduleBackendSync();
  }

  function updateState(mutator){
    mutator(state);
    persistState();
    return state;
  }

  function loadSession(){
    try{ return JSON.parse(localStorage.getItem(SESSION_KEY) || "null"); }
    catch(err){ return null; }
  }

  function saveSession(session){
    if(session){ localStorage.setItem(SESSION_KEY, JSON.stringify(session)); }
    else { localStorage.removeItem(SESSION_KEY); }
    state.currentSession = session;
    persistState();
  }

  function getSession(){
    return state.currentSession || loadSession();
  }

  function roleHome(role){
    const prefix = currentRelativePath().includes("/") ? "../" : "";
    if(role === "customer") return prefix + "customer/menu.html";
    if(role === "waiter") return prefix + "waiter/dashboard.html";
    if(role === "manager") return prefix + "manager/dashboard.html";
    return prefix + "login.html";
  }

  function normalizePath(path){
    // Strip everything up to and including the last known directory segment
    // Works regardless of what the project folder is named
    const clean = (path || "").replace(/\\/g, "/");
    // Match known sub-paths: customer/, waiter/, kitchen/, manager/, or root files
    const match = clean.match(/((?:customer|waiter|kitchen|manager)\/[^?#]*|login\.html|index\.html)/);
    return match ? match[1] : clean.split("/").pop() || "";
  }

  function currentRelativePath(){
    return normalizePath(location.pathname);
  }

  function routeRole(path){
    const clean = normalizePath(path);
    if(clean.endsWith("customer/menu.html") || clean.endsWith("customer/checkout.html")) return "customer";
    if(clean.endsWith("waiter/dashboard.html")) return "waiter";
    // Kitchen is accessible only by managers (as per requirements)
    if(clean.endsWith("manager/dashboard.html") || clean.endsWith("kitchen/dashboard.html")) return "manager";
    if(clean.endsWith("login.html")) return "public";
    return "public";
  }

  function guardRoute(){
    const required = routeRole(currentRelativePath());
    if(required === "public") return true;
    const session = getSession();
    if(!session){
      const prefix = currentRelativePath().includes("/") ? "../" : "";
      location.href = prefix + "login.html?next=" + encodeURIComponent(currentRelativePath());
      return false;
    }
    // Strict role-based access control
    // Customers can only access customer pages
    // Waiters can only access waiter pages
    // Managers can access manager and kitchen pages
    const allowedRoles = {
      customer: ["customer"],
      waiter: ["waiter"],
      manager: ["manager"],
    };
    if(required === "manager" && session.role === "manager"){
      return true; // Manager can access manager/kitchen
    }
    if(!allowedRoles[required] || !allowedRoles[required].includes(session.role)){
      location.href = roleHome(session.role);
      return false;
    }
    return true;
  }

  function loginCustomer(details){
    const session = {
      role: "customer",
      name: details.name,
      mobile: details.mobile,
      tableId: details.tableId,
      qr: details.qr || `T-${details.tableId}`,
      cartKey: `table-${details.tableId}`,
      loggedInAt: Date.now(),
    };
    saveSession(session);
    if(!state.carts[session.cartKey]) state.carts[session.cartKey] = [];
    persistState();
    return session;
  }

  function loginWaiter(details){
    const waiter = state.waiters.find(entry => entry.name.toLowerCase() === details.name.toLowerCase() && entry.mobile === details.mobile && entry.password === details.password);
    if(!waiter) return null;
    const session = {
      role: "waiter",
      name: waiter.name,
      mobile: waiter.mobile,
      section: waiter.section,
      loggedInAt: Date.now(),
    };
    saveSession(session);
    return session;
  }

  function loginManager(details){
    const manager = state.managers.find(entry => entry.email.toLowerCase() === details.email.toLowerCase() && entry.password === details.password);
    if(!manager) return null;
    const session = {
      role: "manager",
      name: manager.name,
      email: manager.email,
      loggedInAt: Date.now(),
    };
    saveSession(session);
    return session;
  }

  function logout(){
    saveSession(null);
  }

  function cartKeyForSession(){
    const session = getSession();
    return session && session.role === "customer" ? (session.cartKey || `table-${session.tableId || "guest"}`) : "guest";
  }

  function getCart(){
    const key = cartKeyForSession();
    if(!state.carts[key]) state.carts[key] = [];
    return state.carts[key];
  }

  function saveCart(cart){
    const key = cartKeyForSession();
    state.carts[key] = cart;
    persistState();
    window.dispatchEvent(new CustomEvent("id:cart-changed"));
  }

  function addToCart(dishId, delta){
    const cart = deepClone(getCart());
    const existing = cart.find(item => item.id === dishId);
    if(existing){
      existing.qty += delta;
      if(existing.qty <= 0) {
        const index = cart.indexOf(existing);
        cart.splice(index, 1);
      }
    } else if(delta > 0){
      cart.push({ id: dishId, qty: delta });
    }
    saveCart(cart);
    return cart;
  }

  function cartCount(){
    return getCart().reduce((sum, item) => sum + item.qty, 0);
  }

  function cartTotal(){
    return getCart().reduce((sum, item) => {
      const dish = findDish(item.id);
      return sum + (dish ? dish.price * item.qty : 0);
    }, 0);
  }

  function clearCart(){
    saveCart([]);
  }

  function findDish(id){
    return MENU.find(dish => dish.id === id);
  }

  function findTable(id){
    return state.tables.find(table => table.id === Number(id));
  }

  function appendActivity(message, category, meta){
    state.activities.unshift(makeActivity(message, category, meta));
    state.activities = state.activities.slice(0, 20);
  }

  function appendNotification(message, kind){
    state.notifications.unshift({
      id: `note-${Date.now()}-${Math.floor(Math.random()*999)}`,
      message,
      kind: kind || "info",
      createdAt: Date.now(),
    });
    state.notifications = state.notifications.slice(0, 20);
  }

  function orderTotal(items){
    return items.reduce((sum, item) => {
      const dish = findDish(item.id);
      return sum + (dish ? dish.price * item.qty : item.price * item.qty);
    }, 0);
  }

  function placeOrder(details){
    const session = getSession();
    const tableId = Number(details.tableId || (session && session.tableId) || state.restaurant.activeTableId || 8);
    const cart = deepClone(getCart());
    if(!cart.length) return null;
    const items = cart.map(item => {
      const dish = findDish(item.id);
      return {
        id: item.id,
        name: dish ? dish.name : item.id,
        qty: item.qty,
        price: dish ? dish.price : 0,
      };
    });
    const table = findTable(tableId);
    const waiter = table ? table.waiter : "Floor Team";
    const orderId = `K-${state.nextOrderId++}`;
    const order = {
      id: orderId,
      tableId,
      table: tableId,
      waiter,
      customerName: details.name || (session && session.name) || "Guest",
      mobile: details.mobile || (session && session.mobile) || "",
      items,
      stage: "new",
      kitchenStage: "new",
      priority: details.priority || "med",
      placedMin: 0,
      etaMin: Math.max(8, 10 + items.length * 2),
      source: "customer",
      status: "active",
      total: orderTotal(items),
      createdAt: Date.now(),
      updatedAt: Date.now(),
      note: details.note || "",
    };

    state.orders.unshift(order);
    if(session && session.role === "customer"){
      session.currentOrderId = orderId;
      session.tableId = tableId;
      session.cartKey = `table-${tableId}`;
      saveSession(session);
    }
    if(table){
      table.status = "occupied";
      table.guests = Math.max(table.guests || 0, details.guests || 2);
      table.since = table.since || new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    }
    appendActivity(`Table ${tableId} placed a new order`, "customer", orderId);
    appendNotification(`Table ${tableId} placed ${orderId}`, "order");
    saveCart([]);
    persistState();
    return order;
  }

  function stageIndex(stage){
    return { new: 0, confirmed: 1, preparing: 2, ready: 3, served: 4, completed: 5, delayed: 2 }[stage] ?? 0;
  }

  function advanceOrder(orderId, nextStage, actor){
    const order = state.orders.find(item => item.id === orderId);
    if(!order) return null;
    order.stage = nextStage;
    order.kitchenStage = nextStage === "confirmed" ? "new" : nextStage;
    order.updatedAt = Date.now();
    order.placedMin = Math.max(0, order.placedMin);
    if(nextStage === "ready") order.etaMin = 0;
    if(nextStage === "served" || nextStage === "completed"){
      const table = findTable(order.tableId);
      if(table) table.status = nextStage === "completed" ? "free" : "cleaning";
    }
    appendActivity(`${actor || "Team"} moved ${orderId} to ${nextStage}`, actor || "system", `Table ${order.tableId}`);
    appendNotification(`${orderId} is now ${nextStage}`, "order");
    persistState();
    return order;
  }

  function updateTable(tableId, patch){
    const table = findTable(tableId);
    if(!table) return null;
    Object.assign(table, patch);
    appendActivity(`Table ${tableId} updated`, "system", patch.status || "table");
    persistState();
    return table;
  }

  function addRequest(request){
    state.waiterRequests.unshift(request);
    state.waiterRequests = state.waiterRequests.slice(0, 20);
    appendActivity(`Waiter request added for table ${request.table}`, "waiter", request.type);
    persistState();
  }

  function createComplaint(details){
    const session = getSession();
    const complaint = {
      id: `cmp-${state.nextComplaintId++}`,
      customerName: details.customerName || (session && session.name) || "Guest",
      mobile: details.mobile || (session && session.mobile) || "",
      tableId: Number(details.tableId || (session && session.tableId) || state.restaurant.activeTableId || 8),
      orderId: details.orderId || "",
      type: details.type,
      description: details.description,
      status: "submitted",
      priority: details.priority || "medium",
      managerReply: "",
      createdAt: Date.now(),
    };
    state.complaints.unshift(complaint);
    appendActivity(`Customer complaint submitted for table ${complaint.tableId}`, "customer", complaint.type);
    appendNotification(`New complaint from table ${complaint.tableId}`, "complaint");
    persistState();
    return complaint;
  }

  function updateComplaint(id, patch){
    const complaint = state.complaints.find(item => item.id === id);
    if(!complaint) return null;
    Object.assign(complaint, patch);
    appendActivity(`Complaint ${id} updated`, "manager", complaint.status);
    appendNotification(`Complaint ${id} is ${complaint.status}`, "complaint");
    persistState();
    return complaint;
  }

  function restockInventory(itemId, amount){
    const item = state.inventory.find(entry => entry.id === itemId);
    if(!item) return null;
    item.stock += amount;
    item.risk = item.stock <= 3 ? "critical" : (item.stock <= 6 ? "high" : (item.stock <= 10 ? "med" : "low"));
    appendActivity(`${item.name} restocked by ${amount}`, "manager", "Inventory");
    persistState();
    return item;
  }

  function simulateOrderFlow(){
    const active = state.orders.find(order => order.stage === "new" || order.stage === "confirmed" || order.stage === "preparing" || order.stage === "delayed");
    if(!active) return;
    active.placedMin += 1;
    if(active.stage === "new" && active.placedMin > 1){
      active.stage = "confirmed";
      appendActivity(`Waiter confirmed ${active.id}`, "waiter", `Table ${active.tableId}`);
    } else if(active.stage === "confirmed" && active.placedMin > 2){
      active.stage = "preparing";
      appendActivity(`Kitchen started preparing ${active.id}`, "kitchen", `Table ${active.tableId}`);
    } else if(active.stage === "preparing" && active.placedMin > active.etaMin + 2){
      active.stage = "ready";
      active.etaMin = 0;
      appendActivity(`Kitchen marked ${active.id} ready`, "kitchen", `Table ${active.tableId}`);
    }
    persistState();
  }

  function theme(){
    return state.theme || "dark";
  }

  function setTheme(nextTheme){
    state.theme = nextTheme === "light" ? "light" : "dark";
    persistState();
    return state.theme;
  }

  function toggleTheme(){
    return setTheme(theme() === "dark" ? "light" : "dark");
  }

  function getSummary(){
    const activeOrders = state.orders.filter(order => order.stage !== "completed").length;
    const activeCustomers = new Set(state.orders.filter(order => order.stage !== "completed").map(order => order.tableId)).size;
    const revenue = state.orders.reduce((sum, order) => sum + (order.total || 0), 0);
    const occupiedTables = state.tables.filter(table => table.status === "occupied").length;
    const lowStock = state.inventory.filter(item => item.risk === "high" || item.risk === "critical").length;
    return {
      activeOrders,
      activeCustomers,
      revenue,
      occupiedTables,
      lowStock,
      complaints: state.complaints.length,
      waitersBusy: state.tables.filter(table => table.status === "occupied" || table.status === "waiting").length,
      kitchenDelayed: state.orders.filter(order => order.stage === "delayed").length,
    };
  }

  Object.defineProperties(window.ID, {
    MENU: { get: () => state.menu || MENU.map(menuExtras) },
    CATEGORIES: { get: () => CATEGORIES },
    TABLES: { get: () => state.tables },
    KITCHEN_ORDERS: { get: () => state.orders },
    INVENTORY: { get: () => state.inventory },
    AI_INSIGHTS: { get: () => state.aiInsights },
    PEAK_HOURS: { get: () => state.peakHours },
    TOP_DISHES: { get: () => state.topDishes },
    REVENUE_WEEK: { get: () => state.revenueWeek },
    WAITER_REQUESTS: { get: () => state.waiterRequests },
    COMPLAINTS: { get: () => state.complaints },
    ACTIVITY_FEED: { get: () => state.activities },
    THEME: { get: () => theme() },
    SESSION: { get: () => getSession() },
    STATE: { get: () => state },
  });

  Object.assign(window.ID, {
    getState: () => state,
    updateState,
    getSession,
    saveSession,
    roleHome,
    routeRole,
    guardRoute,
    loginCustomer,
    loginWaiter,
    loginManager,
    logout,
    getCart,
    saveCart,
    addToCart,
    cartCount,
    cartTotal,
    clearCart,
    findDish,
    findTable,
    appendActivity,
    appendNotification,
    placeOrder,
    advanceOrder,
    updateTable,
    addRequest,
    createComplaint,
    updateComplaint,
    restockInventory,
    simulateOrderFlow,
    setTheme,
    toggleTheme,
    getSummary,
  });

  if(!state.currentSession){
    state.currentSession = loadSession();
  }

  if(!state.theme){
    state.theme = "dark";
    persistState();
  }

  window.ID.ready = hydrateFromBackend();

  window.setInterval(()=>{
    const session = getSession();
    if(session && session.role === "customer"){
      // keep the order board feeling alive when the page is left open.
      simulateOrderFlow();
    }
  }, 15000);
})();
