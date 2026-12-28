import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CtaBand from "@/components/cta-band";
import ProjectCaseStudy from "@/components/project-case-study";
import ProjectHero from "@/components/project-hero";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { getProject, projects } from "@/lib/projects";
import { pageMetadata } from "@/lib/site";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return pageMetadata({
    title: project.seo.title,
    description: project.seo.description,
    path: `/solutions/${project.slug}`,
    ogTitle: project.title,
    ogEyebrow: `${project.status} · ${project.category}`,
    ogPhoto: { kind: "project", slug: project.slug }
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <ProjectHero project={project} />
        <ProjectCaseStudy project={project} />
        <CtaBand
          title="Bring us a business challenge like this one."
          text="Tell us how your business works today and where you want it to go. We'll suggest a practical next step—whether that is a product, a platform or a focused automation."
          secondaryLink={{ href: "/solutions", label: "View all case studies" }}
        />
      </main>
      <SiteFooter />
    </>
  );
}
