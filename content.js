/* ==========================================================================
   WEBSITE CONTENT FILE — content.js
   ==========================================================================
   HOW TO EDIT YOUR WEBSITE:
   Almost everything on your website lives right here in this single file!

   1. TO UPDATE YOUR CV:
      Replace `files/cv.pdf` in the `files/` folder with your new PDF
      (keep the filename `cv.pdf`, or update `cvPdf` below).

   2. TO ADD A NEW PUBLICATION:
      Copy one of the `{ ... }` blocks inside `publications` below, paste it
      at the top of `publications`, and fill in `title`, `authors`, `venue`,
      `year`, `status` ("published", "forthcoming", or "under_review"), etc.
      (Optional Turkish fields like `title_tr` and `abstract_tr` are used in
      the TR view; if omitted, the site falls back to English automatically.)

   3. TO MOVE A PAPER FROM "UNDER REVIEW" TO "FORTHCOMING" OR "PUBLISHED":
      Just change `status: "under_review"` to `status: "forthcoming"` or
      `status: "published"` and add `venue` / `year` / `doi` / `pdf`.

   4. TO ADD A NEWS / HIGHLIGHT ITEM:
      Add a new `{ date: "Month DD, YYYY", text: "...", link: "..." }` block
      (plus optional `date_tr` and `text_tr`) at the very top of `news` below.
   ========================================================================== */

