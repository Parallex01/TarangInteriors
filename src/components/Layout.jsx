import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Stars from "./Stars";
import Navbar from "./Navbar";
import Footer from "./Footer";

// Scrolls to the top on a new page, or to the section named in the URL (#projects etc.)
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0 });
      return;
    }
    const id = hash.slice(1);
    const t = setTimeout(() => {
      if (id === "top") window.scrollTo({ top: 0, behavior: "smooth" });
      else document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 60);
    return () => clearTimeout(t);
  }, [pathname, hash]);

  return null;
}

export default function Layout() {
  return (
    <>
      <ScrollManager />
      <Stars />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
