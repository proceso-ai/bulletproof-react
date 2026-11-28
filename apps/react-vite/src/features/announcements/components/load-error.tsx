import { Button } from '@/components/ui/button';

type LoadErrorProps = {
  message: string;
  onRetry: () => void;
};

export const LoadError = ({ message, onRetry }: LoadErrorProps) => {
  return (
    <div
      role="alert"
      className="flex h-48 w-full flex-col items-center justify-center gap-4 rounded-lg border bg-card text-card-foreground"
    >
      <p className="text-sm">{message}</p>
      <Button size="sm" variant="outline" onClick={onRetry}>
        Try Again
      </Button>
    </div>
  );
};
