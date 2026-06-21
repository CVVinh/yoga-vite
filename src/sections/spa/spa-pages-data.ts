export type SpaLang = 'en' | 'vi';

export type LocalizedText = Record<SpaLang, string>;

export type SpaService = {
  slug: string;
  icon: string;
  image: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  duration: LocalizedText;
  price: LocalizedText;
  outcomes: Record<SpaLang, string[]>;
  process: Record<SpaLang, string[]>;
};

export type SpaPackage = {
  name: LocalizedText;
  caption: LocalizedText;
  price: LocalizedText;
  popular?: boolean;
  features: Record<SpaLang, string[]>;
};

export type SpaBlogPost = {
  slug: string;
  image: string;
  category: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  readTime: LocalizedText;
  body: Record<SpaLang, string[]>;
};

export type SpaGalleryItem = {
  image: string;
  category: LocalizedText;
  title: LocalizedText;
  caption: LocalizedText;
};

export const SPA_PAGE_IMAGES = {
  aboutHero: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=1600&q=80',
  servicesHero: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=1600&q=80',
  trainingHero: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=1600&q=80',
  careersHero: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1600&q=80',
  contactHero: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1600&q=80',
  bookingHero: 'https://images.unsplash.com/photo-1611073615830-9f2f0508d72f?w=1600&q=80',
  galleryHero: 'https://images.unsplash.com/photo-1596178060671-7a80dc8059ea?w=1600&q=80',
  wellnessHero: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1600&q=80',
  membershipHero: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=1600&q=80',
  massage: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=900&q=80',
  facial: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=900&q=80',
  body: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=900&q=80',
  aroma: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=900&q=80',
  hair: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=900&q=80',
  couple: 'https://images.unsplash.com/photo-1540555700479-4be289fbecef?w=900&q=80',
  blog1: 'https://images.unsplash.com/photo-1540555700479-4be289fbecef?w=900&q=80',
  blog2: 'https://images.unsplash.com/photo-1596178060671-7a80dc8059ea?w=900&q=80',
  blog3: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=900&q=80',
  gallery1: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=900&q=80',
  gallery2: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=900&q=80',
  gallery3: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=900&q=80',
  gallery4: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=900&q=80',
  gallery5: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=900&q=80',
  gallery6: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=900&q=80',
};

