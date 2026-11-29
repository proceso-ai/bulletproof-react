import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

import { PollDetails } from './poll-details';

type PollDialogProps = {
  pollId: string;
  question: string;
  trigger: React.ReactElement;
};

export const PollDialog = ({ pollId, question, trigger }: PollDialogProps) => {
  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent
        data-variant="variant-poll-open-c"
        className="max-h-screen overflow-y-auto sm:max-w-2xl"
      >
        <DialogHeader>
          <DialogTitle>{question}</DialogTitle>
          <DialogDescription className="sr-only">
            Poll results
          </DialogDescription>
        </DialogHeader>
        <div>
          <PollDetails pollId={pollId} />
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Close</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
