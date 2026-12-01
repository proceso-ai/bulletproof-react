import { DialogTitle } from '@/components/ui/dialog';
import { DrawerTitle } from '@/components/ui/drawer';
import { Spinner } from '@/components/ui/spinner';

import { useKudos } from '../api/get-kudos';

import { KudosLoadError } from './kudos-load-error';
import { KudosView } from './kudos-view';

type KudosOverlayBodyProps = {
  kudosId: string;
  Title: typeof DialogTitle | typeof DrawerTitle;
};

export const KudosOverlayBody = ({ kudosId, Title }: KudosOverlayBodyProps) => {
  const kudosQuery = useKudos({ kudosId });
  const kudos = kudosQuery.data?.data;

  const renderContent = () => {
    if (kudosQuery.isLoading) {
      return (
        <div className="flex h-48 w-full items-center justify-center">
          <Spinner size="lg" />
        </div>
      );
    }

    if (!kudos) {
      return (
        <KudosLoadError
          message="This kudos could not be loaded."
          onRetry={() => kudosQuery.refetch()}
        />
      );
    }

    return <KudosView kudos={kudos} />;
  };

  return (
    <>
      <Title className="pr-6">
        {kudos
          ? `Kudos for ${kudos.to.firstName} ${kudos.to.lastName}`
          : 'Kudos'}
      </Title>
      <div>{renderContent()}</div>
    </>
  );
};
