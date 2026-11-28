import { Pin } from 'lucide-react';

export const PinnedLabel = () => {
  return (
    <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground">
      <Pin className="size-3" aria-hidden="true" />
      Pinned
    </span>
  );
};
