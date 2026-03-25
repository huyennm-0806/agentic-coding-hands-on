-- ==========================================
-- Dev Seed: Kudos & Secret Boxes for Huyen Nguyen My (ID=26)
-- ==========================================

-- Insert 20 kudos from various senders to Huyen (receiver_id=26)
INSERT INTO kudos (sender_id, receiver_id, title, content, heart_count, created_at) VALUES
    (1,  26, 'Rising Hero',  '<p>Cảm ơn Huyền đã hỗ trợ team vượt qua sprint cực kỳ khó khăn tuần vừa rồi! Mọi người trong team đều cảm nhận được sự nhiệt tình và cẩn thận của bạn. 🙏</p>', 15, NOW() - INTERVAL '1 day'),
    (2,  26, 'Legend Hero',  '<p>Huyền ơi, bạn đã làm cho deadline tưởng chừng không thể thành có thể. Review code của bạn luôn rất chi tiết và giúp team tránh được rất nhiều bug production!</p>', 42, NOW() - INTERVAL '2 days'),
    (3,  26, 'Super Hero',   '<p>Cảm ơn Huyền đã <strong>kiên nhẫn</strong> hướng dẫn mình những phần khó trong dự án. Sự chuyên nghiệp của bạn thực sự truyền cảm hứng!</p>', 28, NOW() - INTERVAL '3 days'),
    (4,  26, 'Rising Hero',  '<p>Bạn đã xử lý bug critical trong đêm và deploy kịp trước khi khách hàng họp sáng. Không có bạn team chắc không biết làm gì! Cảm ơn rất nhiều 💪</p>', 10, NOW() - INTERVAL '4 days'),
    (5,  26, 'New Hero',     '<p>Huyền luôn sẵn sàng giúp đỡ bất kể lúc nào. Tuần này bạn đã support mình hơn 3 tiếng để fix bug đó. Rất biết ơn!</p>', 7, NOW() - INTERVAL '5 days'),
    (6,  26, 'Legend Hero',  '<p>Presentation của Huyền trong buổi demo hôm qua rất xuất sắc! Khách hàng rất ấn tượng và chúng ta đã chốt được dự án tiếp theo nhờ vậy 🎉</p>', 55, NOW() - INTERVAL '6 days'),
    (7,  26, 'Super Hero',   '<p>Cảm ơn Huyền đã review và optimize lại toàn bộ UI components. Tốc độ trang web bây giờ nhanh hơn 40%, khách hàng phấn khởi lắm!</p>', 33, NOW() - INTERVAL '7 days'),
    (8,  26, 'Rising Hero',  '<p>Huyền là người mình luôn có thể tin tưởng khi gặp vấn đề khó. Cảm ơn bạn vì sự tận tâm và tinh thần teamwork tuyệt vời! ❤️</p>', 19, NOW() - INTERVAL '8 days'),
    (9,  26, 'New Hero',     '<p>Bạn đã tự học framework mới trong vòng 1 tuần để hoàn thành task đúng deadline. Sự cầu tiến của bạn thực sự đáng ngưỡng mộ!</p>', 8, NOW() - INTERVAL '9 days'),
    (10, 26, 'Legend Hero',  '<p>Cảm ơn Huyền vì những ý tưởng sáng tạo trong buổi brainstorm hôm qua. Solution của bạn đã giúp tiết kiệm hơn 2 tuần development time! 🚀</p>', 47, NOW() - INTERVAL '10 days'),
    (11, 26, 'Super Hero',   '<p>Huyền đã mentoring mình từ những ngày đầu vào team. Bây giờ nhìn lại mình đã tiến bộ rất nhiều, tất cả nhờ sự hướng dẫn tận tình của bạn!</p>', 22, NOW() - INTERVAL '11 days'),
    (12, 26, 'Rising Hero',  '<p>Cảm ơn bạn đã viết documentation rất chi tiết cho module mới. Cả team onboard nhanh hơn rất nhiều nhờ vậy. Bạn thật sự thoughtful! ✨</p>', 14, NOW() - INTERVAL '12 days'),
    (13, 26, 'New Hero',     '<p>Huyền đã đứng ra handle khủng hoảng lúc 11 giờ đêm khi server down. Nhờ bạn mà chúng ta tránh được sự cố kéo dài ảnh hưởng đến người dùng!</p>', 9, NOW() - INTERVAL '13 days'),
    (14, 26, 'Legend Hero',  '<p>Bạn luôn bring positive energy cho team dù áp lực công việc rất cao. Tinh thần của bạn giúp cả team giữ được motivation qua những giai đoạn khó khăn nhất 🌟</p>', 61, NOW() - INTERVAL '14 days'),
    (15, 26, 'Super Hero',   '<p>Cảm ơn Huyền đã proactively identify và fix security vulnerability trước khi release. Bạn đã bảo vệ data của hàng nghìn user một cách thầm lặng!</p>', 38, NOW() - INTERVAL '15 days'),
    (16, 26, 'Rising Hero',  '<p>Huyền đã tự nguyện take on thêm tasks khi teammate bị ốm để đảm bảo sprint không bị delay. Tinh thần cộng đồng của bạn đáng được ghi nhận!</p>', 11, NOW() - INTERVAL '16 days'),
    (17, 26, 'New Hero',     '<p>Cảm ơn bạn vì những buổi sharing kiến thức cuối tuần. Mình học được rất nhiều từ experience của bạn và cảm thấy tự tin hơn nhiều!</p>', 6, NOW() - INTERVAL '17 days'),
    (18, 26, 'Legend Hero',  '<p>Huyền đã refactor codebase cũ một cách methodical và không làm break bất kỳ feature nào. Technical skill của bạn ở tầm cao! 🏆</p>', 73, NOW() - INTERVAL '18 days'),
    (19, 26, 'Super Hero',   '<p>Cảm ơn Huyền đã always be the bridge giữa team tech và team business. Nhờ bạn mà communication trong dự án smooth hơn rất nhiều!</p>', 29, NOW() - INTERVAL '19 days'),
    (20, 26, 'Rising Hero',  '<p>Bạn đã deliver feature phức tạp nhất trong sprint này với zero bugs. QA pass 100% test case lần đầu tiên! Truly impressive! 🎯</p>', 16, NOW() - INTERVAL '20 days')
