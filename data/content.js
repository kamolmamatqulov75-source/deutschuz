/* ==========================================================================
   DeutschUz — Alphabet, Pronunciation Rules, Dialogues, Quizzes & FAQ
   ========================================================================== */

window.ALPHABET_DATA = [
  { l: 'A a', say: 'A', sound: '[aː]', ex: 'Apfel', uz: 'olma' },
  { l: 'B b', say: 'Be', sound: '[beː]', ex: 'Buch', uz: 'kitob' },
  { l: 'C c', say: 'Ce', sound: '[tseː]', ex: 'Café', uz: 'kafe' },
  { l: 'D d', say: 'De', sound: '[deː]', ex: 'Danke', uz: 'rahmat' },
  { l: 'E e', say: 'E', sound: '[eː]', ex: 'Essen', uz: 'taom' },
  { l: 'F f', say: 'Ef', sound: '[ɛf]', ex: 'Fenster', uz: 'deraza' },
  { l: 'G g', say: 'Ge', sound: '[ɡeː]', ex: 'Garten', uz: 'bog‘' },
  { l: 'H h', say: 'Ha', sound: '[haː]', ex: 'Haus', uz: 'uy' },
  { l: 'I i', say: 'I', sound: '[iː]', ex: 'Insel', uz: 'orol' },
  { l: 'J j', say: 'Jott', sound: '[jɔt]', ex: 'Jahr', uz: 'yil' },
  { l: 'K k', say: 'Ka', sound: '[kaː]', ex: 'Kaffee', uz: 'qahva' },
  { l: 'L l', say: 'El', sound: '[ɛl]', ex: 'Lampe', uz: 'chiroq' },
  { l: 'M m', say: 'Em', sound: '[ɛm]', ex: 'Mutter', uz: 'ona' },
  { l: 'N n', say: 'En', sound: '[ɛn]', ex: 'Name', uz: 'ism' },
  { l: 'O o', say: 'O', sound: '[oː]', ex: 'Obst', uz: 'meva' },
  { l: 'P p', say: 'Pe', sound: '[peː]', ex: 'Papier', uz: 'qog‘oz' },
  { l: 'Q q', say: 'Ku', sound: '[kuː]', ex: 'Quelle', uz: 'manba' },
  { l: 'R r', say: 'Er', sound: '[ɛʁ]', ex: 'Regen', uz: 'yomg‘ir' },
  { l: 'S s', say: 'Es', sound: '[ɛs]', ex: 'Sonne', uz: 'quyosh' },
  { l: 'T t', say: 'Te', sound: '[teː]', ex: 'Tisch', uz: 'stol' },
  { l: 'U u', say: 'U', sound: '[uː]', ex: 'Uhr', uz: 'soat' },
  { l: 'V v', say: 'Fau', sound: '[faʊ̯]', ex: 'Vater', uz: 'ota' },
  { l: 'W w', say: 'We', sound: '[veː]', ex: 'Wasser', uz: 'suv' },
  { l: 'X x', say: 'Ix', sound: '[ɪks]', ex: 'Taxi', uz: 'taksi' },
  { l: 'Y y', say: 'Ypsilon', sound: '[ˈʏpsilɔn]', ex: 'System', uz: 'tizim' },
  { l: 'Z z', say: 'Zett', sound: '[tsɛt]', ex: 'Zeit', uz: 'vaqt' },
  { l: 'Ä ä', say: 'Ä', sound: '[ɛː]', ex: 'Äpfel', uz: 'olmalar', umlaut: true },
  { l: 'Ö ö', say: 'Ö', sound: '[øː]', ex: 'schön', uz: 'chiroyli', umlaut: true },
  { l: 'Ü ü', say: 'Ü', sound: '[yː]', ex: 'Tür', uz: 'eshik', umlaut: true },
  { l: 'ß', say: 'Eszett', sound: '[ˈɛstsɛt]', ex: 'Straße', uz: 'ko‘cha', umlaut: true }
];

