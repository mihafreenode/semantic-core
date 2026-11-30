# Poizvedba

*Kaj je bilo razumljeno, sklepano, ugotovljeno in puščeno odprto; nato odgovor z dokazno podlago*

Kaj gradivo pove o prilogah in njihovi hrambi?

> Podlage: SPRAŠEVALEC, zgolj navedba spraševalca; ZNANJE, pomen na področju iz Semantic Core brez dokazov predmeta obravnave; PREDMET, dokazi iz korpusa ali predloženega gradiva; SKLEPANJE, brez dokazne povezave; NERAZREŠENO, nasprotni dokazi ali stran odprtega nesoglasja. Dokazni statusi iz rekonstrukcije so: IZKAZANO, NAVEDENO V VIRU, IZPELJANO, ZATRJEVANO, NAKAZANO, NEPODPRTO, Z NASPROTNIMI DOKAZI.

> Ta dokument ne podaja dokončne presoje. Znanje ugotavlja pomen izraza ali pričakovanje vira, nikoli ravnanja predmeta obravnave; odsotnost dokazov je odprto vprašanje, ne ugotovitev; sklepi, ki zahtevajo strokovno presojo, ostajajo v pristojnosti osebe, za katero je bila poizvedba pripravljena.

## Kaj je bilo razumljeno

Vse trditve poizvedbe z dokaznim statusom in izvorom dokazov. Dokazni status se izpelje iz dokaznih povezav in se ne vpisuje; podlaga se izpelje iz statusa in pripadnosti dokazov. PODROČJE pomeni pomen izraza ali pričakovanje vira; PREDMET pomeni vsebino tega korpusa ali delovanje obravnavane organizacije.

| oznaka | obseg | trditev | dokazni status | podlaga | podpirajo |
| --- | --- | --- | --- | --- | --- |
| `P-HRAMBA` | PREDMET | Arhiv hrani vse priloge. | NEPODPRTO | SKLEPANJE | nihče |
| `P-IME` | PREDMET | Arhiv ima samodejno podaljševanje hrambe. | NAKAZANO | PREDMET | PREDMET |
| `P-IZBRIS` | PREDMET | Priloga A je bila izbrisana. | Z NASPROTNIMI DOKAZI | NERAZREŠENO | PREDMET |
| `P-IZJAVA` | PREDMET | Skrbnik pregleduje vsako prilogo. | ZATRJEVANO | PREDMET | PREDMET |
| `P-OHRANJENA` | PREDMET | Priloga A je ohranjena. | IZKAZANO | NERAZREŠENO | PREDMET |
| `P-POJEM` | PODROČJE | Priloga je gradivo, povezano z zapisom. | NAVEDENO V VIRU | ZNANJE | ZNANJE |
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
  - kdo ali kaj lahko razreši vprašanje: skrbnik arhiva s popolnim popisom in pregledom prilog
  - razkrito z: E-ZAPIS
- `Q-ROK` Kateri rok hrambe velja?
  - o: P-ROK
  - kdo ali kaj lahko razreši vprašanje: skrbnik pravil hrambe z veljavnim pravilom
  - razkrito z: E-ISKANJE
- `Q-SPOR` Katero obvestilo velja za isti posnetek priloge A?
  - o: C-PRILOGA
  - kdo ali kaj lahko razreši vprašanje: skrbnik zapisov s časovno opredeljeno popravo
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

Odgovori ponovijo kanonične trditve, njihove izpeljane opredelitve pa so prikazane ločeno. Preverjena sta sklic in besedilo, ne resničnost, pomensko sledenje ali veljavnost vzročne razlage.

- `P-ZAHTEVA` Kanonična trditev: Spraševalec potrebuje dostop do prilog.
  - Opredelitev: Trditev je navedena, ni pa neodvisno ugotovljena.
  - ZATRJEVANO; podlaga SPRAŠEVALEC: zgolj navedba spraševalca.
  - zatrjuje: E-VPRASANJE
  - prebrano pri sprasevalec
- `P-POJEM` Kanonična trditev: Priloga je gradivo, povezano z zapisom.
  - Opredelitev: Trditev je navedena, ni pa neodvisno ugotovljena.
  - NAVEDENO V VIRU; podlaga ZNANJE: znanje o področju, brez dokazov predmeta obravnave.
  - navaja: E-POJEM
  - prebrano pri slovar
- `P-ZAPIS` Kanonična trditev: Pregledani zapis vsebuje prilogo A.
  - IZKAZANO; podlaga PREDMET: dokazi predmeta obravnave.
  - izkazuje: E-ZAPIS
  - prebrano pri arhiv
- `P-HRAMBA` Kanonična trditev: Arhiv hrani vse priloge.
  - Opredelitev: Ni ugotovljeno, da trditev drži.
  - NEPODPRTO; podlaga SKLEPANJE: sklep brez dokazne povezave.
  - brez dokazne povezave
- `P-ROK` Kanonična trditev: Rok hrambe prilog je določen.
  - Opredelitev: Ni ugotovljeno, da trditev drži.
  - NEPODPRTO; podlaga SKLEPANJE: sklep brez dokazne povezave.
  - brez dokazne povezave