ON CONFLICT DO NOTHING;

-- ==========================================
-- Link kudos to hashtags
-- ==========================================
DO $$
DECLARE
    v_kudo_id BIGINT;
    v_kudo_ids BIGINT[];
    i INT;
BEGIN
    -- Collect the IDs of kudos we just inserted (receiver_id=26, ordered by created_at DESC)
    SELECT array_agg(id ORDER BY created_at DESC)
    INTO v_kudo_ids
    FROM kudos
    WHERE receiver_id = 26
    LIMIT 20;

    -- Assign hashtags in rotation across the 8 available hashtags
    FOR i IN 1..array_length(v_kudo_ids, 1) LOOP
        v_kudo_id := v_kudo_ids[i];
        -- Primary hashtag (cycling through 1-8)
        INSERT INTO kudo_hashtags (kudo_id, hashtag_id)
        VALUES (v_kudo_id, ((i - 1) % 8) + 1)
        ON CONFLICT DO NOTHING;
        -- Secondary hashtag (offset by 3)
        INSERT INTO kudo_hashtags (kudo_id, hashtag_id)
        VALUES (v_kudo_id, ((i + 2) % 8) + 1)
        ON CONFLICT DO NOTHING;
    END LOOP;
END $$;

-- ==========================================
-- Create Secret Boxes for Huyen (user_id=26)
-- One secret box per kudo received; some already opened
-- ==========================================
DO $$
DECLARE
    v_kudo RECORD;
    v_box_count INT := 0;
    v_badge_ids BIGINT[];
BEGIN
    SELECT array_agg(id) INTO v_badge_ids FROM badges;

    FOR v_kudo IN
        SELECT id, created_at FROM kudos WHERE receiver_id = 26 ORDER BY created_at DESC
    LOOP
        v_box_count := v_box_count + 1;

        IF v_box_count <= 5 THEN
            -- First 5: already opened with a badge
            INSERT INTO secret_boxes (user_id, source, source_kudo_id, is_opened, opened_at, badge_id, created_at)
            VALUES (
                26,
                'kudo_received',
                v_kudo.id,
                true,
                v_kudo.created_at + INTERVAL '1 hour',
                v_badge_ids[((v_box_count - 1) % array_length(v_badge_ids, 1)) + 1],
                v_kudo.created_at
            )
            ON CONFLICT DO NOTHING;
        ELSE
            -- Remaining: unopened
            INSERT INTO secret_boxes (user_id, source, source_kudo_id, is_opened, opened_at, badge_id, created_at)
            VALUES (26, 'kudo_received', v_kudo.id, false, NULL, NULL, v_kudo.created_at)
            ON CONFLICT DO NOTHING;
        END IF;
    END LOOP;
END $$;

-- ==========================================
-- Add hearts from other users on some kudos
-- ==========================================
DO $$
DECLARE
    v_kudo_id BIGINT;
    v_top_kudo_ids BIGINT[];
    v_uid INT;
BEGIN
    -- Get the top 5 most-hearted kudos for Huyen
    SELECT array_agg(id ORDER BY heart_count DESC)
    INTO v_top_kudo_ids
    FROM kudos
    WHERE receiver_id = 26
    LIMIT 5;

    -- Add hearts from users 1-15 on these top kudos
    FOREACH v_kudo_id IN ARRAY v_top_kudo_ids LOOP
        FOR v_uid IN 1..15 LOOP
            INSERT INTO kudo_hearts (kudo_id, user_id)
            VALUES (v_kudo_id, v_uid)
            ON CONFLICT DO NOTHING;
        END LOOP;
    END LOOP;
END $$;
