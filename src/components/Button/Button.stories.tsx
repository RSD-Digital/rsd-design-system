
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { Button } from './Button';

const meta = {
  title: 'RSD/Components/Button',
  component: Button,
  tags: ['autodocs'],

  parameters: {
    layout: 'centered',
  },

  argTypes: {
    variant: {
      control: 'select',
      options: [
        'primary',
        'secondary',
        'outline',
        'ghost',
        'danger',
      ],
    },

    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },

    isLoading: {
      control: 'boolean',
    },

    disabled: {
      control: 'boolean',
    },

    fullWidth: {
      control: 'boolean',
    },

    children: {
      control: 'text',
    },
  },

  args: {
    children: 'Button',
    variant: 'primary',
    size: 'md',
    isLoading: false,
    disabled: false,
    fullWidth: false,
    onClick: fn(),
  },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    children: 'Primary Button',
    variant: 'primary',
  },

  play: async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole('button', {
      name: 'Primary Button',
    });

    await expect(button).toBeEnabled();
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalled();
  },
};

export const Secondary: Story = {
  args: {
    children: 'Secondary Button',
    variant: 'secondary',
  },
};

export const Outline: Story = {
  args: {
    children: 'Outline Button',
    variant: 'outline',
  },
};

export const Ghost: Story = {
  args: {
    children: 'Ghost Button',
    variant: 'ghost',
  },
};

export const Danger: Story = {
  args: {
    children: 'Delete',
    variant: 'danger',
  },
};

export const Small: Story = {
  args: {
    children: 'Small Button',
    size: 'sm',
  },
};

export const Medium: Story = {
  args: {
    children: 'Medium Button',
    size: 'md',
  },
};

export const Large: Story = {
  args: {
    children: 'Large Button',
    size: 'lg',
  },
};

export const Disabled: Story = {
  args: {
    children: 'Disabled Button',
    disabled: true,
  },

  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('button')
    ).toBeDisabled();
  },
};

export const Loading: Story = {
  args: {
    children: 'Processing...',
    isLoading: true,
  },

  play: async ({ canvas }) => {
    const button = canvas.getByRole('button');

    await expect(button).toBeDisabled();
    await expect(button).toHaveAttribute(
      'aria-busy',
      'true'
    );
  },
};

export const FullWidth: Story = {
  parameters: {
    layout: 'padded',
  },

  args: {
    children: 'Full Width Button',
    fullWidth: true,
  },
};
