
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { Input } from './Input';

const meta = {
  title: 'RSD/Components/Input',
  component: Input,
  tags: ['autodocs'],

  parameters: {
    layout: 'centered',
  },

  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    type: {
      control: 'select',
      options: [
        'text',
        'email',
        'password',
        'number',
        'search',
        'tel',
        'url',
      ],
    },
    disabled: {
      control: 'boolean',
    },
    required: {
      control: 'boolean',
    },
    readOnly: {
      control: 'boolean',
    },
    fullWidth: {
      control: 'boolean',
    },
    label: {
      control: 'text',
    },
    placeholder: {
      control: 'text',
    },
    helperText: {
      control: 'text',
    },
    error: {
      control: 'text',
    },
  },

  args: {
    label: 'Full name',
    placeholder: 'Enter your name',
    size: 'md',
    type: 'text',
    onChange: fn(),
  },
} satisfies Meta<typeof Input>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const input = canvas.getByRole('textbox', {
      name: 'Full name',
    });

    await expect(input).toBeInTheDocument();

    await userEvent.type(input, 'Richard');

    await expect(input).toHaveValue('Richard');
    await expect(args.onChange).toHaveBeenCalled();
  },
};

export const WithHelperText: Story = {
  args: {
    label: 'Username',
    placeholder: 'Enter username',
    helperText: 'Use at least 6 characters.',
  },

  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', {
      name: 'Username',
    });

    await expect(input).toHaveAccessibleDescription(
      'Use at least 6 characters.'
    );
  },
};

export const Email: Story = {
  args: {
    label: 'Email address',
    type: 'email',
    placeholder: 'name@example.com',
  },
};

export const Password: Story = {
  args: {
    label: 'Password',
    type: 'password',
    placeholder: 'Enter your password',
    helperText: 'Use at least 8 characters.',
  },
};

export const Number: Story = {
  args: {
    label: 'Quantity',
    type: 'number',
    min: 1,
    max: 100,
    defaultValue: 1,
  },
};

export const Search: Story = {
  args: {
    label: 'Search',
    type: 'search',
    placeholder: 'Search records...',
  },
};

export const Required: Story = {
  args: {
    label: 'Email address',
    type: 'email',
    required: true,
    placeholder: 'Enter your email',
  },

  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', {
      name: 'Email address',
    });

    await expect(input).toBeRequired();
  },
};

export const Error: Story = {
  args: {
    label: 'Email address',
    type: 'email',
    defaultValue: 'invalid-email',
    error: 'Please enter a valid email address.',
  },

  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', {
      name: 'Email address',
    });

    await expect(input).toHaveAttribute(
      'aria-invalid',
      'true'
    );

    await expect(
      canvas.getByRole('alert')
    ).toHaveTextContent(
      'Please enter a valid email address.'
    );

    await expect(input).toHaveAccessibleDescription(
      'Please enter a valid email address.'
    );
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled input',
    disabled: true,
    placeholder: 'Input unavailable',
  },

  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('textbox')
    ).toBeDisabled();
  },
};

export const ReadOnly: Story = {
  args: {
    label: 'Organization',
    readOnly: true,
    defaultValue: 'RSD Digital',
  },

  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', {
      name: 'Organization',
    });

    await expect(input).toHaveAttribute('readonly');
    await expect(input).toHaveValue('RSD Digital');
  },
};

export const Small: Story = {
  args: {
    size: 'sm',
    label: 'Small input',
  },
};

export const Medium: Story = {
  args: {
    size: 'md',
    label: 'Medium input',
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
    label: 'Large input',
  },
};

export const FullWidth: Story = {
  args: {
    label: 'Full-width input',
    fullWidth: true,
  },

  decorators: [
    (Story) => (
      <div className="w-80 max-w-full">
        <Story />
      </div>
    ),
  ],
};

export const KeyboardNavigation: Story = {
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox');

    await userEvent.tab();

    await expect(input).toHaveFocus();

    await userEvent.keyboard('RSD Digital');

    await expect(input).toHaveValue('RSD Digital');
  },
};