export const spaMeta = {
  about: {
    title: { vi: 'Về chúng tôi', en: 'About us' },
    subtitle: {
      vi: 'Serenity Spa kết hợp trị liệu truyền thống, mỹ phẩm organic và dịch vụ cá nhân hóa để chăm sóc thân - tâm - trí.',
      en: 'Serenity Spa blends heritage therapies, organic skincare, and personalized service to care for body, mind, and mood.',
    },
  },
  services: {
    title: { vi: 'Dịch vụ spa', en: 'Spa services' },
    subtitle: {
      vi: 'Danh mục liệu trình được thiết kế theo nhu cầu thư giãn, phục hồi, làm đẹp và chăm sóc chuyên sâu.',
      en: 'A curated menu for relaxation, recovery, beauty, and deeper therapeutic care.',
    },
  },
  training: {
    title: { vi: 'Đào tạo Serenity Academy', en: 'Serenity Academy training' },
    subtitle: {
      vi: 'Chương trình đào tạo kỹ thuật viên spa, chăm sóc da và vận hành dịch vụ theo tiêu chuẩn 5 sao.',
      en: 'Training programs for spa therapists, skincare specialists, and five-star service operations.',
    },
  },
  blog: {
    title: { vi: 'Blog chăm sóc sức khỏe', en: 'Wellness blog' },
    subtitle: {
      vi: 'Kiến thức thực tế về thư giãn, chăm sóc da, dinh dưỡng và thói quen sống cân bằng.',
      en: 'Practical guidance on relaxation, skincare, nutrition, and balanced living.',
    },
  },
  careers: {
    title: { vi: 'Tuyển dụng', en: 'Careers' },
    subtitle: {
      vi: 'Gia nhập đội ngũ spa tận tâm, chuyên nghiệp và luôn học hỏi để tạo trải nghiệm đáng nhớ cho khách hàng.',
      en: 'Join a caring, professional team that keeps learning to create memorable guest experiences.',
    },
  },
  offers: {
    title: { vi: 'Gói ưu đãi', en: 'Special offers' },
    subtitle: {
      vi: 'Các combo chăm sóc được tối ưu theo mục tiêu, ngân sách và thời gian của từng khách hàng.',
      en: 'Care bundles optimized for each guest’s goals, budget, and available time.',
    },
  },
  contact: {
    title: { vi: 'Liên hệ Serenity Spa', en: 'Contact Serenity Spa' },
    subtitle: {
      vi: 'Gửi yêu cầu tư vấn, xem bản đồ chỉ đường và kết nối nhanh với đội ngũ chăm sóc khách hàng.',
      en: 'Request a consultation, view directions, and connect with our guest care team.',
    },
  },
  booking: {
    title: { vi: 'Đặt lịch online', en: 'Online booking' },
    subtitle: {
      vi: 'Chọn liệu trình, khung giờ mong muốn và để Serenity Spa chuẩn bị trải nghiệm thư giãn cho bạn.',
      en: 'Choose a treatment and preferred time so Serenity Spa can prepare your relaxing visit.',
    },
  },
  gallery: {
    title: { vi: 'Gallery đa ngôn ngữ', en: 'Multilingual gallery' },
    subtitle: {
      vi: 'Không gian, liệu trình và khoảnh khắc khách hàng được trình bày song ngữ Việt - Anh.',
      en: 'Spaces, treatments, and guest moments presented in Vietnamese and English.',
    },
  },
  wellness: {
    title: { vi: 'Thư viện wellness', en: 'Wellness library' },
    subtitle: {
      vi: 'Bộ gợi ý chăm sóc tại nhà sau liệu trình để duy trì năng lượng và làn da khỏe.',
      en: 'At-home care recommendations to maintain energy and healthy skin after each treatment.',
    },
  },
  membership: {
    title: { vi: 'Hội viên Serenity Club', en: 'Serenity Club membership' },
    subtitle: {
      vi: 'Quyền lợi tích điểm, ưu tiên đặt lịch và chăm sóc định kỳ dành cho khách hàng thân thiết.',
      en: 'Rewards, priority booking, and recurring care for loyal guests.',
    },
  },
};

