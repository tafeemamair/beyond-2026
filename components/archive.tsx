"use client";
import {useMemo,useState} from "react";
import {categories,formatDate,selectMilestones,type Category,type Milestone} from "@/lib/archive";

export default function Archive({records}: {records: Milestone[]}) {
  const [category,setCategory] = useState<Category|"All">("All");
  const [query,setQuery] = useState("");
  const [order,setOrder] = useState<"oldest"|"newest">("oldest");
  const filtered = useMemo(()=>selectMilestones(records,category,query,order),[records,category,query,order]);
  const months = new Set(records.map(m=>m.date.slice(0,7))).size;
  const projectCount = new Set(records.map(m=>m.project)).size;
  return (
    <>
      <header className="nav">
        <a className="mark" href="#top" aria-label="Beyond 2026 home"><span className="mark-icon" aria-hidden="true">✳</span> beyond<span className="accent">.</span>2026</a>
        <nav aria-label="Main navigation"><a href="#archive">Archive</a><a href="#about">About</a><a className="source-link" href="https://github.com/tafeemamair/beyond-2026">Source</a></nav>
      </header>
      <main id="top">
        <section className="hero wrap" aria-labelledby="hero-title">
          <div className="hero-main">
            <p className="byline">Aisan Tafeem Amair <span>·</span> Year in review</p>
            <h1 id="hero-title">A year of<br/><em>becoming.</em></h1>
            <p className="lead">From machine learning experiments to intelligent systems, public releases and engineering with a purpose.</p>
            <a className="primary" href="#archive">Explore the archive <span aria-hidden="true">↓</span></a>
          </div>
          <aside className="hero-panel" aria-label="Archive overview">
            <div className="year-label">20 <span>26</span></div>
            <div className="panel-rule"/>
            <div className="metrics">
              <div><strong>{projectCount}</strong><span>Projects</span></div>
              <div><strong>{records.length}</strong><span>Linked milestones</span></div>
              <div><strong>{months}</strong><span>Months documented</span></div>
            </div>
            <p className="panel-foot">A curated preview, with public GitHub evidence.</p>
          </aside>
        </section>
        <section id="archive" className="archive wrap" aria-labelledby="archive-title">
          <div className="section-head">
            <div><p className="eyebrow">The record</p><h2 id="archive-title">What I built.</h2></div>
            <p>Explore the decisions, projects and evidence behind the year.</p>
          </div>
          <div className="controls">
            <div className="filters" aria-label="Filter by category">{(["All",...categories] as const).map(c=><button key={c} type="button" aria-pressed={category===c} className={category===c?"active":""} onClick={()=>setCategory(c)}>{c}</button>)}</div>
            <div className="search"><label className="sr-only" htmlFor="search">Search milestones</label><input id="search" placeholder="Search projects or skills" value={query} onChange={e=>setQuery(e.target.value)}/><label className="sr-only" htmlFor="order">Sort milestones</label><select id="order" value={order} onChange={e=>setOrder(e.target.value==="newest"?"newest":"oldest")}><option value="oldest">Oldest first</option><option value="newest">Newest first</option></select></div>
          </div>
          <p aria-live="polite" className="results">{filtered.length} of {records.length} milestones</p>
          <div className="timeline">
            {filtered.length===0?<div className="empty"><h3>No matching milestones</h3><button onClick={()=>{setQuery("");setCategory("All");}}>Clear filters</button></div>:filtered.map(m=>(
              <article key={m.id} className="milestone">
                <div className="date"><time dateTime={m.date}>{formatDate(m.date)}</time><span className="dot" aria-hidden="true" /></div>
                <div className="milestone-body">
                  <div className="project-line"><span>{m.category}</span><span className="project">{m.project}</span></div>
                  <h3>{m.title}</h3>
                  <p>{m.summary}</p>
                  <div className="tags">{m.tags.map(t=><span key={t}>{t}</span>)}</div>
                  <details><summary>Design takeaway</summary><p>{m.lesson}</p></details>
                  <a className="evidence" href={m.evidence.url} target="_blank" rel="noopener noreferrer">{m.evidence.label}</a>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="about" className="about wrap">
          <p className="eyebrow">About this archive</p>
          <h2>Proof, not just promises.</h2>
          <p>Each milestone links to public source evidence. This first collection covers selected engineering projects, not a complete record of the year. Design takeaways are editorial interpretations of the documented work, not direct quotes.</p>
          <a className="evidence" href="https://github.com/tafeemamair">Explore my GitHub</a>
        </section>
      </main>
      <footer className="wrap"><span>Beyond 2026 · Aisan Tafeem Amair</span><a href="https://dev.to/challenges/new-year-2026-12-30">DEV New Year Challenge</a></footer>
    </>
  );
}
