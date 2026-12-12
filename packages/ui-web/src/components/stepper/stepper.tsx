'use client';

import { CheckIcon } from 'lucide-react';
import type * as React from 'react';

import { cn } from '../../lib/cn.js';

export type StepState = 'pending' | 'current' | 'complete';
export type StepperStep = { id: string; title: string; description?: string };

/**
 * Multi-step UI (checkout, vendor onboarding, add product). Only the look lives here; the flow
 * (current step, per-step Zod validation, Back/Next) comes from Stepperize in the app:
 *
 * ```tsx
 * const flow = defineStepper([{ id: 'address', title: 'Address', schema }, ...]);
 * const stepper = flow.useStepper({ linear: true });
 * <StepperNav steps={stepper.steps} stateOf={stepper.state} />
 * ```
 */
function Stepper({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot='stepper' className={cn('flex flex-col gap-6', className)} {...props} />;
}

type StepperNavProps = Omit<React.ComponentProps<'nav'>, 'children'> & {
  steps: readonly StepperStep[];
  /** State of each step, e.g. Stepperize's `stepper.state`. */
  stateOf: (id: string) => StepState;
  /** When set, completed steps become buttons that jump back. */
  onStepSelect?: (id: string) => void;
  orientation?: 'horizontal' | 'vertical';
};

function StepperNav({
  steps,
  stateOf,
  onStepSelect,
  orientation = 'horizontal',
  className,
  'aria-label': ariaLabel = 'Progress',
  ...props
}: StepperNavProps) {
  return (
    <nav aria-label={ariaLabel} data-slot='stepper-nav' className={className} {...props}>
      <ol
        data-orientation={orientation}
        className='flex gap-2 data-[orientation=horizontal]:items-center data-[orientation=vertical]:flex-col'
      >
        {steps.map((step, index) => {
          const state = stateOf(step.id);
          const clickable = !!onStepSelect && state === 'complete';
          const content = (
            <>
              <span
                data-slot='stepper-indicator'
                data-state={state}
                className={cn(
                  'flex size-8 shrink-0 items-center justify-center rounded-full border-2 text-sm font-semibold transition-colors',
                  state === 'complete' && 'border-primary bg-primary text-primary-foreground',
                  state === 'current' && 'border-primary bg-background text-primary',
                  state === 'pending' && 'border-border bg-muted text-muted-foreground'
                )}
              >
                {state === 'complete' ? (
                  <CheckIcon className='size-4' aria-hidden='true' />
                ) : (
                  index + 1
                )}
              </span>
              <span className='flex flex-col text-left'>
                <span
                  className={cn(
                    'text-sm font-medium',
                    state === 'pending' ? 'text-muted-foreground' : 'text-foreground'
                  )}
                >
                  {step.title}
                  {state === 'complete' && <span className='sr-only'>, completed</span>}
                </span>
                {step.description && (
                  <span className='text-xs text-muted-foreground'>{step.description}</span>
                )}
              </span>
            </>
          );
          return (
            <li
              key={step.id}
              data-slot='stepper-item'
              data-state={state}
              aria-current={state === 'current' ? 'step' : undefined}
              className='flex flex-1 items-center gap-2 last:flex-none'
            >
              {clickable ? (
                <button
                  type='button'
                  onClick={() => onStepSelect(step.id)}
                  className='flex items-center gap-2 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50'
                >
                  {content}
                </button>
              ) : (
                <span className='flex items-center gap-2'>{content}</span>
              )}
              {index < steps.length - 1 && orientation === 'horizontal' && (
                <span
                  aria-hidden='true'
                  data-slot='stepper-separator'
                  className={cn(
                    'h-0.5 min-w-6 flex-1 rounded-full',
                    state === 'complete' ? 'bg-primary' : 'bg-border'
                  )}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** The body of the current step. */
function StepperPanel({ className, ...props }: React.ComponentProps<'section'>) {
  return (
    <section
      data-slot='stepper-panel'
      className={cn('flex flex-col gap-4', className)}
      {...props}
    />
  );
}

/** Back / Next buttons row. */
function StepperActions({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='stepper-actions'
      className={cn('flex items-center justify-between gap-2', className)}
      {...props}
    />
  );
}

export { Stepper, StepperActions, StepperNav, StepperPanel };
