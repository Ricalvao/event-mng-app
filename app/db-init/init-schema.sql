CREATE TABLE IF NOT EXISTS members (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  nickname TEXT NOT NULL,
  display_name TEXT,
  instrument TEXT,
  voice TEXT,
  hierarchy TEXT CHECK (hierarchy IN ('caloiro', 'veterano', 'anciao')) NOT NULL,
  phone TEXT,
  email TEXT,
  date_of_birth DATE,
  date_of_entry DATE
);

CREATE TABLE IF NOT EXISTS events (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  location TEXT,
  type TEXT CHECK (type IN ('festival', 'interno', 'pago', 'tecnico', 'outro', 'externo')) NOT NULL,
  start_timestamp TIMESTAMP NOT NULL,
  end_timestamp TIMESTAMP,
  all_day BOOLEAN DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS answers (
  event_id INTEGER REFERENCES events(id) ON DELETE CASCADE,
  member_id INTEGER REFERENCES members(id) ON DELETE CASCADE,
  response TEXT CHECK (response IN ('yes', 'no', 'epn', 'eps')),
  comment TEXT,
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (event_id, member_id)
);

CREATE INDEX IF NOT EXISTS idx_answers_event_id ON answers (event_id);
