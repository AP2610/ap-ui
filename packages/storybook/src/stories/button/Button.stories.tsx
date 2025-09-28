import { type Meta, type StoryObj } from '@storybook/react';
import { Button } from '@ap/ui-kit';
import { FaBell } from 'react-icons/fa';
import { IoIosMail, IoIosAddCircleOutline } from 'react-icons/io';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    docs: {
      description: {
        component: 'A versatile button component with multiple variants, sizes, and interactive states.',
      },
    },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['solid', 'bordered', 'outlined', 'ghost', 'soft'],
      description: 'The visual style variant of the button',
    },
    tone: {
      control: 'select',
      options: ['primary', 'secondary', 'tertiary', 'accent-1', 'accent-2'],
      description: 'The color tone of the button',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl'],
      description: 'The size of the button',
    },
    radius: {
      control: 'select',
      options: ['none', 'sm', 'md', 'lg', '2xl', 'full'],
      description: 'The border radius of the button',
    },
    fullWidth: {
      control: 'boolean',
      description: 'Whether the button should take full width',
    },
    withShadow: {
      control: 'boolean',
      description: 'Whether the button should have a shadow',
    },
    shadowColor: {
      control: 'select',
      options: ['dark', 'light'],
      description: 'The color of the shadow',
    },
    withScaleOnHover: {
      control: 'boolean',
      description: 'Whether the button should scale on hover',
    },
    withScaleOnActive: {
      control: 'boolean',
      description: 'Whether the button should scale when active',
    },
    withGlow: {
      control: 'boolean',
      description: 'Whether the button should have a glow effect',
    },
    glowColor: {
      control: 'select',
      options: ['accent-1', 'accent-2', 'light', 'dark'],
      description: 'The color of the glow effect',
    },
    isLoading: {
      control: 'boolean',
      description: 'Whether the button is in a loading state',
    },
    spinnerPosition: {
      control: 'select',
      options: ['start', 'end'],
      description: 'The position of the spinner',
    },
    spinnerColor: {
      control: 'select',
      options: ['primary', 'secondary', 'tertiary', 'accent-1', 'accent-2'],
      description: 'The color of the spinner',
    },
    isIconOnly: {
      control: 'boolean',
      description: 'Whether the button is icon-only',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the button is disabled',
    },
    children: {
      control: 'text',
      description: 'The button text content',
    },
  },
  args: {
    children: 'Button',
    variant: 'solid',
    tone: 'primary',
    size: 'md',
    radius: 'md',
  },
};

export default meta;

type Story = StoryObj<typeof Button>;

// Shows the basic button
export const Default: Story = {};

// Variants
export const IsLoading: Story = {
  args: {
    isLoading: true,
    spinnerSize: 'sm',
  },
};

export const IsIconOnly: Story = {
  args: {
    children: <FaBell />,
    isIconOnly: true,
  },
};

export const IsDisabled: Story = {
  args: {
    children: 'Disabled',
    disabled: true,
  },
};

export const WithShadow: Story = {
  args: {
    withShadow: true,
    shadowColor: 'dark',
  },
};

export const WithGlow: Story = {
  args: {
    withGlow: true,
    glowColor: 'accent-1',
  },
};

export const WithStartAndEndContent: Story = {
  args: {
    startContent: <IoIosMail />,
    endContent: <IoIosAddCircleOutline />,
  },
};
