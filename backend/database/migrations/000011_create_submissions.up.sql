-- =============================================================
-- 11. SUBMISSIONS
-- =============================================================

CREATE TABLE submissions (
    id              SERIAL PRIMARY KEY,
    exercise_id     INT NOT NULL REFERENCES exercises(id) ON DELETE CASCADE,
    user_id         INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    description     TEXT,
    score           INT NOT NULL CHECK (score >= 0),
    submission_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_submissions_exercise_id ON submissions(exercise_id);
CREATE INDEX idx_submissions_user_id     ON submissions(user_id);