# Poizvedba

*Kaj je bilo razumljeno, sklepano, ugotovljeno in puščeno odprto; nato odgovor z dokazno podlago*

Kaj gradivo pove o prilogah in njihovi hrambi?

> Podlage: SPRAŠEVALEC, zgolj navedba spraševalca; ZNANJE, pomen na področju iz Semantic Core brez dokazov predmeta obravnave; PREDMET, dokazi iz korpusa ali predloženega gradiva; SKLEPANJE, brez dokazne povezave; NERAZREŠENO, nasprotni dokazi ali stran odprtega nesoglasja. Dokazni statusi iz rekonstrukcije so: IZKAZANO, ZAPISANO, IZPELJANO, ZATRJEVANO, NAKAZANO, NEPODPRTO, OVRŽENO.

> Ta dokument ne podaja dokončne presoje. Znanje ugotavlja pomen izraza ali pričakovanje vira, nikoli ravnanja predmeta obravnave; odsotnost dokazov je odprto vprašanje, ne ugotovitev; sklepi, ki zahtevajo strokovno presojo, ostajajo v pristojnosti osebe, za katero je bila poizvedba pripravljena.

## Kaj je bilo razumljeno

Vse trditve poizvedbe z dokaznim statusom in izvorom dokazov. Dokazni status se izpelje iz dokaznih povezav in se ne vpisuje; podlaga se izpelje iz statusa in pripadnosti dokazov. PODROČJE pomeni pomen izraza ali pričakovanje vira; PREDMET pomeni vsebino tega korpusa ali delovanje obravnavane organizacije.

| oznaka | obseg | trditev | dokazni status | podlaga | podpirajo |
| --- | --- | --- | --- | --- | --- |
| `P-HRAMBA` | PREDMET | Arhiv hrani vse priloge. | NEPODPRTO | SKLEPANJE | nihče |
| `P-IME` | PREDMET | Arhiv ima samodejno podaljševanje hrambe. | NAKAZANO | PREDMET | PREDMET |
| `P-IZBRIS` | PREDMET | Priloga A je bila izbrisana. | OVRŽENO | NERAZREŠENO | PREDMET |
| `P-IZJAVA` | PREDMET | Skrbnik pregleduje vsako prilogo. | ZATRJEVANO | PREDMET | PREDMET |
| `P-OHRANJENA` | PREDMET | Priloga A je ohranjena. | IZKAZANO | NERAZREŠENO | PREDMET |
| `P-POJEM` | PODROČJE | Priloga je gradivo, povezano z zapisom. | ZAPISANO | ZNANJE | ZNANJE |
| `P-ROK` | PREDMET | Rok hrambe prilog je določen. | NEPODPRTO | SKLEPANJE | nihče |
| `P-ZAHTEVA` | PREDMET | Spraševalec potrebuje dostop do prilog. | ZATRJEVANO | SPRAŠEVALEC | SPRAŠEVALEC |
| `P-ZAPIS` | PREDMET | Pregledani zapis vsebuje prilogo A. | IZKAZANO | PREDMET | PREDMET |

Pojmi, na katere se nanašajo trditve:

- Arhiv (Arhiv): Izmišljeni arhiv za prikaz metode.
- Hramba (Hramba)
- Priloga (Priloga)

## Kaj ostaja negotovo

- `Q-HRAMBA` Ali so ohranjene vse priloge?
  - o: P-HRAMBA
  - kdo ali kaj lahko razreši: skrbnik arhiva s popolnim popisom in pregledom prilog
  - razkrito z: E-ZAPIS
- `Q-ROK` Kateri rok hrambe velja?
  - o: P-ROK
  - kdo ali kaj lahko razreši: skrbnik pravil hrambe z veljavnim pravilom
  - razkrito z: E-ISKANJE
- `Q-SPOR` Katero obvestilo velja za isti posnetek priloge A?
  - o: C-PRILOGA
  - kdo ali kaj lahko razreši: skrbnik zapisov s časovno opredeljeno popravo
  - razkrito z: E-IZBRIS, E-OHRANJENA

Odgovorjena vprašanja s trditvijo, katere dokazi dajejo odgovor:

