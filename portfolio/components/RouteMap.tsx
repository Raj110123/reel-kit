"use client";

import { useEffect, useRef, useState } from "react";

/*
 * A scripted replay of how TripBuddy routes a request. No AI runs here.
 * The order and rules match its LangGraph code: agents run one after another,
 * unneeded ones are skipped, and the itinerary always runs before approval.
 */
const stops = [
  { id: "guard", name: "Guardrail", says: "Checking that this is a travel request." },
  { id: "boss", name: "Supervisor", says: "Choosing which agents this request needs." },
  { id: "flight", name: "Flights", says: "Looking up airports and live flight status." },
  { id: "hotel", name: "Hotels", says: "Finding places and neighbourhoods to stay." },
  { id: "weather", name: "Weather", says: "Getting current weather and the forecast." },
  { id: "budget", name: "Budget", says: "Estimating costs and checking the limit." },
  { id: "plan", name: "Itinerary", says: "Joining the results into a day-by-day draft." },
  { id: "human", name: "Your approval", says: "Red signal. Nothing moves until you decide." },
  { id: "final", name: "Final plan", says: "" },
];
const always = ["guard", "boss", "plan", "human", "final"];
const requests = [
  { text: "4 days in Goa from Mumbai, under ₹20,000", needs: ["flight", "hotel", "weather", "budget"] },
  { text: "What should I pack for Manali in January?", needs: ["weather"] },
  { text: "Write my history essay", needs: null },
];

type Ending = "" | "approved" | "changed" | "blocked";

export default function RouteMap() {
  const [pick, setPick] = useState(0);
  const [at, setAt] = useState(0);
  const [run, setRun] = useState(0);
  const [broken, setBroken] = useState(false);
  const [ending, setEnding] = useState<Ending>("");
  const [spot, setSpot] = useState({ x: 0, y: 0 });
  const line = useRef<HTMLOListElement>(null);

  const needs = requests[pick].needs;
  const used = (id: string) => (needs ? always.includes(id) || needs.includes(id) : id === "guard");
  const stop = stops[at];
  const waiting = stop.id === "human" && !ending;

  // Move to the next stop this request needs, and pause at the signal.
  useEffect(() => {
    if (ending || stop.id === "human") return;
    const timer = setTimeout(() => {
      if (!needs) return setEnding("blocked");
      setAt(stops.findIndex((s, i) => i > at && (always.includes(s.id) || needs.includes(s.id))));
    }, at === 0 ? 1500 : 1700);
    return () => clearTimeout(timer);
  }, [at, needs, ending, run, stop.id]);

  // Keep the train on its station, in both the wide and the phone layout.
  useEffect(() => {
    const place = () => {
      const dot = line.current?.querySelectorAll<HTMLElement>("[data-dot]")[at];
      if (dot && line.current) {
        const a = dot.getBoundingClientRect();
        const b = line.current.getBoundingClientRect();
        setSpot({ x: a.left - b.left + a.width / 2, y: a.top - b.top + a.height / 2 });
      }
    };
    place();
    const watch = new ResizeObserver(place);
    if (line.current) watch.observe(line.current);
    return () => watch.disconnect();
  }, [at]);

  const start = (next: number) => { setPick(next); setAt(0); setEnding(""); setRun(run + 1); };
  const decide = (how: Ending) => { setEnding(how); setAt(stops.length - 1); };

  let news = stop.says;
  if (stop.id === "weather" && broken) news = "The weather tool is down. This agent gives seasonal advice instead, and the trip carries on.";
  if (ending === "blocked") news = "Stopped at the guardrail. This isn't a travel request, so no other agent runs.";
  if (ending === "approved") news = "Approved. The final plan is written.";
  if (ending === "changed") news = "Changes sent. The final agent rewrites the plan with your feedback.";

  return (
    <section className="map" aria-label="How TripBuddy routes a request">
      <div className="map-top">
        <div className="picks" role="group" aria-label="Choose a request">
          {requests.map((r, i) => (
            <button key={r.text} type="button" aria-pressed={i === pick} onClick={() => start(i)}>{r.text}</button>
          ))}
        </div>
        <label className="break">
          <input type="checkbox" checked={broken} onChange={(e) => { setBroken(e.target.checked); start(pick === 2 ? 0 : pick); }} />
          Break the weather tool
        </label>
      </div>

      <ol className="line" ref={line}>
        {stops.map((s, i) => (
          <li key={s.id} className={[used(s.id) ? "" : "skip", i < at || ending === "approved" || ending === "changed" ? "done" : "", i === at ? "here" : "", s.id === "weather" && broken && used(s.id) ? "bad" : ""].join(" ")}>
            <span data-dot className={s.id === "human" ? `dot signal ${ending === "approved" || ending === "changed" ? "go" : ""}` : "dot"} />
            <span className="stop">{s.name}{!used(s.id) && <span className="sr-only"> (skipped)</span>}</span>
          </li>
        ))}
        <span className={`train ${ending === "blocked" ? "halt" : ""}`} aria-hidden="true" style={{ transform: `translate(${spot.x}px, ${spot.y}px)` }}><i /><i /><i /></span>
      </ol>

      <div className="map-foot">
        <p aria-live="polite"><strong>{ending === "blocked" ? "Blocked" : stop.name}</strong> {news}</p>
        <div className="acts">
          {waiting && <><button type="button" className="btn" onClick={() => decide("approved")}>Approve</button><button type="button" className="btn ghost" onClick={() => decide("changed")}>Ask for changes</button></>}
          {ending && <button type="button" className="btn ghost" onClick={() => start(pick)}>Run again</button>}
        </div>
      </div>
    </section>
  );
}
