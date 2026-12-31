import Link from "next/link";
import { FaGithub } from "react-icons/fa6";
import Container from "@/components/Container";
import PageTop from "@/components/PageTop";
import Nav from "@/components/Nav";
import Projects from "@/components/Projects";
import SayraIntro from "@/components/SayraIntro";
import Socials from "@/components/Socials";

export const metadata = {
  title: "About",
};

const olderProjects = [
  {
    title: "Companion AI",
    href: "https://www.youtube.com/watch?v=4Plt_sh_cIg",
    github: null,
    blurb:
      "A personal AI tutor for learning to code, guiding you through exercises and side projects with real-time help, like a tutor available 24/7.",
  },
  {
    title: "Curiso",
    href: "https://curiso.app/",
    github: "https://github.com/duggalr/cursio",
    blurb:
      "A web app that generates 3Blue1Brown style videos on any topic you want to learn about.",
  },
  {
    title: "CreatorCoin",
    href: "https://www.youtube.com/watch?v=iYg_-q4DqJU",
    github: "https://github.com/duggalr/creator-coin-main",
    blurb:
      "A medium to help individuals fund their personal side projects through NFTs.",
  },
  {
    title: "Natural Language to SQL Playground",
    href: "https://www.youtube.com/watch?v=0l16BQMCFtA",
    github: null,
    blurb: "A playground to convert natural language into SQL queries.",
  },
  {
    title: "Conversational AI over ArXiv papers",
    href: "https://www.youtube.com/watch?v=VpFRkbKprLE",
    github: null,
    blurb: "Conversational AI search across ArXiv research papers.",
  },
];

export default function About() {
  return (
    <main className="min-h-screen pt-20 pb-24">
      <Container wide>
        <PageTop />

        <div className="mt-8 space-y-5 text-[17px] leading-8 text-[#3a3a3a]">
          <p>
            I&apos;m Rahul, a Software Engineer at <a href="https://www.lambda.ai" target="_blank" rel="noopener noreferrer" className="underline decoration-[#cfcac4] underline-offset-[3px] transition-colors hover:decoration-foreground">Lambda AI</a>. I went to school at UofT from 2016 to 2019 but ended up taking a gap year in 2019 to study CS on my own, primarily from MIT OCW and textbooks.
          </p>
          <p>
            Since then, I&apos;ve done various internships and full-time SWE roles at various YC startups, and currently I am a SWE at Lambda AI.
          </p>
          <p>
            Outside of work, I spend a lot of my time building various side projects, from cryptography to reinforcement learning to AI tutoring to now, dysarthria speech translation.
            I like working on technically challenging problems that ideally can have a large impact on humanity.
          </p>
          <SayraIntro lead="Right now" />
          <p>
            It&apos;s been a lot of fun, and I post updates on{" "}
            <Link href="/writings" className="underline decoration-[#cfcac4] underline-offset-[3px] transition-colors hover:decoration-foreground">my blog</Link>.
          </p>
          <p>
            I also make motivational videos on{" "}
            <a
              href="https://www.tiktok.com/@duggalr42"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[#cfcac4] underline-offset-[3px] transition-colors hover:decoration-foreground"
            >
              TikTok
            </a>{" "}
            in my spare time. 😊
          </p>
        </div>

        <Projects />

        <h2 id="projects" className="mt-14 scroll-mt-8 text-[13px] font-bold uppercase tracking-[0.12em] text-foreground">
          More projects
        </h2>

        <ul className="mt-7 space-y-8">
          {olderProjects.map((project) => (
            <li key={project.title}>
              <div className="flex items-center justify-between gap-4">
                {project.href ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[17px] font-medium text-foreground underline decoration-[#cfcac4] underline-offset-[3px] transition-colors hover:decoration-foreground"
                  >
                    {project.title}
                  </a>
                ) : (
                  <span className="text-[17px] font-medium text-foreground">
                    {project.title}
                  </span>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} on GitHub`}
                    className="shrink-0 text-muted transition-colors hover:text-foreground"
                  >
                    <FaGithub className="h-[18px] w-[18px]" />
                  </a>
                )}
              </div>
              <p className="mt-1.5 text-[16px] leading-7 text-[#5a5a5a]">
                {project.blurb}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-16 flex items-center justify-between border-t border-border pt-8">
          <Nav />
          <Socials />
        </div>
      </Container>
    </main>
  );
}
