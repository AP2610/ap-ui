import { cn } from '@ap/utils/cn';
import { type ComponentPropsWithChildren } from '../../types/component-prop-types';
import { Spinner } from '../loaders/spinner';
import { type SpinnerColor, type SpinnerSize } from '../loaders/spinner/types';
import { type ButtonVariants, buttonVariants } from './button-variants';
import { useMemo } from 'react';

// TODO: Figure out a dark mode setup

type ButtonPropsType = {
  endContent?: React.ReactNode;
  isIconOnly?: boolean;
  isLoading?: boolean;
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
  isIconOnly = false,
  isLoading,
  radius,
  ref,
  size,
  spinnerColor,
  spinner,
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
          isDisabled: disabled || isLoading,
          isIconOnly,
          iconSize: isIconOnly ? size : undefined,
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
      isIconOnly,
      disabled,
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

  const spinnerSize = useMemo(() => {
    switch (size) {
      case 'sm':
        return 'sm';
      case 'md':
        return 'md';
      case 'lg':
        return 'lg';
      case 'xl':
        return 'lg';
      default:
        return 'sm';
    }
  }, [size]);

  const renderedSpinner = spinner || <Spinner color={spinnerColor ? spinnerColor : 'current'} size={spinnerSize} />;

  return (
    <button type={props.type ?? 'button'} disabled={disabled || isLoading} className={classes} ref={ref} {...props}>
      {startContent}
      {isLoading && spinnerPosition === 'start' && renderedSpinner}
      {isLoading && isIconOnly ? null : children}
      {isLoading && spinnerPosition === 'end' && renderedSpinner}
      {endContent}
    </button>
  );
};
