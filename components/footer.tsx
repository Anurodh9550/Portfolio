import { FileText, Github, Linkedin, Mail } from "lucide-react";
import { siteConfig } from "@/lib/data";

export default function Footer() {
  const links = [
    { href: siteConfig.social.github, label: "GitHub", icon: Github },
    { href: siteConfig.social.linkedin, label: "LinkedIn", icon: Linkedin },
    { href: siteConfig.social.email, label: "Email", icon: Mail },
    { href: siteConfig.resume, label: "Resume", icon: FileText },
  ];

  return (
    <footer className="border-t border-white/10 px-4 py-12 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-xl text-white">Designed and Developed by Anurodh Kumar</p>
          <p className="mt-2 max-w-md text-sm leading-6 text-slate-400">
            Building Scalable Software, Intelligent Systems and AI-Powered Solutions.
          </p>
          <p className="mt-3 text-xs text-slate-500">© {new Date().getFullYear()} Anurodh Kumar</p>
        </div>
        <div className="flex gap-2">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <a key={link.label} href={link.href} aria-label={link.label} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-200 hover:border-[#3EC8FF]">
                <Icon className="h-4 w-4" />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
