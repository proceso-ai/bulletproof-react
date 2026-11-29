import { Button } from '@/components/ui/button';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';

import { PollDetails } from './poll-details';

type PollDrawerProps = {
  pollId: string;
  question: string;
  trigger: React.ReactElement;
};

export const PollDrawer = ({ pollId, question, trigger }: PollDrawerProps) => {
  return (
    <Drawer>
      <DrawerTrigger asChild>{trigger}</DrawerTrigger>
      <DrawerContent
        data-variant="variant-poll-open-b"
        className="flex w-full flex-col justify-between overflow-y-auto sm:max-w-xl"
      >
        <div className="flex flex-col gap-4">
          <DrawerHeader>
            <DrawerTitle>{question}</DrawerTitle>
            <DrawerDescription className="sr-only">
              Poll results
            </DrawerDescription>
          </DrawerHeader>
          <PollDetails pollId={pollId} />
        </div>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button variant="outline">Close</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
};
