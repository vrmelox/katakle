-- =============================================================
-- 4. SUBSCRIPTION PLANS
-- =============================================================

CREATE TABLE subscriptions_plans (
    id          SERIAL PRIMARY KEY,
    name        VARCHAR(255) NOT NULL,
    type        subscription_plan_type NOT NULL,
    price       DECIMAL(10,2) NOT NULL,
    currency    VARCHAR(3) NOT NULL DEFAULT 'XOF',
    duration    INT NOT NULL,                              -- en jours
    max_courses INT NOT NULL,
    active      BOOLEAN DEFAULT true,
    description TEXT,
    features    JSONB,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_subscriptions_plans_type   ON subscriptions_plans(type);
CREATE INDEX idx_subscriptions_plans_active ON subscriptions_plans(active);