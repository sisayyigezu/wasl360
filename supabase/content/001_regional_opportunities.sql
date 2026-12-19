-- WASL360 regional opportunity content
--
-- Reviewed on 2026-12-18. This file is intentionally separate from schema
-- migrations: it publishes only verified, externally sourced records after
-- the operator identifies an existing moderator account.
--
-- Before running: replace the moderator email below with the email of the
-- Supabase user already present in public.moderators. The block is idempotent
-- by source URL and title, and topics are safe to re-run.

do $$
declare
  v_moderator_email text := 'REPLACE_WITH_MODERATOR_EMAIL';
  v_moderator_id uuid;
  v_verified_at timestamptz := '2026-12-18 00:00:00+04';
begin
  select m.user_id
    into v_moderator_id
  from public.moderators as m
  join auth.users as u on u.id = m.user_id
  where lower(u.email) = lower(v_moderator_email)
  limit 1;

  if v_moderator_id is null then
    raise exception 'No moderator found for %. Add the user to public.moderators, then rerun.', v_moderator_email;
  end if;

  insert into public.opportunities (
    section_slug,
    record_kind,
    title,
    title_ar,
    summary,
    summary_ar,
    description,
    description_ar,
    location_name,
    source_url,
    source_label,
    verified_at,
    verified_by,
    created_by,
    owner_user_id,
    status,
    visibility,
    deadline_at,
    record_origin,
    availability_type
  )
  select
    seed.section_slug,
    seed.record_kind,
    btrim(split_part(seed.title, ' | ', 1)),
    nullif(btrim(split_part(seed.title, ' | ', 2)), ''),
    seed.summary,
    nullif(left(btrim(split_part(seed.description, ' Arabic: ', 2)), 500), ''),
    nullif(btrim(split_part(split_part(seed.description, ' Arabic: ', 1), 'English: ', 2)), ''),
    nullif(btrim(split_part(seed.description, ' Arabic: ', 2)), ''),
    seed.location_name,
    seed.source_url,
    seed.source_label,
    v_verified_at,
    v_moderator_id,
    v_moderator_id,
    v_moderator_id,
    'published',
    'public',
    seed.deadline_at,
    'external_resource',
    case
      when seed.source_url like '%volunteers.ae/%' then 'time_bounded'
      when seed.source_url like '%liwa-international-festival-2027%' then 'seasonal'
      when seed.source_url like '%liwa-dates-festival%' then 'seasonal'
      when seed.source_url like '%youth-council-organises-first-youth-circle%' then 'historical'
      else 'ongoing'
    end
  from (
    values
      (
        'shop-explore', 'resource',
        'SIAA — Merchants of Al Dhafra | سيّا — تجار الظفرة',
        'A bilingual digital storefront pathway for Al Dhafra artisans, productive families and home-grown makers.',
        'English: SIAA helps perfume makers, sadu weavers, bakers, home-food producers and small traders create online stores and reach customers beyond the region. Next action: review eligibility and contact SIAA before creating a store. Arabic: تساعد سيّا الحرفيين والأسر المنتجة وصغار التجار في الظفرة على إنشاء متاجر رقمية والوصول إلى العملاء خارج المنطقة. الخطوة التالية: راجع الأهلية وتواصل مع سيّا قبل إنشاء المتجر.',
        'Al Dhafra Region, Abu Dhabi',
        'https://siaa.matjar.online/en', 'SIAA — Merchants of Al Dhafra',
        null::timestamptz
      ),
      (
        'shop-explore', 'activity',
        'Liwa Dates Festival market | سوق مهرجان ليوا للرطب',
        'A seasonal farmer and producer platform connecting local dates, agricultural products, heritage retail and visitors.',
        'English: The 2026 festival included a rutab and agricultural products market, heritage souq, handicrafts pavilion and educational workshops. Next action: follow the official festival channel for the next registration or visitor dates. Arabic: يضم المهرجان سوقاً للرطب والمنتجات الزراعية وسوقاً تراثياً وجناحاً للحرف وورشاً تعليمية. الخطوة التالية: تابع القناة الرسمية لمعرفة مواعيد التسجيل أو الزيارة القادمة.',
        'Liwa City, Al Dhafra Region',
        'https://www.mediaoffice.abudhabi/en/abu-dhabi-events/liwa-dates-festival/', 'Abu Dhabi Media Office — Liwa Dates Festival',
        '2027-07-23 23:59:00+04'::timestamptz
      ),
      (
        'shop-explore', 'resource',
        'Khalifa Fund capability building | بناء القدرات — صندوق خليفة',
        'Training, mentorship and consultancy for potential entrepreneurs and Abu Dhabi SMEs.',
        'English: Khalifa Fund provides training in business setup, management, finance, marketing and technology, plus mentoring and consultancy. Next action: check the current TAMM application route and eligibility. Arabic: يقدم صندوق خليفة تدريباً في تأسيس الأعمال والإدارة والتمويل والتسويق والتقنية، إلى جانب الإرشاد والاستشارات. الخطوة التالية: تحقق من مسار التقديم الحالي عبر تم ومتطلبات الأهلية.',
        'Abu Dhabi Emirate',
        'https://www.khalifafund.ae/services/capability-building/', 'Khalifa Fund for Enterprise Development',
        null::timestamptz
      ),
      (
        'shop-explore', 'collaboration',
        'Abu Dhabi SME Champions Programme | برنامج أبطال المنشآت الصغيرة',
        'A procurement and capability pathway that connects eligible Abu Dhabi SMEs with participating buyers.',
        'English: The programme supports procurement connections, skills, consulting and networking for eligible Abu Dhabi SMEs. Next action: review participation requirements before applying; this is not a guaranteed contract. Arabic: يدعم البرنامج ربط المنشآت الصغيرة والمتوسطة المؤهلة بالمشترين والتدريب والاستشارات والتواصل. الخطوة التالية: راجع شروط المشاركة قبل التقديم؛ ولا يضمن البرنامج عقداً.',
        'Abu Dhabi Emirate',
        'https://www.khalifafund.ae/program-initiatives/abu-dhabi-sme-champions-programme-2/', 'Khalifa Fund — SME Champions',
        null::timestamptz
      ),
      (
        'learn-share', 'resource',
        'Khalifa Fund entrepreneurship training | تدريب ريادة الأعمال',
        'Practical learning and mentoring for people developing, operating or growing a business in Abu Dhabi.',
        'English: Use the Fund’s training and mentorship services to test an idea, improve operations or strengthen a product offer. Next action: compare the available training or consultancy route with your business stage. Arabic: استخدم خدمات التدريب والإرشاد لاختبار فكرة أو تحسين العمليات أو تطوير عرض المنتج. الخطوة التالية: قارن مسار التدريب أو الاستشارة بمرحلة مشروعك.',
        'Abu Dhabi Emirate',
        'https://www.khalifafund.ae/services/capability-building/', 'Khalifa Fund for Enterprise Development',
        null::timestamptz
      ),
      (
        'learn-share', 'resource',
        'Al Dhafra Youth Council | مجلس الظفرة للشباب',
        'An official channel for youth initiatives, dialogue, skills development and entrepreneurship-related participation.',
        'English: The official topic page records Al Dhafra Youth Council initiatives including youth circles, innovation and community activities. Next action: follow the official channel and verify current calls before sharing or applying. Arabic: توثق الصفحة الرسمية مبادرات مجلس الظفرة للشباب، ومنها الحوارات والابتكار والأنشطة المجتمعية. الخطوة التالية: تابع القناة الرسمية وتحقق من الدعوات الحالية قبل المشاركة أو التقديم.',
        'Al Dhafra Region, Abu Dhabi',
        'https://www.mediaoffice.abudhabi/en/topic/al-dhafra-youth-council/', 'Abu Dhabi Media Office — Al Dhafra Youth Council',
        null::timestamptz
      ),
      (
        'learn-share', 'resource',
        'Agricultural innovation youth circle | حلقة الابتكار الزراعي للشباب',
        'A documented Al Dhafra youth-learning example connecting agriculture, entrepreneurship and market experience.',
        'English: The 2025 Liwa Dates Festival youth circle discussed agricultural innovation, market challenges, training and financial support, with young Emirati entrepreneurs sharing experience. Next action: use it as a learning lead and confirm any new programme through official youth channels. Arabic: ناقشت حلقة مهرجان ليوا للرطب 2025 الابتكار الزراعي وتحديات السوق والتدريب والدعم المالي، مع مشاركة تجارب رواد أعمال شباب. الخطوة التالية: استخدمها كمصدر تعلم وتحقق من أي برنامج جديد عبر القنوات الرسمية للشباب.',
        'Liwa, Al Dhafra Region',
        'https://www.mediaoffice.abudhabi/en/community/al-dhafra-youth-council-organises-first-youth-circle-at-liwa-date-festival-2025-empowering-youth-in-agriculture-and-entrepreneurship/', 'Abu Dhabi Media Office — Youth Council',
        null::timestamptz
      ),
      (
        'learn-share', 'activity',
        'Liwa Dates Festival lectures and workshops | محاضرات وورش مهرجان ليوا للرطب',
        'A seasonal place to learn about date cultivation, agricultural products, heritage and practical innovation.',
        'English: The festival hosts lectures, workshops and seminars alongside farmer and product showcases. Next action: check the next official programme before planning attendance; dates and registration can change. Arabic: يستضيف المهرجان محاضرات وورشاً وندوات إلى جانب عروض المزارعين والمنتجات. الخطوة التالية: تحقق من البرنامج الرسمي القادم قبل التخطيط للحضور؛ فقد تتغير المواعيد والتسجيل.',
        'Liwa City, Al Dhafra Region',
        'https://www.mediaoffice.abudhabi/en/arts-culture/under-the-patronage-of-mansour-bin-zayed-22nd-liwa-dates-festival-to-take-place-in-al-dhafra-region/', 'Abu Dhabi Media Office — Liwa Dates Festival',
        null::timestamptz
      ),
      (
        'culture-community', 'resource',
        'Al Dhafra Fort | حصن الظفرة',
        'A heritage resource documenting the region’s defensive architecture, families, tribes and desert way of life.',
        'English: The fort presents artefacts and stories about the families and tribes connected to Al Dhafra and preserves traditional architectural references. Next action: plan a respectful visit and use the source to learn before sharing a story. Arabic: يعرض الحصن مقتنيات وقصصاً عن الأسر والقبائل المرتبطة بالظفرة ويحافظ على مراجع العمارة التقليدية. الخطوة التالية: خطط لزيارة محترمة وتعلم من المصدر قبل مشاركة قصة.',
        'Sayh Al Surra, Al Dhafra',
        'https://visitabudhabi.ae/en/things-to-do/culture/heritage/al-dhafra-fort', 'Experience Abu Dhabi — Al Dhafra Fort',
        null::timestamptz
      ),
      (
        'culture-community', 'resource',
        'Explore Al Dhafra year-round | اكتشف الظفرة طوال العام',
        'A regional planning guide connecting desert, coast, wildlife, forts and oasis experiences beyond one festival.',
        'English: Experience Abu Dhabi describes Al Dhafra as a region of desert, coast, wildlife and heritage, with road-trip planning guidance. Next action: choose a responsible year-round route and check local conditions before travel. Arabic: تصف أبوظبي للسياحة الظفرة كمنطقة تجمع الصحراء والساحل والحياة البرية والتراث، مع إرشادات للتخطيط للرحلات. الخطوة التالية: اختر مساراً مسؤولاً على مدار العام وتحقق من الظروف المحلية قبل السفر.',
        'Al Dhafra Region, Abu Dhabi',
        'https://visitabudhabi.ae/en/where-to-go/regions/al-dhafra/', 'Experience Abu Dhabi — Al Dhafra Region',
        null::timestamptz
      ),
      (
        'culture-community', 'activity',
        'Liwa International Festival 2027 | مهرجان ليوا الدولي 2027',
        'A seasonal cultural, heritage, family and desert programme with official details and a route into wider regional discovery.',
        'English: The announced 2027 festival includes heritage experiences, a Heritage Village, poetry, falconry demonstrations and family activities around Tal Moreeb. Next action: check the official programme and dates before travelling; the festival is seasonal. Arabic: يتضمن المهرجان المعلن لعام 2027 تجارب تراثية وقرية تراثية والشعر والصقارة وأنشطة عائلية حول تل مرعب. الخطوة التالية: تحقق من البرنامج والمواعيد الرسمية قبل السفر؛ فالمهرجان موسمي.',
        'Liwa Desert, Al Dhafra Region',
        'https://www.mediaoffice.abudhabi/en/arts-culture/under-the-patronage-of-hamdan-bin-zayed-liwa-international-festival-2027-liwa-2027-to-take-place-in-al-dhafra-region/', 'Abu Dhabi Media Office — Liwa 2027',
        '2027-01-02 23:59:00+04'::timestamptz
      ),
      (
        'culture-community', 'activity',
        'Liwa Dates Festival heritage and crafts | تراث وحرف مهرجان ليوا للرطب',
        'A seasonal cultural platform linking date farming, traditional crafts, family participation and local products.',
        'English: The festival combines date competitions, a heritage souq, folk arts, traditional crafts and a family zone. Next action: follow the official authority for the next edition rather than treating this seasonal record as always available. Arabic: يجمع المهرجان بين مسابقات الرطب والسوق التراثي والفنون الشعبية والحرف التقليدية ومنطقة العائلات. الخطوة التالية: تابع الجهة الرسمية للنسخة القادمة ولا تعتبر هذا السجل متاحاً دائماً.',
        'Liwa City, Al Dhafra Region',
        'https://www.mediaoffice.abudhabi/en/abu-dhabi-events/liwa-dates-festival/', 'Abu Dhabi Media Office — Liwa Dates Festival',
        null::timestamptz
      ),
      (
        'build-collaborate', 'collaboration',
        'SME Champions buyer connections | ربط المنشآت الصغيرة بالمشترين',
        'A structured route for eligible Abu Dhabi SMEs to explore procurement, capability building and buyer relationships.',
        'English: The programme connects eligible SMEs with participating government and private-sector buyers and provides support to improve competitiveness. Next action: review eligibility and apply through the official route; do not assume a buyer or contract. Arabic: يربط البرنامج المنشآت الصغيرة والمتوسطة المؤهلة بالمشترين من القطاعين الحكومي والخاص ويدعم تنافسيتها. الخطوة التالية: راجع الأهلية وقدّم عبر المسار الرسمي؛ ولا تفترض وجود مشترٍ أو عقد.',
        'Abu Dhabi Emirate',
        'https://www.khalifafund.ae/program-initiatives/abu-dhabi-sme-champions-programme-2/', 'Khalifa Fund — SME Champions',
        null::timestamptz
      ),
      (
        'build-collaborate', 'resource',
        'Khalifa Fund mentorship and consultancy | إرشاد واستشارات صندوق خليفة',
        'Business support for turning a practical idea into a clearer, more capable and more connected venture.',
        'English: Mentorship and consultancy can help entrepreneurs and SMEs analyse strategy, improve operations and make useful ecosystem connections. Next action: check the current service route and eligibility through TAMM. Arabic: يساعد الإرشاد والاستشارات رواد الأعمال والمنشآت الصغيرة على تحليل الاستراتيجية وتحسين العمليات وبناء علاقات مفيدة. الخطوة التالية: تحقق من مسار الخدمة الحالي والأهلية عبر تم.',
        'Abu Dhabi Emirate',
        'https://www.khalifafund.ae/services/capability-building/', 'Khalifa Fund for Enterprise Development',
        null::timestamptz
      ),
      (
        'build-collaborate', 'activity',
        'Beach Ambassadors Initiative | مبادرة سفراء الشاطئ',
        'A verified, time-bounded volunteer opportunity in Al Sila focused on visitor welcome, guidance and community service.',
        'English: Volunteers.ae lists this 11–23 December 2026 initiative at Al Sila Ladies Beach for female participants aged 18–40, with bilingual communication and eight minimum hours. Next action: apply through Volunteers.ae and confirm acceptance; registration is not a guarantee. Arabic: تسجل منصة متطوعين.إمارات هذه المبادرة من 11 إلى 23 ديسمبر 2026 في شاطئ السيدات بالسلع للمشاركات من 18 إلى 40 عاماً، مع اشتراط التواصل باللغتين وثماني ساعات على الأقل. الخطوة التالية: قدّمي عبر المنصة وتحققي من القبول؛ فالتسجيل لا يضمن الاختيار.',
        'Al Sila, Al Dhafra Region',
        'https://volunteers.ae/en/opportunity/?id=47633', 'Volunteers.ae — Municipal Community Center, Al Sila',
        '2026-12-23 23:59:00+04'::timestamptz
      ),
      (
        'build-collaborate', 'activity',
        'Union Fortress medical volunteer support | التطوع الطبي في حصن الاتحاد',
        'A verified, time-bounded Liwa volunteer role supporting medical-team logistics during a public event.',
        'English: Volunteers.ae lists medical volunteer support in Liwa on 19–20 December 2026 for people with a medical background, valid first-aid training and preferably a DOH licence. Next action: review the full requirements and apply through Volunteers.ae; acceptance is subject to review. Arabic: تسجل المنصة دعماً تطوعياً للفريق الطبي في ليوا يومي 19 و20 ديسمبر 2026 لمن لديهم خلفية طبية وتدريب إسعافات أولية ساري ويفضل ترخيص دائرة الصحة. الخطوة التالية: راجع المتطلبات كاملة وقدّم عبر المنصة؛ فالقبول يخضع للمراجعة.',
        'Liwa, Al Dhafra Region',
        'https://www.volunteers.ae/en/opportunity/?id=46442', 'Volunteers.ae — Union Fortress 11',
        '2026-12-20 23:59:00+04'::timestamptz
      )
  ) as seed(
    section_slug,
    record_kind,
    title,
    summary,
    description,
    location_name,
    source_url,
    source_label,
    deadline_at
  )
  where not exists (
    select 1
    from public.opportunities as existing
    where existing.source_url = seed.source_url
      and existing.title in (seed.title, btrim(split_part(seed.title, ' | ', 1)))
  );

  insert into public.opportunity_topics (opportunity_id, topic_slug)
  select o.id, topics.topic_slug
  from public.opportunities as o
  join (
    values
      ('https://siaa.matjar.online/en', 'local-producers'),
      ('https://siaa.matjar.online/en', 'e-commerce'),
      ('https://siaa.matjar.online/en', 'heritage-crafts'),
      ('https://www.mediaoffice.abudhabi/en/abu-dhabi-events/liwa-dates-festival/', 'dates'),
      ('https://www.mediaoffice.abudhabi/en/abu-dhabi-events/liwa-dates-festival/', 'agriculture'),
      ('https://www.mediaoffice.abudhabi/en/abu-dhabi-events/liwa-dates-festival/', 'local-producers'),
      ('https://www.mediaoffice.abudhabi/en/abu-dhabi-events/liwa-dates-festival/', 'heritage'),
      ('https://www.mediaoffice.abudhabi/en/abu-dhabi-events/liwa-dates-festival/', 'seasonal'),
      ('https://www.khalifafund.ae/services/capability-building/', 'entrepreneurship'),
      ('https://www.khalifafund.ae/services/capability-building/', 'business-skills'),
      ('https://www.khalifafund.ae/services/capability-building/', 'mentorship'),
      ('https://www.khalifafund.ae/program-initiatives/abu-dhabi-sme-champions-programme-2/', 'sme-support'),
      ('https://www.khalifafund.ae/program-initiatives/abu-dhabi-sme-champions-programme-2/', 'procurement'),
      ('https://www.khalifafund.ae/program-initiatives/abu-dhabi-sme-champions-programme-2/', 'partnerships'),
      ('https://www.mediaoffice.abudhabi/en/topic/al-dhafra-youth-council/', 'youth'),
      ('https://www.mediaoffice.abudhabi/en/topic/al-dhafra-youth-council/', 'community'),
      ('https://www.mediaoffice.abudhabi/en/topic/al-dhafra-youth-council/', 'knowledge-sharing'),
      ('https://www.mediaoffice.abudhabi/en/community/al-dhafra-youth-council-organises-first-youth-circle-at-liwa-date-festival-2025-empowering-youth-in-agriculture-and-entrepreneurship/', 'youth'),
      ('https://www.mediaoffice.abudhabi/en/community/al-dhafra-youth-council-organises-first-youth-circle-at-liwa-date-festival-2025-empowering-youth-in-agriculture-and-entrepreneurship/', 'agriculture'),
      ('https://www.mediaoffice.abudhabi/en/community/al-dhafra-youth-council-organises-first-youth-circle-at-liwa-date-festival-2025-empowering-youth-in-agriculture-and-entrepreneurship/', 'entrepreneurship'),
      ('https://www.mediaoffice.abudhabi/en/arts-culture/under-the-patronage-of-mansour-bin-zayed-22nd-liwa-dates-festival-to-take-place-in-al-dhafra-region/', 'learning'),
      ('https://www.mediaoffice.abudhabi/en/arts-culture/under-the-patronage-of-mansour-bin-zayed-22nd-liwa-dates-festival-to-take-place-in-al-dhafra-region/', 'agriculture'),
      ('https://visitabudhabi.ae/en/things-to-do/culture/heritage/al-dhafra-fort', 'heritage'),
      ('https://visitabudhabi.ae/en/things-to-do/culture/heritage/al-dhafra-fort', 'storytelling'),
      ('https://visitabudhabi.ae/en/where-to-go/regions/al-dhafra/', 'year-round'),
      ('https://visitabudhabi.ae/en/where-to-go/regions/al-dhafra/', 'visitor-discovery'),
      ('https://visitabudhabi.ae/en/where-to-go/regions/al-dhafra/', 'coast-desert'),
      ('https://www.mediaoffice.abudhabi/en/arts-culture/under-the-patronage-of-hamdan-bin-zayed-liwa-international-festival-2027-liwa-2027-to-take-place-in-al-dhafra-region/', 'culture'),
      ('https://www.mediaoffice.abudhabi/en/arts-culture/under-the-patronage-of-hamdan-bin-zayed-liwa-international-festival-2027-liwa-2027-to-take-place-in-al-dhafra-region/', 'seasonal'),
      ('https://www.mediaoffice.abudhabi/en/arts-culture/under-the-patronage-of-hamdan-bin-zayed-liwa-international-festival-2027-liwa-2027-to-take-place-in-al-dhafra-region/', 'family'),
      ('https://volunteers.ae/en/opportunity/?id=47633', 'volunteering'),
      ('https://volunteers.ae/en/opportunity/?id=47633', 'visitor-hosting'),
      ('https://volunteers.ae/en/opportunity/?id=47633', 'community'),
      ('https://www.volunteers.ae/en/opportunity/?id=46442', 'volunteering'),
      ('https://www.volunteers.ae/en/opportunity/?id=46442', 'health'),
      ('https://www.volunteers.ae/en/opportunity/?id=46442', 'event-support')
  ) as topics(source_url, topic_slug) on topics.source_url = o.source_url
  where o.status = 'published'
  on conflict (opportunity_id, topic_slug) do nothing;
end;
$$;
