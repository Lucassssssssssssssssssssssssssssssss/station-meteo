import {
  pgTable,
  integer,
  bigserial,
  bigint,
  varchar,
  text,
  boolean,
  timestamp,
  doublePrecision,
} from "drizzle-orm/pg-core";
import { users } from "./auth";
import { weatherStations } from "./stations";
import { measurementTypes } from "./telemetry";

// ALERT RULES
export const alertRules = pgTable("alert_rules", {
  alertRuleId: bigserial("alert_rule_id", { mode: "number" }).primaryKey(),
  alertKind: varchar("alert_kind", { length: 30 }).notNull(),
  comparisonOperator: varchar("comparison_operator", { length: 10 }),
  thresholdValue: doublePrecision("threshold_value"),
  isEnabled: boolean("is_enabled").notNull().default(true),
  createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
  measurementTypeId: integer("measurement_type_id").references(
    () => measurementTypes.measurementTypeId,
    { onDelete: "restrict" },
  ),
  stationId: bigint("station_id", { mode: "number" })
    .notNull()
    .references(() => weatherStations.stationId, { onDelete: "cascade" }),
  userId: integer("user_id")
    .notNull()
    .references(() => users.userId, { onDelete: "cascade" }),
});

// ALERT EVENTS
export const alertEvents = pgTable("alert_events", {
  alertEventId: bigserial("alert_event_id", { mode: "number" }).primaryKey(),
  eventKind: varchar("event_kind", { length: 30 }).notNull(),
  message: text("message").notNull(),
  triggeredAt: timestamp("triggered_at", { mode: "date" }).notNull().defaultNow(),
  resolvedAt: timestamp("resolved_at", { mode: "date" }),
  acknowledgedAt: timestamp("acknowledged_at", { mode: "date" }),
  userId: integer("user_id")
    .notNull()
    .references(() => users.userId, { onDelete: "cascade" }),
  stationId: bigint("station_id", { mode: "number" })
    .notNull()
    .references(() => weatherStations.stationId, { onDelete: "cascade" }),
  alertRuleId: bigint("alert_rule_id", { mode: "number" }).references(
    () => alertRules.alertRuleId,
    { onDelete: "set null" },
  ),
});

// INFERRED TYPES
export type AlertRule = typeof alertRules.$inferSelect;
export type NewAlertRule = typeof alertRules.$inferInsert;

export type AlertEvent = typeof alertEvents.$inferSelect;
export type NewAlertEvent = typeof alertEvents.$inferInsert;