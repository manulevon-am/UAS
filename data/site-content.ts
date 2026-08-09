import type { Locale } from "@/lib/i18n";
import { getCanonicalUrl } from "@/lib/site";

type LocalizedText = Record<Locale, string>;

type RouteContent = {
  title: string;
  description: string;
};

export type StaticRoute =
  "home" | "structure" | "cec" | "documents" | "news" | "join";

export type MandateBlock = {
  id: string;
  title: LocalizedText;
  seatsTotal: number;
  seatsOccupied: number;
  candidates: number;
  description: LocalizedText;
  marker: {
    x: number;
    y: number;
  };
  subRegions?: {
    label: LocalizedText;
    seats: number;
  }[];
};

export type SenateBody = {
  title: LocalizedText;
  subtitle: LocalizedText;
  members: number;
  description: LocalizedText;
};

export type PersonCard = {
  id: string;
  name: string;
  regionId?: string;
  institutionId?: string;
  distributionSectionId?: string;
  country: string;
  city: string;
  status: "mandate_holder" | "candidate";
  role: string;
  votesFor?: number;
  votesAgainst?: number;
  photo?: string;
  socialUrl?: string;
  email?: string;
  phone?: string;
  bio: string;
  biography?: string;
};

export type DocumentCard = {
  id: string;
  title: LocalizedText;
  category: LocalizedText;
  language: string;
  description: LocalizedText;
  fileUrl: string;
  sourceUrl?: string;
};

const locTranslations: Record<
  string,
  Partial<Pick<LocalizedText, "en" | "hy">>
