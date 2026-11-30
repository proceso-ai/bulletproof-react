import { Meta, StoryObj } from '@storybook/react';

import { FieldWrapper } from './field-wrapper';

const meta: Meta<typeof FieldWrapper> = {
  component: FieldWrapper,
};

export default meta;

type Story = StoryObj<typeof FieldWrapper>;

const field = (
  <input className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm" />
);

export const Default: Story = {
  args: {
    label: 'Email Address',
    children: field,
  },
};

export const WithError: Story = {
  args: {
    label: 'Email Address',
    children: field,
    error: { type: 'required', message: 'Required' },
  },
};
