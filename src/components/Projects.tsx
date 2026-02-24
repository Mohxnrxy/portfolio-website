import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GithubLogo, Globe, ArrowUpRight } from "phosphor-react";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: "Bike-time – Immersive Experience",
    description:
      "Developed an interactive biking experience website featuring dynamic animations and a sleek responsive interface.",
    image:
      "https://res.cloudinary.com/dcabx01ck/image/upload/v1743599999/portfolio/project-1.jpg",
    tech: ["React", "Node.js", "Framer Motion", "Express.js", "PostgreSQL"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: 2,
    title: "3D Portfolio Website – Interactive & Animated",
    description:
      "A visually engaging portfolio website featuring real-time 3D elements with Spline and smooth GSAP animations.",
    image:
      "https://res.cloudinary.com/dcabx01ck/image/upload/v1743599999/portfolio/project-2.png",
    tech: ["React", "Spline", "GSAP", "Tailwind CSS", "Vercel"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: 3,
    title: "3D Website Landing Page",
    description:
      "A modern 3D landing page built with Spline, HTML, and CSS featuring interactive visuals.",
    image:
      "https://res.cloudinary.com/dcabx01ck/image/upload/v1743599999/portfolio/project-3.jpg",
    tech: ["HTML", "CSS", "Spline"],
    liveUrl: "#",
    githubUrl: "#",
  },
];

const Projects = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(cardsRef.current, {
        y: 80,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="py-24 bg-background">
      <div className="container mx-auto max-w-6xl px-6">
        <h2 className="text-3xl text-center mb-16">
          Featured <span className="text-primary-glow">Projects</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <div
              key={project.id}
              ref={(el) => el && (cardsRef.current[i] = el)}
              className="glass rounded-xl overflow-hidden group"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  className="w-full h-full object-cover group-hover:scale-110 transition"
                />
                <div className="absolute top-3 right-3 bg-primary p-2 rounded-full">
                  <ArrowUpRight size={16} />
                </div>
              </div>

              <div className="p-5 space-y-3">
                <h3 className="text-lg">{project.title}</h3>
                <p className="text-muted-foreground text-sm">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="text-xs px-2 py-1 bg-muted rounded">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3 pt-2">
                  <a href={project.liveUrl} className="text-sm flex gap-1">
                    <Globe size={14} /> Live
                  </a>
                  <a href={project.githubUrl} className="text-sm flex gap-1">
                    <GithubLogo size={14} /> GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;