> = {
  "Международная институциональная платформа": {
    en: "International institutional platform",
    hy: "Միջազգային ինստիտուցիոնալ հարթակ",
  },
  "Всеармянский сенат (UAS) — это международная общественно-политическая организация, созданная на выборной основе. Она объединяет представителей армянской диаспоры (Спюрка) и самой Армении.":
    {
      en: "The United Armenian Senate (UAS) is an international public and political organization formed on an elected basis. It brings together representatives of the Armenian diaspora (Spyurk) and Armenia itself.",
      hy: "Համահայկական Սենատը (UAS) ընտրական հիմքով ձևավորված միջազգային հասարակական-քաղաքական կազմակերպություն է։ Այն միավորում է հայկական սփյուռքի (Սփյուռք) և Հայաստանի ներկայացուցիչներին։",
    },
  "Будучи экспертно-аналитической и координационной платформой, Сенат не занимается законотворчеством в классическом понимании, а фокусируется на решении специфических стратегических задач.":
    {
      en: "As an expert, analytical, and coordination platform, the Senate does not engage in lawmaking in the classical sense; it focuses on specific strategic tasks.",
      hy: "Որպես փորձագիտական, վերլուծական և համակարգող հարթակ՝ Սենատը դասական իմաստով օրենսդրությամբ չի զբաղվում, այլ կենտրոնանում է հատուկ ռազմավարական խնդիրների լուծման վրա։",
    },
  ЦИК: {
    en: "CEC",
    hy: "ԿԸՀ",
  },
  "Центральная координация процедур, отбора и внутренней организации.": {
    en: "Central coordination of procedures, selection, and internal organization.",
    hy: "Ընթացակարգերի, ընտրության և ներքին կազմակերպման կենտրոնական համակարգում։",
  },
  "501 сенатский мандат": {
    en: "501 Senate mandates",
    hy: "501 սենատական մանդատ",
  },
  "Представительная база UAS, распределённая по международным блокам. В их число входят 12 пожизненных сенаторов.":
    {
      en: "The representative base of UAS, distributed across international blocks. It includes 12 lifetime senators.",
      hy: "UAS-ի ներկայացուցչական հիմքը՝ բաշխված միջազգային բլոկների միջև։ Դրա կազմում են նաև 12 ցմահ սենատորներ։",
    },
  "Совет старейшин": {
    en: "Council of Elders",
    hy: "Ավագների խորհուրդ",
  },
  "Консультативное и стратегическое звено институциональной преемственности.": {
    en: "An advisory and strategic link of institutional continuity.",
    hy: "Ինստիտուցիոնալ շարունակականության խորհրդատվական և ռազմավարական օղակ։",
  },
  "Структурные органы": {
    en: "Structural bodies",
    hy: "Կառուցվածքային մարմիններ",
  },
  "Комиссии, аналитические центры и рабочие направления Сената.": {
    en: "Commissions, analytical centers, and working areas of the Senate.",
    hy: "Սենատի հանձնաժողովներ, վերլուծական կենտրոններ և աշխատանքային ուղղություններ։",
  },
  "Миссия и функции": {
    en: "Mission and functions",
    hy: "Առաքելություն և գործառույթներ",
  },
  "Консолидация потенциала диаспоры и Армении": {
    en: "Consolidating the potential of the diaspora and Armenia",
    hy: "Սփյուռքի և Հայաստանի ներուժի համախմբում",
  },
  "Сенаторы координируют взаимодействие между крупными предпринимателями, учеными и общественными деятелями, проживающими за рубежом, а также выстраивают диалог с государственными институтами стран их проживания.":
    {
      en: "Senators coordinate cooperation among major entrepreneurs, scientists, and public figures living abroad, and build dialogue with state institutions in their countries of residence.",
      hy: "Սենատորները համակարգում են արտերկրում բնակվող խոշոր գործարարների, գիտնականների և հասարակական գործիչների համագործակցությունը, ինչպես նաև երկխոսություն են կառուցում իրենց բնակության երկրների պետական կառույցների հետ։",
    },
  "Защита национальных и геополитических интересов": {
    en: "Protecting national and geopolitical interests",
    hy: "Ազգային և աշխարհաքաղաքական շահերի պաշտպանություն",
  },
  "Организация регулярно выступает с заявлениями и продвигает интересы армянства на международной арене. Это включает в себя отстаивание прав армянского народа на основе Севрского мирного договора, вопросы репараций, защиты суверенитета, безопасности границ и сохранения национальной идентичности.":
    {
      en: "The organization regularly issues statements and advances Armenian interests internationally. This includes defending the rights of the Armenian people on the basis of the Treaty of Sèvres, as well as issues of reparations, sovereignty, border security, and preservation of national identity.",
      hy: "Կազմակերպությունը պարբերաբար հանդես է գալիս հայտարարություններով և միջազգային հարթակում առաջ է մղում հայության շահերը։ Սա ներառում է Սևրի հաշտության պայմանագրի հիման վրա հայ ժողովրդի իրավունքների պաշտպանությունը, փոխհատուցումների, ինքնիշխանության պաշտպանության, սահմանների անվտանգության և ազգային ինքնության պահպանման հարցերը։",
    },
  "Обеспечение экономической и энергетической безопасности": {
    en: "Ensuring economic and energy security",
    hy: "Տնտեսական և էներգետիկ անվտանգության ապահովում",
  },
  "Сенаторы осуществляют мониторинг рисков, связанных со стратегическими активами Армении (крупными инфраструктурными и энергетическими объектами), и противодействуют попыткам их внешнего или недружественного поглощения.":
    {
      en: "Senators monitor risks related to Armenia's strategic assets, including major infrastructure and energy facilities, and counter attempts at external or hostile takeover.",
      hy: "Սենատորները հետևում են Հայաստանի ռազմավարական ակտիվների՝ խոշոր ենթակառուցվածքային և էներգետիկ օբյեկտների հետ կապված ռիսկերին և հակազդում դրանց արտաքին կամ ոչ բարեկամական յուրացման փորձերին։",
    },
  "Взаимодействие с Правительством Западной Армении в изгнании": {
    en: "Cooperation with the Government of Western Armenia in exile",
    hy: "Համագործակցություն արտաքսման մեջ գտնվող Արևմտյան Հայաստանի կառավարության հետ",
  },
  "Всеармянский сенат тесно сотрудничает со структурами, поднимающими вопросы защиты прав армянского населения Западной Армении, международного признания Геноцида и сохранения культурно-исторического наследия.":
    {
      en: "The United Armenian Senate works closely with structures that raise issues of protecting the rights of the Armenian population of Western Armenia, international recognition of the Genocide, and preservation of cultural and historical heritage.",
      hy: "Համահայկական Սենատը սերտորեն համագործակցում է այն կառույցների հետ, որոնք բարձրացնում են Արևմտյան Հայաստանի հայ բնակչության իրավունքների պաշտպանության, Ցեղասպանության միջազգային ճանաչման և մշակութային-պատմական ժառանգության պահպանման հարցերը։",
    },
  "Инвестиционное кураторство и фондовая деятельность": {
    en: "Investment stewardship and fund activity",
    hy: "Ներդրումային համակարգում և հիմնադրամային գործունեություն",
  },
  "Одной из ключевых практических задач является создание специализированного фонда. Его деятельность направлена на реализацию положений Севрского мирного договора, международное признание правопреемственности Первой Республики Армения и продвижение вопроса о репарациях.":
    {
      en: "One of the key practical tasks is to establish a specialized fund. Its work is aimed at implementing the provisions of the Treaty of Sèvres, securing international recognition of the succession of the First Republic of Armenia, and advancing the issue of reparations.",
      hy: "Գործնական առանցքային խնդիրներից մեկը մասնագիտացված հիմնադրամի ստեղծումն է։ Դրա գործունեությունն ուղղված է Սևրի հաշտության պայմանագրի դրույթների իրականացմանը, Հայաստանի Առաջին Հանրապետության իրավահաջորդության միջազգային ճանաչմանը և փոխհատուցումների հարցի առաջմղմանը։",
    },
  "Структура мандатов Сената": {
    en: "Senate mandate structure",
    hy: "Սենատի մանդատների կառուցվածք",
  },
  "501 мандат распределяется между региональными блоками. В каждом блоке отображается общее количество мест, занятые мандаты, кандидаты и свободные места.":
    {
      en: "501 mandates are distributed among regional blocks. Each block shows the total number of seats, occupied mandates, candidates, and vacant seats.",
      hy: "501 մանդատները բաշխված են տարածաշրջանային բլոկների միջև։ Յուրաքանչյուր բլոկում ցուցադրվում են տեղերի ընդհանուր քանակը, զբաղեցված մանդատները, թեկնածուները և ազատ տեղերը։",
    },
  "Институциональные квоты": {
    en: "Institutional quotas",
    hy: "Ինստիտուցիոնալ քվոտաներ",
  },
  "Отдельные мандаты могут быть закреплены за церковными, общественными и союзными структурами.":
    {
      en: "Separate mandates may be reserved for church, public, and allied structures.",
      hy: "Առանձին մանդատներ կարող են ամրագրվել եկեղեցական, հասարակական և դաշնակից կառույցների համար։",
    },
  "Структурные органы Сената": {
    en: "Senate structural bodies",
    hy: "Սենատի կառուցվածքային մարմիններ",
  },
  "Рабочие органы Сената отвечают за ключевые направления общественной, правовой, аналитической, культурной и организационной деятельности.":
    {
      en: "The Senate's working bodies are responsible for key areas of public, legal, analytical, cultural, and organizational activity.",
      hy: "Սենատի աշխատանքային մարմինները պատասխանատու են հասարակական, իրավական, վերլուծական, մշակութային և կազմակերպական գործունեության հիմնական ուղղությունների համար։",
    },
  "Главные избирательные комиссии Сената": {
    en: "Main Senate election commissions",
    hy: "Սենատի գլխավոր ընտրական հանձնաժողովներ",
  },
  "Республика Армения": {
    en: "Republic of Armenia",
    hy: "Հայաստանի Հանրապետություն",
  },
  "Основная комиссия в Ереване": {
    en: "Main commission in Yerevan",
    hy: "Գլխավոր հանձնաժողով Երևանում",
  },
  "Российская Федерация": {
    en: "Russian Federation",
    hy: "Ռուսաստանի Դաշնություն",
  },
  "Территориальная комиссия в Москве": {
    en: "Territorial commission in Moscow",
    hy: "Տարածքային հանձնաժողով Մոսկվայում",
  },
  "Соединённые Штаты Америки": {
    en: "United States of America",
    hy: "Ամերիկայի Միացյալ Նահանգներ",
  },
  "Территориальная комиссия в Лос-Анджелесе": {
    en: "Territorial commission in Los Angeles",
    hy: "Տարածքային հանձնաժողով Լոս Անջելեսում",
  },
  "Европейский Союз": {
    en: "European Union",
    hy: "Եվրոպական միություն",
  },
  "Территориальная комиссия в Берлине, Германия": {
    en: "Territorial commission in Berlin, Germany",
    hy: "Տարածքային հանձնաժողով Բեռլինում, Գերմանիա",
  },
  "Как стать сенатором": {
    en: "How to become a senator",
    hy: "Ինչպես դառնալ սենատոր",
  },
  "Кандидатами могут стать армяне, достигшие 35-летнего возраста и обладающие определенным общественным авторитетом, независимо от места их жительства. Участники Шестого Всеармянского форума «Армения-Диаспора» имеют право выдвигать свои кандидатуры.":
    {
      en: "Armenians who have reached the age of 35 and have a certain public standing may become candidates, regardless of where they live. Participants of the Sixth Armenia-Diaspora Pan-Armenian Forum have the right to nominate themselves.",
      hy: "Թեկնածու կարող են դառնալ 35 տարին լրացած և որոշակի հասարակական հեղինակություն ունեցող հայերը՝ անկախ բնակության վայրից։ «Հայաստան-Սփյուռք» վեցերորդ համահայկական համաժողովի մասնակիցներն ունեն իրենց թեկնածությունն առաջադրելու իրավունք։",
    },
  Самовыдвижение: {
    en: "Self-nomination",
    hy: "Ինքնաառաջադրում",
  },
  "Под гарантии трёх граждан": {
    en: "With guarantees from three citizens",
    hy: "Երեք քաղաքացու երաշխավորությամբ",
  },
  "От армянской организации": {
    en: "From an Armenian organization",
    hy: "Հայկական կազմակերպության կողմից",
  },
  "Каждый кандидат обязан самостоятельно организовать собственную избирательную кампанию и обеспечить себе на выборах не менее 501 голоса.":
    {
      en: "Each candidate must independently organize their own election campaign and secure at least 501 votes in the election.",
      hy: "Յուրաքանչյուր թեկնածու պարտավոր է ինքնուրույն կազմակերպել իր ընտրարշավը և ընտրություններում ապահովել առնվազն 501 ձայն։",
    },
  "12 пожизненных сенаторов": {
    en: "12 lifetime senators",
    hy: "12 ցմահ սենատորներ",
  },
  "Постоянный почётный состав Сената. Двенадцать пожизненных сенаторов входят в число 501 мандата.":
    {
      en: "The permanent honorary composition of the Senate. Twelve lifetime senators are included among the 501 mandates.",
      hy: "Սենատի մշտական պատվավոր կազմը։ Տասներկու ցմահ սենատորները ներառված են 501 մանդատների կազմում։",
    },
  "Международные институты и правовые стандарты": {
    en: "International institutions and legal standards",
    hy: "Միջազգային ինստիտուտներ և իրավական չափանիշներ",
  },
  "Деятельность Избирательной комиссии и процедура формирования Сената строго регламентированы международными нормами.":
    {
      en: "The activity of the Election Commission and the procedure for forming the Senate are strictly regulated by international norms.",
      hy: "Ընտրական հանձնաժողովի գործունեությունը և Սենատի ձևավորման ընթացակարգը խստորեն կարգավորվում են միջազգային նորմերով։",
    },
  "Совет Европы": {
    en: "Council of Europe",
    hy: "Եվրոպայի խորհուրդ",
  },
  "Методология и правила проведения голосования опираются на официальное руководство: «Применение международных избирательных стандартов. Справочник Совета Европы для организаций гражданского общества» (Council of Europe, Strasbourg, F-67075).":
    {
      en: "The voting methodology and rules are based on the official guide: Applying International Electoral Standards. Council of Europe Handbook for Civil Society Organizations (Council of Europe, Strasbourg, F-67075).",
      hy: "Քվեարկության մեթոդաբանությունն ու կանոնները հիմնված են պաշտոնական ուղեցույցի վրա՝ «Միջազգային ընտրական չափանիշների կիրառում. Եվրոպայի խորհրդի ձեռնարկ քաղաքացիական հասարակության կազմակերպությունների համար» (Council of Europe, Strasbourg, F-67075)։",
    },
  "Принципы гуманитарного права": {
    en: "Principles of humanitarian law",
    hy: "Հումանիտար իրավունքի սկզբունքներ",
  },
  "Комиссия обеспечивает защиту прав и равный доступ к голосованию для всех участников, независимо от внешних кризисных факторов.":
    {
      en: "The Commission ensures protection of rights and equal access to voting for all participants, regardless of external crisis factors.",
      hy: "Հանձնաժողովն ապահովում է բոլոր մասնակիցների իրավունքների պաշտպանությունն ու քվեարկության հավասար հասանելիությունը՝ անկախ արտաքին ճգնաժամային գործոններից։",
    },
  "Историко-правовые ориентиры": {
    en: "Historical and legal reference points",
    hy: "Պատմաիրավական ուղենիշներ",
  },
  "Арбитражное решение Вудро Вильсона": {
    en: "Woodrow Wilson's Arbitral Award",
    hy: "Վուդրո Վիլսոնի իրավարար վճիռը",
  },
  "22 ноября 1920 года президент США Вудро Вильсон вынес арбитражное решение об определении границы между Арменией и Турцией в рамках полномочий, предусмотренных статьёй 89 Севрского договора. Для Всеармянского Сената это решение является одним из ключевых историко-правовых ориентиров и основой работы по изучению, сохранению и международному представлению исторических прав и интересов армянского народа.":
    {
      en: "On November 22, 1920, U.S. President Woodrow Wilson issued an arbitral award defining the border between Armenia and Turkey under the authority provided by Article 89 of the Treaty of Sèvres. For the United Armenian Senate, this decision is one of the key historical and legal reference points and a basis for studying, preserving, and internationally presenting the historical rights and interests of the Armenian people.",
      hy: "1920 թվականի նոյեմբերի 22-ին ԱՄՆ նախագահ Վուդրո Վիլսոնը Սևրի պայմանագրի 89-րդ հոդվածով նախատեսված լիազորությունների շրջանակում կայացրեց Հայաստանի և Թուրքիայի միջև սահմանի որոշման իրավարար վճիռը։ Համահայկական Սենատի համար այս որոշումը պատմաիրավական առանցքային ուղենիշներից է և հիմք է հայ ժողովրդի պատմական իրավունքների ու շահերի ուսումնասիրման, պահպանման և միջազգային ներկայացման աշխատանքի համար։",
    },
  "Комиссия мировоззрения": {
    en: "Worldview Commission",
    hy: "Աշխարհայացքի հանձնաժողով",
  },
  "Комиссия имени Маштоца": {
    en: "Mashtots Commission",
    hy: "Մաշտոցի անվան հանձնաժողով",
  },
  "Вопросы ценностей, мировоззрения и смысловой основы.": {
    en: "Issues of values, worldview, and the conceptual foundation.",
    hy: "Արժեքների, աշխարհայացքի և իմաստային հիմքի հարցեր։",
  },
  "Комиссия истории": {
    en: "History Commission",
    hy: "Պատմության հանձնաժողով",
  },
  "Комиссия имени Хоренаци": {
    en: "Khorenatsi Commission",
    hy: "Խորենացու անվան հանձնաժողով",
  },
  "История, историография и историческая преемственность.": {
    en: "History, historiography, and historical continuity.",
    hy: "Պատմություն, պատմագրություն և պատմական շարունակականություն։",
  },
  "Комиссия естественных наук": {
    en: "Natural Sciences Commission",
    hy: "Բնական գիտությունների հանձնաժողով",
  },
  "Комиссия имени Ширакаци": {
    en: "Shirakatsi Commission",
    hy: "Շիրակացու անվան հանձնաժողով",
  },
  "Научная и образовательная повестка.": {
    en: "Scientific and educational agenda.",
    hy: "Գիտական և կրթական օրակարգ։",
  },
  "Комиссия политической подготовки": {
    en: "Political Training Commission",
    hy: "Քաղաքական պատրաստության հանձնաժողով",
  },
  "Комиссия имени Нжде": {
    en: "Nzhdeh Commission",
    hy: "Նժդեհի անվան հանձնաժողով",
  },
  "Подготовка и представление общественно-политических деятелей.": {
    en: "Training and presentation of public and political figures.",
    hy: "Հասարակական-քաղաքական գործիչների պատրաստում և ներկայացում։",
  },
  "Научно-технологическая комиссия": {
    en: "Scientific and Technological Commission",
    hy: "Գիտատեխնոլոգիական հանձնաժողով",
  },
  "Технологическое направление": {
    en: "Technology track",
    hy: "Տեխնոլոգիական ուղղություն",
  },
  "Научные, технологические и инновационные инициативы.": {
    en: "Scientific, technological, and innovation initiatives.",
    hy: "Գիտական, տեխնոլոգիական և նորարարական նախաձեռնություններ։",
  },
  "Комиссия спорта и здоровья": {
    en: "Sports and Health Commission",
    hy: "Սպորտի և առողջության հանձնաժողով",
  },
  "Путь Айка": {
    en: "Hayk's Path",
    hy: "Հայկի ուղին",
  },
  "Физическое развитие, спорт и здоровье.": {
    en: "Physical development, sports, and health.",
    hy: "Ֆիզիկական զարգացում, սպորտ և առողջություն։",
  },
  "Правовая комиссия": {
    en: "Legal Commission",
    hy: "Իրավական հանձնաժողով",
  },
  "Комиссия имени Гоша": {
    en: "Gosh Commission",
    hy: "Գոշի անվան հանձնաժողով",
  },
  "Правосознание, законодательство и правовая работа.": {
    en: "Legal awareness, legislation, and legal work.",
    hy: "Իրավագիտակցություն, օրենսդրություն և իրավական աշխատանք։",
  },
  "Комиссия организации общин": {
    en: "Community Organization Commission",
    hy: "Համայնքների կազմակերպման հանձնաժողով",
  },
  "Общинная координация": {
    en: "Community coordination",
    hy: "Համայնքային համակարգում",
  },
  "Организационная система армянских общин.": {
    en: "The organizational system of Armenian communities.",
    hy: "Հայկական համայնքների կազմակերպական համակարգը։",
  },
  "Информационно-аналитический центр": {
    en: "Information and Analytical Center",
    hy: "Տեղեկատվական-վերլուծական կենտրոն",
  },
  "Аналитическое направление": {
    en: "Analytical track",
    hy: "Վերլուծական ուղղություն",
  },
  "Аналитика, мониторинг и информационная работа.": {
    en: "Analytics, monitoring, and information work.",
    hy: "Վերլուծություն, մշտադիտարկում և տեղեկատվական աշխատանք։",
  },
  "Комиссия информационной системы": {
    en: "Information System Commission",
    hy: "Տեղեկատվական համակարգի հանձնաժողով",
  },
  "Медиа и издательская система": {
    en: "Media and publishing system",
    hy: "Մեդիա և հրատարակչական համակարգ",
  },
  "Медиа, публикации и координация информационных каналов.": {
    en: "Media, publications, and coordination of information channels.",
    hy: "Մեդիա, հրապարակումներ և տեղեկատվական ալիքների համակարգում։",
  },
  "Концепция организации Всеармянского Сената": {
    en: "Concept for organizing the United Armenian Senate",
    hy: "Համահայկական Սենատի կազմակերպման հայեցակարգ",
  },
  "Основной документ": {
    en: "Core document",
    hy: "Հիմնական փաստաթուղթ",
  },
  "Концепция Сената: цель, структура, функции, распределение мандатов и порядок формирования.":
    {
      en: "The Senate concept: purpose, structure, functions, mandate distribution, and formation procedure.",
      hy: "Սենատի հայեցակարգը՝ նպատակը, կառուցվածքը, գործառույթները, մանդատների բաշխումը և ձևավորման կարգը։",
    },
  "Декларация. Руководство по работе Сената": {
    en: "Declaration. Senate Operating Guide",
    hy: "Հռչակագիր։ Սենատի աշխատանքի ուղեցույց",
  },
  "Рабочий документ": {
    en: "Working document",
    hy: "Աշխատանքային փաստաթուղթ",
  },
  "Декларация и руководство по работе Сената, опубликованные в исходных материалах.":
    {
      en: "The declaration and Senate operating guide published in the source materials.",
      hy: "Սկզբնաղբյուր նյութերում հրապարակված Սենատի հռչակագիրն ու աշխատանքային ուղեցույցը։",
    },
  "Подача заявки": {
    en: "Application submission",
    hy: "Հայտի ներկայացում",
  },
  "Присоединиться к United Armenian Senate": {
    en: "Join the United Armenian Senate",
    hy: "Միանալ United Armenian Senate-ին",
  },
  "Заполните форму, если хотите стать сенатором, кандидатом, представлять организацию, стать волонтёром или связаться с Сенатом.":
    {
      en: "Fill out the form if you want to become a senator, become a candidate, represent an organization, volunteer, or contact the Senate.",
      hy: "Լրացրեք ձևը, եթե ցանկանում եք դառնալ սենատոր, թեկնածու, ներկայացնել կազմակերպություն, դառնալ կամավոր կամ կապ հաստատել Սենատի հետ։",
    },
  "Отправить заявку": {
    en: "Submit application",
    hy: "Ուղարկել հայտ",
  },
  "Заявка отправлена. Представитель Сената свяжется с вами.": {
    en: "The application has been sent. A Senate representative will contact you.",
    hy: "Հայտն ուղարկված է։ Սենատի ներկայացուցիչը կկապվի ձեզ հետ։",
  },
  Имя: {
    en: "First name",
    hy: "Անուն",
  },
  Фамилия: {
    en: "Last name",
    hy: "Ազգանուն",
  },
  Страна: {
    en: "Country",
    hy: "Երկիր",
  },
  Город: {
    en: "City",
    hy: "Քաղաք",
  },
  Телефон: {
    en: "Phone",
    hy: "Հեռախոս",
  },
  "Тип заявки": {
    en: "Application type",
    hy: "Հայտի տեսակ",
  },
  "Регион или институциональный блок": {
    en: "Region or institutional block",
    hy: "Տարածաշրջան կամ ինստիտուցիոնալ բլոկ",
  },
  "Организация, если есть": {
    en: "Organization, if any",
    hy: "Կազմակերպություն, եթե կա",
  },
  "Опыт / компетенции": {
    en: "Experience / competencies",
    hy: "Փորձ / կարողություններ",
  },
  Сообщение: {
    en: "Message",
    hy: "Հաղորդագրություն",
  },
  "Хочу стать сенатором": {
    en: "I want to become a senator",
    hy: "Ցանկանում եմ դառնալ սենատոր",
  },
  "Хочу стать кандидатом": {
    en: "I want to become a candidate",
    hy: "Ցանկանում եմ դառնալ թեկնածու",
  },
  "Представляю организацию": {
    en: "I represent an organization",
    hy: "Ներկայացնում եմ կազմակերպություն",
  },
  "Хочу стать волонтёром": {
    en: "I want to volunteer",
    hy: "Ցանկանում եմ դառնալ կամավոր",
  },
  "Хочу связаться с Сенатом": {
    en: "I want to contact the Senate",
    hy: "Ցանկանում եմ կապվել Սենատի հետ",
  },
  "United Armenian Senate — светлая и понятная институциональная платформа для координации армянских общин, мандатов и участия в работе Сената.":
    {
      en: "United Armenian Senate is a clear and accessible institutional platform for coordinating Armenian communities, mandates, and participation in Senate work.",
      hy: "United Armenian Senate-ը պարզ և հասկանալի ինստիտուցիոնալ հարթակ է հայկական համայնքների, մանդատների և Սենատի աշխատանքին մասնակցության համակարգման համար։",
    },
  Контакты: {
    en: "Contacts",
    hy: "Կոնտակտներ",
  },
  "Структура мандатов": {
    en: "Mandate structure",
    hy: "Մանդատների կառուցվածք",
  },
  "501 мандат и институциональная архитектура Сената": {
    en: "501 mandates and the Senate's institutional architecture",
    hy: "501 մանդատ և Սենատի ինստիտուցիոնալ ճարտարապետություն",
  },
  "На этой странице показаны региональные блоки, институциональные квоты, свободные места и структурные органы Всеармянского Сената.":
    {
      en: "This page shows the regional blocks, institutional quotas, vacant seats, and structural bodies of the United Armenian Senate.",
      hy: "Այս էջում ներկայացված են Համահայկական Սենատի տարածաշրջանային բլոկները, ինստիտուցիոնալ քվոտաները, ազատ տեղերը և կառուցվածքային մարմինները։",
    },
  "Избирательный процесс": {
    en: "Electoral process",
    hy: "Ընտրական գործընթաց",
  },
  "Центральная избирательная комиссия": {
    en: "Central Election Commission",
    hy: "Կենտրոնական ընտրական հանձնաժողով",
  },
  "Единая система ЦИК полностью управляет процессом формирования Сената: от проведения онлайн-выборов и распределения 501 мандата до правовой поддержки избранных сенаторов.":
    {
      en: "The unified CEC system fully manages the Senate formation process: from online elections and distribution of 501 mandates to legal support for elected senators.",
      hy: "ԿԸՀ միասնական համակարգը ամբողջությամբ կառավարում է Սենատի ձևավորման գործընթացը՝ առցանց ընտրություններից և 501 մանդատների բաշխումից մինչև ընտրված սենատորների իրավական աջակցությունը։",
    },
  "Как проходят выборы": {
    en: "How elections are held",
    hy: "Ինչպես են անցկացվում ընտրությունները",
  },
  "Процесс выстроен в три последовательных этапа — от безопасного онлайн-голосования до юридического сопровождения сенаторов.":
    {
      en: "The process is built in three consecutive stages, from secure online voting to legal support for senators.",
      hy: "Գործընթացը կառուցված է երեք հաջորդական փուլերով՝ անվտանգ առցանց քվեարկությունից մինչև սենատորների իրավական ուղեկցում։",
    },
  "Онлайн-выборы": {
    en: "Online elections",
    hy: "Առցանց ընտրություններ",
  },
  "ЦИК организует безопасное дистанционное голосование, обеспечивает кибербезопасность и доступ для избирателей из любой точки мира.":
    {
      en: "The CEC organizes secure remote voting, ensures cybersecurity, and provides access for voters from anywhere in the world.",
      hy: "ԿԸՀ-ն կազմակերպում է անվտանգ հեռավար քվեարկություն, ապահովում է կիբերանվտանգություն և հասանելիություն աշխարհի ցանկացած կետից ընտրողների համար։",
    },
  "Распределение мандатов": {
    en: "Mandate distribution",
    hy: "Մանդատների բաշխում",
  },
  "Проводит прозрачный подсчёт голосов, верифицирует результаты и закрепляет 501 мандат за региональными представителями.":
    {
      en: "It conducts transparent vote counting, verifies results, and assigns 501 mandates to regional representatives.",
      hy: "Այն իրականացնում է ձայների թափանցիկ հաշվարկ, ստուգում արդյունքները և 501 մանդատները ամրագրում տարածաշրջանային ներկայացուցիչներին։",
    },
  "Правовая поддержка": {
    en: "Legal support",
    hy: "Իրավական աջակցություն",
  },
  "Обеспечивает юридическое сопровождение, помогает сенаторам войти в курс дела и координирует их дальнейшую правовую деятельность.":
    {
      en: "It provides legal support, helps senators get oriented, and coordinates their further legal activity.",
      hy: "Այն ապահովում է իրավական ուղեկցում, օգնում սենատորներին ծանոթանալ գործին և համակարգում նրանց հետագա իրավական գործունեությունը։",
    },
  "Общая информация и легитимность": {
    en: "General information and legitimacy",
    hy: "Ընդհանուր տեղեկություններ և լեգիտիմություն",
  },
  "Ключевые параметры избирательного процесса Всеармянского сената.": {
    en: "Key parameters of the United Armenian Senate electoral process.",
    hy: "Համահայկական Սենատի ընտրական գործընթացի հիմնական պարամետրերը։",
  },
  "Формат выборов": {
    en: "Election format",
    hy: "Ընտրությունների ձևաչափ",
  },
  Онлайн: {
    en: "Online",
    hy: "Առցանց",
  },
  "Голосование проводится дистанционно, в режиме онлайн.": {
    en: "Voting is conducted remotely, online.",
    hy: "Քվեարկությունն անցկացվում է հեռավար՝ առցանց ձևաչափով։",
  },
  "Избирателей со всего мира": {
    en: "Voters worldwide",
    hy: "Ընտրողներ ամբողջ աշխարհից",
  },
  "Ожидаемая явка призвана обеспечить легитимность выборов.": {
    en: "The expected turnout is intended to ensure the legitimacy of the elections.",
    hy: "Սպասվող մասնակցությունը նպատակ ունի ապահովելու ընտրությունների լեգիտիմությունը։",
  },
  Сенатор: {
    en: "Senator",
    hy: "Սենատոր",
  },
  "Общее число мандатов не может быть менее 499 и более 501. Выборы завершаются, когда состав полностью укомплектован.":
    {
      en: "The total number of mandates cannot be fewer than 499 or more than 501. The elections conclude when the composition is fully filled.",
      hy: "Մանդատների ընդհանուր թիվը չի կարող լինել 499-ից պակաս և 501-ից ավելի։ Ընտրություններն ավարտվում են, երբ կազմը լիովին համալրված է։",
    },
  "Срок полномочий": {
    en: "Term of office",
    hy: "Լիազորությունների ժամկետ",
  },
  "5 лет": {
    en: "5 years",
    hy: "5 տարի",
  },
  "На такой срок избираются сенаторы (кроме пожизненных).": {
    en: "Senators are elected for this term, except for lifetime senators.",
    hy: "Այս ժամկետով են ընտրվում սենատորները՝ բացառությամբ ցմահ սենատորների։",
  },
  "Правовая база": {
    en: "Legal basis",
    hy: "Իրավական հիմք",
  },
  "Выборы основаны на справочнике Совета Европы «Применение международных избирательных стандартов» (2016).":
    {
      en: "The elections are based on the Council of Europe handbook Applying International Electoral Standards (2016).",
      hy: "Ընտրությունները հիմնված են Եվրոպայի խորհրդի «Միջազգային ընտրական չափանիշների կիրառում» ձեռնարկի վրա (2016)։",
    },
  "Структура комиссий": {
    en: "Commission structure",
    hy: "Հանձնաժողովների կառուցվածք",
  },
  "Систему координируют штаб-квартира и четыре территориальных центра. Контроль за процессом выборов берёт на себя ЦИК в США (Лос-Анджелес).":
    {
      en: "The system is coordinated by the headquarters and four territorial centers. The CEC in the United States (Los Angeles) oversees the election process.",
      hy: "Համակարգը համակարգում են շտաբ-կայանը և չորս տարածքային կենտրոնները։ Ընտրական գործընթացի վերահսկողությունը ստանձնում է ԱՄՆ-ի ԿԸՀ-ն (Լոս Անջելես)։",
    },
  "Штаб-квартира": {
    en: "Headquarters",
    hy: "Շտաբ-կայան",
  },
  "Берлин, Германия": {
    en: "Berlin, Germany",
    hy: "Բեռլին, Գերմանիա",
  },
  "Арам Мкртчян": {
    en: "Aram Mkrtchyan",
    hy: "Արամ Մկրտչյան",
  },
  "Ереван, Армения": {
    en: "Yerevan, Armenia",
    hy: "Երևան, Հայաստան",
  },
  "Ашот Саркисян": {
    en: "Ashot Sargsyan",
    hy: "Աշոտ Սարգսյան",
  },
  "Москва, Россия": {
    en: "Moscow, Russia",
    hy: "Մոսկվա, Ռուսաստան",
  },
  "Арсен Абраамян": {
    en: "Arsen Abrahamyan",
    hy: "Արսեն Աբրահամյան",
  },
  "Лос-Анджелес, США": {
    en: "Los Angeles, USA",
    hy: "Լոս Անջելես, ԱՄՆ",
  },
  "Ваге Месропян": {
    en: "Vahe Mesropyan",
    hy: "Վահե Մեսրոպյան",
  },
  "Вена, ЕС": {
    en: "Vienna, EU",
    hy: "Վիեննա, ԵՄ",
  },
  "Геворг Григорян": {
    en: "Gevorg Grigoryan",
    hy: "Գևորգ Գրիգորյան",
  },
  "Международно-правовая основа": {
    en: "International legal basis",
    hy: "Միջազգային իրավական հիմք",
  },
  "Деятельность Комиссии и процедура формирования Сената регламентированы международными нормами.":
    {
      en: "The Commission's activity and the procedure for forming the Senate are regulated by international norms.",
      hy: "Հանձնաժողովի գործունեությունը և Սենատի ձևավորման ընթացակարգը կարգավորվում են միջազգային նորմերով։",
    },
  "Методология и правила голосования опираются на справочник Совета Европы «Применение международных избирательных стандартов» (Council of Europe, Strasbourg, F-67075).":
    {
      en: "The voting methodology and rules are based on the Council of Europe handbook Applying International Electoral Standards (Council of Europe, Strasbourg, F-67075).",
      hy: "Քվեարկության մեթոդաբանությունն ու կանոնները հիմնված են Եվրոպայի խորհրդի «Միջազգային ընտրական չափանիշների կիրառում» ձեռնարկի վրա (Council of Europe, Strasbourg, F-67075)։",
    },
  "Комиссия руководствуется принципами международного гуманитарного права, обеспечивая защиту прав и равный доступ к голосованию для всех участников.":
    {
      en: "The Commission is guided by the principles of international humanitarian law, ensuring protection of rights and equal access to voting for all participants.",
      hy: "Հանձնաժողովն առաջնորդվում է միջազգային հումանիտար իրավունքի սկզբունքներով՝ ապահովելով բոլոր մասնակիցների իրավունքների պաշտպանությունն ու քվեարկության հավասար հասանելիությունը։",
    },
  "Выдвижение кандидатуры": {
    en: "Candidate nomination",
    hy: "Թեկնածության առաջադրում",
  },
  "Кандидатом может стать армянин, достигший 35 лет и обладающий определённым общественным авторитетом, независимо от места жительства. Приём заявок и регистрация кандидатов проходят онлайн.":
    {
      en: "Any Armenian who has reached the age of 35 and has a certain public standing may become a candidate, regardless of place of residence. Applications and candidate registration are handled online.",
      hy: "Թեկնածու կարող է դառնալ 35 տարին լրացած և որոշակի հասարակական հեղինակություն ունեցող հայը՝ անկախ բնակության վայրից։ Հայտերի ընդունումն ու թեկնածուների գրանցումն իրականացվում են առցանց։",
    },
  "Подать заявку": {
    en: "Apply",
    hy: "Դիմել",
  },
};