export const spaServices: SpaService[] = [
  {
    slug: 'massage-tri-lieu',
    icon: 'solar:hand-stars-bold-duotone',
    image: SPA_PAGE_IMAGES.massage,
    title: { vi: 'Massage trị liệu', en: 'Therapeutic massage' },
    subtitle: {
      vi: 'Giải phóng căng cơ và phục hồi năng lượng',
      en: 'Release muscle tension and restore energy',
    },
    description: {
      vi: 'Kỹ thuật viên kết hợp massage Thái, Shiatsu, đá nóng và kéo giãn nhẹ để giảm mỏi vai gáy, lưng, chân và cải thiện tuần hoàn.',
      en: 'Therapists combine Thai massage, Shiatsu, hot stones, and gentle stretching to ease neck, back, and leg fatigue while improving circulation.',
    },
    duration: { vi: '60 - 90 phút', en: '60 - 90 minutes' },
    price: { vi: 'Từ 650.000đ', en: 'From 650,000 VND' },
    outcomes: {
      vi: ['Giảm căng cơ sâu', 'Ngủ ngon hơn', 'Cơ thể nhẹ và linh hoạt hơn'],
      en: ['Deep muscle relief', 'Better sleep quality', 'Lighter and more flexible body'],
    },
    process: {
      vi: [
        'Tư vấn vùng cần tập trung',
        'Làm ấm cơ bằng tinh dầu',
        'Massage chuyên sâu và kéo giãn',
        'Trà thảo mộc sau trị liệu',
      ],
      en: [
        'Consult target areas',
        'Warm muscles with essential oil',
        'Deep massage and stretching',
        'Herbal tea after treatment',
      ],
    },
  },
  {
    slug: 'cham-soc-da-mat',
    icon: 'solar:face-scan-circle-bold-duotone',
    image: SPA_PAGE_IMAGES.facial,
    title: { vi: 'Chăm sóc da mặt', en: 'Facial skincare' },
    subtitle: {
      vi: 'Làm sạch, cấp ẩm và tái tạo làn da',
      en: 'Cleanse, hydrate, and renew the skin',
    },
    description: {
      vi: 'Liệu trình facial phân tích tình trạng da, làm sạch sâu, tẩy tế bào chết dịu nhẹ, mask organic và massage nâng cơ.',
      en: 'A facial journey with skin analysis, deep cleansing, gentle exfoliation, organic masks, and lifting facial massage.',
    },
    duration: { vi: '45 - 75 phút', en: '45 - 75 minutes' },
    price: { vi: 'Từ 520.000đ', en: 'From 520,000 VND' },
    outcomes: {
      vi: ['Da sạch thoáng và căng bóng', 'Giảm khô ráp', 'Tư vấn routine tại nhà'],
      en: ['Clear and glowing skin', 'Less dryness', 'At-home routine guidance'],
    },
    process: {
      vi: [
        'Soi da và tư vấn',
        'Làm sạch hai bước',
        'Xông hơi và lấy nhân mụn nếu cần',
        'Mask và massage nâng cơ',
      ],
      en: [
        'Skin scan and consultation',
        'Double cleanse',
        'Steam and extraction if needed',
        'Mask and lifting massage',
      ],
    },
  },
  {
    slug: 'lieu-phap-body',
    icon: 'solar:body-bold-duotone',
    image: SPA_PAGE_IMAGES.body,
    title: { vi: 'Liệu pháp body', en: 'Body therapy' },
    subtitle: { vi: 'Detox, làm mịn và săn chắc cơ thể', en: 'Detox, smooth, and tone the body' },
    description: {
      vi: 'Tẩy tế bào chết toàn thân, body wrap khoáng chất, massage detox và dưỡng ẩm sâu giúp làn da mềm mại và săn chắc.',
      en: 'Full-body exfoliation, mineral body wrap, detox massage, and deep hydration leave skin soft and toned.',
    },
    duration: { vi: '90 - 120 phút', en: '90 - 120 minutes' },
    price: { vi: 'Từ 980.000đ', en: 'From 980,000 VND' },
    outcomes: {
      vi: ['Da mềm và đều màu', 'Giảm cảm giác nặng cơ thể', 'Tăng tuần hoàn ngoại vi'],
      en: ['Softer, more even skin', 'Less body heaviness', 'Improved peripheral circulation'],
    },
    process: {
      vi: ['Tẩy da chết bằng muối khoáng', 'Ủ body wrap', 'Massage detox', 'Dưỡng thể organic'],
      en: ['Mineral salt exfoliation', 'Body wrap cocoon', 'Detox massage', 'Organic body lotion'],
    },
  },
  {
    slug: 'aromatherapy',
    icon: 'solar:leaf-bold-duotone',
    image: SPA_PAGE_IMAGES.aroma,
    title: { vi: 'Aromatherapy', en: 'Aromatherapy' },
    subtitle: {
      vi: 'Cân bằng cảm xúc bằng tinh dầu thiên nhiên',
      en: 'Balance emotions with natural essential oils',
    },
    description: {
      vi: 'Tinh dầu lavender, eucalyptus, citrus hoặc ylang-ylang được phối theo trạng thái cơ thể để hỗ trợ thư giãn và tập trung.',
      en: 'Lavender, eucalyptus, citrus, or ylang-ylang blends are selected for your body state to support relaxation and focus.',
    },
    duration: { vi: '60 phút', en: '60 minutes' },
    price: { vi: 'Từ 590.000đ', en: 'From 590,000 VND' },
    outcomes: {
      vi: ['Tâm trạng thư thái', 'Hơi thở sâu hơn', 'Giảm căng thẳng tinh thần'],
      en: ['Calmer mood', 'Deeper breathing', 'Reduced mental stress'],
    },
    process: {
      vi: [
        'Chọn mùi hương theo nhu cầu',
        'Xông hương mở đầu',
        'Massage nhẹ toàn thân',
        'Hướng dẫn hít thở',
      ],
      en: [
        'Choose a scent for your needs',
        'Opening aroma diffusion',
        'Light full-body massage',
        'Guided breathing',
      ],
    },
  },
  {
    slug: 'cham-soc-toc-da-dau',
    icon: 'solar:stars-bold-duotone',
    image: SPA_PAGE_IMAGES.hair,
    title: { vi: 'Chăm sóc tóc & da đầu', en: 'Hair & scalp ritual' },
    subtitle: {
      vi: 'Thư giãn vùng đầu, cổ, vai và phục hồi da đầu',
      en: 'Relax the head, neck, shoulders, and restore scalp comfort',
    },
    description: {
      vi: 'Gội dưỡng sinh, massage huyệt đạo, ủ thảo mộc và chăm sóc tóc bằng sản phẩm dịu nhẹ cho cảm giác nhẹ đầu tức thì.',
      en: 'A wellness shampoo, acupressure massage, herbal steam, and gentle haircare products create immediate head-lightness.',
    },
    duration: { vi: '45 - 60 phút', en: '45 - 60 minutes' },
    price: { vi: 'Từ 420.000đ', en: 'From 420,000 VND' },
    outcomes: {
      vi: ['Giảm mỏi đầu và vai gáy', 'Da đầu sạch thoáng', 'Tóc mềm mượt hơn'],
      en: ['Less head and shoulder fatigue', 'Clean, refreshed scalp', 'Softer hair feel'],
    },
    process: {
      vi: ['Soi da đầu nhanh', 'Massage cổ vai gáy', 'Gội dưỡng sinh', 'Ủ tóc thảo mộc'],
      en: [
        'Quick scalp check',
        'Neck and shoulder massage',
        'Wellness shampoo',
        'Herbal hair mask',
      ],
    },
  },
  {
    slug: 'couple-vip-retreat',
    icon: 'solar:heart-bold-duotone',
    image: SPA_PAGE_IMAGES.couple,
    title: { vi: 'Couple VIP retreat', en: 'Couple VIP retreat' },
    subtitle: {
      vi: 'Không gian riêng cho cặp đôi hoặc bạn thân',
      en: 'A private suite for couples or close friends',
    },
    description: {
      vi: 'Phòng VIP riêng, liệu trình đôi, bồn jacuzzi, trà chiều healthy và quà tặng nhỏ cho dịp kỷ niệm.',
      en: 'Private VIP suite, side-by-side treatments, jacuzzi, healthy afternoon tea, and a small gift for special occasions.',
    },
    duration: { vi: '120 - 180 phút', en: '120 - 180 minutes' },
    price: { vi: 'Từ 2.490.000đ / 2 khách', en: 'From 2,490,000 VND / 2 guests' },
    outcomes: {
      vi: ['Riêng tư và lãng mạn', 'Trải nghiệm trọn gói', 'Lưu giữ khoảnh khắc kỷ niệm'],
      en: ['Private and romantic', 'Complete retreat experience', 'Memorable celebration moments'],
    },
    process: {
      vi: ['Welcome drink', 'Xông hơi hoặc jacuzzi', 'Massage đôi', 'Trà chiều và quà tặng'],
      en: ['Welcome drink', 'Steam or jacuzzi', 'Couple massage', 'Afternoon tea and gift'],
    },
  },
];

