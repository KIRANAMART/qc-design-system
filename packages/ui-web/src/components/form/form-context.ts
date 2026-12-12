'use client';

import { createFormHookContexts } from '@tanstack/react-form';

/**
 * TanStack Form contexts shared by every field component. Apps normally use `useAppForm`
 * (./use-app-form.ts); build an app-specific hook with `createFormHook({ fieldContext, formContext, ... })`
 * only when a module needs extra field components.
 */
export const { fieldContext, formContext, useFieldContext, useFormContext } =
  createFormHookContexts();

/** Errors show once the user has touched the field (or submit touched every field). */
export function useFieldInvalid(): boolean {
  const field = useFieldContext();
  return field.state.meta.isTouched && !field.state.meta.isValid;
}

/** Props every field component shares. */
export type BaseFieldProps = {
  label: string;
  description?: string;
  /** Adds ' *' to the label. Only visual: the rule itself lives in the Zod schema. */
  required?: boolean;
};

/** Ids that connect a field to its description and error for screen readers. */
export function fieldIds(name: string): { error: string; description: string } {
  return { error: `${name}-error`, description: `${name}-description` };
}

export function describedBy(
  name: string,
  hasDescription: boolean,
  isInvalid: boolean
): string | undefined {
  const ids = fieldIds(name);
  const list = [hasDescription ? ids.description : '', isInvalid ? ids.error : ''].filter(Boolean);
  return list.length ? list.join(' ') : undefined;
}