const loc = (ru: string, en?: string, hy?: string): LocalizedText => ({
  ru,
  en: en ?? locTranslations[ru]?.en ?? ru,
  hy: hy ?? locTranslations[ru]?.hy ?? ru,
});

const personTextTranslations: Record<string, Partial<LocalizedText>> = {
  Сенатор: { en: "Senator", hy: "Սենատոր" },
  Кандидат: { en: "Candidate", hy: "Թեկնածու" },
  Армения: { en: "Armenia", hy: "Հայաստան" },
  Арцах: { en: "Artsakh", hy: "Արցախ" },
  "Россия / СНГ": { en: "Russia / CIS", hy: "Ռուսաստան / ԱՊՀ" },
  "США / Канада": { en: "USA / Canada", hy: "ԱՄՆ / Կանադա" },
  "Севрский договор": { en: "Treaty of Sèvres", hy: "Սևրի պայմանագիր" },
  Бразилия: { en: "Brazil", hy: "Բրազիլիա" },
  "Ближний Восток": { en: "Middle East", hy: "Մերձավոր Արևելք" },
  Грузия: { en: "Georgia", hy: "Վրաստան" },
  Иран: { en: "Iran", hy: "Իրան" },
  Германия: { en: "Germany", hy: "Գերմանիա" },
  США: { en: "USA", hy: "ԱՄՆ" },
  Франция: { en: "France", hy: "Ֆրանսիա" },
  Сирия: { en: "Syria", hy: "Սիրիա" },
  Россия: { en: "Russia", hy: "Ռուսաստան" },
  Испания: { en: "Spain", hy: "Իսպանիա" },
  Димитровград: { en: "Dimitrovgrad", hy: "Դիմիտրովգրադ" },
  Кабарда: { en: "Kabarda", hy: "Կաբարդա" },
  Молдова: { en: "Moldova", hy: "Մոլդովա" },
  Чебоксары: { en: "Cheboksary", hy: "Չեբոկսարի" },
  "Общественный деятель, представитель армянской диаспоры.": {
    en: "Public figure and representative of the Armenian diaspora.",
    hy: "Հասարակական գործիչ, հայկական սփյուռքի ներկայացուցիչ։",
  },
  "Руководитель территориального центра ЦИК в Ереване.": {
    en: "Head of the CEC territorial center in Yerevan.",
    hy: "ԿԸՀ տարածքային կենտրոնի ղեկավար Երևանում։",
  },
  "Руководитель территориального центра ЦИК в Москве.": {
    en: "Head of the CEC territorial center in Moscow.",
    hy: "ԿԸՀ տարածքային կենտրոնի ղեկավար Մոսկվայում։",
  },
  "Руководитель территориального центра ЦИК в Лос-Анджелесе.": {
    en: "Head of the CEC territorial center in Los Angeles.",
    hy: "ԿԸՀ տարածքային կենտրոնի ղեկավար Լոս Անջելեսում։",
  },
  "Руководитель территориального центра ЦИК в Вене.": {
    en: "Head of the CEC territorial center in Vienna.",
    hy: "ԿԸՀ տարածքային կենտրոնի ղեկավար Վիեննայում։",
  },
};

