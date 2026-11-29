import { projects } from './projects.ts';

export const verifiedLiveProjects = projects.filter((project) => Boolean(project.url));
export const projectsNeedingUrlConfirmation = projects.filter((project) => !project.url);

export const screenshotPlan = {
  readyForCapture: verifiedLiveProjects.map(({ name, slug, url }) => ({ name, slug, url })),
  needsConfirmation: projectsNeedingUrlConfirmation.map(({ name, slug }) => ({ name, slug })),
};
