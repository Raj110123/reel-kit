export default function Flow({ steps }: { steps: string[] }) {
  return <ol className="flow">{steps.map((s) => <li key={s}><span>{s}</span></li>)}</ol>;
}
