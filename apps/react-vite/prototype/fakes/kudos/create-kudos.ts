/**
 * @fake stand-in
 * @feature kudos
 * @for POST /kudos
 * @why Kudos have no table or API yet.
 * @contract takes { toId, message }, returns Kudos from the signed-in user
 * @screens /app/kudos
 */
import { env } from '../../../src/config/env';
import { createKudosInputSchema, kudosSchema } from '../../../src/types/kudos';
import { addKudos, failure, session } from '../../data/kudos';
import { standIn } from '../../fake';

export const handlers = [
  standIn('post', `${env.API_URL}/kudos`, kudosSchema, async ({ body }) => {
    const { me, recipients, present } = await session();
    const input = createKudosInputSchema.safeParse(body);
    if (
      !input.success ||
      !recipients.some(({ id }) => id === input.data.toId)
    ) {
      return failure('Choose a teammate and write a message', 400);
    }
    const kudos = {
      id: `kudos-${Date.now()}`,
      createdAt: Date.now(),
      fromId: me.id,
      toId: input.data.toId,
      message: input.data.message,
      cheers: [],
    };
    addKudos(kudos);
    return present(kudos);
  }),
];
