import { useEffect } from "react";
import AmbientBackground from "./components/AmbientBackground.jsx";
import AdminPortal from "./components/AdminPortal.jsx";
import FloatingActions from "./components/FloatingActions.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import BookingScheduler from "./components/BookingScheduler.jsx";
import StatsCounter from "./components/StatsCounter.jsx";
import Services from "./components/Services.jsx";
import Specialists from "./components/Specialists.jsx";
import Testimonials from "./components/Testimonials.jsx";
import FinalCTA from "./components/FinalCTA.jsx";
import Footer from "./components/Footer.jsx";
import ScrollProgress from "./components/ScrollProgress.jsx";

export default function App() {
  const normalizedPath = window.location.pathname.replace(/\/+$/, "") || "/";
  const isBookingPage = normalizedPath === "/agendar";
  const isAdminPage = normalizedPath === "/admin";

  useEffect(() => {
    const revealItems = document.querySelectorAll("[data-reveal]");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return undefined;
    }

    const revealPassedItems = () => {
      revealItems.forEach((item) => {
        const rect = item.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.9) {
          item.classList.add("is-visible");
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.16 },
    );

    revealItems.forEach((item) => observer.observe(item));
    requestAnimationFrame(revealPassedItems);
    window.addEventListener("scroll", revealPassedItems, { passive: true });
    window.addEventListener("resize", revealPassedItems);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", revealPassedItems);
      window.removeEventListener("resize", revealPassedItems);
    };
  }, [isBookingPage]);

  useEffect(() => {
    const cards = document.querySelectorAll(".magnetic-card");

    const handlePointerMove = (event) => {
      const rect = event.currentTarget.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;

      event.currentTarget.style.setProperty("--glow-x", `${x}%`);
      event.currentTarget.style.setProperty("--glow-y", `${y}%`);
    };

    cards.forEach((card) => card.addEventListener("pointermove", handlePointerMove));
    return () => cards.forEach((card) => card.removeEventListener("pointermove", handlePointerMove));
  }, []);

  if (isAdminPage) {
    return <AdminPortal />;
  }

  return (
    <div className="relative min-h-screen overflow-x-clip bg-white pb-24 text-gray-950 md:pb-0">
      <ScrollProgress />
      <AmbientBackground />
      <div className="relative z-10">
        <Navbar isBookingPage={isBookingPage} />
        <main>
          {isBookingPage ? (
            <BookingScheduler />
          ) : (
            <>
              <Hero />
              <StatsCounter />
              <Services />
              <Specialists />
              <Testimonials />
              <FinalCTA />
            </>
          )}
        </main>
        <Footer />
      </div>
      {!isBookingPage && <FloatingActions />}
    </div>
  );
}
