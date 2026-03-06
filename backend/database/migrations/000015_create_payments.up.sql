-- =============================================================
-- 15. PAYMENTS
--     CORRECTION : subscription_id et course_id sont nullable
--     (un paiement concerne l'un OU l'autre, pas forcément les deux)
--     Contrainte CHECK pour garantir au moins un des deux
-- =============================================================

CREATE TABLE payments (
    id               SERIAL PRIMARY KEY,
    user_id          INT NOT NULL REFERENCES users(id),
    subscription_id  INT REFERENCES subscriptions(id),     -- nullable : paiement d'abonnement
    course_id        INT REFERENCES courses(id),            -- nullable : achat unitaire
    currency         VARCHAR(3) NOT NULL DEFAULT 'XOF',
    transaction_id   VARCHAR(255) UNIQUE,
    metadata         JSONB,
    payment_method   payment_method NOT NULL,
    payment_status   payment_status NOT NULL,
    amount           DECIMAL(10,2) NOT NULL CHECK (amount > 0),
    created_at       TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at       TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    -- Au moins une cible requise
    CONSTRAINT payment_target_required CHECK (
        subscription_id IS NOT NULL OR course_id IS NOT NULL
    )
);

CREATE INDEX idx_payments_user_id        ON payments(user_id);
CREATE INDEX idx_payments_subscription_id ON payments(subscription_id);
CREATE INDEX idx_payments_course_id      ON payments(course_id);
CREATE INDEX idx_payments_payment_method ON payments(payment_method);
CREATE INDEX idx_payments_payment_status ON payments(payment_status);