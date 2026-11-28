import { MDPreview } from '@/components/ui/md-preview';
import { Announcement } from '@/types/announcement';
import { formatDate } from '@/utils/format';

import { PinnedLabel } from './pinned-label';

export const AnnouncementView = ({
  announcement,
}: {
  announcement: Announcement;
}) => {
  const { publishedAt, author, team, pinned, body } = announcement;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
        <span className="font-bold">
          {formatDate(publishedAt)} by {author.firstName} {author.lastName}
        </span>
        <span className="text-muted-foreground">
          Sent to: {team?.name ?? 'Everyone'}
        </span>
        {pinned && <PinnedLabel />}
      </div>
      <div className="mt-6 overflow-hidden rounded-lg border bg-card px-4 py-5 text-card-foreground shadow sm:px-6">
        <MDPreview value={body} />
      </div>
    </div>
  );
};
