import React, { useEffect, useState } from "react";
import { MoveRight } from "lucide-react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const sections = ["about", "experience", "projects", "contact"];

const Navbar = ({ lenis }) => {
  const [activeSection, setActiveSection] = useState("about");

  /* -------- LENIS SCROLL -------- */
  const handleScroll = (id) => {
    if (!lenis?.current) return;

    lenis.current.scrollTo(`#${id}`, {
      duration: 1.2,
      easing: (t) => 1 - Math.pow(1 - t, 3),
    });
  };

  /* -------- SCROLL SPY -------- */
  useEffect(() => {
    const triggers = sections.map((section) =>
      ScrollTrigger.create({
        trigger: `#${section}`,
        start: "top center",
        end: "bottom center",
        onEnter: () => setActiveSection(section),
        onEnterBack: () => setActiveSection(section),
      })
    );

    return () => triggers.forEach((t) => t.kill());
  }, []);

  return (
    <div className="Nav">
      <nav className="Navbar">
        <ul className="NavLink">
          {sections.map((section) => (
            <li
              key={section}
              className={activeSection === section ? "active" : ""}
              onClick={() => handleScroll(section)}
              style={{ cursor: "pointer" }}
            >
              <MoveRight />
              <span>
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </span>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;