const personNameTranslations: Record<string, Partial<LocalizedText>> = {
  "Арам Мкртчян": { en: "Aram Mkrtchyan", hy: "Արամ Մկրտչյան" },
  "Тигран Багратуни": { en: "Tigran Bagratuni", hy: "Տիգրան Բագրատունի" },
  "Карине Айрапетян": { en: "Karine Hayrapetyan", hy: "Կարինե Հայրապետյան" },
  "Ваге Месропян": { en: "Vahe Mesropyan", hy: "Վահե Մեսրոպյան" },
  "Бакур Карапетян": { en: "Bakur Karapetyan", hy: "Բակուր Կարապետյան" },
  "Азат Саргсян": { en: "Azat Sargsyan", hy: "Ազատ Սարգսյան" },
  "Кармен Мирзоян": { en: "Karmen Mirzoyan", hy: "Կարմեն Միրզոյան" },
  "Ваге Махчикян": { en: "Vahe Makhchikyan", hy: "Վահե Մախչիկյան" },
  "Арсен Абраамян": { en: "Arsen Abrahamyan", hy: "Արսեն Աբրահամյան" },
  "Лариса Оганесян": { en: "Larisa Hovhannisyan", hy: "Լարիսա Հովհաննիսյան" },
  "Ашот Саркисян": { en: "Ashot Sarkisyan", hy: "Աշոտ Սարկիսյան" },
  "Григорий Айвазян": { en: "Grigory Ayvazyan", hy: "Գրիգորի Այվազյան" },
  "Зорик Бахчян": { en: "Zorik Bakhchyan", hy: "Զորիկ Բախչյան" },
  "Овик Аванесов": { en: "Hovik Avanesov", hy: "Հովիկ Ավանեսով" },
  "Мгер Арутюнян": { en: "Mher Harutyunyan", hy: "Մհեր Հարությունյան" },
  "Багур Карапетян": { en: "Bagur Karapetyan", hy: "Բագուր Կարապետյան" },
  "Давид Алексанян": { en: "David Aleksanyan", hy: "Դավիթ Ալեքսանյան" },
  "Армен Седракян": { en: "Armen Sedrakyan", hy: "Արմեն Սեդրակյան" },
  "Мкртич Антонян": { en: "Mkrtich Antonyan", hy: "Մկրտիչ Անտոնյան" },
  "Сурен Григор": { en: "Suren Grigor", hy: "Սուրեն Գրիգոր" },
  "Хайк Варданян": { en: "Hayk Vardanyan", hy: "Հայկ Վարդանյան" },
  "Геворг Манукян": { en: "Gevorg Manukyan", hy: "Գևորգ Մանուկյան" },
  "Сусанна Гюрджинян": { en: "Susanna Gyurjinyan", hy: "Սուսաննա Գյուրջինյան" },
  "Аваг Хачатрян": { en: "Avag Khachatryan", hy: "Ավագ Խաչատրյան" },
  "Армине Геворгян": { en: "Armine Gevorgyan", hy: "Արմինե Գևորգյան" },
  "Аелета Дангян": { en: "Aeleta Dangyan", hy: "Աելետա Դանգյան" },
  "Армен Аветисян": { en: "Armen Avetisyan", hy: "Արմեն Ավետիսյան" },
  "Армен Хачикян": { en: "Armen Khachikyan", hy: "Արմեն Խաչիկյան" },
  "Армен Саргсян": { en: "Armen Sargsyan", hy: "Արմեն Սարգսյան" },
  "Эмма Бегиджанян": { en: "Emma Begijanyan", hy: "Էմմա Բեգիջանյան" },
  "Марине Саргсян": { en: "Marine Sargsyan", hy: "Մարինե Սարգսյան" },
  "Марине Хачатрян": { en: "Marine Khachatryan", hy: "Մարինե Խաչատրյան" },
  "Сурен Бадалов": { en: "Suren Badalov", hy: "Սուրեն Բադալով" },
  "Саак Авакян": { en: "Sahak Avakyan", hy: "Սահակ Ավագյան" },
  "Луиза Иосифова": { en: "Luiza Iosifova", hy: "Լուիզա Իոսիֆովա" },
  "Давид Абраамян": { en: "David Abrahamyan", hy: "Դավիթ Աբրահամյան" },
  "Аида Варданян": { en: "Aida Vardanyan", hy: "Աիդա Վարդանյան" },
  "Артур Айвазян": { en: "Artur Ayvazyan", hy: "Արթուր Այվազյան" },
  "Гамлет Татоян": { en: "Hamlet Tatoyan", hy: "Համլետ Թաթոյան" },
  Арман: { en: "Arman", hy: "Արման" },
  "Артур Погосян": { en: "Artur Poghosyan", hy: "Արթուր Պողոսյան" },
  "Ашот Мурадян": { en: "Ashot Muradyan", hy: "Աշոտ Մուրադյան" },
  "Владимир Бегларян": { en: "Vladimir Beglaryan", hy: "Վլադիմիր Բեգլարյան" },
  "Владимир Пашоян": { en: "Vladimir Pashoyan", hy: "Վլադիմիր Պաշոյան" },
  "Гарик Газарян": { en: "Garik Ghazaryan", hy: "Գարիկ Ղազարյան" },
  "Гукас Манукян": { en: "Gukas Manukyan", hy: "Ղուկաս Մանուկյան" },
  "Оганнес Катикян": { en: "Hovhannes Katikyan", hy: "Հովհաննես Կատիկյան" },
  "Наира Саркисян": { en: "Naira Sarkisyan", hy: "Նաիրա Սարկիսյան" },
  Размик: { en: "Razmik", hy: "Ռազմիկ" },
  "Феликс Бадалян": { en: "Felix Badalyan", hy: "Ֆելիքս Բադալյան" },
  "Ашот Шахсуварян": { en: "Ashot Shakhsuvaryan", hy: "Աշոտ Շահսուվարյան" },
  "Вардан Арзуманян": { en: "Vardan Arzumanyan", hy: "Վարդան Արզումանյան" },
  "Аршак Тигранвич": { en: "Arshak Tigranvich", hy: "Արշակ Տիգրանվիչ" },
  "Армен Григорян": { en: "Armen Grigoryan", hy: "Արմեն Գրիգորյան" },
  "Армен Авагян": { en: "Armen Avagyan", hy: "Արմեն Ավագյան" },
  "Армен Артурович": { en: "Armen Arturovich", hy: "Արմեն Արթուրովիչ" },
  "Ашот Севян": { en: "Ashot Sevyan", hy: "Աշոտ Սևյան" },
  "Смбат Акопян": { en: "Smbat Hakobyan", hy: "Սմբատ Հակոբյան" },
  "Левон Улубабов": { en: "Levon Ulubabov", hy: "Լևոն Ուլուբաբով" },
  Эдвин: { en: "Edwin", hy: "Էդվին" },
  "Артур Нуриджанян": { en: "Artur Nurijanyan", hy: "Արթուր Նուրիջանյան" },
  "Мариам Яан": { en: "Mariam Yaan", hy: "Մարիամ Յաան" },
  "Гагик Саакян": { en: "Gagik Sahakyan", hy: "Գագիկ Սահակյան" },
  "Марине Казарян": { en: "Marine Kazaryan", hy: "Մարինե Ղազարյան" },
  "Лилит Манасян": { en: "Lilit Manasyan", hy: "Լիլիթ Մանասյան" },
  Агабек: { en: "Aghabek", hy: "Աղաբեկ" },
  "Аветис Садоян": { en: "Avetis Sadoyan", hy: "Ավետիս Սադոյան" },
  "Едуард Барсегян": { en: "Eduard Barseghyan", hy: "Էդուարդ Բարսեղյան" },
  "Саркис Каспарян": { en: "Sarkis Kasparyan", hy: "Սարգիս Կասպարյան" },
  "Леонардо Басмаджян": { en: "Leonardo Basmadjyan", hy: "Լեոնարդո Բասմաջյան" },
  "Геворг Григорян": { en: "Gevorg Grigoryan", hy: "Գևորգ Գրիգորյան" },
  "Тиграм Микаелян": { en: "Tigram Mikaelyan", hy: "Տիգրամ Միքայելյան" },
  "Арарат Гукасян": { en: "Ararat Ghukasyan", hy: "Արարատ Ղուկասյան" },
  "Иннеса Асрян Катамикян": {
    en: "Innessa Asryan Katamikyan",
    hy: "Ինեսա Ասրյան Կատամիկյան",
  },
  "Саргис Карамикян": { en: "Sargis Karamikyan", hy: "Սարգիս Կարամիկյան" },
  "Нарек Абраамян": { en: "Narek Abrahamyan", hy: "Նարեկ Աբրահամյան" },
  "Геврог Екносян": { en: "Gevrog Yeknosyan", hy: "Գևրոգ Եկնոսյան" },
  "Саркис Маркакян": { en: "Sarkis Markakyan", hy: "Սարգիս Մարկակյան" },
  "Андраник Симонян": { en: "Andranik Simonyan", hy: "Անդրանիկ Սիմոնյան" },
  "Армен Давтян": { en: "Armen Davtyan", hy: "Արմեն Դավթյան" },
  "Шаген Петросян": { en: "Shagen Petrosyan", hy: "Շահեն Պետրոսյան" },
};

