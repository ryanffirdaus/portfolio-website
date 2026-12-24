import { education, experience, personal } from "@/data/personal";
import { LAST_CONTENT_UPDATE, SITE_URL } from "@/data/site";
import { skills } from "@/data/skills";
import type { ProjectDetail } from "@/types";

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const currentJob = experience.find((job) => job.period.includes("Present"));

/** Escapes "<" so that page text can never close the script tag. */
export function toJsonLd(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** Home page: who the site is about, and the site itself. */
export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: SITE_URL,
      name: `${personal.name} | ${personal.title}`,
      dateModified: LAST_CONTENT_UPDATE,
      isPartOf: { "@id": WEBSITE_ID },
      mainEntity: { "@id": PERSON_ID },
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: personal.name,
      alternateName: "ryanffirdaus",
      jobTitle: personal.title,
      url: SITE_URL,
      description: personal.bio,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Jakarta",
        addressCountry: "ID",
      },
      ...(currentJob && {
        worksFor: { "@type": "Organization", name: currentJob.company },
      }),
      alumniOf: education.map(({ institution }) => ({
        "@type": "CollegeOrUniversity",
        name: institution,
      })),
      knowsAbout: skills.map(({ name }) => name),
      sameAs: [
        personal.social.github,
        personal.social.linkedin,
        personal.social.instagram,
      ],
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_URL,
      name: personal.name,
      inLanguage: "en",
      publisher: { "@id": PERSON_ID },
    },
  ],
};

/** Project page: the case study and its breadcrumb. */
export function projectJsonLd(project: ProjectDetail) {
  const url = `${SITE_URL}/projects/${project.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#work`,
        url,
        name: project.title,
        headline: project.seoTitle,
        description: project.seoDescription,
        image: `${SITE_URL}${project.heroImage.src}`,
        keywords: project.tags.join(", "),
        inLanguage: "en",
        creator: { "@type": "Person", "@id": PERSON_ID, name: personal.name, url: SITE_URL },
        isPartOf: { "@id": WEBSITE_ID },
        ...(project.sourceUrl && { sameAs: project.sourceUrl }),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: project.title, item: url },
        ],
      },
    ],
  };
}
