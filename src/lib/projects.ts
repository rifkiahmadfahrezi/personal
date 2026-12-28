import projects from "@/data/projects.json";

// Only projects with a screenshot have a design page.
export const designProjects = projects.flatMap((p) => (p.image ? [{ ...p, image: p.image }] : []));

export const getDesignProject = (slug: string) => designProjects.find((p) => p.slug === slug);
