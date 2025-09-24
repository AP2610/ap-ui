import { type VariantProps } from 'tailwind-variants';
import { spinnerVariants } from './spinner-variants';

export type SpinnerVariants = VariantProps<typeof spinnerVariants>;
export type SpinnerSize = SpinnerVariants['size'];
export type SpinnerColor = SpinnerVariants['color'];
