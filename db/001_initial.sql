BEGIN;

CREATE TABLE customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  address text NOT NULL DEFAULT '',
  device text NOT NULL,
  installed_on date NOT NULL,
  last_service_on date,
  due_on date GENERATED ALWAYS AS (
    (coalesce(last_service_on, installed_on) + interval '6 months')::date
  ) STORED
);

CREATE INDEX customers_due_on_idx ON customers (due_on);

CREATE TABLE filter_changes (
  customer_id uuid NOT NULL REFERENCES customers(id),
  changed_on date NOT NULL,
  PRIMARY KEY (customer_id, changed_on)
);

CREATE TABLE filter_reminders (
  customer_id uuid NOT NULL REFERENCES customers(id),
  due_on date NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (customer_id, due_on)
);

COMMIT;
