import Image from "next/image";
import Link from "next/link";

const linkClass =
  "underline decoration-[#cfcac4] underline-offset-[3px] transition-colors hover:decoration-foreground";

// `site` gets the "visit site" link, and the title points to it too.
const projects = [
  {
    title: "Sayra",
    icon: "/images/projects/sayra.png",
    site: "https://www.sayra.dev",
    blurb:
      "Turns the slurred speech of people with dysarthria into clear speech. In public beta on iPhone and iPad.",
    links: [
      { label: "demo video", href: "https://www.youtube.com/shorts/GviYBIRuqXI" },
      { label: "research", href: "/writings/dysarthric-speech-part-4" },
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/sayra-speech/id6845903233",
      },
    ],
  },
  {
    title: "PoolShark",
    icon: "/images/projects/poolshark.svg",
    site: "https://www.poolshark.app",
    blurb:
      "I trained an AI that taught itself to play 9-ball at a professional level.",
    links: [
      { label: "demo video", href: "https://www.youtube.com/watch?v=2B5g7iU7ulU" },
    ],
  },
  {
    title: "Halfcourt AI",
    icon: "/images/projects/halfcourt.svg",
    site: "https://halfcourtai.app",
    blurb:
      "A 3D basketball game like NBA 2K, but you can talk to the players in real time. Call for screens and set up plays with your teammates by voice, while your opponents trash talk you.",
  },
  {
    title: "Joygram",
    icon: "/images/projects/joygram.png",
    site: "https://www.joygram.io",
    blurb:
      "Free digital cards that open like a gift. About 3,000 daily active users, and more than 100,000 cards made in its first six months.",
    links: [{ label: "tiktok", href: "https://www.tiktok.com/@joygram.io" }],
  },
  {
    title: "Subtle",
    icon: "/images/projects/subtle.jpg",
    site: "https://subtlewears.co",
    blurb:
      "A clothing brand, and where I make short films and document my journey.",
    links: [
      {
        label: "first film",
        href: "https://www.youtube.com/watch?v=dR0aiZ0KFgQ",
      },
      { label: "instagram", href: "https://www.instagram.com/subtlewears.co/" },
    ],
  },
];

function SmartLink({ href, className, children, ...rest }) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      {...rest}
    >
      {children}
    </a>
  );
}

function Project({ title, icon, blurb, site, links = [] }) {
  return (
    <li>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-[17px] font-medium text-foreground">
          <Image
            src={icon}
            alt=""
            width={22}
            height={22}
            unoptimized
            className="mr-2.5 inline-block h-[22px] w-[22px] rounded-[5px] align-[-5px]"
          />
          <SmartLink href={site} className={linkClass}>
            {title}
          </SmartLink>
        </h3>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-[15px] text-muted">
          {links.map((link) => (
            <SmartLink
              key={link.label}
              href={link.href}
              aria-label={`${title}: ${link.label}`}
              className="-my-2 py-2 transition-colors hover:text-foreground"
            >
              {link.label}
            </SmartLink>
          ))}
          <SmartLink
            href={site}
            aria-label={`${title}: visit site`}
            className={`-my-2 py-2 text-foreground ${linkClass}`}
          >
            visit site
          </SmartLink>
        </div>
      </div>
      <p className="mt-1.5 text-[16px] leading-7 text-[#5a5a5a]">{blurb}</p>
    </li>
  );
}

// Shared by the home and about pages so the project list stays in sync.
export default function Projects() {
  return (
    <section>
      <h2 className="mt-14 text-[13px] font-bold uppercase tracking-[0.12em] text-foreground">
        My intellectual curiosities
      </h2>

      <ul className="mt-7 space-y-8">
        {projects.map((project) => (
          <Project key={project.title} {...project} />
        ))}
      </ul>
    </section>
  );
}
