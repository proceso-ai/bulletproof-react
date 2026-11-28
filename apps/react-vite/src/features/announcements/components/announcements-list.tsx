import { useQueryClient } from '@tanstack/react-query';
import { useSearchParams } from 'react-router';

import { Spinner } from '@/components/ui/spinner';
import { Table } from '@/components/ui/table';
import { formatDate } from '@/utils/format';

import { getAnnouncementQueryOptions } from '../api/get-announcement';
import { useAnnouncements } from '../api/get-announcements';

import { AnnouncementDrawer } from './announcement-drawer';
import { LoadError } from './load-error';
import { PinnedLabel } from './pinned-label';

export const AnnouncementsList = () => {
  const [searchParams] = useSearchParams();

  const announcementsQuery = useAnnouncements({
    page: +(searchParams.get('page') || 1),
  });
  const queryClient = useQueryClient();

  if (announcementsQuery.isLoading) {
    return (
      <div className="flex h-48 w-full items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (announcementsQuery.isError) {
    return (
      <LoadError
        message="Failed to load announcements."
        onRetry={() => announcementsQuery.refetch()}
      />
    );
  }

  const announcements = announcementsQuery.data?.data;
  const meta = announcementsQuery.data?.meta;

  if (!announcements) return null;

  return (
    <Table
      data={announcements}
      columns={[
        {
          title: 'Title',
          field: 'title',
          Cell({ entry: { title, pinned } }) {
            return (
              <div className="flex items-center gap-2">
                <span className="font-bold">{title}</span>
                {pinned && <PinnedLabel />}
              </div>
            );
          },
        },
        {
          title: 'Author',
          field: 'author',
          Cell({ entry: { author } }) {
            return (
              <span>
                {author.firstName} {author.lastName}
              </span>
            );
          },
        },
        {
          title: 'Audience',
          field: 'team',
          Cell({ entry: { team } }) {
            return <span>{team?.name ?? 'Everyone'}</span>;
          },
        },
        {
          title: 'Published At',
          field: 'publishedAt',
          Cell({ entry: { publishedAt } }) {
            return <span>{formatDate(publishedAt)}</span>;
          },
        },
        {
          title: 'Pinned',
          field: 'pinned',
          Cell({ entry: { pinned } }) {
            return pinned ? (
              <PinnedLabel />
            ) : (
              <span className="text-muted-foreground">No</span>
            );
          },
        },
        {
          title: '',
          field: 'id',
          Cell({ entry: { id, title } }) {
            return (
              <AnnouncementDrawer
                announcementId={id}
                title={title}
                onPrefetch={() => {
                  // Prefetch the announcement when the user hovers over View
                  queryClient.prefetchQuery(getAnnouncementQueryOptions(id));
                }}
              />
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
  );
};
