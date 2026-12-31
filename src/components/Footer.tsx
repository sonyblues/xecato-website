import Image from "next/image";
import Link from "next/link";
import { locations } from "@/content/locations";
import { solar } from "@/content/solar";
import { site } from "@/content/site";

export default function Footer() {
  const { contact, footer, nav, home } = site;
  const columns = [
    { title: "Solutions", links: home.grid.items.slice(0, 6).map((s) => ({ label: s.title, href: s.href })) },
    { title: "Solar & energy", links: [{ label: "All solar solutions", href: "/solar" }, ...solar.slice(0, 5).map((s) => ({ label: s.title, href: `/solar/${s.slug}` }))] },
    { title: "Company", links: [...nav, { label: "FAQ", href: "/faq" }] },
    { title: "Locations", links: locations.slice(0, 6).map((l) => ({ label: l.title, href: `/locations/${l.slug}` })) },
  ];
  return (
    <footer className="mx-auto w-full max-w-[1920px] px-6 md:px-10 lg:px-14 xl:px-20">
      <div className="grid gap-12 border-t border-hairline py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1fr_1.3fr]">
        <div className="md:col-span-2 lg:col-span-1">
          <Image src="/brand/logo-light.png" alt="XECATO" width={1100} height={260} className="h-6 w-auto" />
          <p className="mt-5 max-w-xs text-sm text-fg-muted">{footer.line}</p>
        </div>
        {columns.map((c) => (
          <div key={c.title}>
            <p className="label text-fg-faint">{c.title}</p>
            <ul className="mt-4 grid gap-2.5">
              {c.links.map((l) => (
                <li key={l.href + l.label}>
                  <Link href={l.href} className="text-sm text-fg-muted transition-colors duration-500 hover:text-accent">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <address className="grid content-start gap-2.5 text-sm not-italic text-fg-muted md:col-span-2 lg:col-span-1">
          <p className="label text-fg-faint">Contact</p>
          {contact.office.lines.map((l) => (
            <span key={l} className="block">{l}</span>
          ))}
          <a href={contact.phone.href} className="transition-colors duration-500 hover:text-accent" dir="ltr">
            {contact.phone.value}
          </a>
          <a href={contact.email.href} className="transition-colors duration-500 hover:text-accent">
            {contact.email.value}
          </a>
          <a href={contact.whatsapp.href} target="_blank" rel="noreferrer" className="mt-2 inline-flex w-fit items-center gap-2 border border-hairline px-4 py-2 font-display text-xs tracking-[0.18em] text-fg uppercase transition-colors duration-500 hover:border-accent hover:text-accent">
            WhatsApp
          </a>
        </address>
      </div>
      <p className="border-t border-hairline py-8 text-xs text-fg-faint">
        © {new Date().getFullYear()} XECATO LLC. {footer.rights}
      </p>
    </footer>
  );
}
