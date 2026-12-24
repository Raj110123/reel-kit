import Link from "next/link";
import CopyEmail from "@/components/CopyEmail";
import Flow from "@/components/Flow";
import RouteMap from "@/components/RouteMap";
import { more, projects } from "@/lib/projects";
import { education, jobs, site, skills, wins } from "@/lib/site";

export default function Home() {
  return (
    <>
      <div className="hero">
        <div className="wrap">
          <h1>{site.name}</h1>
          <div className="intro">
            <p>I build AI agents in Python that check their work and ask a person before they act.</p>
            <div>
              <p className="soft">BTech IT graduate, 2026. Based in Mumbai.</p>
              <div className="acts">
                <a className="btn" href="#projects">See projects</a>
                <a className="btn ghost" href={site.github}>GitHub</a>
              </div>
            </div>
          </div>
          <RouteMap />
          <p className="soft note">A scripted replay of my TripBuddy project. No AI runs on this page. <Link href="/projects/tripbuddy">How it works</Link></p>
        </div>
      </div>

      <section id="projects" className="band wrap">
        <h2>Projects</h2>
        {projects.map((p) => (
          <article key={p.slug} className="project">
            <Link href={`/projects/${p.slug}`} className="pic" tabIndex={-1} aria-hidden="true">
              {p.shot ? <img src={p.shot.src} alt="" width={1600} height={938} loading="lazy" /> : <Flow steps={p.flow} />}
            </Link>
            <div>
              <h3><Link href={`/projects/${p.slug}`}>{p.name}</Link></h3>
              <p>{p.line}</p>
              <p className="proof">{p.proof}</p>
              <p className="soft">{p.stack.join(", ")}</p>
              <p className="links">
                <Link href={`/projects/${p.slug}`}>Read the case study<span className="sr-only"> for {p.name}</span></Link>
                {p.live && <a href={p.live} title={p.liveNote}>Live site<span className="sr-only"> of {p.name}</span></a>}
                {p.code && <a href={p.code}>Code<span className="sr-only"> of {p.name}</span></a>}
              </p>
            </div>
          </article>
        ))}
        <h3 className="more-title">More agent projects</h3>
        <ul className="more">
          {more.map((m) => (
            <li key={m.name}>
              <strong>{m.name}</strong>
              <span>{m.text}</span>
              <span className="soft">{m.stack}</span>
              <span className="links">
                <a href={m.code}>Code<span className="sr-only"> of {m.name}</span></a>
                {m.live && <a href={m.live} title="Free hosting, so it can take a minute to start">Live demo<span className="sr-only"> of {m.name}</span></a>}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section id="experience" className="field">
        <div className="band wrap">
          <h2>Experience</h2>
          <div className="jobs">
            {jobs.map((j) => (
              <article key={j.role}>
                <p className="when">{j.when}</p>
                <div>
                  <h3>{j.role}</h3>
                  <p>{j.place}</p>
                  <ul>{j.points.map((x) => <li key={x}>{x}</li>)}</ul>
                </div>
              </article>
            ))}
            <article>
              <p className="when">{education.when}</p>
              <div>
                <h3>{education.degree}</h3>
                <p>{education.school}</p>
                <p>CGPA <strong>{education.score}</strong></p>
              </div>
            </article>
          </div>
          <dl className="wins">
            {wins.map((w) => <div key={w.event}><dt>{w.result}</dt><dd>{w.event}<br />{w.field}</dd></div>)}
          </dl>
        </div>
      </section>

      <section id="skills" className="band wrap">
        <h2>Skills</h2>
        <dl className="skills">
          {skills.map((s) => <div key={s.group}><dt>{s.group}</dt><dd>{s.items}</dd></div>)}
        </dl>
      </section>

      <section id="contact" className="band wrap contact">
        <h2>Have a role or a project?</h2>
        <a className="mail" href={`mailto:${site.email}`}>{site.email}</a>
        <div className="acts">
          <CopyEmail email={site.email} />
          <a className="btn ghost" href={site.linkedin}>LinkedIn</a>
          <a className="btn ghost" href={site.resume}>Resume (PDF)</a>
        </div>
      </section>
    </>
  );
}
