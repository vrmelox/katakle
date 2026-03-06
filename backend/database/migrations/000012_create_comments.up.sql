-- =============================================================
-- 12. COMMENTS — APPROCHE POLYMORPHIQUE CORRIGÉE
--     CORRECTION : plus de multi-NOT NULL absurde,
--     contrainte CHECK garantit exactement 1 cible
-- =============================================================

CREATE TABLE comments (
    id              SERIAL PRIMARY KEY,
    user_id         INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    parent_id       INT REFERENCES comments(id) ON DELETE CASCADE,  -- pour les réponses imbriquées

    -- Une seule de ces colonnes doit être renseignée
    course_id       INT REFERENCES courses(id) ON DELETE CASCADE,
    chapter_id      INT REFERENCES chapters(id) ON DELETE CASCADE,
    sub_chapter_id  INT REFERENCES sub_chapters(id) ON DELETE CASCADE,
    resource_id     INT REFERENCES resources(id) ON DELETE CASCADE,
    exercise_id     INT REFERENCES exercises(id) ON DELETE CASCADE,

    content         TEXT NOT NULL,
    active          BOOLEAN DEFAULT true,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT one_target_only CHECK (
        (
            (course_id IS NOT NULL)::int +
            (chapter_id IS NOT NULL)::int +
            (sub_chapter_id IS NOT NULL)::int +
            (resource_id IS NOT NULL)::int +
            (exercise_id IS NOT NULL)::int
        ) = 1
    )
);

CREATE INDEX idx_comments_user_id       ON comments(user_id);
CREATE INDEX idx_comments_parent_id     ON comments(parent_id);
CREATE INDEX idx_comments_course_id     ON comments(course_id);
CREATE INDEX idx_comments_chapter_id    ON comments(chapter_id);
CREATE INDEX idx_comments_sub_chapter_id ON comments(sub_chapter_id);
CREATE INDEX idx_comments_resource_id   ON comments(resource_id);
CREATE INDEX idx_comments_exercise_id   ON comments(exercise_id);