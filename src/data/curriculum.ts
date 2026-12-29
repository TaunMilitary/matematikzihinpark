import { TopicUnit } from '../models/types';

export const OFFICIAL_MEB_SOURCES = [
  {
    name: 'Türkiye Yüzyılı Maarif Modeli Portalı',
    url: 'https://tymm.meb.gov.tr/',
    description: 'Resmî öğretim programları, tema çerçeveleri ve süreç bileşenleri.',
  },
  {
    name: 'TYMM Öğretim Programları',
    url: 'https://tymm.meb.gov.tr/ogretim-programlari',
    description: '2026–2027 eğitim öğretim yılı ders bazlı güncel öğrenme çıktıları.',
  },
  {
    name: 'MEBİ — Bireysel Öğrenme Platformu',
    url: 'https://mebi.eba.gov.tr/',
    description: 'MEB dijital destek materyalleri ve kazanım pekiştirme kaynakları.',
  },
  {
    name: 'ÖDSGM — Ölçme, Değerlendirme ve Sınav Hizmetleri',
    url: 'https://odsgm.meb.gov.tr/',
    description: 'Örnek sorular, beceri temelli testler ve güncel LGS kılavuzları.',
  },
];

export const FUTURE_GRADES_ROADMAP = [
  {
    grade: 5,
    status: 'Planlandı',
    subjects: ['Matematik', 'Fen Bilimleri', 'Türkçe'],
    note: 'TYMM 5. sınıf modülleri içerik yönetim panelinden aktif edilebilir.',
  },
  {
    grade: 6,
    status: 'Planlandı',
    subjects: ['Matematik', 'Fen Bilimleri', 'Sosyal Bilgiler'],
    note: 'TYMM 6. sınıf sarmal konu haritası mimariye hazırdır.',
  },
  {
    grade: 7,
    status: 'Aktif Sürüm',
    subjects: ['Matematik', 'Fen Bilimleri'],
    note: '2026–2027 TYMM 7. sınıf öğretim programına göre tam destek.',
  },
  {
    grade: 8,
    status: 'Ayrı Gelişim Alanı',
    subjects: ['LGS Beceri Gelişimi (Zorunlu Değil)'],
    note: '8. sınıf konuları 7. sınıflara zorunlu sunulmaz; yalnızca yaşa uygun akıl yürütme bölümü aktiftir.',
  },
];

