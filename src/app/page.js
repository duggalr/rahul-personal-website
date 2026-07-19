import Container from "@/components/Container";
import NameHeader from "@/components/NameHeader";
import Nav from "@/components/Nav";
import Socials from "@/components/Socials";

export default function Home() {
  return (
    <main className="min-h-screen pt-28 pb-24 sm:pt-[22vh]">
      <Container>
        <NameHeader as="home" />

        <p className="mt-9 text-[17px] leading-9 text-[#3a3a3a]">
          I&apos;m a software engineer currently building{" "}
          <a
            href="https://www.joygram.io"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-[#cfcac4] underline-offset-[3px] transition-colors hover:decoration-foreground"
          >
            Joygram
          </a>
          , where close to 2,000 cards have been made and it&apos;s growing every week, and{" "}
          <a
            href="https://subtlewears.co"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-[#cfcac4] underline-offset-[3px] transition-colors hover:decoration-foreground"
          >
            Subtle
          </a>
          , a new clothing brand.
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
