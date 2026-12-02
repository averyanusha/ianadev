import type { MetadataRoute } from "next";
import { portfolioProject } from "@/components/data/portfolioProjects";

const BASE_URL = 'https://ianadev.com';
const locales = ['fr', 'ru', 'en'];

function url(locale: string, path: string) {
  return locale === 'fr' ? `${BASE_URL}${path}` : `${BASE_URL}/${locale}${path}`;
}

function entry(path: string) {
  return {
    url: url('fr', path),
    alternates: {
      languages: Object.fromEntries(locales.map((l) => [l, url(l, path)])),
    },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    entry(''),
    ...portfolioProject.map((p) => entry(`/portfolio/${p.id}`)),
    entry('/legal'),
    entry('/privacy'),
  ];
}