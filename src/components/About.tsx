import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Globe,
  Code,
  Lightning,
  Rocket,
  Heart,
  Database,
  GithubLogo,
  Terminal,
  ChartBar,
  Coffee,
} from "phosphor-react";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);

  const skills = [
    { icon: Globe, name: "HTML5 / CSS3", level: 95 },
    { icon: Code, name: "JavaScript", level: 90 },
    { icon: Code, name: "React / Redux", level: 95 },
    { icon: Lightning, name: "Tailwind CSS", level: 91 },

    /* UPDATED */
    { icon: Coffee, name: "Java", level: 85 },

    { icon: Rocket, name: "Next.js", level: 85 },
    { icon: Heart, name: "UI / UX Design", level: 87 },
    { icon: Terminal, name: "Node.js / Express.js", level: 87 },
    { icon: Database, name: "MongoDB", level: 87 },

    /* UPDATED */
    { icon: Database, name: "MySQL", level: 88 },

    { icon: ChartBar, name: "R Programming", level: 80 },

    /* UPDATED */
    { icon: GithubLogo, name: "GitHub", level: 83 },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!sectionRef.current) return;

      gsap.from(imageRef.current, {
        x: -120,
        opacity: 0,
        filter: "blur(10px)",
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      gsap.from(contentRef.current?.children || [], {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power2.out",
        clearProps: "opacity,transform",
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 85%",
        },
      });

      gsap.from(skillsRef.current?.children || [], {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power2.out",
        clearProps: "opacity,transform",
        scrollTrigger: {
          trigger: skillsRef.current,
          start: "top 90%",
        },
      });

      const bars = gsap.utils.toArray<HTMLElement>(".skill-bar");

      gsap.fromTo(
        bars,
        { width: 0 },
        {
          width: (i, el) => `${el.dataset.level || 0}%`,
          duration: 1.4,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: skillsRef.current,
            start: "top 90%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 px-6 relative overflow-hidden"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <div ref={imageRef} className="relative">
            <div className="relative w-80 h-80 mx-auto lg:mx-0">
              <div className="absolute inset-0 bg-gradient-primary rounded-full blur-xl opacity-30 animate-pulse" />

              <div className="relative w-full h-full glass rounded-full p-2 hover:shadow-glow-primary transition-all duration-500 group">
                <div className="w-full h-full rounded-full overflow-hidden bg-gradient-secondary">
                  <img
                    src="/Images/profileLogo.jpg"
                    alt="Profile"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div ref={contentRef} className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-light text-foreground">
              About <span className="text-primary-glow">Me</span>
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed">
              I’m a Full-Stack Developer focused on building fast, scalable,
              and visually engaging web applications using modern technologies.
            </p>
          </div>
        </div>

        {/* Skills */}
        <div className="mt-20">
          <h3 className="text-3xl font-light text-center text-foreground mb-12">
            My <span className="text-primary-glow">Skills</span>
          </h3>

          <div
            ref={skillsRef}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          >
            {skills.map((skill, index) => (
              <div
                key={index}
                className="glass p-6 rounded-xl cursor-pointer
                           transition-all duration-300
                           hover:shadow-glow-primary
                           hover:scale-105
                           hover:-translate-y-1
                           group relative"
              >
                <div className="flex flex-col items-center space-y-3">
                  <div
                    className="w-12 h-12 bg-gradient-primary rounded-lg
                               flex items-center justify-center
                               transition-all duration-300
                               group-hover:rotate-6
                               group-hover:scale-110"
                  >
                    <skill.icon size={24} className="text-primary-foreground" />
                  </div>

                  <h4 className="text-lg text-foreground">{skill.name}</h4>

                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="skill-bar bg-gradient-primary h-2 rounded-full"
                      data-level={skill.level}
                    />
                  </div>

                  <span className="text-primary-glow">{skill.level}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;