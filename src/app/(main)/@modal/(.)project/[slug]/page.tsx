import { notFound } from "next/navigation";
import { DesignModal } from "@/components/page/project/design-modal";
import { getDesignProject } from "@/lib/projects";

// Client navigation to /project/[slug] opens here; a refresh or direct visit renders the full page.
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
   const project = getDesignProject((await params).slug);
   if (!project) notFound();

   return <DesignModal slug={project.slug} image={project.image.full} title={project.title} link={project.link} />;
}
