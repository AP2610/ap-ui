import { tv } from 'tailwind-variants';

export const spinnerVariants = tv({
  slots: {
    base: 'ap:inline-flex ap:items-center ap:justify-center',
    wrapper: 'ap:relative',
    circle1: 'ap:animate-spin-ease',
    circle2: 'ap:animate-spin-linear ap:border-dotted ap:opacity-75',
    labelSlot: 'text-background dark:text-foreground ap:font-normal',
  },
  variants: {
    color: {
      current: {
        circle1: 'ap:border-b-current',
        circle2: 'ap:border-b-current',
      },
      primary: {
        circle1: 'ap:border-b-primary',
        circle2: 'ap:border-b-primary',
      },
      secondary: {
        circle1: 'ap:border-b-secondary',
        circle2: 'ap:border-b-secondary',
      },
      tertiary: {
        circle1: 'ap:border-b-tertiary',
        circle2: 'ap:border-b-tertiary',
      },
      'accent-1': {
        circle1: 'ap:border-b-accent-1',
        circle2: 'ap:border-b-accent-1',
      },
      'accent-2': {
        circle1: 'ap:border-b-accent-2',
        circle2: 'ap:border-b-accent-2',
      },
    },
    size: {
      sm: {
        wrapper: 'ap:h-5 ap:w-5',
        circle1: 'ap:border-2',
        circle2: 'ap:border-2',
        labelSlot: 'ap:text-sm',
      },
      md: {
        wrapper: 'ap:h-7 ap:w-7',
        circle1: 'ap:border-2',
        circle2: 'ap:border-2',
        labelSlot: 'ap:text-base',
      },
      lg: {
        wrapper: 'ap:h-8 ap:w-8',
        circle1: 'ap:border-3',
        circle2: 'ap:border-3',
        labelSlot: 'ap:text-lg',
      },
      xl: {
        wrapper: 'ap:h-10 ap:w-10',
        circle1: 'ap:border-3',
        circle2: 'ap:border-3',
        labelSlot: 'ap:text-lg',
      },
    },
    labelColor: {
      foreground: {
        labelSlot: 'ap:text-foreground',
      },
      background: {
        labelSlot: 'ap:text-background',
      },
      'accent-1': {
        labelSlot: 'ap:text-accent-1',
      },
      'accent-2': {
        labelSlot: 'ap:text-accent-2',
      },
    },
    labelPosition: {
      inline: '',
      top: {
        base: 'ap:flex-col',
        wrapper: 'ap:order-2',
        labelSlot: 'ap:order-1',
      },
      bottom: {
        base: 'ap:flex-col',
      },
    },
    hasLabel: {
      true: {
        base: 'ap:gap-3',
      },
    },
  },
  compoundSlots: [
    {
      slots: ['circle1', 'circle2'],
      class:
        'ap:absolute ap:inset-0 ap:h-full ap:w-full ap:rounded-full ap:border-t-transparent ap:border-r-transparent ap:border-l-transparent',
    },
  ],
  defaultVariants: {
    color: 'primary',
    size: 'sm',
    labelColor: 'foreground',
    labelPosition: 'inline',
  },
});
