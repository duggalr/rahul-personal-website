import Link from "next/link";

import Container from "@/components/Container";
import NameHeader from "@/components/NameHeader";
import Nav from "@/components/Nav";
import Projects from "@/components/Projects";
import SayraIntro from "@/components/SayraIntro";
import Socials from "@/components/Socials";

const linkClass =
  "underline decoration-[#cfcac4] underline-offset-[3px] transition-colors hover:decoration-foreground";

export default function Home() {
  return (
    <main className="min-h-screen pt-20 pb-24">
      <Container wide>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-baseline sm:justify-between">
          <NameHeader as="home" />
          <Nav />
        </div>

        <div className="mt-9 space-y-5 text-[17px] leading-8 text-[#3a3a3a]">
          <SayraIntro lead="I'm a software engineer, and right now" />
        </div>

        <Projects />

        <p className="mt-9 text-[16px] leading-7 text-[#5a5a5a]">
          I&apos;m also interested in brain-computer interfaces, brain research,
          and automated AI company brains. There are{" "}
          <Link href="/about#projects" className={linkClass}>
            more projects here
          </Link>
          .
        </p>

        <div className="mt-14 border-t border-border pt-8">
          <Socials />
        </div>
      </Container>
    </main>
  );
}
