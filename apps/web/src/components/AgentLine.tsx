import "./AgentLine.css";

export interface AgentNode { key: string; name: string; count: number; word: string; tone?: "busy" | "you" | "warn" }

/** The pipeline as a row of agents, with the learning loop from Analyst back to Researcher. */
export function AgentLine({ agents, selected, onSelect }: { agents: AgentNode[]; selected: string; onSelect: (key: string) => void }) {
  return (
    <div className="pl-line" role="group" aria-label="Pipeline">
      {agents.map((a) => (
        <button key={a.key} type="button" className="pl-agent" data-tone={a.tone} aria-pressed={a.key === selected} onClick={() => onSelect(a.key)}>
          <span className="pl-agent__node">{a.count}</span>
          <span className="pl-agent__name">{a.name}</span>
          <span className="pl-agent__word">{a.word}</span>
        </button>
      ))}
      <div className="pl-loop" aria-hidden="true"><span>Learnings feed the next research run</span></div>
    </div>
  );
}
