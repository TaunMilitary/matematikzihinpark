export interface LevelDefinition {
  level: number;
  title: string;
  minXp: number;
  color: string;
}

export const LEVELS: LevelDefinition[] = [
  { level: 1, title: 'Meraklı', minXp: 0, color: '#0EA5E9' },
  { level: 2, title: 'Kaşif', minXp: 120, color: '#14B8A6' },
  { level: 3, title: 'Araştırmacı', minXp: 300, color: '#6366F1' },
  { level: 4, title: 'Problem Avcısı', minXp: 550, color: '#8B5CF6' },
  { level: 5, title: 'Bilim Ustası', minXp: 900, color: '#10B981' },
  { level: 6, title: 'Matematik Ustası', minXp: 1350, color: '#F59E0B' },
  { level: 7, title: 'Zihin Şampiyonu', minXp: 2000, color: '#E11D48' },
];

export function getLevelForXp(xp: number): {
  current: LevelDefinition;
  next: LevelDefinition | null;
  progressPercent: number;
} {
  let current = LEVELS[0];
  for (const lvl of LEVELS) {
    if (xp >= lvl.minXp) current = lvl;
  }
  const idx = LEVELS.findIndex((l) => l.level === current.level);
  const next = idx < LEVELS.length - 1 ? LEVELS[idx + 1] : null;
  if (!next) {
    return { current, next: null, progressPercent: 100 };
  }
  const span = next.minXp - current.minXp;
  const gained = xp - current.minXp;
  return {
    current,
    next,
    progressPercent: Math.min(100, Math.max(0, Math.round((gained / span) * 100))),
  };
}

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  criteriaText: string;
  category: 'genel' | 'matematik' | 'fen' | 'seri';
}

export const BADGES: BadgeDefinition[] = [
  {
    id: 'ilk_10_soru',
    title: 'İlk 10 Soru',
    description: 'Akıllı soru bankasında 10 soruyu başarıyla çözdün.',
    criteriaText: '10 doğru soru',
    category: 'genel',
  },
  {
    id: 'ilk_konu',
    title: 'İlk Konu Tamamlandı',
    description: 'Bir konunun tüm öğrenme aşamalarını bitirip ustalaştın.',
    criteriaText: '1 konu tamamla',
    category: 'genel',
  },
  {
    id: 'matematik_ustasi',
    title: 'Matematik Ustası',
    description: 'En az 3 Matematik konusunda %80 üzeri ustalık kazandın.',
    criteriaText: '3 Matematik konusu',
    category: 'matematik',
  },
  {
    id: 'bilim_kasifi',
    title: 'Bilim Kaşifi',
    description: 'En az 3 Fen Bilimleri ünitesini keşfettin.',
    criteriaText: '3 Fen ünitesi',
    category: 'fen',
  },
  {
    id: 'seri_7_gun',
    title: '7 Gün Çalışma Serisi',
    description: '7 gün boyunca düzenli çalışma alışkanlığını sürdürdün.',
    criteriaText: '7 günlük seri',
    category: 'seri',
  },
  {
    id: 'hata_avcisi',
    title: 'Hata Avcısı',
    description: 'Yanlış yaptığın 5 soruyu yeniden çözerek doğrusunu öğrendin.',
    criteriaText: '5 hatayı düzelt',
    category: 'genel',
  },
  {
    id: 'yeni_nesil_uzmani',
    title: 'Yeni Nesil Soru Uzmanı',
    description: '3 adet beceri temelli / yeni nesil soruyu doğru çözdün.',
    criteriaText: '3 yeni nesil soru',
    category: 'matematik',
  },
  {
    id: 'deney_ustasi',
    title: 'Deney Ustası',
    description: 'Sanal laboratuvarda en az 3 etkileşimli deney tamamladın.',
    criteriaText: '3 sanal deney',
    category: 'fen',
  },
  {
    id: 'haftanin_yildizi',
    title: 'Haftanın Gelişim Yıldızı',
    description: 'Haftalık hedeflerinden birini %100 tamamladın.',
    criteriaText: '1 haftalık hedef',
    category: 'seri',
  },
];

export interface AvatarItem {
  id: string;
  slot: 'avatar' | 'outfit' | 'backdrop' | 'frame';
  name: string;
  starCost: number;
  previewColor: string;
  symbol: string;
}