export const INITIAL_CURRICULUM: TopicUnit[] = [
  // =========================================================================
  // 7. SINIF MATEMATİK — TÜRKİYE YÜZYILI MAARİF MODELİ (2026–2027)
  // =========================================================================
  {
    id: 'mat-7-1-1',
    subject: 'matematik',
    grade: 7,
    themeOrUnit: '1. Tema: Sayılar ve Nicelikler (1)',
    unitOrder: 1,
    topicTitle: 'Rasyonel Sayılar, Ondalık Gösterim ve Sıralama',
    subtopics: [
      'Doğal sayı, tam sayı ve rasyonel sayı ilişkisi',
      'Rasyonel sayıların sayı doğrusunda gösterimi',
      'Devirli ve devirsiz ondalık gösterimler',
      'Rasyonel sayıları karşılaştırma ve sıralama',
    ],
    outcome: {
      code: 'MAT.7.1.1 – MAT.7.1.3',
      title: 'Doğal sayı, tam sayı ve rasyonel sayıları yorumlayabilme, ondalık gösterimlerini yansıtabilme ve sıralayabilme',
      processComponents: [
        'Sayı kümeleri arasındaki kapsama ilişkisini gerçek yaşam durumlarıyla ilişkilendirir.',
        'Paydası 10’un kuvveti yapılabilen veya bölme ile devirli olan ondalık gösterimleri oluşturur.',
        'Pozitif ve negatif rasyonel sayıları sayı doğrusu ve ortak payda/pay stratejileriyle sıralar.',
      ],
      verificationStatus: 'verified_tymm',
      sourceNote: 'MEB 2026–2027 TYMM 7. Sınıf Matematik Öğretim Programı (tymm.meb.gov.tr) tema ve kod yapısıyla doğrulandı.',
    },
    difficulty: 'Kolay',
    estimatedMinutes: 20,
    questionIds: ['q-mat-1', 'q-mat-2', 'q-mat-3', 'q-mat-4'],
    status: 'Yayında',
    origin: 'verified_curriculum',
    mathStages: {
      kesfet: {
        hookQuestion: 'Erzurum’da sabah sıcaklık -2,5 °C, öğlen -2,25 °C ölçüldü. Hava ısındı mı, soğudu mu?',
        dailyLifeExample: 'Termometreler, deniz altı derinlikleri (-3/4 km), mutfak ölçüleri (1/2 su bardağı) ve bankacılık bakiyeleri hep rasyonel sayılarla ifade edilir.',
        whyLearn: 'Tam sayılar arasındaki her kesirli ve negatif değeri kesin olarak ölçebilmek ve karşılaştırabilmek için rasyonel sayıları kavramamız gerekir.',
        interactiveStarter: {
          question: 'Sayı doğrusunda -1 ile -2 tam olarak ortasındaki rasyonel sayı hangisidir?',
          options: ['-1/2', '-3/2', '-5/2', '+3/2'],
          correctIndex: 1,
          feedback: 'Harika başlangıç! -1 ile -2’nin tam ortası -1,5 yani -3/2’dir. Negatif yönde sola gittikçe sayılar küçülür.',
        },
      },
      ogren: {
        chunks: [
          {
            title: 'Rasyonel Sayı Nedir?',
            content: 'a ve b birer tam sayı ve b ≠ 0 olmak üzere a/b biçiminde yazılabilen her sayıya rasyonel sayı denir ve Q harfiyle gösterilir. Her tam sayı, paydasına 1 yazılabildiği için aynı zamanda bir rasyonel sayıdır.',
            keyFormula: 'Q = { a/b | a, b ∈ Z ve b ≠ 0 }',
            visualNote: 'Doğal Sayılar (N) ⊂ Tam Sayılar (Z) ⊂ Rasyonel Sayılar (Q)',
          },
          {
            title: 'Ondalık ve Devirli Gösterim',
            content: 'Bir rasyonel sayının paydası 10, 100, 1000 olacak şekilde genişletilebilir veya pay paydaya bölünür. Bölümde belirli rakamlar sonsuza dek tekrar ediyorsa üstüne devir çizgisi konur (örneğin 1/3 = 0,3̅).',
            keyFormula: '3/4 = 75/100 = 0,75  |  2/9 = 0,2̅',
          },
          {
            title: 'Negatif Rasyonel Sayıları Sıralama',
            content: 'Pozitif sayıları sıralarken büyük olan değer büyüktür. Negatif sayılarda ise sıfırdan uzaklaştıkça (sola gittikçe) sayı küçülür! Önce pozitif gibi sıralayıp ardından işareti tersine çevirmek en güvenli yoldur.',
            keyFormula: '3/4 > 1/2  ⇒  -3/4 < -1/2',
          },
        ],
        solutionMethods: [
          {
            name: 'Yöntem 1: Payda Eşitleme Stratejisi',
            steps: [
              'Verilen rasyonel sayıların paydalarının ortak katını bul.',
              'Her kesri uygun sayıyla genişlet.',
              'Negatif işaretleri unutmayarak payları sayı doğrusundaki konumuna göre sırala.',
            ],
          },
          {
            name: 'Yöntem 2: Yarıma ve Bütüne Yakınlık (Görsel Tahmin)',
            steps: [
              'Sayının 0’a mı, 1/2’ye mi yoksa 1’e mi daha yakın olduğunu belirle.',
              'Örneğin 5/8 yarımdan büyük, 3/7 yarımdan küçüktür; işlem yapmadan 5/8 > 3/7 sonucuna ulaşırsın.',
            ],
          },
        ],
        commonMistakes: [
          {
            mistake: '-3/4 sayısını -1/2 sayısından büyük sanmak.',
            correction: 'Negatif sayılar sıfırdan sola doğru büyüdükçe değer kaybeder: -0,75, -0,50’nin solundadır, yani daha küçüktür.',
          },
          {
            mistake: '0/5 ifadesini tanımsız sanmak.',
            correction: 'Pay 0 olabilir (0/5 = 0). Tanımsız olan durum paydanın 0 olmasıdır (5/0 tanımsızdır).',
          },
        ],
      },
      birlikteCozelim: {
        problemText: 'A = -3/4, B = -2/3 ve C = -5/6 rasyonel sayılarını küçükten büyüğe doğru sıralayalım.',
        steps: [
          {
            stepNumber: 1,
            prompt: 'İlk adım olarak 4, 3 ve 6 paydalarını hangi en küçük ortak paydada eşitlemeliyiz?',
            options: ['6', '12', '18', '24'],
            correctIndex: 1,
            explanation: '4, 3 ve 6’nın en küçük ortak katı 12’dir. Bu sayede tüm paydalar 12 olur.',
            hintOnWrong: 'Hem 4’e, hem 3’e hem de 6’ya kalansız bölünebilen en küçük pozitif sayıyı düşün.',
          },
          {
            stepNumber: 2,
            prompt: 'Paydaları 12 yaptığımızda A, B ve C kesirleri sırasıyla nasıl olur?',
            options: [
              '-9/12, -8/12, -10/12',
              '-6/12, -8/12, -10/12',
              '-9/12, -6/12, -10/12',
              '-9/12, -8/12, -5/12',
            ],
            correctIndex: 0,
            explanation: 'A = (-3×3)/12 = -9/12, B = (-2×4)/12 = -8/12, C = (-5×2)/12 = -10/12.',
            hintOnWrong: 'Her kesrin hem payını hem paydasını aynı sayıyla çarpmalısın (3, 4 ve 2).',
          },
          {
            stepNumber: 3,
            prompt: 'Şimdi -9/12, -8/12 ve -10/12 sayılarını küçükten büyüğe sırala:',
            options: ['B < A < C', 'C < A < B', 'A < B < C', 'C < B < A'],
            correctIndex: 1,
            explanation: 'Sayı doğrusunda en solda -10/12 (C), sonra -9/12 (A), sıfıra en yakın ise -8/12 (B) bulunur. Yani C < A < B.',
            hintOnWrong: 'Negatif sayılarda sayısal değeri sıfırdan en uzak olan en küçüktür (-10 < -9 < -8).',
          },
        ],
      },
      benCozeyimQuestionIds: ['q-mat-1', 'q-mat-2', 'q-mat-3', 'q-mat-4'],
      ustalasBadgeName: 'Rasyonel Sayı Kâşifi',
    },
  },
  {
    id: 'mat-7-1-4',
    subject: 'matematik',
    grade: 7,
    themeOrUnit: '1. Tema: Sayılar ve Nicelikler (1)',
    unitOrder: 2,
    topicTitle: 'Rasyonel Sayılarla İşlemler ve Çok Adımlı Problemler',
    subtopics: [
      'Rasyonel sayılarda toplama ve çıkarma',
      'Rasyonel sayılarda çarpma ve bölme',
      'Rasyonel sayıların kare ve küpleri',
      'Çok adımlı rasyonel sayı problemleri',
    ],
    outcome: {
      code: 'MAT.7.1.4',
      title: 'Rasyonel sayılar ve işlemler içeren gerçek yaşam problemlerini çözebilme',
      processComponents: [
        'İşlem önceliğini koruyarak çok adımlı rasyonel sayı ifadelerini hesaplar.',
        'Negatif rasyonel sayıların tek ve çift kuvvetlerinin işaretini ayırt eder.',
        'Günlük yaşam problemlerini rasyonel sayı modelleriyle çözümler.',
      ],
      verificationStatus: 'verified_tymm',
      sourceNote: 'MEB 2026–2027 TYMM 7. Sınıf Matematik Öğretim Programı MAT.7.1.4 çıktısıyla uyumludur.',
    },
    difficulty: 'Orta',
    estimatedMinutes: 25,
    questionIds: ['q-mat-5', 'q-mat-6', 'q-mat-7', 'q-mat-8'],
    status: 'Yayında',
    origin: 'verified_curriculum',
    mathStages: {
      kesfet: {
        hookQuestion: 'Bir su deposunun 2/5’i doluyken içindeki suyun 1/4’ü kullanılıyor. Depoda kalan su tüm deponun kaçta kaçıdır?',
        dailyLifeExample: 'Harçlık bütçesi planlamak, uzun bir yolculukta kalan mesafeyi hesaplamak veya bir tarifi yarıya indirmek rasyonel sayılarla işlem gerektirir.',
        whyLearn: 'Kesirli ve negatif değerlerle hatasız hesaplama yapabilmek hem fen formüllerinde hem de cebirsel denklemlerde temel güç sağlar.',
        interactiveStarter: {
          question: '(-2/3)² işleminin sonucu pozitif midir, negatif midir?',
          options: ['Pozitiftir (+4/9)', 'Negatiftir (-4/9)', 'Sıfırdır', 'Belirsizdir'],
          correctIndex: 0,
          feedback: 'Doğru! Parantez dışındaki çift kuvvet (2), negatif bir sayıyı kendisiyle çarptığı için sonucu pozitif (+4/9) yapar.',
        },
      },
      ogren: {
        chunks: [
          {
            title: 'Toplama ve Çıkarmada Altın Kural',
            content: 'Paydalar eşitlenmeden toplama veya çıkarma yapılmaz. İşaret kurallarına dikkat et: iki eksi yan yana gelirse artıya dönüşür.',
            keyFormula: 'a/b - (-c/b) = (a + c) / b',
          },
          {
            title: 'Çarpma ve Bölme',
            content: 'Çarpmada paylar kendi arasında, paydalar kendi arasında çarpılır (önce sadeleştirme yapmak işi çok kolaylaştırır). Bölmede birinci kesir aynen yazılır, ikinci kesir ters çevrilip çarpılır.',
            keyFormula: '(a/b) ÷ (c/d) = (a/b) × (d/c)',
          },
          {
            title: 'İşlem Önceliği',
            content: 'Çok adımlı işlemlerde daima şu sırayı izle: 1) Parantez içi, 2) Üslü ifadeler, 3) Çarpma ve bölme (soldan sağa), 4) Toplama ve çıkarma.',
            keyFormula: 'Parantez → Üs → Çarpma/Bölme → Toplama/Çıkarma',
          },
        ],
        solutionMethods: [
          {
            name: 'Yöntem 1: Çarpmada Çapraz Sadeleştirme',
            steps: [
              'Büyük sayıları çarpmadan önce bir pay ile herhangi bir paydayı ortak bölenine böl.',
              'Kalan küçük sayıları çarparak hata riskini sıfıra indir.',
            ],
          },
          {
            name: 'Yöntem 2: Kesir Modeliyle Problem Çözme',
            steps: [
              'Bütünü paydaların çarpımı kadar eşit kutuya böl.',
              'Kullanılan ve kalan parçaları kutular üzerinden sayarak cevabı görselleştir.',
            ],
          },
        ],
        commonMistakes: [
          {
            mistake: 'Toplama işleminden önce çarpmayı yapmayı unutmak.',
            correction: '1/2 + 1/2 × 2/3 işleminde önce 1/2 × 2/3 = 1/3 bulunur, sonra 1/2 ile toplanır.',
          },
          {
            mistake: 'Bölmede birinci kesri ters çevirmek.',
            correction: 'Daima bölen olan İKİNCİ kesir ters çevrilir.',
          },
        ],
      },
      birlikteCozelim: {
        problemText: '(1/2) + (3/4) ÷ (-3/2) işleminin sonucunu adım adım bulalım.',
        steps: [
          {
            stepNumber: 1,
            prompt: 'İşlem önceliğine göre ilk hangi işlemi yapmalıyız?',
            options: ['1/2 + 3/4 toplamasını', '(3/4) ÷ (-3/2) bölmesini', 'Paydaları 8 yapmayı', 'İşaretleri kaldırmayı'],
            correctIndex: 1,
            explanation: 'Bölme işlemi toplamadan önce yapılır.',
            hintOnWrong: 'Toplama mı önce gelir yoksa bölme mi?',
          },
          {
            stepNumber: 2,
            prompt: '(3/4) ÷ (-3/2) işleminin sonucu nedir?',
            options: ['-1/2', '+1/2', '-9/8', '-2'],
            correctIndex: 0,
            explanation: '(3/4) × (-2/3) = -6/12 = -1/2 elde edilir.',
            hintOnWrong: 'İkinci kesri ters çevir: (-2/3). Sonra 3’leri sadeleştir!',
          },
          {
            stepNumber: 3,
            prompt: 'Şimdi (1/2) + (-1/2) işlemini tamamlayalım. Sonuç nedir?',
            options: ['1', '-1', '0', '1/4'],
            correctIndex: 2,
            explanation: 'Bir sayı ile toplama işlemine göre tersinin toplamı 0’dır: 1/2 - 1/2 = 0.',
            hintOnWrong: 'Elinde yarım elma var ve yarım elmayı çıkarıyorsun!',
          },
        ],
      },
      benCozeyimQuestionIds: ['q-mat-5', 'q-mat-6', 'q-mat-7', 'q-mat-8'],
      ustalasBadgeName: 'İşlem Stratejisti',
    },
  },
  {
    id: 'mat-7-2-1',
    subject: 'matematik',
    grade: 7,
    themeOrUnit: '2. Tema: İşlemlerle Cebirsel Düşünme ve Değişimler',
    unitOrder: 3,
    topicTitle: 'Cebirsel İfadelerle İşlemler ve Örüntüler',
    subtopics: [
      'Benzer terimleri belirleme ve toplama-çıkarma',
      'Bir rasyonel sayıyı cebirsel ifadeyle çarpma',
      'Sayı örüntülerinin genel kuralını (n. terim) bulma',
    ],
    outcome: {
      code: 'MAT.7.2.1',
      title: 'Gerçek yaşam ya da matematiksel durumlar üzerinden cebirsel ifadelerle toplama, çıkarma ve rasyonel sayıyla çarpma işlemlerini yorumlayabilme',
      processComponents: [
        'Değişken, katsayı, sabit terim ve benzer terim kavramlarını modellerle açıklar.',
        'Parantez önündeki negatif işareti dağıtarak çıkarma yapar.',
        'Doğrusal örüntülerin genel terimini cebirsel olarak ifade eder.',
      ],
      verificationStatus: 'verified_tymm',
      sourceNote: 'MEB 2026–2027 TYMM 7. Sınıf Matematik Öğretim Programı MAT.7.2.1 çıktısıyla doğrulandı.',
    },
    difficulty: 'Orta',
    estimatedMinutes: 22,
    questionIds: ['q-mat-9', 'q-mat-10', 'q-mat-11'],
    status: 'Yayında',
    origin: 'verified_curriculum',
    mathStages: {
      kesfet: {
        hookQuestion: 'Her gün kumbarasına 15 TL atan ve başlangıçta 40 TL’si olan Deniz’in n. gün sonunda kaç TL’si olur?',
        dailyLifeExample: 'Mobil internet tarifeleri, taksi açılış + kilometre ücretleri ve oyun puan formülleri hep cebirsel ifadelerle yazılır.',
        whyLearn: 'Bilinmeyen sayılarla genel kurallar yazabilmek, tek bir formülle binlerce farklı durumu anında çözmemizi sağlar.',
        interactiveStarter: {
          question: '3x + 5 + 2x - 1 ifadesinin en sade hâli hangisidir?',
          options: ['5x + 4', '6x + 4', '5x + 6', '9x'],
          correctIndex: 0,
          feedback: 'Süper! Benzer terimler kendi aralarında işleme girer: (3x + 2x) = 5x ve (5 - 1) = +4.',
        },
      },
      ogren: {
        chunks: [
          {
            title: 'Benzer Terimler',
            content: 'Aynı değişkene ve aynı üsse sahip terimler benzer terimlerdir (örneğin 4x ve -7x). Elma ile elma toplanır, elma ile sabit sayı toplanmaz!',
            keyFormula: '4x - 7x + 5 = -3x + 5',
          },
          {
            title: 'Dağılma Özelliği ve Eksi İşareti',
            content: 'Bir sayı parantez içindeki tüm terimlerle tek tek çarpılır. Parantez önünde eksi (-) varsa parantez içindeki her terimin işareti değişir.',
            keyFormula: '-2(3x - 4) = -6x + 8',
          },
          {
            title: 'Örüntünün Genel Kuralı',
            content: 'Eşit artışlı örüntülerde artış miktarı n’nin katsayısı olur. İlk terimi yakalamak için eklenen veya çıkarılan sayı sabit terimdir.',
            keyFormula: '5, 8, 11, 14... → Artış 3 → 3n + 2',
          },
        ],
        solutionMethods: [
          {
            name: 'Yöntem 1: Cebir Karolarıyla Somutlaştırma',
            steps: [
              'Her +x için yeşil çubuk, -x için kırmızı çubuk düşün.',
              'Bir yeşil ile bir kırmızı birbirini sıfırlar (sıfır çifti).',
            ],
          },
          {
            name: 'Yöntem 2: Terimleri Gruplama',
            steps: [
              'Değişkenli terimleri altını tek çizerek, sabit terimleri çift çizerek ayır.',
              'Her grubu kendi içinde topla.',
            ],
          },
        ],
        commonMistakes: [
          {
            mistake: '3x + 4 ifadesini 7x yazmak.',
            correction: '4’ün yanında x olmadığı için 3x ile toplanamaz; ifade 3x + 4 olarak kalır.',
          },
          {
            mistake: '-(2x - 5) ifadesini -2x - 5 diye açmak.',
            correction: 'Eksi işareti -5’e de dağılır ve +5 olur: -2x + 5.',
          },
        ],
      },
      birlikteCozelim: {
        problemText: '3(2x - 1) - 2(x - 4) cebirsel ifadesinin en sade hâlini bulalım.',
        steps: [
          {
            stepNumber: 1,
            prompt: 'İlk parantezi açalım: 3(2x - 1) neye eşittir?',
            options: ['6x - 1', '6x - 3', '5x - 3', '6x + 3'],
            correctIndex: 1,
            explanation: '3 hem 2x ile hem -1 ile çarpılır: 6x - 3.',
            hintOnWrong: '3’ü parantezin içindeki ikinci terim (-1) ile çarpmayı unutma.',
          },
          {
            stepNumber: 2,
            prompt: 'İkinci parantezi açalım: -2(x - 4) neye eşittir?',
            options: ['-2x - 8', '-2x + 8', '-2x - 4', '+2x - 8'],
            correctIndex: 1,
            explanation: '(-2) × x = -2x ve (-2) × (-4) = +8 olur.',
            hintOnWrong: 'Eksi ile eksinin çarpımı artı (+) olur!',
          },
          {
            stepNumber: 3,
            prompt: '6x - 3 - 2x + 8 ifadesinde benzer terimleri birleştir:',
            options: ['4x + 5', '8x + 5', '4x - 11', '4x + 11'],
            correctIndex: 0,
            explanation: '6x - 2x = 4x ve -3 + 8 = +5. Sonuç: 4x + 5.',
            hintOnWrong: '6x’ten 2x çıkar, -3’e 8 ekle.',
          },
        ],
      },
      benCozeyimQuestionIds: ['q-mat-9', 'q-mat-10', 'q-mat-11'],
      ustalasBadgeName: 'Cebir Mimarı',
    },
  },
  {
    id: 'mat-7-2-2',
    subject: 'matematik',
    grade: 7,
    themeOrUnit: '2. Tema: İşlemlerle Cebirsel Düşünme ve Değişimler',
    unitOrder: 4,
    topicTitle: 'Birinci Dereceden Bir Bilinmeyenli Denklemler',
    subtopics: [
      'Eşitliğin korunumu ve terazi modeli',
      'Denklem çözme stratejileri',
      'Günlük yaşam problemlerini denklemle çözme',
    ],
    outcome: {
      code: 'MAT.7.2.2',
      title: 'Birinci dereceden bir bilinmeyenli denklem ve eşitsizlik içeren gerçek yaşam problemlerini çözebilme',
      processComponents: [
        'Eşitliğin her iki tarafına aynı işlemi uygulayarak dengeyi korur.',
        'Sözel problemleri matematiksel denklem cümlesine dönüştürür.',
        'Bulduğu çözümü denklemde yerine koyarak doğrular.',
      ],
      verificationStatus: 'verified_tymm',
      sourceNote: 'MEB 2026–2027 TYMM 7. Sınıf Matematik Öğretim Programı MAT.7.2.2 çıktısıyla doğrulandı.',
    },
    difficulty: 'Orta',
    estimatedMinutes: 25,
    questionIds: ['q-mat-12', 'q-mat-13', 'q-mat-14', 'q-mat-15'],
    status: 'Yayında',
    origin: 'verified_curriculum',
    mathStages: {
      kesfet: {
        hookQuestion: 'Bir sayının 3 katının 7 eksiği 20’ye eşitse bu gizemli sayı kaçtır?',
        dailyLifeExample: 'Yaş problemleri, alışverişte birim fiyat bulma ve okul kulüplerindeki üye dağılımı denklemlerle saniyeler içinde çözülür.',
        whyLearn: 'Denklem kurmak, karmaşık görünen sözel bilmeceleri dengeli bir matematik terazisine çevirmektir.',
        interactiveStarter: {
          question: '2x + 5 = 19 denkleminde x kaçtır?',
          options: ['6', '7', '12', '14'],
          correctIndex: 1,
          feedback: 'Tam isabet! Her iki taraftan 5 çıkarınca 2x = 14, ikiye bölünce x = 7 bulunur.',
        },
      },
      ogren: {
        chunks: [
          {
            title: 'Terazi İlkesi (Eşitliğin Korunumu)',
            content: 'Bir eşitliğin her iki tarafına aynı sayı eklenir, çıkarılır, çarpılır veya sıfırdan farklı bir sayıya bölünürse eşitlik bozulmaz.',
            keyFormula: 'ax + b = c  ⇒  ax = c - b  ⇒  x = (c - b)/a',
          },
          {
            title: 'Problemi Denkleme Çevirme Sözlüğü',
            content: '“Bir sayının” = x, “3 katı” = 3x, “5 fazlası” = +5, “yarısı” = x/2. Cümleyi soldan sağa sırayla matematik diline çevir!',
            keyFormula: '“4 fazlasının 2 katı” = 2(x + 4)',
          },
        ],
        solutionMethods: [
          {
            name: 'Yöntem 1: Ters İşlemle Geri Sarma',
            steps: [
              'Bilinmeyene en son yapılan işlemin tersini uygula.',
              'Her adımda x’i yalnız bırak.',
              'Sonucu başlangıç denkleminde yerine koyarak sağlamasını yap!',
            ],
          },
        ],
        commonMistakes: [
          {
            mistake: '“Bir sayının 4 fazlasının 2 katı” ifadesini 2x + 4 yazmak.',
            correction: 'Önce 4 fazlası (x + 4) alınır, sonra tamamının 2 katı alınır: 2(x + 4) = 2x + 8.',
          },
        ],
      },
      birlikteCozelim: {
        problemText: 'Ardışık üç doğal sayının toplamı 54 olduğuna göre en büyük sayı kaçtır?',
        steps: [
          {
            stepNumber: 1,
            prompt: 'En küçük sayıya x dersek, ardışık üç doğal sayıyı nasıl gösteririz?',
            options: ['x, x+2, x+4', 'x, x+1, x+2', 'x, 2x, 3x', 'x-2, x, x+2'],
            correctIndex: 1,
            explanation: 'Ardışık doğal sayılar birer birer artar: x, x+1 ve x+2.',
            hintOnWrong: 'Örneğin 10, 11, 12 sayıları kaçar kaçar artıyor?',
          },
          {
            stepNumber: 2,
            prompt: 'x + (x + 1) + (x + 2) = 54 denklemini düzenlersek ne elde ederiz?',
            options: ['3x + 3 = 54', '3x + 2 = 54', 'x + 3 = 54', '3x = 54'],
            correctIndex: 0,
            explanation: 'Üç tane x toplamı 3x, sabitler 1 + 2 = 3 eder: 3x + 3 = 54.',
            hintOnWrong: 'Kaç tane x var ve 1 + 2 kaç eder?',
          },
          {
            stepNumber: 3,
            prompt: '3x = 51 ⇒ x = 17 bulundu. Soru EN BÜYÜK sayıyı soruyor. Cevap nedir?',
            options: ['17', '18', '19', '20'],
            correctIndex: 2,
            explanation: 'Sayılarımız 17, 18 ve 19’dur. En büyük sayı x + 2 = 19! (Sağlama: 17+18+19 = 54).',
            hintOnWrong: 'En büyük sayı x değil, x + 2’dir!',
          },
        ],
      },
      benCozeyimQuestionIds: ['q-mat-12', 'q-mat-13', 'q-mat-14', 'q-mat-15'],
      ustalasBadgeName: 'Denklem Ustası',
    },
  },
  {
    id: 'mat-7-3-1',
    subject: 'matematik',
    grade: 7,
    themeOrUnit: '3. Tema: Dönüşüm',
    unitOrder: 5,
    topicTitle: 'Yansıma Dönüşümü, Orta Dikme ve Açıortay İnşası',
    subtopics: [
      'Doğruya göre yansıma dönüşümü ve simetri',
      'Yansıma ile orta dikme oluşturma',
      'Açıortay kavramı ve geometrik inşası',
    ],
    outcome: {
      code: 'MAT.7.3.1 – MAT.7.3.2',
      title: 'Şekillerin yansıma dönüşümü altındaki görüntülerine dair çıkarım yapabilme ve bunu orta dikme ile açıortay inşasına yansıtabilme',
      processComponents: [
        'Yansıma dönüşümünde şeklin biçim ve boyutunun korunduğunu, yönünün tersine döndüğünü keşfeder.',
        'Simetri doğrusunun karşılıklı noktaları birleştiren doğru parçasının orta dikmesi olduğunu fark eder.',
        'Katlama ve yansıma yardımıyla açıortayı inşa eder.',
      ],
      verificationStatus: 'verified_tymm',
      sourceNote: 'MEB 2026–2027 TYMM 7. Sınıf Matematik Öğretim Programı Dönüşüm teması MAT.7.3.1–3.2 çıktılarıyla doğrulandı.',
    },
    difficulty: 'Kolay',
    estimatedMinutes: 18,
    questionIds: ['q-mat-16', 'q-mat-17'],
    status: 'Yayında',
    origin: 'verified_curriculum',
    mathStages: {
      kesfet: {
        hookQuestion: 'Bir kelebeğin kanatları veya su yüzeyindeki dağ yansıması neden kusursuz bir dengeye sahiptir?',
        dailyLifeExample: 'Mimari yapılar, geleneksel çini desenleri, köprü tasarımları ve optik aynalar yansıma geometrisine dayanır.',
        whyLearn: 'Yansıma dönüşümünü anlamak, geometrik şekillerin gizli simetrilerini ve açıortay/orta dikme özelliklerini ezbersiz keşfetmeni sağlar.',
        interactiveStarter: {
          question: 'Bir şeklin doğruya göre yansıması alındığında aşağıdakilerden hangisi DEĞİŞİR?',
          options: ['Kenar uzunlukları', 'İç açıları', 'Alanı', 'Konumu ve yönü'],
          correctIndex: 3,
          feedback: 'Doğru! Yansıma bir eşlik dönüşümüdür; boyut ve açılar korunur, yalnızca konum ve yön değişir.',
        },
      },
      ogren: {
        chunks: [
          {
            title: 'Yansıma Dönüşümü',
            content: 'Bir noktanın simetri doğrusuna olan dik uzaklığı, görüntüsünün de simetri doğrusuna olan dik uzaklığına eşittir.',
            keyFormula: '|A, d| = |A′, d|  ve  AA′ ⊥ d',
          },
          {
            title: 'Orta Dikme ve Açıortay Bağlantısı',
            content: 'A ve A′ noktalarını üst üste gelecek biçimde kâğıdı katladığımızda oluşan kat izi AA′ doğru parçasının orta dikmesidir. Bir açının kollarını üst üste katladığımızda oluşan kat izi ise açıortaydır.',
            keyFormula: 'Açıortay açıyı iki eş açıya böler.',
          },
        ],
        solutionMethods: [
          {
            name: 'Yöntem: Köşe Noktalarını Tek Tek Yansıtma',
            steps: [
              'Çokgenin her köşesinden simetri doğrusuna dik çiz ve kaç birim olduğunu say.',
              'Doğrunun diğer tarafına aynı birim kadar ilerleyip yeni köşeyi işaretle.',
              'Yeni köşeleri birleştirerek görüntüyü oluştur.',
            ],
          },
        ],
        commonMistakes: [
          {
            mistake: 'Yansımada şekli döndürmeden sadece kaydırmak (öteleme ile karıştırmak).',
            correction: 'Yansıma ayna görüntüsüdür; sağdaki köşe solda, soldaki köşe sağda görünür.',
          },
        ],
      },
      birlikteCozelim: {
        problemText: 'Ölçüsü 116° olan bir ABC açısının BD açıortayı çiziliyor. ABD açısı kaç derecedir?',
        steps: [
          {
            stepNumber: 1,
            prompt: 'Açıortay bir açıyı nasıl böler?',
            options: ['Üç eş parçaya', 'İki eş parçaya', '90 dereceye tamamlar', '180 dereceye tamamlar'],
            correctIndex: 1,
            explanation: 'Açıortay, açıyı ölçüsü birbirine eşit iki açıya ayırır.',
            hintOnWrong: 'Adı üstünde: açıyı tam ortadan bölen ışın!',
          },
          {
            stepNumber: 2,
            prompt: '116° ÷ 2 işleminin sonucu kaç derecedir?',
            options: ['54°', '56°', '58°', '62°'],
            correctIndex: 2,
            explanation: '116 ÷ 2 = 58° olduğu için m(ABD) = 58° bulunur.',
            hintOnWrong: '100’ün yarısı 50, 16’nın yarısı 8!',
          },
        ],
      },
      benCozeyimQuestionIds: ['q-mat-16', 'q-mat-17'],
      ustalasBadgeName: 'Simetri Ustası',
    },
  },
  {
    id: 'mat-7-1-5',
    subject: 'matematik',
    grade: 7,
    themeOrUnit: '4. Tema: Sayılar ve Nicelikler (2)',
    unitOrder: 6,
    topicTitle: 'Oran, Orantı ve Yüzde Problemleri',
    subtopics: [
      'Doğru ve ters orantılı çokluklar',
      'Orantı sabiti ile gerçek yaşam problemleri',
      'Yüzde hesaplama, zam ve indirim uygulamaları',
    ],
    outcome: {
      code: 'MAT.7.1.5 – MAT.7.1.6',
      title: 'Oran ve orantılı durumları yorumlayabilme, gerçek yaşam problemlerinde doğru/ters orantı ve yüzde ilişkilerini kullanabilme',
      processComponents: [
        'İki çokluğun oranını birim oran üzerinden yorumlar.',
        'Doğru orantı (bölüm sabit) ile ters orantıyı (çarpım sabit) ayırt eder.',
        'Yüzde artış ve azalışlarını günlük ekonomik durumlarda hesaplar.',
      ],
      verificationStatus: 'pending_official_pdf',
      sourceNote: 'TYMM 7. Sınıf “Sayılar ve Nicelikler (2)” tema kapsamı kaynaklarla uyumludur; alt süreç bileşeni ifadeleri için tymm.meb.gov.tr resmî PDF teyidi önerilir.',
    },
    difficulty: 'Orta',
    estimatedMinutes: 24,
    questionIds: ['q-mat-18', 'q-mat-19', 'q-mat-20'],
    status: 'Yayında',
    origin: 'verified_curriculum',
    mathStages: {
      kesfet: {
        hookQuestion: 'Etiket fiyatı 400 TL olan bir spor ayakkabıya önce %20 indirim yapılırsa yeni fiyatı kaç TL olur?',
        dailyLifeExample: 'Harita ölçekleri, mutfak tariflerini 6 kişiden 10 kişiye uyarlama, indirim etiketleri ve hız-zaman ilişkisi hep oran-orantıdır.',
        whyLearn: 'Günlük hayatta en sık karşılaştığın matematik becerisi oran, orantı ve yüzdelerdir.',
        interactiveStarter: {
          question: '3 defter 75 TL ise aynı defterlerden 5 tanesi kaç TL tutar?',
          options: ['100 TL', '125 TL', '150 TL', '115 TL'],
          correctIndex: 1,
          feedback: 'Harika! 1 defter 75 ÷ 3 = 25 TL’dir. 5 defter 5 × 25 = 125 TL eder (Doğru Orantı).',
        },
      },
      ogren: {
        chunks: [
          {
            title: 'Doğru Orantı mı, Ters Orantı mı?',
            content: 'Biri artarken diğeri aynı oranda artıyorsa DOĞRU orantı (çapraz çarpım). Biri artarken diğeri aynı oranda azalıyorsa TERS orantı (karşılıklı yatay çarpım).',
            keyFormula: 'Doğru: x/y = k  |  Ters: x · y = k',
          },
          {
            title: 'Yüzde Artış ve İndirim Kısayolu',
            content: 'Bir sayının %20 indirimli hâli o sayının %80’idir. %15 zamlı hâli ise %115’idir.',
            keyFormula: '%p indirim = Fiyat × (100 - p) / 100',
          },
        ],
        solutionMethods: [
          {
            name: 'Yöntem 1: Birim Değere İndirgeme',
            steps: [
              'Önce 1 birimin (1 ürün, 1 saat, %10 gibi) değerini bul.',
              'Ardından istenen miktarla çarp.',
            ],
          },
        ],
        commonMistakes: [
          {
            mistake: 'İşçi sayısı arttıkça işin bitme süresinin artacağını sanıp doğru orantı kurmak.',
            correction: 'Eş kapasiteli işçi sayısı artarsa iş DAHA KISA sürede biter; bu ters orantıdır!',
          },
        ],
      },
      birlikteCozelim: {
        problemText: 'Eş güçteki 6 işçi bir duvarı 10 günde örüyor. Aynı duvarı 4 işçi kaç günde örer?',
        steps: [
          {
            stepNumber: 1,
            prompt: 'İşçi sayısı 6’dan 4’e azalırsa süre artar mı, azalır mı? Hangi orantı vardır?',
            options: ['Süre azalır (Doğru orantı)', 'Süre artar (Ters orantı)'],
            correctIndex: 1,
            explanation: 'Daha az işçiyle aynı iş daha uzun sürer; yani ters orantı vardır.',
            hintOnWrong: 'Tek başına mı yoksa arkadaşlarınla birlikte mi bir odayı daha hızlı toplarsın?',
          },
          {
            stepNumber: 2,
            prompt: 'Ters orantıda çarpım sabittir: 6 × 10 = 4 × x. Buna göre x kaç gündür?',
            options: ['12', '14', '15', '16'],
            correctIndex: 2,
            explanation: '60 = 4x ⇒ x = 60 ÷ 4 = 15 gün bulunur.',
            hintOnWrong: '6 × 10 = 60. Şimdi 60’ı 4’e böl.',
          },
        ],
      },
      benCozeyimQuestionIds: ['q-mat-18', 'q-mat-19', 'q-mat-20'],
      ustalasBadgeName: 'Orantı Uzmanı',
    },
  },

  // =========================================================================
  // 7. SINIF FEN BİLİMLERİ — TÜRKİYE YÜZYILI MAARİF MODELİ (2026–2027)
  // =========================================================================
  {
    id: 'fen-7-1-1',
    subject: 'fen',
    grade: 7,
    themeOrUnit: '1. Ünite: Uzay Çağı',
    unitOrder: 1,
    topicTitle: 'Uzay Teknolojileri, Yıldızların Yaşam Döngüsü ve Evren',
    subtopics: [
      'Uzay araştırmaları ve Türkiye’nin uzay çalışmaları',
      'Teleskoplar ve ışık kirliliği',
      'Yıldızların oluşumu ve yaşam döngüsü',
      'Takımyıldız, galaksi ve evren ilişkisi',
    ],
    outcome: {
      code: 'FB.7.1.1 – FB.7.1.5',
      title: 'Uzay teknolojilerini karşılaştırabilme, gözlem araçları için model oluşturabilme ve yıldız-galaksi-evren ilişkisini yapılandırabilme',
      processComponents: [
        'Yapay uydu, uzay sondası, uzay roketi ve uzay istasyonunun görevlerini karşılaştırır.',
        'Uzay kirliliğinin olası sonuçlarına yönelik çözüm önerileri üretir.',
        'Küçük ve büyük kütleli yıldızların yaşam evrelerini karşılaştırır.',
      ],
      verificationStatus: 'verified_tymm',
      sourceNote: 'MEB 2026–2027 TYMM 7. Sınıf Fen Bilimleri 1. Ünite “Uzay Çağı” (14 ders saati, FB.7.1.1–5) ile doğrulandı.',
    },
    difficulty: 'Kolay',
    estimatedMinutes: 20,
    questionIds: ['q-fen-1', 'q-fen-2', 'q-fen-3'],
    status: 'Yayında',
    origin: 'verified_curriculum',
    scienceStages: {
      merakEt: {
        curiosityQuestion: 'Gece gökyüzünde gördüğümüz bazı yıldızlar neden mavi, bazıları sarı, bazıları ise kırmızı renkte parlar?',
        dailyLifeConnection: 'Navigasyon (GPS), hava durumu tahminleri, haberleşme uydularımız (TÜRKSAT) ve teflon gibi günlük teknolojiler uzay araştırmalarının ürünüdür.',
      },
      tahminEt: {
        prompt: 'Sence hangi renk yıldızın yüzey sıcaklığı EN YÜKSEKTİR?',
        choices: ['Kırmızı yıldızlar', 'Sarı yıldızlar (Güneş gibi)', 'Mavi-beyaz yıldızlar'],
        scientificPreview: 'Şaşırtıcı ama bilimsel gerçek: Kırmızı yıldızlar görece en soğuk, mavi-beyaz yıldızlar ise en sıcak yıldızlardır!',
      },
      deneyimle: {
        simulationId: 'space_telescope',
        title: 'Sanal Gözlemevi: Yıldız Yaşam Döngüsü ve Teleskop',
        experimentTask: 'Yıldız kütlesini ve ışık kirliliği seviyesini değiştirerek hem gözlem netliğini hem de yıldızın son evresini (Beyaz Cüce mi, Kara Delik mi?) incele.',
        safetyWarning: 'Gerçek hayatta teleskop veya dürbünle ASLA doğrudan Güneş’e bakılmamalıdır; bu durum kalıcı göz hasarına yol açar. Gözlemler mutlaka öğretmen veya veli gözetiminde yapılmalıdır.',
      },
      gozlemYap: {
        checkpoints: [
          'Şehir ışık kirliliği arttıkça teleskopla görülen sönük yıldız sayısı hızla azalır.',
          'Güneş gibi küçük/orta kütleli yıldızlar yaşamını Beyaz Cüce olarak tamamlar.',
          'Çok büyük kütleli yıldızlar süpernova patlaması sonrası Nötron Yıldızı veya Kara Delik oluşturabilir.',
        ],
      },
      acikla: {
        coreConcept: 'Yıldızlar bulutsu (nebula) adı verilen dev gaz ve toz bulutlarının kütle çekimiyle sıkışması sonucu doğar. Yaşamlarının nasıl sonlanacağını başlangıç kütleleri belirler.',
        keyFacts: [
          'Yıldızlar ısı ve ışık kaynağıdır; sıcaklık sırası: Mavi-Beyaz > Sarı > Kırmızı.',
          'Büyüklük sıralaması: Evren > Galaksi (Samanyolu) > Güneş Sistemi > Gezegen.',
          'Uzay kirliliği, ömrünü tamamlamış uydular ve roket parçalarının Dünya yörüngesinde birikmesiyle oluşur.',
        ],
        scientistSpotlight: {
          name: 'Ali Kuşçu',
          era: '15. Yüzyıl (1403–1474)',
          contribution: 'Semerkand ve İstanbul’da astronomi ve matematik çalışmaları yapmış, Ay’ın evreleri ve gök cisimlerinin hareketleri üzerine önemli eserler yazmıştır.',
        },
      },
      ogren: {
        summaryPoints: [
          'Gözlemevleri ışık kirliliğinin az, bulutsuz gece sayısının fazla olduğu yüksek yerlere kurulur.',
          'Türkiye’nin aktif haberleşme (TÜRKSAT serisi) ve gözlem (İMECE, GÖKTÜRK) uyduları bulunmaktadır.',
        ],
        realWorldApplications: [
          'İMECE yer gözlem uydusu tarım, afet takibi ve haritalamada yüksek çözünürlüklü görüntü sağlar.',
          'Uzay teknolojileri sayesinde geliştirilen hafızalı süngerler ve çizilmez gözlük camları günlük hayatta kullanılır.',
        ],
      },
      testEtQuestionIds: ['q-fen-1', 'q-fen-2', 'q-fen-3'],
    },
  },
  {
    id: 'fen-7-2-1',
    subject: 'fen',
    grade: 7,
    themeOrUnit: '2. Ünite: Kuvvet ve Enerjiyi Keşfedelim',
    unitOrder: 2,
    topicTitle: 'Fiziksel İş, Kinetik ve Potansiyel Enerji Dönüşümleri',
    subtopics: [
      'Fiziksel anlamda iş (W = F · x) ve Joule birimi',
      'Kinetik enerji (kütle ve sürat ilişkisi)',
      'Çekim ve esneklik potansiyel enerjisi',
      'Enerji dönüşümleri ve sürtünmenin etkisi',
    ],
    outcome: {
      code: 'FB.7.2.1 – FB.7.2.3',
      title: 'Fiziksel anlamda yapılan işin bağlı olduğu faktörlere ilişkin çıkarım yapabilme, kinetik-potansiyel enerjiyi karşılaştırabilme ve enerjinin korunumunu açıklayabilme',
      processComponents: [
        'Kuvvet doğrultusunda yer değiştirme olmadığında fiziksel anlamda iş yapılmadığını ayırt eder.',
        'Kinetik enerjinin kütle ve sürate, çekim potansiyel enerjisinin kütle ve yüksekliğe bağlı olduğunu deneyle test eder.',
        'Sürtünmesiz ortamda mekanik enerjinin korunduğunu, sürtünmeli ortamda bir kısmının ısıya dönüştüğünü açıklar.',
      ],
      verificationStatus: 'verified_tymm',
      sourceNote: 'MEB 2026–2027 TYMM 7. Sınıf Fen Bilimleri 2. Ünite “Kuvvet ve Enerjiyi Keşfedelim” (20 ders saati) ile doğrulandı.',
    },
    difficulty: 'Orta',
    estimatedMinutes: 25,
    questionIds: ['q-fen-4', 'q-fen-5', 'q-fen-6'],
    status: 'Yayında',
    origin: 'verified_curriculum',
    scienceStages: {
      merakEt: {
        curiosityQuestion: 'Sırtında ağır bir okul çantasıyla düz yolda sabit hızla yürüyen bir öğrenci, fiziksel anlamda çanta üzerinde iş yapmış olur mu?',
        dailyLifeConnection: 'Lunapark hız trenleri (roller coaster), hidroelektrik barajlar ve kaykay parkları potansiyel enerjinin kinetik enerjiye dönüşümünü gösterir.',
      },
      tahminEt: {
        prompt: 'Bir kaykaycı tepeden aşağı inerken hangi enerji dönüşümü gerçekleşir?',
        choices: [
          'Kinetik enerji → Potansiyel enerji',
          'Çekim potansiyel enerjisi → Kinetik enerji',
          'Isı enerjisi → Çekim potansiyel enerjisi',
        ],
        scientificPreview: 'Yükseklik azaldıkça çekim potansiyel enerjisi azalır, hız arttıkça kinetik enerji artar!',
      },
      deneyimle: {
        simulationId: 'force_energy_ramp',
        title: 'Sanal Laboratuvar: Eğik Düzlem ve Enerji Dönüşümü',
        experimentTask: 'Cismin kütlesini, başlangıç yüksekliğini ve yüzey sürtünmesini değiştirerek Potansiyel, Kinetik ve Isı enerjisi çubuklarındaki değişimi canlı izle.',
      },
      gozlemYap: {
        checkpoints: [
          'Sürtünme sıfırken Potansiyel + Kinetik toplamı her noktada sabit kalır.',
          'Başlangıç yüksekliği iki katına çıktığında başlangıç potansiyel enerjisi de iki katına çıkar.',
          'Yüzey sürtünmesi artırıldığında enerjinin bir kısmı ısı enerjisine dönüşür ama toplam enerji yine korunur.',
        ],
      },
      acikla: {
        coreConcept: 'Fiziksel anlamda iş yapılabilmesi için cisme kuvvet uygulanmalı ve cisim bu kuvvet doğrultusunda yer değiştirmelidir. Enerji yoktan var olmaz, vardan yok olmaz; yalnızca bir türden diğerine dönüşür.',
        keyFacts: [
          'İş (Joule) = Kuvvet (Newton) × Yol (metre).',
          'Kinetik enerji hareket enerjisidir; kütle ve sürat arttıkça artar.',
          'Çekim potansiyel enerjisi = Kütle × Yerçekimi × Yükseklik (Ep = m·g·h).',
        ],
        scientistSpotlight: {
          name: 'James Prescott Joule',
          era: '19. Yüzyıl (1818–1889)',
          contribution: 'Mekanik iş ile ısı enerjisi arasındaki eşdeğerliği deneysel olarak kanıtlamış, enerjinin korunumu yasasının temelini atmıştır. Enerji birimi “Joule” onun adını taşır.',
        },
      },
      ogren: {
        summaryPoints: [
          'Duvardan itilen ama hareket etmeyen bir cisim üzerinde fiziksel iş = 0 J’dir.',
          'Sırt çantasını düz yolda taşırken kuvvet yukarı, hareket ileri olduğu için (dik) çanta üzerinde fiziksel iş yapılmaz.',
        ],
        realWorldApplications: [
          'Hidroelektrik santraller barajda yüksekte tutulan suyun potansiyel enerjisini önce kinetik, sonra elektrik enerjisine çevirir.',
        ],
      },
      testEtQuestionIds: ['q-fen-4', 'q-fen-5', 'q-fen-6'],
    },
  },
  {
    id: 'fen-7-3-1',
    subject: 'fen',
    grade: 7,
    themeOrUnit: '3. Ünite: Vücudumuzdaki Sistemler',
    unitOrder: 3,
    topicTitle: 'Sindirim, Dolaşım, Solunum ve Boşaltım Sistemlerinin Uyumu',
    subtopics: [
      'Sindirim sisteminde fiziksel ve kimyasal sindirim',
      'Kalp, damarlar ve büyük-küçük kan dolaşımı',
      'Solunum sistemi ve gaz alışverişi (alveoller)',
      'Boşaltım sistemi ve organ sağlığı',
    ],
    outcome: {
      code: 'FB.7.3.1 – FB.7.3.4',
      title: 'Vücudumuzdaki sistemlerin yapı ve görevlerini inceleyebilme, birbiriyle uyumlu çalışmasını ve sağlıklı yaşam alışkanlıklarını ilişkilendirebilme',
      processComponents: [
        'Sindirim organlarını ve besinlerin kimyasal sindirim yerlerini modeller üzerinde gösterir.',
        'Büyük ve küçük kan dolaşımının amacını karşılaştırır.',
        'Sistemlerin sağlığını korumak için dengeli beslenme, spor ve organ bağışının önemini açıklar.',
      ],
      verificationStatus: 'pending_official_pdf',
      sourceNote: 'TYMM 7. Sınıf 3. Ünite “Vücudumuzdaki Sistemler” (32 ders saati) kapsamı doğrulanmıştır; alt kod numaraları için tymm.meb.gov.tr resmî PDF kontrolü önerilir.',
    },
    difficulty: 'Orta',
    estimatedMinutes: 24,
    questionIds: ['q-fen-7', 'q-fen-8', 'q-fen-9'],
    status: 'Yayında',
    origin: 'verified_curriculum',
    scienceStages: {
      merakEt: {
        curiosityQuestion: 'Koşmaya başladığında kalbinin daha hızlı atması ve daha sık nefes alman hangi iki sistemin iş birliğidir?',
        dailyLifeConnection: 'Yediğin kahvaltının kaslarına enerji olarak ulaşması için sindirim, solunum, dolaşım ve boşaltım sistemleri kesintisiz bir takım gibi çalışır.',
      },
      tahminEt: {
        prompt: 'Besinlerin kana geçecek kadar küçük parçalara ayrılıp emildiği ana organ hangisidir?',
        choices: ['Mide', 'İnce bağırsak', 'Kalın bağırsak'],
        scientificPreview: 'İnce bağırsaktaki villus adı verilen kıvrımlı yapılar, sindirilmiş besinleri kana aktarır.',
      },
      deneyimle: {
        simulationId: 'body_systems_explorer',
        title: 'Etkileşimli İnsan Vücudu ve Hücre İnceleyici',
        experimentTask: 'Aktivite düzeyini (Dinlenme / Yürüyüş / Sprint) değiştirerek kalp atış hızı, solunum frekansı ve organlar arası madde akışını gözlemle.',
      },
      gozlemYap: {
        checkpoints: [
          'Aktivite arttıkça kasların oksijen ihtiyacı artar; solunum ve kalp atış hızı birlikte yükselir.',
          'Küçük kan dolaşımı kanı akciğerlerde oksijenle zenginleştirir; büyük kan dolaşımı tüm vücuda dağıtır.',
          'Böbrekler kandaki zararlı atıkları süzerek idrar yoluyla vücuttan uzaklaştırır.',
        ],
      },
      acikla: {
        coreConcept: 'İnsan vücudu birbirinden bağımsız parçalardan değil, birbiriyle haberleşen ve uyumlu çalışan organ sistemlerinden oluşur.',
        keyFacts: [
          'Karbonhidratların kimyasal sindirimi ağızda, proteinlerin midede, yağların ince bağırsakta başlar.',
          'Akciğerlerdeki alveoller, oksijenin kana geçmesini ve karbondioksitin atılmasını sağlar.',
          'Su tüketimi ve düzenli uyku tüm sistemlerin sağlığını doğrudan destekler.',
        ],
        scientistSpotlight: {
          name: 'İbn-i Nefis',
          era: '13. Yüzyıl (1213–1288)',
          contribution: 'Küçük kan dolaşımını (kalp ile akciğerler arasındaki dolaşımı) tarihte ilk kez doğru biçimde tanımlayan bilim insanıdır.',
        },
      },
      ogren: {
        summaryPoints: [
          'Fiziksel sindirim besinlerin yüzey alanını artırır, kimyasal sindirim ise enzimlerle yapı taşlarına ayırır.',
          'Kan bağışı ve organ bağışı toplumsal dayanışmanın ve yaşam kurtarmanın en değerli yollarındandır.',
        ],
        realWorldApplications: [
          'Spor yaparken burundan nefes almak havanın nemlenmesini, ısınmasını ve tozdan arınmasını sağlar.',
        ],
      },
      testEtQuestionIds: ['q-fen-7', 'q-fen-8', 'q-fen-9'],
    },
  },
  {
    id: 'fen-7-4-1',
    subject: 'fen',
    grade: 7,
    themeOrUnit: '4. Ünite: Işığın Kırılması ve Mercekler',
    unitOrder: 4,
    topicTitle: 'Işığın Kırılması, İnce ve Kalın Kenarlı Mercekler',
    subtopics: [
      'Işığın farklı yoğunluktaki ortamlarda hız ve yön değiştirmesi',
      'Az yoğun ↔ Çok yoğun ortam geçiş kuralları',
      'İnce kenarlı (yakınsak) ve kalın kenarlı (ıraksak) mercekler',
      'Merceklerin günlük yaşam ve optik araçlardaki kullanımı',
    ],
    outcome: {
      code: 'FB.7.4.1 – FB.7.4.3',
      title: 'Işığın farklı yoğunluktaki saydam ortamlardan geçerken kırılmasını deneyle açıklayabilme ve ince-kalın kenarlı merceklerin odak özelliklerini keşfedebilme',
      processComponents: [
        'Gelme açısı, kırılma açısı ve normal çizgisini ışın diyagramı üzerinde gösterir.',
        'İnce kenarlı merceğin ışığı topladığını, kalın kenarlı merceğin dağıttığını gözlemler.',
        'Gözlük, mikroskop ve teleskoplarda kullanılan mercek türlerini eşleştirir.',
      ],
      verificationStatus: 'pending_official_pdf',
      sourceNote: 'TYMM 7. Sınıf 4. Ünite “Işığın Kırılması ve Mercekler” (14 ders saati) kapsamı doğrulanmıştır; kesin alt kod numaraları için tymm.meb.gov.tr kontrolü önerilir.',
    },
    difficulty: 'Orta',
    estimatedMinutes: 20,
    questionIds: ['q-fen-10', 'q-fen-11'],
    status: 'Yayında',
    origin: 'verified_curriculum',
    scienceStages: {
      merakEt: {
        curiosityQuestion: 'Su dolu bir bardağın içine koyduğun kalem neden su yüzeyinde kırılmış gibi görünür?',
        dailyLifeConnection: 'Gözlüklerimiz, akıllı telefon kameraları, büyüteçler ve mikroskoplar ışığın kırılması prensibiyle çalışır.',
      },
      tahminEt: {
        prompt: 'Işık havadan (az yoğun) suya (çok yoğun) eğik olarak geçtiğinde normal çizgisine yaklaşır mı, uzaklaşır mı?',
        choices: ['Normale yaklaşır', 'Normalden uzaklaşır', 'Doğrultusunu hiç değiştirmez'],
        scientificPreview: 'Çok yoğun ortamda ışık yavaşlar ve bu nedenle normal çizgisine doğru bükülür (yaklaşır).',
      },
      deneyimle: {
        simulationId: 'light_refraction_lens',
        title: 'Sanal Optik Masası: Kırılma ve Mercek Simülatörü',
        experimentTask: 'Gelme açısını, ortam yoğunluklarını (Hava, Su, Cam) ve mercek türünü değiştirerek ışık ışınlarının izlediği yolu canlı gözlemle.',
        safetyWarning: 'Gerçek deneyde ince kenarlı mercek (büyüteç) ile güneş ışığını kuru yapraklara veya cildine odaklama! Orman yangını ve yanık tehlikesi vardır; mercek deneyleri yetişkin gözetiminde yapılmalıdır.',
      },
      gozlemYap: {
        checkpoints: [
          'Işık yüzeye dik (0° gelme açısı) geldiğinde yön değiştirmez, ancak hızı değişir.',
          'İnce kenarlı mercek paralel gelen ışınları odak noktasında (F) toplar.',
          'Kalın kenarlı mercek paralel gelen ışınları uzantısı odak noktasından geçecek biçimde dağıtır.',
        ],
      },
      acikla: {
        coreConcept: 'Işığın saydam bir ortamdan yoğunluğu farklı başka bir saydam ortama geçerken süratinin ve doğrultusunun değişmesine kırılma denir.',
        keyFacts: [
          'Az yoğun → Çok yoğun: Işık yavaşlar, normale yaklaşır.',
          'Çok yoğun → Az yoğun: Işık hızlanır, normalden uzaklaşır.',
          'Ormanlara atılan cam şişeler ince kenarlı mercek gibi davranarak güneş ışığını odaklayıp yangın çıkarabilir!',
        ],
        scientistSpotlight: {
          name: 'İbnü’l-Heysem (Alhazen)',
          era: '10–11. Yüzyıl (965–1040)',
          contribution: 'Modern optiğin kurucusu sayılır; ışığın nesnelerden yansıyarak göze ulaştığını ve merceklerde kırıldığını deneysel olarak kanıtlamıştır.',
        },
      },
      ogren: {
        summaryPoints: [
          'Miyop (uzağı net görememe) kalın kenarlı mercekle, hipermetrop (yakını net görememe) ince kenarlı mercekle düzeltilir.',
        ],
        realWorldApplications: [
          'Fiber optik internet kabloları ışığın kırılma ve tam yansıma özellikleriyle veriyi ışık hızına yakın taşır.',
        ],
      },
      testEtQuestionIds: ['q-fen-10', 'q-fen-11'],
    },
  },
  {
    id: 'fen-7-5-1',
    subject: 'fen',
    grade: 7,
    themeOrUnit: '5. Ünite: Maddenin Doğasına Yolculuk',
    unitOrder: 5,
    topicTitle: 'Atomun Yapısı, Elementler, Bileşikler ve Karışımlar',
    subtopics: [
      'Proton, nötron ve elektron özellikleri',
      'İlk 18 elementin sembolleri ve kullanım alanları',
      'Bileşik formülleri ve saf maddeler',
      'Homojen-heterojen karışımlar ve ayırma teknikleri',
    ],
    outcome: {
      code: 'FB.7.5.1 – FB.7.5.4',
      title: 'Atomun yapısını ve tarihsel atom modellerini yorumlayabilme, element-bileşik-karışım ayrımını yapabilme ve karışımları ayırma yöntemleri tasarlayabilme',
      processComponents: [
        'Çekirdekte proton (+) ve nötron (0), katmanlarda elektron (-) bulunduğunu model üzerinde gösterir.',
        'İlk 18 elementin sembollerini ve yaygın bileşiklerin (H₂O, NaCl, CO₂) formüllerini ilişkilendirir.',
        'Buharlaştırma, damıtma, süzme ve mıknatısla ayırma yöntemlerini uygun karışımlarla eşleştirir.',
      ],
      verificationStatus: 'pending_official_pdf',
      sourceNote: 'TYMM 7. Sınıf 5. Ünite “Maddenin Doğasına Yolculuk” (34 ders saati) kapsamıyla uyumludur; kesin alt kod numaraları için tymm.meb.gov.tr kontrolü önerilir.',
    },
    difficulty: 'Orta',
    estimatedMinutes: 25,
    questionIds: ['q-fen-12', 'q-fen-13', 'q-fen-14'],
    status: 'Yayında',
    origin: 'verified_curriculum',
    scienceStages: {
      merakEt: {
        curiosityQuestion: 'Yanıcı bir gaz olan Hidrojen (H) ile yakıcı bir gaz olan Oksijen (O) birleşince nasıl oluyor da yangın söndüren Su (H₂O) oluşuyor?',
        dailyLifeConnection: 'İçtiğimiz su, yemeklere attığımız tuz (NaCl), soluduğumuz oksijen ve deniz suyundan tuz elde edilmesi hep maddenin tanecikli yapısıyla ilgilidir.',
      },
      tahminEt: {
        prompt: 'Nötr bir atomda aşağıdakilerden hangisi kesinlikle birbirine eşittir?',
        choices: ['Proton sayısı = Nötron sayısı', 'Proton sayısı = Elektron sayısı', 'Nötron sayısı = Elektron sayısı'],
        scientificPreview: 'Nötr atomda pozitif yük (+) sayısı negatif yük (-) sayısına yani Proton = Elektron eşitliğine sahiptir.',
      },
      deneyimle: {
        simulationId: 'atom_builder',
        title: 'Sanal Atom Laboratuvarı: Element İnşa Et',
        experimentTask: 'Proton, nötron ve elektron sayılarını artırıp azaltarak ilk 10 elementi (Hidrojen’den Neon’a) oluştur ve atomun yük dengesini gözlemle.',
        safetyWarning: 'Evde veya okulda yapılacak karışım ayırma deneylerinde ısıtıcı ve cam malzeme kullanımı mutlaka öğretmen veya veli gözetiminde gerçekleştirilmelidir.',
      },
      gozlemYap: {
        checkpoints: [
          'Proton sayısı atomun kimliğini (hangi element olduğunu) belirler.',
          'Elektronlar çekirdek etrafındaki katmanlarda çok hızlı hareket eder ve kütlesi çok küçüktür.',
          'Bileşikler oluşurken elementler kendi özelliklerini kaybeder; karışımlarda ise maddeler kendi özelliklerini korur.',
        ],
      },
      acikla: {
        coreConcept: 'Atom; çekirdekteki proton ve nötronlar ile çevresindeki katmanlarda dolanan elektronlardan oluşur. Aynı cins atomlar elementleri, farklı atomların belirli oranlarda kimyasal bağlanması bileşikleri oluşturur.',
        keyFacts: [
          'Semboller: H (Hidrojen), He (Helyum), C (Karbon), N (Azot), O (Oksijen), Na (Sodyum), Cl (Klor).',
          'Tuzlu su → Buharlaştırma; Alkollü su → Ayrımsal damıtma; Demir tozu + Kum → Mıknatıs.',
        ],
        scientistSpotlight: {
          name: 'Prof. Dr. Aziz Sancar',
          era: 'Günümüz (1946– )',
          contribution: 'Hücrelerin hasarlı DNA’yı moleküler düzeyde nasıl onardığını keşfederek 2015 Nobel Kimya Ödülü’nü kazanmıştır.',
        },
      },
      ogren: {
        summaryPoints: [
          'Elementler sembollerle, bileşikler formüllerle gösterilir; karışımların formülü yoktur.',
        ],
        realWorldApplications: [
          'Atık su arıtma tesisleri süzme, çöktürme ve kimyasal arıtma yöntemlerini birlikte kullanır.',
        ],
      },
      testEtQuestionIds: ['q-fen-12', 'q-fen-13', 'q-fen-14'],
    },
  },
  {
    id: 'fen-7-6-1',
    subject: 'fen',
    grade: 7,
    themeOrUnit: '6. Ünite: Elektriklenme ve Elektrik Akımı',
    unitOrder: 6,
    topicTitle: 'Elektrik Yükleri, Topraklama ve Temel Elektrik Devresi',
    subtopics: [
      'Pozitif, negatif ve nötr cisimler',
      'Sürtünme, dokunma ve etki ile elektriklenme',
      'Topraklama ve günlük yaşam güvenliği',
      'Elektrik devresinde akım, gerilim ve ampul parlaklığı',
    ],
    outcome: {
      code: 'FB.7.6.1 – FB.7.6.3',
      title: 'Günlük yaşamdaki elektriklenme olaylarını ve topraklamayı bilimsel olarak açıklayabilme, basit elektrik devresinde gerilim ve direnç etkisini gözlemleyebilme',
      processComponents: [
        'Aynı cins yüklerin birbirini ittiğini, zıt cins yüklerin birbirini çektiğini açıklar.',
        'Elektriklenmede yalnızca negatif yüklerin (elektronların) hareket ettiğini vurgular.',
        'Seri ve paralel bağlı ampuller ile pil sayısının akıma etkisini sanal devrede test eder.',
      ],
      verificationStatus: 'pending_official_pdf',
      sourceNote: 'TYMM 7. Sınıf 6. Ünite “Elektriklenme” (12 ders saati) kapsamına dayanır; devre ilişkileri sarmal pekiştirme olarak eklenmiştir ve alt kodlar için tymm.meb.gov.tr kontrolü önerilir.',
    },
    difficulty: 'Kolay',
    estimatedMinutes: 20,
    questionIds: ['q-fen-15', 'q-fen-16'],
    status: 'Yayında',
    origin: 'verified_curriculum',
    scienceStages: {
      merakEt: {
        curiosityQuestion: 'Yün kazağını çıkarırken neden çıtırtı sesi duyar ve bazen minik kıvılcımlar görürsün?',
        dailyLifeConnection: 'Paratonerler (yıldırımsavar), fotokopi makineleri, boya püskürtme sistemleri ve akaryakıt tankerlerindeki topraklama zincirleri elektriklenme bilimiyle çalışır.',
      },
      tahminEt: {
        prompt: 'İki cisim birbirine sürtüldüğünde birinden diğerine hangi yükler geçer?',
        choices: ['Sadece pozitif (+) yükler', 'Sadece negatif (-) yükler (elektronlar)', 'Her iki yük de eşit geçer'],
        scientificPreview: 'Pozitif yükler çekirdekte sabit durur; cisimler arasında yalnızca negatif yükler (elektronlar) hareket eder!',
      },
      deneyimle: {
        simulationId: 'electric_circuit_lab',
        title: 'Sanal Elektrik ve Devre Laboratuvarı',
        experimentTask: 'Pil sayısını (gerilim), ampul sayısını ve bağlantı tipini (Seri / Paralel) değiştirerek devreden geçen akımı (Amper) ve ampul parlaklığını ölç.',
        safetyWarning: 'UYARI: Evdeki prizlerle (220 V şebeke elektriği) kesinlikle deney yapılmaz! Gerçek elektrik deneyleri yalnızca 1,5 V küçük pillerle ve öğretmen/veli gözetiminde yapılmalıdır.',
      },
      gozlemYap: {
        checkpoints: [
          'Pil sayısı (gerilim) arttıkça devreden geçen akım ve ampul parlaklığı artar.',
          'Seri bağlı devrede ampul sayısı artarsa toplam direnç artar ve ampuller daha sönük yanar.',
          'Paralel bağlı devrede bir ampul sönse bile diğer ampul aynı parlaklıkta yanmaya devam eder.',
        ],
      },
      acikla: {
        coreConcept: 'Yüklü cisimlerin toprağa bağlanarak nötr hâle getirilmesine topraklama denir. Elektrik devresinde ise pil elektrik enerjisi (gerilim) sağlar ve akım I = V / R ilişkisiyle değişir.',
        keyFacts: [
          'Zıt yükler (+ ve -) birbirini çeker; aynı yükler (+ ve + veya - ve -) birbirini iter.',
          'Yıldırım düşmesine karşı yüksek binalarda paratoner ile topraklama yapılır.',
          'Ohm ilişkisi: Gerilim (V) = Akım (I) × Direnç (R).',
        ],
        scientistSpotlight: {
          name: 'Georg Simon Ohm',
          era: '18–19. Yüzyıl (1789–1854)',
          contribution: 'Bir elektrik devresindeki gerilim, akım şiddeti ve direnç arasındaki matematiksel ilişkiyi (Ohm Yasası) keşfetmiştir.',
        },
      },
      ogren: {
        summaryPoints: [
          'Şimşek iki bulut arasında, yıldırım ise bulut ile yeryüzü arasındaki yük boşalmasıdır.',
        ],
        realWorldApplications: [
          'Evlerimizdeki tüm aydınlatma ve prizler paralel bağlıdır; böylece bir odanın ışığı kapandığında diğer odalar çalışmaya devam eder.',
        ],
      },
      testEtQuestionIds: ['q-fen-15', 'q-fen-16'],
    },
  },
];
