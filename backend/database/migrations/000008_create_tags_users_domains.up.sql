-- =============================================================
-- 7. COURSES <-> TAGS  |  USERS <-> DOMAINS
-- =============================================================

CREATE TABLE courses_tags (
    id          SERIAL PRIMARY KEY,
    course_id   INT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    tag_id      INT NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (course_id, tag_id)
);

CREATE INDEX idx_courses_tags_course_id ON courses_tags(course_id);
CREATE INDEX idx_courses_tags_tag_id    ON courses_tags(tag_id);

CREATE TABLE users_domains (
    id          SERIAL PRIMARY KEY,
    user_id     INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    domain_id   INT NOT NULL REFERENCES domains(id) ON DELETE CASCADE,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (user_id, domain_id)
);

CREATE INDEX idx_users_domains_user_id   ON users_domains(user_id);
CREATE INDEX idx_users_domains_domain_id ON users_domains(domain_id);