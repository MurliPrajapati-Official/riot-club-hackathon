import Link from "next/link";
import { DIcons } from "dicons";
import ScrollTopPill from "@/components/ui/footer";
import { CLUB, EVENT, CONTACT_EMAIL, SOCIALS } from "../content.js";

const navigation = [
  {
    id: "explore",
    name: "Explore",
    items: [
      { name: "About", href: "/about" },
      { name: "The Event", href: "/event" },
      { name: "Tracks", href: "/tracks" },
    ],
  },
  {
    id: "participate",
    name: "Participate",
    items: [
      { name: "Register", href: "/register" },
      { name: "Get Involved", href: "/get-involved" },
      { name: "FAQ", href: "/faq" },
    ],
  },
  {
    id: "event",
    name: EVENT.name,
    items: [
      { name: EVENT.dates.long, href: "/event" },
      { name: EVENT.city, href: "/event" },
      { name: `${EVENT.fee} entry`, href: "/register" },
    ],
  },
];

const SOCIAL_ICONS = {
  Instagram: DIcons.Instagram,
  LinkedIn: DIcons.LinkedIn,
};

const iconBtn =
  "flex h-10 w-10 items-center justify-center rounded-xl border border-dotted border-white/15 text-[#777b83] transition-all duration-300 hover:-translate-y-1 hover:border-[#b8ff00]/50 hover:text-[#b8ff00]";

export function Footer() {
  return (
    <footer className="w-full border-t border-white/[0.08] bg-[#07080a] px-4 text-[#ededed]">
      <div className="relative mx-auto grid max-w-6xl items-center justify-center gap-6 px-2 pt-14 md:flex md:px-6">
        <Link href="/" aria-label={`${CLUB}, home`} className="flex shrink-0 items-center justify-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#b8ff00]/25 bg-[#b8ff00]/[0.06]">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M13 2.5L4 13.5H12L11 21.5L20 10.5H12L13 2.5Z"
                fill="#b8ff00"
                stroke="#b8ff00"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </Link>
        <p className="max-w-3xl text-center text-sm leading-6 text-[#777b83] md:text-left">
          <span className="font-semibold text-[#ededed]">
            The R<span className="text-[#b8ff00]">!</span>OT Club
          </span>{" "}
          runs {EVENT.name}: {EVENT.summary.toLowerCase().replace(/\.$/, "")}.
          Twenty-four hours to build something real, break it, and believe in it
          anyway. {EVENT.line}
        </p>
      </div>

      <div className="mx-auto max-w-6xl px-2 py-10 md:px-6">
        <div className="border-b border-dotted border-white/15" />
        <div className="grid grid-cols-2 gap-8 py-10 sm:grid-cols-3 md:flex md:justify-between">
          {navigation.map((section) => (
            <div key={section.id}>
              <p
                id={`footer-${section.id}-heading`}
                className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#ededed]"
              >
                {section.name}
              </p>
              <ul
                role="list"
                aria-labelledby={`footer-${section.id}-heading`}
                className="flex flex-col space-y-2"
              >
                {section.items.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-sm text-[#777b83] transition-colors hover:text-[#b8ff00]"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#ededed]">
              Contact
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-sm text-[#777b83] transition-colors hover:text-[#b8ff00]"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
        <div className="border-b border-dotted border-white/15" />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-6">
        <div className="flex flex-wrap items-center justify-center gap-4 px-6">
          <a aria-label="Email us" href={`mailto:${CONTACT_EMAIL}`} className={iconBtn}>
            <DIcons.Mail strokeWidth={1.5} className="h-5 w-5" />
          </a>
          {SOCIALS.map((s) => {
            const Icon = SOCIAL_ICONS[s.label] || DIcons.ArrowUpRight;
            const external = s.href && s.href !== "#";
            return (
              <a
                key={s.label}
                aria-label={s.label}
                href={s.href}
                className={iconBtn}
                {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
              >
                <Icon className="h-5 w-5" />
              </a>
            );
          })}
        </div>
        <ScrollTopPill />
      </div>

      <div className="mx-auto mb-10 mt-10 max-w-6xl text-center text-xs">
        <div className="flex flex-wrap items-center justify-center gap-1 text-[#777b83]">
          <span>©</span>
          <span>{new Date().getFullYear()}</span>
          <span>{CLUB}. Made with</span>
          <DIcons.Heart className="mx-1 h-4 w-4 animate-pulse text-[#b8ff00]" />
          <span>in {EVENT.city}.</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