window.PRONUNCIATION_COMBOS = [
  { combo: 'ei / ai', ipa: '[ay]', desc: 'Doim “ay” deb o‘qiladi.', ex: 'mein, zwei, Freiheit, Mai' },
  { combo: 'ie', ipa: '[ii:]', desc: 'Cho‘ziq “i” deb o‘qiladi.', ex: 'Liebe, sieben, Musik, spielen' },
  { combo: 'eu / äu', ipa: '[oy]', desc: 'Doim “oy” deb o‘qiladi.', ex: 'Deutsch, heute, Häuser, Freund' },
  { combo: 'sch', ipa: '[sh]', desc: '“Sh” tovushini beradi.', ex: 'Schule, Tisch, sprechen, schön' },
  { combo: 'sp / st', ipa: '[shp / sht]', desc: 'So‘z/bo‘g‘in boshida “shp/sht”.', ex: 'Sport, Stadt, Straße, sprechen' },
  { combo: 'ch (e,i,ä,ö,ü)', ipa: '[x′ yumshoq]', desc: 'Old qator unlidan keyin yumshoq “x/h” (ich-Laut).', ex: 'ich, nicht, Mädchen, Bücher' },
  { combo: 'ch (a,o,u,au)', ipa: '[x qattiq]', desc: 'Orqa unlidan keyin qattiq “x” (ach-Laut).', ex: 'Buch, Nacht, doch, auch' },
  { combo: 's (unli oldida)', ipa: '[z]', desc: 'Unli oldida jarangsiz emas, “z” o‘qiladi.', ex: 'Sonne, sieben, lesen, Reise' },
  { combo: 'z / tz', ipa: '[ts]', desc: 'Har doim qattiq “ts” tovushi.', ex: 'Zeit, Zug, Platz, Katze' },
  { combo: 'v', ipa: '[f]', desc: 'Nemis so‘zlarida “f” o‘qiladi (Vater).', ex: 'Vater, vier, viel, Vogel' },
  { combo: 'w', ipa: '[v]', desc: 'Doim “v” deb o‘qiladi.', ex: 'Wasser, Woche, Wort, wo' },
  { combo: 'j', ipa: '[y]', desc: 'Doim “y” deb o‘qiladi.', ex: 'ja, Jahr, jung, Juli' },
  { combo: 'tion', ipa: '[tsion]', desc: 'So‘z oxirida “tsion”.', ex: 'Station, Information, Lektion' },
  { combo: 'ig (oxirida)', ipa: '[ix′]', desc: 'Oxirida ko‘pincha yumshoq “ix”.', ex: 'wichtig, richtig, zwanzig' },
  { combo: 'h (unli keyin)', ipa: '[cho‘ziq]', desc: 'O‘qilmaydi, oldingi unlini cho‘zadi.', ex: 'fahren, gehen, Uhr, Jahr' },
  { combo: 'ß (Eszett)', ipa: '[ss]', desc: 'Cho‘ziq unlidan keyin o‘tkir “s”.', ex: 'Straße, groß, heißen, Fuß' }
];

