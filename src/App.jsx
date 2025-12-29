import React, { useLayoutEffect, useEffect, useRef } from "react";
import Sidebar from "./components/Sidebar";
import About from "./components/About";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Project from "./components/Project";
import './App.css'
import SplashCursor from "./components/SplashCursor";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";

gsap.registerPlugin(ScrollTrigger);

const App = () => {

  const aboutRef = useRef(null);
  const experienceRef = useRef(null);
  const projectRef = useRef(null);
  const contactRef = useRef(null)
  const lenisRef = useRef(null);


  useLayoutEffect(() => {
    /* ---------------- LENIS SETUP ---------------- */
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smooth: true,
      smoothTouch: false,
    });
    
    lenisRef.current = lenis;

    // Sync Lenis with ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    /* ---------------- GSAP CONTEXT ---------------- */
    const ctx = gsap.context(() => {
      gsap.to(aboutRef.current, {
        y: 100,
        opacity: 0,
        scrollTrigger: {
          trigger: experienceRef.current,
          start: "top 80%",
          end: "top center",
          scrub: 3,
          markers: true,
        },
      });

      gsap.to(experienceRef.current, {
        y: 100,
        opacity: 0,
        scrollTrigger: {
          trigger: projectRef.current,
          start: "top 80%",
          end: "top center",
          scrub: 3,
          markers: true,
        },
      });

      gsap.to(projectRef.current, {
        y: 100,
        opacity: 0,
        scrollTrigger: {
          trigger: contactRef.current,
          start: "top 80%",
          end: "top center",
          scrub: 3,
          markers: true,
        },
      });
    });

    return () => {
      ctx.revert();
      lenis.destroy();
    };
  }, []);

  return (
    <div className="App">
    <SplashCursor />
      <Sidebar lenis={lenisRef} />
      <div className="RightContent">
        <div ref={aboutRef}>
          <About />
        </div>
        <div ref={experienceRef}>
          <Experience />
        </div>
        <div ref={projectRef}>
          <Project />
        </div>
        <div ref={contactRef}>
          <Contact />
        </div>
      </div>
    </div>
  )
}

export default App;