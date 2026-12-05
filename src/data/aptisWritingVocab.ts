import { DeckInfo, VocabCard } from '../types/vocab';

export const DECKS: DeckInfo[] = [
  // NHÓM A: 6 BỘ THEO CHỨC NĂNG BÀI VIẾT (ĐƠN GIẢN -> B2)
  {
    id: 'fn-connectors',
    group: 'function',
    title: 'Chức năng 1: Từ nối & Khung chuyển ý',
    subtitle: 'Nối câu mượt mà cho Part 2, 3 & 4 (because, however, moreover...)',
    icon: '🔗',
  },
  {
    id: 'fn-part2',
    group: 'function',
    title: 'Chức năng 2: Sở thích & Quá khứ (Part 2)',
    subtitle: 'Từ cốt lõi cho Hiện tại & Kể chuyện The last time',
    icon: '⭐',
  },
  {
    id: 'fn-pros',
    group: 'function',
    title: 'Chức năng 3: Cụm Lợi ích vạn năng',
    subtitle: 'Dùng trả lời mọi câu hỏi Why? (Đơn giản -> B2)',
    icon: '🟢',
  },
  {
    id: 'fn-cons',
    group: 'function',
    title: 'Chức năng 4: Cụm Tác hại & Vấn đề',
    subtitle: 'Dùng phản biện Part 3 & Phàn nàn Part 4',
    icon: '🔴',
  },
  {
    id: 'fn-part3',
    group: 'function',
    title: 'Chức năng 5: Khuyên bảo & Quan điểm (Part 3)',
    subtitle: 'Trả lời phòng Chat: Đưa lời khuyên & Đồng ý/Phản đối',
    icon: '💬',
  },
  {
    id: 'fn-part4',
    group: 'function',
    title: 'Chức năng 6: Từ Vàng 2 Email (Part 4)',
    subtitle: 'Đối lập Email Bạn thân (Informal) & Quản lý CLB (Formal)',
    icon: '📧',
  },

  // NHÓM B: 6 BỘ THỰC CHIẾN THEO CHỦ ĐỀ CÂU LẠC BỘ
  {
    id: 'club-travel',
    group: 'club',
    title: 'Thực chiến CLB 1: Travel Club (Du lịch)',
    subtitle: 'Địa điểm, phương tiện, bảo vệ môi trường du lịch',
    icon: '✈️',
  },
  {
    id: 'club-food',
    group: 'club',
    title: 'Thực chiến CLB 2: Food Club (Ẩm thực)',
    subtitle: 'Tự nấu ăn tại nhà vs Đồ ăn nhanh, lớp học nấu ăn',
    icon: '🍲',
  },
  {
    id: 'club-social',
    group: 'club',
    title: 'Thực chiến CLB 3: Social Club (Kết bạn)',
    subtitle: 'Giao lưu trực tiếp vs Kết bạn qua mạng, họp mặt CLB',
    icon: '🤝',
  },
  {
    id: 'club-music',
    group: 'club',
    title: 'Thực chiến CLB 4: Music Club (Âm nhạc)',
    subtitle: 'Buổi hòa nhạc, giải quyết tiếng ồn, nhạc cụ',
    icon: '🎵',
  },
  {
    id: 'club-english',
    group: 'club',
    title: 'Thực chiến CLB 5: English & Language Club',
    subtitle: 'Cách học ngoại ngữ, tự tin nói trước đám đông, sự nghiệp',
    icon: '🗣️',
  },
  {
    id: 'club-reading',
    group: 'club',
    title: 'Thực chiến CLB 6: Reading & Art Club',
    subtitle: 'Sách giấy vs E-book, thiết kế thư viện mới, triển lãm',
    icon: '📚',
  },
];

type RawItem = [
  string, // word
  string, // ipa
  string, // readTip
  string, // pos
  string, // category
  string, // meaning
  string, // example
  string[]?, // collocations
  string? // spellingTrap
];

function buildCards(deckId: string, items: RawItem[]): VocabCard[] {
  return items.map((it, idx) => ({
    id: `${deckId}-${String(idx + 1).padStart(2, '0')}`,
    deckId,
    order: idx + 1,
    word: it[0],
    ipa: it[1],
    readTip: it[2],
    pos: it[3],
    category: it[4],
    meaning: it[5],
    example: it[6],
    collocations: it[7],
    spellingTrap: it[8],
  }));
}