window.DIALOGUES_DATA = [
  {
    id: 'vorstellen',
    title: 'Tanishuv (Sich vorstellen)',
    level: 'A1',
    setting: 'Kursning birinchi kuni',
    lines: [
      { sp: 'A', role: 'Lukas', de: 'Hallo! Ich bin Lukas. Wie heißt du?', uz: 'Salom! Men Lukasman. Isming nima?' },
      { sp: 'B', role: 'Madina', de: 'Hallo Lukas! Ich heiße Madina. Freut mich!', uz: 'Salom Lukas! Ismim Madina. Tanishganimdan xursandman!' },
      { sp: 'A', role: 'Lukas', de: 'Woher kommst du, Madina?', uz: 'Qayerdansan, Madina?' },
      { sp: 'B', role: 'Madina', de: 'Ich komme aus Usbekistan, aus Taschkent. Und du?', uz: 'Men O‘zbekistondan, Toshkentdanman. Sen-chi?' },
      { sp: 'A', role: 'Lukas', de: 'Ich komme aus Köln, aber ich wohne jetzt in Berlin.', uz: 'Men Kyolndanman, lekin hozir Berlinda yashayman.' },
      { sp: 'B', role: 'Madina', de: 'Schön! Welche Sprachen sprichst du?', uz: 'Ajoyib! Qaysi tillarda gaplashasan?' },
      { sp: 'A', role: 'Lukas', de: 'Ich spreche Deutsch und Englisch. Und du lernst gerade Deutsch, oder?', uz: 'Men nemis va ingliz tillarida gapiraman. Sen esa hozir nemis tilini o‘rganyapsan, shundaymi?' },
      { sp: 'B', role: 'Madina', de: 'Ja, genau! Es macht mir viel Spaß.', uz: 'Ha, xuddi shunday! Menga juda yoqyapti.' }
    ]
  },
  {
    id: 'cafe',
    title: 'Kafeda buyurtma berish (Im Café)',
    level: 'A1',
    setting: 'Berlin markazidagi kafe',
    lines: [
      { sp: 'A', role: 'Kellner', de: 'Guten Tag! Was darf es für Sie sein?', uz: 'Xayrli kun! Sizga nima buyurtma qilay?' },
      { sp: 'B', role: 'Aziz', de: 'Guten Tag! Ich hätte gern einen Kaffee mit Milch, bitte.', uz: 'Xayrli kun! Sutli qahva olsam degandim, iltimos.' },
      { sp: 'A', role: 'Kellner', de: 'Möchten Sie auch ein Stück Kuchen dazu?', uz: 'Yoniga bir bo‘lak pirog ham xohlaysizmi?' },
      { sp: 'B', role: 'Aziz', de: 'Ja, gern! Ein Stück Apfelkuchen und ein Glas Wasser ohne Kohlensäure.', uz: 'Ha, jon deb! Bir bo‘lak olma pirogi va gazsiz bir stakan suv.' },
      { sp: 'A', role: 'Kellner', de: 'Sehr gern, kommt sofort!', uz: 'Marhamat, hozir keltiraman!' },
      { sp: 'B', role: 'Aziz', de: 'Entschuldigung, kann ich bitte zahlen? Zusammen, bitte.', uz: 'Kechirasiz, to‘lasam bo‘ladimi? Hammasi bitta hisobda, iltimos.' },
      { sp: 'A', role: 'Kellner', de: 'Das macht zusammen 8 Euro 50. Bar oder mit Karte?', uz: 'Hammasi 8 yevro 50 sent. Naqd pulmi yoki karta orqalimi?' },
      { sp: 'B', role: 'Aziz', de: 'Mit Karte, bitte. Stimmt so!', uz: 'Karta bilan, iltimos. Qaytimi kerak emas!' }
    ]
  },
  {
    id: 'weg',
    title: 'Yo‘l so‘rash (Nach dem Weg fragen)',
    level: 'A1',
    setting: 'Shahar ko‘chasi',
    lines: [
      { sp: 'B', role: 'Sardor', de: 'Entschuldigung, können Sie mir helfen? Wie komme ich zum Hauptbahnhof?', uz: 'Kechirasiz, yordam bera olasizmi? Markaziy vokzalga qanday borsam bo‘ladi?' },
      { sp: 'A', role: 'Passantin', de: 'Kein Problem! Gehen Sie hier immer geradeaus bis zur Ampel.', uz: 'Muammo yo‘q! Bu yerdan svetoforgacha to‘g‘riga yuring.' },
      { sp: 'B', role: 'Sardor', de: 'Und dann an der Ampel links oder rechts?', uz: 'Keyin svetofordan chapgami yoki o‘ngga?' },
      { sp: 'A', role: 'Passantin', de: 'Biegen Sie rechts ab. Nach etwa zweihundert Metern sehen Sie den Bahnhof auf der linken Seite.', uz: 'O‘ngga buriling. Taxminan ikki yuz metrdan keyin chap tomonda vokzalni ko‘rasiz.' },
      { sp: 'B', role: 'Sardor', de: 'Wie lange dauert das zu Fuß?', uz: 'Piyoda qancha vaqt ketadi?' },
      { sp: 'A', role: 'Passantin', de: 'Ungefähr zehn Minuten. Sie können aber auch die U-Bahn nehmen.', uz: 'Taxminan o‘n daqiqa. Lekin metrodan ham foydalanishingiz mumkin.' },
      { sp: 'B', role: 'Sardor', de: 'Vielen Dank für die Auskunft!', uz: 'Ma’lumot uchun katta rahmat!' }
    ]
  },
  {
    id: 'arzt',
    title: 'Shifokor qabulida (Beim Arzt)',
    level: 'A2',
    setting: 'Poliklinika',
    lines: [
      { sp: 'A', role: 'Ärztin', de: 'Guten Tag! Was fehlt Ihnen denn?', uz: 'Xayrli kun! Sizni nima bezovta qilyapti?' },
      { sp: 'B', role: 'Dilnoza', de: 'Seit gestern habe ich Halsschmerzen und leichtes Fieber.', uz: 'Kechadan beri tomog‘im og‘riyapti va biroz isitmam bor.' },
      { sp: 'A', role: 'Ärztin', de: 'Haben Sie auch Husten oder Kopfschmerzen?', uz: 'Yo‘tal yoki bosh og‘rig‘i ham bormi?' },
      { sp: 'B', role: 'Dilnoza', de: 'Ja, mein Kopf tut ziemlich weh und ich bin sehr müde.', uz: 'Ha, boshim ancha og‘riyapti va juda charchaganman.' },
      { sp: 'A', role: 'Ärztin', de: 'Sie haben eine starke Erkältung. Ich schreibe Ihnen ein Rezept und eine Krankmeldung für drei Tage aus.', uz: 'Sizda kuchli shamollash bor. Men sizga retsept va uch kunlik mehnatga layoqatsizlik varaqasini yozib beraman.' },
      { sp: 'B', role: 'Dilnoza', de: 'Vielen Dank, Frau Doktor! Soll ich viel Tee trinken?', uz: 'Katta rahmat, doktor! Ko‘p choy ichishim kerakmi?' },
      { sp: 'A', role: 'Ärztin', de: 'Ja, trinken Sie viel warmen Tee und ruhen Sie sich gut aus. Gute Besserung!', uz: 'Ha, ko‘p issiq choy iching va yaxshi dam oling. Tezroq sog‘ayib keting!' }
    ]
  },
  {
    id: 'hotel',
    title: 'Mehmonxonada (Im Hotel)',
    level: 'A2',
    setting: 'Myunxen mehmonxonasi',
    lines: [
      { sp: 'B', role: 'Timur', de: 'Guten Abend! Ich habe ein Einzelzimmer auf den Namen Karimov reserviert.', uz: 'Xayrli kech! Karimov nomiga bir kishilik xona band qilgan edim.' },
      { sp: 'A', role: 'Rezeption', de: 'Herzlich willkommen! Darf ich kurz Ihren Reisepass sehen?', uz: 'Xush kelibsiz! Pasportingizni qisqacha ko‘rsam bo‘ladimi?' },
      { sp: 'B', role: 'Timur', de: 'Natürlich, hier bitte. Ist das Frühstück inklusive?', uz: 'Albatta, mana marhamat. Nonushta narxga kiritilganmi?' },
      { sp: 'A', role: 'Rezeption', de: 'Ja, das Frühstücksbuffet gibt es von 7 bis 10 Uhr im Erdgeschoss. Hier ist Ihre Zimmerkarte für Zimmer 304.', uz: 'Ha, nonushta birinchi qavatda soat 7 dan 10 gacha. Mana 304-xonaning kalit-kartasi.' },
      { sp: 'B', role: 'Timur', de: 'Wie lautet das WLAN-Passwort?', uz: 'Wi-Fi paroli nima?' },
      { sp: 'A', role: 'Rezeption', de: 'Es steht auf Ihrer Zimmerkarte. Einen angenehmen Aufenthalt!', uz: 'U xona kartangizda yozilgan. Yaxshi dam olish tilayman!' }
    ]
  },
  {
    id: 'wohnung',
    title: 'Kvartira ijarasi (Wohnungssuche)',
    level: 'B1',
    setting: 'Telefon orqali muloqot',
    lines: [
      { sp: 'B', role: 'Jamshid', de: 'Guten Tag, ich rufe wegen der Zweizimmerwohnung in der Schillerstraße an. Ist sie noch frei?', uz: 'Xayrli kun, Shiller ko‘chasidagi ikki xonali kvartira bo‘yicha qo‘ng‘iroq qilyapman. U hali bo‘shmi?' },
      { sp: 'A', role: 'Vermieterin', de: 'Ja, die Wohnung ist noch zu haben. Sie hat 55 Quadratmeter und einen Balkon.', uz: 'Ha, kvartira hali bo‘sh. U 55 kvadrat metr va balkoni ham bor.' },
      { sp: 'B', role: 'Jamshid', de: 'Wie hoch ist die Warmmiete und ab wann könnte man einziehen?', uz: 'Kommunal to‘lovlar bilan ijara qancha va qachondan ko‘chib kirish mumkin?' },
      { sp: 'A', role: 'Vermieterin', de: 'Die Warmmiete beträgt 820 Euro monatlich. Einzug ist ab dem 1. Mai möglich.', uz: 'Barcha to‘lovlar bilan oyiga 820 yevro. 1-maydan ko‘chib kirish mumkin.' },
      { sp: 'B', role: 'Jamshid', de: 'Das klingt sehr passend! Wäre ein Besichtigungstermin diese Woche möglich?', uz: 'Juda mos ekan! Shu hafta kvartirani ko‘rishga uchrashsak bo‘ladimi?' },
      { sp: 'A', role: 'Vermieterin', de: 'Gern! Passt es Ihnen am Donnerstag um 17 Uhr?', uz: 'Jon deb! Payshanba kuni soat 17:00 sizga qulaymi?' }
    ]
  },
  {
    id: 'job',
    title: 'Ish intervyusi (Vorstellungsgespräch)',
    level: 'B1',
    setting: 'IT kompaniya ofisi',
    lines: [
      { sp: 'A', role: 'HR-Leiter', de: 'Erzählen Sie bitte kurz etwas über sich und Ihre bisherigen Erfahrungen.', uz: 'Iltimos, o‘zingiz va shu paytgacha bo‘lgan tajribangiz haqida qisqacha gapirib bering.' },
      { sp: 'B', role: 'Malika', de: 'Gern! Ich habe Informatik studiert und arbeite seit drei Jahren als Softwareentwicklerin.', uz: 'Jon deb! Men informatikani o‘qiganman va uch yildan beri dasturchi bo‘lib ishlayman.' },
      { sp: 'A', role: 'HR-Leiter', de: 'Warum möchten Sie gerade in unserem Unternehmen arbeiten?', uz: 'Nega aynan bizning kompaniyamizda ishlashni xohlaysiz?' },
      { sp: 'B', role: 'Malika', de: 'Weil mir Ihre nachhaltigen Projekte gefallen und ich mich in einem internationalen Team weiterentwickeln möchte.', uz: 'Chunki menga barqaror loyihalaringiz yoqadi va xalqaro jamoada yanada rivojlanmoqchiman.' },
      { sp: 'A', role: 'HR-Leiter', de: 'Sehr überzeugend! Wir melden uns spätestens nächste Woche bei Ihnen.', uz: 'Juda ishonchli! Eng kechi bilan kelasi hafta siz bilan bog‘lanamiz.' }
    ]
  }
];

