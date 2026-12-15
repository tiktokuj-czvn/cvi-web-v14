/* Segment: mladí 18–26 (studenti), stránka v češtině a angličtině (obsah totožný, jen přeložený).
 * Další segment (např. vi/rodice, nostrifikace) = nový soubor podle tohoto vzoru
 * + vlastní HTML stránka, která načte svůj segment a sdílené assets/app.js a assets/app.css.
 * Pořadí sekcí určuje pole `sections` (id sekcí v šabloně index.html).
 */
window.CVI_SEGMENT = {
  id: 'mladi-cz',
  langs: ['cs', 'en'],
  defaultLang: 'cs',

  /* ===== JEDINÉ MÍSTO PRO POČET VOLNÝCH MÍST =====
   * null = zobrazí se jen „První várka: 30 míst“ (bez čísla).
   * Číslo (např. 12) = „První várka 30 míst, zbývá 12“. Počet určuje tým. Nikdy „z 300“.
   */
  spotsTotal: 30,
  spotsLeft: null,

  /* Náhled pro tým: true = viditelné poznámky „sem fotky / výpovědi / loga“
   * a upozornění, že formulář nic neodesílá. Před ostrým nasazením přepnout na false. */
  preview: true,

  /* Odkaz na samostatnou stránku jiné skupiny (není to překlad této stránky). */
  otherAudience: { href: 'vi/index.html', label: 'Tiếng Việt · cho phụ huynh', lang: 'vi' },

  sections: ['hero', 'kviz', 'cesta', 'dukaz', 'prihlaska', 'otazky'],

  quiz: [
    { id: 'topic', options: ['skola', 'prace', 'podnikani', 'nevim'] },
    { id: 'status', options: ['studuju', 'pracuju', 'hledam'] },
    { id: 'when', options: ['hned', 'brzy', 'pozdeji'] }
  ],

  /* Obrázek do karty výsledku podle tématu */
  topicImage: { skola: 'skola', prace: 'prace', podnikani: 'podnikani', nevim: 'kariera' },

  text: {
    cs: {
      htmlTitle: 'Kariérní start zdarma | Czech Viet Institute',
      metaDesc: 'Bezplatný program pro mladé od 15 do 26 let: poradenství, vzdělávání, doučování a mentoring. Škola, práce, nebo podnikání v Česku.',
      skip: 'Přeskočit na kvíz',
      langGroup: 'Jazyk stránky',
      euAlt: 'Spolufinancováno Evropskou unií',
      cviAlt: 'Czech Viet Institute',

      heroKicker: 'Kariérní start a moje budoucnost · bezplatný program',
      heroTitle: 'Najdi svůj směr v Česku.',
      heroTitleAccent: 'S mentorem po boku.',
      heroLead: 'Škola, práce, nebo vlastní podnikání? Bezplatné poradenství, vzdělávací aktivity a mentoring ti pomohou najít vlastní směr a udělat další krok v Česku. Pro mladé od 15 do 26 let.',
      heroCta: 'Zjisti, jak ti pomůžeme, za 1 minutu',
      heroCtaNote: '3 krátké otázky. Nic neplatíš.',
      benefits: [
        ['Zdarma', 'spolufinancováno EU'],
        ['Osobní mentor', 'provede tě dalšími kroky'],
        ['Poradenství a vzdělávání', 'konzultace, kurzy, doučování'],
        ['Certifikát', 'za absolvované vzdělávací kurzy'],
        ['Osobně v Praze', 'například v SAPĚ'],
        ['Česky i vietnamsky', 'jak ti to vyhovuje']
      ],
      stickyCta: 'Zjisti za 1 minutu',
      stickyDone: 'Dokončit přihlášku',

      quizTag: 'Za 1 minutu',
      quizTitle: 'Zjisti, jak ti pomůžeme',
      quizStep: 'Otázka {n} ze {m}',
      back: 'Zpět',
      questions: {
        topic: 'Co teď řešíš?',
        status: 'Kde teď jsi?',
        when: 'Kdy chceš začít?'
      },
      options: {
        skola: ['Školu', 'výběr, přihlášky, doučování, čeština'],
        prace: ['Práci', 'hledání, rekvalifikace, uznání vzdělání'],
        podnikani: ['Podnikání', 'nápad, plán, první kroky'],
        nevim: ['Nevím kam dál', 'chci najít směr'],
        studuju: ['Studuju', 'střední nebo vysokou školu'],
        pracuju: ['Pracuju', 'na brigádě nebo na plný úvazek'],
        hledam: ['Hledám', 'práci nebo co dál'],
        hned: ['Co nejdřív', 'chci se pohnout hned'],
        brzy: ['Během pár týdnů', 'až si to srovnám'],
        pozdeji: ['Zatím se rozhlížím', 'chci vědět víc']
      },

      resTitle: 'Tvůj kariérní start',
      resFree: 'Zdarma',
      resFor: { studuju: 'Pro studenta', pracuju: 'Při práci', hledam: 'Na cestě k dalšímu kroku' },
      resWhen: { hned: 'Start: co nejdřív', brzy: 'Start: během pár týdnů', pozdeji: 'Start: až budeš chtít' },
      resMentor: 'Osobní mentor',
      mentorLine: {
        skola: 'Probere s tebou výběr školy a oboru a přípravu na další krok.',
        prace: 'Pomůže ti zorientovat se v hledání práce, ve smlouvě a v tvých právech.',
        podnikani: 'Pomůže ti ujasnit nápad a plán. Založení podnikání přijde až jako další krok.',
        nevim: 'Probere s tebou zkušenosti, zájmy a silné stránky. Společně najdete směr.'
      },
      resWorkshops: 'Poradenství a vzdělávání',
      workshops: {
        skola: ['Přihlášky a přijímačky', 'Doučování a čeština ke studiu'],
        prace: ['Hledání práce a tvoje práva', 'Uznání vzdělání a rekvalifikace'],
        podnikani: ['Konzultace podnikatelského záměru', 'Právní a administrativní kroky'],
        nevim: ['Silné stránky a kariérní plán', 'Životopis a pohovor nanečisto']
      },
      workshopNote: 'Podle potřeby individuální či skupinové poradenství, konzultace, kurzy, doučování nebo mentoring.',
      resCert: 'Certifikát',
      resCertLine: 'po absolvování vzdělávacích kurzů',
      resNext: 'Poslední krok: nech nám kontakt a tým se ti ozve.',
      restart: 'Projít znovu',

      fName: 'Jméno',
      fPhone: 'Telefon nebo Zalo',
      fPhoneHint: 'Ozveme se tam, kde ti to vyhovuje.',
      fAge: 'Věk',
      fAgePick: 'Vyber',
      fTopic: 'Co řešíš',
      fEmail: 'E-mail (nepovinné)',
      fEmailHint: 'Hodí se, když chceš novinky e-mailem.',
      fNews: 'Chci dostávat novinky a pozvánky na akce Institutu e-mailem nebo přes Zalo. Odhlásit se můžu kdykoli.',
      fInfo: 'Odesláním formuláře se registruješ jako zájemce o projekt Kariérní start a moje budoucnost a předáváš své údaje Česko-vietnamskému vzdělávacímu institutu, z. s. (Czech Viet Institute). Ten je použije jen k tomu, aby se ti ozval. Zapojení do projektu závisí na splnění podmínek cílové skupiny.',
      fPrivacy: 'Zásady ochrany osobních údajů',
      fSubmit: 'Chci se zapojit zdarma',
      fNote: 'Přihláška zatím nepotvrzuje účast. Podmínky s tebou ověří tým.',
      fPrefill: 'Z kvízu:',
      fChange: 'Změnit',
      errName: 'Napiš své jméno.',
      errPhone: 'Napiš telefon nebo Zalo (aspoň 9 číslic).',
      errAge: 'Vyber věk.',
      errTopic: 'Vyber, co řešíš.',
      errEmail: 'Zkontroluj e-mail, něco v něm chybí.',
      okTitle: 'Díky, {name}! Máme to.',
      okText: 'Tým Institutu se ti ozve na {phone}, ověří s tebou podmínky a domluví první konzultaci s mentorem.',
      okMore: 'Mezitím mrkni na časté otázky',
      previewNote: 'Náhled: formulář zatím nic neodesílá.',

      jTag: 'Jak to probíhá',
      jTitle: 'Pět kroků od přihlášky k dalšímu kroku',
      steps: [
        ['Registrace', 'Vyplníš krátký formulář. Zabere to minutu.'],
        ['Ověření podmínek', 'Tým s tebou ověří věk, pobyt a další podmínky účasti. Nejsi si jistý? Zeptej se.'],
        ['Konzultace s mentorem', 'Probereš svou situaci, zájmy a cíle. Nemusíš předem vědět, kudy dál.'],
        ['Poskytování podpory', 'Podle tvých potřeb individuální či skupinové poradenství, konzultace, vzdělávání, doučování nebo mentoring.'],
        ['Vyhodnocení pokroku', 'Společně zhodnotíme, kam ses posunul. Po absolvování vzdělávacích kurzů můžeš získat certifikát.']
      ],
      chatTitle: 'Mentor Kariérní start',
      chatLabel: 'Ukázka, jak může vypadat domluva s mentorem',
      chatNote: 'Ilustrační ukázka, ne skutečná konverzace.',
      chat: [
        ['me', 'Ahoj, nevím, jestli jít dál studovat, nebo do práce.'],
        ['mentor', 'To je v pohodě. Na konzultaci projdeme, co tě baví a jaké máš možnosti.'],
        ['me', 'A můžu přijít i s nápadem na podnikání?'],
        ['mentor', 'Jasně. Nejdřív probereme tvůj záměr a plán. Pošlu ti termín konzultace.']
      ],
      certTag: 'Na konci',
      certHeading: 'Certifikát za absolvované kurzy',
      certTitle: 'Certifikát o absolvování',
      certName: 'Tvoje jméno',
      certLine: 'absolvoval/a kurzy programu',
      certProgram: 'Kariérní start a moje budoucnost',
      certSample: 'Ukázka. Finální podobu certifikátu určí Institut.',

      pTag: 'Fakta o projektu',
      pTitle: 'Program s jasnými pravidly',
      facts: [
        ['Projekt OP AMIF', 'Kariérní start a moje budoucnost je spolufinancován Evropskou unií a ze státního rozpočtu ČR.'],
        ['1. 10. 2026 až 30. 9. 2028', 'Období realizace projektu.'],
        ['Praha', 'Hlavně osobně v Praze, například v SAPĚ. Některé aktivity mohou být online, zavádíme je postupně.'],
        ['15 až 26 let včetně', 'Věk 15 až 26 let včetně. Státní příslušníci třetích zemí, včetně osob bez státní příslušnosti nebo s nevymezenou státní příslušností, s oprávněným pobytem v ČR na základě oprávnění k pobytu nad 90 dní, v řízení o tomto oprávnění, nebo s udělenou dočasnou či mezinárodní ochranou. Podmínky ověří tým.']
      ],
      gallery: [['Škola', 'výběr školy, přihlášky, přijímačky, doučování, čeština'], ['Práce', 'hledání práce, smlouva, uznání vzdělání, rekvalifikace'], ['Kariéra', 'silné stránky, kariérní plán, životopis, pohovor'], ['Podnikání', 'konzultace záměru, právní a administrativní kroky']],
      galleryLabel: 'Čím se v programu zabýváme',

      aTag: 'Přihláška',
      aTitle: 'Začni teď. Zabere to minutu.',
      aLead: 'Nech nám kontakt. Tým se ti ozve, ověří podmínky a domluví první konzultaci.',
      spots: 'První várka: {total} míst',
      spotsLeft: 'První várka {total} míst, zbývá {left}',

      faqTag: 'Časté otázky',
      faqTitle: 'Než se přihlásíš',
      faqContact: 'Nenašel jsi odpověď? Napiš na',
      faqMore: 'Zobrazit další otázky ({n})',

      footFunding: 'Spolufinancováno Evropskou unií',
      footText: 'Kariérní start a moje budoucnost je spolufinancován Evropskou unií v rámci OP AMIF a ze státního rozpočtu České republiky.',
      footProject: 'Informace o projektu'
    },

    en: {
      htmlTitle: 'Free Career Start | Czech Viet Institute',
      metaDesc: 'A free programme for young people aged 15 to 26: guidance, learning, tutoring and mentoring. School, work or business in Czechia.',
      skip: 'Skip to the quiz',
      langGroup: 'Page language',
      euAlt: 'Co-funded by the European Union',
      cviAlt: 'Czech Viet Institute',

      heroKicker: 'Career Start and My Future · free programme',
      heroTitle: 'Find your direction in Czechia.',
      heroTitleAccent: 'With a mentor by your side.',
      heroLead: 'School, work or your own business? Free guidance, learning activities and mentoring help you find your own direction and take the next step in Czechia. For young people aged 15 to 26.',
      heroCta: 'See how we can help you in 1 minute',
      heroCtaNote: '3 quick questions. It’s free.',
      benefits: [
        ['Free', 'co-funded by the EU'],
        ['Personal mentor', 'guides you step by step'],
        ['Guidance and learning', 'consultations, courses, tutoring'],
        ['Certificate', 'for completed training courses'],
        ['In person in Prague', 'for example at SAPA'],
        ['Czech and Vietnamese', 'whichever suits you']
      ],
      stickyCta: 'Find out in 1 minute',
      stickyDone: 'Finish sign-up',

      quizTag: '1 minute',
      quizTitle: 'See how we can help you',
      quizStep: 'Question {n} of {m}',
      back: 'Back',
      questions: {
        topic: 'What’s on your mind right now?',
        status: 'Where are you at the moment?',
        when: 'When do you want to start?'
      },
      options: {
        skola: ['School', 'choosing, applying, tutoring, Czech'],
        prace: ['Work', 'job search, retraining, recognition'],
        podnikani: ['Business', 'idea, plan, first steps'],
        nevim: ['Not sure yet', 'I want to find my direction'],
        studuju: ['Studying', 'secondary school or university'],
        pracuju: ['Working', 'part-time or full-time'],
        hledam: ['Looking', 'for a job or what’s next'],
        hned: ['As soon as possible', 'I’m ready to move'],
        brzy: ['In a few weeks', 'once I’ve sorted things out'],
        pozdeji: ['Just looking for now', 'I want to know more']
      },

      resTitle: 'Your career start',
      resFree: 'Free',
      resFor: { studuju: 'While you study', pracuju: 'Alongside your job', hledam: 'On the way to your next step' },
      resWhen: { hned: 'Start: as soon as possible', brzy: 'Start: in a few weeks', pozdeji: 'Start: whenever you’re ready' },
      resMentor: 'Personal mentor',
      mentorLine: {
        skola: 'Talks through schools, subjects and your next step with you.',
        prace: 'Helps you find your way around job hunting, contracts and your rights.',
        podnikani: 'Helps you sharpen your idea and plan. Setting up the business comes later.',
        nevim: 'Looks at your experience, interests and strengths. Together you find a direction.'
      },
      resWorkshops: 'Guidance and learning',
      workshops: {
        skola: ['Applications and entrance exams', 'Tutoring and Czech for studying'],
        prace: ['Finding work and your rights', 'Recognition of education and retraining'],
        podnikani: ['Business plan consultation', 'Legal and admin steps'],
        nevim: ['Strengths and a career plan', 'CV and a practice interview']
      },
      workshopNote: 'Depending on your needs: individual or group guidance, consultations, courses, tutoring or mentoring.',
      resCert: 'Certificate',
      resCertLine: 'when you complete the courses',
      resNext: 'Last step: leave your contact and the team will get in touch.',
      restart: 'Start again',

      fName: 'Name',
      fPhone: 'Phone or Zalo',
      fPhoneHint: 'We’ll reach you wherever suits you.',
      fAge: 'Age',
      fAgePick: 'Choose',
      fTopic: 'What you need help with',
      fEmail: 'E-mail (optional)',
      fEmailHint: 'Useful if you want news by e-mail.',
      fNews: 'I want to receive news and event invitations from the Institute by e-mail or Zalo. I can unsubscribe at any time.',
      fInfo: 'By sending the form, you register your interest in the Career Start and My Future project and give your details to Česko-vietnamský vzdělávací institut, z. s. (Czech Viet Institute), which will use them only to contact you. Participation in the project depends on meeting the target group conditions.',
      fPrivacy: 'Privacy policy',
      fSubmit: 'Join for free',
      fNote: 'Signing up doesn’t confirm your place yet. The team checks the conditions with you.',
      fPrefill: 'From the quiz:',
      fChange: 'Change',
      errName: 'Please add your name.',
      errPhone: 'Please add a phone number or Zalo (at least 9 digits).',
      errAge: 'Please choose your age.',
      errTopic: 'Please choose what you need help with.',
      errEmail: 'Please check your e-mail address.',
      okTitle: 'Thanks, {name}! We’ve got it.',
      okText: 'The Institute team will contact you on {phone}, check the conditions with you and book your first consultation with a mentor.',
      okMore: 'Meanwhile, have a look at the FAQ',
      previewNote: 'Preview: the form doesn’t send anything yet.',

      jTag: 'How it works',
      jTitle: 'Five steps to your next move',
      steps: [
        ['Sign up', 'Fill in a short form. It takes a minute.'],
        ['Eligibility check', 'The team checks your age, residence and other conditions with you. Not sure? Just ask.'],
        ['Meet your mentor', 'Talk through your situation, interests and goals. You don’t need to have it all figured out.'],
        ['Support', 'Depending on your needs: individual or group guidance, consultations, learning, tutoring or mentoring.'],
        ['Progress review', 'Together we look at how far you have come. Completing the training courses can earn you a certificate.']
      ],
      chatTitle: 'Career Start mentor',
      chatLabel: 'What a chat with a mentor can look like',
      chatNote: 'Illustrative example, not a real conversation.',
      chat: [
        ['me', 'Hi, I can’t decide whether to keep studying or start working.'],
        ['mentor', 'That’s totally fine. At the consultation we’ll look at what you enjoy and what your options are.'],
        ['me', 'Can I bring a business idea too?'],
        ['mentor', 'Sure. First we’ll talk through your idea and plan. I’ll send you a consultation date.']
      ],
      certTag: 'At the finish',
      certHeading: 'A certificate for completed courses',
      certTitle: 'Certificate of completion',
      certName: 'Your name',
      certLine: 'has completed the courses of the programme',
      certProgram: 'Career Start and My Future',
      certSample: 'Sample only. The Institute decides the final design.',

      pTag: 'About the project',
      pTitle: 'A programme with clear rules',
      facts: [
        ['OP AMIF project', 'Career Start and My Future is co-funded by the European Union and the state budget of the Czech Republic.'],
        ['1 Oct 2026 to 30 Sep 2028', 'Project period.'],
        ['Prague', 'Mainly in person in Prague, for example at SAPA. Some activities may move online gradually.'],
        ['Ages 15 to 26 inclusive', 'Aged 15 to 26 inclusive. Third-country nationals, including stateless people or people with undetermined nationality, legally residing in Czechia on the basis of a residence permit for more than 90 days, in proceedings for such a permit, or granted temporary or international protection. The team checks eligibility.']
      ],
      gallery: [['School', 'choosing a school, applications, exams, tutoring, Czech'], ['Work', 'job search, contracts, recognition, retraining'], ['Career', 'strengths, career plan, CV, interview'], ['Business', 'business plan consultation, legal and admin steps']],
      galleryLabel: 'What we work on together',

      aTag: 'Sign up',
      aTitle: 'Start now. It takes a minute.',
      aLead: 'Leave your contact. The team will get in touch, check the conditions and book your first consultation.',
      spots: 'First intake: {total} places',
      spotsLeft: 'First intake of {total} places, {left} left',

      faqTag: 'FAQ',
      faqTitle: 'Before you sign up',
      faqContact: 'Didn’t find your answer? Email',
      faqMore: 'Show more questions ({n})',

      footFunding: 'Co-funded by the European Union',
      footText: 'Career Start and My Future is co-funded by the European Union through OP AMIF and the state budget of the Czech Republic.',
      footProject: 'Project information'
    }
  },

  /* FAQ převzaté z v13 faq.js (ověřená tvrzení), podmínky doplněny podle Ivety 11. 12. */
  faq: {
    cs: [
      ['Kolik program stojí?', 'Aktivity programu jsou zdarma. Program je spolufinancován Evropskou unií. Spojuje individuální poradenství, konzultace, doučování, jazykovou přípravu, pomoc s administrativou, vzdělávací programy a mentoring.'],
      ['Pro koho je program?', 'Pro mladé od 15 do 26 let včetně, kteří jsou státními příslušníky třetích zemí (mimo EU), včetně osob bez státní příslušnosti nebo s nevymezenou státní příslušností.'],
      ['Jaké jsou pobytové podmínky?', 'Oprávněný pobyt v ČR na základě oprávnění k pobytu nad 90 dní, řízení o tomto oprávnění, nebo udělená dočasná či mezinárodní ochrana. Pozor, nestačí jen pobývat v Česku déle než 90 dní, jde o oprávnění k pobytu. Podmínky ověří tým při registraci.'],
      ['Co se stane po přihlášení?', 'Tým s tebou ověří podmínky a domluví první konzultaci. Potom začneš pracovat na svém plánu.'],
      ['Kde probíhají aktivity?', 'Aktivity probíhají hlavně osobně v Praze, například v SAPĚ. Některé aktivity mohou být online; online formu zavádíme postupně podle potřeb studentů. Přesné místo a čas ti potvrdí tým.'],
      ['Jak zjistím termíny aktivit?', 'Kurzy a skupinové aktivity se vypisují podle potřeby. Mentor doporučí vhodnou aktivitu a dá vědět termín. Když termín nestihneš, můžeš se domluvit na jiném. Nejde o jeden pevný rozvrh pro všechny.'],
      ['Dostanu certifikát?', 'Certifikát mohou získat účastníci, kteří absolvují vzdělávací kurzy programu. Pokud využiješ jen individuální poradenství, certifikát se nevydává automaticky. Podmínky ti potvrdí tým.'],
      ['Pomůžete s výběrem školy?', 'Probereme výběr školy a oboru, tvoje zájmy a přípravu na další krok.'],
      ['Co přihlášky, přijímačky a čeština?', 'Pomůžeme s přihláškami a přípravou na přijímací zkoušky, nabízíme také doučování. Součástí podpory je i čeština potřebná ke studiu.'],
      ['Jak mi pomůžete s prací?', 'Pomůžeme s hledáním práce a orientací v pracovních možnostech, pracovní smlouvě, podmínkách a tvých právech.'],
      ['Řešíte vzdělání získané v zahraničí?', 'Ano. Nabízíme individuální pomoc s nostrifikací, uznáváním zahraničních kvalifikací a možnostmi rekvalifikace. Konkrétní situaci probereš s týmem.'],
      ['Co zahrnuje kariérní poradenství?', 'S mentorem najdeš silné stránky a sestavíte kariérní plán. Přidáme životopis i pohovor nanečisto.'],
      ['Můžu přijít s nápadem na podnikání?', 'Ano, nemusíš mít hotový byznys. Nejdřív si ujasníš nápad a podnikatelský plán. Nabízíme individuální konzultace podnikatelského záměru, právní a administrativní aspekty zahájení podnikání, kurzy základů podnikání, daní a účetnictví, mentoring a lidi z praxe. Založení podnikání přichází až jako další krok.'],
      ['Co když ještě nevím, co chci?', 'Mentor s tebou probere zkušenosti, zájmy a praktické možnosti. Nejde o automatický test osobnosti.'],
      ['Může na konzultaci přijít rodič?', 'Ano, rodič může být přítomen. U mladších 18 let tým potvrdí, zda je jeho účast potřeba.']
    ],
    en: [
      ['How much does it cost?', 'Programme activities are free. The programme is co-funded by the European Union and combines individual guidance, consultations, tutoring, language preparation, help with paperwork, learning programmes and mentoring.'],
      ['Who is the programme for?', 'For young people aged 15 to 26 inclusive who are third-country (non-EU) nationals, including stateless people or people with undetermined nationality.'],
      ['What are the residence conditions?', 'Legal residence in Czechia based on a residence permit for more than 90 days, proceedings for such a permit, or granted temporary or international protection. Simply staying in Czechia for over 90 days is not enough, you need the permit. The team checks the conditions during registration.'],
      ['What happens after I sign up?', 'The team checks the conditions with you and books your first consultation. Then you start working on your plan.'],
      ['Where do activities take place?', 'Activities take place mainly in person in Prague, for example at SAPA. Some activities may be online, introduced gradually according to students’ needs. The team confirms the exact place and time.'],
      ['How do I find out activity dates?', 'Courses and group activities are arranged according to need. Your mentor recommends suitable activities and shares the dates. If you miss one, you can agree on another date. There is no single fixed timetable for everyone.'],
      ['Will I get a certificate?', 'Participants who complete the programme’s training courses can receive a certificate. Individual guidance alone does not automatically come with one. The team confirms the conditions.'],
      ['Can you help me choose a school?', 'We talk through schools and subjects, your interests and how to prepare for your next step.'],
      ['What about applications, entrance exams and Czech?', 'We help with applications and preparing for entrance exams, and we offer tutoring. Support also includes the Czech you need for studying.'],
      ['How can you help me with work?', 'We help you look for work and understand your options, employment contracts, working conditions and your rights.'],
      ['Do you help with qualifications from abroad?', 'Yes. We offer individual help with nostrification, recognition of foreign qualifications and retraining options. You discuss your specific situation with the team.'],
      ['What does career guidance include?', 'With a mentor you find your strengths and build a career plan. We add your CV and a practice interview.'],
      ['Can I come with a business idea?', 'Yes, you don’t need an established business. First you clarify your idea and business plan. We offer individual consultations on your business plan, the legal and administrative side of starting a business, courses in business, tax and accounting basics, mentoring and people with real experience. Setting up the business comes later.'],
      ['What if I don’t know what I want yet?', 'A mentor talks through your experience, interests and practical options with you. It’s not an automated personality test.'],
      ['Can a parent come to the consultation?', 'Yes, a parent can be there. For under-18s the team confirms whether a parent needs to attend.']
    ]
  }
};
