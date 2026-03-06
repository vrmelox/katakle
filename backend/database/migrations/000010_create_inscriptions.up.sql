-- =============================================================
-- 9. INSCRIPTIONS
-- =============================================================

CREATE TABLE inscriptions (
    id               SERIAL PRIMARY KEY,
    user_id          INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    course_id        INT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    inscription_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status           inscription_status NOT NULL DEFAULT 'active',
    progress         DECIMAL(5,2) DEFAULT 0.00 NOT NULL CHECK (progress BETWEEN 0 AND 100),
    created_at       TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at       TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (user_id, course_id)
);

CREATE INDEX idx_inscriptions_user_id   ON inscriptions(user_id);
CREATE INDEX idx_inscriptions_course_id ON inscriptions(course_id);
CREATE INDEX idx_inscriptions_status    ON inscriptions(status);