window.QUIZ_QUESTIONS = {
  placement: [
    { lv: 'A1', q: 'Ich ___ aus Usbekistan.', opts: ['bin', 'bist', 'ist', 'sind'], ans: 0, exp: '“ich” olmoshi bilan “sein” fe’li “bin” shaklida tuslanadi.' },
    { lv: 'A1', q: 'Qaysi artikl to‘g‘ri? “___ Wohnung ist sehr groß.”', opts: ['Der', 'Die', 'Das', 'Den'], ans: 1, exp: '-ung bilan tugaydigan barcha nemischa otlar doim “die” artiklini oladi.' },
    { lv: 'A1', q: 'Ich kaufe heute ___ Apfel. (der Apfel, Akkusativ)', opts: ['ein', 'eine', 'einen', 'einem'], ans: 2, exp: 'Akkusativda faqat erkak jinsi (der → den, ein → einen) o‘zgaradi.' },
    { lv: 'A1', q: 'To‘g‘ri gap tartibini toping:', opts: ['Heute ich lerne Deutsch.', 'Heute lerne ich Deutsch.', 'Ich heute lerne Deutsch.', 'Lerne heute ich Deutsch.'], ans: 1, exp: 'Darak gapda tuslangan fe’l qat’iy 2-o‘rinda turadi (Position II).' },
    { lv: 'A2', q: 'Gestern ___ wir nach Samarkand gefahren.', opts: ['haben', 'sind', 'werden', 'waren'], ans: 1, exp: 'Harakat / joy o‘zgartirish fe’llari (fahren, gehen) Perfektda “sein” bilan keladi.' },
    { lv: 'A2', q: 'Kannst du ___ bitte helfen? (ich)', opts: ['mich', 'mein', 'mir', 'ich'], ans: 2, exp: '“helfen” fe’li doim Dativ kelishigini talab qiladi: ich → mir.' },
    { lv: 'A2', q: 'Ich stehe jeden Tag um 7 Uhr ___.', opts: ['an', 'ein', 'auf', 'mit'], ans: 2, exp: '“aufstehen” (uyg‘onib turmoq) ajraladigan fe’li gap oxiriga “auf” ni chiqaradi.' },
    { lv: 'B1', q: 'Ich bleibe zu Hause, weil es draußen stark ___.', opts: ['regnet', 'regnen', 'geregnet', 'es regnet'], ans: 0, exp: '“weil” ergash gapida tuslangan fe’l gap oxiriga tushadi.' },
    { lv: 'B1', q: 'Das Buch liegt auf ___ Tisch. (der Tisch — qayerda?)', opts: ['den', 'der', 'dem', 'des'], ans: 2, exp: '“Wo?” (tinch holat) savoliga javob berganda Wechselpräposition + Dativ: auf dem Tisch.' },
    { lv: 'B1', q: 'Ich freue mich ___ meinen Urlaub.', opts: ['über', 'auf', 'für', 'mit'], ans: 1, exp: 'Kelajakdagi narsadan quvonish: “sich freuen auf + Akkusativ”.' },
    { lv: 'B2', q: '___ ich mehr Zeit hätte, würde ich noch eine Sprache lernen.', opts: ['Weil', 'Obwohl', 'Wenn', 'Dass'], ans: 2, exp: 'Irreal shart gap (Konjunktiv II) “wenn” bilan boshlanadi.' },
    { lv: 'B2', q: 'Das neue Krankenhaus ___ letztes Jahr eröffnet.', opts: ['wird', 'wurde', 'hat', 'ist'], ans: 1, exp: 'O‘tgan zamon majhul nisbati (Passiv Präteritum): wurde + Partizip II.' }
  ],
  grammar: [
    { lv: 'A1', q: '___ Mädchen liest ein interessantes Buch.', opts: ['Der', 'Die', 'Das', 'Den'], ans: 2, exp: '-chen qo‘shimchasi bilan tugaydigan barcha otlar doim DAS bo‘ladi.' },
    { lv: 'A1', q: 'Wir ___ nächste Woche eine Prüfung.', opts: ['haben', 'habt', 'hast', 'hat'], ans: 0, exp: '“wir” bilan “haben” o‘zgarmay qoladi.' },
    { lv: 'A1', q: 'Du ___ wirklich sehr gut Deutsch!', opts: ['spreche', 'sprichst', 'sprechst', 'spricht'], ans: 1, exp: '“sprechen” noto‘g‘ri fe’l: du/er da e → i almashadi (sprichst).' },
    { lv: 'A2', q: 'Er geht zur Arbeit, ___ er Kopfschmerzen hat.', opts: ['aber', 'und', 'obwohl', 'denn'], ans: 2, exp: '“obwohl” = garchi ...-sa ham (fe’l oxirida).' },
    { lv: 'A2', q: 'Ich fahre jeden Morgen mit ___ Bus.', opts: ['der', 'den', 'dem', 'des'], ans: 2, exp: '“mit” predlogi doim Dativ talab qiladi: der Bus → mit dem Bus.' },
    { lv: 'A2', q: 'Wo ist der Kaffee? — Ich trinke ihn ___ Zucker.', opts: ['mit', 'ohne', 'bei', 'von'], ans: 1, exp: '“ohne” = ...-siz (+ Akkusativ).' },
    { lv: 'B1', q: 'Mein Bruder ist ___ als ich.', opts: ['groß', 'größer', 'am größten', 'mehr groß'], ans: 1, exp: 'Qiyosiy daraja (Komparativ): groß → größer + als.' },
    { lv: 'B1', q: 'Das ist ein ___ Kaffee! (gut, der Kaffee, Nom.)', opts: ['gute', 'gutes', 'guter', 'guten'], ans: 2, exp: 'Noaniq artikl “ein” jinsni ko‘rsatmagani uchun sifat -er oladi: ein guter Kaffee.' },
    { lv: 'B1', q: 'Ich danke ___ für die schnelle Antwort! (Sie)', opts: ['Sie', 'Ihr', 'Ihnen', 'Euch'], ans: 2, exp: '“danken” fe’li + Dativ: Sie → Ihnen.' },
    { lv: 'B2', q: 'Er fragte mich, ___ ich morgen Zeit habe.', opts: ['dass', 'weil', 'ob', 'als'], ans: 2, exp: 'Bilvosita ha/yo‘q so‘roq gaplarda “ob” (-mi) ishlatiladi.' }
  ]
};

