import { Button } from '@/components/ui/button';
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';

import { AnnouncementPanel } from './announcement-panel';

type AnnouncementDrawerProps = {
  announcementId: string;
  title: string;
  onPrefetch: () => void;
};

export const AnnouncementDrawer = ({
  announcementId,
  title,
  onPrefetch,
}: AnnouncementDrawerProps) => {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="link" size="sm" onMouseEnter={onPrefetch}>
          View
        </Button>
      </DrawerTrigger>
      <DrawerContent
        aria-describedby={undefined}
        className="flex w-full flex-col gap-6 overflow-y-auto sm:max-w-3xl"
      >
        <DrawerHeader>
          <DrawerTitle>{title}</DrawerTitle>
        </DrawerHeader>
        <AnnouncementPanel announcementId={announcementId} />
      </DrawerContent>
    </Drawer>
  );
};
