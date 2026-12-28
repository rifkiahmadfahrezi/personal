import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getDesignProject } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
   const project = getDesignProject((await params).slug);
   if (!project) return {};
   return {
      title: project.title,
      description: project.description,
      openGraph: { title: project.title, description: project.description, images: [project.image.thumbnail] },
   };
}

export default async function Page({ params }: Props) {
   const project = getDesignProject((await params).slug);
   if (!project) notFound();
   const { title, description, link, image, role } = project;

   return (
      <article aria-labelledby="design-title" className="gutter pt-36 pb-[clamp(5rem,12vw,10rem)]">
         <Link href="/project" className="label inline-flex items-center gap-1.5 hover:!text-foreground">
            <ArrowLeft className="size-3" />
            All projects
         </Link>
         <div className="mt-8 mb-12 grid gap-6 md:mb-16 md:grid-cols-12 md:items-end">
            <h1
               id="design-title"
               className="break-words text-[clamp(2.25rem,7vw,7rem)] font-semibold leading-[0.95] tracking-[-0.045em] md:col-span-8"
            >
               {title}
            </h1>
            <div className="max-w-sm space-y-4 md:col-span-4 md:justify-self-end">
               <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
               <p className="label">{role.join(" / ")}</p>
               <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm underline underline-offset-4"
               >
                  Visit website
                  <ArrowUpRight className="size-4" />
               </a>
            </div>
         </div>
         <Image
            src={image.full}
            alt={`Full design of ${title}`}
            width={1440}
            height={5120}
            unoptimized
            priority
            className="mx-auto h-auto w-full max-w-6xl rounded-lg border border-border"
         />
      </article>
   );
}
