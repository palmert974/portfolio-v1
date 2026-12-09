import { useEffect, useState } from "react";

// Tiny hash router: "#/work/<id>" opens a case study page, anything else is the home page.
// Plain anchors like "#work" keep working as in-page links.
const read = () => {
  const match = window.location.hash.match(/^#\/work\/([\w-]+)/);
  return match ? { page: "case", id: match[1] } : { page: "home", anchor: window.location.hash.slice(1) };
};

export default function useRoute() {
  const [route, setRoute] = useState(read);

  useEffect(() => {
    const onChange = () => setRoute(read());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  // Case pages open at the top; home anchors scroll to their section once it has rendered.
  useEffect(() => {
    if (route.page === "case") {
      window.scrollTo({ top: 0, behavior: "instant" });
    } else if (route.anchor) {
      requestAnimationFrame(() => document.getElementById(route.anchor)?.scrollIntoView());
    }
  }, [route]);

  return route;
}
