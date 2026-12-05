import React, { useState, useEffect, useCallback } from "react";
import LandingPage from "./pages/LandingPage";
import RegisterPage from "./pages/RegisterPage";

function isRegisterRoute(pathname) {
  const clean = pathname.replace(/\/+$/, "") || "/";
  return clean === "/register" || clean === "/join" || clean === "/login";
}

export default function App() {
  const [pathname, setPathname] = useState(() =>
    typeof window !== "undefined" ? window.location.pathname : "/"
  );

  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const showRegister = isRegisterRoute(pathname);

  useEffect(() => {
    document.title = showRegister
      ? "Little Picassos | Registration"
      : "Doodle Nest | 100-Day Little Picassos Challenge";
  }, [showRegister]);

  const navigateToRegister = useCallback((query = "") => {
    const targetUrl = query ? `/register?${query}` : "/register";
    window.history.pushState({}, "", targetUrl);
    setPathname("/register");
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const navigateToHome = useCallback(() => {
    window.history.pushState({}, "", "/");
    setPathname("/");
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  if (showRegister) {
    return <RegisterPage onNavigateHome={navigateToHome} />;
  }

  return <LandingPage onNavigateToRegister={navigateToRegister} />;
}