export const AVATAR_CATALOG: AvatarItem[] = [
  { id: 'av_astro', slot: 'avatar', name: 'Astronot Kaşif', starCost: 0, previewColor: '#0F1D3A', symbol: '🚀' },
  { id: 'av_bilim', slot: 'avatar', name: 'Laboratuvar Bilgini', starCost: 0, previewColor: '#0F766E', symbol: '🔬' },
  { id: 'av_mat', slot: 'avatar', name: 'Geometri Mimarı', starCost: 0, previewColor: '#4338CA', symbol: '📐' },
  { id: 'av_yildiz', slot: 'avatar', name: 'Gökbilimci', starCost: 30, previewColor: '#7C3AED', symbol: '🔭' },
  { id: 'av_robot', slot: 'avatar', name: 'Robotik Mühendisi', starCost: 50, previewColor: '#0284C7', symbol: '🤖' },

  { id: 'out_classic', slot: 'outfit', name: 'Klasik Önlük', starCost: 0, previewColor: '#1E293B', symbol: '🧥' },
  { id: 'out_space', slot: 'outfit', name: 'Uzay Kıyafeti', starCost: 35, previewColor: '#0D9488', symbol: '🧑‍🚀' },
  { id: 'out_gold', slot: 'outfit', name: 'Şampiyon Cübbesi', starCost: 70, previewColor: '#D97706', symbol: '🏅' },

  { id: 'bg_navy', slot: 'backdrop', name: 'Gece Laciverti', starCost: 0, previewColor: '#0F1D3A', symbol: '🌌' },
  { id: 'bg_teal', slot: 'backdrop', name: 'Turkuaz Laboratuvar', starCost: 20, previewColor: '#0F766E', symbol: '🧪' },
  { id: 'bg_nebula', slot: 'backdrop', name: 'Mor Bulutsu', starCost: 45, previewColor: '#5B21B6', symbol: '✨' },

  { id: 'fr_clean', slot: 'frame', name: 'Sade Çerçeve', starCost: 0, previewColor: '#94A3B8', symbol: '◯' },
  { id: 'fr_turquoise', slot: 'frame', name: 'Turkuaz Halka', starCost: 25, previewColor: '#14B8A6', symbol: '◎' },
  { id: 'fr_gold', slot: 'frame', name: 'Altın Yıldız Çerçevesi', starCost: 60, previewColor: '#F59E0B', symbol: '✪' },
];

export interface FlashcardItem {
  id: string;
  subject: 'matematik' | 'fen';
  topic: string;
  front: string;
  back: string;
  formula?: string;
}

export const FLASHCARDS: FlashcardItem[] = [
  {
    id: 'fc-1',
    subject: 'matematik',
    topic: 'Rasyonel Sayılar',
    front: 'Negatif iki rasyonel sayıyı nasıl sıralarsın?',
    back: 'Önce pozitif gibi sırala, sonra işaretler negatif olduğu için sıralamayı tam tersine çevir. Sıfırdan sola gittikçe sayı küçülür.',
    formula: '3/4 > 1/2  ⇒  -3/4 < -1/2',
  },
  {
    id: 'fc-2',
    subject: 'matematik',
    topic: 'Cebirsel İfadeler',
    front: 'Parantez önündeki eksi (-) işareti nasıl dağıtılır?',
    back: 'Parantez içindeki HER terimin işareti tersine döner (+ ise -, - ise + olur).',
    formula: '-(3x - 5) = -3x + 5',
  },
  {
    id: 'fc-3',
    subject: 'matematik',
    topic: 'Oran ve Orantı',
    front: 'Doğru orantı ile ters orantı arasındaki temel fark nedir?',
    back: 'Doğru orantıda çoklukların bölümü sabittir (çapraz çarpım). Ters orantıda çoklukların çarpımı sabittir (yatay çarpım).',
    formula: 'Doğru: x/y = k  |  Ters: x · y = k',
  },
  {
    id: 'fc-4',
    subject: 'fen',
    topic: 'Uzay Çağı',
    front: 'Yıldızların rengi bize hangi bilimsel bilgiyi verir?',
    back: 'Yüzey sıcaklığını! En sıcak yıldızlar mavi-beyaz, orta sıcaklıktakiler sarı (Güneş), en serin yıldızlar kırmızıdır.',
  },
  {
    id: 'fc-5',
    subject: 'fen',
    topic: 'Kuvvet ve Enerji',
    front: 'Fiziksel anlamda iş (W) yapılmasının iki şartı nedir?',
    back: '1) Cisme kuvvet uygulanmalı, 2) Cisim o kuvvet doğrultusunda yer değiştirmelidir. Birimi Joule’dür.',
    formula: 'W = F × x  (J = N · m)',
  },
  {
    id: 'fc-6',
    subject: 'fen',
    topic: 'Işığın Kırılması',
    front: 'Işık az yoğun ortamdan çok yoğun ortama girince ne olur?',
    back: 'Sürati azalır ve normal çizgisine yaklaşarak kırılır. (Örnek: Havadan suya giren ışık)',
  },
  {
    id: 'fc-7',
    subject: 'fen',
    topic: 'Atomun Yapısı',
    front: 'Nötr bir atomun tanecikleri nerededir ve yükleri nedir?',
    back: 'Çekirdekte Proton (+) ve Nötron (0), katmanlarda Elektron (-) bulunur. Nötr atomda Proton = Elektron.',
  },
  {
    id: 'fc-8',
    subject: 'fen',
    topic: 'Elektrik Devreleri',
    front: 'Evlerdeki lambalar neden paralel bağlanır?',
    back: 'Bir lamba bozulduğunda diğerleri sönmeden aynı parlaklıkta yanmaya devam edebilsin diye.',
  },
];

