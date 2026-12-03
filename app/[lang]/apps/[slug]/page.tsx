import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow, Crumbs } from "@/components/SiteChrome";
import { APPS, APP_PORTAL } from "@/lib/apps";
import { href, isLang } from "@/lib/i18n";
import { getShots } from "@/lib/shots";
import { bothLangs } from "@/lib/site";

type Props = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return APPS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const app = APPS.find((item) => item.slug === slug);
  if (!isLang(lang) || !app) return {};
  return { title: app.name[lang], description: app.summary[lang], alternates: bothLangs(lang, `/apps/${slug}`) };
}

export default async function AppPage({ params }: Props) {
  const { lang, slug } = await params;
  const app = APPS.find((item) => item.slug === slug);
  if (!isLang(lang) || !app) notFound();
  const ar = lang === "ar";
  const shots = app.iosShots?.map(({ file, alt }) => ({
    src: `/apps/lasttable-ios/${file}.webp`,
    alt: alt[lang],
    width: 600,
    height: 1304,
    device: "mobile",
  })) ?? (app.shots ? getShots(app.shots.product, lang).filter((shot) => shot.width && shot.height) : []);
  const previewNote = app.iosShots
    ? (ar ? "صور آيفون من صفحة التطبيق في App Store." : "iPhone screenshots from the App Store listing.")
    : app.shots?.demo
      ? (ar ? "صور توضيحية من النسخة التجريبية، وليست صوراً من متجر التطبيقات." : "Illustrative product demo screens, not App Store screenshots.")
      : (ar ? "صور من موقع المنتج، وليست صوراً من متجر التطبيقات." : "Images from the product website, not App Store screenshots.");
  return (
    <>
      <header className="hero sub">
        <div className="wrap">
          <Crumbs lang={lang} trail={[{ name: APP_PORTAL.title[lang], to: href(lang, "/apps") }, { name: app.name[lang] }]} />
          <div className="app-title">
            <span className="app-mark" data-app={slug} aria-hidden="true">{app.mark}</span>
            <div><p className="meta">{app.category[lang]}</p><h1>{app.name[lang]}</h1></div>
          </div>
          <p className="lead">{app.summary[lang]}</p>
          <div className="btn-row">
            {app.store && <a className="btn" href={app.store}>{ar ? "عرض في App Store (أيرلندا)" : "View on the Irish App Store"} <Arrow /></a>}
            <Link className="btn ghost" href={href(lang, "/apps")}>{ar ? "كل التطبيقات" : "All apps"}</Link>
          </div>
        </div>
      </header>
      <section className="wrap app-section" aria-labelledby="app-preview">
        <div className="section-head">
          <h2 id="app-preview">{ar ? "معاينة المنتج" : "Product preview"}</h2>
          {shots.length > 0 && <p>{previewNote}</p>}
        </div>
        {shots.length ? (
          <ul className="grid app-gallery">
            {shots.map((shot) => (
              <li key={shot.src}>
                <figure className="app-shot" data-device={shot.device}>
                  <Image src={shot.src} alt={shot.alt} width={shot.width!} height={shot.height!} sizes={shot.device === "mobile" ? "230px" : "(max-width: 720px) 90vw, 40vw"} />
                </figure>
              </li>
            ))}
          </ul>
        ) : (
          <div className="app-shot-placeholder">
            <span className="app-mark" data-app={slug} aria-hidden="true">{app.mark}</span>
            <p>{ar ? "لا توجد صور معاينة لهذا التطبيق هنا." : "No preview screenshots are shown for this app."}</p>
          </div>
        )}
      </section>
    </>
  );
}