- `Q-ZAPIS` Ali pregledani zapis vsebuje prilogo? `P-ZAPIS`

## Kako smo iskali odgovore

Vsak postopek (iskanje ali preverjanje) ima namen in navedbo, čemu služi. Postopek, ki ni našel ničesar, vrne zapis ISKANJE z opredelitvijo pregledanega nabora. Postopek ni več aktualen, ko je njegovo vprašanje odgovorjeno ali ko dokazi nasprotujejo preverjani razlagi.

| oznaka | namen | za | postopek | pridobljeno | stanje |
| --- | --- | --- | --- | --- | --- |
| `PR-NAJDI` | POIŠČI | vprašanje Q-ZAPIS | Preberi zapis in njegovo prilogo. | E-ZAPIS | ni več aktualno: vprašanje Q-ZAPIS je odgovorjeno s trditvijo P-ZAPIS |
| `PR-IZRAZ` | POVEŽI IZRAZE | pojem Priloga | Preveri izraz za povezano gradivo v zapisu. | E-ZAPIS | aktualno |
| `PR-TEST` | PREIZKUS | trditev P-IZBRIS | Preveri prisotnost priloge A v istem posnetku. | E-OHRANJENA | ni več aktualno: trditvi P-IZBRIS nasprotujejo dokazi E-OHRANJENA |
| `PR-HRAMBA` | PRIDOBI DOKAZE | trditev P-HRAMBA | Pridobi popoln popis prilog; postopek še ni izveden. | nič zabeleženega | aktualno |
| `PR-ROK` | RAZREŠI | vprašanje Q-ROK | Poišči rok v kazalu hrambe. | E-ISKANJE | aktualno |
| `PR-SPOR` | RAZJASNI | nesoglasje C-PRILOGA | Pridobi pojasnilo neskladja; postopek še ni izveden. | nič zabeleženega | aktualno |

## Kaj je bilo ugotovljeno

Dokazi po pripadnosti. Gradivo spraševalca je njegova navedba; znanje določa pomen na področju; le gradivo predmeta obravnave lahko ugotavlja dejstva o njem.

### Izvor: SPRAŠEVALEC

Vloge: sprasevalec.

- `E-VPRASANJE` PRIČEVANJE sprasevalec/Izjava/1 @ sinteticni-primer-1 -- Potrebujem dostop do prilog.
  - izvor: sprasevalec/Izjava/1; način PREDLOŽENO; zajeto 2026-11-30T09:00:00.000Z
  - opomba: Sintetično gradivo, ustvarjeno izključno za ta ponovljivi primer.

### Izvor: ZNANJE

Vloge: slovar.

- `E-POJEM` DOKUMENTACIJA slovar/Geslo/priloga @ sinteticni-primer-1 -- Priloga je gradivo, povezano z zapisom.
  - izvor: slovar/Geslo/priloga; način OPAŽENO; zajeto 2026-11-30T09:01:00.000Z
  - opomba: Sintetično gradivo, ustvarjeno izključno za ta ponovljivi primer.

### Izvor: PREDMET

Vloge: arhiv.

- `E-IME` POIMENOVANJE arhiv/Ime/samodejna-hramba @ sinteticni-primer-1 -- Samodejna hramba
  - izvor: arhiv/Ime/samodejna-hramba; način OPAŽENO; zajeto 2026-11-30T09:06:00.000Z
  - opomba: Sintetično gradivo, ustvarjeno izključno za ta ponovljivi primer.
- `E-ISKANJE` ISKANJE arhiv/Iskanje/rok @ sinteticni-primer-1 [pregledano: kazalo hrambe v sintetičnem arhivu, po načinu BESEDILO] -- V pregledanem kazalu ni roka hrambe.
  - izvor: arhiv/Iskanje/rok; način OPAŽENO; zajeto 2026-11-30T09:05:00.000Z
  - opomba: Sintetično gradivo, ustvarjeno izključno za ta ponovljivi primer.
- `E-IZBRIS` DOKUMENTACIJA arhiv/Obvestilo/izbris @ sinteticni-primer-1 -- Priloga A je bila izbrisana.
  - izvor: arhiv/Obvestilo/izbris; način OPAŽENO; zajeto 2026-11-30T09:03:00.000Z
  - opomba: Sintetično gradivo, ustvarjeno izključno za ta ponovljivi primer.
