const MENU = [
  { id: "d1", name: "Paneer Tikka Masala", cat: "Mains", price: 340, spice: 2, veg: true, tags: ["Chef's Pick"], allergens: ["Dairy"], avail: true, prepMin: 14, emoji: "🍛" },
  { id: "d2", name: "Butter Chicken", cat: "Mains", price: 420, spice: 1, veg: false, tags: ["Bestseller"], allergens: ["Dairy"], avail: true, prepMin: 16, emoji: "🍗" },
  { id: "d3", name: "Hakka Noodles", cat: "Mains", price: 260, spice: 2, veg: true, tags: [], allergens: ["Gluten", "Soy"], avail: true, prepMin: 11, emoji: "🍜" },
  { id: "d4", name: "Tandoori Prawns", cat: "Starters", price: 480, spice: 3, veg: false, tags: ["Limited"], allergens: ["Shellfish"], avail: false, prepMin: 15, emoji: "🍤" },
  { id: "d5", name: "Crispy Corn Chaat", cat: "Starters", price: 220, spice: 2, veg: true, tags: [], allergens: [], avail: true, prepMin: 9, emoji: "🌽" },
  { id: "d6", name: "Golden Dragon Rolls", cat: "Starters", price: 260, spice: 1, veg: true, tags: ["New"], allergens: ["Gluten"], avail: true, prepMin: 10, emoji: "🥟" },
  { id: "d7", name: "Truffle Mushroom Risotto", cat: "Mains", price: 390, spice: 0, veg: true, tags: ["Chef's Pick"], allergens: ["Dairy"], avail: true, prepMin: 18, emoji: "🍚" },
  { id: "d8", name: "Charcoal Grilled Salmon", cat: "Mains", price: 560, spice: 0, veg: false, tags: [], allergens: ["Fish"], avail: true, prepMin: 19, emoji: "🐟" },
  { id: "d9", name: "Belgian Dark Chocolate Fondant", cat: "Desserts", price: 230, spice: 0, veg: true, tags: ["Bestseller"], allergens: ["Dairy", "Gluten", "Egg"], avail: true, prepMin: 12, emoji: "🍫" },
  { id: "d10", name: "Saffron Kulfi", cat: "Desserts", price: 170, spice: 0, veg: true, tags: [], allergens: ["Dairy", "Nuts"], avail: true, prepMin: 4, emoji: "🍨" },
  { id: "d11", name: "Masala Chai Creme Brulee", cat: "Desserts", price: 210, spice: 0, veg: true, tags: ["New"], allergens: ["Dairy", "Egg"], avail: true, prepMin: 8, emoji: "🍮" },
  { id: "d12", name: "Cold Pressed Watermelon Cooler", cat: "Beverages", price: 140, spice: 0, veg: true, tags: [], allergens: [], avail: true, prepMin: 3, emoji: "🍹" },
  { id: "d13", name: "Virgin Espresso Mojito", cat: "Beverages", price: 180, spice: 0, veg: true, tags: ["New"], allergens: [], avail: true, prepMin: 5, emoji: "🥤" },
  { id: "d14", name: "Sourdough Garlic Bread", cat: "Starters", price: 190, spice: 0, veg: true, tags: [], allergens: ["Gluten"], avail: true, prepMin: 8, emoji: "🥖" },
];

const TABLES = [
  { id: 1, status: "free", guests: 0, waiter: "Meera R." },
  { id: 2, status: "occupied", guests: 3, waiter: "Meera R.", since: "7:12 PM" },
  { id: 3, status: "occupied", guests: 2, waiter: "Arjun K.", since: "7:40 PM" },
  { id: 4, status: "waiting", guests: 4, waiter: "Meera R.", since: "7:52 PM" },
  { id: 5, status: "free", guests: 0, waiter: "Arjun K." },
  { id: 6, status: "occupied", guests: 5, waiter: "Meera R.", since: "7:05 PM" },
  { id: 7, status: "free", guests: 0, waiter: "Priya S." },
  { id: 8, status: "occupied", guests: 2, waiter: "Priya S.", since: "8:01 PM" },
  { id: 9, status: "cleaning", guests: 0, waiter: "Priya S." },
  { id: 10, status: "occupied", guests: 6, waiter: "Arjun K.", since: "6:48 PM" },
  { id: 11, status: "waiting", guests: 2, waiter: "Priya S.", since: "8:10 PM" },
  { id: 12, status: "occupied", guests: 3, waiter: "Meera R.", since: "7:58 PM" },
  { id: 13, status: "free", guests: 0, waiter: "Arjun K." },
  { id: 14, status: "occupied", guests: 4, waiter: "Priya S.", since: "7:30 PM" },
  { id: 15, status: "free", guests: 0, waiter: "Meera R." },
];

