CREATE TABLE soft_hill.assistant_exchanges (
  id uuid PRIMARY KEY,
  conversation_id uuid NOT NULL,
  question text NOT NULL,
  answer jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX assistant_exchanges_created_idx ON soft_hill.assistant_exchanges (created_at DESC, id DESC);