- `E-IZJAVA` PRIČEVANJE arhiv/Izjava/skrbnik @ sinteticni-primer-1 -- Pregledam vsako prilogo.
  - izvor: arhiv/Izjava/skrbnik; način PREDLOŽENO; zajeto 2026-11-30T09:07:00.000Z
  - opomba: Sintetično gradivo, ustvarjeno izključno za ta ponovljivi primer.
- `E-OHRANJENA` OPAZOVANJE arhiv/Posnetek/priloga-a @ sinteticni-primer-1 -- Priloga A je prisotna in berljiva.
  - izvor: arhiv/Posnetek/priloga-a; način OPAŽENO; zajeto 2026-11-30T09:04:00.000Z
  - opomba: Sintetično gradivo, ustvarjeno izključno za ta ponovljivi primer.
- `E-ZAPIS` OPAZOVANJE arhiv/Zapis/1 @ sinteticni-primer-1 -- Pregledani zapis vsebuje prilogo A.
  - izvor: arhiv/Zapis/1; način OPAŽENO; zajeto 2026-11-30T09:02:00.000Z
  - opomba: Sintetično gradivo, ustvarjeno izključno za ta ponovljivi primer.

## Kje si dokazi nasprotujejo

- `C-PRILOGA` P-IZBRIS nasproti P-OHRANJENA: Za isti posnetek izbris in ohranjenost ne moreta veljati hkrati.

## Odgovor z dokazno podlago

Vsak stavek izraža eno trditev; pod njim so njen dokazni status, podlaga, dokazi glede na to, kaj dovoljujejo sklepati, in vloge, pri katerih so bili prebrani. Pravila rekonstrukcije o prenosu sprejetega pomena se tu ne uporabljajo: poizvedba ničesar ne prenaša.

- `P-ZAHTEVA` Trditev »Spraševalec potrebuje dostop do prilog.« je navedena, ni pa neodvisno ugotovljena.
  - ZATRJEVANO; podlaga SPRAŠEVALEC: zgolj navedba spraševalca.
  - zatrjuje: E-VPRASANJE
  - prebrano pri sprasevalec
- `P-POJEM` Priloga je gradivo, povezano z zapisom.
  - ZAPISANO; podlaga ZNANJE: znanje o področju, brez dokazov predmeta obravnave.
  - zapisuje: E-POJEM
  - prebrano pri slovar
- `P-ZAPIS` Pregledani zapis vsebuje prilogo A.
  - IZKAZANO; podlaga PREDMET: dokazi predmeta obravnave.
  - izkazuje: E-ZAPIS
  - prebrano pri arhiv
- `P-HRAMBA` Za trditev »Arhiv hrani vse priloge.« ni ugotovljeno, da drži.
  - NEPODPRTO; podlaga SKLEPANJE: sklep brez dokazne povezave.
  - brez dokazne povezave
- `P-ROK` Za trditev »Rok hrambe prilog je določen.« ni ugotovljeno, da drži.
  - NEPODPRTO; podlaga SKLEPANJE: sklep brez dokazne povezave.
  - brez dokazne povezave
- `P-IZBRIS` Trditev »Priloga A je bila izbrisana.« je sporna; dokazi je ne razrešijo.
  - OVRŽENO; podlaga NERAZREŠENO: ena stran odprtega nesoglasja.
  - zapisuje: E-IZBRIS; nasprotujejo: E-OHRANJENA
  - prebrano pri arhiv
- `P-OHRANJENA` Trditev »Priloga A je ohranjena.« je sporna; dokazi je ne razrešijo.
  - IZKAZANO; podlaga NERAZREŠENO: ena stran odprtega nesoglasja.
  - izkazuje: E-OHRANJENA
  - prebrano pri arhiv
- `P-IME` Trditev »Arhiv ima samodejno podaljševanje hrambe.« je zgolj nakazana, ni pa ugotovljena.
  - NAKAZANO; podlaga PREDMET: gradivo predmeta obravnave, ki le nakazuje (poimenovanje).
  - nakazuje: E-IME
  - prebrano pri arhiv
