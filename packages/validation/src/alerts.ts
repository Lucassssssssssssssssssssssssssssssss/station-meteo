import { z } from "zod";

export const comparisonOperatorEnum = z.enum(["GT", "GTE", "LT", "LTE", "EQ"], {
  errorMap: () => ({
    message:
      "L'opérateur de comparaison doit être 'GT', 'GTE', 'LT', 'LTE' ou 'EQ'.",
  }),
});

export const createAlertRuleSchema = z.object({
  stationId: z
    .number({ required_error: "L'identifiant de la station est requis." })
    .int()
    .positive("L'identifiant de la station doit être un entier positif."),
  alertKind: z
    .string({ required_error: "Le type d'alerte est requis." })
    .min(2, "Le type d'alerte doit contenir au moins 2 caractères.")
    .max(30, "Le type d'alerte ne peut pas dépasser 30 caractères."),
  measurementTypeId: z
    .number()
    .int()
    .positive("L'identifiant du type de mesure doit être un entier positif.")
    .optional()
    .nullable(),
  comparisonOperator: comparisonOperatorEnum.optional().nullable(),
  thresholdValue: z
    .number({
      invalid_type_error: "La valeur seuil doit être un nombre.",
    })
    .optional()
    .nullable(),
  isEnabled: z.boolean().default(true),
});

export const updateAlertRuleSchema = z.object({
  alertKind: z.string().min(2).max(30).optional(),
  measurementTypeId: z.number().int().positive().optional().nullable(),
  comparisonOperator: comparisonOperatorEnum.optional().nullable(),
  thresholdValue: z.number().optional().nullable(),
  isEnabled: z.boolean().optional(),
});

export const updateAlertEventSchema = z.object({
  acknowledged: z.boolean().optional(),
  resolved: z.boolean().optional(),
});

export type CreateAlertRuleInput = z.infer<typeof createAlertRuleSchema>;
export type UpdateAlertRuleInput = z.infer<typeof updateAlertRuleSchema>;
export type UpdateAlertEventInput = z.infer<typeof updateAlertEventSchema>;