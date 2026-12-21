import { z } from 'zod';

export const accountEntrySchema = z
  .object({
    email: z
      .string()
      .trim()
      .email()
      .transform((v) => v.toLowerCase()),
    personCode: z.string().trim().min(1).nullable(),
    platformAdmin: z.boolean(),
    canSwitchPersona: z.boolean(),
    note: z.string().trim().max(300).default(''),
  })
  .superRefine((entry, ctx) => {
    if (!entry.platformAdmin && !entry.personCode) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['personCode'],
        message: 'Non-admin allow-list entries must specify a personCode.',
      });
    }
  });

export const accountsFileSchema = z
  .array(accountEntrySchema)
  .min(1, 'At least one account entry is required.')
  .superRefine((entries, ctx) => {
    const seen = new Set<string>();
    entries.forEach((entry, idx) => {
      if (seen.has(entry.email)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: [idx, 'email'],
          message: 'Duplicate email in accounts file.',
        });
      }
      seen.add(entry.email);
    });
  });

export type AccountEntry = z.infer<typeof accountEntrySchema>;
