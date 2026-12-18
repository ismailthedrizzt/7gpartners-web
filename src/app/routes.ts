export const origin="https://www.7gpartners.com";
export const pages = [
  [
    "/",
    "/en",
    "Yönetim Danışmanlığı ve Dijital Dönüşüm",
    "Management Consulting and Digital Transformation",
    "İstanbul merkezli 7G Partners ile satış ve iş geliştirme, dijital dönüşüm, sigorta ve gayrimenkul danışmanlığı hizmetlerini keşfedin.",
    "Explore sales, digital transformation, insurance and real estate advisory services from 7G Partners in Istanbul.",
    "previews/7"
  ],
  [
    "/about-us",
    "/en/about-us",
    "Hakkımızda",
    "About us",
    "Dr. Levent Gün tarafından kurulan 7G Partners'ın İstanbul merkezli danışmanlık çalışmalarını ve uzmanlık alanlarını tanıyın.",
    "Learn about 7G Partners, the Istanbul consultancy founded by Dr. Levent Gün, and our approach to business decisions.",
    "previews/0"
  ],
  [
    "/our-services",
    "/en/services",
    "Hizmetler",
    "Services",
    "Satış, dijital dönüşüm, risk yönetimi ve gayrimenkul danışmanlığı hizmetlerini inceleyin.",
    "Explore how we advise on sales, digital operations, insurance and property transactions.",
    "editorial/0"
  ],
  [
    "/contactus",
    "/en/contact",
    "İletişim",
    "Contact",
    "7G Partners ile iletişime geçin. Emirgan, Sarıyer ofisinin adresi ve telefon numarası.",
    "Contact 7G Partners in Emirgan, Istanbul. Send an enquiry or find our telephone number and address.",
    "editorial/4"
  ],
  [
    "/our-services/satis-ve-is-gelistirme",
    "/en/services/sales-and-business-development",
    "Satış ve İş Geliştirme",
    "Sales and Business Development",
    "Müşteri kazanımı, bayi ve distribütör kanalları, teklif süreci ve fiyatlandırma için 7G Partners'ın 90 günlük satış planını inceleyin.",
    "Review your sales process, pricing and distribution channels with a 90-day action plan.",
    "editorial/0"
  ],
  [
    "/our-services/dijital-donusum",
    "/en/services/digital-transformation",
    "Dijital Dönüşüm",
    "Digital Transformation",
    "Satış, stok, muhasebe ve satın alma süreçlerini bir araya getiren yazılım geliştirme ve entegrasyon hizmetlerini keşfedin.",
    "Connect sales, inventory and accounting with software integration and custom applications.",
    "editorial/2"
  ],
  [
    "/our-services/sigorta",
    "/en/services/insurance",
    "Sigorta ve Risk Yönetimi",
    "Insurance and Risk Management",
    "Bireysel ve kurumsal risk analizi, mevcut poliçelerin değerlendirilmesi ve teminat eksiklerinin belirlenmesi hakkında bilgi alın.",
    "Identify gaps in personal and business insurance and assess cover alongside premiums.",
    "editorial/5"
  ],
  [
    "/our-services/gayrimenkul",
    "/en/services/real-estate",
    "Gayrimenkul Danışmanlığı",
    "Real Estate Advisory",
    "Gerçekleşen satışların karşılaştırılmasından pazarlık, kredi ve tapu işlemlerine kadar alıcı ve satıcılara sunulan danışmanlığı inceleyin.",
    "Compare completed property sales and get support with negotiation, financing and title transfer.",
    "editorial/1"
  ],
  [
    "/kvkk",
    "/en/kvkk",
    "KVKK Aydınlatma Metni",
    "Data Protection Notice",
    "İletişim kanalları, kişisel veriler ve ilgili kişi hakları.",
    "How enquiries are processed and your rights under Turkish data protection law.",
    "previews/0"
  ],
  [
    "/privacy",
    "/en/privacy",
    "Gizlilik Politikası",
    "Privacy Policy",
    "İletişim bilgilerinin kullanımı ve saklanması.",
    "How contact information is used and retained.",
    "previews/0"
  ],
  [
    "/cookies",
    "/en/cookies",
    "Çerez Politikası",
    "Cookie Policy",
    "Sitedeki çerezler ve tarayıcı ayarları.",
    "Cookies on this website and your browser settings.",
    "previews/0"
  ]
] as const;
export const pathFor=(i:number,en:boolean)=>pages[i][en?1:0];
export const nameFor=(i:number,en:boolean)=>pages[i][en?3:2];