const KITCHEN_ORDERS = [
  { id: "K-241", tableId: 8, items: [{ name: "Butter Chicken", qty: 2 }, { name: "Garlic Naan", qty: 3 }], stage: "new", priority: "high", placedMin: 1, etaMin: 16 },
  { id: "K-240", tableId: 3, items: [{ name: "Paneer Tikka Masala", qty: 1 }, { name: "Jeera Rice", qty: 1 }], stage: "preparing", priority: "med", placedMin: 6, etaMin: 8 },
  { id: "K-238", tableId: 10, items: [{ name: "Charcoal Grilled Salmon", qty: 2 }], stage: "preparing", priority: "high", placedMin: 11, etaMin: 3 },
  { id: "K-236", tableId: 6, items: [{ name: "Hakka Noodles", qty: 2 }, { name: "Golden Dragon Rolls", qty: 1 }], stage: "delayed", priority: "high", placedMin: 19, etaMin: -4 },
  { id: "K-234", tableId: 2, items: [{ name: "Truffle Mushroom Risotto", qty: 1 }], stage: "ready", priority: "low", placedMin: 22, etaMin: 0 },
  { id: "K-233", tableId: 14, items: [{ name: "Tandoori Prawns", qty: 1 }, { name: "Sourdough Garlic Bread", qty: 2 }], stage: "ready", priority: "med", placedMin: 20, etaMin: 0 },
  { id: "K-231", tableId: 12, items: [{ name: "Crispy Corn Chaat", qty: 2 }], stage: "new", priority: "low", placedMin: 2, etaMin: 9 },
];

const INVENTORY = [
  { id: "i1", name: "Tomatoes", stock: 18, unit: "kg", depletion: "Tonight, 9:40 PM", demand: "high", risk: "low" },
  { id: "i2", name: "Paneer", stock: 6, unit: "kg", depletion: "Tonight, 8:50 PM", demand: "high", risk: "high" },
  { id: "i3", name: "Basmati Rice", stock: 34, unit: "kg", depletion: "Tomorrow, 1:20 PM", demand: "med", risk: "low" },
  { id: "i4", name: "Salmon Fillets", stock: 9, unit: "pcs", depletion: "Tonight, 9:10 PM", demand: "high", risk: "high" },
  { id: "i5", name: "Mozzarella", stock: 4, unit: "kg", depletion: "Tonight, 8:30 PM", demand: "med", risk: "high" },
  { id: "i6", name: "Prawns", stock: 2, unit: "kg", depletion: "Already low", demand: "high", risk: "critical" },
  { id: "i7", name: "Dark Chocolate", stock: 11, unit: "kg", depletion: "Tomorrow, 6:00 PM", demand: "low", risk: "low" },
];

const AI_INSIGHTS = [
  { icon: "📈", title: "Paneer Tikka demand rising", body: "Expected to increase 32% between 7:00–9:00 PM based on today's reservation pattern.", action: "Prep extra paneer marinade before 6:30 PM" },
  { icon: "⚠️", title: "Prawns running critical", body: "Current stock covers roughly 6 more orders at tonight's pace.", action: "Move Tandoori Prawns to 86 list or reorder now" },
  { icon: "⏱️", title: "Kitchen load climbing", body: "Average ticket time is up 4 min over the last hour — table 6 is past SLA.", action: "Reassign a support chef to the grill station" },
  { icon: "💬", title: "Sentiment dip on desserts", body: "Two recent reviews mention slow dessert delivery after 8 PM.", action: "Stage kulfi & fondant plating in advance during peak" },
];

