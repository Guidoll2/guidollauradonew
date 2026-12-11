export function AssistantOrb({ compact = false }: { compact?: boolean }) {
  return (
    <span className={compact ? 'assistant-orb assistant-orb-small' : 'assistant-orb'} aria-hidden="true">
      <span className="orb-nebula" />
      <span className="orb-rim" />
      <span className="orb-glass" />
    </span>
  );
}
