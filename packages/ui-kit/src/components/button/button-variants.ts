import { tv, VariantProps } from 'tailwind-variants';

export const buttonVariants = tv({
  base: [
    // Layout
    'ap:relative ap:inline-flex ap:min-w-fit ap:items-center ap:justify-center',
    // Typography
    'ap:font-medium',
    // Interaction
    'ap:transform-gpu ap:cursor-pointer ap:transition-all ap:duration-300 ap:select-none',
    // a11y
    'ap:focus-visible:ring-2 ap:focus-visible:ring-accent-1 ap:focus-visible:ring-offset-2',
    // Reset native button styles so variants control borders/outline
    'ap:appearance-none ap:border-0',
  ].join(' '),
  variants: {
    variant: {
      solid: 'ap:outline-none',
      bordered: 'ap:border ap:border-current ap:bg-transparent ap:outline-none',
      outlined: 'ap:bg-current/10 ap:outline ap:-outline-offset-4 ap:outline-current ap:hover:outline-offset-2',
      ghost: 'ap:border ap:border-current ap:bg-transparent ap:outline-none ap:hover:border-transparent',
      soft: 'ap:bg-current/10 ap:outline-none ap:hover:bg-current/25',
    },
    tone: {
      primary: '',
      secondary: '',
      tertiary: '',
      'accent-1': '',
      'accent-2': '',
    },
    radius: {
      none: 'ap:rounded-none',
      sm: 'ap:rounded-sm',
      md: 'ap:rounded-md',
      lg: 'ap:rounded-lg',
      '2xl': 'ap:rounded-2xl',
      full: 'ap:rounded-full',
    },
    size: {
      sm: 'ap:h-8 ap:gap-2 ap:px-3 ap:py-1 ap:text-sm',
      md: 'ap:h-10 ap:gap-2 ap:px-4 ap:py-2 ap:text-base',
      lg: 'ap:h-12 ap:gap-3 ap:px-6 ap:py-1 ap:text-lg',
      xl: 'ap:h-14 ap:gap-4 ap:px-8 ap:py-1 ap:text-xl',
    },
    fullWidth: {
      true: 'ap:w-full',
    },
    withShadow: {
      true: 'ap:shadow-md ap:hover:shadow-lg',
    },
    shadowColor: {
      dark: '',
      light: '',
    },
    withScaleOnHover: {
      true: 'ap:hover:scale-[1.1]',
    },
    withScaleOnActive: {
      true: 'ap:active:scale-[0.98]',
    },
    withGlow: {
      true: 'ap:before:absolute ap:before:inset-0 ap:before:h-full ap:before:w-full ap:before:rounded-[inherit] ap:before:bg-transparent ap:before:shadow-[0px_0px_100px_10px]',
    },
    glowColor: {
      'accent-1': '',
      'accent-2': '',
      light: '',
      dark: '',
    },
    isIconOnly: {
      true: 'ap:!gap-0 ap:!p-0',
    },
    iconSize: {
      sm: 'ap:w-8',
      md: 'ap:w-10',
      lg: 'ap:w-12',
      xl: 'ap:w-14',
    },
    isDisabled: {
      true: 'ap:pointer-events-none ap:opacity-50',
    },
  },
  compoundVariants: [
    // Solid, Bordered, Ghost, Soft,
    {
      variant: ['solid', 'bordered', 'ghost', 'soft'],
      withScaleOnHover: true,
      class: 'ap:hover:scale-[1.02]',
    },
    // Solid
    {
      variant: 'solid',
      tone: 'primary',
      class: 'ap:bg-primary ap:text-foreground ap:hover:bg-primary/85',
    },
    {
      variant: 'solid',
      tone: 'secondary',
      class: 'ap:bg-secondary ap:text-background ap:hover:bg-secondary/60',
    },
    {
      variant: 'solid',
      tone: 'tertiary',
      class: 'ap:bg-tertiary ap:text-background ap:hover:bg-tertiary/50',
    },
    {
      variant: 'solid',
      tone: 'accent-1',
      class: 'ap:bg-accent-1 ap:text-foreground ap:hover:bg-accent-1/80',
    },
    {
      variant: 'solid',
      tone: 'accent-2',
      class: 'ap:bg-accent-2 ap:text-foreground ap:hover:bg-accent-2/80',
    },
    // Bordered
    {
      variant: 'bordered',
      tone: 'primary',
      class: 'ap:text-primary ap:hover:text-primary/50',
    },
    {
      variant: 'bordered',
      tone: 'secondary',
      class: 'ap:text-secondary ap:hover:text-secondary/50',
    },
    {
      variant: 'bordered',
      tone: 'tertiary',
      class: 'ap:text-tertiary ap:hover:text-tertiary/50',
    },
    {
      variant: 'bordered',
      tone: 'accent-1',
      class: 'ap:text-accent-1 ap:hover:text-accent-1/50',
    },
    {
      variant: 'bordered',
      tone: 'accent-2',
      class: 'ap:text-accent-2 ap:hover:text-accent-2/50',
    },
    // Outlined
    {
      variant: 'outlined',
      tone: 'primary',
      class: 'ap:text-primary',
    },
    {
      variant: 'outlined',
      tone: 'secondary',
      class: 'ap:text-secondary',
    },
    {
      variant: 'outlined',
      tone: 'tertiary',
      class: 'ap:text-tertiary',
    },
    {
      variant: 'outlined',
      tone: 'accent-1',
      class: 'ap:text-accent-1',
    },
    {
      variant: 'outlined',
      tone: 'accent-2',
      class: 'ap:text-accent-2',
    },
    // Ghost
    {
      variant: 'ghost',
      tone: 'primary',
      class: 'ap:text-primary ap:hover:bg-primary ap:hover:text-foreground',
    },
    {
      variant: 'ghost',
      tone: 'secondary',
      class: 'ap:text-secondary ap:hover:bg-secondary ap:hover:text-background',
    },
    {
      variant: 'ghost',
      tone: 'tertiary',
      class: 'ap:text-tertiary ap:hover:bg-tertiary ap:hover:text-background',
    },
    {
      variant: 'ghost',
      tone: 'accent-1',
      class: 'ap:text-accent-1 ap:hover:bg-accent-1 ap:hover:text-foreground',
    },
    {
      variant: 'ghost',
      tone: 'accent-2',
      class: 'ap:text-accent-2 ap:hover:bg-accent-2 ap:hover:text-foreground',
    },
    // Soft
    {
      variant: 'soft',
      tone: 'primary',
      class: 'ap:text-primary',
    },
    {
      variant: 'soft',
      tone: 'secondary',
      class: 'ap:text-secondary',
    },
    {
      variant: 'soft',
      tone: 'tertiary',
      class: 'ap:text-tertiary',
    },
    {
      variant: 'soft',
      tone: 'accent-1',
      class: 'ap:text-accent-1',
    },
    {
      variant: 'soft',
      tone: 'accent-2',
      class: 'ap:text-accent-2',
    },
    // Glow
    {
      withGlow: true,
      glowColor: 'accent-1',
      class: 'ap:before:shadow-accent-1',
    },
    {
      withGlow: true,
      glowColor: 'accent-2',
      class: 'ap:before:shadow-accent-2',
    },
    {
      withGlow: true,
      glowColor: 'light',
      class: 'ap:before:shadow-dark-gray/60',
    },
    {
      withGlow: true,
      glowColor: 'dark',
      class: 'ap:before:shadow-light-gray',
    },
    // Shadow
    {
      withShadow: true,
      shadowColor: 'dark',
      class: 'ap:shadow-dark-gray/70',
    },
    {
      withShadow: true,
      shadowColor: 'light',
      class: 'ap:shadow-light-gray',
    },
  ],
  defaultVariants: {
    variant: 'solid',
    tone: 'primary',
    size: 'md',
    radius: 'md',
    withScaleOnHover: true,
    withScaleOnActive: true,
    withShadow: false,
    shadowColor: 'dark',
    withGlow: false,
    glowColor: 'accent-1',
    fullWidth: false,
    isDisabled: false,
    isIconOnly: false,
  },
});

export type ButtonVariants = VariantProps<typeof buttonVariants>;