- `P-IZJAVA` Trditev »Skrbnik pregleduje vsako prilogo.« je navedena, ni pa neodvisno ugotovljena.
  - ZATRJEVANO; podlaga PREDMET: gradivo predmeta obravnave, ki le zatrjuje (izjava osebe).
  - zatrjuje: E-IZJAVA
  - prebrano pri arhiv

Ni ugotovljeno in je tako tudi navedeno:

- Ali so ohranjene vse priloge? (skrbnik arhiva s popolnim popisom in pregledom prilog)
- Kateri rok hrambe velja? (skrbnik pravil hrambe z veljavnim pravilom)
- Katero obvestilo velja za isti posnetek priloge A? (skrbnik zapisov s časovno opredeljeno popravo)

## Sledljivost

Izjava v odgovoru, trditev, ki jo izraža, njena podlaga, pripadajoči dokazi z izvorom in dovoljenim sklepom, postopek pridobitve dokazov ter vprašanje, ki mu je postopek služil. Sled je mogoče brati nazaj od vsakega stavka odgovora.

| izjava | trditev | podlaga | dokazi | prek | za vprašanje |
| --- | --- | --- | --- | --- | --- |
| Trditev »Spraševalec potrebuje dostop do prilog.« je navedena, ni pa neodvisno ugotovljena. | `P-ZAHTEVA` | SPRAŠEVALEC | E-VPRASANJE (SPRAŠEVALEC, PRIČEVANJE, zatrjuje) |  |  |
| Priloga je gradivo, povezano z zapisom. | `P-POJEM` | ZNANJE | E-POJEM (ZNANJE, DOKUMENTACIJA, zapisuje) |  |  |
| Pregledani zapis vsebuje prilogo A. | `P-ZAPIS` | PREDMET | E-ZAPIS (PREDMET, OPAZOVANJE, izkazuje) | PR-NAJDI POIŠČI, PR-IZRAZ POVEŽI IZRAZE | Q-ZAPIS |
| Za trditev »Arhiv hrani vse priloge.« ni ugotovljeno, da drži. | `P-HRAMBA` | SKLEPANJE | brez dokazne povezave |  |  |
| Za trditev »Rok hrambe prilog je določen.« ni ugotovljeno, da drži. | `P-ROK` | SKLEPANJE | brez dokazne povezave |  |  |
| Trditev »Priloga A je bila izbrisana.« je sporna; dokazi je ne razrešijo. | `P-IZBRIS` | NERAZREŠENO | E-IZBRIS (PREDMET, DOKUMENTACIJA, zapisuje) |  |  |
| Trditev »Priloga A je bila izbrisana.« je sporna; dokazi je ne razrešijo. | `P-IZBRIS` | NERAZREŠENO | E-OHRANJENA (PREDMET, OPAZOVANJE, nasprotuje) | PR-TEST PREIZKUS |  |
| Trditev »Priloga A je ohranjena.« je sporna; dokazi je ne razrešijo. | `P-OHRANJENA` | NERAZREŠENO | E-OHRANJENA (PREDMET, OPAZOVANJE, izkazuje) | PR-TEST PREIZKUS |  |
| Trditev »Arhiv ima samodejno podaljševanje hrambe.« je zgolj nakazana, ni pa ugotovljena. | `P-IME` | PREDMET | E-IME (PREDMET, POIMENOVANJE, nakazuje) |  |  |
| Trditev »Skrbnik pregleduje vsako prilogo.« je navedena, ni pa neodvisno ugotovljena. | `P-IZJAVA` | PREDMET | E-IZJAVA (PREDMET, PRIČEVANJE, zatrjuje) |  |  |

---

Ustvarjeno iz zapisa poizvedbe z orodjem semantic-core. Če se ta stran in zapis razlikujeta, velja zapis; stran je treba znova ustvariti.

Ustvarjeno iz modela `sha256:4ce9b19d9ecc6eb625311064a10a743eb0b7c8d18ad082d3bf00ec1150ad63eb` z orodjem nepripeto drevo semantic-core.
