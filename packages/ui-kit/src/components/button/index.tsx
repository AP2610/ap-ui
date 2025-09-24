import { cn } from '@ap/utils/cn';
import { type ComponentPropsWithChildren } from '../../types/component-prop-types';
import { Spinner } from '../loaders/spinner';
import { type SpinnerColor, type SpinnerSize } from '../loaders/spinner/types';
import { type ButtonVariants, buttonVariants } from './button-variants';
import { useMemo } from 'react';

// TODO: Figure out a dark mode setup

type ButtonPropsType = {
  endContent?: React.ReactNode;
  isIconOnlyButton?: boolean; // TODO: add variant for this case
  spinner?: React.ReactNode;
  spinnerColor?: SpinnerColor;
  spinnerPosition?: 'start' | 'end';
  spinnerSize?: SpinnerSize;
  startContent?: React.ReactNode;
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
  const classes = useMemo(
    () =>
      cn(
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
      ),
    [
      className,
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
    ],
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
