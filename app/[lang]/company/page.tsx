import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Crumbs } from "@/components/SiteChrome";
import { CONTACT_EMAIL, isLang } from "@/lib/i18n";
import { COMPANY_ATTRIBUTION, bothLangs } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

const copy = {
  en: { title: "About the company", attribution: COMPANY_ATTRIBUTION, contact: "Business enquiries" },
  ar: { title: "عن الشركة", attribution: "تتولى شركة Raya Software Limited تشغيل كافو AI.", contact: "للاستفسارات التجارية" },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return {
    title: copy[lang].title,
    description: copy[lang].attribution,
    alternates: bothLangs(lang, "/company"),
  };
}

export default async function CompanyPage({ params }: Props) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const { title, attribution, contact } = copy[lang];
  return (
    <article className="wrap narrow legal">
      <Crumbs lang={lang} trail={[{ name: title }]} />
      <h1 style={{ marginTop: "var(--s-5)" }}>{title}</h1>
      <p>{attribution}</p>
      <p>{contact}: <a href={`mailto:${CONTACT_EMAIL}`} dir="ltr">{CONTACT_EMAIL}</a></p>
    </article>
  );
}
