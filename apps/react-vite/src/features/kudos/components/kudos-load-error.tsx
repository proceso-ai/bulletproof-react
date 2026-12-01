import { Button } from '@/components/ui/button';

type KudosLoadErrorProps = {
  message: string;
  onRetry: () => void;
};

export const KudosLoadError = ({ message, onRetry }: KudosLoadErrorProps) => {
  return (
    <div
      role="alert"
      className="flex h-48 w-full flex-col items-center justify-center gap-4 rounded-lg border bg-card text-card-foreground"
    >
      <p className="text-sm text-muted-foreground">{message}</p>
      <Button variant="outline" size="sm" onClick={onRetry}>
        Try Again
      </Button>
    </div>
  );
};
