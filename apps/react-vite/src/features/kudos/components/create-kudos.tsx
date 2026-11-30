import { Plus } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Form, FormDrawer, Select, Textarea } from '@/components/ui/form';
import { useNotifications } from '@/components/ui/notifications';
import { Spinner } from '@/components/ui/spinner';
import { CreateKudosInput, createKudosInputSchema } from '@/types/kudos';

import { useCreateKudos } from '../api/create-kudos';
import { useKudosRecipients } from '../api/get-kudos-recipients';

import { KudosLoadError } from './kudos-load-error';

const CreateKudosForm = ({
  onSubmit,
}: {
  onSubmit: (values: CreateKudosInput) => void;
}) => {
  const recipientsQuery = useKudosRecipients();

  if (recipientsQuery.isLoading) {
    return (
      <div className="flex h-48 w-full items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  const recipients = recipientsQuery.data?.data;

  if (!recipients) {
    return (
      <KudosLoadError
        message="Your teammates could not be loaded."
        onRetry={() => recipientsQuery.refetch()}
      />
    );
  }

  if (!recipients.length) {
    return (
      <p className="py-6 text-sm text-muted-foreground">
        There are no teammates to thank yet.
      </p>
    );
  }

  return (
    <Form id="create-kudos" onSubmit={onSubmit} schema={createKudosInputSchema}>
      {({ register, formState }) => (
        <>
          <Select
            label="To"
            error={formState.errors['toId']}
            registration={register('toId')}
            options={[
              { label: 'Choose a teammate', value: '' },
              ...recipients.map(({ id, firstName, lastName }) => ({
                label: `${firstName} ${lastName}`,
                value: id,
              })),
            ]}
          />

          <Textarea
            label="Message"
            error={formState.errors['message']}
            registration={register('message')}
          />
        </>
      )}
    </Form>
  );
};

export const CreateKudos = () => {
  const { addNotification } = useNotifications();
  const createKudosMutation = useCreateKudos({
    mutationConfig: {
      onSuccess: () => {
        addNotification({
          type: 'success',
          title: 'Kudos Sent',
        });
      },
    },
  });

  return (
    <FormDrawer
      isDone={createKudosMutation.isSuccess}
      triggerButton={
        <Button size="sm" icon={<Plus className="size-4" />}>
          Give Kudos
        </Button>
      }
      title="Give Kudos"
      submitButton={
        <Button
          form="create-kudos"
          type="submit"
          size="sm"
          isLoading={createKudosMutation.isPending}
        >
          Submit
        </Button>
      }
    >
      <CreateKudosForm
        onSubmit={(values) => createKudosMutation.mutate(values)}
      />
    </FormDrawer>
  );
};
