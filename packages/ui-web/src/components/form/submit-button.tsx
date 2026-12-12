'use client';

import type * as React from 'react';

import { Button } from '../button/button.js';
import { useFormContext } from './form-context.js';

/** Submit button (pass `loading` for extra async work, e.g. a Stepperize move) that shows the Button spinner and blocks double submits while the form submits. */
export function SubmitButton({
  children,
  disabled,
  loading,
  ...props
}: React.ComponentProps<typeof Button>) {
  const form = useFormContext();
  return (
    <form.Subscribe selector={(state) => state.isSubmitting}>
      {(isSubmitting) => (
        <Button
          type='submit'
          {...props}
          loading={loading || isSubmitting}
          disabled={disabled || isSubmitting}
        >
          {children}
        </Button>
      )}
    </form.Subscribe>
  );
}
