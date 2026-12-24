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
    avatarAlt_tr: "İbrahim Enes Ataç portresi",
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
    `I am a computational social scientist who uses quantitative and computational methods to study intergroup relations, immigration, culture, and politics. In my research, I examine how group boundaries are drawn, contested, and politicized across different settings. To pursue these broader questions, I have developed two complementary research agendas: (1) the cross-national study of intergroup relations and anti-immigrant attitudes, and (2) the study of how nationalism and ideology shape political attitudes and elite rhetoric.`,

    `My recent article in <em>Social Forces</em>, <a href="https://academic.oup.com/sf/article-abstract/103/3/1144/7716415" target="_blank" rel="noopener">Religious Rebound, Political Backlash, and the Youngest Cohort: Understanding Religious Change in Turkey</a>, received the <a href="https://sssreligion.org/awards-grants/distinguished-article-award/" target="_blank" rel="noopener">2025 Distinguished Article Award from the Society for the Scientific Study of Religion (SSSR)</a>. It also earned the 2025 Lombra Outstanding Graduate Research Award from Penn State’s College of the Liberal Arts, recognizing it as the best social science article published by a graduate student at the Pennsylvania State University.`,

    `My research has been published or is forthcoming in <em>Social Forces</em>, <em>Socius</em>, <em>Demography</em>, <em>Social Science Quarterly</em>, <em>Current Sociology</em>, <em>International Journal of Comparative Sociology</em>, and <em>Journal of Medical Internet Research</em>, and has been featured in several media outlets. Feel free to explore this website for more details about my research.`
  ],
  bioParagraphs_tr: [
    `Gruplararası ilişkiler, göç, kültür ve siyaset konularını incelemek için nicel ve hesaplamalı yöntemler kullanan bir hesaplamalı sosyal bilimciyim. Araştırmalarımda toplumsal grup sınırlarının farklı bağlamlarda nasıl çizildiğini, tartışmaya açıldığını ve siyasallaştırıldığını inceliyorum. Bu temel soruları ele almak üzere birbirini tamamlayan iki araştırma gündemi geliştirdim: (1) gruplararası ilişkiler ve göçmen karşıtı tutumların ülkelerarası karşılaştırmalı incelenmesi ve (2) milliyetçilik ile ideolojinin siyasal tutumları ve elit söylemini nasıl şekillendirdiğinin analizi.`,

    `<em>Social Forces</em> dergisinde yayımlanan <a href="https://academic.oup.com/sf/article-abstract/103/3/1144/7716415" target="_blank" rel="noopener">Religious Rebound, Political Backlash, and the Youngest Cohort: Understanding Religious Change in Turkey</a> başlıklı yakın tarihli makalem, <a href="https://sssreligion.org/awards-grants/distinguished-article-award/" target="_blank" rel="noopener">Society for the Scientific Study of Religion (SSSR) 2025 Seçkin Makale Ödülü’ne</a> layık görüldü. Aynı çalışma, Pennsylvania State Üniversitesi’nde bir lisansüstü öğrenci tarafından sosyal bilimler alanında yayımlanan en iyi makaleye verilen Penn State Sosyal ve Beşeri Bilimler Fakültesi 2025 Lombra Üstün Lisansüstü Araştırma Ödülü’nü de kazandı.`,

    `Araştırmalarım <em>Social Forces</em>, <em>Socius</em>, <em>Demography</em>, <em>Social Science Quarterly</em>, <em>Current Sociology</em>, <em>International Journal of Comparative Sociology</em> ve <em>Journal of Medical Internet Research</em> gibi dergilerde yayımlanmış veya yayımlanmak üzere kabul edilmiş olup çeşitli medya kuruluşlarında da yer bulmuştur. Çalışmalarım hakkında daha fazla bilgi için bu web sitesini inceleyebilirsiniz.`
  ],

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
        "Science & Knowledge": "Bilim ve Bilgi"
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
        "Survey": "Anket",
        "Computational & Text": "Hesaplamalı ve Metin",
        "Multilevel": "Çok Düzeyli",
        "Longitudinal": "Boylamasına"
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
      title_tr: "X’te (Eski Adıyla Twitter) Türkiye’deki Suriyeli Sığınmacılara İlişkin Sağlık Söylemi: Boylamasına Duygu ve Tutum Analizi",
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
      abstract_tr: `Arka Plan: 2011’den bu yana Türkiye, Suriyeli sığınmacılar için başlıca hedef ülke haline gelmiştir. Sağlık hizmetlerine erişim temel bir insan hakkı olmakla birlikte, sığınmacılara yönelik sağlık hizmetleri etrafındaki kamusal söylem hem politikaları hem de toplumsal uyumu etkileyebilmektedir.\n\nAmaç: Çalışmamızın amacı, X (eski adıyla Twitter) platformunda Türkiye’deki Suriyeli sığınmacılara ilişkin 14 yıllık sağlık bağlantılı söylemi inceleyerek duygu, tutum ve temel şikâyet örüntülerindeki değişimi ortaya koymaktır.\n\nYöntem: 2009–2022 dönemini kapsayan 4,5 milyon tweet’lik veri setinden sağlıkla ilgili 116.172 paylaşım tespit edilmiştir. Duygu, tutum ve sağlık alt başlıklarında çok görevli sınıflandırma yapmak üzere ince ayar yapılmış Türkçe BERT tabanlı bir büyük dil modeli kullanılmıştır. Paylaşımlar beş alanda sınıflandırılmıştır: sağlık hizmeti sunumu, finansman ve kapsam, insan kaynakları, halk sağlığı ve hastalık önleme ile ilaç ve eczacılık hizmetlerine erişim.\n\nBulgular: İnce ayarlı Türkçe BERT modeli duygu analizinde 0,814 ve tutum tespitinde 0,757 ağırlıklı F1 skoru ile yüksek sınıflandırma performansı göstermiştir. Kamusal söylem 2011’deki nötr veya olumlu tondan zaman içinde giderek olumsuz bir tona kaymıştır. 2021 itibarıyla olumsuz duygu oranı %79,9’a, sığınmacı karşıtı tutum ise %78,3’e ulaşmıştır. “Randevu”, “aşı” ve “ücretsiz” gibi anahtar kelimelerin sığınmacı karşıtı tutumla güçlü biçimde ilişkili olduğu görülmüştür.\n\nSonuç: Türkiye’deki dijital sağlık söyleminde çoğu kez yanlış bilgi ve sistemik yük algısıyla beslenen belirgin ve sürekli bir sığınmacı karşıtı eğilim artışı gözlenmektedir. Halk sağlığı otoriteleri dijital kutuplaşmayı azaltmak ve sağlık politikalarının ev sahibi toplum nezdinde anlaşılırlığını sağlamak için kanıta dayalı iletişim stratejilerine öncelik vermelidir.`
    },
    {
      title: "Cultural Solidarity, Economic Threat: How Discrimination Influences Anti-Immigrant Attitudes",
      title_tr: "Kültürel Dayanışma, Ekonomik Tehdit: Ayrımcılık Göçmen Karşıtı Tutumları Nasıl Etkiliyor?",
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
      abstract_tr: `Azınlık gruplarının göçmenlere yönelik tutumlarını inceleyen çalışmalar bugüne dek karışık sonuçlar üretmiştir; bazı araştırmalar azınlıkların göçmenlere karşı daha hoşgörülü olduğunu öne sürerken, diğerleri azınlıkların tutumlarının çoğunluk gruplarına benzediğini ortaya koymaktadır. Bu tutarsızlıkların, bireylerin göçmenlerin kültürel ve ekonomik etkilerini farklı biçimlerde değerlendirmesinden kaynaklandığını savunuyoruz. International Social Survey Programme (ISSP) verilerini Minorities at Risk ve Ethnic Power Relations veri setlerindeki grup düzeyinde siyasal, ekonomik, dinsel ve dilsel ayrımcılık ölçütleriyle birleştirerek azınlık ve çoğunluk gruplarının göçü ekonomik ve kültürel boyutlarda nasıl değerlendirdiğini inceliyoruz. Bulgularımız, azınlık grubu üyelerinin göçmenleri kültürel bir tehdit olarak görme olasılığının çoğunluk grubu üyelerine kıyasla anlamlı ölçüde daha düşük olduğunu, buna karşın göçün ekonomik etkileri konusunda benzer düzeyde kaygı taşıdıklarını göstermektedir. Bu durum, ortak ayrımcılık deneyimlerine dayalı bir dayanışma duygusunun kültürel tehdit algısını azalttığını, ancak ekonomik rekabet kaygılarının çoğunluk gruplarıyla benzer düzeyde kaldığını ortaya koymaktadır.`
    },
    {
      title: "What Would Jesus Fund? Christian Nationalism and Americans’ Views on Government Spending",
      title_tr: "İsa Neyi Finanse Ederdi? Hristiyan Milliyetçiliği ve Amerikalıların Kamu Harcamalarına Bakışı",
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
      abstract_tr: `Kamu harcamalarına ilişkin araştırmalar çoğunlukla partizanlık, ideoloji ve iç-grup çıkarlarına odaklanmaktadır. Bu çalışmada yazarlar, dinsel-siyasal şemaların Amerikalıların devletin amacına, kimlere hizmet etmesi gerektiğine ve kaynak dağılımına ilişkin anlayışlarını şekillendirmede bağımsız (ancak ilişkili) bir rol oynadığını ileri sürmektedir. “Hristiyan milliyetçiliğini” hiyerarşik “biz ve onlar” toplumsal düzen anlayışı ile neoliberal devlet fikirlerine dayanan bir dinsel-siyasal şema olarak kavramsallaştıran çalışma, 2021 General Social Survey verileriyle bu beklentileri sınamaktadır. Partizanlık, ideoloji ve Beyaz mağduriyet algısı kontrol edildikten sonra bile Hristiyan milliyetçiliği; suçla mücadele, kolluk kuvvetleri ve orduya daha fazla kamu harcaması yapılmasına destekle, buna karşılık Siyahlara, sosyal güvenlik ağlarına, bilime ve çevreye yönelik harcamalara daha düşük destekle ilişkilidir; parklar, otoyollar ve sosyal güvenlik gibi grup ayrımlarının belirgin olmadığı alanlarda ise sistematik bir ilişki gözlenmemektedir. Etkileşim analizleri, Hristiyan milliyetçiliğinin kamu harcaması tercihleriyle ilişkisinin Cumhuriyetçi ve muhafazakâr olmayanlar arasında daha güçlü olduğunu ortaya koymaktadır.`
    },
    {
      title: "Moral Intuitions and Support for Immigration",
      title_tr: "Ahlaki Sezgiler ve Göçe Destek",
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
      abstract_tr: `Giriş: Göçe yönelik tutumlar çoğu zaman göçmenlerin bireyin ırksal, etnik veya yerlilik statüsüne bir tehdit olarak algılanıp algılanmadığına göre şekillenir. Bununla birlikte güncel araştırmalar bu algıların yalnızca gruplar arasında değil, grupların kendi içinde de önemli ölçüde farklılaştığını göstermektedir. Ahlaki Temeller Kuramı’ndan (Moral Foundations Theory) yararlanan çalışmamız, bazı bireyleri göçmenleri tehdit olarak görmeye, bazılarını ise ilgi ve desteğe layık görmeye yönelten ahlaki sezgileri incelemektedir.\n\nYöntem: ABD’de 4.000 katılımcıyla gerçekleştirilen ulusal bir YouGov anketini kullanarak ahlaki sezgiler ile göçün bir insan hakkı olarak görülmesi ve daha yüksek göç düzeylerine destek arasındaki ilişkiyi analiz ettik.\n\nBulgular: Özen ve adaleti vurgulayan bireyselleştirici ahlaki sezgileri güçlü olan kişilerin göçü destekleme olasılığı daha yüksektir. Buna karşılık otoriteye saygı ve kutsallığı öne çıkaran bağlayıcı sezgileri güçlü olanlar, hukukun üstünlüğünü ve grup sınırlarını koruma kaygılarının bir yansıması olarak göçe daha az destek vermektedir.\n\nSonuç: Bulgular, göçe yönelik kamusal tutumların şekillenmesinde ahlaki çerçevelerin önemini ortaya koymaktadır.`
    },
    {
      title: "The Wages of Ethnic Power: Socioeconomic Status, Group Threat, and Anti-Immigrant Attitudes in Western Europe",
      title_tr: "Etnik Gücün Ücreti: Batı Avrupa’da Sosyoekonomik Statü, Grup Tehdidi ve Göçmen Karşıtı Tutumlar",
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
      abstract_tr: `Grup tehdidi kuramları göçmen karşıtı tutumları, bireyin ait olduğu etnik grubun gerçek veya algılanan gücüne yönelik tehditlerle açıklar. Araştırmalar aynı zamanda bireysel sosyoekonomik statünün (SES) göçmen karşıtı tutumlarla negatif ilişkili olduğunu göstermektedir. Bu çalışmada SES’in etkisinin bireyin etnik grubunun siyasal gücüne bağlı olduğunu savunuyoruz. European Social Survey ve Ethnic Power Relations veri setlerini birleştirerek 16 Batı Avrupa ülkesinde etnik grup gücü ile bireysel SES arasındaki etkileşimin göçmenlere yönelik tutumları nasıl şekillendirdiğini inceliyoruz. Bulgularımız, çoğunluk grubu üyelerinin genel olarak azınlık grubu üyelerine kıyasla daha güçlü göçmen karşıtı tutumlar sergilediğini ve düşük SES’in göçmen karşıtlığını özellikle çoğunluk grubu üyeleri arasında keskinleştirdiğini göstermektedir. En yüksek SES düzeylerinde ise çoğunluk ve azınlık grupları arasındaki fark neredeyse tamamen ortadan kalkmaktadır. Sonuçlarımız, etnik grup gücünün sağladığı “psikolojik ücretin” bireysel sosyoekonomik statüyle nasıl etkileştiğine dikkat çekmektedir.`
    },
    {
      title: "Religious Rebound, Political Backlash, and the Youngest Cohort: Understanding Religious Change in Turkey",
      title_tr: "Dinsel Canlanma, Siyasal Tepki ve En Genç Kuşak: Türkiye’de Dinsel Değişimi Anlamak",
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
        "2025 Seçkin Makale Ödülü · Society for the Scientific Study of Religion (SSSR)",
        "2025 Raymond E. Lombra ve Roberta Lombra Üstün Lisansüstü Araştırma Ödülü · Penn State"
      ],
      pdf: "files/atac-adler-2025-social-forces.pdf",
      doi: "https://doi.org/10.1093/sf/soae102",
      abstract: `We distinguish two streams of theory that dominate explanations of religious change: cohort-based cumulative decline theory, which emphasizes small and ongoing declines in individual religiosity accruing across generations; and political backlash theory, which emphasizes period- and identity-based changes due to the politicized meaning of religion. Notably, Muslim countries have largely been excluded from a recent wave of quantitative research on individual-level religious change, implicitly continuing an assumption that Islamic societies require different theoretical concepts. We deploy both theories to examine religious identity and behavior over multiple decades in Turkey, a Muslim-majority country with recent social conflict over religion. Utilizing age-period-cohort interaction models, our results suggest minimal evidence for a cohort-based process in Turkey, in contrast to that observed in Western countries. Rather, a political transformation—the politicization of religion through the rise of Turkey's AKP (Justice and Development Party) and President Erdogan—is most salient to Turkish religious change. We introduce two concepts to backlash theory—identity updating and performance signaling—to show how different dimensions of individual religiosity respond to different politicized contexts. These findings extend our understanding of religious change beyond the Western context, with further implications for theorizing political backlash and cohort-based processes.`,
      abstract_tr: `Dinsel değişimi açıklayan literatürde öne çıkan iki kuramsal yaklaşımı birbirinden ayırıyoruz: kuşaklar boyunca bireysel dindarlıkta biriken kümülatif gerilemeyi vurgulayan kuşak temelli sekülerleşme kuramı ve dinin siyasallaşan anlamı nedeniyle dönem ve kimlik eksenli değişimleri öne çıkaran siyasal tepki (political backlash) kuramı. Müslüman çoğunluklu ülkeler, bireysel düzeyde dinsel değişime odaklanan son dönem nicel araştırmalardan büyük ölçüde dışlanmıştır. Bu çalışmada her iki kuramı da din etrafında yoğun toplumsal tartışmaların yaşandığı Türkiye’de on yıllara yayılan dinsel kimlik ve pratik değişimini incelemek için kullanıyoruz. Yaş-dönem-kuşak (age-period-cohort) etkileşim modellerine dayanan bulgularımız, Batı ülkelerinin aksine Türkiye’de salt kuşak temelli bir gerileme sürecine dair sınırlı kanıt sunmaktadır. Bunun yerine dinsel değişimde belirleyici olan unsur, Adalet ve Kalkınma Partisi (AKP) ve Cumhurbaşkanı Erdoğan’ın yükselişiyle birlikte dinin siyasallaşmasıdır. Siyasal tepki kuramına “kimlik güncelleme” (identity updating) ve “performans sinyalleme” (performance signaling) kavramlarını kazandırarak bireysel dindarlığın farklı boyutlarının siyasallaşmış bağlamlara nasıl yanıt verdiğini gösteriyoruz.`
    },

    // --- FORTHCOMING ---
    {
      title: "From Fertility Rates to Social Inequalities: The Evolving Focus of Demographic Research",
      title_tr: "Doğurganlık Oranlarından Toplumsal Eşitsizliklere: Demografi Araştırmalarının Değişen Odağı",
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
      title_tr: "Sosyoloji Ağırlıklı Olarak Bir Eşitsizlik Bilimine mi Dönüşüyor? Yüzyıllık Bibliyometrik Bir Eğilimin Disiplinin Geleceği Açısından Sonuçları",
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
      title_tr: "Dinsel Milliyetçilik ve Otoriter Liderlere Güven: Ülkelerarası Bir Çalışma",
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
        "Küresel Dinsel Gelecekler Araştırma Hibesi · Pew Research Center & John Templeton Foundation"
      ]
    },
    {
      title: "Is Science a World Culture? Restricted Actorhood and Public Trust in Science",
      title_tr: "Bilim Bir Dünya Kültürü mü? Kısıtlı Aktörlük ve Bilime Duyulan Kamusal Güven",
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
        "McCourtney Demokrasi Enstitüsü Araştırma Hibesi · Penn State"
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
    subheading_tr: "Verilen Dersler",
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
        evaluationsHeading_tr: "Seçilmiş Öğrenci Değerlendirmeleri",
        evaluations: [
          "The instructor is really passionate about the subject, which highly influenced me in putting more effort into the course. There are helpful topic discussions and questions that helps in the discussion and interaction between the students. I also loved the organization of the slides the instructor put together, it helps a lot, easier to understand the textbook.",
          "The instructor always make sure that the students are free to ask questions during and after the class. Also, the instructor makes sure that everyone has their chance to speak without interruptions, even during class discussions, making sure that everyone is being respected.",
          "My instructor is very welcoming and offers everyone to have a chance to speak their mind about any of the content we learn in class.",
          "The way the professor acts and teaches is helpful and makes me feel like my opinions matter",
          "Personally, group discussions and expressing my personal opinions during class are one of the improvements I’ve gained, thanks to the welcoming environment the instructor and the peers have created."
        ],
        evaluations_tr: [
          "Öğretim görevlisi konuya gerçekten tutkuyla yaklaşıyor ve bu durum derse daha fazla emek vermemi büyük ölçüde etkiledi. Öğrenciler arasındaki tartışmayı ve etkileşimi güçlendiren yararlı konu başlıkları ve sorular yer alıyor. Ayrıca hazırladığı slaytların düzenini çok beğendim; ders kitabını anlamayı çok daha kolaylaştırıyor.",
          "Öğretim görevlisi öğrencilerin ders sırasında ve sonrasında rahatça soru sorabilmesini her zaman sağlıyor. Sınıf tartışmalarında bile herkesin sözünün kesilmeden konuşma fırsatı bulmasına ve herkese saygı gösterilmesine özen gösteriyor.",
          "Hocamız son derece kapsayıcı ve sınıfta öğrendiğimiz her içerik hakkında herkese düşüncesini ifade etme fırsatı sunuyor.",
          "Hocanın yaklaşımı ve ders anlatma biçimi çok yardımcı oluyor ve görüşlerimin önemli olduğunu hissettiriyor.",
          "Kişisel olarak grup tartışmaları ve ders sırasında kendi görüşlerimi ifade edebilmek, hocamızın ve sınıf arkadaşlarımızın oluşturduğu sıcak ortam sayesinde kazandığım en önemli gelişmelerden biri oldu."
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
    introHtml_tr: `Araştırmalarımın basındaki yansımaları ve medya söyleşilerim. Medya ve etkinlik talepleri için <a href="mailto:ienesatac@gmail.com">ienesatac@gmail.com</a> adresinden iletişime geçebilirsiniz.`,
    items: [
      {
        title: "Gen Z is the first generation in history in which men are more religious than women. Why?",
        title_tr: "Z kuşağı, tarihte erkeklerin kadınlardan daha dindar olduğu ilk kuşak. Neden? (Gen Z is the first generation in history in which men are more religious than women. Why?)",
        outlet: "The Conversation",
        date: "Jul 21, 2026",
        date_tr: "21 Tem 2026",
        format: "Mention",
        format_tr: "Medyada Yer Alma",
        articleUrl: "https://theconversation.com/gen-z-is-the-first-generation-in-history-in-which-men-are-more-religious-than-women-why-286854",
        syndicationHtml: `(republished in <a href="https://www.sbs.com.au/news/article/gen-z-first-generation-history-men-more-religious-than-women/62xmj4ufk" target="_blank" rel="noopener">SBS World News</a>, <a href="https://au.news.yahoo.com/gen-z-first-generation-history-201053229.html" target="_blank" rel="noopener">Yahoo! News</a>, and other outlets)`,
        syndicationHtml_tr: `(<a href="https://www.sbs.com.au/news/article/gen-z-first-generation-history-men-more-religious-than-women/62xmj4ufk" target="_blank" rel="noopener">SBS World News</a>, <a href="https://au.news.yahoo.com/gen-z-first-generation-history-201053229.html" target="_blank" rel="noopener">Yahoo! News</a> ve diğer mecralarda yeniden yayımlandı)`,
        noteHtml: `Cites research in <em>Social Forces</em> (2025) on religious change among young cohorts in Türkiye.`,
        noteHtml_tr: `Türkiye’de genç kuşaklar arasındaki dinsel değişimi inceleyen <em>Social Forces</em> (2025) araştırmasına atıfta bulunmaktadır.`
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
  newsHeading_tr: "Haberler ve Öne Çıkanlar",
  news: [
    {
      date: "Sep 25, 2026",
      date_tr: "25 Eyl 2026",
      text: `My article, “Health Discourse Regarding Syrian Refugees in Türkiye on X (Formerly Twitter): Longitudinal Sentiment and Stance Analysis,” has been published in the <em>Journal of Medical Internet Research</em>.`,
      text_tr: `“Health Discourse Regarding Syrian Refugees in Türkiye on X (Formerly Twitter): Longitudinal Sentiment and Stance Analysis” başlıklı makalem <em>Journal of Medical Internet Research</em> dergisinde yayımlandı.`,
      link: "https://www.jmir.org/2026/1/e93227"
    },
    {
      date: "Jul 21, 2026",
      date_tr: "21 Tem 2026",
      text: `My <em>Social Forces</em> article on religious change in Türkiye was featured in <em>The Conversation</em> (and republished in <em>SBS World News</em>, <em>Yahoo! News</em>, and other outlets).`,
      text_tr: `Türkiye’de dinsel değişim üzerine <em>Social Forces</em> dergisinde yayımlanan makalem <em>The Conversation</em>’da yer aldı (ve <em>SBS World News</em>, <em>Yahoo! News</em> ile diğer mecralarda yeniden yayımlandı).`,
      link: "https://theconversation.com/gen-z-is-the-first-generation-in-history-in-which-men-are-more-religious-than-women-why-286854"
    },
    {
      date: "Jul 16, 2026",
      date_tr: "16 Tem 2026",
      text: `My article, “Cultural Solidarity, Economic Threat: How Discrimination Influences Anti-Immigrant Attitudes,” has been published in <em>Current Sociology</em>.`,
      text_tr: `“Cultural Solidarity, Economic Threat: How Discrimination Influences Anti-Immigrant Attitudes” başlıklı makalem <em>Current Sociology</em> dergisinde yayımlandı.`,
      link: "https://journals.sagepub.com/doi/10.1177/00113921261467791"
    },
    {
      date: "May 28, 2026",
      date_tr: "28 May 2026",
      text: `My article, “What Would Jesus Fund? Christian Nationalism and Americans’ Views on Government Spending,” has been published in <em>Socius</em>.`,
      text_tr: `“What Would Jesus Fund? Christian Nationalism and Americans’ Views on Government Spending” başlıklı makalem <em>Socius</em> dergisinde yayımlandı.`,
      link: "https://journals.sagepub.com/doi/10.1177/23780231261447651"
    },
    {
      date: "May 11, 2026",
      date_tr: "11 May 2026",
      text: `I have been selected as the recipient of the Alan Booth Award for Outstanding Graduate Student Work in Sociology.`,
      text_tr: `Sosyoloji alanında üstün lisansüstü çalışmalara verilen Alan Booth Ödülü’ne layık görüldüm.`,
      link: ""
    },
    {
      date: "Mar 25, 2026",
      date_tr: "25 Mar 2026",
      text: `My article, “Moral Intuitions and Support for Immigration,” has been published in <em>Social Science Quarterly</em>.`,
      text_tr: `“Moral Intuitions and Support for Immigration” başlıklı makalem <em>Social Science Quarterly</em> dergisinde yayımlandı.`,
      link: "https://onlinelibrary.wiley.com/doi/full/10.1111/ssqu.70146"
    },
    {
      date: "Nov 12, 2025",
      date_tr: "12 Kas 2025",
      text: `My article, “The Wages of Ethnic Power: Socioeconomic Status, Group Threat, and Anti-Immigrant Attitudes in Western Europe,” has been published in the <em>International Journal of Comparative Sociology</em>.`,
      text_tr: `“The Wages of Ethnic Power: Socioeconomic Status, Group Threat, and Anti-Immigrant Attitudes in Western Europe” başlıklı makalem <em>International Journal of Comparative Sociology</em> dergisinde yayımlandı.`,
      link: "https://journals.sagepub.com/doi/full/10.1177/00207152251387940"
    },
    {
      date: "Nov 1, 2025",
      date_tr: "1 Kas 2025",
      text: `My recent paper in <em>Social Forces</em>, “Religious Rebound, Political Backlash, and the Youngest Cohort: Understanding Religious Change in Turkey,” received the 2025 Distinguished Article Award from the Society for the Scientific Study of Religion (SSSR).`,
      text_tr: `<em>Social Forces</em> dergisinde yayımlanan “Religious Rebound, Political Backlash, and the Youngest Cohort: Understanding Religious Change in Turkey” başlıklı makalem, Society for the Scientific Study of Religion (SSSR) tarafından verilen 2025 Seçkin Makale Ödülü’nü kazandı.`,
      link: "https://sssreligion.org/awards-grants/distinguished-article-award/"
    },
    {
      date: "May 12, 2025",
      date_tr: "12 May 2025",
      text: `I received the Raymond E. Lombra and Roberta Lombra Outstanding Graduate Research Award from the College of the Liberal Arts at Penn State, recognizing the best article published by a graduate student in the social sciences.`,
      text_tr: `Penn State Sosyal ve Beşeri Bilimler Fakültesi tarafından sosyal bilimler alanında bir lisansüstü öğrencinin yayımladığı en iyi makaleye verilen Raymond E. Lombra ve Roberta Lombra Üstün Lisansüstü Araştırma Ödülü’nü aldım.`,
      link: "https://doi.org/10.1093/sf/soae102"
    },
    {
      date: "May 2, 2025",
      date_tr: "2 May 2025",
      text: `My project with Jungsik Choi, “Is Science a World Culture? Threat and Public Trust in Science,” has been awarded a research grant by the McCourtney Institute for Democracy at Penn State.`,
      text_tr: `Jungsik Choi ile yürüttüğüm “Is Science a World Culture? Threat and Public Trust in Science” başlıklı projemiz, Penn State McCourtney Demokrasi Enstitüsü tarafından araştırma hibesine layık görüldü.`,
      link: "https://democracy.psu.edu/research-grant-recipients/"
    },
    {
      date: "Jul 18, 2024",
      date_tr: "18 Tem 2024",
      text: `My first academic publication, “Religious Rebound, Political Backlash, and the Youngest Cohort: Understanding Religious Change in Turkey,” has been published in <em>Social Forces</em>.`,
      text_tr: `İlk akademik yayınım olan “Religious Rebound, Political Backlash, and the Youngest Cohort: Understanding Religious Change in Turkey” başlıklı makalem <em>Social Forces</em> dergisinde yayımlandı.`,
      link: "https://academic.oup.com/sf/article-abstract/103/3/1144/7716415?login=false"
    },
    {
      date: "Jul 8, 2024",
      date_tr: "8 Tem 2024",
      text: `I appeared on Medyascope with Ruşen Çakır to discuss common misperceptions about Syrian refugees in Turkey [in Turkish].`,
      text_tr: `Türkiye’deki Suriyeli sığınmacılar hakkında doğru bilinen yanlışları konuşmak üzere Medyascope’ta Ruşen Çakır’ın yayınına konuk oldum.`,
      link: "https://medyascope.tv/2024/07/08/rusen-cakirin-konugu-enes-atac-turkiyedeki-siginmacilar-hakkinda-dogru-bilinen-yanlislar/"
    },
    {
      date: "May 27, 2024",
      date_tr: "27 May 2024",
      text: `I received the 2024 Huber-Form Sociology Master Thesis Award for my thesis, “Varieties of Group Threat: Ethnic Group Position, Individual-Level Status, and Anti-Immigrant Sentiments.”`,
      text_tr: `“Varieties of Group Threat: Ethnic Group Position, Individual-Level Status, and Anti-Immigrant Sentiments” başlıklı yüksek lisans tezimle 2024 Huber-Form Sosyoloji Yüksek Lisans Tez Ödülü’nü kazandım.`,
      link: "https://sociology.la.psu.edu/news/may-2024-good-news/"
    }
  ]
};
