-- =============================================================
-- 5. SUBSCRIPTIONS
-- =============================================================

CREATE TABLE subscriptions (
    id                   SERIAL PRIMARY KEY,
    user_id              INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    subscription_plan_id INT NOT NULL REFERENCES subscriptions_plans(id),
    status               subscription_status NOT NULL DEFAULT 'active',
    start_date           TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    end_date             TIMESTAMP,
    auto_renew           BOOLEAN DEFAULT true,
    -- PAS de payment_id ici : c'est payments qui référence subscriptions
    -- pour l'historique des paiements : SELECT * FROM payments WHERE subscription_id = X
    created_at           TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at           TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_subscriptions_user_id              ON subscriptions(user_id);
CREATE INDEX idx_subscriptions_subscription_plan_id ON subscriptions(subscription_plan_id);
CREATE INDEX idx_subscriptions_status               ON subscriptions(status);
CREATE INDEX idx_subscriptions_auto_renew           ON subscriptions(auto_renew);