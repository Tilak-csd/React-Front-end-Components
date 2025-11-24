export const navLinks = [
  {
    id: 1,
    name: "Home",
    path: "/"
  },
  {
    id: 2,
    name: "About",
    path: "/About"
  },
  {
    id: 3,
    name: "Services",
    submenu: [
      { id: 1, label: "Web Development", path: "/services/web" },
      { id: 2, label: "UI/UX Design", path: "/services/design" },
      { id: 3, label: "SEO Optimization", path: "/services/seo" },
    ]
  },
  {
    id: 4,
    name: "Products",
    submenu: [
      { id: 1, label: "eBooks", path: "/products/ebooks" },
      { id: 2, label: "Courses", path: "/products/courses" },
    ]
  },
  {
    id: 5,
    name: "Contact",
    path: "/Contact"
  }
];
