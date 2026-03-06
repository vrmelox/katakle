-- =============================================================
-- 14. SESSION LIVES
-- =============================================================

CREATE TABLE session_lives (
    id              SERIAL PRIMARY KEY,
    course_id       INT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    instructor_id   INT NOT NULL REFERENCES users(id),
    title           VARCHAR(255) NOT NULL,
    description     TEXT,
    start_date      TIMESTAMP NOT NULL,
    end_date        TIMESTAMP NOT NULL,
    session_live_url VARCHAR(255) NOT NULL,
    recording_url   VARCHAR(255),
    status          session_live_status NOT NULL DEFAULT 'planned',
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT valid_dates CHECK (end_date > start_date)   -- AJOUT
);

CREATE INDEX idx_session_lives_course_id     ON session_lives(course_id);
CREATE INDEX idx_session_lives_instructor_id ON session_lives(instructor_id);
CREATE INDEX idx_session_lives_status        ON session_lives(status);