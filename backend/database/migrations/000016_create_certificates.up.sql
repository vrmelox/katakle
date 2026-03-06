-- =============================================================
-- 21. CERTIFICATES
-- =============================================================

CREATE TABLE certificates (
    id                 SERIAL PRIMARY KEY,
    user_id            INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    course_id          INT NOT NULL REFERENCES courses(id),
    certificate_number VARCHAR(255) NOT NULL UNIQUE,
    certificate_url    VARCHAR(255) NOT NULL,
    final_score        INT NOT NULL CHECK (final_score BETWEEN 0 AND 100),
    verified           BOOLEAN DEFAULT false,
    created_at         TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at         TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (user_id, course_id)
);

CREATE INDEX idx_certificates_user_id   ON certificates(user_id);
CREATE INDEX idx_certificates_course_id ON certificates(course_id);
