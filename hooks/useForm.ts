import { useCallback, useState } from "react";

type StringRecord = Record<string, string>;
type Rules<T> = Partial<Record<keyof T, (value: string) => string | undefined>>;

interface UseFormOptions<T extends StringRecord> {
  initial: T;
  rules?: Rules<T>;
}

export function useForm<T extends StringRecord>({ initial, rules = {} }: UseFormOptions<T>) {
  const [values, setValues] = useState<T>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({});

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setValues((prev) => ({ ...prev, [name]: value }));
      if (touched[name as keyof T]) {
        const rule = rules[name as keyof T];
        setErrors((prev) => ({ ...prev, [name]: rule ? rule(value) : undefined }));
      }
    },
    [rules, touched]
  );

  const handleBlur = useCallback(
    (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setTouched((prev) => ({ ...prev, [name]: true }));
      const rule = rules[name as keyof T];
      setErrors((prev) => ({ ...prev, [name]: rule ? rule(value) : undefined }));
    },
    [rules]
  );

  const validate = useCallback((): boolean => {
    const newErrors: Partial<Record<keyof T, string>> = {};
    const allTouched: Partial<Record<keyof T, boolean>> = {};
    let valid = true;
    for (const key of Object.keys(rules) as Array<keyof T>) {
      allTouched[key] = true;
      const rule = rules[key];
      const err = rule ? rule(values[key as string] ?? "") : undefined;
      if (err) { newErrors[key] = err; valid = false; }
    }
    setTouched(allTouched);
    setErrors(newErrors);
    return valid;
  }, [rules, values]);

  return { values, errors, handleChange, handleBlur, validate };
}