const PEAK_HOURS = [
  { h: "12p", v: 32 }, { h: "1p", v: 58 }, { h: "2p", v: 41 }, { h: "3p", v: 18 }, { h: "4p", v: 12 },
  { h: "5p", v: 22 }, { h: "6p", v: 47 }, { h: "7p", v: 82 }, { h: "8p", v: 96 }, { h: "9p", v: 74 }, { h: "10p", v: 38 }
];

const TOP_DISHES = [
  { name: "Butter Chicken", orders: 184 },
  { name: "Paneer Tikka Masala", orders: 151 },
  { name: "Choc. Fondant", orders: 122 },
  { name: "Hakka Noodles", orders: 98 },
  { name: "Truffle Risotto", orders: 76 },
];

const REVENUE_WEEK = [
  { d: "Mon", v: 42000 }, { d: "Tue", v: 38500 }, { d: "Wed", v: 45200 }, { d: "Thu", v: 51000 },
  { d: "Fri", v: 68400 }, { d: "Sat", v: 81200 }, { d: "Sun", v: 73900 }
];

const WAITER_REQUESTS = [
  { id: "r1", table: 6, type: "Assistance", note: "Guest requesting water refill", time: "2 min ago", urgent: false },
  { id: "r2", table: 11, type: "Bill Request", note: "Table ready to pay & split bill 2 ways", time: "1 min ago", urgent: true },
  { id: "r3", table: 8, type: "Order Delay", note: "Kitchen flagged 4 min delay on Butter Chicken", time: "just now", urgent: true },
  { id: "r4", table: 2, type: "Feedback", note: "Guest left a 5★ rating for the risotto", time: "6 min ago", urgent: false },
];

function deepClone(value) {
  return JSON.parse(JSON.stringify(value));
}

function menuExtras(dish) {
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

  return {
    ...dish,
    ingredients,
    diet: dish.veg ? "Vegetarian" : "Non-vegetarian",
    description: dish.tags.includes("Chef's Pick") ? "Chef-curated and popular with guests tonight." : (dish.tags.includes("Bestseller") ? "One of the restaurant's most-ordered dishes." : "Freshly prepared to order."),
    imageHint: dish.emoji,
  };
}

function defaultOrders() {
  return KITCHEN_ORDERS.map((order, index) => {
    const table = TABLES.find((entry) => entry.id === order.tableId) || { waiter: "Team" };
    return {
      id: order.id,
      tableId: order.tableId,
      table: order.tableId,
      waiter: table.waiter,
      customerName: `Guest ${order.tableId}`,
      mobile: "",
      items: order.items.map((item) => ({
        id: item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        name: item.name,
        qty: item.qty,
        price: MENU.find((dish) => dish.name === item.name)?.price || 0,
      })),
      stage: order.stage,
      kitchenStage: order.stage,
      priority: order.priority,
      placedMin: order.placedMin,
      etaMin: order.etaMin,
      total: order.items.reduce((sum, item) => {
        const dish = MENU.find((entry) => entry.name === item.name);
        return sum + ((dish ? dish.price : 0) * item.qty);
      }, 0),
      source: "seed",
      status: order.stage === "ready" ? "ready" : (order.stage === "delayed" ? "delayed" : "active"),
      createdAt: Date.now() - (index * 600000),
    };
  });
}

function defaultComplaints() {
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

function createDefaultState() {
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
      { id: "act-1", message: "Table 8 scanned the QR and opened the menu", category: "customer", meta: "Table 8", time: new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) },
      { id: "act-2", message: "Waiter Priya S. confirmed a new table request", category: "waiter", meta: "Table 11", time: new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) },
      { id: "act-3", message: "Kitchen received Order K-236", category: "kitchen", meta: "Table 6", time: new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) },
      { id: "act-4", message: "Inventory flagged prawns as critically low", category: "manager", meta: "Kitchen", time: new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) },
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

module.exports = {
  createDefaultState,
};