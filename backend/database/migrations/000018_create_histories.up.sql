-- =============================================================
-- 18. HISTORIES
-- =============================================================

CREATE TABLE histories (
    id            SERIAL PRIMARY KEY,
    user_id       INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    activity_type activity_type NOT NULL,
    entity_type   entity_type NOT NULL,
    entity_id     INT NOT NULL,
    details       JSONB,
    ip_address    INET,                                    -- CORRECTION : VARCHAR → INET (type natif PostgreSQL)
    user_agent    TEXT,
    created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_histories_user_id       ON histories(user_id);
CREATE INDEX idx_histories_activity_type ON histories(activity_type);
CREATE INDEX idx_histories_entity_type   ON histories(entity_type);
CREATE INDEX idx_histories_entity_id     ON histories(entity_id);
CREATE INDEX idx_histories_created_at    ON histories(created_at);  -- AJOUT : utile pour les audits