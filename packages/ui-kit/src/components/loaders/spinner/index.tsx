import { type ComponentPropsWithoutChildren } from '../../../types/component-prop-types';
import { cn } from '@ap/utils/cn';
import { type SpinnerVariants } from './types';
import { spinnerVariants } from './spinner-variants';

type SpinnerPropsType = {
  wrapperClassName?: string;
  circle1ClassName?: string;
  circle2ClassName?: string;
  label?: string;
  labelClassName?: string;
};

export type SpinnerProps = ComponentPropsWithoutChildren<'div', SpinnerVariants & SpinnerPropsType>;

export const Spinner = ({
  className,
  ref,
  color,
  size,
  label,
  labelColor,
  labelPosition,
  wrapperClassName,
  circle1ClassName,
  circle2ClassName,
  labelClassName,
  ...props
}: SpinnerProps) => {
  const { base, wrapper, circle1, circle2, labelSlot } = spinnerVariants({
    color,
    size,
    labelColor,
    labelPosition,
    hasLabel: !!label,
  });

  return (
    <div ref={ref} {...props} className={cn(base({ class: className }))}>
      <div className={cn(wrapper({ class: wrapperClassName }))}>
        <i className={cn(circle1({ class: circle1ClassName }))} />
        <i className={cn(circle2({ class: circle2ClassName }))} />
      </div>

      {label && <span className={cn(labelSlot({ class: labelClassName }))}>{label}</span>}
    </div>
  );
};