export const spaPackages: SpaPackage[] = [
  {
    name: { vi: 'Gói Thư giãn', en: 'Relax package' },
    caption: { vi: 'Dành cho khách mới', en: 'For first-time guests' },
    price: { vi: '890.000đ', en: '890,000 VND' },
    features: {
      vi: [
        'Massage body 60 phút',
        'Xông hơi 30 phút',
        'Trà thảo mộc',
        'Tư vấn liệu trình tiếp theo',
      ],
      en: [
        '60-minute body massage',
        '30-minute steam',
        'Herbal tea',
        'Next-treatment consultation',
      ],
    },
  },
  {
    name: { vi: 'Gói Tái tạo', en: 'Renew package' },
    caption: { vi: 'Được đặt nhiều nhất', en: 'Most booked' },
    price: { vi: '1.590.000đ', en: '1,590,000 VND' },
    popular: true,
    features: {
      vi: [
        'Massage body 90 phút',
        'Facial organic 60 phút',
        'Body scrub',
        'Jacuzzi 45 phút',
        'Detox drink',
      ],
      en: [
        '90-minute body massage',
        '60-minute organic facial',
        'Body scrub',
        '45-minute jacuzzi',
        'Detox drink',
      ],
    },
  },
  {
    name: { vi: 'Gói Premium', en: 'Premium package' },
    caption: { vi: 'Trải nghiệm VIP', en: 'VIP experience' },
    price: { vi: '2.890.000đ', en: '2,890,000 VND' },
    features: {
      vi: [
        'Liệu trình body 120 phút',
        'Facial cao cấp',
        'Aromatherapy riêng tư',
        'Phòng VIP',
        'Bữa nhẹ healthy',
        'Quà organic',
      ],
      en: [
        '120-minute body ritual',
        'Premium facial',
        'Private aromatherapy',
        'VIP suite',
        'Healthy light meal',
        'Organic gift',
      ],
    },
  },
];

