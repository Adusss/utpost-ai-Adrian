# Utvärdering av AI-verktygen (labb v.49)

_Fylls i under labben, en rad i taget. Det här är det ni visar vid avcheckningen. Tre sätt att använda en språkmodell i flödet: den granskar, den skriver tester, den förklarar ett rött jobb. För vart och ett: vad gjorde den, och var hade den fel eller kunde inte veta?_

**Träff** = rätt och värt att åtgärda · **Miss** = fel, eller rätt men oviktigt · **Oavgjord** = kräver något modellen inte kan se (resten av repot, databasen, era beslut): en människa måste avgöra.

## 1. Granskningen

| PR                        | Punkt ur kommentaren (kort)                                          | Träff / miss / oavgjord | Varför                                                                                               |
| ------------------------- | -------------------------------------------------------------------- | ----------------------- | ---------------------------------------------------------------------------------------------------- |
| A · Redigera anteckningar | Saknar kontroll av ägarskap vid uppdatering av anteckningar.         | Träff                   | En inloggad användare kan ändra anteckningar på en annan användares tur.                             |
| A · Redigera anteckningar | `v-html` används för att visa användarens anteckningar.              | Träff                   | Användarinnehåll kan tolkas som HTML och skapa risk för XSS.                                         |
| A · Redigera anteckningar | Saknar validering av anteckningarnas typ och längd.                  | Träff                   | API:t bör kontrollera att innehållet har rätt format och rimlig längd.                               |
| A · Redigera anteckningar | API-anropet kontrollerar inte felaktiga HTTP-svar.                   | Träff                   | Gränssnittet kan visa att anteckningarna sparats trots att anropet misslyckats.                      |
| A · Redigera anteckningar | `draft` sätts först efter att bilderna hämtats.                      | Oavgjord                | Behöver kontrollera hur fel vid bildhämtning hanteras och om anteckningar riskerar att skrivas över. |
| A · Redigera anteckningar | Sparstatus återställs inte när användaren redigerar igen.            | Träff                   | Gränssnittet kan visa ”Sparat” trots att det finns nya osparade ändringar.                           |
| A · Redigera anteckningar | Textfältet saknar tillgänglig etikett och status saknar `aria-live`. | Träff                   | Det försämrar tillgängligheten för användare som använder hjälpmedel.                                |
| B · Total och sortering   | list.sort() muterar originalarrayen.                                 | Träff                   | AI upptäckte sidoeffekten och att sorteringen inte återställer ursprungsordningen.                   |
| B · Total och sortering   | Klick direkt på <th> saknar tangentbordstillgänglighet.              | Träff                   | AI upptäckte att rubriken inte är fokuserbar och rekommenderade en knapp med aria-sort.              |

**Det vi hittade i PR B som modellen inte tog upp:**

Inga ytterligare problem hittades utöver de två punkter som AI-granskningen identifierade

## 2. Testgenereringen

|                                                             | Antal tester | Gröna | Röda |
| ----------------------------------------------------------- | ------------ | ----- | ---- |
| Skrivna ur koden (`duration.ai.test.ts`)                    |              |       |      |
| Skrivna ur specen (`duration.spec.test.ts`), före lagningen |              |       |      |
| Skrivna ur specen, efter lagningen                          |              |       |      |

**Ett test som var rött av rätt skäl, och vad som var fel i koden:**

**Ett genererat test vi strök eller skrev om, och varför:**

## 3. Felanalysen

|                                            |     |
| ------------------------------------------ | --- |
| Jobbet som blev rött                       |     |
| Modellens förklaring, i en mening          |     |
| Stämde den?                                |     |
| Det vi behövde veta som inte stod i loggen |     |

## Duellen

| Vårt planterade fel (en mening) | Hittade granskaren det? | Hittade motståndarparet det? |
| ------------------------------- | ----------------------- | ---------------------------- |
|                                 |                         |                              |

**Varför hittade, eller missade, modellen det?**
