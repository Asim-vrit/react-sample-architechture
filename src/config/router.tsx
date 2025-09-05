import { createBrowserRouter } from "react-router";
import Layout from "../components/main-layout/Layout";
import AboutPage from "../pages/about";
import ContactPage from "../pages/contact-me";
import HomePage from "../pages/home";
export const router = createBrowserRouter([
  {
    Component: Layout,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/about", element: <AboutPage /> },
      { path: "/contact-me", element: <ContactPage /> },
    ],
  },
]);
