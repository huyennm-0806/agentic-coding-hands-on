-- ==========================================
-- SAA 2025 Database Schema - Full init migration
-- ==========================================

-- Departments (must be created before users due to FK)
CREATE TABLE departments (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR NOT NULL UNIQUE,
    slug VARCHAR NOT NULL UNIQUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Users
CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    google_id VARCHAR NOT NULL UNIQUE,
    email VARCHAR NOT NULL UNIQUE,
    name VARCHAR NOT NULL,
    avatar_url VARCHAR,
    department_id BIGINT REFERENCES departments(id),
    role VARCHAR NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
    language_preference VARCHAR NOT NULL DEFAULT 'vi' CHECK (language_preference IN ('vi', 'en')),
    asterisk_count INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_google_id ON users(google_id);
CREATE INDEX idx_users_department_id ON users(department_id);
CREATE INDEX idx_users_name ON users(name);

-- Event Configuration
CREATE TABLE event_config (
    id BIGSERIAL PRIMARY KEY,
    event_start_at TIMESTAMPTZ NOT NULL,
    event_date VARCHAR,
    event_time VARCHAR,
    event_venue VARCHAR,
    livestream_note VARCHAR,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Award Categories
CREATE TABLE award_categories (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR NOT NULL,
    slug VARCHAR NOT NULL UNIQUE,
    description TEXT,
    quantity INT NOT NULL DEFAULT 1,
    quantity_unit VARCHAR NOT NULL DEFAULT 'individual' CHECK (quantity_unit IN ('individual', 'team')),
    prize_value DECIMAL(12, 0),
    prize_value_team DECIMAL(12, 0),
    image_url VARCHAR,
    sort_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_award_categories_slug ON award_categories(slug);
CREATE INDEX idx_award_categories_sort_order ON award_categories(sort_order);

-- Kudos (with title column for Danh hieu)
CREATE TABLE kudos (
    id BIGSERIAL PRIMARY KEY,
    sender_id BIGINT NOT NULL REFERENCES users(id),
    receiver_id BIGINT NOT NULL REFERENCES users(id),
    title VARCHAR(100) NOT NULL DEFAULT '',
    content TEXT NOT NULL,
    is_anonymous BOOLEAN NOT NULL DEFAULT false,
    anonymous_name VARCHAR,
    heart_count INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at TIMESTAMPTZ
);

CREATE INDEX idx_kudos_created_at ON kudos(created_at DESC);
CREATE INDEX idx_kudos_sender_id ON kudos(sender_id);
CREATE INDEX idx_kudos_receiver_id ON kudos(receiver_id);
CREATE INDEX idx_kudos_heart_count ON kudos(heart_count DESC);
CREATE INDEX idx_kudos_deleted_at ON kudos(deleted_at) WHERE deleted_at IS NULL;

-- Hashtags
CREATE TABLE hashtags (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR NOT NULL UNIQUE,
    slug VARCHAR NOT NULL UNIQUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE kudo_hashtags (
    id BIGSERIAL PRIMARY KEY,
    kudo_id BIGINT NOT NULL REFERENCES kudos(id) ON DELETE CASCADE,
    hashtag_id BIGINT NOT NULL REFERENCES hashtags(id),
    UNIQUE (kudo_id, hashtag_id)
);

CREATE INDEX idx_kudo_hashtags_kudo_id ON kudo_hashtags(kudo_id);
CREATE INDEX idx_kudo_hashtags_hashtag_id ON kudo_hashtags(hashtag_id);

-- Kudo Images
CREATE TABLE kudo_images (
    id BIGSERIAL PRIMARY KEY,
    kudo_id BIGINT NOT NULL REFERENCES kudos(id) ON DELETE CASCADE,
    image_url VARCHAR NOT NULL,
    sort_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_kudo_images_kudo_id ON kudo_images(kudo_id);

-- Kudo Hearts
CREATE TABLE kudo_hearts (
    id BIGSERIAL PRIMARY KEY,
    kudo_id BIGINT NOT NULL REFERENCES kudos(id) ON DELETE CASCADE,
    user_id BIGINT NOT NULL REFERENCES users(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (kudo_id, user_id)
);

CREATE INDEX idx_kudo_hearts_kudo_id ON kudo_hearts(kudo_id);
CREATE INDEX idx_kudo_hearts_user_id ON kudo_hearts(user_id);

-- Badges
CREATE TABLE badges (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR NOT NULL UNIQUE,
    slug VARCHAR NOT NULL UNIQUE,
    description TEXT,
    image_url VARCHAR,
    probability DECIMAL(5, 2) NOT NULL CHECK (probability >= 0 AND probability <= 100),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- User Badges
CREATE TABLE user_badges (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id),
    badge_id BIGINT NOT NULL REFERENCES badges(id),
    opened_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_user_badges_user_id ON user_badges(user_id);
CREATE INDEX idx_user_badges_opened_at ON user_badges(opened_at DESC);

-- Secret Boxes
CREATE TABLE secret_boxes (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id),
    source VARCHAR NOT NULL CHECK (source IN ('kudo_received', 'kudo_sent', 'bonus')),
    source_kudo_id BIGINT REFERENCES kudos(id),
    is_opened BOOLEAN NOT NULL DEFAULT false,
    opened_at TIMESTAMPTZ,
    badge_id BIGINT REFERENCES badges(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_secret_boxes_user_id ON secret_boxes(user_id);
CREATE INDEX idx_secret_boxes_unopened ON secret_boxes(user_id, is_opened) WHERE is_opened = false;

-- Notifications
CREATE TABLE notifications (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id),
    type VARCHAR NOT NULL CHECK (type IN ('kudo_received', 'heart_received', 'secret_box', 'system')),
    title VARCHAR NOT NULL,
    body TEXT,
    reference_type VARCHAR,
    reference_id BIGINT,
    is_read BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_unread ON notifications(user_id, is_read) WHERE is_read = false;
CREATE INDEX idx_notifications_created_at ON notifications(user_id, created_at DESC);

-- ==========================================
-- SEED DATA
-- ==========================================

INSERT INTO badges (name, slug, description, image_url, probability) VALUES
    ('Stay Gold', 'stay-gold', 'Huy hieu Stay Gold', NULL, 30.00),
    ('Flow to Horizon', 'flow-to-horizon', 'Huy hieu Flow to Horizon', NULL, 25.00),
    ('Beyond the Boundary', 'beyond-the-boundary', 'Huy hieu Beyond the Boundary', NULL, 10.00),
    ('Root Further', 'root-further', 'Huy hieu Root Further', NULL, 5.00),
    ('Touch of Light', 'touch-of-light', 'Huy hieu Touch of Light', NULL, 20.00),
    ('Revival', 'revival', 'Huy hieu Revival', NULL, 10.00);

INSERT INTO award_categories (name, slug, description, quantity, quantity_unit, prize_value, sort_order) VALUES
    ('Top Talent', 'top-talent', 'Vinh danh top ca nhan xuat sac', 10, 'individual', 7000000, 1),
    ('Top Project', 'top-project', NULL, 2, 'team', 15000000, 2),
    ('Top Project Leader', 'top-project-leader', NULL, 3, 'individual', 7000000, 3),
    ('Best Manager', 'best-manager', NULL, 1, 'individual', 10000000, 4),
    ('Signature 2025 - Creator', 'signature-2025-creator', NULL, 1, 'individual', 5000000, 5),
    ('MVP (Most Valuable Person)', 'mvp', NULL, 1, 'individual', 15000000, 6);

-- Hashtags (8 predefined items for Kudo form)
INSERT INTO hashtags (id, name, slug) VALUES
    (1, '#High-performing', 'high-performing'),
    (2, '#BE PROFESSIONAL', 'be-professional'),
    (3, '#BE OPTIMISTIC', 'be-optimistic'),
    (4, '#BE A TEAM', 'be-a-team'),
    (5, '#THINK OUTSIDE THE BOX', 'think-outside-the-box'),
    (6, '#GET RISKY', 'get-risky'),
    (7, '#GO FAST', 'go-fast'),
    (8, '#WASSHOI', 'wasshoi');
