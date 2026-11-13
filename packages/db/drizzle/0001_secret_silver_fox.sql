ALTER TABLE "alert_events" DROP CONSTRAINT "alert_events_user_id_users_user_id_fk";
--> statement-breakpoint
ALTER TABLE "alert_events" DROP CONSTRAINT "alert_events_station_id_weather_stations_station_id_fk";
--> statement-breakpoint
ALTER TABLE "alert_events" DROP CONSTRAINT "alert_events_alert_rule_id_alert_rules_alert_rule_id_fk";
--> statement-breakpoint
ALTER TABLE "alert_rules" DROP CONSTRAINT "alert_rules_measurement_type_id_measurement_types_measurement_type_id_fk";
--> statement-breakpoint
ALTER TABLE "alert_rules" DROP CONSTRAINT "alert_rules_station_id_weather_stations_station_id_fk";
--> statement-breakpoint
ALTER TABLE "alert_rules" DROP CONSTRAINT "alert_rules_user_id_users_user_id_fk";
--> statement-breakpoint
ALTER TABLE "password_reset_tokens" DROP CONSTRAINT "password_reset_tokens_user_id_users_user_id_fk";
--> statement-breakpoint
ALTER TABLE "station_sensors" DROP CONSTRAINT "station_sensors_station_id_weather_stations_station_id_fk";
--> statement-breakpoint
ALTER TABLE "station_user_access" DROP CONSTRAINT "station_user_access_user_id_users_user_id_fk";
--> statement-breakpoint
ALTER TABLE "station_user_access" DROP CONSTRAINT "station_user_access_station_id_weather_stations_station_id_fk";
--> statement-breakpoint
ALTER TABLE "station_user_access" DROP CONSTRAINT "station_user_access_granted_by_user_id_users_user_id_fk";
--> statement-breakpoint
ALTER TABLE "user_roles" DROP CONSTRAINT "user_roles_user_id_users_user_id_fk";
--> statement-breakpoint
ALTER TABLE "user_roles" DROP CONSTRAINT "user_roles_role_id_roles_role_id_fk";
--> statement-breakpoint
ALTER TABLE "weather_measurements" DROP CONSTRAINT "weather_measurements_measurement_type_id_measurement_types_measurement_type_id_fk";
--> statement-breakpoint
ALTER TABLE "weather_measurements" DROP CONSTRAINT "weather_measurements_station_id_weather_stations_station_id_fk";
--> statement-breakpoint
ALTER TABLE "weather_stations" DROP CONSTRAINT "weather_stations_owner_user_id_users_user_id_fk";
--> statement-breakpoint
ALTER TABLE "station_user_access" ALTER COLUMN "user_id" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "station_user_access" ALTER COLUMN "station_id" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "user_roles" ALTER COLUMN "user_id" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "user_roles" ALTER COLUMN "role_id" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "weather_measurements" ALTER COLUMN "quality_status" SET DEFAULT 'VALID';--> statement-breakpoint
ALTER TABLE "alert_events" ADD CONSTRAINT "alert_events_user_id_users_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("user_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "alert_events" ADD CONSTRAINT "alert_events_station_id_weather_stations_station_id_fk" FOREIGN KEY ("station_id") REFERENCES "public"."weather_stations"("station_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "alert_events" ADD CONSTRAINT "alert_events_alert_rule_id_alert_rules_alert_rule_id_fk" FOREIGN KEY ("alert_rule_id") REFERENCES "public"."alert_rules"("alert_rule_id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "alert_rules" ADD CONSTRAINT "alert_rules_measurement_type_id_measurement_types_measurement_type_id_fk" FOREIGN KEY ("measurement_type_id") REFERENCES "public"."measurement_types"("measurement_type_id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "alert_rules" ADD CONSTRAINT "alert_rules_station_id_weather_stations_station_id_fk" FOREIGN KEY ("station_id") REFERENCES "public"."weather_stations"("station_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "alert_rules" ADD CONSTRAINT "alert_rules_user_id_users_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("user_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "password_reset_tokens" ADD CONSTRAINT "password_reset_tokens_user_id_users_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("user_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "station_sensors" ADD CONSTRAINT "station_sensors_station_id_weather_stations_station_id_fk" FOREIGN KEY ("station_id") REFERENCES "public"."weather_stations"("station_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "station_user_access" ADD CONSTRAINT "station_user_access_user_id_users_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("user_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "station_user_access" ADD CONSTRAINT "station_user_access_station_id_weather_stations_station_id_fk" FOREIGN KEY ("station_id") REFERENCES "public"."weather_stations"("station_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "station_user_access" ADD CONSTRAINT "station_user_access_granted_by_user_id_users_user_id_fk" FOREIGN KEY ("granted_by_user_id") REFERENCES "public"."users"("user_id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_roles" ADD CONSTRAINT "user_roles_user_id_users_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("user_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_roles" ADD CONSTRAINT "user_roles_role_id_roles_role_id_fk" FOREIGN KEY ("role_id") REFERENCES "public"."roles"("role_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "weather_measurements" ADD CONSTRAINT "weather_measurements_measurement_type_id_measurement_types_measurement_type_id_fk" FOREIGN KEY ("measurement_type_id") REFERENCES "public"."measurement_types"("measurement_type_id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "weather_measurements" ADD CONSTRAINT "weather_measurements_station_id_weather_stations_station_id_fk" FOREIGN KEY ("station_id") REFERENCES "public"."weather_stations"("station_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "weather_stations" ADD CONSTRAINT "weather_stations_owner_user_id_users_user_id_fk" FOREIGN KEY ("owner_user_id") REFERENCES "public"."users"("user_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "uq_station_type_measured_at" ON "weather_measurements" USING btree ("station_id","measurement_type_id","measured_at");