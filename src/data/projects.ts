export const projectCategories = [
  { id: 'software-saas', label: 'Software & SaaS' },
  { id: 'commerce-business', label: 'E-commerce & Business' },
  { id: 'media-ott', label: 'Media & OTT' },
  { id: 'telecom-isp', label: 'Telecom & ISP' },
  { id: 'institutions-community', label: 'Institutions & Community' },
  { id: 'corporate-portfolio-templates', label: 'Corporate, Portfolios & Templates' },
] as const;

export type ProjectCategory = (typeof projectCategories)[number]['id'];

export interface PortfolioProject {
  name: string;
  slug: string;
  category: ProjectCategory;
  type: string;
  url?: string;
  image?: string;
  featured?: boolean;
  summary?: string;
}

export const projects: PortfolioProject[] = [
  {
    name: 'ZMorning',
    slug: 'zmorning',
    category: 'software-saas',
    type: 'SaaS & desktop product',
    url: 'https://zmorning.com/',
    image: 'assets/images/projects/zmorning-live.png',
    featured: true,
    summary: 'Employee management, productivity, reporting, subscriptions, and cross-platform desktop workflows.',
  },
  {
    name: 'Grid E-commerce',
    slug: 'grid-ecommerce',
    category: 'software-saas',
    type: 'E-commerce application',
    url: 'https://shop.gridsoft.xyz/',
    image: 'assets/images/projects/archive/grid-ecommerce.png',
    summary: 'Product, customer, payment, and order-management workflows for online commerce.',
  },

  { name: 'Smart View', slug: 'smart-view', category: 'commerce-business', type: 'Electronics retail', url: 'https://smartview.com.bd/', image: 'assets/images/projects/archive/smart-view.png' },
  { name: 'Easy Shop', slug: 'easy-shop', category: 'commerce-business', type: 'E-commerce platform', url: 'https://easyshop-rose.vercel.app/' },
  { name: 'Muib Khan CPA', slug: 'muib-khan-cpa', category: 'commerce-business', type: 'Finance & tax consulting', url: 'https://www.muibkhancpa.com/', image: 'assets/images/projects/archive/muib-khan-cpa.png' },
  { name: 'SN New Energy and EV', slug: 'sn-new-energy-ev', category: 'commerce-business', type: 'Solar & energy', url: 'https://snnewenergyev.com/', image: 'assets/images/projects/archive/sn-new-energy-ev.png' },

  {
    name: 'DigiBangla Tech',
    slug: 'digibangla-tech',
    category: 'media-ott',
    type: 'Technology news platform',
    url: 'https://digibanglatech.news/',
    image: 'assets/images/projects/digibangla-live.png',
    featured: true,
    summary: 'Responsive technology publishing platform with dynamic content and CMS integration.',
  },
  { name: 'Digital Bangla Media', slug: 'digital-bangla-media', category: 'media-ott', type: 'Media company website', url: 'https://digitalbanglamedia.com/', image: 'assets/images/projects/archive/digital-bangla-media.png' },
  { name: 'Aynascope', slug: 'aynascope', category: 'media-ott', type: 'OTT & media portfolio', url: 'https://aynascope.com/' },
  { name: 'Radiant OTT', slug: 'radiant-ott', category: 'media-ott', type: 'OTT platform', url: 'https://www.radiantott.com/index.html', image: 'assets/images/projects/archive/radiant-ott.png' },

  { name: 'Oasis', slug: 'oasis', category: 'telecom-isp', type: 'ISP brand website', url: 'https://www.oasistelbd.com/', image: 'assets/images/projects/archive/oasis.png' },
  { name: 'ICC Telehost', slug: 'icc-telehost', category: 'telecom-isp', type: 'Web hosting platform', url: 'http://icctelehost.com/' },
  { name: 'ICC Communication Ltd.', slug: 'icc-communication', category: 'telecom-isp', type: 'Telecommunications company', url: 'https://icc.com.bd/', image: 'assets/images/projects/archive/icc-communication.png' },
  { name: 'ICC Teleservices Ltd.', slug: 'icc-teleservices', category: 'telecom-isp', type: 'Telecommunications company', url: 'https://www.iccteleservices.com/' },
  { name: 'Anbernet', slug: 'anbernet', category: 'telecom-isp', type: 'Internet service provider', url: 'https://anbernet.com/', image: 'assets/images/projects/archive/anbernet.png' },
  { name: 'ICCFios', slug: 'iccfios', category: 'telecom-isp', type: 'Internet service provider', url: 'https://iccfios.net/', image: 'assets/images/projects/archive/iccfios.png' },
  { name: 'Ghuri Internet', slug: 'ghuri-internet', category: 'telecom-isp', type: 'Internet service provider', url: 'https://ghuriinternet.com/' },
  { name: 'Orchid Internet', slug: 'orchid-internet', category: 'telecom-isp', type: 'Internet service provider', url: 'https://orchidinternet.com/' },
  { name: 'COLO ICC', slug: 'colo-icc', category: 'telecom-isp', type: 'Connectivity infrastructure', url: 'https://coloicc.com/' },
  { name: 'Internet for All', slug: 'internet-for-all', category: 'telecom-isp', type: 'Connectivity initiative', url: 'https://www.internetforall.charity/' },

  {
    name: 'Haileybury Bhaluka',
    slug: 'haileybury-bhaluka',
    category: 'institutions-community',
    type: 'Education website',
    url: 'https://haileybury.com.bd/',
    image: 'assets/images/projects/haileybury-live.png',
    featured: true,
    summary: 'Responsive institutional platform for admissions, notices, galleries, and dynamic content.',
  },
  { name: 'Qist', slug: 'qist', category: 'institutions-community', type: 'Charity & nonprofit', url: 'https://qist.charity/' },
  { name: 'Mirpur DOHS', slug: 'mirpur-dohs', category: 'institutions-community', type: 'Community organization', url: 'https://mirpurdohsporishod.org/' },
  { name: 'Kushtia Zilla Society', slug: 'kushtia-zilla-society', category: 'institutions-community', type: 'Society & community organization', url: 'https://kushtiazsd.org/' },

  { name: 'ZeroSyntax', slug: 'zerosyntax', category: 'corporate-portfolio-templates', type: 'Software company website', url: 'https://www.zerosyntax.ba/' },
  { name: 'Farishta Tech', slug: 'farishta-tech', category: 'corporate-portfolio-templates', type: 'Technology company website', url: 'https://farishta.tech/', image: 'assets/images/projects/archive/farishta-tech.png' },
  { name: 'Alignax Digital', slug: 'alignax-digital', category: 'corporate-portfolio-templates', type: 'Digital company website', url: 'https://alignax.com/' },
  { name: 'Techlabs LLC', slug: 'techlabs-llc', category: 'corporate-portfolio-templates', type: 'US technology company website', url: 'https://techlabsllc.com/' },
  { name: 'Eventor', slug: 'eventor', category: 'corporate-portfolio-templates', type: 'ThemeForest event template', url: 'https://preview.themeforest.net/item/eventor-meetup-conference-wordpress-landing-page/full_screen_preview/42504130' },
  { name: 'AdCenter', slug: 'adcenter', category: 'corporate-portfolio-templates', type: 'ThemeForest marketing template', url: 'http://preview.themeforest.net/item/adcenter-digital-marketing-html-template/full_screen_preview/16057344' },
  { name: 'Scissors', slug: 'scissors', category: 'corporate-portfolio-templates', type: 'ThemeForest salon template', url: 'https://themeperch.net/scissors/html/home-1.html' },
  { name: 'Saiful Islam Siddique', slug: 'saiful-islam-siddique', category: 'corporate-portfolio-templates', type: 'Executive portfolio', url: 'https://saifulsiddique.info/' },
  { name: 'Sanyzubair', slug: 'sanyzubair', category: 'corporate-portfolio-templates', type: 'Personal portfolio', url: 'https://sany-zubair.vercel.app/' },
];

const optimizedImageSlugs = new Set([
  'adcenter', 'alignax-digital', 'anbernet', 'aynascope', 'colo-icc',
  'digibangla-tech', 'digital-bangla-media', 'easy-shop', 'eventor', 'farishta-tech',
  'ghuri-internet', 'grid-ecommerce', 'haileybury-bhaluka', 'icc-communication', 'iccfios',
  'icc-telehost', 'icc-teleservices', 'internet-for-all', 'kushtia-zilla-society', 'mirpur-dohs', 'muib-khan-cpa',
  'oasis', 'orchid-internet', 'qist', 'radiant-ott', 'saiful-islam-siddique', 'sanyzubair',
  'scissors', 'smart-view', 'sn-new-energy-ev', 'techlabs-llc', 'zerosyntax', 'zmorning',
]);

for (const project of projects) {
  if (optimizedImageSlugs.has(project.slug)) {
    project.image = `assets/images/projects/archive/${project.slug}.webp`;
  }
}

export const documentedProjectCount = projects.length;
