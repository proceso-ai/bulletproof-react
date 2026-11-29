import { Button } from '@/components/ui/button';

type PollLoadErrorProps = {
  message: string;
  onRetry: () => void;
};

export const PollLoadError = ({ message, onRetry }: PollLoadErrorProps) => {
  return (
    <div
      role="alert"
      className="flex h-48 w-full flex-col items-center justify-center gap-4"
    >
      <p className="text-sm text-muted-foreground">{message}</p>
      <Button variant="outline" size="sm" onClick={onRetry}>
        Retry
      </Button>
    </div>
  );
};
