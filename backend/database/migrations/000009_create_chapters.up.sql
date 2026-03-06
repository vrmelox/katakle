-- =============================================================
-- 8. CHAPTERS → SUB_CHAPTERS → RESOURCES / EXERCISES
--    CORRECTION : suppression des colonnes resources[] (non normalisé)
-- =============================================================

CREATE TABLE chapters (
    id           SERIAL PRIMARY KEY,
    uuid         UUID NOT NULL DEFAULT gen_random_uuid() UNIQUE,  -- exposé dans les URLs
    slug         VARCHAR(255) NOT NULL,                           -- ex: "les-bases"
    course_id    INT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    title        VARCHAR(255) NOT NULL,
    description  TEXT,
    order_number INT NOT NULL,
    created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (course_id, slug)                                      -- unique au sein d'un cours
);

CREATE INDEX idx_chapters_course_id ON chapters(course_id);
CREATE INDEX idx_chapters_uuid      ON chapters(uuid);
CREATE INDEX idx_chapters_slug      ON chapters(course_id, slug);

CREATE TABLE sub_chapters (
    id           SERIAL PRIMARY KEY,
    uuid         UUID NOT NULL DEFAULT gen_random_uuid() UNIQUE,  -- exposé dans les URLs
    slug         VARCHAR(255) NOT NULL,                           -- ex: "variables-et-types"
    chapter_id   INT NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
    title        VARCHAR(255) NOT NULL,
    description  TEXT,
    order_number INT NOT NULL,
    created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (chapter_id, slug)                                     -- unique au sein d'un chapitre
);

CREATE INDEX idx_sub_chapters_chapter_id ON sub_chapters(chapter_id);
CREATE INDEX idx_sub_chapters_uuid       ON sub_chapters(uuid);
CREATE INDEX idx_sub_chapters_slug       ON sub_chapters(chapter_id, slug);

CREATE TABLE resources (
    id              SERIAL PRIMARY KEY,
    sub_chapter_id  INT NOT NULL REFERENCES sub_chapters(id) ON DELETE CASCADE,
    title           VARCHAR(255) NOT NULL,
    description     TEXT,
    url             VARCHAR(255),                          -- AJOUT : lien vers la ressource
    duration        INT,                                   -- en secondes
    type            resource_type NOT NULL DEFAULT 'document',
    order_number    INT NOT NULL,
    mandatory       BOOLEAN NOT NULL DEFAULT false,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_resources_sub_chapter_id ON resources(sub_chapter_id);

CREATE TABLE exercises (
    id              SERIAL PRIMARY KEY,
    sub_chapter_id  INT NOT NULL REFERENCES sub_chapters(id) ON DELETE CASCADE,
    title           VARCHAR(255) NOT NULL,
    description     TEXT,
    type            exercise_type NOT NULL DEFAULT 'multiple_choice',  -- AJOUT
    order_number    INT NOT NULL,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_exercises_sub_chapter_id ON exercises(sub_chapter_id);