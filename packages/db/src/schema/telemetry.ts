import {
  pgTable,
  serial,
  integer,
  bigserial,
  bigint,
  varchar,
  text,
  timestamp,
  doublePrecision,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import { weatherStations } from "./stations";

// MEASUREMENT TYPES
export const measurementTypes = pgTable("measurement_types", {
  measurementTypeId: serial("measurement_type_id").primaryKey(),
  code: varchar("code", { length: 40 }).notNull().unique(),
  name: varchar("name", { length: 80 }).notNull(),
  unit: varchar("unit", { length: 20 }).notNull(),
  description: text("description"),
});

// WEATHER MEASUREMENTS
export const weatherMeasurements = pgTable(
  "weather_measurements",
  {
    measurementId: bigserial("measurement_id", { mode: "number" }).primaryKey(),
    measuredAt: timestamp("measured_at", { mode: "date" }).notNull(),
    value: doublePrecision("value_").notNull(),
    receivedAt: timestamp("received_at", { mode: "date" }).notNull().defaultNow(),
    qualityStatus: varchar("quality_status", { length: 20 })
      .notNull()
      .default("VALID"),
    measurementTypeId: integer("measurement_type_id")
      .notNull()
      .references(() => measurementTypes.measurementTypeId, {
        onDelete: "restrict",
      }),
    stationId: bigint("station_id", { mode: "number" })
      .notNull()
      .references(() => weatherStations.stationId, { onDelete: "cascade" }),
  },
  (table) => [
    uniqueIndex("uq_station_type_measured_at").on(
      table.stationId,
      table.measurementTypeId,
      table.measuredAt,
    ),
  ],
);

// INFERRED TYPES
export type MeasurementType = typeof measurementTypes.$inferSelect;
export type NewMeasurementType = typeof measurementTypes.$inferInsert;

export type WeatherMeasurement = typeof weatherMeasurements.$inferSelect;
export type NewWeatherMeasurement = typeof weatherMeasurements.$inferInsert;