export const spaBlogPosts: SpaBlogPost[] = [
  {
    slug: 'chon-lieu-trinh-massage',
    image: SPA_PAGE_IMAGES.blog1,
    category: { vi: 'Massage', en: 'Massage' },
    title: {
      vi: 'Cách chọn liệu trình massage phù hợp cơ thể',
      en: 'How to choose the right massage for your body',
    },
    excerpt: {
      vi: 'Phân biệt massage thư giãn, trị liệu, đá nóng và aromatherapy để đặt lịch đúng nhu cầu.',
      en: 'Understand relaxation, therapeutic, hot stone, and aromatherapy massage before booking.',
    },
    readTime: { vi: '5 phút đọc', en: '5 min read' },
    body: {
      vi: [
        'Nếu bạn mỏi cơ sau khi làm việc lâu, hãy ưu tiên massage trị liệu với lực vừa đến sâu và có kéo giãn nhẹ.',
        'Nếu mục tiêu là ngủ ngon hoặc giảm stress, aromatherapy với tinh dầu lavender hoặc citrus sẽ phù hợp hơn.',
        'Hãy chia sẻ vùng đau, tiền sử chấn thương và mức lực mong muốn trước khi bắt đầu để kỹ thuật viên cá nhân hóa liệu trình.',
      ],
      en: [
        'If your muscles feel tired after long working hours, choose therapeutic massage with medium-to-deep pressure and gentle stretching.',
        'If your goal is better sleep or stress relief, aromatherapy with lavender or citrus oils may fit better.',
        'Share painful areas, previous injuries, and pressure preferences before the session so your therapist can personalize the treatment.',
      ],
    },
  },
  {
    slug: 'routine-cham-soc-da-sau-facial',
    image: SPA_PAGE_IMAGES.blog2,
    category: { vi: 'Chăm sóc da', en: 'Skincare' },
    title: {
      vi: 'Routine 48 giờ sau facial để da luôn căng bóng',
      en: 'A 48-hour post-facial routine for glowing skin',
    },
    excerpt: {
      vi: 'Những điều nên và không nên làm sau facial để duy trì hiệu quả lâu hơn.',
      en: 'What to do and avoid after a facial to keep results longer.',
    },
    readTime: { vi: '4 phút đọc', en: '4 min read' },
    body: {
      vi: [
        'Trong 24 giờ đầu, tránh tẩy da chết mạnh, xông hơi quá nóng hoặc thử sản phẩm active mới.',
        'Tập trung cấp ẩm, chống nắng kỹ và uống đủ nước để hỗ trợ hàng rào bảo vệ da phục hồi.',
        'Nếu da đang nhạy cảm, hãy dùng sữa rửa mặt dịu nhẹ và kem dưỡng phục hồi trong hai ngày tiếp theo.',
      ],
      en: [
        'During the first 24 hours, avoid strong exfoliation, excessive heat, or trying new active products.',
        'Focus on hydration, careful sun protection, and enough water to support the skin barrier.',
        'If your skin feels sensitive, use a gentle cleanser and barrier-repair moisturizer for the next two days.',
      ],
    },
  },
  {
    slug: 'thien-va-hoi-tho',
    image: SPA_PAGE_IMAGES.blog3,
    category: { vi: 'Wellness', en: 'Wellness' },
    title: {
      vi: '3 bài tập thở giúp thư giãn sau giờ làm',
      en: 'Three breathing practices after work',
    },
    excerpt: {
      vi: 'Các bài thở đơn giản có thể thực hiện tại nhà trước khi ngủ hoặc sau khi trị liệu.',
      en: 'Simple breathing exercises to practice at home before sleep or after treatment.',
    },
    readTime: { vi: '6 phút đọc', en: '6 min read' },
    body: {
      vi: [
        'Thở hộp 4-4-4-4 giúp ổn định nhịp tim và đưa sự chú ý trở lại hiện tại.',
        'Thở 4-7-8 phù hợp trước khi ngủ vì kéo dài nhịp thở ra và làm dịu hệ thần kinh.',
        'Khi kết hợp với tinh dầu dịu nhẹ, hãy giữ nhịp thở chậm và quan sát cảm giác trong cơ thể.',
      ],
      en: [
        'Box breathing 4-4-4-4 helps steady heart rhythm and bring attention back to the present moment.',
        'The 4-7-8 method is useful before sleep because it lengthens the exhale and calms the nervous system.',
        'When pairing with gentle essential oils, keep the breath slow and notice sensations in the body.',
      ],
    },
  },
];

