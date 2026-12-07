import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '../../lib/utils';

const buttonVariants = cva(
    'inline-flex cursor-pointer appearance-none items-center justify-center whitespace-nowrap rounded-md border-0 bg-transparent p-0 text-inherit font-[inherit] text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] disabled:pointer-events-none disabled:opacity-50',
    {
        variants: {
            variant: {
                default: 'bg-[#60a5fa] text-white hover:bg-[#2563eb]',
                secondary: 'bg-[#e0f2fe] text-[#0369a1] hover:bg-[#bae6fd]',
                ghost: 'hover:bg-[#eff6ff] hover:text-[#2563eb]',
            },
            size: {
                default: 'h-10 px-3',
                sm: 'h-9 px-3',
                icon: 'size-9',
            },
        },
        defaultVariants: {
            variant: 'default',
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
        const Component = asChild ? Slot : 'button';

        return (
            <Component
                className={cn(buttonVariants({ variant, size, className }))}
                ref={ref}
                {...props}
            />
        );
    },
);
Button.displayName = 'Button';

export { Button, buttonVariants };
