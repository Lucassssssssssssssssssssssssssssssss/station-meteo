import {
  pgTable,
  serial,
  integer,
  bigserial,
  bigint,
  varchar,
  text,
  boolean,
  timestamp,
  numeric,
  doublePrecision,
  primaryKey,
  unique,
} from "drizzle-orm/pg-core";

// USERS
export const users = pgTable("users", {
  userId: serial("user_id").primaryKey(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  username: varchar("username", { length: 50 }).notNull().unique(),
  firstName: varchar("first_name", { length: 50 }).notNull(),
  lastName: varchar("last_name", { length: 50 }).notNull(),
  passwordHash: text("password_hash").notNull(),
  isActive: boolean("is_active").notNull(),
  lastConnectionAt: timestamp("last_connection_at", { mode: "date" }).notNull(),
  encryptedSessionToken: text("encrypted_session_token"),
  expiresAt: timestamp("expires_at", { mode: "date" }).notNull(),
});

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
  createdAt: timestamp("created_at", { mode: "date" }).notNull(),
  updatedAt: timestamp("updated_at", { mode: "date" }).notNull(),
  ownerUserId: integer("owner_user_id")
    .notNull()
    .references(() => users.userId),
});

// STATION SENSORS
export const stationSensors = pgTable("station_sensors", {
  sensorId: bigserial("sensor_id", { mode: "number" }).primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  manufacturer: varchar("manufacturer", { length: 100 }),
  model: varchar("model", { length: 100 }),
  serialNumber: varchar("serial_number", { length: 120 }).unique(),
  installedAt: timestamp("installed_at", { mode: "date" }),
  isActive: boolean("is_active").notNull(),
  stationId: bigint("station_id", { mode: "number" })
    .notNull()
    .references(() => weatherStations.stationId),
});

// ROLES
export const roles = pgTable("roles", {
  roleId: serial("role_id").primaryKey(),
  name: varchar("name", { length: 40 }).notNull().unique(),
  description: text("description"),
});

// MEASUREMENT TYPES
export const measurementTypes = pgTable("measurement_types", {
  measurementTypeId: serial("measurement_type_id").primaryKey(),
  code: varchar("code", { length: 40 }).notNull().unique(),
  name: varchar("name", { length: 80 }).notNull(),
  unit: varchar("unit", { length: 20 }).notNull(),
  description: text("description"),
});

// WEATHER MEASUREMENTS
export const weatherMeasurements = pgTable("weather_measurements", {
  measurementId: bigserial("measurement_id", { mode: "number" }).primaryKey(),
  measuredAt: timestamp("measured_at", { mode: "date" }).notNull(),
  value: doublePrecision("value_").notNull(),
  receivedAt: timestamp("received_at", { mode: "date" }).notNull(),
  qualityStatus: varchar("quality_status", { length: 20 }).notNull(),
  measurementTypeId: integer("measurement_type_id")
    .notNull()
    .references(() => measurementTypes.measurementTypeId),
  stationId: bigint("station_id", { mode: "number" })
    .notNull()
    .references(() => weatherStations.stationId),
});

// PASSWORD RESET TOKENS
export const passwordResetTokens = pgTable("password_reset_tokens", {
  resetTokenId: bigserial("reset_token_id", { mode: "number" }).primaryKey(),
  tokenHash: text("token_hash").notNull().unique(),
  createdAt: timestamp("created_at", { mode: "date" }).notNull(),
  expiresAt: timestamp("expires_at", { mode: "date" }).notNull(),
  usedAt: timestamp("used_at", { mode: "date" }),
  userId: integer("user_id")
    .notNull()
    .references(() => users.userId),
});

// STATION USER ACCESS
export const stationUserAccess = pgTable(
  "station_user_access",
  {
    userId: integer("user_id").references(() => users.userId),
    stationId: bigint("station_id", { mode: "number" }).references(
      () => weatherStations.stationId,
    ),
    grantedAt: timestamp("granted_at", { mode: "date" }).notNull(),
    grantedByUserId: integer("granted_by_user_id").references(() => users.userId),
  },
  (table) => [
    primaryKey({ columns: [table.userId, table.stationId] }),
    // Ces contraintes UNIQUE sont présentes dans le SQL d'origine.
    unique("station_user_access_user_id_unique").on(table.userId),
    unique("station_user_access_station_id_unique").on(table.stationId),
  ],
);

// ALERT RULES
export const alertRules = pgTable("alert_rules", {
  alertRuleId: bigserial("alert_rule_id", { mode: "number" }).primaryKey(),
  alertKind: varchar("alert_kind", { length: 30 }).notNull(),
  comparisonOperator: varchar("comparison_operator", { length: 10 }),
  thresholdValue: doublePrecision("threshold_value"),
  isEnabled: boolean("is_enabled").notNull(),
  createdAt: timestamp("created_at", { mode: "date" }).notNull(),
  measurementTypeId: integer("measurement_type_id").references(
    () => measurementTypes.measurementTypeId,
  ),
  stationId: bigint("station_id", { mode: "number" })
    .notNull()
    .references(() => weatherStations.stationId),
  userId: integer("user_id")
    .notNull()
    .references(() => users.userId),
});

// ALERT EVENTS
export const alertEvents = pgTable("alert_events", {
  alertEventId: bigserial("alert_event_id", { mode: "number" }).primaryKey(),
  eventKind: varchar("event_kind", { length: 30 }).notNull(),
  message: text("message").notNull(),
  triggeredAt: timestamp("triggered_at", { mode: "date" }).notNull(),
  resolvedAt: timestamp("resolved_at", { mode: "date" }),
  acknowledgedAt: timestamp("acknowledged_at", { mode: "date" }),
  userId: integer("user_id")
    .notNull()
    .references(() => users.userId),
  stationId: bigint("station_id", { mode: "number" })
    .notNull()
    .references(() => weatherStations.stationId),
  alertRuleId: bigint("alert_rule_id", { mode: "number" }).references(
    () => alertRules.alertRuleId,
  ),
});

// USER ROLES
export const userRoles = pgTable(
  "user_roles",
  {
    userId: integer("user_id").references(() => users.userId),
    roleId: integer("role_id").references(() => roles.roleId),
    assignedAt: timestamp("assigned_at", { mode: "date" }).notNull(),
  },
  (table) => [
    primaryKey({ columns: [table.userId, table.roleId] }),
  ],
);
