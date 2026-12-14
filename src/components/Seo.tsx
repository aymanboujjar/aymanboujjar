import { useEffect, useMemo } from "react";
import {
    DEFAULT_DESCRIPTION,
    DEFAULT_TITLE,
    OG_IMAGE,
    SITE_NAME,
    absoluteUrl,
    enrichPageJsonLd,
    type PageSeo,
} from "../constants/seo";
import { alternatesFor, localizeSeo } from "../constants/seoFr";
import { useAppContext } from "../contexts/useAppContext";

const JSON_LD_ID = "page-json-ld";

function upsertMeta(
    attr: "name" | "property",
    key: string,
    content: string
) {
    let el = document.head.querySelector<HTMLMetaElement>(
        `meta[${attr}="${key}"]`
    );
    if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
    }
    el.setAttribute("content", content);
}

function removeMeta(attr: "name" | "property", key: string) {
    document.head
        .querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
        ?.remove();
}

function upsertLink(rel: string, href: string) {
    let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
    if (!el) {
        el = document.createElement("link");
        el.setAttribute("rel", rel);
        document.head.appendChild(el);
    }
    el.setAttribute("href", href);
}

/**
 * Prefer the shared #page-json-ld node (also used in index.html / emit shells)
 * so SPA navigations replace homepage Person graph instead of stacking scripts.
 */
function upsertJsonLd(data?: PageSeo["jsonLd"]) {
    const byId = document.getElementById(JSON_LD_ID) as HTMLScriptElement | null;
    const orphan = document.head.querySelector<HTMLScriptElement>(
        'script[type="application/ld+json"]:not([id])'
    );

    if (!data) {
        byId?.remove();
        orphan?.remove();
        return;
    }

    let el = byId ?? orphan;
    if (!el) {
        el = document.createElement("script");
        el.type = "application/ld+json";
        document.head.appendChild(el);
    }
    el.id = JSON_LD_ID;
    el.type = "application/ld+json";
    el.textContent = JSON.stringify(data);

    // Remove any leftover duplicate JSON-LD nodes
    document.head
        .querySelectorAll('script[type="application/ld+json"]')
        .forEach((node) => {
            if (node !== el) node.remove();
        });
}

/**
 * Route-level document head updates without adding react-helmet.
 * Baseline Person/WebSite/ProfilePage JSON-LD lives in index.html as #page-json-ld;
 * non-home routes replace it via jsonLd (and emit-route-html for static shells).
 */
export default function Seo({
    title: englishTitle = DEFAULT_TITLE,
    description: englishDescription = DEFAULT_DESCRIPTION,
    path: basePath = "/",
    type = "website",
    robots = "index, follow, max-image-preview:large",
    jsonLd: englishJsonLd,
}: Partial<PageSeo>) {
    const { selectedLanguage: language } = useAppContext();
    const { title, description, path, jsonLd } = localizeSeo(
        { title: englishTitle, description: englishDescription, path: basePath, jsonLd: englishJsonLd },
        language
    );
    const jsonLdSerialized = useMemo(
        () => (jsonLd ? JSON.stringify(enrichPageJsonLd(jsonLd)) : null),
        [jsonLd]
    );

    useEffect(() => {
        const url = absoluteUrl(path);
        document.title = title;

        upsertMeta("name", "description", description);
        upsertLink("canonical", url);
        document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach(node => node.remove());
        if (!robots.includes("noindex")) {
            for (const [hrefLang, href] of alternatesFor(basePath)) {
                const link = document.createElement("link");
                link.rel = "alternate";
                link.hreflang = hrefLang;
                link.href = href;
                document.head.appendChild(link);
            }
        }
        upsertMeta("property", "og:locale", language === "fr" ? "fr_FR" : "en_US");
        upsertMeta("property", "og:locale:alternate", language === "fr" ? "en_US" : "fr_FR");

        if (robots) {
            upsertMeta("name", "robots", robots);
        } else {
            removeMeta("name", "robots");
        }

        upsertMeta(
            "property",
            "og:type",
            type === "profile" ? "profile" : type === "article" ? "article" : "website"
        );
        upsertMeta("property", "og:title", title);
        upsertMeta("property", "og:description", description);
        upsertMeta("property", "og:url", url);
        upsertMeta("property", "og:site_name", SITE_NAME);
        upsertMeta("property", "og:image", OG_IMAGE);
        upsertMeta("property", "og:image:alt", "Ayman Boujjar — full-stack and mobile development");

        upsertMeta("name", "twitter:card", "summary_large_image");
        upsertMeta("name", "twitter:title", title);
        upsertMeta("name", "twitter:description", description);
        upsertMeta("name", "twitter:image", OG_IMAGE);
        upsertMeta("name", "twitter:image:alt", "Ayman Boujjar — full-stack and mobile development");

        upsertJsonLd(jsonLdSerialized ? JSON.parse(jsonLdSerialized) : undefined);
    }, [title, description, path, type, robots, jsonLdSerialized, basePath, language]);

    return null;
}
