import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding IntelliDine demo data...");

  const restaurant = await prisma.restaurant.upsert({
    where: { slug: "spice-route" },
    update: {},
    create: {
      name: "Spice Route",
      slug: "spice-route",
      description: "Modern Indian fusion restaurant",
      gstPercent: 5,
    },
  });

  const passwordHash = await bcrypt.hash("password123", 10);
  const users = [
    { name: "Ravi Owner", email: "owner@spiceroute.demo", role: "OWNER" as const },
    { name: "Meera Manager", email: "manager@spiceroute.demo", role: "MANAGER" as const },
    { name: "Arjun Waiter", email: "waiter@spiceroute.demo", role: "WAITER" as const },
    { name: "Priya Chef", email: "chef@spiceroute.demo", role: "CHEF" as const },
    { name: "Sanjay Cashier", email: "cashier@spiceroute.demo", role: "CASHIER" as const },
    { name: "Super Admin", email: "admin@intellidine.demo", role: "SUPER_ADMIN" as const },
  ];

  for (const u of users) {
    await prisma.user.upsert({
      where: { email: u.email },
      update: {},
      create: { ...u, passwordHash, restaurantId: u.role === "SUPER_ADMIN" ? undefined : restaurant.id },
    });
  }

  const starters = await prisma.category.upsert({
    where: { id: "seed-cat-starters" },
    update: {},
    create: { id: "seed-cat-starters", restaurantId: restaurant.id, name: "Starters", sortOrder: 1 },
  });
  const mains = await prisma.category.upsert({
    where: { id: "seed-cat-mains" },
    update: {},
    create: { id: "seed-cat-mains", restaurantId: restaurant.id, name: "Main Course", sortOrder: 2 },
  });
  const beverages = await prisma.category.upsert({
    where: { id: "seed-cat-beverages" },
    update: {},
    create: { id: "seed-cat-beverages", restaurantId: restaurant.id, name: "Beverages", sortOrder: 3 },
  });

  const menuItems = [
    { categoryId: starters.id, name: "Paneer Tikka", price: 280, isVeg: true, spiceLevel: 3, calories: 320, allergens: ["dairy"], prepTimeMins: 15 },
    { categoryId: starters.id, name: "Chicken Seekh Kebab", price: 320, isVeg: false, spiceLevel: 3, calories: 380, allergens: [], prepTimeMins: 18 },
    { categoryId: mains.id, name: "Dal Makhani", price: 260, isVeg: true, spiceLevel: 2, calories: 450, allergens: ["dairy"], prepTimeMins: 20 },
    { categoryId: mains.id, name: "Butter Chicken", price: 380, isVeg: false, spiceLevel: 2, calories: 520, allergens: ["dairy", "nuts"], prepTimeMins: 22 },
    { categoryId: mains.id, name: "Vegetable Biryani", price: 290, isVeg: true, spiceLevel: 3, calories: 480, allergens: [], prepTimeMins: 25 },
    { categoryId: mains.id, name: "Grilled Fish Curry", price: 420, isVeg: false, spiceLevel: 4, calories: 410, allergens: ["fish"], prepTimeMins: 24 },
    { categoryId: beverages.id, name: "Masala Chai", price: 60, isVeg: true, spiceLevel: 1, calories: 90, allergens: ["dairy"], prepTimeMins: 5 },
    { categoryId: beverages.id, name: "Fresh Lime Soda", price: 80, isVeg: true, spiceLevel: 1, calories: 40, allergens: [], prepTimeMins: 3 },
  ];

  for (const item of menuItems) {
    const existing = await prisma.menuItem.findFirst({ where: { restaurantId: restaurant.id, name: item.name } });
    if (!existing) {
      await prisma.menuItem.create({ data: { ...item, restaurantId: restaurant.id } });
    }
  }

  for (let i = 1; i <= 8; i++) {
    const code = `T${i}`;
    const existing = await prisma.restaurantTable.findFirst({ where: { restaurantId: restaurant.id, code } });
    if (!existing) {
      await prisma.restaurantTable.create({ data: { restaurantId: restaurant.id, code, capacity: i % 2 === 0 ? 4 : 2 } });
    }
  }

  const ingredients = [
    { name: "Paneer", unit: "kg", currentStock: 8, reorderLevel: 5, avgDailyUsage: 2.5 },
    { name: "Chicken", unit: "kg", currentStock: 3, reorderLevel: 6, avgDailyUsage: 4 },
    { name: "Basmati Rice", unit: "kg", currentStock: 20, reorderLevel: 10, avgDailyUsage: 3 },
    { name: "Fresh Fish", unit: "kg", currentStock: 2, reorderLevel: 4, avgDailyUsage: 2 },
  ];
  for (const ing of ingredients) {
    const existing = await prisma.ingredient.findFirst({ where: { restaurantId: restaurant.id, name: ing.name } });
    if (!existing) {
      await prisma.ingredient.create({ data: { ...ing, restaurantId: restaurant.id } });
    }
  }

  console.log("Seed complete.");
  console.log("Demo restaurant slug:", restaurant.slug);
  console.log("Demo login (any role): <role>@spiceroute.demo / password123");
  console.log("Super admin login: admin@intellidine.demo / password123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