export const DAILY_SCIENCE_QUESTIONS = [
  {
    id: 'dsq-1',
    question: 'Uzayda astronotlar yan yana dursalar bile telsiz olmadan birbirlerinin sesini neden duyamazlar?',
    options: [
      'Uzay çok soğuk olduğu için ses donar.',
      'Ses dalgaları yayılmak için maddesel ortama ihtiyaç duyar; uzay boşluktur.',
      'Astronot kaskları sesi sadece aşağı yönlendirir.',
    ],
    correctIndex: 1,
    explanation: 'Ses bir mekanik dalgadır ve titreşecek taneciklere (hava, su, katı) ihtiyaç duyar. Uzay neredeyse tamamen boşluk olduğu için ses yayılamaz; iletişim radyo dalgalarıyla sağlanır.',
  },
  {
    id: 'dsq-2',
    question: 'Buz neden suyun dibine batmaz, yüzeyinde yüzer?',
    options: [
      'Buzun yoğunluğu sıvı suyun yoğunluğundan küçüktür.',
      'Buzun içinde hiç su molekülü yoktur.',
      'Yer çekimi buza etki etmez.',
    ],
    correctIndex: 0,
    explanation: 'Su donarken molekülleri düzenli ve boşluklu bir kristal yapı oluşturur, hacmi artar ve yoğunluğu (0,92 g/cm³) sıvı sudan (1 g/cm³) küçük olur. Bu mucizevi özellik göllerdeki canlı yaşamını kışın korur!',
  },
  {
    id: 'dsq-3',
    question: 'Gökyüzü gündüzleri neden mavi görünür?',
    options: [
      'Okyanusların rengi gökyüzüne yansır.',
      'Atmosferdeki gaz molekülleri güneş ışığındaki kısa dalga boylu mavi ışığı diğer renklere göre çok daha fazla saçar.',
      'Uzay aslında mavidir.',
    ],
    correctIndex: 1,
    explanation: 'Güneşten gelen beyaz ışık tüm renkleri içerir. Atmosfer molekülleri mavi ışığı her yöne saçtığı için (Rayleigh saçılması) gökyüzünü mavi görürüz.',
  },
];

export const ESCAPE_ROOM_LEVELS = [
  {
    roomNumber: 1,
    title: 'Rasyonel Kasa Odası',
    story: 'Laboratuvarın ilk kapısı 3 haneli bir şifreyle kilitli. Şifreyi bulmak için rasyonel işlemi çözmelisin!',
    puzzle: 'A = (-1/2 + 3/4) × 20 olduğuna göre kapının şifresi olan A sayısı kaçtır?',
    answer: '5',
    hint: 'Önce parantez içi: -2/4 + 3/4 = 1/4. Sonra 1/4 ile 20’yi çarp!',
  },
  {
    roomNumber: 2,
    title: 'Cebir Terazisi Odası',
    story: 'İkinci kapı bir denge terazisine bağlı. x değerini doğru girmezsen kapı açılmıyor!',
    puzzle: 'Sol kefede 3x + 7, sağ kefede x + 29 var. Terazi dengede olduğuna göre x kaçtır?',
    answer: '11',
    hint: '3x - x = 29 - 7 ⇒ 2x = 22. Şimdi ikiye böl!',
  },
  {
    roomNumber: 3,
    title: 'Orantı Köprüsü Odası',
    story: 'Son kapı! Köprüyü açmak için doğru indirim hesabını girerek çıkış kodunu tamamla.',
    puzzle: '250 TL’lik bir harita %20 indirimle kaç TL’ye düşer?',
    answer: '200',
    hint: '250’nin %20’si 50 TL’dir. 250’den 50 çıkar!',
  },
];

