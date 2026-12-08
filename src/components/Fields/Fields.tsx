// Copyright 2026 Kateřina Čepelková
// SPDX-License-Identifier: Apache-2.0

import {
  forwardRef,
  useId,
  type InputHTMLAttributes,
  type ReactElement,
  type ReactNode,
  type Ref,
  type TextareaHTMLAttributes,
} from 'react';
import {
  Checkbox as CarbonCheckbox,
  ComboBox,
  Dropdown,
  NumberInput as CarbonNumberInput,
  TextArea,
  TextInput as CarbonTextInput,
} from '@carbon/react';
import { cx } from '../../utils/cx';
import './Fields.css';

/** Props shared by all fields; names follow Mantine to ease migration. */
export interface FieldProps {
  label?: ReactNode;
  /** Help text under the field. */
  description?: ReactNode;
  /** true just marks the field invalid. */
  error?: ReactNode;
  /** Asterisk only; validation stays in the form (e.g. zod). */
  required?: boolean;
  /** Accessible name when there is no visible label. */
  'aria-label'?: string;
  id?: string;
  className?: string;
}

// React 19's forwardRef type breaks React 18 apps, so exports use plain function types
type Field<P, E> = (props: P & { ref?: Ref<E> }) => ReactElement<any, any>;

function useField({ label, description, error, required, id, 'aria-label': ariaLabel }: FieldProps) {
  const autoId = useId();
  return {
    id: id ?? autoId,
    labelText: label ? (
      <>
        {label}
        {required && (
          <span className="mc-field__required" aria-hidden="true">
            {' *'}
          </span>
        )}
      </>
    ) : (
      (ariaLabel ?? '')
    ),
    hideLabel: !label,
    helperText: description,
    invalid: Boolean(error),
    invalidText: typeof error === 'boolean' ? undefined : error,
  };
}

// --- TextInput

export interface TextInputProps
  extends FieldProps,
    Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'id' | 'value' | 'defaultValue'> {
  value?: string | number;
  defaultValue?: string | number;
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(function TextInput(
  { label, description, error, required, id, className, ...rest },
  ref,
) {
  const field = useField({ label, description, error, required, id });
  // Carbon types handlers for HTMLElement; the DOM node is the input either way
  const native = rest as Record<string, unknown>;
  return <CarbonTextInput ref={ref} {...native} {...field} className={cx('mc-field', className)} />;
}) as Field<TextInputProps, HTMLInputElement>;

// --- Textarea

export interface TextareaProps
  extends FieldProps,
    Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id' | 'value' | 'defaultValue'> {
  value?: string | number;
  defaultValue?: string | number;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, description, error, required, id, className, rows = 4, ...rest },
  ref,
) {
  const field = useField({ label, description, error, required, id });
  return <TextArea ref={ref} rows={rows} {...rest} {...field} className={cx('mc-field', className)} />;
}) as Field<TextareaProps, HTMLTextAreaElement>;

// --- NumberInput

export interface NumberInputProps extends FieldProps {
  /** '' when empty. */
  value?: number | '';
  onChange?: (value: number | '') => void;
  onBlur?: () => void;
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
  disabled?: boolean;
  name?: string;
  hideSteppers?: boolean;
}

export const NumberInput = forwardRef<HTMLInputElement, NumberInputProps>(function NumberInput(
  { label, description, error, required, id, className, value, onChange, ...rest },
  ref,
) {
  const field = useField({ label, description, error, required, id });
  return (
    <CarbonNumberInput
      ref={ref}
      {...rest}
      id={field.id}
      label={field.labelText}
      hideLabel={field.hideLabel}
      helperText={field.helperText}
      invalid={field.invalid}
      invalidText={field.invalidText}
     
      allowEmpty
      value={value ?? ''}
      onChange={(_, state) => onChange?.(state.value === '' ? '' : Number(state.value))}
      className={cx('mc-field', className)}
    />
  );
}) as Field<NumberInputProps, HTMLInputElement>;

// --- Select

export type SelectOption = string | { value: string; label: string; disabled?: boolean };

export interface SelectProps extends FieldProps {
  data: SelectOption[];
  value?: string | null;
  onChange?: (value: string | null) => void;
  onBlur?: () => void;
  /** Type to filter. */
  searchable?: boolean;
  placeholder?: string;
  disabled?: boolean;
  name?: string;
}

type Option = { value: string; label: string; disabled?: boolean };
const toOption = (o: SelectOption): Option => (typeof o === 'string' ? { value: o, label: o } : o);

export const Select = forwardRef<HTMLInputElement | HTMLButtonElement, SelectProps>(function Select(
  {
    label,
    description,
    error,
    required,
    id,
    'aria-label': ariaLabel,
    className,
    data,
    value,
    onChange,
    searchable,
    placeholder,
    disabled,
    onBlur,
  },
  ref,
) {
  const field = useField({ label, description, error, required, id, 'aria-label': ariaLabel });
  const items = data.map(toOption);
  const selectedItem = items.find((o) => o.value === value) ?? null;
  const common = {
    id: field.id,
    helperText: field.helperText,
    invalid: field.invalid,
    invalidText: field.invalidText,
    disabled,
    // Floating menu: not clipped by scrolling parents such as modals
    autoAlign: true,
    items,
    itemToString: (o: Option | null) => o?.label ?? '',
    selectedItem,
    onChange: ({ selectedItem: next }: { selectedItem?: Option | null }) => onChange?.(next?.value ?? null),
    className: cx('mc-field', className),
  };

  return searchable ? (
    <ComboBox<Option>
      ref={ref as Ref<HTMLInputElement>}
      {...common}
      // No hideLabel on ComboBox: omit the title and name it via aria-label
      titleText={field.hideLabel ? undefined : field.labelText}
      aria-label={ariaLabel}
      placeholder={placeholder}
      onBlur={onBlur}
      shouldFilterItem={({ item, inputValue }) =>
        !inputValue || item.label.toLowerCase().includes(inputValue.toLowerCase())
      }
    />
  ) : (
    <Dropdown<Option>
      ref={ref as Ref<HTMLButtonElement>}
      {...common}
      titleText={field.labelText}
      hideLabel={field.hideLabel}
      // null = controlled "nothing selected"; Carbon's type only says undefined
      selectedItem={selectedItem as Option}
      label={placeholder ?? ''}
    />
  );
}) as Field<SelectProps, HTMLInputElement | HTMLButtonElement>;

// --- Checkbox

export interface CheckboxProps
  extends FieldProps,
    Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'type' | 'size'> {}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, description, error, required, id, className, onChange, ...rest },
  ref,
) {
  const field = useField({ label, description, error, required, id });
  return (
    <CarbonCheckbox
      ref={ref}
      {...rest}
      id={field.id}
      labelText={field.labelText}
      hideLabel={field.hideLabel}
      helperText={field.helperText}
      invalid={field.invalid}
      invalidText={field.invalidText}
      onChange={(event) => onChange?.(event)}
      className={cx('mc-field', className)}
    />
  );
}) as Field<CheckboxProps, HTMLInputElement>;
