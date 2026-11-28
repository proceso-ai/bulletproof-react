export function Badge({ feature, fakes }: { feature: string; fakes: number }) {
  return (
    <div
      data-prototype-badge
      className="pointer-events-none fixed bottom-3 left-1/2 z-50 -translate-x-1/2 rounded-md bg-primary px-2 py-1 text-xs font-medium text-primary-foreground shadow"
    >
      Prototype · {feature} · {fakes} {fakes === 1 ? 'fake' : 'fakes'}
    </div>
  );
}
