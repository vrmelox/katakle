-- =============================================================
-- 1. TYPES ENUM
-- =============================================================

CREATE TYPE user_role               AS ENUM ('learner', 'instructor', 'admin');
CREATE TYPE subscription_plan_type  AS ENUM ('free', 'basic', 'premium', 'school');
CREATE TYPE subscription_status     AS ENUM ('active', 'canceled', 'expired', 'suspended');
CREATE TYPE course_type             AS ENUM ('free', 'premium', 'paid');
CREATE TYPE course_level            AS ENUM ('beginner', 'intermediate', 'advanced');
CREATE TYPE resource_type           AS ENUM ('video', 'document', 'image', 'audio', 'link');
CREATE TYPE exercise_type           AS ENUM ('multiple_choice', 'true_false', 'fill_in_the_blank', 'short_answer', 'long_answer');
CREATE TYPE inscription_status      AS ENUM ('active', 'abandoned', 'completed');
CREATE TYPE progress_status         AS ENUM ('in_progress', 'completed', 'cancelled');
CREATE TYPE session_live_status     AS ENUM ('active', 'planned', 'ended', 'cancelled');
CREATE TYPE payment_status          AS ENUM ('pending', 'completed', 'failed', 'canceled');
CREATE TYPE payment_method          AS ENUM ('credit_card', 'paypal', 'stripe', 'transfer', 'mobile_money');
CREATE TYPE notification_type       AS ENUM ('course', 'chapter', 'sub_chapter', 'resource', 'exercise', 'submission', 'session_live', 'review', 'comment', 'enrollment', 'error', 'message', 'warning');
CREATE TYPE activity_type           AS ENUM ('login', 'logout', 'view_course', 'submit', 'exercise', 'comment');
CREATE TYPE entity_type             AS ENUM ('course', 'chapter', 'sub_chapter', 'resource', 'exercise');
CREATE TYPE commentable_entity      AS ENUM ('course', 'chapter', 'sub_chapter', 'resource', 'exercise');