- `P-IZBRIS` Kanonična trditev: Priloga A je bila izbrisana.
  - Opredelitev: Trditev je sporna; dokazi je ne razrešijo.
  - Z NASPROTNIMI DOKAZI; podlaga NERAZREŠENO: ena stran odprtega nesoglasja.
  - navaja: E-IZBRIS; nasprotujejo: E-OHRANJENA
  - prebrano pri arhiv
- `P-OHRANJENA` Kanonična trditev: Priloga A je ohranjena.
  - Opredelitev: Trditev je sporna; dokazi je ne razrešijo.
  - IZKAZANO; podlaga NERAZREŠENO: ena stran odprtega nesoglasja.
  - izkazuje: E-OHRANJENA
  - prebrano pri arhiv
- `P-IME` Kanonična trditev: Arhiv ima samodejno podaljševanje hrambe.
  - Opredelitev: Trditev je zgolj nakazana, ni pa ugotovljena.
  - NAKAZANO; podlaga PREDMET: gradivo predmeta obravnave, ki le nakazuje (poimenovanje).
  - nakazuje: E-IME
  - prebrano pri arhiv
- `P-IZJAVA` Kanonična trditev: Skrbnik pregleduje vsako prilogo.
  - Opredelitev: Trditev je navedena, ni pa neodvisno ugotovljena.
  - ZATRJEVANO; podlaga PREDMET: gradivo predmeta obravnave, ki le zatrjuje (izjava osebe).
  - zatrjuje: E-IZJAVA
  - prebrano pri arhiv

Ni ugotovljeno in je tako tudi navedeno:

- Ali so ohranjene vse priloge? (skrbnik arhiva s popolnim popisom in pregledom prilog)
- Kateri rok hrambe velja? (skrbnik pravil hrambe z veljavnim pravilom)
- Katero obvestilo velja za isti posnetek priloge A? (skrbnik zapisov s časovno opredeljeno popravo)

## Sledljivost

Izjava v odgovoru, trditev, ki jo izraža, njena podlaga, pripadajoči dokazi z izvorom in dovoljenim sklepom, postopek pridobitve dokazov ter vprašanje, ki mu je postopek služil. Sled je mogoče brati nazaj od vsakega stavka odgovora.

| izjava | opredelitev | trditev | podlaga | dokazi | prek | za vprašanje |
| --- | --- | --- | --- | --- | --- | --- |
| Kanonična trditev: Spraševalec potrebuje dostop do prilog. | Trditev je navedena, ni pa neodvisno ugotovljena. | `P-ZAHTEVA` | SPRAŠEVALEC | E-VPRASANJE (SPRAŠEVALEC, PRIČEVANJE, zatrjuje) |  |  |
| Kanonična trditev: Priloga je gradivo, povezano z zapisom. | Trditev je navedena, ni pa neodvisno ugotovljena. | `P-POJEM` | ZNANJE | E-POJEM (ZNANJE, DOKUMENTACIJA, navaja) |  |  |
| Kanonična trditev: Pregledani zapis vsebuje prilogo A. |  | `P-ZAPIS` | PREDMET | E-ZAPIS (PREDMET, OPAZOVANJE, izkazuje) | PR-NAJDI POIŠČI, PR-IZRAZ POVEŽI IZRAZE | Q-ZAPIS |
| Kanonična trditev: Arhiv hrani vse priloge. | Ni ugotovljeno, da trditev drži. | `P-HRAMBA` | SKLEPANJE | brez dokazne povezave |  |  |
| Kanonična trditev: Rok hrambe prilog je določen. | Ni ugotovljeno, da trditev drži. | `P-ROK` | SKLEPANJE | brez dokazne povezave |  |  |
| Kanonična trditev: Priloga A je bila izbrisana. | Trditev je sporna; dokazi je ne razrešijo. | `P-IZBRIS` | NERAZREŠENO | E-IZBRIS (PREDMET, DOKUMENTACIJA, navaja) |  |  |
| Kanonična trditev: Priloga A je bila izbrisana. | Trditev je sporna; dokazi je ne razrešijo. | `P-IZBRIS` | NERAZREŠENO | E-OHRANJENA (PREDMET, OPAZOVANJE, nasprotuje) | PR-TEST PREIZKUS |  |
| Kanonična trditev: Priloga A je ohranjena. | Trditev je sporna; dokazi je ne razrešijo. | `P-OHRANJENA` | NERAZREŠENO | E-OHRANJENA (PREDMET, OPAZOVANJE, izkazuje) | PR-TEST PREIZKUS |  |
| Kanonična trditev: Arhiv ima samodejno podaljševanje hrambe. | Trditev je zgolj nakazana, ni pa ugotovljena. | `P-IME` | PREDMET | E-IME (PREDMET, POIMENOVANJE, nakazuje) |  |  |
| Kanonična trditev: Skrbnik pregleduje vsako prilogo. | Trditev je navedena, ni pa neodvisno ugotovljena. | `P-IZJAVA` | PREDMET | E-IZJAVA (PREDMET, PRIČEVANJE, zatrjuje) |  |  |

---

Ustvarjeno iz zapisa poizvedbe z orodjem semantic-core. Če se ta stran in zapis razlikujeta, velja zapis; stran je treba znova ustvariti.

Ustvarjeno iz modela `sha256:4ce9b19d9ecc6eb625311064a10a743eb0b7c8d18ad082d3bf00ec1150ad63eb` z orodjem nepripeto drevo semantic-core.