export const VOCAB_CARDS: VocabCard[] = [
  // 1. TỪ NỐI & KHUNG CHUYỂN Ý
  ...buildCards('fn-connectors', [
    ['because', '/bɪˈkɒz/', 'bì-KHÓZ (nhấn âm 2)', 'conj. • B1', 'Connectors', 'bởi vì (nêu lý do)', 'I like cooking at home because it helps me save money.', ['because of + N'], 'Không đặt dấu phẩy trước because ở giữa câu!'],
    ['however', '/haʊˈev.ər/', 'hao-ÉV-vờ (nhấn âm ÉV)', 'adv. • B2', 'Connectors', 'tuy nhiên (lật ngược ý)', 'However, I think reading books is very important.', ['However, I think...'], 'Luôn có dấu phẩy ngay sau However,'],
    ['moreover', '/ˌmɔːˈrəʊ.vər/', 'mo-RÂU-vờ', 'adv. • B2', 'Connectors', 'hơn nữa (thêm ý câu 2)', 'Moreover, I usually cook for my family at weekends.', ['Moreover, I usually...']],
    ['in addition', '/ɪn əˈdɪʃ.ən/', 'in ờ-ĐÍ-shần (cong lưỡi sh)', 'phrase • B2', 'Connectors', 'thêm vào đó (thay cho Moreover)', 'In addition, I often read before going to bed.', ['In addition, I often...'], 'addition có 2 chữ d!'],
    ['therefore', '/ˈðeə.fɔːr/', 'ĐE-pho (nhấn âm đầu)', 'adv. • B2', 'Connectors', 'vì vậy, do đó (mở đoạn đề xuất)', 'Therefore, I would like to give two ideas.', ['Therefore, we should...'], 'Nhớ chữ e ở giữa: there + fore'],
    ['personally', '/ˈpɜː.sən.əl.i/', 'PỚ-sần-nơ-lì (nhấn âm 1 PỚ)', 'adv. • B2', 'Connectors', 'cá nhân tôi thì...', 'Personally, I prefer cooking meals at home.', ['Personally, I prefer...'], 'person (1 chữ n) + al + ly = 1 chữ n, 2 chữ l!'],
    ['honestly', '/ˈɒn.ɪst.li/', 'Ó-nịt-s-lì (CÂM chữ H đầu!)', 'adv. • B2', 'Connectors', 'thật lòng mà nói', 'Honestly, I feel very happy about this news.', ['Honestly, I feel...'], 'Câm chữ H khi đọc, nhưng khi viết phải có H!'],
    ['firstly', '/ˈfɜːst.li/', 'PHỚT-s-lì', 'adv. • B1', 'Connectors', 'đầu tiên là (ý tưởng 1)', 'Firstly, it would be a great idea if the club could open a free class.', ['Firstly, ... Secondly, ...']],
    ['secondly', '/ˈsek.ənd.li/', 'SÉK-khần-lì', 'adv. • B1', 'Connectors', 'thứ hai là (ý tưởng 2)', 'Secondly, the club should share short videos online.', ['Firstly, ... Secondly, ...']],
    ['although', '/ɔːlˈðəʊ/', 'ôn-ĐÂU (nhấn âm 2)', 'conj. • B2', 'Connectors', 'mặc dù (câu phức ăn điểm B2)', 'Although it rained heavily, we still had a wonderful trip.', ['Although S + V, S + V'], 'Không dùng but ở vế sau khi đã có Although!'],
    ['according to', '/əˈkɔː.dɪŋ tuː/', 'ờ-KHO-đình tu', 'prep. • B2', 'Connectors', 'theo như (thông báo)', 'According to the notice, our club plans to hold a meeting.', ['According to the notice,'], '2 chữ c: ac-cor-ding'],
    ['for example', '/fɔːr ɪɡˈzɑːm.pəl/', 'pho ịch-ZÁM-pồ', 'phrase • B1', 'Connectors', 'ví dụ như', 'For example, I often play badminton on Sundays.', ['for instance']],
  ]),

  // 2. SỞ THÍCH & QUÁ KHỨ (PART 2)
  ...buildCards('fn-part2', [
    ['keen on', '/kiːn ɒn/', 'kin on (kéo dài âm i)', 'adj. • B2', 'Verbs_Likes', 'rất yêu thích (+ V-ing)', 'I am really keen on travelling with my family.', ['be keen on + V-ing'], 'Sau keen on động từ BẮT BUỘC thêm -ing!'],
    ['prefer', '/prɪˈfɜːr/', 'prì-PHƠ (nhấn âm 2 PHƠ)', 'v. • B1', 'Verbs_Likes', 'thích cái gì hơn (+ V-ing)', 'Personally, I prefer reading paper books at home.', ['prefer V-ing to V-ing']],
    ['passionate about', '/ˈpæʃ.ən.ət əˈbaʊt/', 'PÁT-shần-nợt ờ-BAO-t', 'adj. • B2', 'Verbs_Likes', 'đam mê (+ V-ing / N)', 'I joined the club because I am passionate about music.', ['passionate about + V-ing'], '2 chữ s: pas-sion-ate'],
    ['usually', '/ˈjuː.ʒu.ə.li/', 'DIÚ-du-ơ-lì', 'adv. • B1', 'Adverbs', 'thường xuyên', 'Moreover, I usually cook dinner for my mother.', ['usually + V']],
    ['often', '/ˈɒf.ən/', 'ÓP-phần (câm chữ t)', 'adv. • B1', 'Adverbs', 'thường hay', 'In addition, I often listen to pop music in the evening.', ['often + V'], 'Mẹo viết: of + ten (số 10) = often (không viết offen)!'],
    ['memorable', '/ˈmem.ər.ə.bəl/', 'MÉ-mơ-rơ-bồ (nhấn âm 1)', 'adj. • B2', 'Adjectives', 'đáng nhớ (trải nghiệm)', 'It was truly a memorable experience for me.', ['a memorable experience'], 'memor + able = memorable (KHÔNG có chữ i)!'],
    ['experience', '/ɪkˈspɪə.ri.əns/', 'ịch-SPÍA-ri-ần-s', 'n. • B2', 'Nouns', 'trải nghiệm, kinh nghiệm', 'Visiting Da Nang was truly a memorable experience.', ['memorable experience', 'work experience'], 'Cả 3 đều là chữ e: ex-pe-ri-ence (không có chữ a)!'],
    ['truly', '/ˈtruː.li/', 'TRU-lì', 'adv. • B2', 'Adverbs', 'thực sự, quả thực', 'It was truly a wonderful day with my close friends.', ['truly memorable'], 'Bỏ chữ e của true: t-r-u-l-y!'],
    ['relaxed', '/rɪˈlækst/', 'rì-LẮK-st (bật âm st cuối)', 'adj. • B1', 'Adjectives', 'cảm thấy thư giãn, thoải mái', 'Cooking at home makes me feel relaxed and happy.', ['feel relaxed'], 'Sau feel phải có đuôi -ed: feel relaxed (không viết relaxs)!'],
    ['close friends', '/kləʊs frendz/', 'KLÂU-s phren-đz (bật âm K đầu)', 'n. • B1', 'Nouns', 'những người bạn thân', 'I played soccer with my close friends last weekend.', ['best friends'], 'Mẹo chữ bạn bè: fri (Friday) + end + s = friends!'],
  ]),

  // 3. CỤM LỢI ÍCH VẠN NĂNG (PROS)
  ...buildCards('fn-pros', [
    ['relieve stress', '/rɪˈliːv stres/', 'rì-LÍV strét-s', 'v. phrase • B2', 'Verb_Phrases', 'giải tỏa căng thẳng (xả stress)', 'Listening to music helps me relieve stress after work.', ['reduce stress'], 'r-e-l-i-e-v-e + s-t-r-e-s-s (1 chữ e, 2 chữ s)!'],
    ['refresh my mind', '/rɪˈfreʃ maɪ maɪnd/', 'rì-PHRÉT-sh mai main-đ', 'v. phrase • B2', 'Verb_Phrases', 'làm mới đầu óc, tỉnh táo tinh thần', 'Walking in the park helps me refresh my mind.', ['refresh our minds']],
    ['recharge my batteries', '/ˌriːˈtʃɑːdʒ maɪ ˈbæt.ər.iz/', 'ri-CHA-dʒ mai BÁT-tơ-ri-z', 'idiom • B2', 'Verb_Phrases', 'nạp lại năng lượng', 'The trip helped me recharge my batteries.', ['help me recharge my batteries'], 'Nhớ chữ my ở giữa và đuôi -ies của batteries!'],
    ['stay healthy', '/steɪ ˈhel.θi/', 'stây HÉO-thì', 'v. phrase • B1', 'Verb_Phrases', 'giữ gìn sức khỏe', 'Cooking meals at home helps us stay healthy.', ['stay healthy and keep fit']],
    ['save time', '/seɪv taɪm/', 'sây-v tham', 'v. phrase • B1', 'Verb_Phrases', 'tiết kiệm thời gian', 'Shopping online helps busy workers save time.', ['save a lot of time']],
    ['save money', '/seɪv ˈmʌn.i/', 'sây-v MẤN-nì', 'v. phrase • B1', 'Verb_Phrases', 'tiết kiệm tiền bạc', 'Preparing breakfast at home helps me save money.', ['save time and money']],
    ['learn new things', '/lɜːn njuː θɪŋz/', 'lơn niu thinh-z', 'v. phrase • B1', 'Verb_Phrases', 'học hỏi những điều mới (Bậc 1)', 'Reading books is important because it helps us learn new things.', ['learn new skills']],
    ['gain useful knowledge', '/ɡeɪn ˈjuːs.fəl ˈnɒl.ɪdʒ/', 'gây-n DIÚS-phồ NÓ-lịdʒ (câm K)', 'v. phrase • B2', 'Verb_Phrases', 'tích lũy kiến thức bổ ích (Bậc 2)', 'Reading history books helps me gain useful knowledge.', ['provide useful knowledge'], 'Chữ K đầu knowledge bị CÂM khi đọc!'],
    ['broaden my horizons', '/ˈbrɔː.dən maɪ həˈraɪ.zənz/', 'BRÓ-đần mai hờ-RAI-zần-z', 'v. phrase • B2', 'Verb_Phrases', 'mở mang tầm mắt, hiểu biết', 'Travelling to new places allows me to broaden my horizons.', ['broaden our horizons']],
    ['like-minded people', '/ˌlaɪkˈmaɪn.dɪd ˈpiː.pəl/', 'LAIK-MAI-địđ PÍ-pồ', 'n. phrase • B2', 'Nouns', 'những người cùng chung sở thích', 'Joining this club helps me meet like-minded people.', ['connect with like-minded people']],
    ['strengthen family bonds', '/ˈstreŋ.θən ˈfæm.əl.i bɒndz/', 'STRENG-thần PHÁM-mơ-lì bon-đz', 'v. phrase • B2', 'Verb_Phrases', 'gắn kết tình cảm gia đình', 'Having dinner together helps strengthen family bonds.', ['build strong bonds']],
    ['boost confidence', '/buːst ˈkɒn.fɪ.dəns/', 'bú-st KHÓN-phi-đần-s', 'v. phrase • B2', 'Verb_Phrases', 'tăng sự tự tin', 'Speaking in public helps young people boost confidence.', ['build confidence']],
  ]),

  // 4. CỤM TÁC HẠI & VẤN ĐỀ (CONS)
  ...buildCards('fn-cons', [
    ['harmful', '/ˈhɑːm.fəl/', 'HAM-phồ', 'adj. • B2', 'Adjectives', 'có hại (cho sức khỏe)', 'Eating too much fast food is harmful to our health.', ['harmful to our health']],
    ['expensive', '/ɪkˈspen.sɪv/', 'ịch-SPÉN-sịv (nhấn âm 2)', 'adj. • B1', 'Adjectives', 'đắt đỏ, tốn kém', 'Eating at restaurants every day is quite expensive.', ['quite expensive']],
    ['inconvenient', '/ˌɪn.kənˈviː.ni.ənt/', 'in-khần-VÍ-ni-ần-t', 'adj. • B2', 'Adjectives', 'bất tiện (đổi lịch, giờ giấc)', 'Meeting on Monday morning is inconvenient for busy workers.', ['convenient (tiện lợi)']],
    ['busy', '/ˈbɪz.i/', 'BÍ-zì (chữ u đọc là i!)', 'adj. • B1', 'Adjectives', 'bận rộn', 'I want to relax after a busy day at work.', ['a busy day at work'], 'Không đọc là bơ-si! Đọc là BÍ-zì!'],
    ['loud noise', '/laʊd nɔɪz/', 'lao-đ noi-z', 'n. phrase • B1', 'Nouns', 'tiếng ồn lớn', 'Neighbors complained about the loud noise on Friday night.', ['reduce the noise']],
    ['disturb neighbors', '/dɪˈstɜːb ˈneɪ.bəz/', 'đì-STỚP NÂY-bờ-z', 'v. phrase • B2', 'Verb_Phrases', 'làm phiền hàng xóm', 'Evening concerts can disturb neighbors who need to rest.', ['surrounding residents']],
    ['pollute the environment', '/pəˈluːt ði ɪnˈvaɪ.rən.mənt/', 'pờ-LÚT đì in-VAI-rần-mần-t', 'v. phrase • B2', 'Verb_Phrases', 'gây ô nhiễm môi trường', 'Travelling by car can pollute the environment.', ['protect the environment']],
    ['eye strain', '/aɪ streɪn/', 'ai STRÂY-n', 'n. phrase • B2', 'Nouns', 'sự mỏi mắt (do nhìn màn hình)', 'Reading on a phone screen for hours causes eye strain.', ['cause eye strain']],
    ['waste of money', '/weɪst ɒv ˈmʌn.i/', 'QUÂY-st ọv MẤN-nì', 'n. phrase • B1', 'Nouns', 'sự lãng phí tiền bạc', 'Buying expensive tickets is a waste of money for students.', ['a waste of time']],
    ['distract', '/dɪˈstrækt/', 'đì-STRẮKT (nhấn âm 2)', 'v. • B2', 'Verbs_Action', 'làm xao nhãng, mất tập trung', 'Smartphones often distract young people from studying.', ['distract someone from V-ing']],
  ]),

  // 5. KHUYÊN BẢO & QUAN ĐIỂM (PART 3)
  ...buildCards('fn-part3', [
    ['in my opinion', '/ɪn maɪ əˈpɪn.jən/', 'in mai ờ-PÍN-nhần', 'phrase • B1', 'Connectors', 'theo ý kiến của tôi', 'In my opinion, you should read for ten minutes before bed.', ['In my view,']],
    ['a great idea', '/ə ɡreɪt aɪˈdɪə/', 'ờ GRÂY-t ai-ĐIA (great vần ây!)', 'n. phrase • B1', 'Nouns', 'một ý tưởng tuyệt vời', 'It would be a great idea if you could join a local club.', ['it would be a great idea if...']],
    ['partly agree', '/ˈpɑːt.li əˈɡriː/', 'PÁT-lì ờ-GRI', 'v. phrase • B2', 'Verbs_Likes', 'đồng ý một phần (dùng kèm However)', 'I partly agree with you because fast food saves time.', ['I partly agree with you'], 'part + ly = partly (nhớ chữ t)!'],
    ['completely agree', '/kəmˈpliːt.li əˈɡriː/', 'khờm-PLÍT-lì ờ-GRI', 'v. phrase • B2', 'Verbs_Likes', 'hoàn toàn đồng ý', 'I completely agree with you that everyone should learn to cook.', ['totally agree']],
    ['important', '/ɪmˈpɔː.tənt/', 'im-PO-tần-t (nhấn âm PO)', 'adj. • B1', 'Adjectives', 'quan trọng (Bậc 1 dễ nhớ)', 'However, I think reading books is very important.', ['very important'], 'Mẹo viết: im + port + ant (con kiến a-n-t) = important!'],
    ['essential', '/ɪˈsen.ʃəl/', 'ì-SEN-shồ (cong lưỡi sh)', 'adj. • B2', 'Adjectives', 'rất cần thiết, thiết yếu (Bậc 2 nâng B2)', 'Cooking skills are essential for young people.', ['essential for us'], '2 chữ s: es-sen-tial'],
    ['daily habit', '/ˈdeɪ.li ˈhæb.ɪt/', 'ĐÂY-lì HÁ-bịt', 'n. phrase • B2', 'Nouns', 'thói quen hằng ngày', 'Reading before bed helps you build a good daily habit.', ['build a daily habit']],
    ['outside', '/ˌaʊtˈsaɪd/', 'ao-t-SAI-đ', 'adv. • B1', 'Adverbs', 'ở bên ngoài, ra ngoài', 'Meeting friends outside is very important because it makes us happy.', ['go outside'], 'Ghép: out + side = outside (nhớ chữ t)!'],
    ['recommend', '/ˌrek.əˈmend/', 'réc-khờ-MEN-đ (nhấn âm 3)', 'v. • B2', 'Verbs_Action', 'khuyên, đề xuất (+ V-ing)', 'I strongly recommend joining an English club.', ['recommend + V-ing'], '1 chữ c, 2 chữ m: re-com-mend!'],
    ['vital role', '/ˈvaɪ.təl rəʊl/', 'VAI-tồ râu', 'n. phrase • B2', 'Nouns', 'vai trò sống còn / quan trọng', 'Traditional music plays a vital role in our culture.', ['play a vital role in']],
  ]),

  // 6. TỪ VÀNG 2 EMAIL (PART 4)
  ...buildCards('fn-part4', [
    ['heard the news', '/hɜːd ðə njuːz/', 'hớt đờ niu-z', 'v. phrase • B1', 'Verb_Phrases', 'nghe tin mới (Mở Email 1 cho bạn)', 'Have you heard the news from our Food Club?', ['hear -> heard']],
    ['worried', '/ˈwʌr.id/', 'QUỚ-rì-đ', 'adj. • B1', 'Adjectives', 'lo lắng (khi CLB báo tin xấu)', 'Honestly, I am very worried about the noise complaint.', ['feel worried about'], '2 chữ r: wor-ried'],
    ['excited', '/ɪkˈsaɪ.tɪd/', 'ịch-SAI-tịđ', 'adj. • B1', 'Adjectives', 'hào hứng, phấn khởi (khi CLB báo tin vui)', 'Honestly, I am really excited about the new trip!', ['feel excited about']],
    ['delighted', '/dɪˈlaɪ.tɪd/', 'đì-LAI-tịđ', 'adj. • B2', 'Adjectives', 'rất vui mừng (từ lịch sự dùng cho Email 2)', 'I feel delighted about this meaningful plan.', ['feel delighted']],
    ['reckon', '/ˈrek.ən/', 'RÉK-khần', 'v. • B2', 'Verbs_Action', 'nghĩ sao, thấy sao (Email thân mật Anh-Anh)', 'What do you reckon? Let me know soon!', ['What do you reckon?']],
    ['notice', '/ˈnəʊ.tɪs/', 'NÂU-tịs', 'n. • B2', 'Nouns', 'thông báo (của Câu lạc bộ)', 'According to the notice, our club will hold an event.', ['according to the notice']],
    ['share my feelings', '/ʃeər maɪ ˈfiː.lɪŋz/', 'she mai PHÍU-lình-z', 'v. phrase • B1', 'Verb_Phrases', 'chia sẻ cảm nghĩ của tôi (Mở Email 2 Bậc 1)', 'I am writing this email to share my feelings and give two ideas.', ['express my thoughts']],
    ['regarding', '/rɪˈɡɑː.dɪŋ/', 'rì-GA-đình', 'prep. • B2', 'Connectors', 'liên quan đến, về việc (thay cho about ở Email 2)', 'I am writing regarding the recent announcement.', ['regarding the plan']],
    ['suggestions', '/səˈdʒes.tʃənz/', 'sờ-CHÉT-chần-z', 'n. • B2', 'Nouns', 'những lời đề xuất, góp ý (thay cho ideas)', 'I would like to offer two constructive suggestions.', ['put forward two suggestions'], '2 chữ g: sug-ges-tions'],
    ['consider', '/kənˈsɪd.ər/', 'khần-SÍ-đờ (nhấn âm 2)', 'v. • B2', 'Verbs_Action', 'xem xét, cân nhắc (Kết Email 2 Bậc 1)', 'I hope you will consider my ideas.', ['take into consideration']],
    ['hearing from you', '/ˈhɪə.rɪŋ frɒm juː/', 'HIA-rình phrôm diu', 'phrase • B2', 'Verb_Phrases', 'nhận được phản hồi từ ngài', 'I look forward to hearing from you soon.', ['look forward to + V-ing'], 'Sau look forward to bắt buộc dùng hearing (-ing)!'],
    ['Yours faithfully', '/jɔːz ˈfeɪθ.fəl.i/', 'do-z PHÂY-th-phu-lì', 'phrase • B2', 'Connectors', 'Trân trọng (Ký kết Email 2 khi mở Dear Sir or Madam)', 'Yours faithfully, Le Trung Tin', ['Dear Sir or Madam -> Yours faithfully'], 'Chữ Yours luôn có s ở cuối!'],
  ]),

  // 7. TRAVEL CLUB
  ...buildCards('club-travel', [
    ['local area', '/ˈləʊ.kəl ˈeə.ri.ə/', 'LÂU-khồ E-ri-ờ', 'n. phrase • B1', 'Nouns', 'khu vực địa phương', 'Our club wants to attract more tourists to our local area.', ['local market', 'local food']],
    ['tourists', '/ˈtʊə.rɪsts/', 'TUA-rịt-sts', 'n. • B1', 'Nouns', 'khách du lịch', 'More tourists are visiting natural places nowadays.', ['attract tourists']],
    ['behave politely', '/bɪˈheɪv pəˈlaɪt.li/', 'bì-HÂY-v pờ-LAI-t-lì', 'v. phrase • B2', 'Verb_Phrases', 'cư xử lịch sự, văn minh', 'Visitors should behave politely at historical sites.', ['polite behavior']],
    ['public transport', '/ˈpʌb.lɪk ˈtræns.pɔːt/', 'PẮP-lịch TRÁN-s-pot', 'n. phrase • B2', 'Nouns', 'phương tiện giao thông công cộng (xe buýt, tàu)', 'Using public transport helps protect the environment.', ['take the bus']],
    ['rubbish bins', '/ˈrʌb.ɪʃ bɪnz/', 'RẮP-bịsh bin-z', 'n. phrase • B1', 'Nouns', 'thùng đựng rác', 'The club should put more rubbish bins at the beach.', ['leave rubbish behind']],
    ['sightseeing', '/ˈsaɪtˌsiː.ɪŋ/', 'SAI-t-si-ình', 'n. • B2', 'Nouns', 'việc ngắm cảnh, tham quan', 'Because of bad weather, we could not go sightseeing.', ['go sightseeing']],
    ['destinations', '/ˌdes.tɪˈneɪ.ʃənz/', 'đét-stì-NÂY-shần-z', 'n. • B2', 'Nouns', 'các điểm đến du lịch', 'Ha Long Bay is one of the most famous destinations.', ['popular destinations']],
    ['abroad', '/əˈbrɔːd/', 'ờ-BRÓ-đ (âm o dài)', 'adv. • B2', 'Adverbs', 'ở nước ngoài, ra nước ngoài', 'Travelling abroad for the first time can be difficult.', ['travel abroad']],
  ]),

  // 8. FOOD CLUB
  ...buildCards('club-food', [
    ['homemade meals', '/ˌhəʊmˈmeɪd miːlz/', 'hâum-MÂY-đ miu-z', 'n. phrase • B2', 'Nouns', 'các bữa ăn tự nấu tại nhà', 'Preparing homemade meals is healthier than eating out.', ['delicious meals']],
    ['fast food', '/fɑːst fuːd/', 'phát-st phuđ', 'n. phrase • B1', 'Nouns', 'đồ ăn nhanh', 'Many young people eat too much fast food when they are busy.', ['avoid fast food']],
    ['cooking class', '/ˈkʊk.ɪŋ klɑːs/', 'KHÚK-khình khlát-s', 'n. phrase • B1', 'Nouns', 'lớp học nấu ăn', 'The club could open a free cooking class on Sundays.', ['cooking workshop']],
    ['short videos', '/ʃɔːt ˈvɪd.i.əʊz/', 'shot VÍ-đi-âu-z', 'n. phrase • B1', 'Nouns', 'các video hướng dẫn ngắn', 'We should make short cooking videos for busy students.', ['video tutorials']],
    ['recipes', '/ˈres.ɪ.piz/', 'RÉT-sì-pì-z (3 âm tiết!)', 'n. • B2', 'Nouns', 'công thức nấu ăn', 'Members can share easy 15-minute recipes online.', ['healthy recipes'], 'Không đọc là ri-xai-p! Đọc là RÉT-sì-pì!'],
    ['ingredients', '/ɪnˈɡriː.di.ənts/', 'in-GRI-đi-ần-ts', 'n. • B2', 'Nouns', 'nguyên liệu nấu ăn tươi sạch', 'At local markets, we can buy fresh ingredients cheaply.', ['fresh ingredients']],
    ['nutrition', '/njuːˈtrɪʃ.ən/', 'niu-TRÍ-shần', 'n. • B2', 'Nouns', 'chế độ dinh dưỡng', 'Cooking at home helps us control food nutrition.', ['healthy nutrition']],
    ['famous chef', '/ˈfeɪ.məs ʃef/', 'PHÂY-mợs SHÉP (ch đọc là sh!)', 'n. phrase • B1', 'Nouns', 'đầu bếp nổi tiếng', 'The club could invite a famous chef to share tips.', ['professional chef']],
  ]),

  // 9. SOCIAL CLUB
  ...buildCards('club-social', [
    ['face-to-face meetings', '/ˌfeɪs.təˈfeɪs ˈmiː.tɪŋz/', 'PHÂY-s-tờ-PHÂY-s MÍ-tình-z', 'n. phrase • B2', 'Nouns', 'các buổi gặp mặt trực tiếp ngoài đời', 'Our Social Club wants to organize monthly face-to-face meetings.', ['meet in person']],
    ['social media', '/ˌsəʊ.ʃəl ˈmiː.di.ə/', 'SÂU-shồ MÍ-đi-ờ', 'n. phrase • B1', 'Nouns', 'mạng xã hội', 'Social media helps us connect with people quickly.', ['online groups']],
    ['central park', '/ˈsen.trəl pɑːk/', 'SEN-trồ pác-k', 'n. phrase • B1', 'Nouns', 'công viên trung tâm (địa điểm họp CLB)', 'We should meet at the central park on Sunday mornings.', ['garden cafe']],
    ['all age groups', '/ɔːl eɪdʒ ɡruːps/', 'ôn ây-dʒ grúp-s', 'n. phrase • B2', 'Nouns', 'mọi lứa tuổi (cả người trẻ lẫn người lớn tuổi)', 'A quiet cafe is suitable for members of all age groups.', ['young and older people']],
    ['make friends', '/meɪk frendz/', 'mây-k phren-đz', 'v. phrase • B1', 'Verb_Phrases', 'kết bạn mới', 'Joining local clubs is the best way to make friends.', ['make new friends']],
    ['give advice', '/ɡɪv ədˈvaɪs/', 'gíp ợt-VAI-s (nhấn âm 2)', 'v. phrase • B1', 'Verb_Phrases', 'đưa ra lời khuyên (danh từ không đếm được)', 'Can you give me some advice on making friends?', ['some useful advice'], 'Danh từ là advice (c), động từ là advise (s)!'],
    ['coffee shop', '/ˈkɒf.i ʃɒp/', 'KHÓP-phì shóp', 'n. phrase • B1', 'Nouns', 'quán cà phê', 'We often hang out at a quiet coffee shop at weekends.', ['go out for coffee']],
    ['retirees', '/rɪˌtaɪəˈriːz/', 'rì-tai-ơ-RI-z', 'n. • B2', 'Nouns', 'người đã nghỉ hưu / người lớn tuổi', 'Sunday morning is free for students, workers, and retirees.', ['elderly members']],
  ]),

  // 10. MUSIC CLUB
  ...buildCards('club-music', [
    ['live concerts', '/laɪv ˈkɒn.səts/', 'LAI-v KHÓN-sợt-s (live đọc là laiv!)', 'n. phrase • B2', 'Nouns', 'các buổi biểu diễn âm nhạc trực tiếp', 'Our Music Club holds live concerts every Friday evening.', ['attend a concert']],
    ['Saturday afternoon', '/ˈsæt.ə.deɪ ˌɑːf.təˈnuːn/', 'SÁT-tơ-đây áp-tơ-NUN', 'n. phrase • B1', 'Nouns', 'chiều Thứ Bảy (giờ vàng đề xuất đổi lịch)', 'We should move the concert to Saturday afternoon.', ['Sunday morning']],
    ['quiet place', '/ˈkwaɪ.ət pleɪs/', 'KHOAI-ợt plây-s (2 âm khoai-ợt!)', 'n. phrase • B1', 'Nouns', 'không gian yên tĩnh (để nghỉ ngơi)', 'Neighbors need a quiet place to rest after work.', ['quiet environment'], 'Yên tĩnh là quiet (q-u-i-e-t), khác với quite (khá)!'],
    ['close windows', '/kləʊz ˈwɪn.dəʊz/', 'klâu-z QUIN-đâu-z', 'v. phrase • B1', 'Verb_Phrases', 'đóng kín cửa sổ (giải pháp giảm ồn đơn giản)', 'The club should close all windows during the music show.', ['soundproof curtains']],
    ['musical instruments', '/ˈmjuː.zɪ.kəl ˈɪn.strə.mənts/', 'MIU-zì-khồ ÍN-strơ-mần-ts', 'n. phrase • B2', 'Nouns', 'nhạc cụ (đàn piano, guitar...)', 'Learning musical instruments helps children be creative.', ['play the piano']],
    ['traditional music', '/trəˈdɪʃ.ən.əl ˈmjuː.zɪk/', 'trờ-ĐÍ-shần-nồ MIU-zịch', 'n. phrase • B2', 'Nouns', 'âm nhạc truyền thống / dân gian', 'Traditional music plays an important role in our culture.', ['national culture']],
    ['pop songs', '/pɒp sɒŋz/', 'póp song-z', 'n. phrase • B1', 'Nouns', 'các bài hát nhạc trẻ / nhạc Pop', 'Last night, I listened to my favorite pop songs at home.', ['listen to music']],
    ['turn down the volume', '/tɜːn daʊn ðə ˈvɒl.juːm/', 'tơn đao-n đờ VÓ-lium', 'v. phrase • B2', 'Verb_Phrases', 'vặn nhỏ âm lượng loa xuống', 'We should turn down the volume after 9 p.m.', ['reduce loud noise']],
  ]),

  // 11. ENGLISH & LANGUAGE CLUB
  ...buildCards('club-english', [
    ['speaking skills', '/ˈspiː.kɪŋ skɪlz/', 'SPÍ-khình skiu-z', 'n. phrase • B1', 'Nouns', 'kỹ năng nói tiếng Anh', 'I joined the club to improve my English speaking skills.', ['improve my skills']],
    ['public speaking event', '/ˈpʌb.lɪk ˈspiː.kɪŋ ɪˈvent/', 'PẮP-lịch SPÍ-khình ì-VEN-t', 'n. phrase • B2', 'Nouns', 'sự kiện hùng biện / nói trước công chúng', 'Our English Club will organize a public speaking event.', ['speak in public']],
    ['guest speaker', '/ɡest ˈspiː.kər/', 'ghét-st SPÍ-khờ (câm chữ u)', 'n. phrase • B2', 'Nouns', 'diễn giả khách mời', 'We should invite an experienced teacher as a guest speaker.', ['popular teacher']],
    ['subtitles', '/ˈsʌbˌtaɪ.təlz/', 'SẮP-tai-tồ-z', 'n. • B2', 'Nouns', 'phụ đề phim', 'I learn English by watching movies with English subtitles.', ['watch English movies']],
    ['pronunciation', '/prəˌnʌn.siˈeɪ.ʃən/', 'prờ-năn-si-ÂY-shần', 'n. • B2', 'Nouns', 'cách phát âm', 'Practicing every day helps me improve my pronunciation.', ['clear pronunciation'], 'Giữa từ là NUN (pro-nun-ci-a-tion), KHÔNG có chữ o như pronounce!'],
    ['career opportunities', '/kəˈrɪər ˌɒp.əˈtjuː.nə.tiz/', 'khờ-RIA óp-pơ-TIU-nơ-tì-z', 'n. phrase • B2', 'Nouns', 'cơ hội nghề nghiệp', 'Having a B2 certificate opens up good career opportunities.', ['better jobs']],
    ['shy', '/ʃaɪ/', 'shai (cong lưỡi sh)', 'adj. • B1', 'Adjectives', 'ngại ngùng, rụt rè (khi nói tiếng Anh)', 'Many members feel shy when speaking in front of people.', ['become confident']],
    ['foreigners', '/ˈfɒr.ə.nəz/', 'PHO-rờ-nờ-z (câm chữ g!)', 'n. • B2', 'Nouns', 'người nước ngoài', 'Practicing with foreigners helps us speak naturally.', ['native speakers']],
  ]),

  // 12. READING & ART CLUB
  ...buildCards('club-reading', [
    ['paper books', '/ˈpeɪ.pər bʊks/', 'PÂY-pờ búk-s', 'n. phrase • B1', 'Nouns', 'sách giấy truyền thống', 'I prefer reading paper books because it protects my eyes.', ['e-books (sách điện tử)']],
    ['history book', '/ˈhɪs.tər.i bʊk/', 'HÍT-stơ-rì búk (2-3 âm gọn)', 'n. phrase • B1', 'Nouns', 'cuốn sách lịch sử', 'Last week, I read an interesting history book at home.', ['novels (tiểu thuyết)']],
    ['local library', '/ˈləʊ.kəl ˈlaɪ.brər.i/', 'LÂU-khồ LAI-brơ-rì', 'n. phrase • B1', 'Nouns', 'thư viện địa phương', 'Our club is giving ideas for the new local library design.', ['quiet reading room']],
    ['comfortable chairs', '/ˈkʌm.fə.tə.bəl tʃeəz/', 'KHẤM-phơ-tơ-bồ che-z (nuốt âm or!)', 'n. phrase • B2', 'Nouns', 'những chiếc ghế ngồi êm ái', 'The library should have comfortable chairs for older readers.', ['well-lit room'], 'Đọc 3-4 âm gọn KHẤM-phơ-tơ-bồ, không đọc khơm-pho-thờ-bồ!'],
    ['computer zone', '/kəmˈpjuː.tər zəʊn/', 'khờm-PIU-tờ zâu-n', 'n. phrase • B1', 'Nouns', 'khu vực máy tính / kỹ thuật số (cho giới trẻ)', 'Adding a computer zone will attract many young students.', ['digital area']],
    ['famous artist', '/ˈfeɪ.məs ˈɑː.tɪst/', 'PHÂY-mợs A-tịt-st', 'n. phrase • B1', 'Nouns', 'họa sĩ / nghệ sĩ nổi tiếng (Art Club)', 'Our Art Club plans to invite a famous artist to give a talk.', ['young generation']],
    ['protect my eyes', '/prəˈtekt maɪ aɪz/', 'prờ-TÉKT mai ai-z', 'v. phrase • B1', 'Verb_Phrases', 'bảo vệ đôi mắt của tôi', 'Reading paper books instead of screens helps protect my eyes.', ['sleep better']],
    ['before bed', '/bɪˈfɔːr bed/', 'bì-PHO bét', 'phrase • B1', 'Adverbs', 'trước khi đi ngủ', 'You should spend ten minutes reading a book before bed.', ['go to bed']],
  ]),
];
