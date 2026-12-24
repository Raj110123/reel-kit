import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Flow from "@/components/Flow";
import { projects } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return { title: p?.name, description: p?.line };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];

  return (
    <article className="case">
      <header className="wrap">
        <Link href="/#projects">All projects</Link>
        <h1>{p.name}</h1>
        <p className="lead">{p.line}</p>
        <p className="soft">{p.stack.join(", ")}</p>
        <div className="acts">
          {p.live && <a className="btn" href={p.live}>Open the live site</a>}
          {p.code && <a className={p.live ? "btn ghost" : "btn"} href={p.code}>View the code</a>}
          {p.liveNote && <p className="soft">{p.liveNote}</p>}
          {p.codeNote && <p className="soft">{p.codeNote}</p>}
        </div>
      </header>
      {p.shot && (
        <figure className="wrap">
          <img src={p.shot.src} alt={p.shot.alt} width={1600} height={938} />
          <figcaption className="soft">{p.shot.note}</figcaption>
        </figure>
      )}
      <div className="field"><section className="band wrap"><h2>How it flows</h2><Flow steps={p.flow} /></section></div>
      <div className="band wrap two">
        <section><h2>The problem</h2><p>{p.problem}</p></section>
        <section><h2>What I built</h2>{p.team && <p>{p.team}</p>}<ul>{p.built.map((x) => <li key={x}>{x}</li>)}</ul></section>
        <section><h2>Choices that mattered</h2>{p.choices.map((c) => <div key={c.title}><h3>{c.title}</h3><p>{c.text}</p></div>)}</section>
        <section><h2>Limits</h2><p>{p.limits}</p></section>
      </div>
      <Link className="next" href={`/projects/${next.slug}`}><span className="wrap"><span className="soft">Next project</span><strong>{next.name}</strong></span></Link>
    </article>
  );
}
