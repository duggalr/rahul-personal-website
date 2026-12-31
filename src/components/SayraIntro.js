import Link from "next/link";

const linkClass =
  "underline decoration-[#cfcac4] underline-offset-[3px] transition-colors hover:decoration-foreground";

// Shared by the home and about pages so the Sayra description stays in sync.
export default function SayraIntro({ lead }) {
  return (
    <>
      <p>
        {lead} I&apos;m focused on growing{" "}
        <a
          href="https://www.sayra.dev"
          target="_blank"
          rel="noopener noreferrer"
          className={`font-medium text-foreground ${linkClass}`}
        >
          Sayra
        </a>
        , an app that turns the slurred speech of people with dysarthria into
        clear, understandable speech.
      </p>
      <p>
        I&apos;m talking to speech-language pathologists, and starting
        real-world testing with clinics in January 2027. You can{" "}
        <Link href="/writings/dysarthric-speech-part-3" className={linkClass}>
          read about the research
        </Link>
        , or{" "}
        <a href="mailto:duggalr42@gmail.com" className={linkClass}>
          email me
        </a>{" "}
        if you work in this space. You can see a{" "}
        <a
          href="https://www.youtube.com/watch?v=NS3908c99IM"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          demo of the app here
        </a>
        .
      </p>
    </>
  );
}
