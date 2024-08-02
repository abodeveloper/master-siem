import React from 'react';
import { FieldValues } from 'react-hook-form';

export interface MainFormInterface<T extends FieldValues> {
  defaultValues?: Partial<T>; // defaultValues ixtiyoriy bo'ladi va T ning qismiga mos kelishi mumkin
  handleSubmit: (values: T, handleReset?: () => void) => void;
  actionLoading?: boolean;
  readOnly?: boolean;
  isClone?: boolean;
  updateButtons?: React.ReactNode;
}
