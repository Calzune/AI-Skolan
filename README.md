# AI-Skolan

Byggskolan är en svensk kurs i att bygga appar och spel med AI, från första beställningen till Play Store. Den körs i webbläsaren, går att lägga på hemskärmen och fungerar utan nät.

**Öppna kursen:** https://calzune.github.io/AI-Skolan/

## Innehåll

- 10 delar, 84 lektioner, varav 9 genomgångar från början till slut
- 253 frågor i lektionerna och 100 frågor som bara finns på proven
- Labb där man provar hur samtal kostar, hur spelkänsla fungerar och hur en bil beter sig med fysikmotor
- Repetition, promptträning, egna byggen, promptbank, ordlista och sök

Framstegen sparas bara i den egna enheten. Under Verktyg går det att spara en kopia eller flytta dem.

## Ändra något

Vanliga filer, ingen installation.

| Fil | Vad |
| --- | --- |
| `innehall/` | Lektioner, frågor, övningar |
| `bilder.js` | Figurerna i lektionerna |
| `labb.js` | Labben |
| `exempel.js` | Spelen i genomgångarna |
| `app.js`, `stil.css` | Hur appen fungerar och ser ut |

Kör `node bygg.mjs` efter varje ändring. Då får installerade appar veta att det finns en ny version.

## Andras arbete

Phaser 4.3.0 och Matter.js 0.20.0 (MIT, licenserna ligger i `vendor/`). Typsnitten Familjen Grotesk och Figtree (SIL Open Font License).
