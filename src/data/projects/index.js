import smart24CorporateEcommerce from './smart24-corporate-ecommerce/index.js';
import smartYouthIct from './smart-youth-ict/index.js';
import shwapnerThikanaLtd from './shwapner-thikana-ltd/index.js';
import careeros from './careeros/index.js';
import nodly from './nodly/index.js';
import fairfix from './fairfix/index.js';
import bloodAndLife from './blood-and-life/index.js';
import thikkoro from './thikkoro/index.js';
import mychamber from './mychamber/index.js';
import motrubiEcommerce from './motrubi-ecommerce/index.js';
import bristiiiArtGallery from './bristiii-art-gallery/index.js';
import bakeryAndCo from './bakery-and-co/index.js';
import greennestPlantCare from './greennest-plant-care/index.js';

export const projects = [
  smart24CorporateEcommerce,
  smartYouthIct,
  shwapnerThikanaLtd,
  careeros,
  nodly,
  fairfix,
  bloodAndLife,
  thikkoro,
  mychamber,
  motrubiEcommerce,
  bristiiiArtGallery,
  bakeryAndCo,
  greennestPlantCare,
];

export const technicalSpecs = Object.fromEntries(
  projects.map((p) => [p.slug, p.spec])
);

export function getAllProjects() {
  return projects;
}

export function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug);
}

export function getTechnicalSpecBySlug(slug) {
  return technicalSpecs[slug] || null;
}