export const spaGallery: SpaGalleryItem[] = [
  {
    image: SPA_PAGE_IMAGES.gallery1,
    category: { vi: 'Không gian', en: 'Space' },
    title: { vi: 'Sảnh đón Zen', en: 'Zen reception lounge' },
    caption: {
      vi: 'Ánh sáng ấm, hương trà thảo mộc và âm nhạc nhẹ giúp khách thư giãn ngay khi đến.',
      en: 'Warm light, herbal tea aroma, and gentle music help guests relax on arrival.',
    },
  },
  {
    image: SPA_PAGE_IMAGES.gallery2,
    category: { vi: 'Trị liệu', en: 'Therapy' },
    title: { vi: 'Phòng massage riêng', en: 'Private massage room' },
    caption: {
      vi: 'Mỗi phòng được chuẩn bị theo nhiệt độ, mùi hương và ánh sáng phù hợp từng liệu trình.',
      en: 'Each room is prepared with treatment-specific temperature, scent, and lighting.',
    },
  },
  {
    image: SPA_PAGE_IMAGES.gallery3,
    category: { vi: 'Chăm sóc da', en: 'Skincare' },
    title: { vi: 'Facial organic', en: 'Organic facial ritual' },
    caption: {
      vi: 'Sản phẩm dịu nhẹ, giàu chiết xuất thiên nhiên và phù hợp nhiều tình trạng da.',
      en: 'Gentle products rich in botanical extracts and suitable for many skin conditions.',
    },
  },
  {
    image: SPA_PAGE_IMAGES.gallery4,
    category: { vi: 'Aromatherapy', en: 'Aromatherapy' },
    title: { vi: 'Tinh dầu cá nhân hóa', en: 'Personalized essential oils' },
    caption: {
      vi: 'Mùi hương được chọn theo trạng thái cơ thể: thư giãn, phục hồi hoặc tập trung.',
      en: 'Scents are chosen for your body state: relax, restore, or focus.',
    },
  },
  {
    image: SPA_PAGE_IMAGES.gallery5,
    category: { vi: 'VIP', en: 'VIP' },
    title: { vi: 'Suite cặp đôi', en: 'Couple suite' },
    caption: {
      vi: 'Không gian riêng cho dịp kỷ niệm, sinh nhật hoặc buổi hẹn thư giãn.',
      en: 'A private space for anniversaries, birthdays, or relaxing dates.',
    },
  },
  {
    image: SPA_PAGE_IMAGES.gallery6,
    category: { vi: 'Đào tạo', en: 'Training' },
    title: { vi: 'Serenity Academy', en: 'Serenity Academy' },
    caption: {
      vi: 'Khu thực hành cho kỹ thuật viên với giáo trình tiêu chuẩn và phản hồi trực tiếp.',
      en: 'Practice rooms for therapists with structured curriculum and live feedback.',
    },
  },
];

