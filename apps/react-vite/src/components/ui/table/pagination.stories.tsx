import { Meta, StoryObj } from '@storybook/react';

import { TablePagination } from './pagination';

const meta: Meta<typeof TablePagination> = {
  component: TablePagination,
};

export default meta;

type Story = StoryObj<typeof TablePagination>;

export const Middle: Story = {
  args: {
    totalPages: 5,
    currentPage: 3,
    rootUrl: '/app/discussions',
  },
};

export const FirstPage: Story = {
  args: {
    totalPages: 5,
    currentPage: 1,
    rootUrl: '/app/discussions',
  },
};
