-- =============================================================
-- 13. REVIEWS
-- =============================================================

CREATE TABLE reviews (
    id          SERIAL PRIMARY KEY,
    user_id     INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    course_id   INT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    title       VARCHAR(255),
    comment     TEXT,
    rating      INT DEFAULT 0 NOT NULL CHECK (rating BETWEEN 1 AND 5),
    verified    BOOLEAN DEFAULT false,
    approved    BOOLEAN DEFAULT false,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (user_id, course_id)
);

CREATE INDEX idx_reviews_user_id   ON reviews(user_id);
CREATE INDEX idx_reviews_course_id ON reviews(course_id);
CREATE INDEX idx_reviews_rating    ON reviews(rating);