-- =============================================================
-- 17. NOTIFICATIONS
-- =============================================================

CREATE TABLE notifications (
    id          SERIAL PRIMARY KEY,
    user_id     INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title       VARCHAR(255) NOT NULL,
    type        notification_type NOT NULL,
    content     TEXT NOT NULL,
    url         VARCHAR(255),
    is_read     BOOLEAN DEFAULT false,
    data        JSONB,                                     -- CORRECTION : JSON → JSONB
    read_at     TIMESTAMP,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_type    ON notifications(type);
CREATE INDEX idx_notifications_is_read ON notifications(is_read);