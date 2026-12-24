/* ==========================================================================
   DeutschUz — Grammar Curriculum (14 Comprehensive Lessons, A1–B2)
   + 50 Core Irregular Verbs Table (Unregelmäßige Verben)
   ========================================================================== */

window.GRAMMAR_LESSONS = [
  {
    id: 'artikel',
    num: '01',
    level: 'A1',
    title: 'Artikllar (der, die, das) va jins qoidalari',
    summary: 'Nemis tilidagi har bir ot katta harf bilan yoziladi va uchta jinsdan biriga ega bo‘ladi.',
    html: `
      <p>O‘zbek tilida otlarning jinsi yo‘q, ammo nemis tilida har bir otni doim <strong>artikli bilan birga</strong> yodlash shart. Artikl gapdagi kelishik va ma’noni aniqlaydi.</p>
      <table class="g-table">
        <thead>
          <tr><th>Jins</th><th>Aniq artikl</th><th>Noaniq artikl</th><th>Inkor artikl</th><th>Misollar</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><span class="badge badge-der">Maskulin (erkak)</span></td>
            <td><strong class="article-word-der">der</strong></td>
            <td>ein</td>
            <td>kein</td>
            <td>der Tisch (stol), der Tag (kun), der Vater</td>
          </tr>
          <tr>
            <td><span class="badge badge-die">Feminin (ayol)</span></td>
            <td><strong class="article-word-die">die</strong></td>
            <td>eine</td>
            <td>keine</td>
            <td>die Tür (eshik), die Lampe, die Zeitung</td>
          </tr>
          <tr>
            <td><span class="badge badge-das">Neutrum (o‘rta)</span></td>
            <td><strong class="article-word-das">das</strong></td>
            <td>ein</td>
            <td>kein</td>
            <td>das Buch (kitob), das Haus, das Kind</td>
          </tr>
          <tr>
            <td><span class="badge badge-plural">Plural (ko‘plik)</span></td>
            <td><strong>die</strong></td>
            <td>— (yo‘q)</td>
            <td>keine</td>
            <td>die Bücher, die Tische, die Kinder</td>
          </tr>
        </tbody>
      </table>

      <h4>Artiklni so‘z oxiridan 95–100% aniqlash qoidalari</h4>
      <table class="g-table">
        <thead>
          <tr><th><span class="article-word-der">der</span> (100% / juda ko‘p)</th><th><span class="article-word-die">die</span> (100% / juda ko‘p)</th><th><span class="article-word-das">das</span> (100% / juda ko‘p)</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>-ig, -ling, -ismus, -or, -ant</strong><br>der Honig, der Motor, der Tourist</td>
            <td><strong>-ung, -heit, -keit, -schaft, -tät, -ion, -ik, -ei, -in</strong><br>die Wohnung, die Freiheit, die Musik</td>
            <td><strong>-chen, -lein, -ment, -um, -ma, -nis*</strong><br>das Mädchen, das Dokument, das Zentrum</td>
          </tr>
          <tr>
            <td>Hafta kunlari, oylar, fasllar, ob-havo:<br>der Montag, der Winter, der Regen</td>
            <td>Ko‘pchilik <strong>-e</strong> bilan tugaydigan otlar:<br>die Blume, die Straße, die Schule</td>
            <td>Fe’ldan yasalgan otlar:<br>das Essen (taom), das Lernen (o‘rganish)</td>
          </tr>
        </tbody>
      </table>

      <div class="tip-box"><strong>Oltin qoida (Qo‘shma otlar):</strong> Nemis tilida bir necha so‘z qo‘shilib bitta ot yasaganda, uning artikli doim <strong>ENG OXIRGI</strong> so‘zdan olinadi. Masalan: <em>der Schrank</em> + <em>kühl</em> = <strong>der Kühlschrank</strong>; <em>das Buch</em> + <em>die Wörter</em> = <strong>das Wörterbuch</strong>.</div>
      <div class="mistake-box"><strong>Ko‘p qilinadigan xato:</strong> Otni artiklsiz yodlash (faqat <em>Tisch</em>). To‘g‘risi — rang va artikl bilan yodlash: <strong>der Tisch — die Tische</strong>!</div>
    `
  },
  {
    id: 'plural',
    num: '02',
    level: 'A1',
    title: 'Otlarning ko‘plik shakli (Pluralbildung)',
    summary: 'Nemis tilida ko‘plik faqat -s bilan emas, balki 5 xil qo‘shimcha yordamida yasaladi.',
    html: `
      <p>Ingliz tilidan farqli o‘laroq, nemis tilida ko‘plik shaklining 5 asosiy guruhi bor. Yaxshi yangilik: <strong>ko‘plikdagi barcha otlarning aniq artikli doim <span class="badge badge-plural">die</span> bo‘ladi!</strong></p>
      <table class="g-table">
        <thead>
          <tr><th>Qo‘shimcha</th><th>Qachon ko‘p uchraydi?</th><th>Birlik → Ko‘plik</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>-e / ¨-e</strong></td><td>Ko‘pchilik der va ba’zi das otlar</td><td>der Tag → die Tag<strong>e</strong>, der Stuhl → die St<strong>ü</strong>hl<strong>e</strong></td></tr>
          <tr><td><strong>-er / ¨-er</strong></td><td>Ko‘pchilik bir bo‘g‘inli das otlar</td><td>das Kind → die Kind<strong>er</strong>, das Buch → die B<strong>ü</strong>ch<strong>er</strong></td></tr>
          <tr><td><strong>-n / -en</strong></td><td>-e, -ung, -heit, -keit, -in (die)</td><td>die Frau → die Frau<strong>en</strong>, die Lampe → die Lampe<strong>n</strong></td></tr>
          <tr><td><strong>-s</strong></td><td>Chet el so‘zlari va -a, -i, -o, -y</td><td>das Auto → die Auto<strong>s</strong>, das Handy → die Handy<strong>s</strong></td></tr>
          <tr><td><strong>- (o‘zgarmas) / ¨</strong></td><td>-er, -el, -en, -chen, -lein</td><td>das Zimmer → die Zimmer, der Apfel → die <strong>Ä</strong>pfel</td></tr>
        </tbody>
      </table>
      <div class="example-box">
        <strong>Misollar:</strong><br>
        • Das Buch liegt hier. → <strong>Die Bücher</strong> liegen hier. (Kitoblar shu yerda.)<br>
        • Ich habe <strong>ein</strong> Kind. → Ich habe <strong>drei Kinder</strong>. (Mening uchta farzandim bor.)
      </div>
    `
  },
  {
    id: 'pronomen-sein',
    num: '03',
    level: 'A1',
    title: 'Shaxs olmoshlari va sein, haben, werden',
    summary: 'Nemis tilining eng muhim uchta yordamchi fe’li va ularning tuslanishi.',
    html: `
      <p>Ushbu uchta fe’lni yoddan bilmasdan nemis tilida gapirib bo‘lmaydi. Ularda o‘zak o‘zgaradi.</p>
      <table class="g-table">
        <thead>
          <tr><th>Olmosh</th><th>O‘zbekcha</th><th>sein (bo‘lmoq)</th><th>haben (bor/ega)</th><th>werden (bo‘lmoq)</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>ich</strong></td><td>men</td><td>bin</td><td>habe</td><td>werde</td></tr>
          <tr><td><strong>du</strong></td><td>sen</td><td>bist</td><td>hast</td><td>wirst</td></tr>
          <tr><td><strong>er / sie / es</strong></td><td>u (er/ay/o‘r)</td><td>ist</td><td>hat</td><td>wird</td></tr>
          <tr><td><strong>wir</strong></td><td>biz</td><td>sind</td><td>haben</td><td>werden</td></tr>
          <tr><td><strong>ihr</strong></td><td>sizlar</td><td>seid</td><td>habt</td><td>werdet</td></tr>
          <tr><td><strong>sie / Sie</strong></td><td>ular / Siz</td><td>sind</td><td>haben</td><td>werden</td></tr>
        </tbody>
      </table>
      <div class="tip-box"><strong>Eslab qoling:</strong> Hurmat shakli <strong>Sie</strong> (Siz) doim <strong>katta harf</strong> bilan yoziladi va <em>wir / sie</em> kabi tuslanadi: <em>Woher kommen <strong>Sie</strong>?</em></div>
      <div class="example-box">
        • Ich <strong>bin</strong> 22 Jahre alt. (Men 22 yoshdaman.)<br>
        • Er <strong>hat</strong> ein neues Fahrrad. (Unda yangi velosiped bor.)<br>
        • Wir <strong>werden</strong> bald gut Deutsch sprechen. (Biz tez orada nemis tilida yaxshi gapiramiz.)
      </div>
    `
  },
  {
    id: 'praesens',
    num: '04',
    level: 'A1',
    title: 'Hozirgi zamon (Präsens) va ajraladigan fe’llar',
    summary: 'Muntazam fe’l qo‘shimchalari (e-st-t-en-t-en), noto‘g‘ri unli almashishi va trennbare Verben.',
    html: `
      <p>Ko‘pchilik fe’llar infitivdan <strong>-en</strong> ni olib tashlab, quyidagi qo‘shimchalarni qo‘shish orqali tuslanadi (masalan: <em>lern-en</em> → o‘rganmoq):</p>
      <table class="g-table">
        <thead>
          <tr><th>Olmosh</th><th>Qo‘shimcha</th><th>lernen (muntazam)</th><th>fahren (a → ä)</th><th>sprechen (e → i)</th></tr>
        </thead>
        <tbody>
          <tr><td>ich</td><td><strong>-e</strong></td><td>lerne</td><td>fahre</td><td>spreche</td></tr>
          <tr><td>du</td><td><strong>-st</strong></td><td>lernst</td><td>f<strong>ä</strong>hrst</td><td>spr<strong>i</strong>chst</td></tr>
          <tr><td>er/sie/es</td><td><strong>-t</strong></td><td>lernt</td><td>f<strong>ä</strong>hrt</td><td>spr<strong>i</strong>cht</td></tr>
          <tr><td>wir</td><td><strong>-en</strong></td><td>lernen</td><td>fahren</td><td>sprechen</td></tr>
          <tr><td>ihr</td><td><strong>-t</strong></td><td>lernt</td><td>fahrt</td><td>sprecht</td></tr>
          <tr><td>sie/Sie</td><td><strong>-en</strong></td><td>lernen</td><td>fahren</td><td>sprechen</td></tr>
        </tbody>
      </table>
      <h4>Ajraladigan fe’llar (Trennbare Verben)</h4>
      <p><strong>ab-, an-, auf-, aus-, ein-, mit-, vor-, zurück-, zu-</strong> prefiksli fe’llar hozirgi zamonda ajraladi: prefiks <strong>gapning eng oxiriga</strong> ketadi!</p>
      <div class="example-box">
        • <strong>aufstehen</strong> (turmoq): Ich <strong>stehe</strong> jeden Tag um 7 Uhr <strong>auf</strong>.<br>
        • <strong>einkaufen</strong> (xarid qilmoq): Wir <strong>kaufen</strong> im Supermarkt <strong>ein</strong>.<br>
        • <strong>anrufen</strong> (qo‘ng‘iroq qilmoq): Er <strong>ruft</strong> mich heute Abend <strong>an</strong>.
      </div>
      <div class="mistake-box"><strong>Xato qilmang:</strong> <em>Ich aufstehe um 7 Uhr</em> ❌ → To‘g‘risi: <em>Ich stehe um 7 Uhr <strong>auf</strong>.</em> ✅</div>
    `
  },
  {
    id: 'wortstellung',
    num: '05',
    level: 'A1',
    title: 'Gap tartibi (Wortstellung) va so‘roq gaplar',
    summary: 'Nemis tilining temir qoidasi: darak gapda tuslangan fe’l doim 2-O‘RINDA turadi.',
    html: `
      <p>O‘zbek tilida fe’l odatda oxirida keladi. Nemis tilida esa tuslangan fe’l darak va W-so‘roq gaplarda qat’iy <strong>2-o‘rinda (Position II)</strong> bo‘ladi.</p>
      <table class="g-table">
        <thead>
          <tr><th>Gap turi</th><th>1-o‘rin</th><th>2-o‘rin (FE’L)</th><th>Qolgan bo‘laklar</th></tr>
        </thead>
        <tbody>
          <tr><td>Oddiy darak</td><td>Ich</td><td><strong>lerne</strong></td><td>heute Deutsch.</td></tr>
          <tr><td>Teskari tartib (Inversion)</td><td>Heute</td><td><strong>lerne</strong></td><td>ich Deutsch.</td></tr>
          <tr><td>W-so‘roq gap</td><td>Wann</td><td><strong>lernst</strong></td><td>du Deutsch?</td></tr>
          <tr><td>Ha/Yo‘q so‘roq</td><td>—</td><td><strong>Lernst</strong> (1-o‘rin!)</td><td>du heute Deutsch?</td></tr>
        </tbody>
      </table>
      <h4>Asosiy W-so‘roq so‘zlari</h4>
      <p><strong>Wer?</strong> (kim?), <strong>Was?</strong> (nima?), <strong>Wo?</strong> (qayerda?), <strong>Wohin?</strong> (qayerga?), <strong>Woher?</strong> (qayerdan?), <strong>Wann?</strong> (qachon?), <strong>Wie?</strong> (qanday?), <strong>Warum?</strong> (nega?), <strong>Wie viel?</strong> (qancha?).</p>
      <div class="mistake-box"><strong>O‘zbek o‘quvchilarning eng katta xatosi:</strong> <em>Heute ich lerne Deutsch</em> ❌ — Fe’l 3-o‘ringa tushib qoldi! To‘g‘risi: <em>Heute <strong>lerne</strong> ich Deutsch.</em> ✅</div>
    `
  },
  {
    id: 'kasus',
    num: '06',
    level: 'A1–B1',
    title: '4 ta Kelishik: Nominativ, Akkusativ, Dativ, Genitiv',
    summary: 'Nemis grammatikasining yuragi — artikl va olmoshlarning barcha kelishiklarda o‘zgarishi.',
    html: `
      <p>O‘zbek tilida kelishik qo‘shimchalari so‘zning oxiriga (<em>-ni, -ga, -ning</em>) qo‘shiladi. Nemis tilida esa <strong>artikl o‘zgaradi</strong>!</p>
      <table class="g-table">
        <thead>
          <tr><th>Kelishik (Savol)</th><th><span class="article-word-der">Maskulin</span></th><th><span class="article-word-die">Feminin</span></th><th><span class="article-word-das">Neutrum</span></th><th>Plural</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Nominativ</strong> (Kim? Nima?)</td><td><strong>der</strong> / ein</td><td><strong>die</strong> / eine</td><td><strong>das</strong> / ein</td><td><strong>die</strong> / —</td></tr>
          <tr><td><strong>Akkusativ</strong> (Kimni? Nimani?)</td><td><strong class="article-word-der">den / einen</strong></td><td>die / eine</td><td>das / ein</td><td>die / —</td></tr>
          <tr><td><strong>Dativ</strong> (Kimga? Qayerda?)</td><td><strong class="article-word-der">dem / einem</strong></td><td><strong class="article-word-die">der / einer</strong></td><td><strong class="article-word-das">dem / einem</strong></td><td><strong>den</strong> (+n)</td></tr>
          <tr><td><strong>Genitiv</strong> (Kimning? Nimaning?)</td><td>des (+s/es)</td><td>der</td><td>des (+s/es)</td><td>der</td></tr>
        </tbody>
      </table>
      <div class="example-box">
        • <strong>Nominativ:</strong> <em>Der Mann</em> ist hier. (Ega — bosh kelishik.)<br>
        • <strong>Akkusativ:</strong> Ich sehe <strong>den Mann</strong>. (<em>sehen, kaufen, haben, brauchen, suchen</em> + Akk.)<br>
        • <strong>Dativ:</strong> Ich helfe <strong>dem Mann</strong>. (<em>helfen, danken, gefallen, gehören, geben</em> + Dat.)<br>
        • <strong>Genitiv:</strong> Das Auto <strong>des Mannes</strong> ist blau. (Erkakning mashinasi ko‘k.)
      </div>
      <div class="tip-box"><strong>Oson eslab qolish usuli:</strong> <strong>Akkusativ</strong>da faqat <em>der → den (ein → einen)</em> o‘zgaradi! Qolganlari o‘zgarmaydi.</div>
    `
  },
  {
    id: 'possessiv',
    num: '07',
    level: 'A1',
    title: 'Egalik olmoshlari (mein, dein, sein, ihr, unser)',
    summary: 'Mening, sening, uning kabi olmoshlar otning jinsi va kelishigiga qarab moslashadi.',
    html: `
      <table class="g-table">
        <thead>
          <tr><th>Shaxs</th><th>Egalik olmoshi</th><th>der / das (Nom.)</th><th>die / Plural (Nom.)</th><th>der (Akkusativ)</th></tr>
        </thead>
        <tbody>
          <tr><td>ich (men)</td><td><strong>mein</strong></td><td>mein Vater</td><td>mein<strong>e</strong> Mutter</td><td>mein<strong>en</strong> Vater</td></tr>
          <tr><td>du (sen)</td><td><strong>dein</strong></td><td>dein Buch</td><td>dein<strong>e</strong> Schule</td><td>dein<strong>en</strong> Freund</td></tr>
          <tr><td>er / es (u)</td><td><strong>sein</strong></td><td>sein Auto</td><td>sein<strong>e</strong> Kinder</td><td>sein<strong>en</strong> Bruder</td></tr>
          <tr><td>sie (u ayol)</td><td><strong>ihr</strong></td><td>ihr Handy</td><td>ihr<strong>e</strong> Arbeit</td><td>ihr<strong>en</strong> Mann</td></tr>
          <tr><td>wir (biz)</td><td><strong>unser</strong></td><td>unser Haus</td><td>unser<strong>e</strong> Stadt</td><td>unser<strong>en</strong> Lehrer</td></tr>
          <tr><td>ihr (sizlar)</td><td><strong>euer</strong></td><td>euer Zimmer</td><td>eur<strong>e</strong> Eltern</td><td>eur<strong>en</strong> Hund</td></tr>
          <tr><td>sie / Sie</td><td><strong>ihr / Ihr</strong></td><td>Ihr Name</td><td>Ihr<strong>e</strong> Adresse</td><td>Ihr<strong>en</strong> Pass</td></tr>
        </tbody>
      </table>
      <div class="tip-box"><strong>E’tibor bering:</strong> <em>euer</em> so‘ziga qo‘shimcha qo‘shilganda o‘rtadagi <strong>e</strong> tushib qoladi: <em>eure Mutter</em> (euere emas!).</div>
    `
  },
  {
    id: 'modal',
    num: '08',
    level: 'A1–A2',
    title: 'Modal fe’llar (können, müssen, dürfen, wollen...)',
    summary: 'Modal fe’l 2-o‘rinda tuslanadi, asosiy fe’l esa gap oxirida Infinitiv shaklida turadi!',
    html: `
      <table class="g-table">
        <thead>
          <tr><th>Modal fe’l</th><th>Ma’nosi</th><th>ich / er,sie,es</th><th>du</th><th>wir / sie,Sie</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>können</strong></td><td>qila olmoq (imkon)</td><td>kann</td><td>kannst</td><td>können</td></tr>
          <tr><td><strong>müssen</strong></td><td>majbur bo‘lmoq</td><td>muss</td><td>musst</td><td>müssen</td></tr>
          <tr><td><strong>dürfen</strong></td><td>ruxsat etilmoq</td><td>darf</td><td>darfst</td><td>dürfen</td></tr>
          <tr><td><strong>sollen</strong></td><td>lozim / maslahat</td><td>soll</td><td>sollst</td><td>sollen</td></tr>
          <tr><td><strong>wollen</strong></td><td>xohlamoq (qat’iy)</td><td>will</td><td>willst</td><td>wollen</td></tr>
          <tr><td><strong>möchten</strong></td><td>xohlamoq (muloyim)</td><td>möchte</td><td>möchtest</td><td>möchten</td></tr>
        </tbody>
      </table>
      <div class="example-box">
        <strong>Satzklammer (Gap qavsi):</strong><br>
        • Ich <strong>kann</strong> sehr gut Deutsch <strong>sprechen</strong>. (Men nemis tilida yaxshi gapira olaman.)<br>
        • Du <strong>musst</strong> heute früh <strong>aufstehen</strong>. (Sen bugun erta turishing shart.)<br>
        • Hier <strong>darf</strong> man nicht <strong>rauchen</strong>. (Bu yerda chekish mumkin emas.)
      </div>
      <div class="mistake-box"><strong>Xato:</strong> Modal fe’ldan keyin <em>zu</em> qo‘yilmaydi! <em>Ich kann schwimmen</em> ✅ (<em>zu schwimmen</em> ❌).</div>
    `
  },
  {
    id: 'perfekt',
    num: '09',
    level: 'A2',
    title: 'O‘tgan zamon: Perfekt va Präteritum',
    summary: 'Jonli nutqda Perfekt ishlatiladi: haben/sein + ... + Partizip II.',
    html: `
      <p>Germaniyada og‘zaki suhbatda 90% hollarda <strong>Perfekt</strong> ishlatiladi. <em>sein, haben</em> va modal fe’llar esa ko‘pincha <strong>Präteritum</strong> (<em>ich war, ich hatte, ich konnte</em>) shaklida aytiladi.</p>
      <table class="g-table">
        <thead>
          <tr><th>Yordamchi fe’l</th><th>Qachon ishlatiladi?</th><th>Formula va misol</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>haben</strong></td><td>Ko‘pchilik fe’llar (harakatsiz / o‘timli)</td><td>Ich <strong>habe</strong> ein Buch <strong>gelesen</strong>.</td></tr>
          <tr><td><strong>sein</strong></td><td>Joy o‘zgartirish (<em>gehen, fahren, fliegen</em>), holat o‘zgarishi (<em>aufstehen, einschlafen</em>) + <em>sein, bleiben, werden</em></td><td>Wir <strong>sind</strong> nach Berlin <strong>gefahren</strong>.</td></tr>
        </tbody>
      </table>
      <h4>Partizip II yasash</h4>
      <ul>
        <li><strong>Muntazam:</strong> <code>ge- + o‘zak + -t</code> → <em>lernen → <strong>gelernt</strong>, machen → <strong>gemacht</strong>, kaufen → <strong>gekauft</strong></em></li>
        <li><strong>Noto‘g‘ri:</strong> <code>ge- + o‘zak* + -en</code> → <em>schreiben → <strong>geschrieben</strong>, essen → <strong>gegessen</strong>, trinken → <strong>getrunken</strong></em></li>
        <li><strong>Ajraladigan:</strong> <code>prefiks + ge + fe’l</code> → <em>einkaufen → <strong>eingekauft</strong>, aufstehen → <strong>aufgestanden</strong></em></li>
        <li><strong>-ieren va be-, ver-, er-, ent-:</strong> <code>ge- QO‘YILMAYDI!</code> → <em>studieren → <strong>studiert</strong>, verstehen → <strong>verstanden</strong></em></li>
      </ul>
    `
  },
  {
    id: 'praepositionen',
    num: '10',
    level: 'A2–B1',
    title: 'Predloglar (Präpositionen & Wechselpräpositionen)',
    summary: 'Qaysi predlogdan keyin Akkusativ, qaysinisidan keyin Dativ kelishini bir marta yodlab oling.',
    html: `
      <table class="g-table">
        <thead>
          <tr><th>Doim Akkusativ (DOGFU)</th><th>Doim Dativ (aus-bei-mit-nach-seit-von-zu)</th><th>Ikki tomonlama (Wechselpräp.)</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>d</strong>urch, <strong>o</strong>hne, <strong>g</strong>egen, <strong>f</strong>ür, <strong>u</strong>m<br><em>für den Freund, ohne Zucker</em></td>
            <td><strong>aus, bei, mit, nach, seit, von, zu, gegenüber</strong><br><em>mit dem Bus, bei der Arbeit, nach Hause</em></td>
            <td><strong>an, auf, hinter, in, neben, über, unter, vor, zwischen</strong></td>
          </tr>
        </tbody>
      </table>
      <div class="example-box">
        <strong>Ikki tomonlama predloglarning oltin qoidasi:</strong><br>
        • <strong>Wohin? (Qayerga? — harakat) → Akkusativ:</strong> Ich lege das Buch <strong>auf den</strong> Tisch.<br>
        • <strong>Wo? (Qayerda? — tinch holat) → Dativ:</strong> Das Buch liegt <strong>auf dem</strong> Tisch.
      </div>
      <div class="tip-box"><strong>Qisqartmalar:</strong> <code>in + dem = im</code>, <code>in + das = ins</code>, <code>an + dem = am</code>, <code>zu + dem = zum</code>, <code>zu + der = zur</code>, <code>von + dem = vom</code>.</div>
    `
  },
  {
    id: 'adjektive',
    num: '11',
    level: 'B1',
    title: 'Sifat darajalari va turlanishi (Adjektivdeklination)',
    summary: 'Komparativ (-er), Superlativ (am -sten) va ot oldidagi sifat qo‘shimchalari.',
    html: `
      <h4>Qiyosiy va orttirma daraja</h4>
      <table class="g-table">
        <thead>
          <tr><th>Oddiy (Positiv)</th><th>Qiyosiy (Komparativ)</th><th>Orttirma (Superlativ)</th></tr>
        </thead>
        <tbody>
          <tr><td>schnell (tez)</td><td>schnell<strong>er</strong> (tezroq)</td><td><strong>am</strong> schnell<strong>sten</strong> (eng tez)</td></tr>
          <tr><td>groß (katta)</td><td>gr<strong>ö</strong>ß<strong>er</strong></td><td><strong>am</strong> gr<strong>ö</strong>ß<strong>ten</strong></td></tr>
          <tr><td>gut (yaxshi) *</td><td><strong>besser</strong></td><td><strong>am besten</strong></td></tr>
          <tr><td>viel (ko‘p) *</td><td><strong>mehr</strong></td><td><strong>am meisten</strong></td></tr>
          <tr><td>gern (mamnuniyat bilan) *</td><td><strong>lieber</strong></td><td><strong>am liebsten</strong></td></tr>
        </tbody>
      </table>
      <h4>Ot oldidagi sifat qo‘shimchasi (asosiy jadval — Nominativ)</h4>
      <table class="g-table">
        <thead>
          <tr><th>Jins</th><th>Aniq artikl (der/die/das)</th><th>Noaniq artikl (ein/eine)</th><th>Artiklsiz</th></tr>
        </thead>
        <tbody>
          <tr><td>Maskulin</td><td>der gut<strong>e</strong> Mann</td><td>ein gut<strong>er</strong> Mann</td><td>gut<strong>er</strong> Kaffee</td></tr>
          <tr><td>Feminin</td><td>die gut<strong>e</strong> Frau</td><td>eine gut<strong>e</strong> Frau</td><td>gut<strong>e</strong> Milch</td></tr>
          <tr><td>Neutrum</td><td>das gut<strong>e</strong> Buch</td><td>ein gut<strong>es</strong> Buch</td><td>gut<strong>es</strong> Wasser</td></tr>
          <tr><td>Plural</td><td>die gut<strong>en</strong> Kinder</td><td>keine gut<strong>en</strong> Kinder</td><td>gut<strong>e</strong> Freunde</td></tr>
        </tbody>
      </table>
      <div class="tip-box"><strong>Qoida:</strong> <strong>Dativ, Genitiv va ko‘plikda</strong> artikl bo‘lsa, sifat oxiri deyarli 100% <strong>-en</strong> bo‘ladi!</div>
    `
  },
  {
    id: 'nebensaetze',
    num: '12',
    level: 'A2–B1',
    title: 'Ergash gaplar (weil, dass, wenn, obwohl, als)',
    summary: 'Ergashuvchi bog‘lovchidan keyin tuslangan fe’l gapning ENG OXIRIGA ko‘chadi.',
    html: `
      <table class="g-table">
        <thead>
          <tr><th>Bog‘lovchi</th><th>Ma’nosi</th><th>Misol (vergul qo‘yiladi!)</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>weil</strong></td><td>chunki</td><td>Ich lerne Deutsch, <strong>weil</strong> ich in Berlin arbeiten <strong>möchte</strong>.</td></tr>
          <tr><td><strong>dass</strong></td><td>-ki / -ligini</td><td>Ich glaube, <strong>dass</strong> diese Übung einfach <strong>ist</strong>.</td></tr>
          <tr><td><strong>wenn</strong></td><td>agar / qachonki</td><td><strong>Wenn</strong> es regnet, <strong>bleiben</strong> wir zu Hause.</td></tr>
          <tr><td><strong>obwohl</strong></td><td>garchi / -sa ham</td><td>Er geht spazieren, <strong>obwohl</strong> es kalt <strong>ist</strong>.</td></tr>
          <tr><td><strong>als</strong></td><td>-ganida (o‘tmishda 1 marta)</td><td><strong>Als</strong> ich Kind <strong>war</strong>, wohnte ich auf dem Land.</td></tr>
          <tr><td><strong>ob</strong></td><td>-mi (bilvosita so‘roq)</td><td>Ich weiß nicht, <strong>ob</strong> er heute <strong>kommt</strong>.</td></tr>
        </tbody>
      </table>
      <div class="tip-box"><strong>“Fe’l-fe’l to‘qnashuvi”:</strong> Ergash gap birinchi kelsa, verguldan keyin darhol bosh gapning <strong>fe’li</strong> keladi: <em>Weil ich Zeit habe, <strong>lerne</strong> ich Deutsch.</em></div>
    `
  },
  {
    id: 'passiv-konjunktiv',
    num: '13',
    level: 'B1–B2',
    title: 'Majhul nisbat (Passiv) va Konjunktiv II',
    summary: 'Ish-harakatning bajaruvchisi emas, natijasi muhim bo‘lganda va muloyim iltimoslarda.',
    html: `
      <h4>Vorgangspassiv: <code>werden + Partizip II</code></h4>
      <div class="example-box">
        • <strong>Präsens:</strong> Das Haus <strong>wird</strong> gebaut. (Uy qurilmoqda.)<br>
        • <strong>Präteritum:</strong> Das Haus <strong>wurde</strong> 2024 gebaut. (Uy 2024-yilda qurildi.)<br>
        • <strong>Perfekt:</strong> Das Haus <strong>ist</strong> gebaut <strong>worden</strong>. (Uy qurib bitkazildi.)
      </div>
      <h4>Konjunktiv II (muloyimlik va orzu)</h4>
      <p>Eng ko‘p ishlatiladigan shakllar: <strong>würde + Infinitiv</strong>, <strong>hätte</strong>, <strong>wäre</strong>, <strong>könnte</strong>, <strong>sollte</strong>.</p>
      <div class="example-box">
        • <strong>Könnten</strong> Sie mir bitte helfen? (Menga yordam bera olarmidingiz?)<br>
        • Ich <strong>würde</strong> gern nach Deutschland reisen. (Germaniyaga sayohat qilishni xohlardim.)<br>
        • Wenn ich mehr Zeit <strong>hätte</strong>, <strong>würde</strong> ich noch mehr lesen. (Ko‘proq vaqtim bo‘lganida, yana ham ko‘proq o‘qirdim.)
      </div>
    `
  },
  {
    id: 'unregelmaessig',
    num: '14',
    level: 'A2–B2',
    title: 'Noto‘g‘ri fe’llar jadvali (Unregelmäßige Verben)',
    summary: 'Goethe A1–B2 imtihonlarida eng ko‘p uchraydigan 40 ta asosiy noto‘g‘ri fe’l (qidiruv va audio bilan).',
    isVerbTable: true
  }
];

