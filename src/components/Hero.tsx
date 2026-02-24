import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ArrowRight, DownloadSimple, Handshake } from "phosphor-react";
import { Button } from "./ui/button";

const Hero = () => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 });

    tl.from(titleRef.current, {
      y: 50,
      opacity: 0,
      filter: "blur(10px)",
      duration: 1,
      ease: "power3.out",
    })
      .from(
        subtitleRef.current,
        {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        },
        "-=0.5"
      )
      .from(
        ctaRef.current,
        {
          y: 30,
          opacity: 0,
          scale: 0.9,
          duration: 0.8,
          ease: "back.out(1.7)",
        },
        "-=0.3"
      );

    return () => {
      tl.kill();
    };
  }, []);

  const scrollToProjects = () => {
    const element = document.getElementById("projects");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Spline Background */}
      <div className="absolute inset-0 w-full h-full opacity-70">
        <iframe
          src="https://my.spline.design/genkubgreetingrobot-MW4W3iAFsJj5olFfT1MhN0TH/"
          frameBorder="0"
          width="100%"
          height="100%"
          className="w-full h-full"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <h1
          ref={titleRef}
          className="text-4xl md:text-6xl lg:text-7xl font-light text-foreground mb-6"
        >
          Hi, I'm{" "}
          <span className="bg-gradient-primary bg-clip-text text-transparent">
            Mohan raj R
          </span>
          <br />
          <span className="text-primary-glow">Full Stack Developer</span>
        </h1>

        <p
          ref={subtitleRef}
          className="text-lg md:text-xl text-muted-foreground mb-8"
        >
          Full Stack Developer crafting modern, responsive web apps with clean UI
          and robust backend architecture
        </p>

        <div
          ref={ctaRef}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button onClick={scrollToContact} size="lg">
            <Handshake size={20} />
            Hire Me
          </Button>

          {/* ✅ FIXED DOWNLOAD */}
          <Button asChild variant="outline" size="lg">
            <a href="/Images/mmmm.pdf" download>
              <DownloadSimple size={20} />
              Download CV
            </a>
          </Button>

          <Button onClick={scrollToProjects} variant="ghost" size="lg">
            View My Work
            <ArrowRight size={20} />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;