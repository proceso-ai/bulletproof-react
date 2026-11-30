import { useQueryClient } from '@tanstack/react-query';
import { Award } from 'lucide-react';
import { useState } from 'react';
import { useSearchParams } from 'react-router';

import { Button } from '@/components/ui/button';
import { Link } from '@/components/ui/link';
import { Spinner } from '@/components/ui/spinner';
import { Table } from '@/components/ui/table';
import { paths } from '@/config/paths';
import { useDisclosure } from '@/hooks/use-disclosure';
import { useUser } from '@/lib/auth';
import { useVariant } from '@/lib/variant';
import { formatDate } from '@/utils/format';

import { getKudosQueryOptions } from '../api/get-kudos';
import { useKudosList } from '../api/get-kudos-list';

import { KudosDialog } from './kudos-dialog';
import { KudosDrawer } from './kudos-drawer';
import { KudosLoadError } from './kudos-load-error';

export const KudosList = () => {
  const [searchParams] = useSearchParams();

  const kudosListQuery = useKudosList({
    page: +(searchParams.get('page') || 1),
  });
  const queryClient = useQueryClient();
  const user = useUser();
  const variant = useVariant(
    'variant-kudos-open-a',
    'variant-kudos-open-b',
    'variant-kudos-open-c',
  );
  const { isOpen, open, close } = useDisclosure();
  const [openedId, setOpenedId] = useState<string>();

  // the table redraws its cells, so focus goes back to the button by its id
  const returnFocus = (event: Event) => {
    event.preventDefault();
    document.getElementById(`view-kudos-${openedId}`)?.focus();
  };

  if (kudosListQuery.isLoading) {
    return (
      <div className="flex h-48 w-full items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  const kudosList = kudosListQuery.data?.data;
  const meta = kudosListQuery.data?.meta;

  if (!kudosList) {
    return (
      <KudosLoadError
        message="Kudos could not be loaded."
        onRetry={() => kudosListQuery.refetch()}
      />
    );
  }

  if (!kudosList.length) {
    return (
      <div className="flex h-80 flex-col items-center justify-center gap-2 rounded-lg border bg-card text-muted-foreground">
        <Award className="size-16" aria-hidden="true" />
        <h4 className="font-medium text-card-foreground">No Kudos Yet</h4>
        <p className="text-sm">Be the first to thank a teammate.</p>
      </div>
    );
  }

  return (
    <>
      <Table
        data={kudosList}
        columns={[
          {
            title: 'From',
            field: 'from',
            Cell({ entry: { from } }) {
              return (
                <span className="whitespace-nowrap">
                  {from.firstName} {from.lastName}
                </span>
              );
            },
          },
          {
            title: 'To',
            field: 'to',
            Cell({ entry: { to } }) {
              return (
                <span className="whitespace-nowrap">
                  {to.firstName} {to.lastName}
                </span>
              );
            },
          },
          {
            title: 'Message',
            field: 'message',
            Cell({ entry: { message, to } }) {
              return (
                <div className="flex items-center gap-2">
                  <span className="block max-w-xs truncate lg:max-w-md">
                    {message}
                  </span>
                  {to.id === user.data?.id && (
                    <span className="shrink-0 whitespace-nowrap rounded-md bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground">
                      For you
                    </span>
                  )}
                </div>
              );
            },
          },
          {
            title: 'Sent On',
            field: 'createdAt',
            Cell({ entry: { createdAt } }) {
              return (
                <span className="whitespace-nowrap">
                  {formatDate(createdAt)}
                </span>
              );
            },
          },
          {
            title: 'Cheers',
            field: 'cheerCount',
            Cell({ entry: { cheerCount } }) {
              return <span className="font-bold">{cheerCount}</span>;
            },
          },
          {
            title: '',
            field: 'id',
            Cell({ entry: { id } }) {
              const prefetch = () => {
                queryClient.prefetchQuery(getKudosQueryOptions(id));
              };

              if (variant === 'variant-kudos-open-a') {
                return (
                  <Link
                    data-variant={variant}
                    onMouseEnter={prefetch}
                    to={paths.app.kudosDetail.getHref(id)}
                  >
                    View
                  </Link>
                );
              }

              return (
                <Button
                  id={`view-kudos-${id}`}
                  data-variant={variant}
                  variant="link"
                  size="sm"
                  aria-haspopup="dialog"
                  onMouseEnter={prefetch}
                  onClick={() => {
                    setOpenedId(id);
                    open();
                  }}
                >
                  View
                </Button>
              );
            },
          },
        ]}
        pagination={
          meta && {
            totalPages: meta.totalPages,
            currentPage: meta.page,
            rootUrl: '',
          }
        }
      />
      {variant === 'variant-kudos-open-b' && openedId && (
        <KudosDrawer
          kudosId={openedId}
          isOpen={isOpen}
          onClose={close}
          onCloseAutoFocus={returnFocus}
        />
      )}
      {variant === 'variant-kudos-open-c' && openedId && (
        <KudosDialog
          kudosId={openedId}
          isOpen={isOpen}
          onClose={close}
          onCloseAutoFocus={returnFocus}
        />
      )}
    </>
  );
};
