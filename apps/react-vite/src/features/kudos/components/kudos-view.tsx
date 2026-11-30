import { KudosResponse } from '@/types/kudos';
import { formatDate } from '@/utils/format';

export const KudosView = ({ kudos }: { kudos: KudosResponse['data'] }) => {
  return (
    <div>
      <span className="text-xs font-bold">{formatDate(kudos.createdAt)}</span>
      <span className="ml-2 text-sm font-bold">
        from {kudos.from.firstName} {kudos.from.lastName}
      </span>
      <div className="mt-6 rounded-lg border bg-card px-4 py-5 text-card-foreground shadow sm:px-6">
        <p className="max-w-2xl whitespace-pre-line text-sm">{kudos.message}</p>
      </div>
      <section className="mt-8" aria-labelledby="cheers-heading">
        <h3 id="cheers-heading" className="text-xl font-bold">
          Cheers ({kudos.cheerCount})
        </h3>
        {kudos.cheers.length ? (
          <ul className="mt-4 divide-y rounded-lg border bg-card text-card-foreground shadow">
            {kudos.cheers.map((cheer) => (
              <li
                key={cheer.id}
                className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-6"
              >
                <span className="text-sm font-medium">
                  {cheer.user.firstName} {cheer.user.lastName}
                </span>
                <span className="text-xs text-muted-foreground">
                  {formatDate(cheer.createdAt)}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 rounded-lg border bg-card px-4 py-5 text-sm text-muted-foreground sm:px-6">
            No cheers yet.
          </p>
        )}
      </section>
    </div>
  );
};
