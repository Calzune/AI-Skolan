// Innehållet i kursen. Rätt svar står alltid först här; appen blandar ordningen.
// L = lektion, Q = ett rätt svar, F = flera rätta svar, O = sätt i ordning.
const DELAR = [];
const L = (id, t, min, x, kom, gor, prompt, fragor) => ({ id, t, min, x, kom, gor, prompt, fragor });
const Q = (q, a, v) => ({ typ: 'ett', q, ratt: [a[0]], fel: a.slice(1), v });
const F = (q, ratt, fel, v) => ({ typ: 'flera', q, ratt, fel, v });
const O = (q, ord, v) => ({ typ: 'ordna', q, ord, v });

DELAR.push({
  id: 'g', namn: 'Grunden', kort: 'Vad AI:n gör, vad du gör och vilka sorters appar som finns.',
  lektioner: [
    L('g1', 'Du är beställare, AI:n är byggare', 6, [
      'Tänk dig att du anlitar en mycket snabb snickare som aldrig har träffat dig. Snickaren kan nästan allt om att bygga, men vet ingenting om vad du vill ha. Säger du "bygg ett skjul" får du ett skjul, men kanske utan fönster och med dörren åt fel håll.',
      'Så fungerar det att bygga med AI. Claude skriver koden. **Du bestämmer vad som ska byggas, för vem och när det är bra nog.** Du behöver inte kunna skriva kod, men du behöver kunna förklara, titta på resultatet och säga vad som är fel.',
      { h: 'När du inte säger något, gissar AI:n' },
      'Allt du utelämnar fyller Claude i med det vanligaste valet. Det vanligaste är ofta helt okej för tekniska detaljer, men sällan rätt för det som gör appen till din. Lägg därför orden på det som är speciellt med din idé.',
      { l: ['**Din del:** idén, reglerna, vad som är viktigt, testa på riktigt, säga ja eller nej.', '**Claudes del:** välja teknik, skriva kod, hitta fel, förklara, föreslå förbättringar.', '**Gemensamt:** planera, prioritera och dela upp arbetet.'] },
    ], 'Du behöver inte kunna koda. Du behöver kunna beställa, testa och bestämma.',
    'Skriv ner en app eller ett spel du vill ha. Skriv sedan tre saker som gör just din version speciell. Det är de tre sakerna du alltid ska ta med när du ber Claude bygga.', null, [
      Q('Vad händer oftast om du utelämnar något viktigt i din beställning?', ['Claude väljer det vanligaste alternativet åt dig', 'Claude frågar alltid dig innan den fortsätter bygga', 'Den delen lämnas tom tills du fyller i den själv', 'Bygget stoppas med ett felmeddelande'], 'Claude fyller luckor med vanliga val. Det går ofta bra för tekniken, men inte för det som gör idén till din.'),
      F('Vad är din del av jobbet?', ['Säga vad som är viktigt', 'Testa resultatet på riktigt', 'Bestämma när det är bra nog'], ['Skriva koden själv', 'Lära dig alla kommandon utantill'], 'Du styr, testar och bestämmer. Koden skriver Claude.'),
      Q('Vilken detalj är viktigast att skriva ut i beställningen av ett bilspel?', ['Att bilen ska byggas av skrot och gå sönder vid krascher', 'Att spelet ska starta när man öppnar det i telefonens webbläsare', 'Att knapparna ska gå att trycka på med tummen', 'Att spelet ska ha en meny, en bana och poäng'], 'Det speciella med din idé kan AI:n inte gissa. Resten är självklart eller tekniska val.'),
    ]),
    L('g2', 'Fyra sorters byggen', 7, [
      'Nästan allt du vill göra hamnar i en av fyra grupper. Väljer du rätt från början slipper du bygga om.',
      { l: [
        '**Webbsida eller webbspel.** Öppnas med en länk i vilken webbläsare som helst. Snabbast att bygga, lättast att dela.',
        '**PWA (webbapp på hemskärmen).** En webbsida som kan installeras i mobilen, får egen ikon och kan fungera utan nät. Ofta bästa valet för en app till dig själv.',
        '**Android-app från Play Store.** Paketerad som en riktig app. Kräver utvecklarkonto, granskning och mer jobb. En färdig webbapp kan ofta paketeras om till detta senare.',
        '**Program på datorn.** Till exempel ett skript som sorterar filer, eller ett spel gjort i Godot som körs på Windows.',
      ] },
      { h: 'Tumregeln: börja på webben' },
      'En webbapp syns direkt, går att testa i mobilen samma minut och kan flyttas till Play Store när den är bra. Börja bara någon annanstans om du vet att du måste, till exempel för ett tungt 3D-spel.',
    ], 'Börja som webbapp. Gör den till PWA när du använder den på riktigt. Gå till Play Store sist.',
    'Ta idén du skrev i förra lektionen och bestäm vilken av de fyra den är. Fråga Claude om du är osäker.', 'Jag har en idé: [beskriv idén]. Ska den vara en webbsida, en PWA, en Android-app eller ett datorprogram? Ge mig ett rekommenderat val och den viktigaste anledningen, max fem meningar.', [
      Q('Du vill ha en träningsapp som bara du ska använda i mobilen. Vad passar oftast bäst?', ['En PWA', 'En app i Play Store', 'Ett datorprogram', 'Ett Unity-spel'], 'En PWA ger ikon på hemskärmen utan konto, avgift eller granskning.'),
      Q('Vad är en PWA?', ['En webbapp som kan installeras på hemskärmen', 'En app som bara går att hämta från Play Store', 'Ett filformat som appar packas i före uppladdning', 'En webbsida som bara fungerar på datorn'], 'PWA står för progressive web app: en webbsida med extra förmågor.'),
      Q('Varför är det klokt att börja på webben även om målet är Play Store?', ['Du kan testa direkt och paketera om appen senare', 'Google kräver att appen funnits på webben i ett år', 'Webbappar är alltid snabbare än Android-appar', 'Då slipper du utvecklarkontot'], 'Kontot behöver du ändå. Vinsten är att du hinner göra appen bra innan du lägger tid på butiken.'),
    ]),
    L('g3', 'Var du bygger: chatt, artifact eller Claude Code', 8, [
      'Claude finns på flera ställen. De är bra på olika saker, och på Pro delar de på samma användningsgräns.',
      { l: [
        '**Vanlig chatt.** Bra för att bolla idéer, få något förklarat och skriva en beställning. Bygg inte stora appar här.',
        '**Artifact.** En sida som byggs och visas direkt, med egen länk. Perfekt för små verktyg, enkla spel och för att testa en idé. Den här kursen är en artifact.',
        '**Claude Code i mobilen eller på webben.** Claude arbetar i en egen dator i molnet, med riktiga filer, och kan spara allt på GitHub. Du kan stänga appen medan jobbet pågår. Bra för projekt som ska leva länge.',
        '**Claude Code på din dator.** I skrivbordsappen eller terminalen. Behövs när arbetet kräver något på datorn, till exempel Godot, Unity eller en telefon kopplad med kabel.',
      ] },
      { h: 'Så väljer du' },
      'Går det att bygga på en kväll och får det plats på en sida? Artifact. Ska du fortsätta på det i veckor? Claude Code med GitHub. Behövs ett program på datorn? Claude Code på datorn.',
      'Tänk på att en molnsession är tillfällig. Det som inte är sparat på GitHub kan försvinna när sessionen städas bort.',
    ], 'Små saker som artifact, långlivade projekt i Claude Code med GitHub, datorn när du måste.',
    'Öppna Claude-appen och hitta kodläget (Code). Du behöver inte bygga något än, bara veta var det finns.', null, [
      Q('Du ska bygga ett spel som du tänker utveckla i flera månader. Var passar det bäst?', ['Claude Code med ett GitHub-projekt', 'En enda lång chatt där allt finns samlat', 'En ny artifact för varje del av spelet', 'En mapp på telefonen med kopierad kod'], 'Långlivade projekt behöver riktiga filer och sparpunkter. Det får du med Claude Code och GitHub.'),
      Q('Vad kan hända med filer i en molnsession som du aldrig sparat till GitHub?', ['De kan försvinna när sessionen städas bort', 'De sparas automatiskt på GitHub efter ett dygn', 'De ligger kvar så länge ditt konto finns', 'De flyttas till telefonens hämtade filer'], 'Molndatorn är tillfällig. Be Claude spara (commit och push) innan du går.'),
      Q('När behöver du Claude Code på din egen dator?', ['När arbetet kräver Godot, Unity eller en inkopplad telefon', 'Så fort projektet har mer än en fil att hålla reda på', 'När du vill spara projektet på GitHub mellan passen', 'När du bygger en webbapp för mobilen'], 'Annars räcker mobilen eller webben långt.'),
    ]),
    L('g4', 'HTML, CSS och JavaScript på fem minuter', 8, [
      'Du behöver inte skriva kod, men du får mycket bättre resultat om du vet vad delarna heter.',
      { l: ['**HTML** är innehållet: rubriker, knappar, bilder, textfält.', '**CSS** är utseendet: färger, storlekar, avstånd, var saker ligger.', '**JavaScript** är beteendet: vad som händer när du trycker, räknar, sparar eller spelar.'] },
      'Så här liten kan en fungerande app vara:',
      { c: '<button id="k">Tryck</button>\n<p id="n">0</p>\n<script>\n  let antal = 0;\n  document.getElementById("k").onclick = () => {\n    antal = antal + 1;\n    document.getElementById("n").textContent = antal;\n  };\n</script>' },
      'Knappen och siffran är HTML. Raderna i `script` är JavaScript: de håller reda på ett tal, ökar det när du trycker och visar det.',
      { h: 'Varför det hjälper dig' },
      'Säger du "knappen ser fel ut" letar Claude i utseendet. Säger du "knappen gör inget" letar Claude i beteendet. Du har redan sparat en runda.',
    ], 'HTML är innehåll, CSS är utseende, JavaScript är beteende.',
    'Be Claude förklara en liten app rad för rad. Läs tills du kan peka ut vilken del som gör vad.', 'Skriv en minimal räknar-app i en enda HTML-fil. Förklara sedan varje rad på enkel svenska för någon som aldrig kodat. Markera vad som är innehåll, utseende och beteende.', [
      Q('Texten är för liten i mobilen. Vilken del handlar det om?', ['CSS', 'JavaScript', 'Databasen', 'GitHub'], 'Storlek och avstånd är utseende, alltså CSS.'),
      Q('Poängen ökar inte när du träffar en fiende. Vilken del är det troligen?', ['JavaScript', 'CSS', 'HTML', 'Ikonen'], 'Något som ska hända men inte händer är beteende.'),
      Q('Vad är HTML?', ['Innehållet på sidan, som knappar och text', 'Reglerna för vad som händer när man trycker', 'Utseendet på sidan, som färger och avstånd', 'Platsen på nätet där sidans filer ligger'], 'HTML är själva sakerna på sidan.'),
    ]),
    L('g5', 'Framsida, baksida och data', 8, [
      'Appar pratar ofta om **frontend** och **backend**. Frontend är det du ser och trycker på. Backend är en dator någon annanstans som sparar och delar saker mellan användare.',
      'Många appar behöver ingen backend alls. En träningslogg för dig själv kan spara i telefonen. Så fort flera personer eller flera enheter ska se samma sak behövs däremot något gemensamt.',
      { l: ['**API** är en färdig lucka in till någon annans tjänst. Din app frågar "hur blir vädret i Skövde?" och får svar.', '**Databas** är ett ordnat lager för data, ofta på en server.', '**Hosting** är platsen där din webbapp ligger så att andra kan öppna den, till exempel GitHub Pages.'] },
      { h: 'Varför det påverkar dina krediter' },
      'Inloggning, synk och servrar gör ett projekt mycket större. Fråga dig alltid först: klarar sig version ett utan backend? Oftast är svaret ja.',
    ], 'Ingen backend förrän flera personer eller enheter måste dela data.',
    'Tänk på tre appar du använder varje dag. Vilka måste ha en backend, och vilka hade klarat sig utan?', null, [
      Q('Vilken app behöver en backend?', ['Ett spel där folk i hela landet möter varandra', 'En egen inköpslista i en telefon', 'En tidtagare för ägg', 'Ett patiensspel'], 'När flera personer ska se samma data måste den ligga på ett gemensamt ställe.'),
      Q('Vad är ett API?', ['En lucka där din app kan hämta data från en annan tjänst', 'Ett program som testar din app innan den släpps till andra', 'Platsen där din app sparar sina egna data i telefonen', 'En mall för hur appens knappar ska se ut'], 'API:et bestämmer vad du får fråga om och hur svaret ser ut.'),
      Q('Varför ska version ett helst vara utan inloggning?', ['Inloggning gör projektet mycket större och dyrare att bygga', 'Inloggning går bara att ha i appar från Play Store', 'Claude får inte skriva kod som hanterar lösenord', 'Inloggning kräver att appen först har många användare'], 'Det går att bygga, men det är sällan det du behöver för att testa om idén är bra.'),
    ]),
    L('g6', 'Bygg din första lilla app', 15, [
      'Nu gör du ett helt varv: beställa, titta, ändra och använda. Välj något riktigt litet. En app som gör en sak och som du kan testa på en minut.',
      { s: ['Öppna en ny chatt i Claude.', 'Skicka beställningen nedan, med din egen idé i.', 'Testa allt i appen i mobilen. Tryck på varje knapp.', 'Skriv en lista med det du vill ändra. Skicka **alla ändringar i ett enda meddelande**.', 'Testa igen. Nöjd? Då är den klar.'] },
      { h: 'Bra första appar' },
      { l: ['Dela en restaurangnota på flera personer.', 'Slumpa vem som diskar.', 'Räkna ner till semestern.', 'Ett reaktionstest: tryck när skärmen blir grön.'] },
      'Det viktiga är inte appen utan varvet. Du kommer att göra samma varv hundratals gånger, och det är där du blir bra.',
    ], 'Beställ, testa allt, samla ändringarna, skicka dem på en gång.',
    'Bygg en av apparna. Bocka av övningen först när du har gjort minst en ändringsrunda.', 'Bygg en liten webbapp som en artifact: [vad den gör, till exempel delar en restaurangnota].\n\nDen ska:\n- fungera bra i mobilen med stora knappar\n- vara på svenska\n- göra bara den här enda saken\n\nKlart när jag kan [det du ska kunna göra, till exempel skriva summa och antal personer och se vad var och en ska betala].', [
      O('Sätt ett byggvarv i rätt ordning.', ['Beställ en liten app', 'Testa allt i mobilen', 'Samla ändringarna i en lista', 'Skicka hela listan på en gång'], 'Genom att samla ändringarna slipper du många små rundor där hela samtalet läses om.'),
      Q('Varför är det bättre att skicka fem ändringar i ett meddelande än i fem?', ['Claude läser om samtalet färre gånger', 'Claude kan bara ta emot ett meddelande om dagen', 'Då blir koden automatiskt felfri', 'Annars raderas appen'], 'Varje meddelande gör att hela samtalet skickas med igen. Det är grunden i kreditspåret längre fram.'),
      Q('Hur stor bör din allra första app vara?', ['En sak som går att testa på en minut', 'Minst tio skärmar', 'Så stor som möjligt så du lär dig mer', 'En kopia av en känd app'], 'Du lär dig av varven. Små appar ger många varv.'),
    ]),
  ],
});
