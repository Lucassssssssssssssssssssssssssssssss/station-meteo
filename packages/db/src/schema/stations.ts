import {
  pgTable,
  integer,
  bigserial,
  bigint,
  varchar,
  text,
  boolean,
  timestamp,
  numeric,
  primaryKey,
} from "drizzle-orm/pg-core";
import { users } from "./auth";

// WEATHER STATIONS
export const weatherStations = pgTable("weather_stations", {
  stationId: bigserial("station_id", { mode: "number" }).primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  description: text("description"),
  stationKind: varchar("station_kind", { length: 20 }).notNull(),
  visibility: varchar("visibility", { length: 20 }).notNull(),
  latitude: numeric("latitude", { precision: 9, scale: 6 }),
  longitude: numeric("longitude", { precision: 9, scale: 6 }),
  locationLabel: varchar("location_label", { length: 200 }),
  status: varchar("status", { length: 20 }).notNull(),
  mqttTopic: varchar("mqtt_topic", { length: 255 }).unique(),
  lastSeenAt: timestamp("last_seen_at", { mode: "date" }),
  createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { mode: "date" })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
  ownerUserId: integer("owner_user_id")
    .notNull()
    .references(() => users.userId, { onDelete: "cascade" }),
});

// STATION SENSORS
export const stationSensors = pgTable("station_sensors", {
  sensorId: bigserial("sensor_id", { mode: "number" }).primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  manufacturer: varchar("manufacturer", { length: 100 }),
  model: varchar("model", { length: 100 }),
  serialNumber: varchar("serial_number", { length: 120 }).unique(),
  installedAt: timestamp("installed_at", { mode: "date" }),
  isActive: boolean("is_active").notNull().default(true),
  stationId: bigint("station_id", { mode: "number" })
    .notNull()
    .references(() => weatherStations.stationId, { onDelete: "cascade" }),
});

// STATION USER ACCESS
export const stationUserAccess = pgTable(
  "station_user_access",
  {
    userId: integer("user_id")
      .notNull()
      .references(() => users.userId, { onDelete: "cascade" }),
    stationId: bigint("station_id", { mode: "number" })
      .notNull()
      .references(() => weatherStations.stationId, { onDelete: "cascade" }),
    grantedAt: timestamp("granted_at", { mode: "date" }).notNull().defaultNow(),
    grantedByUserId: integer("granted_by_user_id").references(
      () => users.userId,
      { onDelete: "set null" },
    ),
  },
  (table) => [
    primaryKey({ columns: [table.userId, table.stationId] }),
  ],
);

// INFERRED TYPES
export type WeatherStation = typeof weatherStations.$inferSelect;
export type NewWeatherStation = typeof weatherStations.$inferInsert;

export type StationSensor = typeof stationSensors.$inferSelect;
export type NewStationSensor = typeof stationSensors.$inferInsert;

export type StationUserAccess = typeof stationUserAccess.$inferSelect;
export type NewStationUserAccess = typeof stationUserAccess.$inferInsert;