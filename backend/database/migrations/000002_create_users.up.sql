-- =============================================================
-- 2. USERS
-- =============================================================

CREATE TABLE users (
    id              SERIAL PRIMARY KEY,
    uuid            UUID NOT NULL DEFAULT gen_random_uuid() UNIQUE,  -- exposé dans les URLs
    first_name      VARCHAR(255) NOT NULL,
    last_name       VARCHAR(255) NOT NULL,
    username        VARCHAR(255) NOT NULL UNIQUE,
    email           VARCHAR(255) NOT NULL UNIQUE,
    password        VARCHAR(255) NOT NULL,
    role            user_role NOT NULL DEFAULT 'learner',
    birth_date      DATE,
    country         VARCHAR(255),
    city            VARCHAR(255),
    phone           VARCHAR(255),
    avatar          VARCHAR(255),
    formula         subscription_plan_type NOT NULL DEFAULT 'free',
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email    ON users(email);
CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_users_uuid     ON users(uuid);
CREATE INDEX idx_users_role     ON users(role);