import { z } from 'zod';
import type { ZodError } from 'zod';

/**
 * Преобразует ошибки Zod в формат Formik (объект { fieldName: errorMessage }).
 * Zod v4: z.flattenError(), Zod v3: error.flatten() или error.issues.
 */
export function zodErrorsToFormik<T extends Record<string, unknown>>(
  error: ZodError
): Partial<Record<keyof T, string>> {
  if (!error) return {};
  try {
    const flattened =
      typeof (z as { flattenError?: (e: ZodError) => { fieldErrors?: Record<string, string[]> } }).flattenError === 'function'
        ? (z as { flattenError: (e: ZodError) => { fieldErrors?: Record<string, string[]> } }).flattenError(error)
        : (error as { flatten?: () => { fieldErrors?: Record<string, string[]> } }).flatten?.();
    if (flattened?.fieldErrors) {
      const result: Record<string, string> = {};
      for (const [key, messages] of Object.entries(flattened.fieldErrors)) {
        if (Array.isArray(messages) && messages[0]) result[key] = String(messages[0]);
      }
      return result as Partial<Record<keyof T, string>>;
    }
    const issues =
      (error as { issues?: Array<{ path?: unknown[]; message?: string }> }).issues ??
      (error as { errors?: Array<{ path?: unknown[]; message?: string }> }).errors;
    if (Array.isArray(issues)) {
      const result: Record<string, string> = {};
      for (const e of issues) {
        const path = ((e as { path?: unknown[] }).path?.[0] as string) ?? '';
        if (path && !result[path]) result[path] = (e as { message?: string }).message ?? '';
      }
      return result as Partial<Record<keyof T, string>>;
    }
  } catch {
    // ignore
  }
  return {};
}