export function localizePersonName(value: string, locale: Locale): string {
  return locale === "ru"
    ? value
    : (personNameTranslations[value]?.[locale] ?? value);
}

export function localizePersonText(value: string, locale: Locale): string {
  return locale === "ru"
    ? value
    : (personTextTranslations[value]?.[locale] ?? value);
}

export function getPersonLocation(person: PersonCard, locale: Locale): string {
  const country = localizePersonText(person.country, locale);
  const city = person.city ? localizePersonText(person.city, locale) : "";
  return city ? `${country}, ${city}` : country;
}

export const routeMeta: Record<Locale, Record<StaticRoute, RouteContent>> = {
  ru: {
    home: {
      title: "United Armenian Senate",
      description:
        "Всеармянский Сенат — международная платформа координации и представительства армянских общин мира.",
    },
    structure: {
      title: "Структура мандатов",
      description:
        "Распределение 501 мандата по регионам, институциональным квотам и структурным органам Всеармянского Сената.",
    },
    cec: {
      title: "Центральная избирательная комиссия (ЦИК)",
      description:
        "Как проходят онлайн-выборы Сената: этапы работы ЦИК, легитимность, структура комиссий и международно-правовая основа.",
    },
    documents: {
      title: "Документы",
      description:
        "Основные документы Всеармянского Сената: концепция, декларация и руководство по работе.",
    },
    news: {
      title: "Новости",
      description: "Новости и объявления United Armenian Senate.",
    },
    join: {
      title: "Присоединиться",
      description:
        "Форма подачи заявки для сенаторов, кандидатов, организаций, волонтёров и запросов в United Armenian Senate.",
    },
  },
  en: {
    home: {
      title: "United Armenian Senate",
      description:
        "The United Armenian Senate is an international platform for coordination and representation of Armenian communities worldwide.",
    },
    structure: {
      title: "Mandate Structure",
      description:
        "The distribution of 501 mandates across regional blocks, institutional quotas, and Senate bodies.",
    },
    cec: {
      title: "Central Election Commission (CEC)",
      description:
        "How Senate online elections are held: CEC workflow, legitimacy, commission structure, and the international legal basis.",
    },
    documents: {
      title: "Documents",
      description:
        "Core documents of the United Armenian Senate: concept, declaration, and operating guide.",
    },
    news: {
      title: "News",
      description: "News and announcements from the United Armenian Senate.",
    },
    join: {
      title: "Join",
      description:
        "Application form for senators, candidates, organizations, volunteers, and contact requests.",
    },
  },
  hy: {
    home: {
      title: "United Armenian Senate",
      description:
        "Համահայկական Սենատը համաշխարհային հայկական համայնքների համակարգման և ներկայացուցչության միջազգային հարթակ է։",
    },
    structure: {
      title: "Մանդատների կառուցվածք",
      description:
        "501 մանդատների բաշխումը տարածաշրջանային բլոկների, ինստիտուցիոնալ քվոտաների և Սենատի մարմինների միջև։",
    },
    cec: {
      title: "Կենտրոնական ընտրական հանձնաժողով (ԿԸՀ)",
      description:
        "Ինչպես են անցկացվում Սենատի առցանց ընտրությունները՝ ԿԸՀ աշխատանքի փուլերը, լեգիտիմությունը, հանձնաժողովների կառուցվածքը և միջազգային իրավական հիմքը։",
    },
    documents: {
      title: "Փաստաթղթեր",
      description:
        "Համահայկական Սենատի հիմնական փաստաթղթերը՝ հայեցակարգ, հռչակագիր և աշխատանքային ուղեցույց։",
    },
    news: {
      title: "Նորություններ",
      description:
        "United Armenian Senate-ի նորություններն ու հայտարարությունները։",
    },
    join: {
      title: "Միանալ",
      description:
        "Դիմումի ձև սենատորների, թեկնածուների, կազմակերպությունների, կամավորների և կապ հաստատելու համար։",
    },
  },
};

export const navigationLabels: Record<
  Locale,
  Record<StaticRoute | "cta", string>
> = {
  ru: {
    home: "Главная",
    structure: "Структура",
    cec: "ЦИК",
    documents: "Документы",
    news: "Новости",
    join: "Присоединиться",
    cta: "Присоединиться",
  },
  en: {
    home: "Home",
    structure: "Structure",
    cec: "CEC",
    documents: "Documents",
    news: "News",
    join: "Join",
    cta: "Join",
  },
  hy: {
    home: "Գլխավոր",
    structure: "Կառուցվածք",
    cec: "ԿԸՀ",
    documents: "Փաստաթղթեր",
    news: "Նորություններ",
    join: "Միանալ",
    cta: "Միանալ",
  },
};