window.IRREGULAR_VERBS = [
  { inf: 'sein', praesens: 'ist', praet: 'war', perf: 'ist gewesen', uz: 'bo‘lmoq' },
  { inf: 'haben', praesens: 'hat', praet: 'hatte', perf: 'hat gehabt', uz: 'ega bo‘lmoq' },
  { inf: 'werden', praesens: 'wird', praet: 'wurde', perf: 'ist geworden', uz: 'bo‘lmoq / aylanmoq' },
  { inf: 'bleiben', praesens: 'bleibt', praet: 'blieb', perf: 'ist geblieben', uz: 'qolmoq' },
  { inf: 'gehen', praesens: 'geht', praet: 'ging', perf: 'ist gegangen', uz: 'bormoq (piyoda)' },
  { inf: 'kommen', praesens: 'kommt', praet: 'kam', perf: 'ist gekommen', uz: 'kelmoq' },
  { inf: 'fahren', praesens: 'fährt', praet: 'fuhr', perf: 'ist gefahren', uz: 'bormoq (transport)' },
  { inf: 'fliegen', praesens: 'fliegt', praet: 'flog', perf: 'ist geflogen', uz: 'uchmoq' },
  { inf: 'laufen', praesens: 'läuft', praet: 'lief', perf: 'ist gelaufen', uz: 'yugurmoq / yurmoq' },
  { inf: 'stehen', praesens: 'steht', praet: 'stand', perf: 'hat gestanden', uz: 'turmoq (tik)' },
  { inf: 'sitzen', praesens: 'sitzt', praet: 'saß', perf: 'hat gesessen', uz: 'o‘tirmoq' },
  { inf: 'liegen', praesens: 'liegt', praet: 'lag', perf: 'hat gelegen', uz: 'yotmoq / joylashgan' },
  { inf: 'schlafen', praesens: 'schläft', praet: 'schlief', perf: 'hat geschlafen', uz: 'uxlamoq' },
  { inf: 'essen', praesens: 'isst', praet: 'aß', perf: 'hat gegessen', uz: 'yemoq' },
  { inf: 'trinken', praesens: 'trinkt', praet: 'trank', perf: 'hat getrunken', uz: 'ichmoq' },
  { inf: 'nehmen', praesens: 'nimmt', praet: 'nahm', perf: 'hat genommen', uz: 'olmoq' },
  { inf: 'geben', praesens: 'gibt', praet: 'gab', perf: 'hat gegeben', uz: 'bermoq' },
  { inf: 'sehen', praesens: 'sieht', praet: 'sah', perf: 'hat gesehen', uz: 'ko‘rmoq' },
  { inf: 'lesen', praesens: 'liest', praet: 'las', perf: 'hat gelesen', uz: 'o‘qimoq' },
  { inf: 'schreiben', praesens: 'schreibt', praet: 'schrieb', perf: 'hat geschrieben', uz: 'yozmoq' },
  { inf: 'sprechen', praesens: 'spricht', praet: 'sprach', perf: 'hat gesprochen', uz: 'gapirmoq' },
  { inf: 'helfen', praesens: 'hilft', praet: 'half', perf: 'hat geholfen', uz: 'yordam bermoq' },
  { inf: 'treffen', praesens: 'trifft', praet: 'traf', perf: 'hat getroffen', uz: 'uchrashmoq' },
  { inf: 'vergessen', praesens: 'vergisst', praet: 'vergaß', perf: 'hat vergessen', uz: 'unutmoq' },
  { inf: 'verstehen', praesens: 'versteht', praet: 'verstand', perf: 'hat verstanden', uz: 'tushunmoq' },
  { inf: 'finden', praesens: 'findet', praet: 'fand', perf: 'hat gefunden', uz: 'topmoq' },
  { inf: 'bringen', praesens: 'bringt', praet: 'brachte', perf: 'hat gebracht', uz: 'olib kelmoq' },
  { inf: 'denken', praesens: 'denkt', praet: 'dachte', perf: 'hat gedacht', uz: 'o‘ylamoq' },
  { inf: 'kennen', praesens: 'kennt', praet: 'kannte', perf: 'hat gekannt', uz: 'bilmoq (tanish)' },
  { inf: 'wissen', praesens: 'weiß', praet: 'wusste', perf: 'hat gewusst', uz: 'bilmoq (ma’lumot)' },
  { inf: 'beginnen', praesens: 'beginnt', praet: 'begann', perf: 'hat begonnen', uz: 'boshlamoq' },
  { inf: 'gewinnen', praesens: 'gewinnt', praet: 'gewann', perf: 'hat gewonnen', uz: 'yutmoq' },
  { inf: 'verlieren', praesens: 'verliert', praet: 'verlor', perf: 'hat verloren', uz: 'yo‘qotmoq' },
  { inf: 'empfehlen', praesens: 'empfiehlt', praet: 'empfahl', perf: 'hat empfohlen', uz: 'tavsiya qilmoq' },
  { inf: 'entscheiden', praesens: 'entscheidet', praet: 'entschied', perf: 'hat entschieden', uz: 'qaror qilmoq' },
  { inf: 'fallen', praesens: 'fällt', praet: 'fiel', perf: 'ist gefallen', uz: 'yiqilmoq / tushmoq' },
  { inf: 'halten', praesens: 'hält', praet: 'hielt', perf: 'hat gehalten', uz: 'ushlamoq / to‘xtamoq' },
  { inf: 'rufen', praesens: 'ruft', praet: 'rief', perf: 'hat gerufen', uz: 'chaqirmoq' },
  { inf: 'schwimmen', praesens: 'schwimmt', praet: 'schwamm', perf: 'ist geschwommen', uz: 'suzmoq' },
  { inf: 'tragen', praesens: 'trägt', praet: 'trug', perf: 'hat getragen', uz: 'kiymoq / ko‘tarmoq' }
];
