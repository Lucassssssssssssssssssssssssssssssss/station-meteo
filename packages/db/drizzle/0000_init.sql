CREATE TABLE "alert_events" (
	"alert_event_id" bigserial PRIMARY KEY NOT NULL,
	"event_kind" varchar(30) NOT NULL,
	"message" text NOT NULL,
	"triggered_at" timestamp DEFAULT now() NOT NULL,
	"resolved_at" timestamp,
	"acknowledged_at" timestamp,
	"user_id" integer NOT NULL,
	"station_id" bigint NOT NULL,
	"alert_rule_id" bigint
);
--> statement-breakpoint
CREATE TABLE "alert_rules" (
	"alert_rule_id" bigserial PRIMARY KEY NOT NULL,
	"alert_kind" varchar(30) NOT NULL,
	"comparison_operator" varchar(10),
	"threshold_value" double precision,
	"is_enabled" boolean DEFAULT true NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"measurement_type_id" integer,
	"station_id" bigint NOT NULL,
	"user_id" integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE "measurement_types" (
	"measurement_type_id" serial PRIMARY KEY NOT NULL,
	"code" varchar(40) NOT NULL,
	"name" varchar(80) NOT NULL,
	"unit" varchar(20) NOT NULL,
	"description" text,
	CONSTRAINT "measurement_types_code_unique" UNIQUE("code")
);
--> statement-breakpoint
CREATE TABLE "password_reset_tokens" (
	"reset_token_id" bigserial PRIMARY KEY NOT NULL,
	"token_hash" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"expires_at" timestamp NOT NULL,
	"used_at" timestamp,
	"user_id" integer NOT NULL,
	CONSTRAINT "password_reset_tokens_token_hash_unique" UNIQUE("token_hash")
);
--> statement-breakpoint
CREATE TABLE "roles" (
	"role_id" serial PRIMARY KEY NOT NULL,
	"name" varchar(40) NOT NULL,
	"description" text,
	CONSTRAINT "roles_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "station_sensors" (
	"sensor_id" bigserial PRIMARY KEY NOT NULL,
	"name" varchar(100) NOT NULL,
	"manufacturer" varchar(100),
	"model" varchar(100),
	"serial_number" varchar(120),
	"installed_at" timestamp,
	"is_active" boolean DEFAULT true NOT NULL,
	"station_id" bigint NOT NULL,
	CONSTRAINT "station_sensors_serial_number_unique" UNIQUE("serial_number")
);
--> statement-breakpoint
CREATE TABLE "station_user_access" (
	"user_id" integer,
	"station_id" bigint,
	"granted_at" timestamp DEFAULT now() NOT NULL,
	"granted_by_user_id" integer,
	CONSTRAINT "station_user_access_user_id_station_id_pk" PRIMARY KEY("user_id","station_id")
);
--> statement-breakpoint
CREATE TABLE "user_roles" (
	"user_id" integer,
	"role_id" integer,
	"assigned_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "user_roles_user_id_role_id_pk" PRIMARY KEY("user_id","role_id")
);
--> statement-breakpoint
CREATE TABLE "users" (
	"user_id" serial PRIMARY KEY NOT NULL,
	"email" varchar(255) NOT NULL,
	"username" varchar(50) NOT NULL,
	"first_name" varchar(50) NOT NULL,
	"last_name" varchar(50) NOT NULL,
	"password_hash" text NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"last_connection_at" timestamp,
	"encrypted_session_token" text,
	"expires_at" timestamp,
	CONSTRAINT "users_email_unique" UNIQUE("email"),
	CONSTRAINT "users_username_unique" UNIQUE("username")
);
--> statement-breakpoint
CREATE TABLE "weather_measurements" (
	"measurement_id" bigserial PRIMARY KEY NOT NULL,
	"measured_at" timestamp NOT NULL,
	"value_" double precision NOT NULL,
	"received_at" timestamp DEFAULT now() NOT NULL,
	"quality_status" varchar(20) NOT NULL,
	"measurement_type_id" integer NOT NULL,
	"station_id" bigint NOT NULL
);
--> statement-breakpoint
CREATE TABLE "weather_stations" (
	"station_id" bigserial PRIMARY KEY NOT NULL,
	"name" varchar(120) NOT NULL,
	"description" text,
	"station_kind" varchar(20) NOT NULL,
	"visibility" varchar(20) NOT NULL,
	"latitude" numeric(9, 6),
	"longitude" numeric(9, 6),
	"location_label" varchar(200),
	"status" varchar(20) NOT NULL,
	"mqtt_topic" varchar(255),
	"last_seen_at" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	"owner_user_id" integer NOT NULL,
	CONSTRAINT "weather_stations_mqtt_topic_unique" UNIQUE("mqtt_topic")
);
--> statement-breakpoint
ALTER TABLE "alert_events" ADD CONSTRAINT "alert_events_user_id_users_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("user_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "alert_events" ADD CONSTRAINT "alert_events_station_id_weather_stations_station_id_fk" FOREIGN KEY ("station_id") REFERENCES "public"."weather_stations"("station_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "alert_events" ADD CONSTRAINT "alert_events_alert_rule_id_alert_rules_alert_rule_id_fk" FOREIGN KEY ("alert_rule_id") REFERENCES "public"."alert_rules"("alert_rule_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "alert_rules" ADD CONSTRAINT "alert_rules_measurement_type_id_measurement_types_measurement_type_id_fk" FOREIGN KEY ("measurement_type_id") REFERENCES "public"."measurement_types"("measurement_type_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "alert_rules" ADD CONSTRAINT "alert_rules_station_id_weather_stations_station_id_fk" FOREIGN KEY ("station_id") REFERENCES "public"."weather_stations"("station_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "alert_rules" ADD CONSTRAINT "alert_rules_user_id_users_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("user_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "password_reset_tokens" ADD CONSTRAINT "password_reset_tokens_user_id_users_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("user_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "station_sensors" ADD CONSTRAINT "station_sensors_station_id_weather_stations_station_id_fk" FOREIGN KEY ("station_id") REFERENCES "public"."weather_stations"("station_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "station_user_access" ADD CONSTRAINT "station_user_access_user_id_users_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("user_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "station_user_access" ADD CONSTRAINT "station_user_access_station_id_weather_stations_station_id_fk" FOREIGN KEY ("station_id") REFERENCES "public"."weather_stations"("station_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "station_user_access" ADD CONSTRAINT "station_user_access_granted_by_user_id_users_user_id_fk" FOREIGN KEY ("granted_by_user_id") REFERENCES "public"."users"("user_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_roles" ADD CONSTRAINT "user_roles_user_id_users_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("user_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_roles" ADD CONSTRAINT "user_roles_role_id_roles_role_id_fk" FOREIGN KEY ("role_id") REFERENCES "public"."roles"("role_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "weather_measurements" ADD CONSTRAINT "weather_measurements_measurement_type_id_measurement_types_measurement_type_id_fk" FOREIGN KEY ("measurement_type_id") REFERENCES "public"."measurement_types"("measurement_type_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "weather_measurements" ADD CONSTRAINT "weather_measurements_station_id_weather_stations_station_id_fk" FOREIGN KEY ("station_id") REFERENCES "public"."weather_stations"("station_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "weather_stations" ADD CONSTRAINT "weather_stations_owner_user_id_users_user_id_fk" FOREIGN KEY ("owner_user_id") REFERENCES "public"."users"("user_id") ON DELETE no action ON UPDATE no action;