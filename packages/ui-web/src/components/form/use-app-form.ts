'use client';

import { createFormHook } from '@tanstack/react-form';

import { CheckboxField, SelectField, TextareaField, TextField } from './fields.js';
import { fieldContext, formContext } from './form-context.js';
import { SubmitButton } from './submit-button.js';

/**
 * The KiranaMart form hook (TanStack Form `createFormHook`) with our fields registered:
 *
 * ```tsx
 * const form = useAppForm({ defaultValues, validators: { onSubmit: schema }, onSubmit });
 * <form onSubmit={(e) => { e.preventDefault(); void form.handleSubmit(); }}>
 *   <form.AppField name='phone' children={(f) => <f.TextField label='Mobile number' type='tel' />} />
 *   <form.AppForm><form.SubmitButton>Save</form.SubmitButton></form.AppForm>
 * </form>
 * ```
 * Validation uses any Standard Schema (Zod 4 in our apps), so ui-web itself does not depend on Zod.
 */
export const { useAppForm, withForm } = createFormHook({
  fieldContext,
  formContext,
  fieldComponents: { TextField, TextareaField, SelectField, CheckboxField },
  formComponents: { SubmitButton }
});