export const homePageContent = {
  heroEyebrow: loc("Международная институциональная платформа"),
  heroSubtitle: loc(
    "Всеармянский сенат (UAS) — это международная общественно-политическая организация, созданная на выборной основе. Она объединяет представителей армянской диаспоры (Спюрка) и самой Армении.",
  ),
  heroText: loc(
    "Будучи экспертно-аналитической и координационной платформой, Сенат не занимается законотворчеством в классическом понимании, а фокусируется на решении специфических стратегических задач.",
  ),
  aboutTitle: loc("О Сенате", "About the Senate", "Սենատի մասին"),
  aboutText: loc(
    "Единая схема показывает, как UAS соединяет мандатную систему, органы управления и ключевые задачи международной армянской платформы.",
    "The unified scheme shows how UAS connects the mandate system, governance bodies, and the key tasks of the international Armenian platform.",
    "Միասնական սխեման ցույց է տալիս, թե ինչպես է UAS-ը միավորում մանդատային համակարգը, կառավարման մարմիններն ու համահայկական հարթակի հիմնական խնդիրները։",
  ),
  orgTiles: [
    {
      title: loc("ЦИК"),
      description: loc(
        "Центральная координация процедур, отбора и внутренней организации.",
      ),
    },
    {
      title: loc("501 сенатский мандат"),
      description: loc(
        "Представительная база UAS, распределённая по международным блокам. В их число входят 12 пожизненных сенаторов.",
      ),
    },
    {
      title: loc("Совет старейшин"),
      description: loc(
        "Консультативное и стратегическое звено институциональной преемственности.",
      ),
    },
    {
      title: loc("Структурные органы"),
      description: loc(
        "Комиссии, аналитические центры и рабочие направления Сената.",
      ),
    },
  ],
  tasksTitle: loc("Миссия и функции"),
  tasks: [
    {
      title: loc("Консолидация потенциала диаспоры и Армении"),
      description: loc(
        "Сенаторы координируют взаимодействие между крупными предпринимателями, учеными и общественными деятелями, проживающими за рубежом, а также выстраивают диалог с государственными институтами стран их проживания.",
      ),
    },
    {
      title: loc("Защита национальных и геополитических интересов"),
      description: loc(
        "Организация регулярно выступает с заявлениями и продвигает интересы армянства на международной арене. Это включает в себя отстаивание прав армянского народа на основе Севрского мирного договора, вопросы репараций, защиты суверенитета, безопасности границ и сохранения национальной идентичности.",
      ),
    },
    {
      title: loc("Обеспечение экономической и энергетической безопасности"),
      description: loc(
        "Сенаторы осуществляют мониторинг рисков, связанных со стратегическими активами Армении (крупными инфраструктурными и энергетическими объектами), и противодействуют попыткам их внешнего или недружественного поглощения.",
      ),
    },
    {
      title: loc("Взаимодействие с Правительством Западной Армении в изгнании"),
      description: loc(
        "Всеармянский сенат тесно сотрудничает со структурами, поднимающими вопросы защиты прав армянского населения Западной Армении, международного признания Геноцида и сохранения культурно-исторического наследия.",
      ),
    },
    {
      title: loc("Инвестиционное кураторство и фондовая деятельность"),
      description: loc(
        "Одной из ключевых практических задач является создание специализированного фонда. Его деятельность направлена на реализацию положений Севрского мирного договора, международное признание правопреемственности Первой Республики Армения и продвижение вопроса о репарациях.",
      ),
    },
  ],
  structureTitle: loc("Структура мандатов Сената"),
  structureText: loc(
    "501 мандат распределяется между региональными блоками. В каждом блоке отображается общее количество мест, занятые мандаты, кандидаты и свободные места.",
  ),
  institutionsTitle: loc("Институциональные квоты"),
  institutionsText: loc(
    "Отдельные мандаты могут быть закреплены за церковными, общественными и союзными структурами.",
  ),
  bodiesTitle: loc("Структурные органы Сената"),
  bodiesText: loc(
    "Рабочие органы Сената отвечают за ключевые направления общественной, правовой, аналитической, культурной и организационной деятельности.",
  ),
  commissionsTitle: loc("Главные избирательные комиссии Сената"),
  commissions: [
    {
      country: loc("Республика Армения"),
      office: loc("Основная комиссия в Ереване"),
      flag: "am",
    },
    {
      country: loc("Российская Федерация"),
      office: loc("Территориальная комиссия в Москве"),
      flag: "ru",
    },
    {
      country: loc("Соединённые Штаты Америки"),
      office: loc("Территориальная комиссия в Лос-Анджелесе"),
      flag: "us",
    },
    {
      country: loc("Европейский Союз"),
      office: loc("Территориальная комиссия в Берлине, Германия"),
      flag: "eu",
    },
  ],
  becomeTitle: loc("Как стать сенатором"),
  becomeText: loc(
    "Кандидатами могут стать армяне, достигшие 35-летнего возраста и обладающие определенным общественным авторитетом, независимо от места их жительства. Участники Шестого Всеармянского форума «Армения-Диаспора» имеют право выдвигать свои кандидатуры.",
  ),
  becomeCards: [
    loc("Самовыдвижение"),
    loc("Под гарантии трёх граждан"),
    loc("От армянской организации"),
  ],
  becomeCondition: loc(
    "Каждый кандидат обязан самостоятельно организовать собственную избирательную кампанию и обеспечить себе на выборах не менее 501 голоса.",
  ),
  lifetimeTitle: loc("12 пожизненных сенаторов"),
  lifetimeText: loc(
    "Постоянный почётный состав Сената. Двенадцать пожизненных сенаторов входят в число 501 мандата.",
  ),
  lifetimeSenators: [
    { name: "Арам Мкртчян", country: "Германия", flag: "de" },
    { name: "Тигран Багратуни", country: "Германия", flag: "de" },
    { name: "Карине Айрапетян", country: "Германия", flag: "de" },
    { name: "Ваге Месропян", country: "США", flag: "us" },
    { name: "Бакур Карапетян", country: "Армения", flag: "am" },
    { name: "Азат Саргсян", country: "Армения", flag: "am" },
    { name: "Кармен Мирзоян", country: "Франция", flag: "fr" },
    { name: "Ваге Махчикян", country: "Сирия", flag: "sy" },
    { name: "Арсен Абраамян", country: "Россия", flag: "ru" },
    { name: "Лариса Оганесян", country: "Испания", flag: "es" },
  ],
  legalBasisTitle: loc("Международные институты и правовые стандарты"),
  legalBasisText: loc(
    "Деятельность Избирательной комиссии и процедура формирования Сената строго регламентированы международными нормами.",
  ),
  legalBasisCards: [
    {
      title: loc("Совет Европы"),
      badge: "F-67075",
      description: loc(
        "Методология и правила проведения голосования опираются на официальное руководство: «Применение международных избирательных стандартов. Справочник Совета Европы для организаций гражданского общества» (Council of Europe, Strasbourg, F-67075).",
      ),
    },
    {
      title: loc("Принципы гуманитарного права"),
      badge: "jus in bello",
      description: loc(
        "Комиссия обеспечивает защиту прав и равный доступ к голосованию для всех участников, независимо от внешних кризисных факторов.",
      ),
    },
  ],
  historicalGuidelinesTitle: loc("Историко-правовые ориентиры"),
  historicalGuidelinesKicker: loc("Арбитражное решение Вудро Вильсона"),
  historicalGuidelinesText: loc(
    "22 ноября 1920 года президент США Вудро Вильсон вынес арбитражное решение об определении границы между Арменией и Турцией в рамках полномочий, предусмотренных статьёй 89 Севрского договора. Для Всеармянского Сената это решение является одним из ключевых историко-правовых ориентиров и основой работы по изучению, сохранению и международному представлению исторических прав и интересов армянского народа.",
  ),
};

export const mandateRegions: MandateBlock[] = [
  {
    id: "armenia",
    title: loc("Армения", "Armenia", "Հայաստան"),
    seatsTotal: 120,
    seatsOccupied: 24,
    candidates: 0,
    description: loc(
      "Армения, беженцы из Азербайджана, Арцах, Нахичевань, Карс, Сурмалу",
      "Armenia, refugees from Azerbaijan, Artsakh, Nakhichevan, Kars, Surmalu",
      "Հայաստան, Ադրբեջանից փախստականներ, Արցախ, Նախիջևան, Կարս, Սուրմալու",
    ),
    marker: { x: 55, y: 44 },
  },
  {
    id: "russia-cis",
    title: loc(
      "РФ и страны СНГ",
      "Russia and CIS countries",
      "ՌԴ և ԱՊՀ երկրներ",
    ),
    seatsTotal: 110,
    seatsOccupied: 26,
    candidates: 2,
    description: loc(
      "Российская Федерация и страны СНГ",
      "Russian Federation and CIS countries",
      "Ռուսաստանի Դաշնություն և ԱՊՀ երկրներ",
    ),
    marker: { x: 64, y: 24 },
  },
  {
    id: "usa-canada",
    title: loc("США и Канада", "USA and Canada", "ԱՄՆ և Կանադա"),
    seatsTotal: 100,
    seatsOccupied: 9,
    candidates: 0,
    description: loc(
      "США — 75 мандатов, Канада — 25 мандатов",
      "USA — 75 mandates, Canada — 25 mandates",
      "ԱՄՆ — 75 մանդատ, Կանադա — 25 մանդատ",
    ),
    marker: { x: 18, y: 28 },
    subRegions: [
      { label: loc("США", "USA", "ԱՄՆ"), seats: 75 },
      { label: loc("Канада", "Canada", "Կանադա"), seats: 25 },
    ],
  },
  {
    id: "sevres",
    title: loc(
      "Страны Севрского Договора",
      "Sèvres Treaty Countries",
      "Սևրի դաշնագիրը վավերացրած երկրներ",
    ),
    seatsTotal: 66,
    seatsOccupied: 11,
    candidates: 0,
    description: loc(
      "Страны, ратифицировавшие Севрский договор",
      "Countries that ratified the Sèvres Treaty",
      "Սևրի դաշնագիրը վավերացրած երկրներ",
    ),
    marker: { x: 46, y: 21 },
  },
  {
    id: "south-america",
    title: loc("Южная Америка", "South America", "Հարավային Ամերիկա"),
    seatsTotal: 42,
    seatsOccupied: 2,
    candidates: 0,
    description: loc(
      "Армянские общины стран Южной Америки",
      "Armenian communities of South America",
      "Հարավային Ամերիկայի հայկական համայնքներ",
    ),
    marker: { x: 28, y: 72 },
  },
  {
    id: "australia-asia",
    title: loc(
      "Австралия и Южная/Восточная Азия",
      "Australia and South/East Asia",
      "Ավստրալիա և Հարավային/Արևելյան Ասիա",
    ),
    seatsTotal: 24,
    seatsOccupied: 0,
    candidates: 0,
    description: loc(
      "Австралия, страны Южной и Восточной Азии",
      "Australia, countries of South and East Asia",
      "Ավստրալիա, Հարավային և Արևելյան Ասիայի երկրներ",
    ),
    marker: { x: 82, y: 68 },
  },
  {
    id: "middle-east",
    title: loc(
      "Страны Ближнего Востока",
      "Middle Eastern countries",
      "Մերձավոր Արևելքի երկրներ",
    ),
    seatsTotal: 18,
    seatsOccupied: 2,
    candidates: 0,
    description: loc(
      "Армянские общины Ближнего Востока",
      "Armenian communities of the Middle East",
      "Մերձավոր Արևելքի հայկական համայնքներ",
    ),
    marker: { x: 57, y: 41 },
  },
  {
    id: "georgia",
    title: loc("Грузия", "Georgia", "Վրաստան"),
    seatsTotal: 11,
    seatsOccupied: 2,
    candidates: 0,
    description: loc(
      "Армянская община Грузии",
      "Armenian community of Georgia",
      "Վրաստանի հայ համայնք",
    ),
    marker: { x: 56, y: 39 },
  },
  {
    id: "iran",
    title: loc("Иран", "Iran", "Իրան"),
    seatsTotal: 10,
    seatsOccupied: 1,
    candidates: 0,
    description: loc(
      "Армянская община Ирана",
      "Armenian community of Iran",
      "Իրանի հայ համայնք",
    ),
    marker: { x: 60, y: 44 },
  },
];

export const senateBodies: SenateBody[] = [
  {
    title: loc("Комиссия мировоззрения"),
    subtitle: loc("Комиссия имени Маштоца"),
    members: 5,
    description: loc("Вопросы ценностей, мировоззрения и смысловой основы."),
  },
  {
    title: loc("Комиссия истории"),
    subtitle: loc("Комиссия имени Хоренаци"),
    members: 5,
    description: loc("История, историография и историческая преемственность."),
  },
  {
    title: loc("Комиссия естественных наук"),
    subtitle: loc("Комиссия имени Ширакаци"),
    members: 5,
    description: loc("Научная и образовательная повестка."),
  },
  {
    title: loc("Комиссия политической подготовки"),
    subtitle: loc("Комиссия имени Нжде"),
    members: 5,
    description: loc(
      "Подготовка и представление общественно-политических деятелей.",
    ),
  },
  {
    title: loc("Научно-технологическая комиссия"),
    subtitle: loc("Технологическое направление"),
    members: 5,
    description: loc("Научные, технологические и инновационные инициативы."),
  },
  {
    title: loc("Комиссия спорта и здоровья"),
    subtitle: loc("Путь Айка"),
    members: 5,
    description: loc("Физическое развитие, спорт и здоровье."),
  },
  {
    title: loc("Правовая комиссия"),
    subtitle: loc("Комиссия имени Гоша"),
    members: 5,
    description: loc("Правосознание, законодательство и правовая работа."),
  },
  {
    title: loc("Комиссия организации общин"),
    subtitle: loc("Общинная координация"),
    members: 5,
    description: loc("Организационная система армянских общин."),
  },
  {
    title: loc("Информационно-аналитический центр"),
    subtitle: loc("Аналитическое направление"),
    members: 5,
    description: loc("Аналитика, мониторинг и информационная работа."),
  },
  {
    title: loc("Комиссия информационной системы"),
    subtitle: loc("Медиа и издательская система"),
    members: 5,
    description: loc("Медиа, публикации и координация информационных каналов."),
  },
];

