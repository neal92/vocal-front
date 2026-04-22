import { useForm as useHookForm, UseFormProps, FieldValues } from 'react-hook-form';

export const useForm = <TFields extends FieldValues>(props?: UseFormProps<TFields>) => {
  const form = useHookForm<TFields>(props);

  return {
    register: form.register,
    handleSubmit: form.handleSubmit,
    watch: form.watch,
    formState: form.formState,
    reset: form.reset,
    getValues: form.getValues,
    setValue: form.setValue,
    errors: form.formState.errors,
    isSubmitting: form.formState.isSubmitting,
    isDirty: form.formState.isDirty,
    isValid: form.formState.isValid
  };
};