window.SENTENCE_TASKS = [
  { uz: 'Men har kuni nemis tilini o‘rganaman.', words: ['Ich', 'lerne', 'jeden', 'Tag', 'Deutsch.'], level: 'A1' },
  { uz: 'Bugun ob-havo juda chiroyli.', words: ['Heute', 'ist', 'das', 'Wetter', 'sehr', 'schön.'], level: 'A1' },
  { uz: 'Men ertaga soat yettida turaman.', words: ['Ich', 'stehe', 'morgen', 'um', 'sieben', 'Uhr', 'auf.'], level: 'A1' },
  { uz: 'Biz vokzalga avtobusda boryapmiz.', words: ['Wir', 'fahren', 'mit', 'dem', 'Bus', 'zum', 'Bahnhof.'], level: 'A2' },
  { uz: 'Kitob stol ustida yotibdi.', words: ['Das', 'Buch', 'liegt', 'auf', 'dem', 'Tisch.'], level: 'A2' },
  { uz: 'Men kecha qiziqarli kitob o‘qidim.', words: ['Ich', 'habe', 'gestern', 'ein', 'interessantes', 'Buch', 'gelesen.'], level: 'A2' },
  { uz: 'Men Berlinda ishlashni xohlaganim uchun nemis tilini o‘rganyapman.', words: ['Ich', 'lerne', 'Deutsch,', 'weil', 'ich', 'in', 'Berlin', 'arbeiten', 'möchte.'], level: 'B1' },
  { uz: 'Garchi yomg‘ir yog‘ayotgan bo‘lsa ham, biz sayrga chiqamiz.', words: ['Obwohl', 'es', 'regnet,', 'gehen', 'wir', 'spazieren.'], level: 'B1' }
];

