import { Meta, StoryObj } from '@storybook/react';

import { Notifications } from './notifications';
import { useNotifications } from './notifications-store';

const meta: Meta<typeof Notifications> = {
  title: 'Components/Notifications/List',
  component: Notifications,
};

export default meta;

type Story = StoryObj<typeof Notifications>;

export const Stacked: Story = {
  loaders: [
    async () => {
      useNotifications.setState({
        notifications: [
          { id: '1', type: 'success', title: 'Discussion Created' },
          { id: '2', type: 'error', title: 'Error', message: 'Try again' },
        ],
      });
      return {};
    },
  ],
};
