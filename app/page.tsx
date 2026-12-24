"use client";

import Link from "next/link";
import Image from "next/image";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { SiDoordash, SiHp, SiVercel } from "react-icons/si";
import { LuAward, LuFileText, LuLightbulb, LuTrophy } from "react-icons/lu";

const socials = [
  {
    label: "X",
    href: "https://twitter.com/jpsingaraju",
    Icon: FaXTwitter,
    hover: "hover:text-gray-900",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/jpsingaraju",
    Icon: FaLinkedin,
    hover: "hover:text-blue-600",
  },
  {
    label: "GitHub",
    href: "https://github.com/jpsingaraju",
    Icon: FaGithub,
    hover: "hover:text-purple-700",
  },
  {
    label: "Instagram",
    href: "https://instagram.com/jpsingaraju",
    Icon: FaInstagram,
    hover: "hover:text-pink-600",
  },
];

function SocialLinks(): JSX.Element {
  return (
    <div className="flex gap-2">
      {socials.map(({ label, href, Icon, hover }) => (
        <Link
          key={label}
          href={href}
          aria-label={label}
          className={`flex items-center justify-center w-7 h-7 rounded-md border border-gray-200 text-gray-600 hover:border-gray-400 transition-colors ${hover}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon size={14} />
        </Link>
      ))}
    </div>
  );
}

export default function Home(): JSX.Element {
  return (
    <div className="min-h-dvh flex items-center justify-center px-3 min-[400px]:px-4 sm:px-6 py-8 font-mono">
      <main className="max-w-xl w-full space-y-8 sm:space-y-8">
        <section className="flex items-center gap-4">
          <Image
            src="/circular-photo.png"
            alt="jathin pranav singaraju"
            width={128}
            height={128}
            quality={100}
            className="rounded-full object-cover w-[4.6875rem] h-[4.6875rem] flex-shrink-0"
          />
          <div>
            <div className="text-lg sm:text-xl font-bold">
              jathin pranav singaraju
            </div>
            <p className="text-xs sm:text-sm text-gray-600">
              studying @ uc berkeley M.E.T.
            </p>
          </div>
        </section>

        <p className="text-xs sm:text-sm leading-relaxed text-gray-600">
          i love solving challenging problems, and i&apos;m always looking for
          something new to hack on. outside of that, i&apos;m usually hooping,
          making art, or playing poker ;)
        </p>

        <div className="grid grid-cols-1 min-[360px]:grid-cols-[minmax(max-content,1fr)_1fr] gap-x-1.5 min-[500px]:gap-x-3 gap-y-8">
          <section className="space-y-2">
            <h2 className="text-xs sm:text-sm font-semibold">previously:</h2>
            <ul className="grid gap-1.5 min-[500px]:gap-2 text-gray-600 text-[11px] max-[374px]:text-[10.5px] min-[500px]:text-xs sm:text-sm">
              <li className="rounded-md border border-gray-200 px-1.5 min-[500px]:px-2.5 py-1">
                <span className="inline-block w-[calc(1em+6px)]">
                  <SiDoordash aria-hidden className="inline-block align-[-0.1em] text-[#FF3008]" />
                </span>
                research @{" "}
                <Link
                  href="https://ai.doordash.com/"
                  className="underline decoration-gray-400 hover:decoration-gray-600 transition-all"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  doordash ai
                </Link>
              </li>
              <li className="rounded-md border border-gray-200 px-1.5 min-[500px]:px-2.5 py-1">
                <span className="inline-block w-[calc(1em+6px)]">
                  <SiVercel aria-hidden className="inline-block align-[-0.1em] text-[#000000]" />
                </span>
                mts @ vercel
              </li>
              <li className="rounded-md border border-gray-200 px-1.5 min-[500px]:px-2.5 py-1">
                <span className="inline-block w-[calc(1em+6px)]">
                  <SiHp aria-hidden className="inline-block align-[-0.1em] text-[#0096D6]" />
                </span>
                swe @ hp
              </li>
              <li className="rounded-md border border-gray-200 px-1.5 min-[500px]:px-2.5 py-1">
                <span className="inline-block w-[calc(1em+6px)]">
                  <Image
                    src="/unt-logo.png"
                    alt=""
                    width={64}
                    height={64}
                    className="inline-block align-[-0.1em] w-[1em] h-[1em] rounded-full object-cover"
                  />
                </span>
                research @ unt
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-xs sm:text-sm font-semibold">highlights:</h2>
            <ul className="grid gap-1.5 min-[500px]:gap-2 text-gray-600 text-[11px] max-[374px]:text-[10.5px] min-[500px]:text-xs sm:text-sm">
              <li className="rounded-md border border-gray-200 px-1.5 min-[500px]:px-2.5 py-1">
                <span className="inline-block w-[calc(1em+6px)]">
                  <LuAward aria-hidden className="inline-block align-[-0.1em] text-gray-900" />
                </span>
                <span className="max-[499px]:hidden">barry m </span>goldwater scholar
              </li>
              <li className="rounded-md border border-gray-200 px-1.5 min-[500px]:px-2.5 py-1">
                <span className="inline-block w-[calc(1em+6px)]">
                  <LuFileText aria-hidden className="inline-block align-[-0.1em] text-gray-900" />
                </span>
                publications{" "}
                <span>
                  [
                  <Link
                    href="https://www.liebertpub.com/doi/10.1089/ten.TEC.2023.0150"
                    className="underline decoration-gray-400 hover:decoration-gray-600 transition-all"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    1
                  </Link>
                  ,
                  <Link
                    href="https://aclanthology.org/2022.naacl-main.345/"
                    className="underline decoration-gray-400 hover:decoration-gray-600 transition-all"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    2
                  </Link>
                  ,
                  <Link
                    href="https://aiche.onlinelibrary.wiley.com/doi/10.1002/btm2.10641"
                    className="underline decoration-gray-400 hover:decoration-gray-600 transition-all"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    3
                  </Link>
                  ]
                </span>
              </li>
              <li className="rounded-md border border-gray-200 px-1.5 min-[500px]:px-2.5 py-1">
                <span className="inline-block w-[calc(1em+6px)]">
                  <LuLightbulb aria-hidden className="inline-block align-[-0.1em] text-gray-900" />
                </span>
                <span className="max-[499px]:hidden">us patent </span>
                <Link
                  href="https://patents.google.com/patent/US20250029359A1"
                  className="underline decoration-gray-400 hover:decoration-gray-600 transition-all"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="min-[500px]:hidden">us patent</span>
                  <span className="max-[499px]:hidden">#20250029359A1</span>
                </Link>
              </li>
              <li className="rounded-md border border-gray-200 px-1.5 min-[500px]:px-2.5 py-1">
                <span className="inline-block w-[calc(1em+6px)]">
                  <LuTrophy aria-hidden className="inline-block align-[-0.1em] text-gray-900" />
                </span>
                7x{" "}
                <Link
                  href="https://devpost.com/jpsingaraju"
                  className="underline decoration-gray-400 hover:decoration-gray-600 transition-all"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  hackathon winner
                </Link>
              </li>
            </ul>
          </section>
        </div>

        <section className="space-y-1.5">
          {[
            { href: "/projects", label: "my projects" },
            { href: "/art", label: "my artwork" },
          ].map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="group flex items-center gap-1.5 text-xs sm:text-sm font-bold text-black transition-colors w-fit"
            >
              {label}
              <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </Link>
          ))}
        </section>

        <section className="space-y-3 text-xs sm:text-sm text-gray-600">
          <Link
            href="mailto:jathinpsingaraju@berkeley.edu"
            className="w-fit block hover:text-gray-900 underline decoration-gray-400 hover:decoration-gray-600 transition-all"
          >
            jathinpsingaraju@berkeley.edu
          </Link>
          <SocialLinks />
        </section>
      </main>
    </div>
  );
}
