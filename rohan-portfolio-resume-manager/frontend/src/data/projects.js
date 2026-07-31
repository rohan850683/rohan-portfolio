export const featuredProject = {
  name: "A to Z Grocery App",
  tagline: "A full-stack, mobile-friendly grocery delivery platform inspired by modern quick-commerce applications.",
  tech: ["React", "Vite", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "JWT", "Cloudinary", "Razorpay", "PWA"],
  features: [
    "Secure user authentication",
    "Product browsing and category filtering",
    "Search suggestions and voice search",
    "Shopping cart and wishlist",
    "Buy Now and checkout system",
    "Razorpay payment integration",
    "Coupons and discount system",
    "Order placement and live status tracking",
    "Email notifications",
    "Forgot and reset password",
    "Admin dashboard for products, users, coupons and orders",
    "Cloudinary image storage",
    "Mobile-responsive PWA",
    "Deployed frontend and backend",
  ],
  github: "https://github.com/rohan850683/a-to-z-grocery-app",
  demo: "https://a-to-z-grocery-app.vercel.app",
  architecture: [
    { layer: "Client", detail: "React + Vite SPA, Tailwind CSS, installable as a PWA for mobile users" },
    { layer: "API", detail: "Express.js REST API with JWT-secured routes and role-based admin access" },
    { layer: "Data", detail: "MongoDB with Mongoose schemas for users, products, orders and coupons" },
    { layer: "Media", detail: "Cloudinary for product image storage and optimized delivery" },
    { layer: "Payments", detail: "Razorpay checkout integration with server-side order verification" },
  ],
};

// Additional project cards can be appended here using the same shape as featuredProject
// but without the `architecture` field, e.g.:
// { name: "", tagline: "", tech: [], features: [], github: "", demo: "" }
export const otherProjects = [];
