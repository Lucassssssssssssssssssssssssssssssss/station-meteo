import { z } from "zod";

export const measurementQualityEnum = z.enum(["VALID", "SUSPECT", "INVALID"], {
  errorMap: () => ({
    message: "Le statut de qualité doit être 'VALID', 'SUSPECT' ou 'INVALID'.",
  }),
});

export const singleMeasurementSchema = z.object({
  measurementTypeId: z
    .number({ required_error: "L'identifiant du type de mesure est requis." })
    .int()
    .positive("L'identifiant du type de mesure doit être un entier positif."),
  measuredAt: z.coerce.date({
    required_error: "La date de mesure est requise.",
    invalid_type_error: "La date de mesure est invalide.",
  }),
  value: z.number({
    required_error: "La valeur de la mesure est requise.",
    invalid_type_error: "La valeur de la mesure doit être un nombre.",
  }),
  qualityStatus: measurementQualityEnum.default("VALID"),
});

export const recordMeasurementsSchema = z.object({
  measurements: z
    .array(singleMeasurementSchema)
    .min(1, "Au moins une mesure est requise.")
    .max(500, "Vous ne pouvez pas envoyer plus de 500 mesures à la fois."),
});

export const queryMeasurementsSchema = z.object({
  typeId: z.coerce.number().int().positive().optional(),
  code: z.string().max(40).optional(),
  from: z.coerce.date().optional(),
  to: z.coerce.date().optional(),
  limit: z.coerce.number().int().min(1).max(2000).default(200),
});

export type SingleMeasurementInput = z.infer<typeof singleMeasurementSchema>;
export type RecordMeasurementsInput = z.infer<typeof recordMeasurementsSchema>;
export type QueryMeasurementsInput = z.infer<typeof queryMeasurementsSchema>;