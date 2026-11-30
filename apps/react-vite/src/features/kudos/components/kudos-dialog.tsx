import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';

import { KudosOverlayBody } from './kudos-overlay-body';

type KudosDialogProps = {
  kudosId: string;
  isOpen: boolean;
  onClose: () => void;
  onCloseAutoFocus: (event: Event) => void;
};

export const KudosDialog = ({
  kudosId,
  isOpen,
  onClose,
  onCloseAutoFocus,
}: KudosDialogProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        data-variant="variant-kudos-open-c"
        className="max-h-screen overflow-y-auto"
        aria-describedby={undefined}
        onCloseAutoFocus={onCloseAutoFocus}
      >
        <KudosOverlayBody kudosId={kudosId} Title={DialogTitle} />
      </DialogContent>
    </Dialog>
  );
};
