import { Drawer, DrawerContent, DrawerTitle } from '@/components/ui/drawer';

import { KudosOverlayBody } from './kudos-overlay-body';

type KudosDrawerProps = {
  kudosId: string;
  isOpen: boolean;
  onClose: () => void;
  onCloseAutoFocus: (event: Event) => void;
};

export const KudosDrawer = ({
  kudosId,
  isOpen,
  onClose,
  onCloseAutoFocus,
}: KudosDrawerProps) => {
  return (
    <Drawer open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DrawerContent
        data-variant="variant-kudos-open-b"
        className="flex flex-col overflow-y-auto sm:max-w-xl"
        aria-describedby={undefined}
        onCloseAutoFocus={onCloseAutoFocus}
      >
        <KudosOverlayBody kudosId={kudosId} Title={DrawerTitle} />
      </DrawerContent>
    </Drawer>
  );
};