window.GERMAN_DAYS = [
  { de: 'Montag', uz: 'Dushanba', abbr: 'Mo' },
  { de: 'Dienstag', uz: 'Seshanba', abbr: 'Di' },
  { de: 'Mittwoch', uz: 'Chorshanba', abbr: 'Mi' },
  { de: 'Donnerstag', uz: 'Payshanba', abbr: 'Do' },
  { de: 'Freitag', uz: 'Juma', abbr: 'Fr' },
  { de: 'Samstag', uz: 'Shanba', abbr: 'Sa' },
  { de: 'Sonntag', uz: 'Yakshanba', abbr: 'So' }
];

window.GERMAN_MONTHS = [
  { de: 'Januar', uz: 'Yanvar', season: 'Winter' },
  { de: 'Februar', uz: 'Fevral', season: 'Winter' },
  { de: 'März', uz: 'Mart', season: 'Frühling' },
  { de: 'April', uz: 'Aprel', season: 'Frühling' },
  { de: 'Mai', uz: 'May', season: 'Frühling' },
  { de: 'Juni', uz: 'Iyun', season: 'Sommer' },
  { de: 'Juli', uz: 'Iyul', season: 'Sommer' },
  { de: 'August', uz: 'Avgust', season: 'Sommer' },
  { de: 'September', uz: 'Sentabr', season: 'Herbst' },
  { de: 'Oktober', uz: 'Oktabr', season: 'Herbst' },
  { de: 'November', uz: 'Noyabr', season: 'Herbst' },
  { de: 'Dezember', uz: 'Dekabr', season: 'Winter' }
];