export const documents: DocumentCard[] = [
  {
    id: "concept",
    title: loc("Концепция организации Всеармянского Сената"),
    category: loc("Основной документ"),
    language: "RU",
    description: loc(
      "Концепция Сената: цель, структура, функции, распределение мандатов и порядок формирования.",
    ),
    fileUrl:
      "https://westernarmenia-wixsite-com.translate.goog/senate/%D5%B0%D5%A1%D5%B5%D5%A5%D6%81%D5%A1%D5%AF%D5%A1%D6%80%D5%A3?_x_tr_sl=auto&_x_tr_tl=ru&_x_tr_hl=ru&_x_tr_hist=true",
    sourceUrl:
      "https://westernarmenia.wixsite.com/senate/%D5%B0%D5%A1%D5%B5%D5%A5%D6%81%D5%A1%D5%AF%D5%A1%D6%80%D5%A3",
  },
  {
    id: "declaration-guide",
    title: loc("Декларация. Руководство по работе Сената"),
    category: loc("Рабочий документ"),
    language: "RU",
    description: loc(
      "Декларация и руководство по работе Сената, опубликованные в исходных материалах.",
    ),
    fileUrl:
      "https://westernarmenia-wixsite-com.translate.goog/senate?_x_tr_sl=auto&_x_tr_tl=ru&_x_tr_hl=ru&_x_tr_hist=true",
    sourceUrl: "https://westernarmenia.wixsite.com/senate",
  },
];

