export const adminProducts = [
  { id: "1", name: "Sofa Harlem", brand: "Villevenete", category: "Sofas", price: 9043, stock: "∞", status: "Published", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=200" },
  { id: "2", name: "SCENT OF NATURE B-6S", brand: "Wall Deco", category: "Decor", price: 359, stock: "∞", status: "Published", image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=200" },
  { id: "3", name: "Office Chair 416", brand: "Polflex", category: "Chairs", price: 1297, stock: "∞", status: "Published", image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=200" },
  { id: "4", name: "Sofa Wimbledon", brand: "Villevenete", category: "Sofas", price: 9429, stock: "∞", status: "Published", image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=200" },
  { id: "5", name: "Office Desk Xander", brand: "Arbore", category: "Desks", price: 0, stock: "∞", status: "Free", image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=200" },
  { id: "6", name: "Modular Sofa Achille", brand: "Villevenete", category: "Sofas", price: 7820, stock: "∞", status: "Draft", image: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=200" },
];

export const adminOrders = [
  { id: "LX-58412", customer: "Alex Novak", email: "alex@studio.io", date: "12.03.2026", items: 2, total: 10340, status: "Completed", payment: "Visa •••• 4242" },
  { id: "LX-58411", customer: "Maria Rossi", email: "maria@rossi.it", date: "12.03.2026", items: 1, total: 9429, status: "Completed", payment: "Mastercard" },
  { id: "LX-58410", customer: "John Lee", email: "j.lee@agency.com", date: "11.03.2026", items: 3, total: 2015, status: "Pending", payment: "UPI" },
  { id: "LX-58409", customer: "Yuki Tanaka", email: "yuki@t-arch.jp", date: "11.03.2026", items: 1, total: 1297, status: "Completed", payment: "Visa" },
  { id: "LX-58408", customer: "Priya Sharma", email: "priya@design.in", date: "10.03.2026", items: 5, total: 18450, status: "Refunded", payment: "Mastercard" },
  { id: "LX-58407", customer: "Daniel Brown", email: "d.brown@mail.com", date: "10.03.2026", items: 1, total: 359, status: "Completed", payment: "PayPal" },
];

export const adminUsers = [
  { id: "U-001", name: "Alex Novak", email: "alex@studio.io", joined: "02.01.2026", orders: 12, spent: 42300, status: "Active" },
  { id: "U-002", name: "Maria Rossi", email: "maria@rossi.it", joined: "15.01.2026", orders: 8, spent: 31200, status: "Active" },
  { id: "U-003", name: "John Lee", email: "j.lee@agency.com", joined: "20.01.2026", orders: 3, spent: 5400, status: "Active" },
  { id: "U-004", name: "Yuki Tanaka", email: "yuki@t-arch.jp", joined: "02.02.2026", orders: 1, spent: 1297, status: "Active" },
  { id: "U-005", name: "Priya Sharma", email: "priya@design.in", joined: "10.02.2026", orders: 15, spent: 62100, status: "Active" },
  { id: "U-006", name: "Daniel Brown", email: "d.brown@mail.com", joined: "25.02.2026", orders: 1, spent: 359, status: "Suspended" },
];

export const adminCategories = [
  { id: "1", name: "3D Models", slug: "models", products: 1284, subCount: 4 },
  { id: "2", name: "3D Scenes", slug: "scenes", products: 412, subCount: 2 },
  { id: "3", name: "3D Sets", slug: "sets", products: 89, subCount: 0 },
  { id: "4", name: "Textures", slug: "textures", products: 3120, subCount: 3 },
];

export const adminBlog = [
  { id: "1", title: "Multifunctional Family Space Redefined with Deco Line 3D Wall Panels", author: "Lexxus Team", date: "12.03.2026", status: "Published" },
  { id: "2", title: "Studjo Wallart: Croatian Art Transformed into Interior", author: "Lexxus Team", date: "10.03.2026", status: "Published" },
  { id: "3", title: "Gyform: Where Beauty Meets Comfort", author: "Lexxus Team", date: "08.03.2026", status: "Draft" },
];

export const dashboardStats = {
  revenue: 284520,
  orders: 1842,
  customers: 612,
  products: 1284,
  revenueChart: [45, 62, 58, 71, 80, 92, 88, 105, 120, 118, 132, 145],
};
