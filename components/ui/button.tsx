import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'wobble inline-flex items-center justify-center gap-2 whitespace-nowrap border-2 font-hand text-[0.9rem] font-semibold transition-[transform,box-shadow,background-color,color,border-color] duration-150 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary:
          'border-sun bg-sun text-bg shadow-[3px_4px_0_0_rgb(var(--fg)/0.85)] hover:-translate-x-px hover:-translate-y-px hover:shadow-[5px_6px_0_0_rgb(var(--fg)/0.85)]',
        outline:
          'border-fg/70 text-fg shadow-[3px_4px_0_0_rgb(var(--fg)/0.18)] hover:-translate-x-px hover:-translate-y-px hover:border-sun hover:text-sun hover:shadow-[5px_6px_0_0_rgb(var(--sun)/0.35)]',
        ghost: 'border-transparent text-muted hover:text-fg',
      },
      size: {
        default: 'h-11 px-5',
        sm: 'h-9 px-3.5 text-[0.8rem]',
        icon: 'h-9 w-9',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = 'Button';

export { Button, buttonVariants };
