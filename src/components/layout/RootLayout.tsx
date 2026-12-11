import { useEffect } from "react";
import { Outlet, useLocation, useNavigation } from "react-router";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { FloatingWhatsApp } from "./FloatingWhatsApp";
import { useEmpreendimentos } from "@/features/empreendimentos/useEmpreendimentos";
import { office } from "@/content/site";
import { translatePage } from "@/features/i18n/translatePage";
import { ProjectDetailLoading } from "@/features/empreendimentos/ProjectDetailLoading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { isEnglish, t } from "@/features/i18n";
import { TrackingConsent } from "./TrackingConsent";

const siteUrl = "https://tecvaleconstrutora.com.br";

const metadataKeys: Record<string, ["homeTitle" | "catalogTitle" | "aboutTitle" | "contactTitle" | "privacyTitle", "homeDescription" | "catalogDescription" | "aboutDescription" | "contactDescription" | "privacyDescription"]> = {
  "/": ["homeTitle", "homeDescription"],
  "/empreendimentos": ["catalogTitle", "catalogDescription"],
  "/sobre": ["aboutTitle", "aboutDescription"],
  "/contato": ["contactTitle", "contactDescription"],
  "/politica-de-privacidade": ["privacyTitle", "privacyDescription"],
};

export function RootLayout() {
  const { pathname } = useLocation();
  const navigation = useNavigation();
  const loadingProjectRoute = navigation.state === "loading"
    && /\/empreendimentos\/[^/]+\/?$/.test(navigation.location?.pathname ?? "");
  const english = isEnglish();
  const { projects, loading: projectsLoading } = useEmpreendimentos(english || pathname.startsWith("/empreendimentos/"));
  useEffect(() => {
    document.documentElement.lang = english ? "en" : "pt-BR";
    if (!english || projectsLoading) return;
    return translatePage([
      "Tecvale", "Tecvale Construtora e Incorporadora Ltda.", "CNPJ", "WhatsApp",
      office.address, office.city, office.email,
      "São José dos Campos", "Jacareí", "Taubaté", "Vale do Paraíba",
      ...projects.flatMap((project) => [project.name, project.neighborhood, project.city, project.address ?? ""]),
    ]);
  }, [english, projects, projectsLoading]);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  useEffect(() => {
    if (pathname.startsWith("/empreendimentos/") && projectsLoading) return;
    const project = pathname.startsWith("/empreendimentos/")
      ? projects.find((item) => item.slug === pathname.split("/").filter(Boolean).at(-1))
      : undefined;
    const metadata = project
      ? { title: `${project.name} | Tecvale`, description: project.summary }
      : metadataKeys[pathname]
        ? { title: t(metadataKeys[pathname][0]), description: t(metadataKeys[pathname][1]) }
        : { title: t("notFoundTitle"), description: t("notFoundDescription") };

    document.title = metadata.title;
    document.querySelector('title')?.toggleAttribute('data-ai-translate', Boolean(project));
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", metadata.description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", metadata.title);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute("content", metadata.description);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", metadata.title);
    document
      .querySelector('meta[name="twitter:description"]')
      ?.setAttribute("content", metadata.description);
    document.querySelectorAll('meta[name="description"], meta[property="og:title"], meta[property="og:description"], meta[name="twitter:title"], meta[name="twitter:description"]').forEach((meta) => {
      meta.toggleAttribute('data-ai-translate', Boolean(project));
    });
    const socialImageUrl = new URL(project?.cover.src ?? "/images/transition-region.webp", siteUrl).href;
    const socialImageAlt =
      project?.cover.alt ?? "Perspectiva do Ares Aquarius e da região ao entardecer";
    document.querySelector('meta[property="og:image"]')?.setAttribute("content", socialImageUrl);
    document
      .querySelector('meta[property="og:image:alt"]')
      ?.setAttribute("content", socialImageAlt);
    document.querySelector('meta[name="twitter:image"]')?.setAttribute("content", socialImageUrl);
    document
      .querySelector('meta[name="twitter:image:alt"]')
      ?.setAttribute("content", socialImageAlt);

    const knownPage = Boolean(project || metadataKeys[pathname]);
    const canonicalUrl = new URL(pathname, siteUrl).href;
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", canonicalUrl);
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", canonicalUrl);
    document.querySelector('meta[name="robots"]')?.setAttribute("content", knownPage && !english ? "index, follow" : "noindex, follow");
    document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((link) => link.remove());

    const schemaId = "page-structured-data";
    const schemaScript = document.querySelector<HTMLScriptElement>(`#${schemaId}`) ?? document.createElement("script");
    if (knownPage && !english) {
      const organizationId = `${siteUrl}/#organization`;
      const pageName = project?.name ?? ({
        "/": "Início",
        "/empreendimentos": "Empreendimentos",
        "/sobre": "Sobre a Tecvale",
        "/contato": "Contato",
        "/politica-de-privacidade": "Política de privacidade",
      }[pathname] ?? metadata.title);
      const breadcrumbs = [{ "@type": "ListItem", position: 1, name: "Início", item: `${siteUrl}/` }];
      if (project) breadcrumbs.push({ "@type": "ListItem", position: 2, name: "Empreendimentos", item: `${siteUrl}/empreendimentos` });
      if (pathname !== "/") breadcrumbs.push({ "@type": "ListItem", position: breadcrumbs.length + 1, name: pageName, item: canonicalUrl });
      const graph: object[] = [
        { "@type": "Organization", "@id": organizationId, name: "Tecvale Construtora e Incorporadora", url: siteUrl, logo: `${siteUrl}/images/logo-tecvale-preto.svg` },
        { "@type": "WebSite", "@id": `${siteUrl}/#website`, name: "Tecvale", url: siteUrl, inLanguage: "pt-BR", publisher: { "@id": organizationId } },
        { "@type": pathname === "/sobre" ? "AboutPage" : pathname === "/contato" ? "ContactPage" : "WebPage", "@id": `${canonicalUrl}#webpage`, url: canonicalUrl, name: pageName, description: metadata.description, inLanguage: "pt-BR", isPartOf: { "@id": `${siteUrl}/#website` }, about: { "@id": organizationId } },
      ];
      if (breadcrumbs.length > 1) graph.push({ "@type": "BreadcrumbList", "@id": `${canonicalUrl}#breadcrumb`, itemListElement: breadcrumbs });
      schemaScript.id = schemaId;
      schemaScript.type = "application/ld+json";
      schemaScript.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
      document.head.append(schemaScript);
    } else {
      schemaScript.remove();
    }
  }, [pathname, projects, projectsLoading, english]);
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:bg-white focus:px-4 focus:py-2"
      >
        {t("skipToContent")}
      </a>
      <Header />
      <main id="conteudo">
        {loadingProjectRoute ? <ProjectDetailLoading /> : <Outlet />}
      </main>
      <ScrollReveal />
      <Footer />
      <FloatingWhatsApp />
      <TrackingConsent />
    </>
  );
}
