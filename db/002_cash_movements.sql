BEGIN;

CREATE TABLE cash_movements (
  id uuid PRIMARY KEY,
  customer_id uuid REFERENCES customers(id),
  kind text NOT NULL CHECK (kind IN ('income', 'expense')),
  amount numeric(12, 2) NOT NULL CHECK (amount > 0),
  occurred_on date NOT NULL,
  description text NOT NULL CHECK (char_length(btrim(description)) BETWEEN 1 AND 180),
  method text NOT NULL CHECK (method IN ('cash', 'transfer', 'card', 'other')),
  created_at timestamptz NOT NULL DEFAULT now(),
  voided_at timestamptz
);

CREATE INDEX cash_movements_date_idx ON cash_movements (occurred_on DESC, created_at DESC);
CREATE INDEX cash_movements_customer_idx ON cash_movements (customer_id);

COMMIT;
