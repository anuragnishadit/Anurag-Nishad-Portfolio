import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Admin from "./pages/Admin.jsx";
import { usePageMeta } from "./seo.js";

function NotFound() {
  usePageMeta({
    title: "404 Page Not Found | Anurag Nishad Portfolio",
    robots: "noindex, nofollow"
  });

  return (
    <main className="center">
      <h1>404</h1>
      <p>Page not found</p>
      <Link to="/" className="btn">Go Home</Link>
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
