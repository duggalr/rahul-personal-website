import Link from "next/link";

import Container from "@/components/Container";
import NameHeader from "@/components/NameHeader";
import Nav from "@/components/Nav";
import Socials from "@/components/Socials";

const linkClass =
  "underline decoration-[#cfcac4] underline-offset-[3px] transition-colors hover:decoration-foreground";

function Ext({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {children}
    </a>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen pt-28 pb-24 sm:pt-[22vh]">
      <Container>
        <NameHeader as="home" />

        <p className="mt-9 text-[17px] leading-9 text-[#3a3a3a]">
          I&apos;m a software engineer who&apos;s built a bunch of projects, including:
        </p>

        <ul className="mt-3 list-disc space-y-1 pl-5 text-[17px] leading-9 text-[#3a3a3a] marker:text-[#b5afa8]">
          <li>
            <Ext href="https://www.joygram.io/">Joygram</Ext>: about 3,000 daily active users and more than
            100,000 cards made in its first six months
          </li>
          <li>
            <Ext href="https://www.youtube.com/watch?v=2B5g7iU7ulU">
              An AI agent that plays billiards at a pro level
            </Ext>
          </li>
          <li>
            <Ext href="https://www.tiktok.com/@curiso.app">Curiso</Ext>: educational videos made by AI,
            animated and easy to understand
          </li>
        </ul>

        <p className="mt-7 text-[17px] leading-9 text-[#3a3a3a]">
          Right now I&apos;m focused on{" "}
          <Link href="/writings/dysarthric-speech-part-3" className={linkClass}>
            building speech recognition for people with dysarthria
          </Link>
          , and on <Ext href="https://www.instagram.com/subtlewears.co/">Subtle</Ext>. It&apos;s a clothing
          brand, but it&apos;s also where I document my journey as I go through this process and create
          short films.
        </p>

        <p className="mt-7 text-[17px] leading-9 text-[#3a3a3a]">
          I&apos;m also interested in brain-computer interfaces, brain research, and
          automated AI company brains.
        </p>

        <div className="mt-12">
          <Nav />
        </div>

        <div className="mt-12">
          <Socials />
        </div>
      </Container>
    </main>
  );
}