export const SCIENCE_MYSTERIES = [
  {
    id: 'mys-1',
    title: 'Kayıp Parlaklık Vakası',
    clues: [
      'İpucu 1: Kerem devresine yeni bir ampul eklediğinde tüm ampuller birden sönükleşti.',
      'İpucu 2: Bir ampulü gevşettiğinde diğer tüm ampuller aynı anda söndü.',
      'İpucu 3: Pil sayısı değişmedi.',
    ],
    question: 'Kerem ampulleri hangi bağlantı türüyle bağlamıştır ve parlaklığı artırmak için ne yapmalıdır?',
    options: [
      'Seri bağlamıştır; ampulleri paralel bağlamalı veya pil eklemelidir.',
      'Paralel bağlamıştır; pil sayısını azaltmalıdır.',
      'Topraklama yapmıştır; anahtarı açmalıdır.',
    ],
    correctIndex: 0,
    resolution: 'Tebrikler dedektif! Ampul eklenince direncin artması ve bir ampul çıkınca hepsinin sönmesi SERİ BAĞLANTI kanıtıdır.',
  },
  {
    id: 'mys-2',
    title: 'Kırık Görünümlü Kaşık Gizemi',
    clues: [
      'İpucu 1: Cam kaptaki berrak sıvıya bırakılan metal kaşık yüzeyde bükülmüş gibi görünüyor.',
      'İpucu 2: Kaşık sıvıdan çıkarıldığında tamamen düz olduğu görülüyor.',
      'İpucu 3: Işık iki farklı saydam ortamdan geçiyor.',
    ],
    question: 'Bu optik yanılsamayı açıklayan bilimsel olay hangisidir?',
    options: [
      'Işığın soğurulması',
      'Işığın farklı yoğunluktaki ortamlarda sürat değiştirerek kırılması',
      'Statik elektriklenme',
    ],
    correctIndex: 1,
    resolution: 'Doğru tespit! Işık sudan havaya geçerken hızlanır ve normalden uzaklaşarak kırılır; bu yüzden kaşık kırık görünür.',
  },
  {
    id: 'mys-3',
    title: 'Yıldızların Renk Şifresi',
    clues: [
      'İpucu 1: Teleskopla gözlemlenen K yıldızı parlak mavi-beyaz, L yıldızı kırmızı ışık yayıyor.',
      'İpucu 2: İki yıldız da kendi enerjisini üreten doğal ışık kaynağıdır.',
    ],
    question: 'Bu verilere göre K ve L yıldızları hakkında hangi çıkarım kesinlikle doğrudur?',
    options: [
      'L yıldızı K yıldızından daha sıcaktır.',
      'K yıldızının yüzey sıcaklığı L yıldızından daha yüksektir.',
      'K yıldızı aslında bir gezegendir.',
    ],
    correctIndex: 1,
    resolution: 'Harika bilimsel çıkarım! Mavi-beyaz K yıldızı, kırmızı L yıldızına kıyasla çok daha yüksek yüzey sıcaklığına sahiptir.',
  },
];

export const VISUAL_PUZZLES = [
  {
    id: 'vp-1',
    title: 'Kibrit Çöpü Üçgen Örüntüsü',
    description: '1. adımda 1 üçgen (3 çubuk), 2. adımda yan yana 2 üçgen (5 çubuk), 3. adımda 3 üçgen (7 çubuk) yapılıyor. 10. adımda kaç çubuk gerekir?',
    patternNumbers: [3, 5, 7, 9],
    options: ['19', '21', '23', '30'],
    correctIndex: 1,
    explanation: 'Her adımda 2 yeni çubuk eklenir. Genel kural 2n + 1’dir. 10. adım: 2(10) + 1 = 21 çubuk.',
  },
  {
    id: 'vp-2',
    title: 'Simetri Aynası Mantığı',
    description: 'Dijital saat 12:51 gösterirken yatay değil, DİKEY (sağ-sol) bir aynanın karşısına tutulursa saat nasıl görünür?',
    patternNumbers: [1, 2, 5, 1],
    options: ['12:51', '15:21', '12:21', '51:12'],
    correctIndex: 0,
    explanation: '12:51’i sağdan sola ters çevirdiğinde 1, 5→2, 2→5 ve 1 şeklinde simetrik olarak yeniden 12:51 okunur!',
  },
  {
    id: 'vp-3',
    title: 'Sayı Piramidi',
    description: 'Alttaki iki komşu kutunun toplamı üstteki kutuyu veriyor. Alt sıra: [-4], [7], [-2]. En tepedeki kutuda hangi sayı olur?',
    patternNumbers: [-4, 7, -2],
    options: ['5', '8', '9', '11'],
    correctIndex: 1,
    explanation: 'Orta sıra: (-4 + 7) = 3 ve (7 + -2) = 5. Tepe kutusu: 3 + 5 = 8!',
  },
];
