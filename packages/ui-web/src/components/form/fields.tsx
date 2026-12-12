'use client';

import type * as React from 'react';

import { Checkbox } from '../checkbox/checkbox.js';
import { Field, FieldContent, FieldDescription, FieldError, FieldLabel } from '../field/field.js';
import { Input } from '../input/input.js';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '../select/select.js';
import { Textarea } from '../textarea/textarea.js';
import {
  type BaseFieldProps,
  describedBy,
  fieldIds,
  useFieldContext,
  useFieldInvalid
} from './form-context.js';

function Label({ name, label, required }: { name: string; label: string; required?: boolean }) {
  return (
    <FieldLabel htmlFor={name}>
      {label}
      {required && <span aria-hidden='true'> *</span>}
    </FieldLabel>
  );
}

function Messages({
  name,
  description,
  isInvalid,
  errors
}: {
  name: string;
  description?: string;
  isInvalid: boolean;
  errors: unknown[];
}) {
  const ids = fieldIds(name);
  return (
    <>
      {description && <FieldDescription id={ids.description}>{description}</FieldDescription>}
      {isInvalid && (
        <FieldError id={ids.error} errors={errors as Array<{ message?: string } | undefined>} />
      )}
    </>
  );
}

/**
 * Text-style input (text, email, tel, password, number). For `type='number'` an empty box writes
 * `undefined`, so a required `z.number()` shows its own message instead of a type error.
 */
export function TextField({
  label,
  description,
  required,
  ...inputProps
}: BaseFieldProps & Omit<React.ComponentProps<typeof Input>, 'value' | 'onChange' | 'onBlur'>) {
  const field = useFieldContext<string | number | undefined>();
  const isInvalid = useFieldInvalid();
  return (
    <Field data-invalid={isInvalid} data-disabled={inputProps.disabled || undefined}>
      <Label name={field.name} label={label} required={required} />
      <Input
        id={field.name}
        name={field.name}
        value={field.state.value ?? ''}
        onBlur={field.handleBlur}
        onChange={(e) =>
          field.handleChange(
            inputProps.type === 'number'
              ? e.target.value === ''
                ? undefined
                : Number(e.target.value)
              : e.target.value
          )
        }
        aria-invalid={isInvalid || undefined}
        aria-required={required || undefined}
        aria-describedby={describedBy(field.name, !!description, isInvalid)}
        {...inputProps}
      />
      <Messages
        name={field.name}
        description={description}
        isInvalid={isInvalid}
        errors={field.state.meta.errors}
      />
    </Field>
  );
}

/** Multi-line text. `showCount` shows "12 / 200" using `maxLength`. */
export function TextareaField({
  label,
  description,
  required,
  showCount,
  ...textareaProps
}: BaseFieldProps & { showCount?: boolean } & Omit<
    React.ComponentProps<typeof Textarea>,
    'value' | 'onChange' | 'onBlur'
  >) {
  const field = useFieldContext<string | undefined>();
  const isInvalid = useFieldInvalid();
  return (
    <Field data-invalid={isInvalid} data-disabled={textareaProps.disabled || undefined}>
      <Label name={field.name} label={label} required={required} />
      <Textarea
        id={field.name}
        name={field.name}
        value={field.state.value ?? ''}
        onBlur={field.handleBlur}
        onChange={(e) => field.handleChange(e.target.value)}
        aria-invalid={isInvalid || undefined}
        aria-required={required || undefined}
        aria-describedby={describedBy(field.name, !!description, isInvalid)}
        {...textareaProps}
      />
      {showCount && textareaProps.maxLength ? (
        <div className='text-right text-sm text-muted-foreground'>
          {field.state.value?.length ?? 0} / {textareaProps.maxLength}
        </div>
      ) : null}
      <Messages
        name={field.name}
        description={description}
        isInvalid={isInvalid}
        errors={field.state.meta.errors}
      />
    </Field>
  );
}

export type SelectFieldOption = { value: string; label: string; disabled?: boolean };

/** Single choice from a short list (city, store, status). */
export function SelectField({
  label,
  description,
  required,
  placeholder = 'Select',
  options,
  disabled
}: BaseFieldProps & { placeholder?: string; options: SelectFieldOption[]; disabled?: boolean }) {
  const field = useFieldContext<string | undefined>();
  const isInvalid = useFieldInvalid();
  return (
    <Field data-invalid={isInvalid} data-disabled={disabled || undefined}>
      <Label name={field.name} label={label} required={required} />
      {/* `items` lets the trigger show the label of a preset value before the popup ever opened */}
      <Select
        items={options}
        name={field.name}
        value={field.state.value ?? null}
        onValueChange={(value) => field.handleChange((value as string | null) ?? undefined)}
        onOpenChange={(open) => {
          if (!open) field.handleBlur();
        }}
        disabled={disabled}
      >
        <SelectTrigger
          id={field.name}
          className='w-full'
          aria-invalid={isInvalid || undefined}
          aria-describedby={describedBy(field.name, !!description, isInvalid)}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {options.map((opt) => (
              <SelectItem key={opt.value} value={opt.value} disabled={opt.disabled}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      <Messages
        name={field.name}
        description={description}
        isInvalid={isInvalid}
        errors={field.state.meta.errors}
      />
    </Field>
  );
}

/** One yes/no checkbox (terms, consent, "same as delivery address"). */
export function CheckboxField({
  label,
  description,
  required,
  disabled
}: BaseFieldProps & { disabled?: boolean }) {
  const field = useFieldContext<boolean | undefined>();
  const isInvalid = useFieldInvalid();
  return (
    <Field orientation='horizontal' data-invalid={isInvalid} data-disabled={disabled || undefined}>
      <Checkbox
        id={field.name}
        name={field.name}
        checked={field.state.value ?? false}
        onCheckedChange={(checked) => {
          field.handleChange(checked === true);
          field.handleBlur();
        }}
        disabled={disabled}
        aria-invalid={isInvalid || undefined}
        aria-describedby={describedBy(field.name, !!description, isInvalid)}
      />
      <FieldContent>
        <FieldLabel htmlFor={field.name} className='font-normal'>
          {label}
          {required && <span aria-hidden='true'> *</span>}
        </FieldLabel>
        <Messages
          name={field.name}
          description={description}
          isInvalid={isInvalid}
          errors={field.state.meta.errors}
        />
      </FieldContent>
    </Field>
  );
}
