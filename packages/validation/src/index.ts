import { z } from "zod";

export const stationCreateSchema = z.object({
    name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
    latitude: z.number(),
    longitude: z.number(),
});

export type StationCreateInput = z.infer<typeof stationCreateSchema>;
export * from "./auth";