# 📌 Rättningsrapport – fed25s-the-zoo-WilmaErikssonIllustrations

## 🎯 Uppgiftens Krav:
# The Zoo

I denna inlämningsuppgift kommer ni att bygga ett zoo. Zoo:t har ett antal djur som kommer behöva matas. 

Er uppgift kommer att göra en startsida till zoo:t. Denna bör vara väl genomtänkt grafiskt, ha en tydlig uppgyggnad
och använda sig av så många css-tekniker ni har lärt er som möjligt. 

På startsidan skall det någonstans finnas en länk till en djur-sida där besökare kan se vilka djur som finns och en
kort beskrivning av varje djur tillsammans med en bild. Tyvärr har några av djurens bilder blivit fel och dessa behöver
ni hantera på ett bra sätt. 

När en användare klickar på ett djur kommer användaren till en djur-sida där bara ett djur presenteras. Här kommer det
finnas mer information om djuret än det fanns på översiktssidan. Presentationen bör fortfarande hanteras på ett bra sätt
genom olika css-tekniker som ni har lärt er. 


## Betygskriterier

### Betyg G
- Det skall gå att klicka på ett djur för att se mer information om detta djur via en egen route.
- Från djurets egna sida skall du kunna markera om djuret nu är matat eller inte via en knapp
som heter Mata djur. När du klickar på denna knapp skall djurets status ändras så att det
framgår att det är matat. Och det skall inte längre gå att klicka på knappen. Du behöver också
lägga in tiden som djuret matades.
- Ni behöver ha en god struktur i ert projekt vad gäller komponenter och filer.

### Betyg VG
- Samtliga krav för G
- Hantera trasiga bildlänkar på ett snyggt sätt
- När du går in på djurets sida nästa gång kontrollerar du om det har gått mer än tre timmar
sedan senaste matningen. Om så är fallet nollställs matningen och det skall gå att mata djuret
igen.
- Ni skall presentera en liten notis på startsidan, samt på djursidan, om att ett djur behöver
matas om det är mer än fyra timmar sedan djuret matades.
- Ni behöver använda minst en tjänster i er applikation, både för hämtning av data och för
gemensamma beräkningar.

## Övrigt

För ett G krävs enbart att ett djur kan matas och inga regler för tider behöver vara på plats. Däremot behöver djuret sparas i listan i localStorage. 
För VG krävs att ca 80% av kraven är uppfyllda. Tidsgränserna behöver inte vara exakt som i beskrivningen, det viktiga är att det är olika tider på de olika delarna.

## 🔍 ESLint-varningar:
- /app/repos/fed25s-the-zoo-WilmaErikssonIllustrations/app/hooks/useAnimals.ts - no-unused-vars - 'error' is defined but never used.,@typescript-eslint/no-unused-vars - 'error' is defined but never used.,no-console - Unexpected console statement.
- /app/repos/fed25s-the-zoo-WilmaErikssonIllustrations/app/hooks/useImageLoader.ts - no-unused-vars - 'isFallback' is assigned a value but never used.,@typescript-eslint/no-unused-vars - 'isFallback' is assigned a value but never used.
- /app/repos/fed25s-the-zoo-WilmaErikssonIllustrations/app/services/serviceBase.ts - no-console - Unexpected console statement.

## 🏆 **Betyg: G**
📌 **Motivering:** Projektet uppfyller kraven för betyg G: det finns en översikt med klickbara djur som leder till en egen route för detaljvy (/DinaDjur/[id]), och på detaljsidan går det att mata djuret via en knapp som uppdaterar status (isFed) samt sparar tiden (lastFed). Efter matning blir knappen disabled och uppdateringen persisteras i localStorage (djuret sparas i listan), vilket gör att statusen finns kvar vid omladdning. Projektstrukturen är också god med tydlig uppdelning i components/, hooks/, models/ och services/.

För betyg VG saknas/är inte korrekt implementerade ett par centrala krav. Trasiga bildlänkar hanteras snyggt via en fallback-lösning (useImageLoader), och det finns tjänster både för datahämtning och gemensamma beräkningar (t.ex. checkIfHungry), vilket ligger i linje med VG. Däremot är notis-kravet inte uppfyllt på ett tillförlitligt sätt: på detaljsidan beräknas isHungry men används inte för att visa en notis om att djuret behöver matas när det gått >4 timmar, utan UI styrs främst av animal.isFed. Dessutom är tidslogiken inte separerad enligt uppgiften: nollställning ska ske efter >3 timmar, medan notis ska visas efter >4 timmar (olika tider på olika delar). I koden används i praktiken samma hunger-check (4h) för båda, vilket gör att 3h-regeln inte uppfylls. Sammantaget blir helheten därför G och inte VG.

💡 **Förbättringsförslag:**  
1) Implementera notis på detaljsidan baserat på tid: använd isHungry (eller motsvarande) för att faktiskt rendera en varning/notis när (nu - lastFed) > 4 timmar, och låt knapp/status-text styras av tidslogiken (hungry) snarare än enbart animal.isFed.
2) Separera tidsgränserna enligt krav: skapa två tydliga konstanter/funktioner, t.ex. SHOULD_RESET_AFTER_HOURS = 3 och SHOW_NOTICE_AFTER_HOURS = 4. Använd 3h för att nollställa isFed (så att man kan mata igen) och 4h för notisen.
3) Fixa edge case i useAnimalDetails: om id saknas eller fetch avbryts, se till att loading alltid sätts till false och visa ett tydligt fel-/tomtillstånd istället för att riskera evig “Hämtar ditt djur...”.
4) Rensa typ- och datalukt: undvik (animal as AnimalExt). Antingen typa getAnimals() som AnimalExt[] (om det är den faktiska formen ni använder i appen) eller normalisera data vid inläsning så att lastFed/longDescription alltid finns (eller är optional med tydlig hantering).
5) Åtgärda små UI/kvalitetsproblem: rätta Tailwind-klassfelet `w- full` -> `w-full`, ta bort död kod/onyttjade imports (t.ex. hungryAnimalsCount som inte används där det beräknas), och bryt ut duplicerad logik för fallback-bild/special-styling till en gemensam helper/komponent.

Fortsätt så: grunden (routing, state/persistens och komponentstruktur) är stabil, och med justerad tidslogik + tydliga notiser är du väldigt nära en komplett VG-lösning.