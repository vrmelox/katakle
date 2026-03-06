-- =============================================================
-- 6. COURSES
-- =============================================================

CREATE TABLE courses (
    id              SERIAL PRIMARY KEY,
    uuid            UUID NOT NULL DEFAULT gen_random_uuid() UNIQUE,   -- exposé dans les URLs
    slug            VARCHAR(255) NOT NULL UNIQUE,                     -- ex: "introduction-au-python"
    title           VARCHAR(255) NOT NULL,
    description     TEXT,
    instructor_id   INT NOT NULL REFERENCES users(id),
    domain_id       INT NOT NULL REFERENCES domains(id),
    cover_image     TEXT,
    cover_video     TEXT,
    type            course_type NOT NULL DEFAULT 'premium',
    level           course_level NOT NULL DEFAULT 'beginner',
    price           DECIMAL(10,2) NOT NULL DEFAULT 0,
    discount_price  DECIMAL(10,2) NOT NULL DEFAULT 0,
    published       BOOLEAN NOT NULL DEFAULT false,
    what_you_will_learn JSONB,
    prerequisites   JSONB,
    audiences       JSONB,
    materials       JSONB,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_courses_title         ON courses(title);
CREATE INDEX idx_courses_slug          ON courses(slug);
CREATE INDEX idx_courses_instructor_id ON courses(instructor_id);
CREATE INDEX idx_courses_domain_id     ON courses(domain_id);
CREATE INDEX idx_courses_type          ON courses(type);
CREATE INDEX idx_courses_published     ON courses(published);