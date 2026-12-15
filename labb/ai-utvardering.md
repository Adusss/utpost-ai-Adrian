# Utvärdering av AI-verktygen (labb v.49)

_Fylls i under labben, en rad i taget. Det här är det ni visar vid avcheckningen. Tre sätt att använda en språkmodell i flödet: den granskar, den skriver tester, den förklarar ett rött jobb. För vart och ett: vad gjorde den, och var hade den fel eller kunde inte veta?_

**Träff** = rätt och värt att åtgärda · **Miss** = fel, eller rätt men oviktigt · **Oavgjord** = kräver något modellen inte kan se (resten av repot, databasen, era beslut): en människa måste avgöra.

## 1. Granskningen

| PR                        | Punkt ur kommentaren (kort) | Träff / miss / oavgjord | Varför |
| ------------------------- | --------------------------- | ----------------------- | ------ |
| A · Redigera anteckningar |                             |                         |        |
| B · Total och sortering   |                             |                         |        |

**Det vi hittade i PR B som modellen inte tog upp:**

## 2. Testgenereringen

|                                                             | Antal tester | Gröna | Röda |
| ----------------------------------------------------------- | ------------ | ----- | ---- |
| Skrivna ur koden (`duration.ai.test.ts`)                    |              |       |      |
| Skrivna ur specen (`duration.spec.test.ts`), före lagningen |              |       |      |
| Skrivna ur specen, efter lagningen                          |              |       |      |

**Ett test som var rött av rätt skäl, och vad som var fel i koden:**

**Ett genererat test vi strök eller skrev om, och varför:**

## 3. Felanalysen

## 3. Felanalysen

|                                            |                                                                                                                                                                                                                                                  |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Jobbet som blev rött                       | CI / Kvalitet och Säkerhet                                                                                                                                                                                                                       |
| Modellens förklaring, i en mening          | Kvalitet misslyckades eftersom `HomeView.vue` och `ToursView.vue` fortfarande använder `distanceM` i GraphQL-frågor, trots att fältet saknas i schemat. Säkerhet misslyckades på grund av en kritisk sårbarhet i produktionsberoendet `mongodb`. |
| Stämde den?                                | Ja, förklaringarna stämde med felmeddelandena i CI-loggen.                                                                                                                                                                                       |
| Det vi behövde veta som inte stod i loggen | Vi behövde kontrollera hela repot för att förstå hur namnbytet till `distanceMeters` påverkade klientens queries och API:ets schema. För säkerhetsfelet behövde vi kontrollera vilken version av `mongodb` som faktiskt användes.                |

## Duellen

| Vårt planterade fel (en mening) | Hittade granskaren det? | Hittade motståndarparet det? |
| ------------------------------- | ----------------------- | ---------------------------- |
|                                 |                         |                              |

**Varför hittade, eller missade, modellen det?**