window.SITE_CONTENT = {
  // ------------------------------------------------------------------------
  // 1. PROFILE & SIDEBAR LINKS
  // ------------------------------------------------------------------------
  profile: {
    name: "Ibrahim Enes Atac",
    authorHighlight: "Ibrahim Enes Atac", // Automatically bolded in author lists
    role: "Ph.D. Candidate",
    role_tr: "Doktora Adayı",
    department: "Sociology & Social Data Analytics",
    department_tr: "Sosyoloji ve Sosyal Veri Analitiği",
    departmentUrl: "https://sociology.la.psu.edu/",
    institution: "Penn State University",
    institution_tr: "Penn State Üniversitesi",
    institutionFull: "The Pennsylvania State University",
    institutionUrl: "https://www.psu.edu/",
    email: "ienesatac@gmail.com",
    avatar: "assets/profile.jpg",
    avatarAlt: "Portrait of Ibrahim Enes Atac",
    avatarAlt_tr: "İbrahim Enes Ataç",
    cvPdf: "files/cv.pdf",
    domain: "https://enesatac.org",
    social: [
      {
        label: "Email",
        label_tr: "E-posta",
        icon: "email",
        url: "mailto:ienesatac@gmail.com",
        display: "ienesatac@gmail.com"
      },
      {
        label: "Curriculum Vitae",
        label_tr: "Özgeçmiş (CV)",
        icon: "cv",
        url: "files/cv.pdf"
      },
      {
        label: "Google Scholar",
        icon: "scholar",
        url: "https://scholar.google.com/citations?hl=en&user=rqlrdDgAAAAJ&view_op=list_works"
      },
      {
        label: "ORCID",
        icon: "orcid",
        url: "https://orcid.org/0000-0002-3557-6304"
      },
      {
        label: "Bluesky",
        icon: "bluesky",
        url: "https://bsky.app/profile/ienesatac.bsky.social"
      },
      {
        label: "X (Twitter)",
        icon: "x",
        url: "https://x.com/ienesatac"
      },
      {
        label: "LinkedIn",
        icon: "linkedin",
        url: "https://www.linkedin.com/in/enes-atac/"
      }
    ]
  },

  // ------------------------------------------------------------------------
  // 2. NAVIGATION BAR
  // ------------------------------------------------------------------------
  navigation: [
    { id: "home", label: "Home", label_tr: "Ana Sayfa", href: "index.html" },
    { id: "publications", label: "Publications", label_tr: "Yayınlar", href: "publications.html" },
    { id: "teaching", label: "Teaching", label_tr: "Dersler", href: "teaching.html" },
    { id: "public-sociology", label: "Public Sociology", label_tr: "Kamusal Sosyoloji", href: "public-sociology.html" },
    { id: "highlights", label: "News", label_tr: "Haberler", href: "highlights.html" },
    { id: "cv", label: "CV", label_tr: "CV", href: "cv.html" }
  ],

  // ------------------------------------------------------------------------
  // 3. HOME PAGE — BIOGRAPHY (HTML allowed for links and italics)
  // ------------------------------------------------------------------------
  aboutHeading: "About",
  aboutHeading_tr: "Hakkımda",
  bioParagraphs: [
    `I am a computational social scientist studying intergroup relations, immigration, culture, and politics. Using quantitative and computational methods, I examine how group boundaries are drawn, contested, and politicized across two complementary agendas: (1) cross-national analyses of intergroup relations and anti-immigrant attitudes, and (2) how nationalism and ideology shape political attitudes and elite rhetoric. I also pursue collaborative research on long-term shifts in scientific knowledge production and public trust in science.`,

    `My recent <em>Social Forces</em> article, <a href="https://academic.oup.com/sf/article-abstract/103/3/1144/7716415" target="_blank" rel="noopener">Religious Rebound, Political Backlash, and the Youngest Cohort: Understanding Religious Change in Turkey</a>, received both the <a href="https://sssreligion.org/awards-grants/distinguished-article-award/" target="_blank" rel="noopener">2025 Distinguished Article Award from the Society for the Scientific Study of Religion (SSSR)</a> and Penn State’s 2025 Lombra Outstanding Graduate Research Award for the best social science article published by a graduate student.`,

    `My work has been published or is forthcoming in <em>Social Forces</em>, <em>Socius</em>, <em>Demography</em>, <em>Social Science Quarterly</em>, <em>Current Sociology</em>, <em>International Journal of Comparative Sociology</em>, and <em>Journal of Medical Internet Research</em>, and has been featured in several media outlets.`
  ],
  bioParagraphs_tr: [
    `Araştırmalarımda genel olarak gruplararası ilişkiler, göç, kültür ve siyaset gibi konular üzerine yoğunlaşmaktayım. Nicel ve hesaplamalı yöntemler kullanarak toplumdaki grup sınırlarının nasıl kurulduğunu, müzakere edildiğini ve siyasallaştığını birbirini tamamlayan iki ana eksende incelemekteyim: (1) gruplararası ilişkiler ve göçmen karşıtı tutumların ülkelerarası karşılaştırmalı analizi; (2) milliyetçilik ve siyasi ideolojilerin toplumsal tutumları ve elit söylemini nasıl biçimlendirdiği. Ayrıca bilimsel bilgi üretimindeki uzun dönemli dönüşümler ve bilime duyulan kamusal güven üzerine ortak çalışmalar yürütmekteyim.`,

    `Yakın zamanda <em>Social Forces</em>’ta yayımlanan <a href="https://academic.oup.com/sf/article-abstract/103/3/1144/7716415" target="_blank" rel="noopener">Religious Rebound, Political Backlash, and the Youngest Cohort: Understanding Religious Change in Turkey</a> başlıklı makalem, hem <a href="https://sssreligion.org/awards-grants/distinguished-article-award/" target="_blank" rel="noopener">Society for the Scientific Study of Religion (SSSR) tarafından verilen 2025 En İyi Makale Ödülü’ne</a> hem de Penn State Üniversitesi’nde sosyal bilimler alanında bir lisansüstü öğrencinin yayımladığı en iyi makaleye verilen 2025 Lombra Lisansüstü Araştırma Ödülü’ne layık görüldü.`,

    `Çalışmalarım <em>Social Forces</em>, <em>Socius</em>, <em>Demography</em>, <em>Social Science Quarterly</em>, <em>Current Sociology</em>, <em>International Journal of Comparative Sociology</em> ve <em>Journal of Medical Internet Research</em> dergilerinde yayımlandı ya da yayımlanmak üzere kabul edildi; ayrıca çeşitli medya mecralarında yer aldı.`
  ],

  homeResearchHeading: "Research Overview",
  homeResearchHeading_tr: "Araştırma Alanları",

  homeNewsHeading: "Recent News",
  homeNewsHeading_tr: "Son Haberler",
  homeNewsCount: 5,

  // ------------------------------------------------------------------------
  // 4. PUBLICATIONS & WORKING PAPERS
  //    status options: "published" | "forthcoming" | "under_review"
  //    Multi-row filter bar (OR within a row, AND across rows):
  //    Edit `publicationFilterGroups` to rename/add/remove filter pills,
  //    and edit `topics`, `methods`, and `contexts` on any paper below.
  // ------------------------------------------------------------------------
  publicationFilterGroups: [
    {
      key: "topics",
      label: "Topic",
      label_tr: "Konu",
      options: [
        "Immigration, Race & Ethnicity",
        "Religion & Politics",
        "Science & Knowledge"
      ],
      options_tr: {
        "Immigration, Race & Ethnicity": "Göç, Irk ve Etnisite",
        "Religion & Politics": "Din ve Siyaset",
        "Science & Knowledge": "Bilim ve Bilgi Üretimi"
      }
    },
    {
      key: "methods",
      label: "Data / Methods",
      label_tr: "Veri / Yöntem",
      options: [
        "Survey",
        "Computational & Text",
        "Multilevel",
        "Longitudinal"
      ],
      options_tr: {
        "Survey": "Anket Verisi",
        "Computational & Text": "Hesaplamalı Metin Analizi",
        "Multilevel": "Çok Düzeyli Modelleme",
        "Longitudinal": "Boylamsal Analiz"
      }
    },
    {
      key: "contexts",
      label: "Context",
      label_tr: "Bağlam",
      options: [
        "Cross-National",
        "United States",
        "Türkiye",
        "Europe"
      ],
      options_tr: {
        "Cross-National": "Ülkelerarası",
        "United States": "ABD",
        "Türkiye": "Türkiye",
        "Europe": "Avrupa"
      }
    }
  ],

  publications: [
    {
      title: "Health Discourse Regarding Syrian Refugees in Türkiye on X (Formerly Twitter): Longitudinal Sentiment and Stance Analysis",
      title_tr: "X’te (Twitter) Türkiye’deki Suriyeli Sığınmacılar Üzerine Sağlık Söylemi: Boylamsal Duygu ve Tutum Analizi",
      shortTitle: "Syrian Refugee Health Discourse on X",
      shortTitle_tr: "X’te Suriyeli Sığınmacı Sağlık Söylemi",
      summary: "Online public discourse on Syrian refugees’ healthcare in Türkiye shifted steadily over a decade from early humanitarian framing toward widespread hostility centered on public health anxieties and perceived strain on medical services.",
      summary_tr: "Türkiye’de Suriyeli sığınmacıların sağlık hizmetlerine erişimi etrafındaki dijital söylem, son yıllarda insani çerçeveden uzaklaşarak daha çok toplum sağlığı ve sağlık sistemi üzerindeki yük algısı gibi konular üzerinden daha negatif bir eksene kaymıştır.",
      authors: "Ömer Ataç, Abdul Basit Adeel, Ibrahim Enes Atac",
      venue: "Journal of Medical Internet Research",
      details: "vol. 28(6)",
      year: 2026,
      status: "published",
      topics: ["Immigration, Race & Ethnicity"],
      methods: ["Computational & Text", "Longitudinal"],
      contexts: ["Türkiye"],
      pdf: "files/atac-adeel-atac-2026-jmir.pdf",
      doi: "https://doi.org/10.2196/93227",
      abstract: `Background: Since 2011, Türkiye has become the primary destination for Syrian refugees. Although health care is a fundamental human right, public discourse surrounding refugee health services can influence policy and social cohesion.\n\nObjective: The objective of our study was to examine 14 years of health-related discourse in Türkiye regarding Syrian refugees on platform X (formerly Twitter) to identify evolving patterns in sentiment, stance, and key grievances.\n\nMethods: From a dataset of 4.5 million tweets (2009-2022), 116,172 health-related posts were identified. We used a fine-tuned Turkish Bidirectional Encoder Representations from Transformers (BERT)–based large language model to perform multitask classification for sentiment, stance, and health topics. Tweets were categorized into 5 domains: provision of health care services, financing and coverage, human resources, public health and disease prevention, and access to medications and pharmaceutical services. Lift scores and heatmaps were used to analyze the relationship between keywords and public attitudes.\n\nResults: The fine-tuned Turkish BERT model achieved high classification performance, with a weighted F1-score of 0.814 for sentiment and 0.757 for stance detection. Public discourse shifted from neutral or positive tones in 2011 to increasingly negative tones over time. By 2021, negative sentiment reached 79.9% (13,148/16,456), and the anti-refugee stance peaked at 78.3% (12,882/16,456). Prominent topics evolved from provision of health care services (38/80, 47.5% in 2011) to public health and disease prevention (9428/16,456, 57.3% in 2021) and human resources (13,969/40,368, 34.6% in 2022). High lift scores revealed that an anti-refugee stance was strongly associated with keywords such as “appointment,” “vaccine,” and “free.”\n\nConclusions: There is a marked and consistent rise in anti-refugee sentiment within Turkish digital health discourse, often fueled by misinformation and perceived systemic strain. Public health authorities should prioritize evidence-based communication strategies to counter digital polarization and ensure the legibility of health policies to the host population.`,
      abstract_tr: `Arka Plan: Türkiye, 2011’den bu yana dünyada en fazla Suriyeli sığınmacıya ev sahipliği yapan ülke konumundadır. Sağlık hizmetlerine erişim temel bir insan hakkı olsa da sığınmacılara sunulan sağlık hizmetleri etrafındaki kamusal söylem hem kamu politikalarını hem de toplumsal uyumu doğrudan etkileyebilmektedir.\n\nAmaç: Bu çalışmada, X (eski adıyla Twitter) platformunda Türkiye’deki Suriyeli sığınmacılara ilişkin 14 yıllık sağlık söylemini inceleyerek duygu, tutum ve öne çıkan hoşnutsuzluk konularının zaman içinde nasıl değiştiğini ortaya koymayı amaçladık.\n\nYöntem: 2009–2022 yılları arasında paylaşılan 4,5 milyon tweet’lik veri setinden sağlıkla ilgili 116.172 paylaşım belirlendi. İnce ayarlı (fine-tuned) Türkçe BERT tabanlı bir dil modeli kullanılarak paylaşımlar duygu, tutum ve sağlık alt başlıklarına göre eşzamanlı olarak sınıflandırıldı. İçerikler beş ana başlıkta toplandı: sağlık hizmeti sunumu, finansman ve güvence kapsamı, sağlık insan gücü, halk sağlığı ve salgın önleme ile ilaç ve eczacılık hizmetlerine erişim.\n\nBulgular: İnce ayarlı Türkçe BERT modeli duygu analizinde 0,814, tutum tespitinde ise 0,757 ağırlıklı F1 skoru ile yüksek bir sınıflandırma başarısı gösterdi. Kamusal söylem 2011’deki nötr ve olumlu çerçeveden yıllar içinde belirgin biçimde olumsuz bir tona evrildi; 2021’de olumsuz duygu oranı %79,9’a, sığınmacı karşıtı tutum ise %78,3’e ulaştı. Sığınmacı karşıtı tutumun özellikle “randevu”, “aşı” ve “ücretsiz” gibi ifadelerle güçlü biçimde kümelendiği görüldü.\n\nSonuç: Türkiye’deki dijital sağlık söyleminde, çoğu zaman dezenformasyon ve sağlık sistemi üzerindeki yük algısıyla beslenen istikrarlı bir sığınmacı karşıtı artış söz konusudur. Bulgular, dijital kutuplaşmayla mücadelede ve sağlık politikalarının toplum tarafından doğru anlaşılmasında kanıta dayalı kamu iletişiminin önemine işaret etmektedir.`
    },
    {
      title: "Cultural Solidarity, Economic Threat: How Discrimination Influences Anti-Immigrant Attitudes",
      title_tr: "Kültürel Dayanışma, Ekonomik Tehdit: Ayrımcılık Deneyimi Göçmen Karşıtı Tutumları Nasıl Şekillendiriyor?",
      shortTitle: "Cultural Solidarity, Economic Threat",
      shortTitle_tr: "Kültürel Dayanışma, Ekonomik Tehdit",
      summary: "Across countries, discriminated minority groups are far less likely than dominant majorities to view immigrants as a cultural threat—reflecting solidarity rooted in shared exclusion—yet express similar concerns over immigration’s economic impacts.",
      summary_tr: "20 farklı ülkede yürüttüğümüz çalışmada azınlık gruplar dominant gruplara kıyasla göçmenleri daha az kültürel bir tehdit olarak görüyorken göçmenlerin ekonomiye katkısı konusunda kaygı seviyeleri dominant gruplarla benzeşmektedir.",
      authors: "Ibrahim Enes Atac, Charles Seguin, Brandon Gorman",
      venue: "Current Sociology",
      details: "",
      year: 2026,
      status: "published",
      topics: ["Immigration, Race & Ethnicity"],
      methods: ["Survey", "Multilevel"],
      contexts: ["Cross-National"],
      pdf: "files/atac-seguin-gorman-2026-current-sociology.pdf",
      doi: "https://doi.org/10.1177/00113921261467791",
      abstract: `Studies on the attitudes of minorities toward immigrants have produced mixed results, as while some suggest that minorities are more tolerant of immigrants, others find minorities resemble majority groups in their attitudes. We argue these inconsistencies stem from differences in how people evaluate immigrants’ cultural and economic impacts. Using data from the International Social Survey Programme linked with group-level measures of political, economic, religious, and linguistic discrimination from the Minorities at Risk and Ethnic Power Relations datasets, we examine how minority and majority groups assess immigration across economic and cultural dimensions. We find that minority group members are significantly less likely than majority group members to view immigrants as a cultural threat, yet they express similar levels of concern about the economic impacts of immigration. This suggests that minority groups may feel a sense of solidarity with immigrants based on shared experiences of discrimination, which reduces perceptions of immigrants as a cultural threat, even as their concerns about economic competition remain similar to those of majority groups. We conclude that anti-immigrant sentiment is multidimensional, which helps clarify how social position shapes attitudes.`,
      abstract_tr: `Azınlık gruplarının göçmenlere nasıl yaklaştığını inceleyen literatür birbiriyle örtüşmeyen bulgular ortaya koymaktadır: bazı çalışmalar azınlıkların göçmenlere daha olumlu yaklaştığını savunurken, bazıları çoğunluk gruplarından anlamlı bir fark göstermediklerini ileri sürer. Bu çalışmada söz konusu görünür çelişkinin, göçün kültürel ve ekonomik etkilerinin farklı ölçütlerle değerlendirilmesinden kaynaklandığını tartışıyoruz. International Social Survey Programme (ISSP) anket verilerini Minorities at Risk ve Ethnic Power Relations veri setlerindeki grup düzeyinde siyasal, ekonomik, dini ve dilsel ayrımcılık göstergeleriyle birleştirerek azınlık ve çoğunluk gruplarının göçü ekonomik ve kültürel boyutlarda nasıl değerlendirdiğini analiz ediyoruz. Bulgularımız, azınlık mensuplarının göçmenleri kültürel bir tehdit olarak görme eğiliminin çoğunluk grubuna kıyasla belirgin biçimde düşük olduğunu; buna karşılık ekonomik etkilere ilişkin kaygılarda iki grubun birbirine yaklaştığını gösteriyor. Ortak ayrımcılık deneyimlerinden beslenen kültürel dayanışma, göçmenlerin kültürel tehdit olarak kodlanmasını zayıflatırken ekonomik rekabet kaygılarını ortadan kaldırmamaktadır.`
    },
    {
      title: "What Would Jesus Fund? Christian Nationalism and Americans’ Views on Government Spending",
      title_tr: "İsa Neye Bütçe Ayırırdı? Hristiyan Milliyetçiliği ve Amerikalıların Kamu Harcamalarına Bakışı",
      shortTitle: "What Would Jesus Fund?",
      shortTitle_tr: "İsa Neye Bütçe Ayırırdı?",
      summary: "Christian nationalism shapes Americans’ budget priorities independently of partisanship, predicting stronger support for policing and military spending alongside opposition to social safety nets and aid to racial minorities.",
      summary_tr: "Hristiyan milliyetçiliği, ABD’de kamu harcamalarına yönelik tercihleri partizanlıktan bağımsız biçimde şekillendirerek güvenlik, kolluk kuvvetleri ve savunma bütçelerine desteği artırırken sosyal yardımlara ve ırksal azınlıklara ayrılan kaynaklara desteği azaltmaktadır.",
      authors: "Ibrahim Enes Atac, Lena Kunjan, Forrest Lovette, Samuel L. Perry",
      venue: "Socius",
      details: "",
      year: 2026,
      status: "published",
      topics: ["Religion & Politics", "Immigration, Race & Ethnicity"],
      methods: ["Survey"],
      contexts: ["United States"],
      pdf: "files/atac-et-al-2026-socius.pdf",
      doi: "https://doi.org/10.1177/23780231261447651",
      abstract: `Research on government spending focuses primarily on the roles of partisanship, ideology, and in-group self-interest. Beyond these, the authors propose that religiopolitical schemas have an independent (though interrelated) role in shaping Americans’ conceptions of government’s purpose, beneficiaries, and resource allocation. Conceiving of “Christian nationalism” as a religiopolitical schema rooted in “us versus them” hierarchical conceptions of social order and neoliberal ideas of government, the authors theorize Christian nationalism is associated with greater American support for government spending on controlling and punishing problematized populations, less spending on vulnerable populations and out-group interests, and no systematic preference when the in-group or out-group interest is less salient. Data from the 2021 General Social Survey affirm these expectations. Even after accounting for partisanship, ideology, and White victimhood, Christian nationalism is associated with support for greater government spending on crime, law enforcement, and the military and less spending on Blacks, safety nets, science, the environment, and other Democratic issues but is unrelated to spending on parks, highways, social security, and other areas in which in-group distinctions are less salient. Interactions reveal that Christian nationalism is more strongly associated with views on government spending among non-Republicans and nonconservatives. The authors discuss how Christian nationalist rhetoric is associated with spending priorities that reflect inequalities across multiple domains.`,
      abstract_tr: `Kamu harcamalarına yönelik tutumları inceleyen araştırmalar çoğunlukla partizanlık, siyasal ideoloji ve grup içi çıkarlara odaklanır. Bu makalede, dini-siyasal şemaların Amerikalıların devletin asli işlevine, kamu kaynaklarından kimlerin yararlanması gerektiğine ve bütçe önceliklerine dair kavrayışlarını bağımsız biçimde şekillendirdiğini ileri sürüyoruz. “Hristiyan milliyetçiliğini” hiyerarşik bir “biz ve onlar” düzen tasavvuru ile neoliberal devlet anlayışına dayanan bir şema olarak ele alarak 2021 General Social Survey verilerini inceliyoruz. Partizanlık, ideoloji ve Beyaz mağduriyet algısı hesaba katıldıktan sonra dahi Hristiyan milliyetçiliği; suçla mücadele, kolluk kuvvetleri ve savunma harcamalarına daha yüksek destekle, buna karşın Siyah Amerikalılara, sosyal yardımlara, bilime ve çevreye ayrılan bütçelere daha düşük destekle ilişkilidir. Parklar, otoyollar ve emeklilik/sosyal güvenlik gibi grup sınırlarının belirginleşmediği harcama kalemlerinde ise anlamlı bir ayrışma görülmemektedir. Etkileşim modelleri ayrıca Hristiyan milliyetçiliğinin bütçe tercihleri üzerindeki etkisinin Cumhuriyetçi ve muhafazakâr olmayan seçmenler arasında daha belirgin olduğunu ortaya koymaktadır.`
    },
    {
      title: "Moral Intuitions and Support for Immigration",
      title_tr: "Ahlaki Sezgiler ve Göçe Yönelik Destek",
      shortTitle: "Moral Intuitions & Immigration",
      shortTitle_tr: "Ahlaki Sezgiler ve Göçe Destek",
      summary: "Moral worldviews generate substantial differences in immigration attitudes even within social groups: individuals guided by care and fairness favor more open policies, whereas those emphasizing authority and social order lean restrictive.",
      summary_tr: "Temel ahlaki yönelimler göçe bakışı toplumsal grupların kendi içinde dahi ayrıştırmaktadır: özen ve hakkaniyet ilkelerini önceleyenler göçmenlere yönelik daha kapsayıcı politikaları desteklerken, otorite ve toplumsal düzen vurgusu güçlü olanlar ise daha kısıtlayıcı politikaları desteklemektedirler.",
      authors: "John Iceland, Eric Silver, Ibrahim Enes Atac",
      venue: "Social Science Quarterly",
      details: "vol. 107, e70146",
      year: 2026,
      status: "published",
      topics: ["Immigration, Race & Ethnicity"],
      methods: ["Survey"],
      contexts: ["United States"],
      pdf: "files/iceland-silver-atac-2026-ssq.pdf",
      doi: "https://doi.org/10.1111/ssqu.70146",
      abstract: `Introduction: Attitudes toward immigration are often shaped by whether immigrants are perceived as a threat to one's racial, ethnic, or nativity group status. Yet recent research shows that such perceptions vary not only between different groups but also within them. Drawing on Moral Foundations Theory, our study investigates the moral intuitions that lead some individuals to view immigrants as threats and others to see them as deserving of care and support.\n\nMethods: Using data from a national YouGov survey of 4000 US respondents, we examined the association between moral intuitions and attitudes toward immigration, including whether immigration should be a human right and support for higher levels of immigration.\n\nResults: We find that people with strong individualizing intuitions—including those emphasizing care and fairness—are more likely to support immigration. In contrast, those with strong binding intuitions—especially those emphasizing a respect for authority and sanctity—are less supportive, likely reflecting concerns about maintaining the rule of law and apprehensions about outsiders.\n\nConclusion: These findings highlight the importance of moral frameworks in shaping public attitudes toward immigration. Differences in individualizing versus binding moral intuitions help explain why some individuals view immigrants primarily through a lens of care and fairness, while others emphasize social order and the importance of maintaining boundaries.`,
      abstract_tr: `Giriş: Göçe yönelik tutumlar sıklıkla göçmenlerin bireyin ırksal, etnik ya da yerli-göçmen statüsüne bir tehdit olarak algılanıp algılanmadığı üzerinden açıklanır. Ancak güncel çalışmalar bu algıların yalnızca toplumsal gruplar arasında değil, aynı grubun kendi içinde de ciddi ölçüde farklılaştığını göstermektedir. Ahlaki Temeller Kuramı’na (Moral Foundations Theory) dayanan bu çalışma, bazı bireylerin göçmenleri tehdit olarak kodlarken bazılarının korunması ve desteklenmesi gereken kişiler olarak görmesini sağlayan ahlaki sezgileri incelemektedir.\n\nYöntem: ABD’de 4.000 katılımcıyla yürütülen ulusal çaplı bir YouGov anketi üzerinden ahlaki sezgiler ile göçün bir insan hakkı olarak görülmesi ve göç düzeyinin artırılmasına verilen destek arasındaki ilişki analiz edilmiştir.\n\nBulgular: Özen ve adalet odaklı bireyselleştirici ahlaki sezgileri (individualizing intuitions) güçlü olanların göçe destek verme olasılığı belirgin biçimde daha yüksektir. Buna karşılık otoriteye saygı ve kutsallık vurgusu taşıyan grup-bağlayıcı sezgileri (binding intuitions) güçlü olanlar, toplumsal düzeni ve grup sınırlarını koruma kaygısıyla göçe daha mesafeli yaklaşmaktadır.\n\nSonuç: Bulgular, göç tartışmalarındaki kutuplaşmayı anlamada temel ahlaki çerçevelerin belirleyici rolüne işaret etmektedir.`
    },
    {
      title: "The Wages of Ethnic Power: Socioeconomic Status, Group Threat, and Anti-Immigrant Attitudes in Western Europe",
      title_tr: "Etnik Gücün Kazanımları: Batı Avrupa’da Sosyoekonomik Statü, Grup Tehdidi ve Göçmen Karşıtı Tutumlar",
      shortTitle: "The Wages of Ethnic Power",
      shortTitle_tr: "Etnik Gücün Kazanımları",
      summary: "In Western Europe, lower socioeconomic status sharpens anti-immigrant hostility primarily among politically dominant majority groups, whereas at higher status levels the attitude gap between majorities and minorities nearly disappears.",
      summary_tr: "Batı Avrupa’da düşük sosyoekonomik statü göçmen karşıtlığını özellikle siyasal açıdan hakim çoğunluk grupları içinde artırırken, üst sosyoekonomik katmanlarda çoğunluk ile azınlık grupları arasındaki tutum farkı neredeyse tamamen kapanmaktadır.",
      authors: "Ibrahim Enes Atac, Charles Seguin, Brandon Gorman",
      venue: "International Journal of Comparative Sociology",
      details: "vol. 67(6), pp. 848-873",
      year: 2026,
      status: "published",
      topics: ["Immigration, Race & Ethnicity"],
      methods: ["Survey", "Multilevel"],
      contexts: ["Cross-National", "Europe"],
      pdf: "files/atac-seguin-gorman-2025-ijcs.pdf",
      doi: "https://doi.org/10.1177/00207152251387940",
      abstract: `Group threat theories explain anti-immigrant attitudes as emerging from threats to the perceived or actual power of one’s ethnic group. Studies also show that individual-level socioeconomic status (SES) is negatively correlated with attitudes toward immigrants, where SES is often conceptualized as an individual-level variable which relates to an individual’s experience of economic competition or general political orientation. Here we argue that the effect of SES is conditional on an individual’s ethnic group’s power. Using data from the European Social Survey and Ethnic Power Relations datasets, we examine how interactions between ethnic group power and individual SES shape attitudes toward immigrants across 16 Western European countries. We find that majority group members generally exhibit more anti-immigrant attitudes than members of minority groups. SES is negatively correlated with anti-immigrant attitudes, generally, but especially for majority group members, where lower-SES individuals have the most anti-immigrant attitudes. At the highest levels of SES there are almost zero differences in anti-immigrant attitudes between majority and minority group members. Our results highlight the need to look to how the “psychological wages” of ethnic group power are influenced by individual SES.`,
      abstract_tr: `Grup tehdidi kuramları göçmen karşıtlığını, bireyin mensup olduğu etnik grubun gerçek ya da algılanan gücüne yönelik tehdit algısıyla açıklar. Öte yandan literatür, yüksek sosyoekonomik statünün (SES) göçmen karşıtı tutumları azalttığını ortaya koymaktadır. Bu makalede bireysel sosyoekonomik statünün etkisinin, kişinin ait olduğu etnik grubun siyasal iktidardaki konumuna bağlı olduğunu savunuyoruz. European Social Survey ile Ethnic Power Relations verilerini birleştirerek 16 Batı Avrupa ülkesinde etnik grup iktidarı ile bireysel SES arasındaki etkileşimi inceliyoruz. Analizler, hakim çoğunluk mensuplarının azınlıklara kıyasla genel olarak daha güçlü göçmen karşıtı tutum sergilediğini; düşük sosyoekonomik statünün göçmen karşıtlığını özellikle çoğunluk grubu içinde keskinleştirdiğini gösteriyor. En üst sosyoekonomik katmanlarda ise çoğunluk ve azınlık grupları arasındaki tutum farkı neredeyse tamamen kapanmaktadır. Bulgular, etnik grup iktidarının sağladığı “psikolojik kazanımın” sınıfsal konumla nasıl iç içe geçtiğini ortaya koymaktadır.`
    },
    {
      title: "Religious Rebound, Political Backlash, and the Youngest Cohort: Understanding Religious Change in Turkey",
      title_tr: "Dini Canlanma, Siyasal Tepki ve En Genç Kuşak: Türkiye’de Dini Değişimi Anlamak",
      shortTitle: "Religious Rebound & Political Backlash",
      shortTitle_tr: "Dini Canlanma ve Siyasal Tepki",
      summary: "Religious change in Türkiye follows a political rather than generational logic: shifts in religious identity and practice reflect responses to the politicization of religion, captured through the concepts of identity updating and performance signaling.",
      summary_tr: "Türkiye’de dini değişim tipik bir sekülerleşmeden ziyade dinin siyasallaşmasına bağlı dönem etkileriyle şekillenmekte; bireysel dindarlığın farklı siyasal dönemlere verdiği tepkiler identity updating ve performance signaling kavramlarıyla açıklanmaktadır.",
      authors: "Ibrahim Enes Atac, Gary J. Adler Jr.",
      venue: "Social Forces",
      details: "vol. 103(3), pp. 1144–1166",
      year: 2025,
      status: "published",
      topics: ["Religion & Politics"],
      methods: ["Survey", "Longitudinal"],
      contexts: ["Türkiye"],
      awards: [
        "2025 Distinguished Article Award · Society for the Scientific Study of Religion (SSSR)",
        "2025 Raymond E. Lombra and Roberta Lombra Outstanding Graduate Research Award · Penn State"
      ],
      awards_tr: [
        "2025 En İyi Makale Ödülü · Society for the Scientific Study of Religion (SSSR)",
        "2025 Raymond E. Lombra ve Roberta Lombra Lisansüstü Araştırma Ödülü · Penn State Üniversitesi"
      ],
      pdf: "files/atac-adler-2025-social-forces.pdf",
      doi: "https://doi.org/10.1093/sf/soae102",
      abstract: `We distinguish two streams of theory that dominate explanations of religious change: cohort-based cumulative decline theory, which emphasizes small and ongoing declines in individual religiosity accruing across generations; and political backlash theory, which emphasizes period- and identity-based changes due to the politicized meaning of religion. Notably, Muslim countries have largely been excluded from a recent wave of quantitative research on individual-level religious change, implicitly continuing an assumption that Islamic societies require different theoretical concepts. We deploy both theories to examine religious identity and behavior over multiple decades in Turkey, a Muslim-majority country with recent social conflict over religion. Utilizing age-period-cohort interaction models, our results suggest minimal evidence for a cohort-based process in Turkey, in contrast to that observed in Western countries. Rather, a political transformation—the politicization of religion through the rise of Turkey's AKP (Justice and Development Party) and President Erdogan—is most salient to Turkish religious change. We introduce two concepts to backlash theory—identity updating and performance signaling—to show how different dimensions of individual religiosity respond to different politicized contexts. These findings extend our understanding of religious change beyond the Western context, with further implications for theorizing political backlash and cohort-based processes.`,
      abstract_tr: `Dini değişimi açıklayan literatürdeki iki temel yaklaşımı karşılaştırıyoruz: dindarlığın kuşaklar arasında kademeli biçimde gerilediğini savunan kuşak temelli sekülerleşme kuramı ile dinin siyasallaşması sonucu ortaya çıkan dönem ve kimlik eksenli kırılmaları vurgulayan siyasal tepki (political backlash) kuramı. Son dönemde bireysel düzeyde dini değişimi inceleyen nicel literatür Müslüman çoğunluklu toplumları büyük ölçüde dışarıda bırakmıştır. Bu çalışma, söz konusu iki kuramsal çerçeveyi Türkiye’de on yıllara yayılan dini kimlik ve ibadet pratiklerindeki değişimi açıklamak üzere sınamaktadır. Yaş-dönem-kuşak (age-period-cohort) etkileşim modellerine dayanan bulgularımız, Batı ülkelerinin aksine Türkiye’de salt kuşak değişimine dayalı doğrusal bir sekülerleşme sürecine işaret etmemektedir. Belirleyici dinamiğin, AK Parti iktidarı ve Cumhurbaşkanı Erdoğan döneminde dinin siyasallaşmasıyla şekillenen siyasal dönüşüm olduğu görülmektedir. Siyasal tepki literatürüne “kimlik güncelleme” (identity updating) ve “pratik üzerinden sinyal verme” (performance signaling) kavramlarını önererek bireysel dindarlığın farklı boyutlarının siyasallaşmış bağlamlara nasıl farklı tepkiler verdiğini ortaya koyuyoruz.`
    },

    // --- FORTHCOMING ---
    {
      title: "From Fertility Rates to Social Inequalities: The Evolving Focus of Demographic Research",
      title_tr: "Doğurganlık Hızlarından Toplumsal Eşitsizliklere: Demografi Araştırmalarının Değişen Odağı",
      shortTitle: "From Fertility Rates to Social Inequalities",
      shortTitle_tr: "Doğurganlık Hızlarından Toplumsal Eşitsizliklere",
      summary: "Over the past century, demographic scholarship has broadened beyond traditional population-growth and fertility concerns toward a cross-cutting intellectual orientation centered on social inequality—a transformation that operates independently of research funding patterns.",
      summary_tr: "Demografi literatürü son yüzyılda geleneksel nüfus artışı ve doğurganlık tartışmalarının ötesine geçerek toplumsal eşitsizliği merkeze alan bir paradigma değişimi yaşamış ve üstelik bu dönüşüm araştırma fonlarından bağımsız biçimde gerçekleşmiştir.",
      authors: "John Iceland, Ashton Verdery, Ibrahim Enes Atac, Abdul Basit Adeel",
      venue: "Demography",
      details: "",
      year: "",
      status: "forthcoming",
      topics: ["Science & Knowledge"],
      methods: ["Computational & Text", "Longitudinal"],
      contexts: []
    },

    // --- UNDER REVIEW ---
    {
      title: "Is Sociology Becoming Predominantly a Science of Inequality? Implications of a Hundred-Year Bibliometric Trend for the Future of the Discipline",
      title_tr: "Sosyoloji Bir Eşitsizlik Bilimine mi Dönüşüyor? Yüzyıllık Bibliyometrik Eğilimlerin Disiplinin Geleceği Açısından Anlamı",
      shortTitle: "Is Sociology Becoming a Science of Inequality?",
      shortTitle_tr: "Sosyoloji Bir Eşitsizlik Bilimine mi Dönüşüyor?",
      summary: "Across a century of generalist sociology journals, inequality research expanded to nearly two-thirds of contemporary articles while increasingly treating inequality as an outcome and separating conceptually from the rest of the discipline.",
      summary_tr: "Son yüzyılda genel sosyoloji dergilerindeki eşitsizlik araştırmaları güncel yayınların yaklaşık üçte ikisine ulaşmış; eşitsizliği çoğunlukla bir sonuç olarak ele alan bu literatür disiplinin diğer alt alanlarından kavramsal olarak giderek ayrışmıştır.",
      authors: "Abdul Basit Adeel, Ibrahim Enes Atac, David Baker",
      venue: "",
      details: "",
      year: "",
      status: "under_review",
      topics: ["Science & Knowledge"],
      methods: ["Computational & Text", "Longitudinal"],
      contexts: []
    },
    {
      title: "Religious Nationalism and Confidence in Authoritarian Leaders: A Cross-National Study",
      title_tr: "Dini Milliyetçilik ve Otoriter Liderlere Güven: Ülkelerarası Karşılaştırmalı Bir Çalışma",
      shortTitle: "Religious Nationalism & Authoritarian Leaders",
      shortTitle_tr: "Dini Milliyetçilik ve Otoriter Liderlere Güven",
      summary: "Cross-nationally, religious nationalism fosters greater confidence in foreign authoritarian leaders, though its appeal depends on each country’s dominant religious tradition and is sharpest among individuals with lower personal religiosity.",
      summary_tr: "Ülkelerarası düzeyde dini milliyetçilik yabancı otoriter liderlere duyulan güveni artırmakta; ancak bu etki ülkelerin hakim dini geleneğine göre farklılaşmakta ve özellikle bireysel dindarlığı düşük kesimlerde çok daha belirgin hale gelmektedir.",
      authors: "Ibrahim Enes Atac, Samuel L. Perry",
      venue: "",
      details: "",
      year: "",
      status: "under_review",
      topics: ["Religion & Politics"],
      methods: ["Survey", "Multilevel"],
      contexts: ["Cross-National"],
      grants: [
        "Global Religious Futures Research Grant · Pew Research Center & John Templeton Foundation"
      ],
      grants_tr: [
        "Global Religious Futures Araştırma Hibesi · Pew Research Center & John Templeton Foundation"
      ]
    },
    {
      title: "Is Science a World Culture? Restricted Actorhood and Public Trust in Science",
      title_tr: "Bilim Bir Dünya Kültürü mü? Sınırlandırılmış Aktörlük ve Bilime Duyulan Kamusal Güven",
      shortTitle: "Is Science a World Culture?",
      shortTitle_tr: "Bilim Bir Dünya Kültürü mü?",
      summary: "Drawing on world-society theory, this study examines how political and institutional restrictions on individual actorhood moderate cross-national public trust in science as a global cultural institution.",
      summary_tr: "Dünya toplumu kuramından hareketle bu çalışma, bireysel aktörlüğü sınırlandıran siyasal ve kurumsal yapıların küresel bir kültürel kurum olarak bilime duyulan kamusal güveni ülkelerarası düzeyde nasıl biçimlendirdiğini incelemektedir.",
      authors: "Jungsik Choi, Ibrahim Enes Atac",
      venue: "",
      details: "",
      year: "",
      status: "under_review",
      topics: ["Science & Knowledge"],
      methods: ["Survey", "Multilevel"],
      contexts: ["Cross-National"],
      grants: [
        "McCourtney Institute for Democracy Research Grant · Penn State"
      ],
      grants_tr: [
        "McCourtney Institute for Democracy Araştırma Hibesi · Penn State Üniversitesi"
      ]
    }
  ],

  // ------------------------------------------------------------------------
  // 5. TEACHING & STUDENT EVALUATIONS
  // ------------------------------------------------------------------------
  teaching: {
    heading: "Teaching",
    heading_tr: "Dersler",
    subheading: "Courses Taught",
    subheading_tr: "Verdiğim Dersler",
    courses: [
      {
        role: "Instructor of Record",
        role_tr: "Ders Yürütücüsü",
        code: "SOC 5",
        title: "Social Problems",
        title_tr: "Toplumsal Sorunlar (Social Problems)",
        term: "Summer 2025",
        term_tr: "Yaz 2025",
        institution: "Penn State University",
        institution_tr: "Penn State Üniversitesi",
        syllabus: "", // Optional: e.g. "files/soc5-syllabus.pdf"
        evaluationsHeading: "Selected Student Evaluations",
        evaluationsHeading_tr: "Öğrenci Değerlendirmelerinden Seçmeler",
        evaluations: [
          "The instructor is really passionate about the subject, which highly influenced me in putting more effort into the course. There are helpful topic discussions and questions that helps in the discussion and interaction between the students. I also loved the organization of the slides the instructor put together, it helps a lot, easier to understand the textbook.",
          "The instructor always make sure that the students are free to ask questions during and after the class. Also, the instructor makes sure that everyone has their chance to speak without interruptions, even during class discussions, making sure that everyone is being respected.",
          "My instructor is very welcoming and offers everyone to have a chance to speak their mind about any of the content we learn in class.",
          "The way the professor acts and teaches is helpful and makes me feel like my opinions matter",
          "Personally, group discussions and expressing my personal opinions during class are one of the improvements I’ve gained, thanks to the welcoming environment the instructor and the peers have created."
        ],
        evaluations_tr: [
          "Hocanın konuya duyduğu heyecan benim de derse çok daha fazla emek vermemi sağladı. Öğrenciler arasında tartışma ve etkileşimi besleyen çok verimli konu başlıkları ve sorular vardı. Hazırladığı slaytların düzenini de çok sevdim; ders kitabını takip etmeyi ve anlamayı çok kolaylaştırdı.",
          "Hoca hem ders sırasında hem de ders sonrasında rahatça soru sorabileceğimiz bir ortam kuruyor. Sınıf içi tartışmalarda bile kimsenin sözünün kesilmemesine, herkesin fikrini söyleyebilmesine ve karşılıklı saygının korunmasına özen gösteriyor.",
          "Çok kapsayıcı bir yaklaşımı var; derste işlediğimiz her konu hakkında herkese düşüncesini rahatça dile getirme alanı açıyor.",
          "Ders anlatışı ve öğrencilere yaklaşımı çok destekleyici; fikirlerimin gerçekten değer gördüğünü hissettiriyor.",
          "Hocamızın ve sınıf arkadaşlarımızın yarattığı açık ortam sayesinde, grup tartışmalarına katılmak ve derste kendi görüşlerimi ifade edebilmek benim için bu dönemin en önemli kazanımlarından biri oldu."
        ]
      }
    ]
  },

  // ------------------------------------------------------------------------
  // 6. PUBLIC SOCIOLOGY & MEDIA
  //    format options: "Mention" | "Interview" | "Op-Ed" | "Podcast" | etc.
  // ------------------------------------------------------------------------
  publicSociology: {
    heading: "Public Sociology & Media",
    heading_tr: "Kamusal Sosyoloji ve Medya",
    introHtml: `Selected media interviews and press coverage of my research. For media inquiries, feel free to reach out at <a href="mailto:ienesatac@gmail.com">ienesatac@gmail.com</a>.`,
    introHtml_tr: `Araştırmalarımın basındaki yansımaları ve medya söyleşilerim. Medya ve söyleşi talepleri için <a href="mailto:ienesatac@gmail.com">ienesatac@gmail.com</a> adresinden ulaşabilirsiniz.`,
    items: [
      {
        title: "Gen Z is the first generation in history in which men are more religious than women. Why?",
        title_tr: "Z Kuşağı Tarihte Erkeklerin Kadınlardan Daha Dindar Olduğu İlk Kuşak. Neden?",
        outlet: "The Conversation",
        date: "Jul 21, 2026",
        date_tr: "21 Tem 2026",
        format: "Mention",
        format_tr: "Basında",
        articleUrl: "https://theconversation.com/gen-z-is-the-first-generation-in-history-in-which-men-are-more-religious-than-women-why-286854",
        syndicationHtml: `(republished in <a href="https://www.sbs.com.au/news/article/gen-z-first-generation-history-men-more-religious-than-women/62xmj4ufk" target="_blank" rel="noopener">SBS World News</a>, <a href="https://au.news.yahoo.com/gen-z-first-generation-history-201053229.html" target="_blank" rel="noopener">Yahoo! News</a>, and other outlets)`,
        syndicationHtml_tr: `(<a href="https://www.sbs.com.au/news/article/gen-z-first-generation-history-men-more-religious-than-women/62xmj4ufk" target="_blank" rel="noopener">SBS World News</a> ve <a href="https://au.news.yahoo.com/gen-z-first-generation-history-201053229.html" target="_blank" rel="noopener">Yahoo! News</a> başta olmak üzere çeşitli mecralarda yeniden yayımlandı)`,
        noteHtml: `Cites research in <em>Social Forces</em> (2025) on religious change among young cohorts in Türkiye.`,
        noteHtml_tr: `Türkiye’de genç kuşaklarda dini değişimi inceleyen <em>Social Forces</em> (2025) makalemize atıf yapılmaktadır.`
      },
      {
        title: "Common Misconceptions About Refugees in Türkiye (Türkiye’deki Sığınmacılar Hakkında Doğru Bilinen Yanlışlar)",
        title_tr: "Türkiye’deki Sığınmacılar Hakkında Doğru Bilinen Yanlışlar",
        outlet: "Medyascope",
        subtitle: "Interview with Ruşen Çakır [in Turkish]",
        subtitle_tr: "Ruşen Çakır ile söyleşi",
        date: "Jul 8, 2024",
        date_tr: "8 Tem 2024",
        format: "Interview",
        format_tr: "Söyleşi",
        articleUrl: "https://medyascope.tv/2024/07/08/rusen-cakirin-konugu-enes-atac-turkiyedeki-siginmacilar-hakkinda-dogru-bilinen-yanlislar/",
        youtubeEmbedUrl: "https://www.youtube.com/embed/YOlmoJAWOe4",
        youtubeTitle: "Medyascope interview with Ruşen Çakır on common misconceptions about refugees in Turkey"
      }
    ]
  },

  // ------------------------------------------------------------------------
  // 7. NEWS & HIGHLIGHTS (Newest at the top)
  // ------------------------------------------------------------------------
  newsHeading: "News & Highlights",
  newsHeading_tr: "Haberler ve Duyurular",
  news: [
    {
      date: "Sep 25, 2026",
      date_tr: "25 Eyl 2026",
      text: `My article, “Health Discourse Regarding Syrian Refugees in Türkiye on X (Formerly Twitter): Longitudinal Sentiment and Stance Analysis,” has been published in the <em>Journal of Medical Internet Research</em>.`,
      text_tr: `Türkiye’de Suriyeli sığınmacılara yönelik dijital sağlık söylemini incelediğimiz makalemiz <em>Journal of Medical Internet Research</em>’te yayımlandı.`,
      link: "https://www.jmir.org/2026/1/e93227"
    },
    {
      date: "Jul 21, 2026",
      date_tr: "21 Tem 2026",
      text: `My <em>Social Forces</em> article on religious change in Türkiye was featured in <em>The Conversation</em> (and republished in <em>SBS World News</em>, <em>Yahoo! News</em>, and other outlets).`,
      text_tr: `Türkiye’de dini değişim üzerine <em>Social Forces</em>’ta yayımlanan çalışmamız <em>The Conversation</em>’da ele alındı ve <em>SBS World News</em> ile <em>Yahoo! News</em> başta olmak üzere farklı mecralarda yeniden yayımlandı.`,
      link: "https://theconversation.com/gen-z-is-the-first-generation-in-history-in-which-men-are-more-religious-than-women-why-286854"
    },
    {
      date: "Jul 16, 2026",
      date_tr: "16 Tem 2026",
      text: `My article, “Cultural Solidarity, Economic Threat: How Discrimination Influences Anti-Immigrant Attitudes,” has been published in <em>Current Sociology</em>.`,
      text_tr: `Ayrımcılık deneyiminin göçmen karşıtı tutumları nasıl şekillendirdiğini incelediğimiz “Cultural Solidarity, Economic Threat” başlıklı makalemiz <em>Current Sociology</em>’de yayımlandı.`,
      link: "https://journals.sagepub.com/doi/10.1177/00113921261467791"
    },
    {
      date: "May 28, 2026",
      date_tr: "28 May 2026",
      text: `My article, “What Would Jesus Fund? Christian Nationalism and Americans’ Views on Government Spending,” has been published in <em>Socius</em>.`,
      text_tr: `Hristiyan milliyetçiliği ve kamu harcamaları tercihlerini ele aldığımız “What Would Jesus Fund?” başlıklı makalemiz <em>Socius</em>’ta yayımlandı.`,
      link: "https://journals.sagepub.com/doi/10.1177/23780231261447651"
    },
    {
      date: "May 11, 2026",
      date_tr: "11 May 2026",
      text: `I have been selected as the recipient of the Alan Booth Award for Outstanding Graduate Student Work in Sociology.`,
      text_tr: `Sosyoloji alanındaki lisansüstü çalışmalarım nedeniyle verilen Alan Booth Ödülü’ne layık görüldüm.`,
      link: ""
    },
    {
      date: "Mar 25, 2026",
      date_tr: "25 Mar 2026",
      text: `My article, “Moral Intuitions and Support for Immigration,” has been published in <em>Social Science Quarterly</em>.`,
      text_tr: `Ahlaki sezgiler ve göçe destek ilişkisini incelediğimiz “Moral Intuitions and Support for Immigration” başlıklı makalemiz <em>Social Science Quarterly</em>’de yayımlandı.`,
      link: "https://onlinelibrary.wiley.com/doi/full/10.1111/ssqu.70146"
    },
    {
      date: "Nov 12, 2025",
      date_tr: "12 Kas 2025",
      text: `My article, “The Wages of Ethnic Power: Socioeconomic Status, Group Threat, and Anti-Immigrant Attitudes in Western Europe,” has been published in the <em>International Journal of Comparative Sociology</em>.`,
      text_tr: `Batı Avrupa’da etnik grup gücü, sınıfsal konum ve göçmen karşıtı tutumları incelediğimiz “The Wages of Ethnic Power” başlıklı makalemiz <em>International Journal of Comparative Sociology</em>’de yayımlandı.`,
      link: "https://journals.sagepub.com/doi/full/10.1177/00207152251387940"
    },
    {
      date: "Nov 1, 2025",
      date_tr: "1 Kas 2025",
      text: `My recent paper in <em>Social Forces</em>, “Religious Rebound, Political Backlash, and the Youngest Cohort: Understanding Religious Change in Turkey,” received the 2025 Distinguished Article Award from the Society for the Scientific Study of Religion (SSSR).`,
      text_tr: `<em>Social Forces</em>’ta yayımlanan Türkiye’de dini değişim üzerine makalemiz, Society for the Scientific Study of Religion (SSSR) tarafından 2025 En İyi Makale Ödülü’ne layık görüldü.`,
      link: "https://sssreligion.org/awards-grants/distinguished-article-award/"
    },
    {
      date: "May 12, 2025",
      date_tr: "12 May 2025",
      text: `I received the Raymond E. Lombra and Roberta Lombra Outstanding Graduate Research Award from the College of the Liberal Arts at Penn State, recognizing the best article published by a graduate student in the social sciences.`,
      text_tr: `Penn State Üniversitesi’nde sosyal bilimler alanında bir lisansüstü öğrencinin yayımladığı en iyi makaleye verilen Raymond E. Lombra ve Roberta Lombra Lisansüstü Araştırma Ödülü’ne layık görüldüm.`,
      link: "https://doi.org/10.1093/sf/soae102"
    },
    {
      date: "May 2, 2025",
      date_tr: "2 May 2025",
      text: `My project with Jungsik Choi, “Is Science a World Culture? Threat and Public Trust in Science,” has been awarded a research grant by the McCourtney Institute for Democracy at Penn State.`,
      text_tr: `Jungsik Choi ile yürüttüğümüz bilime duyulan kamusal güven projemiz, Penn State McCourtney Institute for Democracy tarafından araştırma hibesiyle desteklenmeye hak kazandı.`,
      link: "https://democracy.psu.edu/research-grant-recipients/"
    },
    {
      date: "Jul 18, 2024",
      date_tr: "18 Tem 2024",
      text: `My first academic publication, “Religious Rebound, Political Backlash, and the Youngest Cohort: Understanding Religious Change in Turkey,” has been published in <em>Social Forces</em>.`,
      text_tr: `İlk akademik makalem olan “Religious Rebound, Political Backlash, and the Youngest Cohort: Understanding Religious Change in Turkey” <em>Social Forces</em>’ta yayımlandı.`,
      link: "https://academic.oup.com/sf/article-abstract/103/3/1144/7716415?login=false"
    },
    {
      date: "Jul 8, 2024",
      date_tr: "8 Tem 2024",
      text: `I appeared on Medyascope with Ruşen Çakır to discuss common misperceptions about Syrian refugees in Turkey [in Turkish].`,
      text_tr: `Türkiye’deki Suriyeli sığınmacılara ilişkin yaygın yanılgıları değerlendirmek üzere Medyascope’ta Ruşen Çakır’ın yayınına konuk oldum.`,
      link: "https://medyascope.tv/2024/07/08/rusen-cakirin-konugu-enes-atac-turkiyedeki-siginmacilar-hakkinda-dogru-bilinen-yanlislar/"
    },
    {
      date: "May 27, 2024",
      date_tr: "27 May 2024",
      text: `I received the 2024 Huber-Form Sociology Master Thesis Award for my thesis, “Varieties of Group Threat: Ethnic Group Position, Individual-Level Status, and Anti-Immigrant Sentiments.”`,
      text_tr: `Grup tehdidi ve göçmen karşıtı tutumlar üzerine yazdığım yüksek lisans tezimle Penn State Sosyoloji Bölümü 2024 Huber-Form Yüksek Lisans Tez Ödülü’nü aldım.`,
      link: "https://sociology.la.psu.edu/news/may-2024-good-news/"
    }
  ]
};
