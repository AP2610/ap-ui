import { cn } from '@ap/utils/cn';
import { type ComponentPropsWithChildren } from '../../types/component-prop-types';
import { Spinner } from '../loaders/spinner';
import { type SpinnerColor, type SpinnerSize } from '../loaders/spinner/types';
import { type ButtonVariants, buttonVariants } from './tailwind-variants';

// TODO: Figure out a dark mode setup

type ButtonPropsType = {
  spinner?: React.ReactNode;
  spinnerPosition?: 'start' | 'end';
  spinnerSize?: SpinnerSize;
  spinnerColor?: SpinnerColor;
  startContent?: React.ReactNode;
  endContent?: React.ReactNode;
  isIconOnlyButton?: boolean;
};

export type ButtonProps = ComponentPropsWithChildren<'button', ButtonPropsType> & ButtonVariants;

export const Button = ({
  children,
  className,
  disabled,
  endContent,
  fullWidth,
  glowColor,
  isIconOnlyButton = false,
  isLoading,
  radius,
  ref,
  size,
  spinnerColor,
  spinnerSize,
  spinner = <Spinner size={spinnerSize} color={spinnerColor ? spinnerColor : 'current'} />,
  spinnerPosition = 'start',
  startContent,
  shadowColor,
  tone,
  variant,
  withGlow,
  withScaleOnActive,
  withScaleOnHover,
  withShadow,
  ...props
}: ButtonProps) => {
  const classes = cn(
    buttonVariants({
      fullWidth,
      glowColor,
      isLoading,
      radius,
      shadowColor,
      size,
      tone,
      variant,
      withGlow,
      withScaleOnActive,
      withScaleOnHover,
      withShadow,
      class: className,
    }),
  );

  return (
    <button type={props.type ?? 'button'} disabled={disabled || isLoading} className={classes} ref={ref} {...props}>
      {startContent}
      {isLoading && spinnerPosition === 'start' && spinner}
      {isLoading && isIconOnlyButton ? null : children}
      {isLoading && spinnerPosition === 'end' && spinner}
      {endContent}
    </button>
  );
};