export const regionSenators: PersonCard[] = [
  // --- Армения (120) ---
  {
    id: "armenia-1",
    name: "Ашот Саркисян",
    regionId: "armenia",
    country: "Армения",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    photo:
      "https://static.wixstatic.com/media/a79dba_ef155fbafdea4e74ad46c46bcfadcba4~mv2.jpg/v1/fill/w_291,h_375,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/104352702_196084758331613_8875113999358829574_n_edited.jpg",
    socialUrl: "https://www.facebook.com/",
    bio: "Руководитель территориального центра ЦИК в Ереване.",
  },
  {
    id: "armenia-2",
    name: "Азат Саргсян",
    regionId: "armenia",
    country: "Армения",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "armenia-3",
    name: "Григорий Айвазян",
    regionId: "armenia",
    country: "Армения",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "armenia-4",
    name: "Зорик Бахчян",
    regionId: "armenia",
    country: "Арцах",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "armenia-5",
    name: "Овик Аванесов",
    regionId: "armenia",
    country: "Арцах",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "armenia-6",
    name: "Мгер Арутюнян",
    regionId: "armenia",
    country: "Арцах",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "armenia-7",
    name: "Багур Карапетян",
    regionId: "armenia",
    country: "Армения",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "armenia-8",
    name: "Давид Алексанян",
    regionId: "armenia",
    country: "Армения",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "armenia-9",
    name: "Армен Седракян",
    regionId: "armenia",
    country: "Армения",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "armenia-10",
    name: "Мкртич Антонян",
    regionId: "armenia",
    country: "Армения",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "armenia-11",
    name: "Сурен Григор",
    regionId: "armenia",
    country: "Армения",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "armenia-12",
    name: "Хайк Варданян",
    regionId: "armenia",
    country: "Армения",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "armenia-13",
    name: "Геворг Манукян",
    regionId: "armenia",
    country: "Армения",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "armenia-14",
    name: "Сусанна Гюрджинян",
    regionId: "armenia",
    country: "Армения",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "armenia-15",
    name: "Аваг Хачатрян",
    regionId: "armenia",
    country: "Армения",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "armenia-16",
    name: "Армине Геворгян",
    regionId: "armenia",
    country: "Армения",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "armenia-17",
    name: "Аелета Дангян",
    regionId: "armenia",
    country: "Армения",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "armenia-18",
    name: "Армен Аветисян",
    regionId: "armenia",
    country: "Армения",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "armenia-19",
    name: "Армен Хачикян",
    regionId: "armenia",
    country: "Армения",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "armenia-20",
    name: "Армен Саргсян",
    regionId: "armenia",
    country: "Армения",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "armenia-21",
    name: "Эмма Бегиджанян",
    regionId: "armenia",
    country: "Армения",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "armenia-22",
    name: "Марине Саргсян",
    regionId: "armenia",
    country: "Армения",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "armenia-23",
    name: "Марине Хачатрян",
    regionId: "armenia",
    country: "Армения",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "armenia-24",
    name: "Сурен Бадалов",
    regionId: "armenia",
    country: "Армения",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },

  // --- РФ и страны СНГ (110) ---
  {
    id: "russia-cis-1",
    name: "Саак Авакян",
    regionId: "russia-cis",
    country: "Россия / СНГ",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    photo:
      "https://static.wixstatic.com/media/a79dba_32de490f99634cbdbacb4b3722a43def~mv2.jpg/v1/fill/w_233,h_272,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/292534834_592863545563658_8881670996754971955_n_edited.jpg",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "russia-cis-2",
    name: "Луиза Иосифова",
    regionId: "russia-cis",
    country: "Россия / СНГ",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    photo:
      "https://static.wixstatic.com/media/a79dba_c9fcac5912c8407ab04352d532949ce9~mv2.jpg/v1/fill/w_208,h_257,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/294821148_446948520627604_1989368671484391514_n_edited.jpg",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "russia-cis-3",
    name: "Арсен Абраамян",
    regionId: "russia-cis",
    country: "Россия / СНГ",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    photo:
      "https://static.wixstatic.com/media/a79dba_4e03bd8306364985aa68cf17308fa53f~mv2.jpg/v1/fill/w_201,h_250,al_c,lg_1,q_80,enc_avif,quality_auto/292722245_508336167726892_21963698861800.jpg",
    socialUrl: "https://www.facebook.com/",
    bio: "Руководитель территориального центра ЦИК в Москве.",
  },
  {
    id: "russia-cis-4",
    name: "Давид Абраамян",
    regionId: "russia-cis",
    country: "Россия / СНГ",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    photo:
      "https://static.wixstatic.com/media/a79dba_f4495907a03347d2878cc8a06c377d0c~mv2.jpg/v1/fill/w_208,h_250,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/387518171_6712357708887454_7198709620081735399_n_edited_edited.jpg",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "russia-cis-5",
    name: "Аида Варданян",
    regionId: "russia-cis",
    country: "Россия / СНГ",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "russia-cis-6",
    name: "Артур Айвазян",
    regionId: "russia-cis",
    country: "Россия / СНГ",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    photo:
      "https://static.wixstatic.com/media/a79dba_60abc6f03008456a81958436eebefeed~mv2.jpg/v1/crop/x_4,y_20,w_185,h_226/fill/w_233,h_284,al_c,lg_1,q_80,enc_avif,quality_auto/372908819_1325229595056099_1994672331029574826_n_edited.jpg",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "russia-cis-7",
    name: "Гамлет Татоян",
    regionId: "russia-cis",
    country: "Россия / СНГ",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    photo:
      "https://static.wixstatic.com/media/a79dba_f60f2fe934034512ac9f4cb238335bec~mv2.jpg/v1/fill/w_193,h_226,al_c,lg_1,q_80,enc_avif,quality_auto/372314546_686875743319574_63640034478766.jpg",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "russia-cis-8",
    name: "Арман",
    regionId: "russia-cis",
    country: "Россия / СНГ",
    city: "Димитровград",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "russia-cis-9",
    name: "Артур Погосян",
    regionId: "russia-cis",
    country: "Россия / СНГ",
    city: "Кабарда",
    status: "mandate_holder",
    role: "Сенатор",
    photo:
      "https://static.wixstatic.com/media/a79dba_b35a48423d6141ef8cc9567cc48beb51~mv2.jpg/v1/fill/w_201,h_257,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/354488407_728875852323649_8250111534948152157_n_edited.jpg",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "russia-cis-10",
    name: "Ашот Мурадян",
    regionId: "russia-cis",
    country: "Россия / СНГ",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "russia-cis-11",
    name: "Владимир Бегларян",
    regionId: "russia-cis",
    country: "Россия / СНГ",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "russia-cis-12",
    name: "Владимир Пашоян",
    regionId: "russia-cis",
    country: "Россия / СНГ",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    photo:
      "https://static.wixstatic.com/media/a79dba_9b882ce10e27442e9b0c0408acfa100e~mv2.jpg/v1/fill/w_201,h_272,al_c,q_80,enc_avif,quality_auto/346103676_591424642786332_4162683423528836001_n_edited.jpg",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "russia-cis-13",
    name: "Гарик Газарян",
    regionId: "russia-cis",
    country: "Россия / СНГ",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    photo:
      "https://static.wixstatic.com/media/a79dba_8786161b0a7a4bf6bafa71505ca95f9e~mv2.jpg/v1/crop/x_3,y_40,w_266,h_344/fill/w_208,h_269,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/344715399_942911610248699_40845791885057.jpg",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "russia-cis-14",
    name: "Гукас Манукян",
    regionId: "russia-cis",
    country: "Россия / СНГ",
    city: "Молдова",
    status: "mandate_holder",
    role: "Сенатор",
    photo:
      "https://static.wixstatic.com/media/a79dba_b0b919ac1f294f6fb66b206def4c47df~mv2.jpg/v1/fill/w_208,h_257,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/355854081_1192897042105237_5971321152800836845_n_edited.jpg",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "russia-cis-15",
    name: "Оганнес Катикян",
    regionId: "russia-cis",
    country: "Россия / СНГ",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    photo:
      "https://static.wixstatic.com/media/a79dba_70de2bef63f4464d9fad7ed8013d2d4a~mv2.jpg/v1/fill/w_208,h_291,al_c,lg_1,q_80,enc_avif,quality_auto/IMG-20230616-WA0000_edited.jpg",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "russia-cis-16",
    name: "Наира Саркисян",
    regionId: "russia-cis",
    country: "Россия / СНГ",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "russia-cis-17",
    name: "Размик",
    regionId: "russia-cis",
    country: "Россия / СНГ",
    city: "Чебоксары",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "russia-cis-18",
    name: "Феликс Бадалян",
    regionId: "russia-cis",
    country: "Россия / СНГ",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "russia-cis-19",
    name: "Ашот Шахсуварян",
    regionId: "russia-cis",
    country: "Россия / СНГ",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "russia-cis-20",
    name: "Вардан Арзуманян",
    regionId: "russia-cis",
    country: "Россия / СНГ",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "russia-cis-21",
    name: "Аршак Тигранвич",
    regionId: "russia-cis",
    country: "Россия / СНГ",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "russia-cis-22",
    name: "Армен Григорян",
    regionId: "russia-cis",
    country: "Россия / СНГ",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "russia-cis-23",
    name: "Армен Авагян",
    regionId: "russia-cis",
    country: "Россия / СНГ",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    photo:
      "https://static.wixstatic.com/media/a79dba_217b4bd92be0492d94d0d1f8af925f15~mv2.jpg/v1/fill/w_201,h_250,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/5771963a-8446-42c8-9d4b-195ba28a7beb_edited.jpg",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "russia-cis-24",
    name: "Армен Артурович",
    regionId: "russia-cis",
    country: "Россия / СНГ",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "russia-cis-25",
    name: "Ашот Севян",
    regionId: "russia-cis",
    country: "Россия / СНГ",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "russia-cis-26",
    name: "Смбат Акопян",
    regionId: "russia-cis",
    country: "Россия / СНГ",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    photo:
      "https://static.wixstatic.com/media/a79dba_0bf1c532f5504a0b9e8d5d54d340f082~mv2.jpg/v1/fill/w_215,h_279,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/014-1_edited.jpg",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },

  // --- США и Канада (100) ---
  {
    id: "usa-canada-1",
    name: "Левон Улубабов",
    regionId: "usa-canada",
    country: "США / Канада",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "usa-canada-2",
    name: "Ваге Месропян",
    regionId: "usa-canada",
    country: "США / Канада",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Руководитель территориального центра ЦИК в Лос-Анджелесе.",
  },
  {
    id: "usa-canada-3",
    name: "Эдвин",
    regionId: "usa-canada",
    country: "США / Канада",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "usa-canada-4",
    name: "Артур Нуриджанян",
    regionId: "usa-canada",
    country: "США / Канада",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "usa-canada-5",
    name: "Мариам Яан",
    regionId: "usa-canada",
    country: "США / Канада",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "usa-canada-6",
    name: "Гагик Саакян",
    regionId: "usa-canada",
    country: "США / Канада",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "usa-canada-7",
    name: "Марине Казарян",
    regionId: "usa-canada",
    country: "США / Канада",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "usa-canada-8",
    name: "Лилит Манасян",
    regionId: "usa-canada",
    country: "США / Канада",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "usa-canada-9",
    name: "Агабек",
    regionId: "usa-canada",
    country: "США / Канада",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },

  // --- Страны Севрского Договора (66) ---
  {
    id: "sevres-1",
    name: "Аветис Садоян",
    regionId: "sevres",
    country: "Севрский договор",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    photo:
      "https://static.wixstatic.com/media/a79dba_fe7088e9823246f7b1e790f490801bc2~mv2.jpg/v1/fill/w_292,h_292,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/460961613_10234978697991892_8185912569949107483_n.jpg",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "sevres-2",
    name: "Едуард Барсегян",
    regionId: "sevres",
    country: "Севрский договор",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "sevres-3",
    name: "Саркис Каспарян",
    regionId: "sevres",
    country: "Севрский договор",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "sevres-4",
    name: "Леонардо Басмаджян",
    regionId: "sevres",
    country: "Севрский договор",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "sevres-5",
    name: "Геворг Григорян",
    regionId: "sevres",
    country: "Севрский договор",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    photo:
      "https://static.wixstatic.com/media/a79dba_337af5131f904b31a78505ff6e08edb3~mv2.jpg/v1/fill/w_253,h_300,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/487002929_29523624217224689_2644955363019547876_n_edited.jpg",
    socialUrl: "https://www.facebook.com/",
    bio: "Руководитель территориального центра ЦИК в Вене.",
  },
  {
    id: "sevres-6",
    name: "Тиграм Микаелян",
    regionId: "sevres",
    country: "Севрский договор",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    photo:
      "https://static.wixstatic.com/media/a79dba_14837408cbca4a80aad6a3724255e072~mv2.jpg/v1/fill/w_194,h_292,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/460646920_10230333783361378_283805555592.jpg",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "sevres-7",
    name: "Кармен Мирзоян",
    regionId: "sevres",
    country: "Севрский договор",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "sevres-8",
    name: "Арарат Гукасян",
    regionId: "sevres",
    country: "Севрский договор",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "sevres-9",
    name: "Карине Айрапетян",
    regionId: "sevres",
    country: "Севрский договор",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "sevres-10",
    name: "Тигран Багратуни",
    regionId: "sevres",
    country: "Севрский договор",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "sevres-11",
    name: "Лариса Оганесян",
    regionId: "sevres",
    country: "Севрский договор",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },

  // --- Южная Америка (42) ---
  {
    id: "south-america-1",
    name: "Иннеса Асрян Катамикян",
    regionId: "south-america",
    country: "Бразилия",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    photo:
      "https://static.wixstatic.com/media/a79dba_8c866f73d6324321b469e4da1e8b87ad~mv2.jpg/v1/fill/w_178,h_219,al_c,lg_1,q_80,enc_avif,quality_auto/373429398_264003073188625_247395331986758058_n_edited.jpg",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "south-america-2",
    name: "Саргис Карамикян",
    regionId: "south-america",
    country: "Бразилия",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },

  // --- Страны Ближнего Востока (18) ---
  {
    id: "middle-east-1",
    name: "Ваге Махчикян",
    regionId: "middle-east",
    country: "Ближний Восток",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "middle-east-2",
    name: "Нарек Абраамян",
    regionId: "middle-east",
    country: "Ближний Восток",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },

  // --- Грузия (11) ---
  {
    id: "georgia-1",
    name: "Геврог Екносян",
    regionId: "georgia",
    country: "Грузия",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "georgia-2",
    name: "Саркис Маркакян",
    regionId: "georgia",
    country: "Грузия",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },

  // --- Иран (10) ---
  {
    id: "iran-1",
    name: "Андраник Симонян",
    regionId: "iran",
    country: "Иран",
    city: "",
    status: "mandate_holder",
    role: "Сенатор",
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
];
export const regionCandidates: PersonCard[] = [
  {
    id: "russia-cis-cand-1",
    name: "Армен Давтян",
    regionId: "russia-cis",
    country: "Россия / СНГ",
    city: "",
    status: "candidate",
    role: "Кандидат",
    votesFor: 0,
    votesAgainst: 0,
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
  {
    id: "russia-cis-cand-2",
    name: "Шаген Петросян",
    regionId: "russia-cis",
    country: "Россия / СНГ",
    city: "",
    status: "candidate",
    role: "Кандидат",
    votesFor: 0,
    votesAgainst: 0,
    socialUrl: "https://www.facebook.com/",
    bio: "Общественный деятель, представитель армянской диаспоры.",
  },
];

export const joinPageContent = {
  eyebrow: loc("Подача заявки"),
  title: loc("Присоединиться к United Armenian Senate"),
  description: loc(
    "Заполните форму, если хотите стать сенатором, кандидатом, представлять организацию, стать волонтёром или связаться с Сенатом.",
  ),
  submitLabel: loc("Отправить заявку"),
  success: loc("Заявка отправлена. Представитель Сената свяжется с вами."),
  fields: {
    firstName: loc("Имя"),
    lastName: loc("Фамилия"),
    country: loc("Страна"),
    city: loc("Город"),
    email: loc("Email"),
    phone: loc("Телефон"),
    messenger: loc("Telegram / WhatsApp"),
    applicationType: loc("Тип заявки"),
    block: loc("Регион или институциональный блок"),
    organization: loc("Организация, если есть"),
    experience: loc("Опыт / компетенции"),
    message: loc("Сообщение"),
  },
  applicationTypes: [
    loc("Хочу стать сенатором"),
    loc("Хочу стать кандидатом"),
    loc("Представляю организацию"),
    loc("Хочу стать волонтёром"),
    loc("Хочу связаться с Сенатом"),
  ],
};

export const footerContent = {
  description: loc(
    "United Armenian Senate — светлая и понятная институциональная платформа для координации армянских общин, мандатов и участия в работе Сената.",
  ),
  contactsTitle: loc("Контакты"),
  email: "info@uasenate.org",
  phone: "+374 10 700 501",
};

export const structurePageContent = {
  eyebrow: loc("Структура мандатов"),
  title: loc("501 мандат и институциональная архитектура Сената"),
  description: loc(
    "На этой странице показаны региональные блоки, институциональные квоты, свободные места и структурные органы Всеармянского Сената.",
  ),
};

export const cecPageContent = {
  eyebrow: loc("Избирательный процесс"),
  title: loc("Центральная избирательная комиссия"),
  description: loc(
    "Единая система ЦИК полностью управляет процессом формирования Сената: от проведения онлайн-выборов и распределения 501 мандата до правовой поддержки избранных сенаторов.",
  ),
  stepsTitle: loc("Как проходят выборы"),
  stepsText: loc(
    "Процесс выстроен в три последовательных этапа — от безопасного онлайн-голосования до юридического сопровождения сенаторов.",
  ),
  steps: [
    {
      title: loc("Онлайн-выборы"),
      description: loc(
        "ЦИК организует безопасное дистанционное голосование, обеспечивает кибербезопасность и доступ для избирателей из любой точки мира.",
      ),
    },
    {
      title: loc("Распределение мандатов"),
      description: loc(
        "Проводит прозрачный подсчёт голосов, верифицирует результаты и закрепляет 501 мандат за региональными представителями.",
      ),
    },
    {
      title: loc("Правовая поддержка"),
      description: loc(
        "Обеспечивает юридическое сопровождение, помогает сенаторам войти в курс дела и координирует их дальнейшую правовую деятельность.",
      ),
    },
  ],
  factsTitle: loc("Общая информация и легитимность"),
  factsText: loc(
    "Ключевые параметры избирательного процесса Всеармянского сената.",
  ),
  facts: [
    {
      value: loc("Онлайн"),
      label: loc("Формат выборов"),
      description: loc("Голосование проводится дистанционно, в режиме онлайн."),
    },
    {
      value: "~300 000",
      label: loc("Избирателей со всего мира"),
      description: loc(
        "Ожидаемая явка призвана обеспечить легитимность выборов.",
      ),
    },
    {
      value: "501",
      label: loc("Сенатор"),
      description: loc(
        "Общее число мандатов не может быть менее 499 и более 501. Выборы завершаются, когда состав полностью укомплектован.",
      ),
    },
    {
      value: loc("5 лет"),
      label: loc("Срок полномочий"),
      description: loc(
        "На такой срок избираются сенаторы (кроме пожизненных).",
      ),
    },
    {
      value: "F-67075",
      label: loc("Правовая база"),
      description: loc(
        "Выборы основаны на справочнике Совета Европы «Применение международных избирательных стандартов» (2016).",
      ),
    },
  ],
  structureTitle: loc("Структура комиссий"),
  structureText: loc(
    "Систему координируют штаб-квартира и четыре территориальных центра. Контроль за процессом выборов берёт на себя ЦИК в США (Лос-Анджелес).",
  ),
  hq: {
    title: loc("Штаб-квартира"),
    city: loc("Берлин, Германия"),
    head: loc("Арам Мкртчян"),
    flag: "de",
  },
  centers: [
    { city: loc("Ереван, Армения"), head: loc("Ашот Саркисян"), flag: "am" },
    { city: loc("Москва, Россия"), head: loc("Арсен Абраамян"), flag: "ru" },
    { city: loc("Лос-Анджелес, США"), head: loc("Ваге Месропян"), flag: "us" },
    { city: loc("Вена, ЕС"), head: loc("Геворг Григорян"), flag: "eu" },
  ],
  legalTitle: loc("Международно-правовая основа"),
  legalText: loc(
    "Деятельность Комиссии и процедура формирования Сената регламентированы международными нормами.",
  ),
  legalCards: [
    {
      title: loc("Совет Европы"),
      badge: "F-67075",
      description: loc(
        "Методология и правила голосования опираются на справочник Совета Европы «Применение международных избирательных стандартов» (Council of Europe, Strasbourg, F-67075).",
      ),
    },
    {
      title: loc("Принципы гуманитарного права"),
      badge: "jus in bello",
      description: loc(
        "Комиссия руководствуется принципами международного гуманитарного права, обеспечивая защиту прав и равный доступ к голосованию для всех участников.",
      ),
    },
  ],
  ctaTitle: loc("Выдвижение кандидатуры"),
  ctaText: loc(
    "Кандидатом может стать армянин, достигший 35 лет и обладающий определённым общественным авторитетом, независимо от места жительства. Приём заявок и регистрация кандидатов проходят онлайн.",
  ),
  ctaButton: loc("Подать заявку"),
};

export function getAlternates(locale: Locale, route: StaticRoute) {
  return {
    canonical: getCanonicalUrl(locale, route),
    languages: {
      hy: getCanonicalUrl("hy", route),
      ru: getCanonicalUrl("ru", route),
      en: getCanonicalUrl("en", route),
    },
  };
}

export function getFreeSeats(
  block: Pick<MandateBlock, "seatsTotal" | "seatsOccupied">,
) {
  return block.seatsTotal - block.seatsOccupied;
}

export function getMandateOverview(blocks: MandateBlock[]) {
  const seatsTotal = blocks.reduce((sum, item) => sum + item.seatsTotal, 0);
  const seatsOccupied = blocks.reduce(
    (sum, item) => sum + item.seatsOccupied,
    0,
  );
  const candidates = blocks.reduce((sum, item) => sum + item.candidates, 0);
  const seatsFree = seatsTotal - seatsOccupied;

  return {
    seatsTotal,
    seatsOccupied,
    candidates,
    seatsFree,
  };
}

export function findRegionById(id: string) {
  return mandateRegions.find((item) => item.id === id);
}

export function findPersonById(id: string) {
  return (
    regionSenators.find((item) => item.id === id) ??
    regionCandidates.find((item) => item.id === id)
  );
}

export const allPeople: PersonCard[] = [...regionSenators, ...regionCandidates];
