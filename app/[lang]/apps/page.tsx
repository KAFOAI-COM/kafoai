import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow, Crumbs } from "@/components/SiteChrome";
import { APPS, APP_PORTAL } from "@/lib/apps";
import { href, isLang } from "@/lib/i18n";
import { bothLangs } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return { title: APP_PORTAL.title[lang], description: APP_PORTAL.intro[lang], alternates: bothLangs(lang, "/apps") };
}

export default async function Apps({ params }: Props) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const title = APP_PORTAL.title[lang];
  return (
    <>
      <header className="hero sub">
        <div className="wrap">
          <Crumbs lang={lang} trail={[{ name: title }]} />
          <h1>{title}</h1>
          <p className="lead">{APP_PORTAL.intro[lang]}</p>
        </div>
      </header>
      <section className="wrap app-section" aria-label={title}>
        <ul className="grid app-directory">
          {APPS.map((app) => (
            <li key={app.slug}>
              <Link className="card app-card" href={href(lang, `/apps/${app.slug}`)}>
                <span className="app-mark" data-app={app.slug} aria-hidden="true">{app.mark}</span>
                <span className="meta">{app.category[lang]}</span>
                <h2>{app.name[lang]}</h2>
                <p>{app.summary[lang]}</p>
                <span className="go">{lang === "ar" ? "عن التطبيق" : "About the app"} <Arrow /></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
