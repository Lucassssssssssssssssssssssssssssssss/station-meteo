import { z } from "zod";

export const stationVisibilityEnum = z.enum(["public", "private"], {
  errorMap: () => ({ message: "La visibilité doit être 'public' ou 'private'." }),
});

export const stationStatusEnum = z.enum(["active", "inactive", "maintenance"], {
  errorMap: () => ({
    message: "Le statut doit être 'active', 'inactive' ou 'maintenance'.",
  }),
});

export const createStationSchema = z.object({
  name: z
    .string({ required_error: "Le nom de la station est requis." })
    .min(2, "Le nom doit contenir au moins 2 caractères.")
    .max(120, "Le nom ne peut pas dépasser 120 caractères."),
  description: z.string().max(1000).optional().nullable(),
  stationKind: z
    .string({ required_error: "Le type de station est requis." })
    .min(2, "Le type de station doit contenir au moins 2 caractères.")
    .max(20, "Le type de station ne peut pas dépasser 20 caractères."),
  visibility: stationVisibilityEnum.default("private"),
  latitude: z
    .number()
    .min(-90, "La latitude doit être comprise entre -90 et 90.")
    .max(90, "La latitude doit être comprise entre -90 et 90.")
    .optional()
    .nullable(),
  longitude: z
    .number()
    .min(-180, "La longitude doit être comprise entre -180 et 180.")
    .max(180, "La longitude doit être comprise entre -180 et 180.")
    .optional()
    .nullable(),
  locationLabel: z.string().max(200).optional().nullable(),
  status: stationStatusEnum.default("active"),
  mqttTopic: z.string().max(255).optional().nullable(),
});

export const updateStationSchema = createStationSchema.partial();

export type CreateStationInput = z.infer<typeof createStationSchema>;
export type UpdateStationInput = z.infer<typeof updateStationSchema>;