export const spaTrainingPrograms = [
  {
    title: { vi: 'Kỹ thuật viên spa nền tảng', en: 'Foundation spa therapist' },
    duration: { vi: '8 tuần', en: '8 weeks' },
    points: {
      vi: [
        'Giải phẫu cơ bản',
        'Massage body và foot',
        'Vệ sinh - an toàn',
        'Thực hành trên mẫu thật',
      ],
      en: [
        'Basic anatomy',
        'Body and foot massage',
        'Hygiene and safety',
        'Practice with real models',
      ],
    },
  },
  {
    title: { vi: 'Chuyên viên chăm sóc da', en: 'Skincare specialist' },
    duration: { vi: '6 tuần', en: '6 weeks' },
    points: {
      vi: ['Phân tích da', 'Facial organic', 'Routine tại nhà', 'Tư vấn khách hàng'],
      en: ['Skin analysis', 'Organic facial', 'At-home routines', 'Guest consultation'],
    },
  },
  {
    title: { vi: 'Quản lý vận hành spa', en: 'Spa operations manager' },
    duration: { vi: '4 tuần', en: '4 weeks' },
    points: {
      vi: ['Quy trình dịch vụ', 'KPI và lịch hẹn', 'Quản lý tồn kho', 'Trải nghiệm khách hàng'],
      en: ['Service workflows', 'KPIs and scheduling', 'Inventory control', 'Guest experience'],
    },
  },
];

export const spaCareerOpenings = [
  {
    role: { vi: 'Kỹ thuật viên massage', en: 'Massage therapist' },
    location: { vi: 'Quận 1, TP.HCM', en: 'District 1, HCMC' },
    type: { vi: 'Toàn thời gian', en: 'Full-time' },
  },
  {
    role: { vi: 'Chuyên viên chăm sóc da', en: 'Skincare specialist' },
    location: { vi: 'Quận 1, TP.HCM', en: 'District 1, HCMC' },
    type: { vi: 'Toàn thời gian / bán thời gian', en: 'Full-time / part-time' },
  },
  {
    role: { vi: 'Tư vấn viên lễ tân', en: 'Guest consultant' },
    location: { vi: 'Quận 1, TP.HCM', en: 'District 1, HCMC' },
    type: { vi: 'Xoay ca', en: 'Shift-based' },
  },
];

export const spaContactInfo = [
  {
    icon: 'solar:map-point-bold-duotone',
    label: { vi: 'Địa chỉ', en: 'Address' },
    value: '88 Serenity Avenue, District 1, Ho Chi Minh City',
  },
  {
    icon: 'solar:phone-bold-duotone',
    label: { vi: 'Hotline', en: 'Hotline' },
    value: '+84 28 8888 6868',
  },
  {
    icon: 'solar:letter-bold-duotone',
    label: { vi: 'Email', en: 'Email' },
    value: 'hello@serenityspa.vn',
  },
  {
    icon: 'solar:clock-circle-bold-duotone',
    label: { vi: 'Giờ mở cửa', en: 'Opening hours' },
    value: '09:00 - 21:30',
  },
];