window.FAQ_DATA = [
  { q: 'Nemis tilini noldan qancha vaqtda o‘rganish mumkin?', a: 'Kuniga 45–60 daqiqa muntazam shug‘ullansangiz: A1 darajasiga 2–3 oy, A2 ga 4–6 oy, B1 ga 8–10 oy, B2 darajasiga esa 12–16 oy ichida bemalol yetishish mumkin.' },
  { q: '“der, die, das” artikllarini qanday qilib oson yodlash mumkin?', a: 'Otni hech qachon yolg‘iz yodlamang — rang va artikl bilan yodlang (der = ko‘k, die = qizil, das = yashil). Bundan tashqari, -ung, -heit, -keit, -schaft, -tät qo‘shimchalari doim DIE; -chen, -lein, -ment doim DAS bo‘ladi.' },
  { q: 'Germaniyada Ausbildung yoki universitet uchun qaysi til darajasi kerak?', a: 'Ko‘pchilik Ausbildung dasturlari uchun B1–B2 (ba’zi tibbiyot sohalarida B2) talab qilinadi. Nemis tilidagi bakalavriat va magistratura uchun odatda C1 (TestDaF 4×4 yoki DSH-2) kerak bo‘ladi.' },
  { q: 'Goethe, Telc va ÖSD sertifikatlarining farqi nimada?', a: 'Uchalasi ham xalqaro miqyosda tan olingan (elchixona va universitetlar qabul qiladi). Goethe-Zertifikat eng mashhur va hamma joyda mavjud; Telc va ÖSD esa ko‘pincha imtihon sanasi qulayligi bilan tanlanadi.' },
  { q: 'DeutschUz saytidagi o‘quv natijalarim saqlanadimi?', a: 'Ha! Siz yodlagan so‘zlar, tugatgan grammatika darslari, XP ballaringiz va kunlik seriyangiz (streak) brauzeringiz xotirasida (localStorage) avtomatik saqlanadi — ro‘yxatdan o‘tish shart emas.' },
  { q: 'Audio talaffuz ishlamasa nima qilish kerak?', a: 'DeutschUz brauzerning ichki nemischa ovoz tizimidan (Web Speech API, de-DE) foydalanadi. Chrome, Edge yoki Safari brauzerlarida eng yaxshi ishlaydi. Agar ovoz chiqmasa, qurilma sozlamalarida German (de-DE) ovoz paketini yoqing.' }
];
