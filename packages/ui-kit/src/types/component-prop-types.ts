import { type JSX, type PropsWithChildren } from 'react';

export type ComponentPropsWithChildren<Tag extends keyof JSX.IntrinsicElements, P = object> = PropsWithChildren<P> &
  JSX.IntrinsicElements[Tag];

export type ComponentPropsWithoutChildren<Tag extends keyof JSX.IntrinsicElements, P = object> = P &
  Omit<JSX.IntrinsicElements[Tag], 'children'>;
