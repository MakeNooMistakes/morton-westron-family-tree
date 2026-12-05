/* ==========================================================================
   Morton & Westron — Verified Genealogy Dataset & Tree Geometry
   Privacy Mode Active: Zero living birth dates, addresses, or private data.
   ========================================================================== */

window.FAMILY_DATA = {
  generations: [
    { gen: 1, roman: 'GEN I',   title: 'Present Anchor',      era: 'Living' },
    { gen: 2, roman: 'GEN II',  title: 'Parents',             era: 'Swansea' },
    { gen: 3, roman: 'GEN III', title: 'Grandparents',        era: '1925 – 2024' },
    { gen: 4, roman: 'GEN IV',  title: 'Great-Grandparents',  era: '1884 – 1995' },
    { gen: 5, roman: 'GEN V',   title: '2× Great-Grandparents', era: '1853 – 1967' },
    { gen: 6, roman: 'GEN VI',  title: '3× Great-Grandparents', era: '1844 – 1922' },
    { gen: 7, roman: 'GEN VII', title: '4× Great-Grandparents', era: 'c. 1815 – 1846' }
  ],

  people: {
    james: {
      id: 'james',
      gen: 1,
      monogram: 'JM',
      relationship: 'Generation I · Direct Anchor',
      name: 'James Morton',
      aka: 'formerly Andrew James Westron',
      dates: 'Living',
      place: 'United Kingdom',
      footnote: '7 Verified Generations',
      branch: 'self',
      tier: 'strong',
      tierLabel: 'Verified',
      parents: ['andrew', 'jayne'],
      spouse: null,
      children: [],
      summary: 'Direct research anchor uniting the Swansea & Pontardulais Morton, Skyrme, Westron, Ledster, Davies, Roberts, Isaac, Rees, and Roach lines with 19th-century origins in Polesworth (Warwickshire), Polwarth (Scottish Borders), and Pembrey (Carmarthenshire).',
      facts: [
        ['Status', 'Living (exact birth date & address withheld under Privacy Mode)'],
        ['Father', 'Andrew Westron (Living)'],
        ['Mother', 'Jayne Morton (Living)'],
        ['Verified Depth', '7 Generations back to Q4 1840 (Burton upon Trent / Polesworth) & Q1 1844 (Pembrey, Carmarthenshire)']
      ],
      sources: ['Direct family report']
    },

    andrew: {
      id: 'andrew',
      gen: 2,
      monogram: 'AW',
      relationship: 'Generation II · Father',
      name: 'Andrew Westron',
      dates: 'Living',
      place: 'Swansea Area, Wales',
      footnote: 'Paternal Westron Line',
      branch: 'paternal',
      tier: 'moderate',
      tierLabel: 'Family Report',
      parents: ['fred', 'betty'],
      spouse: 'jayne',
      children: ['james'],
      summary: 'Paternal father. Raised in the Swansea Westron family alongside siblings Royston, David, one unnamed brother, and sister Gloria (residing in Norway).',
      facts: [
        ['Status', 'Living (Privacy Mode)'],
        ['Parents', 'Frederick ("Fred") Westron & Betty Westron'],
        ['Siblings', 'Royston, David, one brother, and Gloria (Norway)']
      ],
      sources: ['Direct family report']
    },

    jayne: {
      id: 'jayne',
      gen: 2,
      monogram: 'JM',
      relationship: 'Generation II · Mother',
      name: 'Jayne Morton',
      dates: 'Living',
      place: 'Swansea, Wales',
      footnote: 'Maternal Morton Line',
      branch: 'maternal',
      tier: 'strong',
      tierLabel: 'Verified',
      parents: ['dayton', 'carol'],
      spouse: 'andrew',
      children: ['james'],
      summary: 'Maternal mother. Named alongside siblings Stuart and Claire Morton in Dayton Stuart Morton’s January 2024 Swansea family notice, and sister to Christopher Stuart Morton (1968).',
      facts: [
        ['Status', 'Living (Privacy Mode)'],
        ['Parents', 'Dayton Stuart Morton (1947–2024) & Janet Carol ("Carol") Davies'],
        ['Siblings', 'Christopher Stuart Morton (Q2–Q3 1968), Stuart Morton (Living), Claire Morton (Living)']
      ],
      sources: ['Direct family report', 'WalesOnline / Funeral-notices.co.uk (20 Jan 2024)']
    },

    stuart: {
      id: 'stuart',
      gen: 2,
      monogram: 'SM',
      relationship: 'Generation II · Maternal Uncle',
      name: 'Stuart Morton',
      dates: 'Living',
      place: 'Swansea, Wales',
      footnote: 'Brother of Jayne, Claire & Christopher',
      branch: 'maternal',
      tier: 'strong',
      tierLabel: 'Verified',
      parents: ['dayton', 'carol'],
      spouse: null,
      children: [],
      summary: 'Son of Dayton Stuart Morton and Janet Carol ("Carol") Davies. Named alongside sisters Jayne and Claire in Dayton’s January 2024 Swansea family notice.',
      facts: [
        ['Status', 'Living (Privacy Mode)'],
        ['Parents', 'Dayton Stuart Morton (1947–2024) & Janet Carol ("Carol") Davies'],
        ['Siblings', 'Christopher Stuart Morton (Q2–Q3 1968), Jayne Morton (Living), Claire Morton (Living)']
      ],
      sources: ['Direct family report', 'WalesOnline / Funeral-notices.co.uk (20 Jan 2024)']
    },

    claire: {
      id: 'claire',
      gen: 2,
      monogram: 'CM',
      relationship: 'Generation II · Maternal Aunt',
      name: 'Claire Morton',
      dates: 'Living',
      place: 'Swansea, Wales',
      footnote: 'Sister of Jayne, Stuart & Christopher',
      branch: 'maternal',
      tier: 'strong',
      tierLabel: 'Verified',
      parents: ['dayton', 'carol'],
      spouse: null,
      children: [],
      summary: 'Daughter of Dayton Stuart Morton and Janet Carol ("Carol") Davies. Named alongside siblings Jayne and Stuart in Dayton’s January 2024 Swansea family notice.',
      facts: [
        ['Status', 'Living (Privacy Mode)'],
        ['Parents', 'Dayton Stuart Morton (1947–2024) & Janet Carol ("Carol") Davies'],
        ['Siblings', 'Christopher Stuart Morton (Q2–Q3 1968), Jayne Morton (Living), Stuart Morton (Living)']
      ],
      sources: ['Direct family report', 'WalesOnline / Funeral-notices.co.uk (20 Jan 2024)']
    },

    christian: {
      id: 'christian',
      gen: 2,
      monogram: 'CM',
      relationship: 'Generation II · Maternal Uncle',
      name: 'Christopher Stuart Morton',
      dates: 'Q2 1968 – Q3 1968',
      place: 'West Glamorgan, Wales',
      footnote: 'GRO 8B/2652 · 8B/686',
      branch: 'maternal',
      tier: 'strong',
      tierLabel: 'Verified · 1968',
      parents: ['dayton', 'carol'],
      spouse: null,
      children: [],
      summary: 'Firstborn son of Dayton Stuart Morton and Janet Carol ("Carol") Davies, born in West Glamorgan in Q2 1968 (six months after their Q4 1967 marriage) and tragically passed away in infancy in Q3 1968. Carrying Dayton’s middle name "Stuart," he was remembered in the St Christopher medal his mother Carol wore for him; James wears his own St Christopher bought for him.',
      facts: [
        ['GRO Birth Index', 'Jun Q 1968, West Glamorgan · Vol 8B, Page 2652 · Mother: DAVIES'],
        ['GRO Death Index', 'Sep Q 1968, West Glamorgan · Vol 8B, Page 686 · Age: 0'],
        ['Parents', 'Dayton Stuart Morton (1947–2024) & Janet Carol ("Carol") Davies (m. Q4 1967)'],
        ['Siblings', 'Jayne Morton, Stuart Morton, Claire Morton']
      ],
      history: '<strong>The St Christopher Legacy:</strong> In memory of baby Christopher Stuart Morton, his mother Carol wore a St Christopher pendant for her son — a personal echo reflected in her grandson James Morton wearing his own St Christopher bought for him.',
      sources: ['FreeBMD / GRO Birth Index Jun 1968 (W Glamorgan 8B/2652, mmn DAVIES)', 'FreeBMD / GRO Death Index Sep 1968 (W Glamorgan 8B/686, age 0)']
    },

    fred: {
      id: 'fred',
      gen: 3,
      monogram: 'FW',
      relationship: 'Generation III · Paternal Grandfather',
      name: 'Frederick ("Fred") Westron',
      dates: '1925 – 1983',
      place: 'Swansea, Glamorgan',
      footnote: 'FamilySearch G84Y-V1H',
      branch: 'paternal',
      tier: 'moderate',
      tierLabel: 'Converged',
      parents: ['arthur', 'annie'],
      spouse: 'betty',
      children: ['andrew'],
      summary: 'Independently surfaced in public Swansea records (FamilySearch G84Y-V1H) as the son of Arthur Alexander Westron and Annie Louisa Ledster before family oral history confirmed "Fred & Betty".',
      facts: [
        ['Lifespan', '1925 – 1983, Swansea, Glamorgan'],
        ['Spouse', 'Betty Westron (maiden surname pending FreeBMD marriage lookup)'],
        ['Parents', 'Arthur Alexander Westron (1885–1939) & Annie Louisa Ledster (1884–1955)'],
        ['Children', 'Andrew, Royston, David, one brother, and Gloria (Norway)'],
        ['Upgrade Path', 'FreeBMD Marriages: Westron, Frederick (1942–1968)']
      ],
      sources: ['FamilySearch Record G84Y-V1H', 'Independent family oral history convergence']
    },

    betty: {
      id: 'betty',
      gen: 3,
      monogram: 'BW',
      relationship: 'Generation III · Paternal Grandmother',
      name: 'Betty Westron',
      dates: 'Swansea',
      place: 'Swansea, Glamorgan',
      footnote: 'Maiden Name TBC',
      branch: 'paternal',
      tier: 'moderate',
      tierLabel: 'Family Report',
      parents: [],
      spouse: 'fred',
      children: ['andrew'],
      summary: 'Paternal grandmother. Likely registered in civil marriage records under either Betty or Elizabeth; her maiden surname will unlock immediately upon matching Frederick Westron’s marriage index.',
      facts: [
        ['Spouse', 'Frederick ("Fred") Westron (1925–1983)'],
        ['Children', 'Andrew, Royston, David, one brother, and Gloria'],
        ['Next Record', 'FreeBMD Marriages: Frederick Westron (1942–1968)']
      ],
      sources: ['Family oral history']
    },

    dayton: {
      id: 'dayton',
      gen: 3,
      monogram: 'DM',
      relationship: 'Generation III · Maternal Grandfather',
      name: 'Dayton Stuart Morton',
      dates: 'Q4 1947 – 1 Jan 2024',
      place: 'Swansea, Wales',
      footnote: 'GRO 8b/1020 · m. Q4 1967',
      branch: 'maternal',
      tier: 'strong',
      tierLabel: 'Verified',
      parents: ['gordon_jimmy', 'violet'],
      spouse: 'carol',
      children: ['jayne', 'stuart', 'claire', 'christian'],
      summary: 'Born in Swansea in the final quarter of 1947 to Gordon James ("Jimmy") Morton and Violet B. Skyrme. Married Janet Carol Davies in Swansea in Q4 1967 (GRO 8B/1496) and passed away on 1 January 2024 aged 76; remembered at Ty-Hedd Chapel, Morriston.',
      facts: [
        ['GRO Birth Index', 'Dec Q 1947, Swansea · Vol 8b, Page 1020 · Mother: Skyrme'],
        ['GRO Marriage Index', 'Dec Q 1967, Swansea · Vol 8B, Page 1496 · Spouse: Janet C. Davies'],
        ['Death', '1 January 2024, Swansea (aged 76)'],
        ['Funeral', '18 January 2024, Ty-Hedd Chapel, Morriston, Swansea SA6 7QG'],
        ['Spouse', 'Janet Carol ("Carol") Davies'],
        ['Children', 'Christopher Stuart Morton (Q2–Q3 1968), Jayne, Stuart, and Claire Morton']
      ],
      sources: ['GRO Birth Index Dec 1947 (Swansea 8b/1020)', 'GRO Marriage Index Dec 1967 (Swansea 8B/1496)', 'WalesOnline / Funeral-notices.co.uk (20 Jan 2024)']
    },

    carol: {
      id: 'carol',
      gen: 3,
      monogram: 'CD',
      relationship: 'Generation III · Maternal Grandmother',
      name: 'Janet Carol ("Carol") Davies',
      aka: 'married Morton (Q4 1967)',
      dates: 'Q1 1949 – d. bef. 2024',
      place: 'Pontardulais & Swansea, Wales',
      footnote: 'GRO b. 8b/1072 · m. 8B/1496',
      branch: 'maternal',
      tier: 'strong',
      tierLabel: 'Verified',
      parents: ['gareth_davies', 'joan_isaac'],
      spouse: 'dayton',
      children: ['jayne', 'stuart', 'claire', 'christian'],
      summary: 'Born Janet Carol Davies in West Glamorgan in Q1 1949 (GRO 8b/1072, Mother: Isaac), daughter of WWII Burma Campaign gunner L/Bdr. David Gareth ("Gareth" / "Dats") Davies and Joan Rosemary ("Rosemary") Isaac of Pontardulais. Married Dayton Stuart Morton in Swansea in Q4 1967 (GRO 8B/1496) aged 18.',
      facts: [
        ['GRO Birth Index', 'Mar Q 1949, West Glamorgan · Vol 8b, Page 1072 — DAVIES, JANET C · Mother: ISAAC'],
        ['GRO Marriage Index', 'Dec Q 1967, Swansea · Vol 8B, Page 1496 — DAVIES, JANET C ↔ MORTON, DAYTON S (aged 18)'],
        ['Death', 'Predeceased husband Dayton Stuart Morton prior to 1 January 2024 ("the late Carol")'],
        ['Parents', 'L/Bdr. David Gareth ("Gareth" / "Dats") Davies (1922–1995) & Joan Rosemary ("Rosemary") Isaac (1924–1984)'],
        ['Grandparents', 'Thomas Arthur Davies & Agnes Roberts (15 Glynhir Rd, Pontardulais) · Arthur Isaac & Sarah J. Rees (Pontardulais)'],
        ['Spouse', 'Dayton Stuart Morton (1947–2024)'],
        ['Siblings', 'Andrew Davies, Craig Davies, Brian Davies, and Elaine Davies'],
        ['Children', 'Christopher Stuart Morton (Q2–Q3 1968), Jayne, Stuart, and Claire Morton']
      ],
      sources: ['FreeBMD / GRO Birth Index Mar 1949 (W.Glamorgan 8b/1072, mmn ISAAC)', 'GRO Marriage Index Dec 1967 (Swansea 8B/1496)', 'Dayton Stuart Morton notice (20 Jan 2024)', 'Family newspaper archive (June 1945 Pontardulais clipping)', 'Direct family confirmation (James & Jayne Morton)']
    },

    andrew_davies: {
      id: 'andrew_davies',
      gen: 3,
      monogram: 'AD',
      relationship: 'Generation III · Maternal Great-Uncle',
      name: 'Andrew Davies',
      dates: 'Living',
      place: 'Pontardulais / Swansea, Wales',
      footnote: 'Brother of Carol, Craig, Brian & Elaine',
      branch: 'maternal',
      tier: 'strong',
      tierLabel: 'Family Confirmed',
      parents: ['gareth_davies', 'joan_isaac'],
      spouse: null,
      children: [],
      summary: 'Son of WWII Burma veteran L/Bdr. David Gareth ("Gareth" / "Dats") Davies and Joan Rosemary ("Rosemary") Isaac, and brother of Janet Carol ("Carol"), Craig, Brian, and Elaine Davies.',
      facts: [
        ['Status', 'Living / Private (exact birth date & address withheld under Privacy Mode)'],
        ['Parents', 'L/Bdr. David Gareth Davies (1922–1995) & Joan Rosemary ("Rosemary") Isaac (1924–1984)'],
        ['Siblings', 'Janet Carol ("Carol") Davies (1949–bef. 2024), Craig Davies, Brian Davies, Elaine Davies']
      ],
      sources: ['Direct family confirmation (James & Jayne Morton)']
    },

    craig_davies: {
      id: 'craig_davies',
      gen: 3,
      monogram: 'CD',
      relationship: 'Generation III · Maternal Great-Uncle',
      name: 'Craig Davies',
      dates: 'Living',
      place: 'Pontardulais / Swansea, Wales',
      footnote: 'Brother of Carol, Andrew, Brian & Elaine',
      branch: 'maternal',
      tier: 'strong',
      tierLabel: 'Family Confirmed',
      parents: ['gareth_davies', 'joan_isaac'],
      spouse: null,
      children: [],
      summary: 'Son of WWII Burma veteran L/Bdr. David Gareth ("Gareth" / "Dats") Davies and Joan Rosemary ("Rosemary") Isaac, and brother of Janet Carol ("Carol"), Andrew, Brian, and Elaine Davies.',
      facts: [
        ['Status', 'Living / Private (exact birth date & address withheld under Privacy Mode)'],
        ['Parents', 'L/Bdr. David Gareth Davies (1922–1995) & Joan Rosemary ("Rosemary") Isaac (1924–1984)'],
        ['Siblings', 'Janet Carol ("Carol") Davies (1949–bef. 2024), Andrew Davies, Brian Davies, Elaine Davies']
      ],
      sources: ['Direct family confirmation (James & Jayne Morton)']
    },

    brian_davies: {
      id: 'brian_davies',
      gen: 3,
      monogram: 'BD',
      relationship: 'Generation III · Maternal Great-Uncle',
      name: 'Brian Davies',
      dates: 'Living',
      place: 'Pontardulais / Swansea, Wales',
      footnote: 'Brother of Carol, Andrew, Craig & Elaine',
      branch: 'maternal',
      tier: 'strong',
      tierLabel: 'Family Confirmed',
      parents: ['gareth_davies', 'joan_isaac'],
      spouse: null,
      children: [],
      summary: 'Son of WWII Burma veteran L/Bdr. David Gareth ("Gareth" / "Dats") Davies and Joan Rosemary ("Rosemary") Isaac, and brother of Janet Carol ("Carol"), Andrew, Craig, and Elaine Davies.',
      facts: [
        ['Status', 'Living / Private (exact birth date & address withheld under Privacy Mode)'],
        ['Parents', 'L/Bdr. David Gareth Davies (1922–1995) & Joan Rosemary ("Rosemary") Isaac (1924–1984)'],
        ['Siblings', 'Janet Carol ("Carol") Davies (1949–bef. 2024), Andrew Davies, Craig Davies, Elaine Davies']
      ],
      sources: ['Direct family confirmation (James & Jayne Morton)']
    },

    elaine_davies: {
      id: 'elaine_davies',
      gen: 3,
      monogram: 'ED',
      relationship: 'Generation III · Maternal Great-Aunt',
      name: 'Elaine Davies',
      dates: 'Living',
      place: 'Pontardulais / Swansea, Wales',
      footnote: 'Sister of Carol, Andrew, Craig & Brian',
      branch: 'maternal',
      tier: 'strong',
      tierLabel: 'Family Confirmed',
      parents: ['gareth_davies', 'joan_isaac'],
      spouse: null,
      children: [],
      summary: 'Daughter of WWII Burma veteran L/Bdr. David Gareth ("Gareth" / "Dats") Davies and Joan Rosemary ("Rosemary") Isaac, and sister of Janet Carol ("Carol"), Andrew, Craig, and Brian Davies.',
      facts: [
        ['Status', 'Living / Private (exact birth date & address withheld under Privacy Mode)'],
        ['Parents', 'L/Bdr. David Gareth Davies (1922–1995) & Joan Rosemary ("Rosemary") Isaac (1924–1984)'],
        ['Siblings', 'Janet Carol ("Carol") Davies (1949–bef. 2024), Andrew Davies, Craig Davies, Brian Davies']
      ],
      sources: ['Direct family confirmation (James & Jayne Morton)']
    },

    arthur: {
      id: 'arthur',
      gen: 4,
      monogram: 'AW',
      relationship: 'Generation IV · Paternal Great-Grandfather',
      name: 'Arthur Alexander Westron',
      dates: '1885 – 1939',
      place: 'Cockett, Swansea',
      footnote: 'm. 1 Aug 1910 · Swansea',
      branch: 'paternal',
      tier: 'moderate',
      tierLabel: 'Converged',
      parents: ['cornwall_westron'],
      spouse: 'annie',
      children: ['fred'],
      summary: 'Married Annie Louisa Ledster on 1 August 1910 in Swansea and resided in Cockett on the 1911 Census. His distinctive "Alexander Westron" middle-and-surname pairing strongly echoes the Falmouth, Cornwall Westron family.',
      facts: [
        ['Lifespan', '1885 – 1939'],
        ['Marriage', '1 August 1910, Swansea, Glamorgan'],
        ['1911 Census', 'Cockett, Swansea (indexed "Arther Westron")'],
        ['Known Child', 'Frederick ("Fred") Westron (1925–1983)']
      ],
      history: '<strong>Cornish Connection Lead:</strong> The rare middle name <em>Alexander</em> combined with <em>Westron</em> appears earlier in Falmouth, Cornwall (artist Richard Alexander Westron, 1825–1872). Checking Arthur’s 1885 birth record will confirm whether the Swansea Westrons migrated across the Bristol Channel from Cornwall.',
      sources: ['FamilySearch G84Y-V1H', '1910 Swansea Marriage Index', '1911 England & Wales Census']
    },

    annie: {
      id: 'annie',
      gen: 4,
      monogram: 'AL',
      relationship: 'Generation IV · Paternal Great-Grandmother',
      name: 'Annie Louisa Ledster',
      dates: '1884 – 1955',
      place: 'Swansea, Glamorgan',
      footnote: '1 of 9 Ledster Children',
      branch: 'paternal',
      tier: 'moderate',
      tierLabel: 'Converged',
      parents: ['ledster_parents'],
      spouse: 'arthur',
      children: ['fred'],
      summary: 'Born in Swansea in 1884 as one of nine children in the household of John and Elizabeth Ledster of Swansea Town. Married Arthur Alexander Westron in August 1910 and lived to age 71.',
      facts: [
        ['Lifespan', '1884, Swansea – 1955 (aged 71)'],
        ['Marriage', '1 August 1910, Swansea, Glamorgan'],
        ['Parents', 'John Ledster (b. c. 1853) & Elizabeth Ledster (b. c. 1853)'],
        ['Known Siblings', 'Rebecca, Elizabeth, Mary Hannah, Sarah J., plus four others']
      ],
      history: '<strong>Rare Surname Origin:</strong> <em>Ledster</em> is a historic spelling of <em>Lister</em> (meaning "dyer"). Swansea records also include WWI soldier Pte. William Ledster (3rd Welsh) from Fforestfach, directly adjacent to Cockett.',
      sources: ['FamilySearch G84Y-V1H', '1891 & 1911 England & Wales Censuses (Swansea)']
    },

    gordon_jimmy: {
      id: 'gordon_jimmy',
      gen: 4,
      monogram: 'GM',
      relationship: 'Generation IV · Maternal Great-Grandfather',
      name: 'Gordon James ("Jimmy") Morton',
      dates: '19 Apr 1920 – 1984',
      place: 'St Thomas & Fforestfach, Swansea',
      footnote: 'GRO 11a/2587 · WWII Burma',
      branch: 'maternal',
      tier: 'strong',
      tierLabel: 'Verified · WWII',
      parents: ['gordon_ll', 'marjorie'],
      spouse: 'violet',
      children: ['dayton'],
      summary: 'Born 19 April 1920 in Swansea (GRO 11a/2587; "Gordon Jas" on 1921 Census at 5 Miers St; 7 Llwyn Derw, Fforestfach in 1939). Served in Burma during WWII (aged 19–25) — unlike fellow Burma veteran Gareth Davies, Jimmy rarely spoke of the war, telling family to "leave it in the past where it belongs." Passed away in Swansea in 1984 aged 64.',
      facts: [
        ['Exact Birth', '19 April 1920, Swansea (GRO Jun Q 1920, Vol 11a, Page 2587 · Mother: Newman · exact DoB confirmed on 1984 GRO Death Index)'],
        ['Exact Death', '1984, Swansea (aged 64 · GRO Vol 27, Page 2268 · DoB: 19AP1920)'],
        ['WWII Service', 'Served in Burma during WWII (aged 19–25 across 1939–45) · Died >25 yrs ago → eligible for full MOD/TNA WWII Service File with no next-of-kin gate'],
        ['1921 & 1939 Residences', '5 Miers St, St Thomas (1921) → 7 Llwyn Derw, Fforestfach, Swansea (1939)'],
        ['Siblings', 'Hilda M. (Q1 1919, GRO 11a/1823), John D. (Q3 1927, GRO 11a/1524 — unlocked 1939 Register child), Jean C. (Q1 1931, GRO 11a/1428)'],
        ['GRO Marriage', 'Dec Q 1946, Swansea · Vol 8b, Page 1577 (aged 26)'],
        ['Spouse', 'Violet B. Skyrme (b. Q1 1922, Swansea)'],
        ['Parents', 'Bdr. Gordon Llewellyn Morton (1891–1967) & Marjorie Newman']
      ],
      history: '<strong>Both Maternal Great-Grandfathers in Burma:</strong> Alongside Carol’s father <strong>L/Bdr. Gareth Davies ("Dats")</strong>, Jimmy Morton also served in the brutal Burma Campaign during WWII — and like thousands of veterans of the “Forgotten Army,” kept what he witnessed locked away, telling family simply to <em>“leave it in the past where it belongs.”</em>',
      sources: ['GRO Birth Index Jun 1920 (Swansea 11a/2587)', 'GRO Death Index 1984 (Swansea 27/2268, DoB 19 Apr 1920)', '1921 Census (5 Miers St, Swansea)', '1939 England & Wales Register (7 Llwyn Derw, Swansea)', 'GRO Marriage Index Dec 1946 (8b/1577)', 'Direct family confirmation (Jayne Morton — WWII Burma)']
    },

    violet: {
      id: 'violet',
      gen: 4,
      monogram: 'VS',
      relationship: 'Generation IV · Maternal Great-Grandmother',
      name: 'Violet B. Skyrme',
      dates: 'b. Q1 1922',
      place: 'Swansea, Glamorgan',
      footnote: 'GRO 11a/2305 · Rare Skyrme',
      branch: 'maternal',
      tier: 'strong',
      tierLabel: 'Verified',
      parents: ['trevor_skyrme', 'gladys_tucker'],
      spouse: 'gordon_jimmy',
      children: ['dayton'],
      summary: 'The only Violet B. Skyrme registered in England and Wales. Married Gordon J. ("Jimmy") Morton in Swansea in late 1946, uniting the Morton and historic Skyrme families.',
      facts: [
        ['GRO Birth Index', 'Mar Q 1922, Swansea · Vol 11a, Page 2305 · Mother: Tucker'],
        ['GRO Marriage', 'Dec Q 1946, Swansea · Vol 8b, Page 1577 (aged ~24)'],
        ['Parents', 'Trevor R. Skyrme & Gladys M. Tucker (m. Q3 1920, Swansea)']
      ],
      history: '<strong>The Skyrme Surname:</strong> One of Britain’s rarest surnames, tracked by the <a href="https://www.skyrme.info/" target="_blank" rel="noopener">Skyrme One-Name Study</a> from Lugwardine, Herefordshire (1310) through Pembrokeshire (1640s) into Swansea (SA6).',
      sources: ['GRO Birth Index Mar 1922 (11a/2305)', 'GRO Marriage Index Dec 1946 (8b/1577)', 'Skyrme One-Name Study (skyrme.info)']
    },

    gareth_davies: {
      id: 'gareth_davies',
      gen: 4,
      monogram: 'GD',
      relationship: 'Generation IV · Maternal Great-Grandfather',
      name: 'L/Bdr. David Gareth ("Gareth") Davies',
      aka: 'known as "Gareth" / "Dats"',
      dates: '20 May 1922 – 1995',
      place: '15 Glynhir Rd, Pontardulais',
      footnote: 'RA #1131493 · TNA WO 428/207887',
      branch: 'maternal',
      tier: 'strong',
      tierLabel: 'Verified · WWII',
      parents: ['thomas_arthur_davies', 'agnes_roberts'],
      spouse: 'joan_isaac',
      children: ['carol', 'andrew_davies', 'craig_davies', 'brian_davies', 'elaine_davies'],
      portrait: 'assets/iwm-se3261-19th-div-gunners-mandalay-1945.jpg',
      summary: 'Born 20 May 1922 in Pontardulais (Swansea RD, GRO 11a/1960, Mother: Roberts) to Thomas Arthur Davies and Agnes Roberts of 15 Glynhir Road. Served as Royal Artillery Lance-Bombardier (#1131493, TNA WO 428/207887) in General Slim’s 14th Army ("Forgotten Army") in Burma — crossing the Irrawaddy River by night in January 1945 on the drive to Mandalay — before marrying Joan Rosemary ("Rosemary") Isaac in Q4 1946.',
      facts: [
        ['Exact Birth', '20 May 1922, Pontardulais (GRO Sep Q 1922, Swansea · Vol 11a, Page 1960 · DAVIES, DAVID G · Mother: ROBERTS · unique Swansea 1922 match)'],
        ['WWII Service File', 'TNA WO 428/207887 (Catalogue ID C19744313, former ref ARF000059171) — Name: D G Davies · Royal Artillery Service No. 1131493 · DOB: 20 May 1922 (died >25 yrs ago → eligible for immediate TNA FOI release!)'],
        ['WWII Campaign & Diaries', '19th Indian Infantry Division ("The Dagger Division", Maj.-Gen. T. W. "Pete" Rees) — 400-mile march, 18 battles, Irrawaddy night crossing (Jan 1945) & Mandalay (Mar 1945). Verified TNA War Diaries: HQ RA (WO 172/4311, 6998), 115th Field Regt RA (WO 172/4650, 7416; CAB 106/159), 134th Medium Regt RA (WO 172/4745, 7487), 33rd Anti-Tank Regt RA (WO 172/4616, 7379)'],
        ['GRO Marriage', 'Dec Q 1946, West Glamorgan · Vol 8b, Page 1806 — DAVIES, DAVID G ↔ ISAAC, JOAN R ("Rosemary", same postwar quarter Jimmy Morton & Violet Skyrme wed!)'],
        ['Exact Death', '1995, Swansea (aged 72/73 · GRO Reg 8971A, Entry 107 · DAVIES, DAVID GARETH · DOB: 20MY1922)'],
        ['Parents & Home', 'Thomas Arthur Davies & Agnes Roberts (m. Sep Q 1917 Swansea 11a/1785), 15 Glynhir Road, Pontardulais, Swansea SA4'],
        ['Children', 'Janet Carol ("Carol", 1949–bef. 2024), Andrew, Craig, Brian, and Elaine Davies']
      ],
      media: [
        {
          src: 'assets/pontardulais-gunner-1945-gareth-davies.jpg',
          clipping: true,
          title: '“Pontardulais Gunner’s Story” — Original Newspaper Clipping (June 1945)',
          caption: 'Family heirloom newspaper clipping dated June 1945 recounting L/Bdr. Gareth Davies’s letter home to 15 Glynhir Road, Pontardulais describing the night crossing of the Irrawaddy River for Mandalay. Click to zoom.'
        },
        {
          src: 'assets/iwm-se3261-19th-div-gunners-mandalay-1945.jpg',
          clipping: true,
          title: '19th Indian (“Dagger”) Division Gunners Firing on Mandalay (9–10 Mar 1945)',
          caption: 'Imperial War Museum (IWM SE 3261, Public Domain): Royal Artillery gun crew of Gareth’s division firing a 5.5-inch gun against Fort Dufferin, Mandalay (likely 134th Medium Regt RA). Campaign context photo — individuals unnamed.'
        },
        {
          src: 'assets/iwm-se1908-irrawaddy-crossing-jan-1945.jpg',
          clipping: true,
          title: '14th Army Crossing the Irrawaddy River, Burma (January 1945)',
          caption: 'Imperial War Museum (IWM SE 1908, Public Domain): British 14th Army troops ferrying jeeps and supplies across the Irrawaddy beneath the steep hills of the far bank — the exact terrain Gareth called “a bit ticklish.”'
        },
        {
          src: 'assets/mandalay-1945-19th-div-cossack.jpg',
          clipping: true,
          title: '19th (“Dagger”) Division & M3 Lee “Cossack” Entering Mandalay (10 Mar 1945)',
          caption: 'M3 Lee tanks of “C” Squadron, 150th RAC (254th Indian Tank Brigade) carrying 19th Indian Division infantry toward Fort Dufferin, Mandalay — the exact combined-arms spearhead Gareth’s divisional artillery supported after crossing the Irrawaddy.'
        }
      ],
      links: [
        { label: 'TNA Service File WO 428/207887', url: 'https://discovery.nationalarchives.gov.uk/details/r/C19744313' }
      ],
      history: '<strong>7-Way Archival Convergence & Two Generations of Welsh Gunners:</strong> Just like wife <em>Joan Rosemary ("Rosemary")</em> and daughter <em>Janet Carol ("Carol")</em>, Gareth used his middle name in daily life — unlocking his full legal identity <strong>David Gareth Davies</strong>, exact DOB (20 May 1922), and official WWII Royal Artillery file (<strong>TNA WO 428/207887, Service No. 1131493</strong>). He turned 23 in Burma just weeks before the June 1945 Pontardulais clipping appeared in the local press.',
      sources: ['GRO Birth Index Sep 1922 (Swansea 11a/1960, mmn ROBERTS)', 'TNA Discovery WO 428/207887 (C19744313, RA #1131493, DOB 20 May 1922)', 'TNA WO 172 & CAB 106/159 (19th Indian Div RA War Diaries)', 'GRO Marriage Index Dec 1946 (W.Glamorgan 8b/1806)', 'GRO Death Index 1995 (Swansea Reg 8971A, Entry 107)', 'Original family newspaper clipping: "Pontardulais Gunner’s Story" (June 1945)']
    },

    joan_isaac: {
      id: 'joan_isaac',
      gen: 4,
      monogram: 'RI',
      relationship: 'Generation IV · Maternal Great-Grandmother',
      name: 'Joan Rosemary ("Rosemary") Isaac',
      aka: 'known as Rosemary · married Davies (Q4 1946)',
      dates: '8 Feb 1924 – 1984',
      place: 'Pontardulais & Swansea, Wales',
      footnote: 'GRO b. 11a/1989 · m. 8b/1806',
      branch: 'maternal',
      tier: 'strong',
      tierLabel: 'Verified',
      parents: ['arthur_isaac', 'sarah_rees'],
      spouse: 'gareth_davies',
      children: ['carol', 'andrew_davies', 'craig_davies', 'brian_davies', 'elaine_davies'],
      summary: 'Born Joan Rosemary Isaac on 8 February 1924 in Swansea RD (GRO 11a/1989, Mother: Rees) and known in family life by her middle name, Rosemary. Daughter of Pontardulais-born Arthur Isaac and Sarah J. Rees; married returning Burma Campaign gunner David Gareth ("Gareth" / "Dats") Davies in West Glamorgan in Q4 1946 (GRO 8b/1806) and passed away in Swansea in 1984 aged 60.',
      facts: [
        ['Exact Birth', '8 February 1924, Swansea RD (GRO Mar Q 1924, Vol 11a, Page 1989 · ISAAC, JOAN R · Mother: REES · unique Glamorgan/Carmarthenshire match 1915–30)'],
        ['Known As', 'Rosemary (went by her middle name, just like husband David Gareth and daughter Janet Carol)'],
        ['GRO Marriage', 'Dec Q 1946, West Glamorgan · Vol 8b, Page 1806 — ISAAC, JOAN R ↔ DAVIES, DAVID G'],
        ['Exact Death', '1984, Swansea (aged 60 · GRO Vol 27, Page 2475 · DAVIES, JOAN ROSEMARY · DOB: 8FE1924)'],
        ['Parents', 'Arthur Isaac (1882–1960, Pontardulais) & Sarah J. Rees (m. Jun Q 1922, Swansea 11a/2162)'],
        ['Siblings', 'Ivor Isaac (8 Jan 1923 – Q1 1992, Swansea 27/1878, aged 69), Richard J. Isaac, and Elizabeth Isaac'],
        ['Children', 'Janet Carol ("Carol", 1949–bef. 2024), Andrew, Craig, Brian, and Elaine Davies']
      ],
      history: '<strong>Pontardulais Roots on Both Sides:</strong> Both Rosemary’s father <strong>Arthur Isaac</strong> (raised on Oakfield Road, Llandeilo Talybont) and her husband <strong>David Gareth Davies</strong> (of 15 Glynhir Road) grew up in Pontardulais — uniting two deep South Wales tinworks & railway-town families.',
      sources: ['FreeBMD / GRO Birth Index Mar 1924 (Swansea 11a/1989, mmn REES)', 'GRO Marriage Index Dec 1946 (W.Glamorgan 8b/1806)', 'GRO Death Index 1984 (Swansea 27/2475, DOB 8 Feb 1924)']
    },

    cornwall_westron: {
      id: 'cornwall_westron',
      gen: 5,
      monogram: 'RW',
      relationship: 'Earlier Candidate Origin · Falmouth, Cornwall',
      name: 'Richard Westron & Susanna Turner',
      dates: '1795–1872 · 1799–1877',
      place: 'Falmouth & Talland, Cornwall',
      footnote: 'Son: Artist R. A. Westron',
      branch: 'paternal',
      tier: 'speculative',
      tierLabel: 'Candidate',
      parents: [],
      spouse: null,
      children: ['arthur'],
      summary: 'Married 26 August 1821 in Falmouth, Cornwall. Parents of Falmouth painter Richard Alexander Westron (1825–1872), sharing the ultra-rare "Alexander Westron" naming signature found in Swansea.',
      facts: [
        ['Marriage', '26 August 1821, Falmouth, Cornwall'],
        ['Notable Son', 'Richard Alexander Westron (1825–1872), Artist at Downing’s Yard, Falmouth'],
        ['Susanna’s Parents', 'John Turner (b. c. 1771) & Susanna Lower (b. c. 1778, Talland)'],
        ['Bridge Needed', 'Verify Arthur Alexander Westron’s 1885 birth / 1891 census household']
      ],
      sources: ['FamilySearch M4KB-CFP', '1851 England & Wales Census (Falmouth)', 'Cornwall Artists Index']
    },

    ledster_parents: {
      id: 'ledster_parents',
      gen: 5,
      monogram: 'JL',
      relationship: 'Generation V · Paternal 2× Great-Grandparents',
      name: 'John & Elizabeth Ledster',
      dates: 'both b. c. 1853',
      place: 'Swansea Town, Glamorgan',
      footnote: '1891 Census · 9 Children',
      branch: 'paternal',
      tier: 'moderate',
      tierLabel: 'Converged',
      parents: [],
      spouse: null,
      children: ['annie'],
      summary: 'Recorded in Swansea Town on the 1891 England & Wales Census raising a household of nine children, including paternal great-grandmother Annie Louisa Ledster (1884–1955).',
      facts: [
        ['Estimated Births', 'c. 1853 (both John and Elizabeth)'],
        ['1891 Census', 'Swansea Town, Glamorgan'],
        ['Children', 'Annie Louisa (1884–1955), Rebecca, Elizabeth, Mary Hannah, Sarah J., + 4 others']
      ],
      sources: ['1891 England & Wales Census (Swansea Town)', 'FamilySearch G84Y-V1H']
    },

    gordon_ll: {
      id: 'gordon_ll',
      gen: 5,
      monogram: 'GL',
      relationship: 'Generation V · Maternal 2× Great-Grandfather',
      name: 'Bdr. Gordon Llewellyn Morton',
      dates: '18 Nov 1891 – 5 Nov 1967',
      place: 'St Thomas & Fforestfach, Swansea',
      footnote: 'Master Motor Body Builder · WWI',
      branch: 'maternal',
      tier: 'strong',
      tierLabel: 'Verified · WWI',
      parents: ['henry_morton', 'helen_morton'],
      spouse: 'marjorie',
      children: ['gordon_jimmy'],
      portrait: 'assets/gordon-morton-1914-closeup.jpg',
      summary: 'Born 18 November 1891 in Swansea; Coachbuilder turned Master Motor Body Builder and WWI Bombardier in the 1st Welsh (Howitzer) Brigade, Royal Field Artillery. Photographed in the 9 December 1914 Cambria Daily Leader (5th Row, 2nd from left: "Gr. G. L. Morton") before passing away aged 75 at 7 Llwyn Derw, Fforestfach.',
      facts: [
        ['Exact Birth & Baptism', 'Born 18 Nov 1891 (GRO Dec 1891, Swansea 11a/930, mmn KEY) · Baptised 6 Jan 1892, St Thomas, Swansea (39 Sebastopol St)'],
        ['Career', 'Coachbuilder / Carriage Builder (1911) → Motor Body Builder, Jacket Bros, Swansea (1921) → Master Motor Body Builder (1939)'],
        ['WWI Service', 'Enlisted 1914 · Bombardier, 1st Welsh (Howitzer) Brigade RFA (53rd Welsh Div). No WO 372 Medal Card found at TNA — points to UK Home Defence (2/1st or 3/1st Reserve) or corps transfer; check 1918 Swansea Absent Voters List'],
        ['1914 Photograph', 'Cambria Daily Leader, 9 Dec 1914 — Seated 5th Row, 2nd from Left ("Gr. G. L. Morton")'],
        ['Marriage', '24 June 1917, Christ Church, Swansea (GRO 11a/1664 · Occ: Bombardier · Address: Langley Park)'],
        ['Swansea Residences', '39 Sebastopol St (1892) → 5 Miers St, St Thomas (1901, 1911, 1921) → 7 Llwyn Derw, Fforestfach (1939–1967)'],
        ['Children (All 4 Verified)', 'Hilda M. (Q1 1919, 11a/1823), Gordon James ("Jimmy", 19 Apr 1920, 11a/2587), John D. (Q3 1927, 11a/1524 — unlocked 1939 Register child), and Jean C. (Q1 1931, 11a/1428)'],
        ['Exact Death', '5 November 1967, 7 Llwyn Derw, Fforestfach, Swansea (aged 75 · Probate: Effects to Children)'],
        ['Parents', 'Henry ("Henry Champion") Morton & Helen / Ellen Virtue Key']
      ],
      media: [
        {
          src: 'assets/cdl-1914-12-09-gordon-morton-marked.jpg',
          clipping: true,
          title: 'Departure From Swansea of 1st Welsh Howitzers — 9 Dec 1914 (Gordon Circled)',
          caption: 'Cambria Daily Leader (Photo by S. P. Chapman). Gordon Llewellyn Morton (age 23) is circled in crimson at 5th Row, 2nd from left — verified by counting #1 through #15 directly to the centre officers (#9 Sergt.-Inst. Sayer → #14 Major W. A. Ford) — with his printed caption highlighted below. Click to zoom full resolution.'
        },
        {
          src: 'assets/gordon-morton-1914-closeup.jpg',
          clipping: true,
          title: 'Zoomed View: Gr. G. L. Morton (Age 23 · 5th Row, 2nd from Left)',
          caption: '2× close-up crop from the 9 December 1914 Cambria Daily Leader photograph showing Gordon Llewellyn Morton in Royal Field Artillery uniform, seated directly beside #1 Gr. T. Gibson (far left).'
        },
        {
          src: 'assets/cdl-1914-12-08-departure.jpg',
          clipping: true,
          title: '“Howitzers Leave To-Morrow” — Cambria Daily Leader, 8 Dec 1914',
          caption: 'Contemporary Swansea notice announcing the 10:15 a.m. Wednesday departure train.'
        },
        {
          src: 'assets/gunners-swansea-1914.jpg',
          clipping: true,
          title: 'Gunners, 1st Welsh Howitzers R.F.A., Swansea (1914)',
          caption: 'Original S. P. Chapman Swansea postcard from the R. J. Williams Album (1st-welsh-hwtzrs.co.uk).'
        }
      ],
      links: [
        { label: 'Gordon’s WWI Profile (smid=7047)', url: 'https://1st-welsh-hwtzrs.co.uk/home/the-men/personal-page?smid=7047' },
        { label: '1914 Brigade History', url: 'https://1st-welsh-hwtzrs.co.uk/home/history/brigade-history-1914' },
        { label: 'Contact Site Historian', url: 'https://1st-welsh-hwtzrs.co.uk/home/contact-2' }
      ],
      history: '<strong>The Send-Off Through Swansea (Dec 1914):</strong> On Saturday 5 December 1914, the Mayor of Swansea paraded the 1st Welsh Howitzer Reserve at the New Drill Hall and presented every man with a pipe and tobacco, urging them to remember <em>"they were Swansea boys."</em> On Wednesday 9 December, headed by the Swansea Temperance Band, the men marched through Oxford Street and High Street past cheering crowds to catch the 10:15 a.m. train for Northampton — the exact day the <em>Cambria Daily Leader</em> printed Gordon’s group portrait.',
      sources: ['Official GRO Birth Index Dec 1891 (11a/930, mmn KEY)', 'St Thomas Swansea Baptism (6 Jan 1892)', '1901, 1911 & 1921 Censuses · 1939 Register', 'Christ Church Swansea Marriage (24 Jun 1917)', 'Cambria Daily Leader (9 Dec 1914)', 'National Probate Calendar (d. 5 Nov 1967)', 'TNA Discovery WO 372 Check']
    },

    marjorie: {
      id: 'marjorie',
      gen: 5,
      monogram: 'MN',
      relationship: 'Generation V · Maternal 2× Great-Grandmother',
      name: 'Marjorie Newman',
      dates: 'm. 24 Jun 1917',
      place: 'Swansea, Glamorgan',
      footnote: 'GRO 11a/1664 · Langley Park',
      branch: 'maternal',
      tier: 'strong',
      tierLabel: 'Verified',
      parents: [],
      spouse: 'gordon_ll',
      children: ['gordon_jimmy'],
      summary: 'Married Bombardier Gordon Llewellyn Morton on 24 June 1917 in Swansea during the First World War; mother of four verified Swansea children: Hilda M. (1919), Gordon James ("Jimmy", 1920), John D. (1927), and Jean C. (1931).',
      facts: [
        ['Marriage', '24 June 1917, Glamorgan / Swansea · GRO Jun 1917 Vol 11a, Page 1664'],
        ['Address Recorded', 'Langley Park, Swansea'],
        ['Children (All 4 Verified)', 'Hilda M. (Q1 1919, 11a/1823), Gordon James ("Jimmy", 19 Apr 1920, 11a/2587), John D. (Q3 1927, 11a/1524), and Jean C. (Q1 1931, 11a/1428)']
      ],
      sources: ['Glamorgan Parish Registers (24 Jun 1917)', 'GRO Marriage Index Jun 1917 (11a/1664)']
    },

    trevor_skyrme: {
      id: 'trevor_skyrme',
      gen: 5,
      monogram: 'TS',
      relationship: 'Generation V · Maternal 2× Great-Grandfather',
      name: 'Trevor Rowland Skyrme',
      dates: 'b. Q2 1897 · m. Q3 1920',
      place: 'Swansea, Glamorgan',
      footnote: 'GRO 11a/1002 · Skyrme Line',
      branch: 'maternal',
      tier: 'strong',
      tierLabel: 'Verified',
      parents: [],
      spouse: 'gladys_tucker',
      children: ['violet'],
      summary: 'Born in Swansea in Q2 1897 (GRO 11a/1002) and married Gladys M. Tucker in Swansea in Q3 1920, eighteen months before the birth of daughter Violet B. Skyrme. Connects directly into the Skyrme One-Name Study.',
      facts: [
        ['GRO Birth Index', 'Jun Q 1897, Swansea · Vol 11a, Page 1002 — SKYRME, TREVOR ROWLAND'],
        ['GRO Marriage', 'Sep Q 1920, Swansea · Vol 11a, Page 2732'],
        ['Spouse', 'Gladys M. Tucker'],
        ['Known Child', 'Violet B. Skyrme (b. Q1 1922, Swansea)']
      ],
      links: [
        { label: 'Skyrme One-Name Study', url: 'https://www.skyrme.info/' }
      ],
      sources: ['GRO Birth Index Jun 1897 (Swansea 11a/1002)', 'GRO Marriage Index Sep 1920 (11a/2732)', 'GRO Birth Index Mar 1922 (11a/2305)']
    },

    gladys_tucker: {
      id: 'gladys_tucker',
      gen: 5,
      monogram: 'GT',
      relationship: 'Generation V · Maternal 2× Great-Grandmother',
      name: 'Gladys M. Tucker',
      dates: 'm. Q3 1920',
      place: 'Swansea, Glamorgan',
      footnote: 'GRO 11a/2732',
      branch: 'maternal',
      tier: 'strong',
      tierLabel: 'Verified',
      parents: [],
      spouse: 'trevor_skyrme',
      children: ['violet'],
      summary: 'Married Trevor Rowland Skyrme in Swansea in the third quarter of 1920; mother of Violet B. Skyrme (b. Q1 1922, Swansea).',
      facts: [
        ['GRO Marriage', 'Sep Q 1920, Swansea · Vol 11a, Page 2732'],
        ['Known Child', 'Violet B. Skyrme (b. Q1 1922, Swansea)']
      ],
      sources: ['GRO Marriage Index Sep 1920 (11a/2732)']
    },

    thomas_arthur_davies: {
      id: 'thomas_arthur_davies',
      gen: 5,
      monogram: 'TD',
      relationship: 'Generation V · Maternal 2× Great-Grandfather',
      name: 'Thomas Arthur Davies',
      dates: 'm. Q3 1917 · fl. 1945',
      place: '15 Glynhir Rd, Pontardulais',
      footnote: 'GRO m. 11a/1785 · Father of Gareth',
      branch: 'maternal',
      tier: 'strong',
      tierLabel: 'Verified · 1917',
      parents: [],
      spouse: 'agnes_roberts',
      children: ['gareth_davies'],
      summary: 'Married Agnes Roberts in Swansea RD in Q3 1917 (GRO 11a/1785 — unique South-West Wales match) and resided with her at 15 Glynhir Road, Pontardulais when their son L/Bdr. David Gareth ("Gareth") Davies wrote home from the Irrawaddy front in Burma in June 1945.',
      facts: [
        ['GRO Marriage Verified', 'Sep Q 1917, Swansea RD · Vol 11a, Page 1785 — DAVIES, THOMAS A ↔ ROBERTS, AGNES (full page verified; unique Swansea/Glamorgan/Carmarthenshire match 1900–1927)'],
        ['Residence (1945)', '15 Glynhir Road, Pontardulais, Swansea SA4 8LY (moved into #15 after ~1919–21 and by June 1945)'],
        ['Verified Son', 'L/Bdr. David Gareth ("Gareth" / "Dats") Davies (20 May 1922 – 1995, GRO Swansea 11a/1960, mmn Roberts)'],
        ['Birth Shortlist (Pending Cert)', 'Swansea RD births: Jun 1893 (11a/997), Jun 1894 (11a/841), Jun 1896 (11a/965) · 72-yr HMCTS Probate sweep ruled out 3 local false positives (Goat Rock Farm b. 1912, Penfilia Rd b. 1909, and Sir Harry Secombe’s grandfather m. 1897)'],
        ['Next Jump (Gen 6)', 'Order GRO Marriage PDF Sep 1917 Swansea 11a/1785 → unlocks exact age, occupation & father’s name + check 1939 Register at 15 Glynhir Rd for any siblings of Gareth']
      ],
      media: [
        {
          src: 'assets/pontardulais-gunner-1945-gareth-davies.jpg',
          clipping: true,
          title: '“Pontardulais Gunner’s Story” — June 1945 Clipping',
          caption: 'Explicitly names "Mr. and Mrs. Thomas Arthur Davies, of 15, Glynhir-road, Pontardulais" as Gareth’s parents.'
        }
      ],
      sources: ['FreeBMD / GRO Marriage Index Sep 1917 (Swansea 11a/1785, full page verified)', 'GRO Birth Index Sep 1922 (Swansea 11a/1960, mmn ROBERTS)', 'Original family newspaper clipping: "Pontardulais Gunner’s Story" (June 1945)', 'HMCTS Probate Calendar 1925–1996 Elimination Sweep']
    },

    agnes_roberts: {
      id: 'agnes_roberts',
      gen: 5,
      monogram: 'AR',
      relationship: 'Generation V · Maternal 2× Great-Grandmother',
      name: 'Agnes Roberts',
      aka: 'Mrs. Thomas Arthur Davies',
      dates: 'm. Q3 1917 · fl. 1945',
      place: '15 Glynhir Rd, Pontardulais',
      footnote: 'GRO m. 11a/1785 · Mother of Gareth',
      branch: 'maternal',
      tier: 'strong',
      tierLabel: 'Verified · 1917',
      parents: [],
      spouse: 'thomas_arthur_davies',
      children: ['gareth_davies'],
      summary: 'Previously known only as "Mrs. Thomas Arthur Davies" in the June 1945 Pontardulais newspaper clipping, her maiden identity was unlocked via son David Gareth Davies’s Q3 1922 Swansea birth (MMN Roberts) and her unique Q3 1917 Swansea marriage to Thomas A. Davies (GRO 11a/1785).',
      facts: [
        ['GRO Marriage Verified', 'Sep Q 1917, Swansea RD · Vol 11a, Page 1785 — ROBERTS, AGNES ↔ DAVIES, THOMAS A (full page verified)'],
        ['Residence (1945)', '15 Glynhir Road, Pontardulais, Swansea SA4 8LY'],
        ['Verified Son', 'L/Bdr. David Gareth ("Gareth" / "Dats") Davies (20 May 1922 – 1995, GRO Swansea 11a/1960, mmn ROBERTS)'],
        ['Birth Shortlist (Pending Cert)', 'Neighboring Llanelly RD (which covers Llanedi/Hendy across the river from Pontardulais) has only 2 plain Agnes Roberts births: Sep 1892 (11a/954) and Mar 1896 (11a/1035)'],
        ['Next Jump (Gen 6)', 'GRO Marriage PDF Sep 1917 Swansea 11a/1785 reveals Agnes’s exact age, residence, and father’s name & occupation']
      ],
      sources: ['FreeBMD / GRO Marriage Index Sep 1917 (Swansea 11a/1785)', 'GRO Birth Index Sep 1922 (Swansea 11a/1960, mmn ROBERTS)', 'Original family newspaper clipping: "Pontardulais Gunner’s Story" (June 1945)']
    },

    arthur_isaac: {
      id: 'arthur_isaac',
      gen: 5,
      monogram: 'AI',
      relationship: 'Generation V · Maternal 2× Great-Grandfather',
      name: 'Arthur Isaac',
      dates: 'Q3 1882 – Q4 1960',
      place: 'Oakfield Rd, Pontardulais',
      footnote: 'GRO b. 11a/656 · m. 11a/2162',
      branch: 'maternal',
      tier: 'strong',
      tierLabel: 'Verified · 1882',
      parents: ['edward_isaac', 'sarah_roach'],
      spouse: 'sarah_rees',
      children: ['joan_isaac'],
      summary: 'Born in Llandeilo Talybont (Pontardulais, Swansea RD) in Q3 1882 (GRO 11a/656) to bilingual Welsh/English tinworks-assorter Edward Isaac and Sarah Roach of Oakfield Road. Married Sarah J. Rees in Swansea in Q2 1922 (GRO 11a/2162) and lived in West Glamorgan / Pontardulais until his death in Q4 1960 aged 78.',
      facts: [
        ['GRO Birth Index', 'Sep Q 1882, Swansea RD (Llandeilo Talybont / Pontardulais) · Vol 11a, Page 656 — ISAAC, ARTHUR'],
        ['1891 Census (FreeCEN)', 'RG12/4470, Fol 24, p. 18, Sched 107 — Oakfield Rd., Llandeilo Talybont (Pontardulais): Arthur ISAAC, son, age 8, scholar, b. Llandeilo Talybont, bilingual Welsh & English'],
        ['GRO Marriage Verified', 'Jun Q 1922, Swansea RD · Vol 11a, Page 2162 — ISAAC, ARTHUR ↔ REES, SARAH J (unique male Isaac↔Rees marriage in Swansea/W.Glam/Llanelly 1910–1947; full page verified)'],
        ['GRO Death Index', 'Dec Q 1960, West Glamorgan (Pontardulais) · Vol 8b, Page 815 — ISAAC, ARTHUR, Age: 78 (1960 − 78 = 1882 exact match)'],
        ['Parents', 'Edward Isaac (1844–1914, Pembrey → Pontardulais) & Sarah Roach (c. 1848/49–1922, Llanelly → Pontardulais)'],
        ['Siblings (1891 Census)', 'Sarah Ann (b. 1873), Elizabeth (b. 1877), Ivor (b. 1879), Rosetta (b. 1885), Sophia (b. 1890)'],
        ['Children (All 4 Verified)', 'Ivor Isaac (8 Jan 1923 – Q1 1992, Swansea 27/1878), Joan Rosemary Isaac (8 Feb 1924 – 1984), Richard J. Isaac, and Elizabeth Isaac']
      ],
      sources: ['FreeBMD / GRO Birth Index Sep 1882 (Swansea 11a/656)', '1891 England & Wales Census (RG12/4470, Fol 24, p. 18 — Oakfield Rd, Pontardulais)', 'GRO Marriage Index Jun 1922 (Swansea 11a/2162)', 'GRO Death Index Dec 1960 (W.Glamorgan 8b/815, age 78)']
    },

    sarah_rees: {
      id: 'sarah_rees',
      gen: 5,
      monogram: 'SR',
      relationship: 'Generation V · Maternal 2× Great-Grandmother',
      name: 'Sarah J. Rees',
      aka: 'married Isaac (Q2 1922)',
      dates: 'm. Q2 1922 (prob. c. 1886–1947)',
      place: 'Swansea & Pontardulais, Wales',
      footnote: 'GRO m. 11a/2162 · Mother of Joan',
      branch: 'maternal',
      tier: 'strong',
      tierLabel: 'Verified · 1922',
      parents: [],
      spouse: 'arthur_isaac',
      children: ['joan_isaac'],
      summary: 'Married Pontardulais-born Arthur Isaac in Swansea RD in Q2 1922 (GRO 11a/2162 — unique male Isaac↔Rees marriage in Swansea/West Glamorgan/Llanelly 1910–1947), mother of four children including Joan Rosemary Isaac (1924–1984).',
      facts: [
        ['GRO Marriage Verified', 'Jun Q 1922, Swansea RD · Vol 11a, Page 2162 — REES, SARAH J ↔ ISAAC, ARTHUR (full page verified)'],
        ['Probable Death', 'Dec Q 1947, Swansea · Vol 8b, Page 684 — ISAAC, SARAH J, Age: 61 (b. c. 1886; sole Sarah J. Isaac death in Swansea/W.Glam 1924–1999)'],
        ['Children (All 4 Verified)', 'Ivor Isaac (8 Jan 1923 – Q1 1992), Joan Rosemary Isaac (8 Feb 1924 – 1984), Richard J. Isaac, and Elizabeth Isaac'],
        ['Next Jump (Gen 6)', 'Order GRO Marriage PDF Jun 1922 Swansea 11a/2162 to unlock Sarah J. Rees’s exact father & origin']
      ],
      sources: ['FreeBMD / GRO Marriage Index Jun 1922 (Swansea 11a/2162)', 'GRO Birth Index Mar 1924 (Swansea 11a/1989, mmn REES)', 'GRO Death Index Dec 1947 (Swansea 8b/684, age 61 — probable)']
    },

    henry_morton: {
      id: 'henry_morton',
      gen: 6,
      monogram: 'HM',
      relationship: 'Generation VI · Maternal 3× Great-Grandfather',
      name: 'Henry Morton',
      dates: 'b. Q3 1846 · chr. 11 Oct 1846',
      place: 'Polesworth, Warks → St Thomas, Swansea',
      footnote: 'Railway Joiner · 5 Miers St',
      branch: 'maternal',
      tier: 'strong',
      tierLabel: 'Verified · 1846',
      parents: ['henry_sarah'],
      spouse: 'helen_morton',
      children: ['gordon_ll'],
      summary: 'Born in Polesworth, North Warwickshire (Atherstone RD) in Q3 1846 and christened 11 October 1846, younger brother to Thomas Morton (bapt. 9 Jan 1842 at St Editha, Polesworth, abode Dordon). Worked as a Carpenter & Railway Joiner in St Thomas, Swansea from at least February 1875 (39 Sebastopol St → 5 Miers St), raising eight known children with Scottish bride Helen/Ellen Virtue Key.',
      facts: [
        ['GRO Birth Index', 'Sep Q 1846, Atherstone · Vol 16, Page 240 · Mother: ATKINS (unique 1846–1850 match)'],
        ['Parish Christening', '11 October 1846, Polesworth, Warwickshire (parents: Henry Morton & Sarah)'],
        ['Verified Older Sibling', 'Thomas Morton — baptised 9 January 1842, St Editha, Polesworth (Entry #14; Abode: Dordon; Father: Henry Morton, Labourer; Mother: Sarah)'],
        ['Swansea Baptisms (FreeREG)', 'All 7 Swansea parish baptisms (St Mary & St Thomas, 1875–1894) record him strictly as "Henry Morton" (Joiner / Carpenter) — settling the "Henry Champion" note on smid=7047'],
        ['Swansea Addresses', 'St Thomas (1875–1884) → 39 Sebastopol Street (1889–1894) → 5 Miers Street, St Thomas, Swansea (1901 & 1911)'],
        ['Occupation', 'Carpenter / Joiner (1875–1894) · Joiner — Railway Industry (1911 Census)'],
        ['Marriage', 'c. 1873 (0 hits in England & Wales FreeBMD 1868–1878 → points to a Scottish wedding in Berwickshire before arriving in Swansea by Feb 1875!)'],
        ['8 Children', 'George Henry (bapt. 1875), Jessie Mary (b. 1877), James (b. 1881), William John (b. 1884), Sarah Helen (b. 1889), Gordon Llewellyn (b. 1891), Hilda Margaret (b. 1893), Elsie Virtue Morton']
      ],
      media: [
        {
          src: 'assets/polesworth-abbey.jpg',
          title: 'Polesworth Abbey Church (St Editha), Warwickshire',
          caption: 'The ancient parish church of Polesworth where Henry Morton was christened on 11 October 1846 (and older brother Thomas on 9 January 1842). Photo: David Rogers (CC BY-SA 2.0).'
        },
        {
          src: 'assets/polesworth-railway.jpg',
          title: 'Trent Valley Railway at Polesworth',
          caption: 'Acquired by the LNWR in July 1846 — the exact quarter Henry was born — and opened Sept 1847. Photo: Angella Streluk (CC BY-SA 2.0).'
        },
        {
          src: 'assets/swansea-docks-1904.jpg',
          clipping: true,
          title: 'Swansea Docks Railway (20 July 1904)',
          caption: 'Swansea’s booming dockside railway network during Henry’s years as a Railway Joiner in St Thomas. Public Domain (The Locomotive Magazine, 1904).'
        }
      ],
      history: '<strong>Born on the Trent Valley Railway Boom:</strong> Construction through Polesworth began Nov 1845; the London & North Western Railway (LNWR) bought the line in <strong>July 1846</strong> — the exact quarter Henry was born! Navvies cutting the railway in 1846–47 uncovered the medieval ruins of St Leonard’s Chapel on Hoo Hill. Growing up beside the LNWR mainline directly explains his Railway Joiner trade and eventual move to LNWR-linked Swansea by February 1875.',
      sources: ['Official GRO Birth Index Sep 1846 (Atherstone 16/240, mmn ATKINS)', 'Polesworth Parish Registers (Thomas bapt. 9 Jan 1842 Entry #14; Henry chr. 11 Oct 1846)', 'FreeREG St Mary & St Thomas Swansea Baptisms (1875–1894)', '1901 & 1911 England & Wales Censuses (St Thomas, Swansea)']
    },

    helen_morton: {
      id: 'helen_morton',
      gen: 6,
      monogram: 'HK',
      relationship: 'Generation VI · Maternal 3× Great-Grandmother',
      name: 'Helen Virtue Morton',
      aka: 'née Key · Polwarth, Scotland',
      dates: 'b. c. 1853',
      place: 'Polwarth, Berwickshire → Swansea',
      footnote: 'Maiden Name KEY (GRO)',
      branch: 'scottish',
      tier: 'strong',
      tierLabel: 'Verified · KEY',
      parents: ['key_parents'],
      spouse: 'henry_morton',
      children: ['gordon_ll'],
      summary: 'Born around 1853 in the tiny Scottish Borders village of Polwarth, Berwickshire (pop. ~251) — just six miles from Gordon, Berwickshire. Son Gordon’s official 1891 GRO birth record proved her maiden surname was KEY, revealing "Virtue" as her middle name.',
      facts: [
        ['Verified Maiden Name', 'KEY — proven via Gordon Llewellyn Morton’s 1891 GRO Birth Index (11a/930)'],
        ['Birthplace', 'Polwarth, Berwickshire, Scotland (1911 Census: age 58)'],
        ['Swansea Parish Records', 'Recorded across 7 FreeREG Swansea baptisms (1875–1894) as Ellen, Helen, Ellen Virtue, and Helen Virtue'],
        ['Ruled Out Candidate', 'Hellen Virtue (chr. 26 Feb 1854, dau. of Robert Virtue & Margaret Marshall) ruled out by GRO maiden surname KEY'],
        ['Marriage', 'c. 1873 (0 hits in England & Wales FreeBMD → search ScotlandsPeople Statutory Marriages: Morton + Key, 1870–1875)']
      ],
      media: [
        {
          src: 'assets/polwarth-thorn.jpg',
          title: 'The 300-Year-Old Polwarth Thorn, Berwickshire',
          caption: 'Famous wedding-dance hawthorn trees on the village green of Polwarth ("Polwarth on the Green"). Photo: Ewen Rennie (CC BY-SA 2.0).'
        },
        {
          src: 'assets/grizel-baillie-lantern.jpg',
          title: 'Lady Grizel Baillie’s 1684 Lantern (Polwarth Kirk)',
          caption: 'Carried nightly in 1684 when 12-year-old Grizel smuggled food to her father hidden in the vault beneath Polwarth Kirk. National Museum of Scotland · Kim Traynor (CC BY-SA 3.0).'
        }
      ],
      history: '<strong>The Great Surname Twist & Polwarth on the Green:</strong> Family lore expected <em>Morton</em> to be the Scottish side — instead, GRO civil records proved <em>Morton</em> hailed from Warwickshire while <em>Key</em> came from Berwickshire’s second-smallest parish (~50 families in 1861), famed for the 300-year "Polwarth Thorn" wedding dance, being County Town for a single night, and having 2¼ miles of railway right through the estate parish.',
      sources: ['Official GRO Birth Index Dec 1891 (11a/930, mmn KEY)', 'FreeREG Swansea Baptisms (1875–1894)', '1901 & 1911 Censuses (St Thomas, Swansea)', 'FamilySearch Portrait Tree (Elsie Virtue Morton)']
    },

    edward_isaac: {
      id: 'edward_isaac',
      gen: 6,
      monogram: 'EI',
      relationship: 'Generation VI · Maternal 3× Great-Grandfather',
      name: 'Edward Isaac',
      dates: 'Q1 1844 – Q1 1914',
      place: 'Pembrey → Hendy → Pontardulais',
      footnote: 'GRO b. 26/603 · Tinworks Assorter',
      branch: 'maternal',
      tier: 'strong',
      tierLabel: 'Verified · 1844',
      parents: [],
      spouse: 'sarah_roach',
      children: ['arthur_isaac'],
      summary: 'Born in Pembrey, Carmarthenshire (Llanelly RD) in Q1 1844 (GRO 26/603). Worked as a Tinman (1871, 10 Hendy Row, Llanedy) and Tinworks-Assorter (1891, Oakfield Rd, Pontardulais) — part of South Wales’s famed tinplate industry — raising six bilingual Welsh/English children with Llanelly-born wife Sarah Roach.',
      facts: [
        ['GRO Birth Index', 'Mar Q 1844, Llanelly RD (Pembrey, Carmarthenshire) · Vol 26, Page 603 — ISAAC, EDWARD (unique Carmarthenshire match 1840–1846)'],
        ['GRO Marriage Verified', 'Sep Q 1869, Llanelly RD · Vol 11a, Page 839 — ISAAC, EDWARD ↔ ROACH, SARAH (unique CMN/GLA match 1865–1872; full page verified)'],
        ['1871 Census (FreeCEN)', 'RG10/5472, Fol 61, p. 22, Sched 104 — 10 Hendy Row, Llanedy (Hendy, Pontardulais): Edward ISAAC, Head, 27, Tinman, b. Pembrey, Carmarthenshire'],
        ['1891 Census (FreeCEN)', 'RG12/4470, Fol 24, p. 18, Sched 107 — Oakfield Rd., Llandeilo Talybont (Pontardulais): Edward ISAAC, Head, 48, Tinworks-Assorter, b. Pembrey (bilingual Welsh & English)'],
        ['GRO Death Index', 'Mar Q 1914, Swansea RD · Vol 11a, Page 1341 — ISAAC, EDWARD, Age: 70 (1914 − 70 = 1844 exact match)'],
        ['6 Verified Children', 'Sarah Ann (Q4 1873, tinworks-rubber), Elizabeth (Q1 1877), Ivor (Q4 1879), Arthur (Q3 1882, 11a/656), Rosetta (Q3 1885), Sophia (Q2 1890)'],
        ['Next Jump (Gen 7)', 'Order GRO Marriage PDF Sep 1869 Llanelly 11a/839 → unlocks both Edward Isaac’s and Sarah Roach’s Carmarthenshire fathers (~1810–1825)!']
      ],
      history: '<strong>Welsh Tinplate Capital of the World:</strong> Pontardulais and Llanelli were the heart of the 19th-century global tinplate trade. Both Edward Isaac (<em>Tinman → Tinworks-Assorter</em>) and his eldest daughter Sarah Ann (<em>Tinworks-Rubber</em>, age 17 in 1891) worked in the local Pontardulais / Hendy tinworks.',
      sources: ['FreeBMD / GRO Birth Index Mar 1844 (Llanelly 26/603)', 'GRO Marriage Index Sep 1869 (Llanelly 11a/839)', '1871 Census (RG10/5472, Fol 61, p. 22 — 10 Hendy Row)', '1891 Census (RG12/4470, Fol 24, p. 18 — Oakfield Rd, Pontardulais)', 'GRO Death Index Mar 1914 (Swansea 11a/1341, age 70)']
    },

    sarah_roach: {
      id: 'sarah_roach',
      gen: 6,
      monogram: 'SR',
      relationship: 'Generation VI · Maternal 3× Great-Grandmother',
      name: 'Sarah Roach',
      aka: 'married Isaac (Q3 1869)',
      dates: 'c. 1848/49 – Q2 1922',
      place: 'Llanelly → Hendy → Pontardulais',
      footnote: 'GRO m. 11a/839 · d. 11a/959',
      branch: 'maternal',
      tier: 'strong',
      tierLabel: 'Verified · 1869',
      parents: [],
      spouse: 'edward_isaac',
      children: ['arthur_isaac'],
      summary: 'Born in Llanelly, Carmarthenshire around 1848–49. Married Pembrey-born tinman Edward Isaac in Llanelly RD in Q3 1869 (GRO 11a/839), lived at 10 Hendy Row (1871) and Oakfield Road, Pontardulais (1891), and passed away in Swansea RD in Q2 1922 aged 73 — the very quarter her son Arthur wed Sarah J. Rees.',
      facts: [
        ['Birthplace & Candidates', 'Llanelly, Carmarthenshire (b. c. 1848/49; Llanelly RD GRO candidates: Sep 1848 26/643 or Sep 1849 26/619)'],
        ['GRO Marriage Verified', 'Sep Q 1869, Llanelly RD · Vol 11a, Page 839 — ROACH, SARAH ↔ ISAAC, EDWARD (sole Sarah on verified 2-couple page!)'],
        ['1871 & 1891 Censuses', '10 Hendy Row, Llanedy (1871, age 22, b. Llanelly) → Oakfield Rd., Llandeilo Talybont / Pontardulais (1891, age 42, bilingual Welsh & English)'],
        ['GRO Death Index', 'Jun Q 1922, Swansea RD · Vol 11a, Page 959 — ISAAC, SARAH, Age: 73 (1922 − 73 = 1849 exact match; died the exact quarter son Arthur married Sarah J. Rees)'],
        ['6 Verified Children', 'Sarah Ann (1873), Elizabeth (1877), Ivor (1879), Arthur (1882–1960), Rosetta (1885), Sophia (1890)']
      ],
      sources: ['FreeBMD / GRO Marriage Index Sep 1869 (Llanelly 11a/839, full page verified)', '1871 Census (RG10/5472, Fol 61, p. 22)', '1891 Census (RG12/4470, Fol 24, p. 18)', 'GRO Death Index Jun 1922 (Swansea 11a/959, age 73)']
    },

    henry_sarah: {
      id: 'henry_sarah',
      gen: 7,
      monogram: 'HS',
      relationship: 'Generation VII · Maternal 4× Great-Grandparents',
      name: 'Henry Morton & Sarah Atkins',
      dates: 'm. Q4 1840 · fl. 1842–46',
      place: 'Burton upon Trent & Dordon / Polesworth',
      footnote: 'GRO m. 17/53 · Labourer (Dordon)',
      branch: 'maternal',
      tier: 'strong',
      tierLabel: 'Verified · 1840',
      parents: [],
      spouse: null,
      children: ['henry_morton'],
      summary: 'Verified Generation 7 ancestors! Married in Q4 1840 in Burton upon Trent (FreeBMD Vol 17, Page 53 — both Henry Morton and Sarah Atkins confirmed on page 53!), twelve miles north of Polesworth, Warwickshire. Resided at Dordon, Polesworth (Henry’s occupation: Labourer) where they baptised sons Thomas (9 Jan 1842) and Henry Morton (11 Oct 1846) at St Editha, Polesworth.',
      facts: [
        ['GRO Marriage Verified!', 'Dec Q 1840, Burton upon Trent · Vol 17, Page 53 — MORTON, HENRY ↔ ATKINS, SARAH (verified on page 53!)'],
        ['Abode & Occupation (1842)', 'Dordon, Polesworth, Warwickshire · Occupation: Labourer (St Editha Polesworth Baptism Register, Entry #14, 9 Jan 1842)'],
        ['Verified Children', 'Thomas Morton (bapt. 9 Jan 1842, St Editha, Polesworth, Entry #14) & Henry Morton (GRO Sep Q 1846 Atherstone 16/240, mmn ATKINS; chr. 11 Oct 1846, Polesworth)'],
        ['Next Jump (Gen 8)', 'Ordering the £8 GRO PDF of the Dec 1840 Burton upon Trent marriage (17/53) reveals BOTH fathers’ full names & occupations (~1790–1815)!']
      ],
      media: [
        {
          src: 'assets/polesworth-abbey.jpg',
          title: 'Polesworth Abbey Church (St Editha), Warwickshire',
          caption: 'Parish church where Henry Morton (Labourer of Dordon) & Sarah Atkins baptised sons Thomas (9 Jan 1842) and Henry (11 Oct 1846). Photo: David Rogers (CC BY-SA 2.0).'
        }
      ],
      sources: ['FreeBMD Marriages Dec 1840 (Burton on Trent Vol 17, Page 53 — Henry Morton & Sarah Atkins)', 'St Editha Polesworth Baptism Register (Thomas Morton, 9 Jan 1842, Entry #14, Abode: Dordon)', 'Official GRO Birth Index Sep 1846 (Atherstone 16/240, mmn ATKINS)', 'England, Births and Christenings, 1538–1975 (FamilySearch)']
    },

    key_parents: {
      id: 'key_parents',
      gen: 7,
      monogram: 'KV',
      relationship: 'Generation VII · Maternal 4× Great-Grandparents (Lead)',
      name: '[?] Key & [?] Virtue',
      dates: 'fl. c. 1853',
      place: 'Polwarth, Berwickshire, Scotland',
      footnote: 'GRO KEY + Virtue Middle Name',
      branch: 'scottish',
      tier: 'speculative',
      tierLabel: 'Open Lead',
      parents: [],
      spouse: null,
      children: ['helen_morton'],
      summary: 'Helen’s verified 1891 GRO maiden surname KEY combined with her middle name "Virtue" and Polwarth birthplace point directly to a Key father and a Polwarth Virtue mother.',
      facts: [
        ['Primary Proof', 'GRO Dec 1891 Swansea birth index (11a/930) proves Helen’s maiden surname was KEY'],
        ['Scottish Naming Custom', 'Using the mother’s maiden surname ("Virtue") as a child’s middle name was standard practice across the Scottish Borders'],
        ['Ruled Out', 'Robert Virtue & Margaret Marshall (their 1854 daughter was born Virtue, not Key)'],
        ['Next Record', 'FreeBMD / ScotlandsPeople Marriages: Morton + Key (1870–1876) & Helen Key (Berwickshire, 1851–1855)']
      ],
      sources: ['Official GRO Birth Index Dec 1891 (11a/930, mmn KEY)', '1911 Census (Polwarth, Berwickshire)']
    }
  },

  /* Pedigree coordinates in a 3000px virtual canvas (Gen VII canopy to Gen I anchor) */
  layout: {
    width: 3000,
    rowStart: 64,
    rowGap: 186,
    cardW: 232,
    cardH: 132,
    /* Exact X coordinates (left edge of each 232px bookplate) tuned for zero overlap and balanced symmetry */
    positions: {
      // Gen 1 (centered under Andrew+Jayne unionX = 808)
      james:                { x: 692 },
      // Gen 2 (Andrew & Jayne + Jayne's siblings Stuart, Claire & Christopher)
      andrew:               { x: 460 },
      jayne:                { x: 924 },
      stuart:               { x: 1184 },
      claire:               { x: 1444 },
      christian:            { x: 1704 },
      // Gen 3 (Fred+Betty; Dayton+Carol; Carol's siblings Andrew, Craig, Brian & Elaine fanning from Gareth+Rosemary)
      fred:                 { x: 260 },
      betty:                { x: 520 },
      dayton:               { x: 1120 },
      carol:                { x: 1380 },
      andrew_davies:        { x: 1840 },
      craig_davies:         { x: 2100 },
      brian_davies:         { x: 2360 },
      elaine_davies:        { x: 2620 },
      // Gen 4 (Arthur+Annie; Jimmy+Violet; Gareth+Rosemary)
      arthur:               { x: 140 },
      annie:                { x: 400 },
      gordon_jimmy:         { x: 950 },
      violet:               { x: 1210 },
      gareth_davies:        { x: 2080 },
      joan_isaac:           { x: 2340 },
      // Gen 5 (10 cards cleanly spaced)
      cornwall_westron:     { x: 140 },
      ledster_parents:      { x: 400 },
      gordon_ll:            { x: 688 },
      marjorie:             { x: 948 },
      trevor_skyrme:        { x: 1236 },
      gladys_tucker:        { x: 1496 },
      thomas_arthur_davies: { x: 1800 },
      agnes_roberts:        { x: 2060 },
      arthur_isaac:         { x: 2348 },
      sarah_rees:           { x: 2608 },
      // Gen 6 (Henry+Helen over Gordon Ll; Edward+Sarah over Arthur Isaac)
      henry_morton:         { x: 558 },
      helen_morton:         { x: 818 },
      edward_isaac:         { x: 2218 },
      sarah_roach:          { x: 2478 },
      // Gen 7 (Henry&Sarah over Henry; Key&Virtue over Helen)
      henry_sarah:          { x: 558 },
      key_parents:          { x: 818 }
    },
    marriages: [
      ['andrew', 'jayne', ['james']],
      ['fred', 'betty', ['andrew']],
      ['dayton', 'carol', ['jayne', 'stuart', 'claire', 'christian']],
      ['arthur', 'annie', ['fred']],
      ['gordon_jimmy', 'violet', ['dayton']],
      ['gareth_davies', 'joan_isaac', ['carol', 'andrew_davies', 'craig_davies', 'brian_davies', 'elaine_davies']],
      ['gordon_ll', 'marjorie', ['gordon_jimmy']],
      ['trevor_skyrme', 'gladys_tucker', ['violet']],
      ['thomas_arthur_davies', 'agnes_roberts', ['gareth_davies']],
      ['arthur_isaac', 'sarah_rees', ['joan_isaac']],
      ['henry_morton', 'helen_morton', ['gordon_ll']],
      ['edward_isaac', 'sarah_roach', ['arthur_isaac']]
    ],
    singleLinks: [
      ['cornwall_westron', 'arthur', true],
      ['ledster_parents', 'annie', false],
      ['henry_sarah', 'henry_morton', false],
      ['key_parents', 'helen_morton', true]
    ]
  },

  /* Interactive Antique-Brass Cartography Locations & Migration Arcs (Real Geo Coordinates) */
  migrations: {
    places: [
      {
        id: 'pontardulais',
        name: 'Pontardulais & Hendy',
        era: '1871 – 1960s',
        region: 'wales',
        lat: 51.7165, lng: -4.0412, zoom: 12,
        kicker: 'Glamorgan · Carmarthenshire Border',
        summary: 'Heart of the Davies, Roberts, Isaac, and Rees families. Edward Isaac worked as a tinman at 10 Hendy Row (1871) and Oakfield Road (1891), while Thomas Arthur & Agnes Davies raised L/Bdr. David Gareth ("Dats") Davies just down the road at 15 Glynhir Road.',
        people: ['gareth_davies', 'joan_isaac', 'thomas_arthur_davies', 'agnes_roberts', 'arthur_isaac', 'edward_isaac', 'carol']
      },
      {
        id: 'pembrey',
        name: 'Pembrey & Llanelly',
        era: '1844 – 1877',
        region: 'wales',
        lat: 51.6865, lng: -4.2740, zoom: 11,
        kicker: 'Carmarthenshire Tinplate Coast',
        summary: 'Birthplace of Edward Isaac (Q1 1844, Llanelly 26/603) and Sarah Roach (c. 1849), who married in Llanelly in Sep 1869 (11a/839) before moving inland along the Loughor estuary to the Hendy and Pontardulais tinworks.',
        people: ['edward_isaac', 'sarah_roach']
      },
      {
        id: 'swansea',
        name: 'Swansea (St Thomas, Fforestfach & Cockett)',
        era: '1875 – Present',
        region: 'wales',
        lat: 51.6214, lng: -3.9436, zoom: 12,
        kicker: 'West Glamorgan · Convergence Hub',
        summary: 'Where every branch of the family converges: Henry Morton & Helen Virtue Key arrived by Feb 1875 (Sebastopol St → 5 Miers St); Bdr. Gordon Llewellyn Morton mobilised with the 1st Welsh Howitzers (1914) and lived at 7 Llwyn Derw, Fforestfach; Jimmy Morton, Violet Skyrme, Dayton & Carol, and the Westron & Ledster lines all anchored here.',
        people: ['james', 'jayne', 'dayton', 'gordon_jimmy', 'violet', 'gordon_ll', 'marjorie', 'trevor_skyrme', 'henry_morton', 'helen_morton', 'fred', 'arthur', 'annie']
      },
      {
        id: 'midlands',
        name: 'Burton upon Trent & Polesworth',
        era: '1840 – 1846',
        region: 'midlands',
        lat: 52.6200, lng: -1.6130, zoom: 10,
        kicker: 'Staffordshire / Derbyshire / Warwickshire',
        summary: 'Oldest proven anchor on the Morton line: Henry Morton & Sarah Atkins married Q4 1840 (Burton upon Trent 17/53) and lived at Dordon & Atherstone, baptising sons Thomas (9 Jan 1842) and Henry (11 Oct 1846) at St Editha, Polesworth as the Trent Valley Railway cut through the parish.',
        people: ['henry_sarah', 'henry_morton']
      },
      {
        id: 'polwarth',
        name: 'Polwarth, Berwickshire',
        era: 'c. 1853 – 1873',
        region: 'midlands',
        lat: 55.7478, lng: -2.3822, zoom: 10,
        kicker: 'Scottish Borders',
        summary: 'Berwickshire’s second-smallest parish (~251 residents), famed for the 300-year Polwarth Thorn wedding dance. Birthplace of Helen ("Ellen") Virtue Key, who married Henry Morton (~1873) before migrating south to Swansea.',
        people: ['helen_morton', 'key_parents']
      },
      {
        id: 'cornwall',
        name: 'Falmouth, Cornwall',
        era: '1821 – 1885',
        region: 'cornwall',
        lat: 50.1526, lng: -5.0663, zoom: 10,
        kicker: 'Candidate Paternal Origin',
        summary: 'Home of Richard Westron & Susanna Turner (m. 1821) and Falmouth painter Richard Alexander Westron (1825–1872), sharing the ultra-rare "Alexander Westron" naming signature carried by Arthur Alexander Westron in Swansea.',
        people: ['cornwall_westron', 'arthur']
      },
      {
        id: 'burma',
        name: 'Irrawaddy & Mandalay, Burma',
        era: '1944 – 1945',
        region: 'burma',
        lat: 21.9750, lng: 96.0850, zoom: 7,
        kicker: 'British 14th Army · WWII Theatre',
        summary: 'Two maternal great-grandfathers served in the Burma Campaign: L/Bdr. David Gareth ("Dats") Davies (#1131493, TNA WO 428/207887) fought 400 miles across 18 fronts and crossed the Irrawaddy by night with 19th Indian ("Dagger") Division for Mandalay; Gordon James ("Jimmy") Morton (1920–1984) also served in Burma.',
        people: ['gareth_davies', 'gordon_jimmy']
      }
    ],
    routes: [
      { from: 'midlands', to: 'swansea', region: 'midlands', label: 'Morton · 1840–1875' },
      { from: 'polwarth', to: 'swansea', region: 'midlands', label: 'Key · c. 1873–1875' },
      { from: 'pembrey', to: 'pontardulais', region: 'wales', label: 'Isaac & Roach · 1869–1871' },
      { from: 'pontardulais', to: 'swansea', region: 'wales', label: 'Davies & Isaac · 1946–1967' },
      { from: 'cornwall', to: 'swansea', region: 'cornwall', label: 'Westron Candidate · c. 1885', dashed: true },
      { from: 'pontardulais', to: 'burma', region: 'burma', label: 'Dats & Jimmy · 14th Army (1944–45)' }
    ]
  },

  chronicle: [
    {
      year: '1795 – 1825',
      tier: 'speculative',
      title: 'Candidate Cornish Westron Origins in Falmouth',
      desc: 'Richard Westron (1795–1872) marries Susanna Turner (1799–1877) in Falmouth on 26 August 1821. Their son Richard Alexander Westron (1825–1872) becomes a documented Falmouth artist — sharing the ultra-rare "Alexander Westron" name later carried in Swansea.',
      context: 'Verification bridge needed: locate Arthur Alexander Westron’s 1885 birth record to confirm the exact Cornwall-to-Swansea parent link.',
      people: ['cornwall_westron', 'arthur']
    },
    {
      year: 'Q4 1840 – 1842',
      tier: 'strong',
      title: 'Henry Morton & Sarah Atkins Marry in Burton upon Trent & Settle in Dordon',
      desc: 'Verified on FreeBMD Marriages Dec Q 1840 (Burton upon Trent, Vol 17, Page 53) — both Henry Morton and Sarah Atkins confirmed on page 53. By January 1842 they reside at Dordon, Polesworth (Henry working as a Labourer), where son Thomas Morton is baptised at St Editha, Polesworth on 9 January 1842 (Entry #14).',
      context: 'Ordering the £8 GRO PDF of Dec 1840 Burton upon Trent (17/53) reveals BOTH Generation 8 fathers’ names and occupations (~1790–1815).',
      people: ['henry_sarah', 'henry_morton']
    },
    {
      year: 'Q1 1844 – 1891',
      tier: 'strong',
      title: 'Edward Isaac & Sarah Roach: From Pembrey & Llanelly to Pontardulais Tinworks',
      desc: 'Edward Isaac is born in Pembrey, Carmarthenshire in Q1 1844 (GRO Llanelly 26/603) and marries Llanelly-born Sarah Roach in Q3 1869 (GRO 11a/839). Working as a Tinman at 10 Hendy Row (1871) and Tinworks-Assorter on Oakfield Road, Pontardulais (1891), Edward and Sarah raise six bilingual Welsh/English children including Arthur Isaac (b. Q3 1882, Swansea 11a/656).',
      context: 'Pontardulais and Llanelli formed the global heart of 19th-century Welsh tinplate manufacturing — both Edward and eldest daughter Sarah Ann worked in the local tinworks.',
      people: ['edward_isaac', 'sarah_roach', 'arthur_isaac']
    },
    {
      year: 'Q3 1846',
      tier: 'strong',
      title: 'Henry Morton Born in Polesworth, Warwickshire',
      desc: 'Registered in Atherstone RD (Vol 16, Page 240, Mother’s Maiden Surname: ATKINS) — the unique Henry Morton birth in Atherstone from 1846 to 1850 — and christened 11 October 1846 in Polesworth to Henry Morton & Sarah Atkins.',
      context: 'Historical Sync: The London & North Western Railway (LNWR) acquired the Trent Valley Railway through Polesworth in July 1846 — the exact quarter Henry was born. Navvies cutting the line in 1846–47 even uncovered the buried medieval Chapel of St Leonard on Hoo Hill.',
      people: ['henry_morton', 'henry_sarah']
    },
    {
      year: 'c. 1853',
      tier: 'strong',
      title: 'Helen Virtue Key Born in Polwarth, Berwickshire',
      desc: 'Born in Polwarth, Scotland — Berwickshire’s second-smallest parish (~251 residents in 1861), located six miles from Gordon, Berwickshire. Official 1891 GRO records proved her maiden surname was KEY, establishing "Virtue" as her middle name.',
      context: 'Scottish Borders Folklore: Polwarth is famed for the 300-year "Polwarth Thorn" wedding dance, Lady Grizel Baillie’s 1684 church vault rescue, and its 2¼-mile railway link through the estate parish.',
      people: ['helen_morton', 'key_parents']
    },
    {
      year: 'c. 1853',
      tier: 'moderate',
      title: 'John & Elizabeth Ledster Born (Swansea Town)',
      desc: 'Paternal 2× great-grandparents John and Elizabeth Ledster settle in Swansea Town, where the 1891 Census records them raising nine children including Annie Louisa Ledster.',
      context: null,
      people: ['ledster_parents', 'annie']
    },
    {
      year: 'c. 1873 – 1875',
      tier: 'strong',
      title: 'Henry Morton & Helen Virtue Key Marry and Settle in St Thomas, Swansea',
      desc: 'With 0 matches in England & Wales FreeBMD (1868–1878), Henry and Helen likely wed in Scotland (~1873) before arriving in St Thomas, Swansea by February 1875 (when eldest son George Henry Morton was baptised at St Mary Swansea).',
      context: null,
      people: ['henry_morton', 'helen_morton']
    },
    {
      year: '1884 – 1910',
      tier: 'moderate',
      title: 'Arthur Alexander Westron & Annie Louisa Ledster Unite in Swansea',
      desc: 'Born 1885 and 1884 respectively, Arthur and Annie marry in Swansea on 1 August 1910 and establish their household in Cockett, Swansea (1911 Census).',
      context: null,
      people: ['arthur', 'annie']
    },
    {
      year: '18 Nov 1891',
      tier: 'strong',
      title: 'Gordon Llewellyn Morton Born in Swansea',
      desc: 'Born 18 November 1891 (GRO Dec 1891 Swansea 11a/930, Mother: KEY) and baptised 6 January 1892 at St Thomas, Swansea (39 Sebastopol St). Raised at 5 Miers St, St Thomas alongside seven siblings.',
      context: null,
      people: ['gordon_ll', 'henry_morton', 'helen_morton']
    },
    {
      year: 'Q2 1897',
      tier: 'strong',
      title: 'Trevor Rowland Skyrme Born in Swansea',
      desc: 'Registered Jun Q 1897 in Swansea (GRO Vol 11a, Page 1002), carrying one of Britain’s rarest surnames traced back to 1310 in Herefordshire.',
      context: null,
      people: ['trevor_skyrme']
    },
    {
      year: 'Dec 1914',
      tier: 'strong',
      title: 'Bombardier Gordon L. Morton Photographed in WWI Swansea',
      desc: 'Having volunteered in 1914 for the 1st Welsh (Howitzer) Brigade, RFA (53rd Welsh Division; later 265th Brigade RFA), Gordon appears in the 9 December 1914 Cambria Daily Leader group photograph (5th Row, 2nd from Left).',
      context: 'The 1st Welsh Howitzer Brigade mobilised at Swansea on 4 August 1914 with 150 local recruits in the first two months alone.',
      people: ['gordon_ll']
    },
    {
      year: 'Jun & Sep 1917',
      tier: 'strong',
      title: 'Wartime Swansea Weddings: Gordon Morton & Marjorie Newman · Thomas Arthur Davies & Agnes Roberts',
      desc: 'On 24 June 1917, Bombardier Gordon Llewellyn Morton marries Marjorie Newman at Christ Church, Swansea (GRO 11a/1664). The very next quarter (Sep Q 1917, Swansea 11a/1785), Thomas Arthur Davies marries Agnes Roberts — later of 15 Glynhir Road, Pontardulais.',
      context: null,
      people: ['gordon_ll', 'marjorie', 'thomas_arthur_davies', 'agnes_roberts']
    },
    {
      year: '1920 – 1924',
      tier: 'strong',
      title: 'Generation IV Born in Swansea & Pontardulais: Jimmy, Violet, Gareth & Joan',
      desc: 'Gordon James ("Jimmy") Morton arrives 19 April 1920 (Swansea 11a/2587, mmn Newman) and Violet B. Skyrme in Q1 1922 (11a/2305, mmn Tucker). In Pontardulais, David Gareth ("Gareth" / "Dats") Davies is born 20 May 1922 (Swansea 11a/1960, mmn Roberts) to Thomas Arthur & Agnes; Arthur Isaac marries Sarah J. Rees in Q2 1922 (11a/2162), welcoming Joan Rosemary Isaac on 8 February 1924 (11a/1989).',
      context: null,
      people: ['gordon_jimmy', 'violet', 'gareth_davies', 'joan_isaac', 'arthur_isaac', 'sarah_rees']
    },
    {
      year: '1925 – 1983',
      tier: 'moderate',
      title: 'Frederick ("Fred") Westron of Swansea',
      desc: 'Born 1925 in Swansea to Arthur Alexander Westron and Annie Louisa Ledster; married Betty and raised Andrew, Royston, David, one brother, and Gloria.',
      context: null,
      people: ['fred', 'betty', 'andrew']
    },
    {
      year: 'Jan – Jun 1945',
      tier: 'strong',
      title: '“Pontardulais Gunner’s Story”: L/Bdr. David Gareth Davies Crosses the Irrawaddy',
      desc: 'Royal Artillery Lance-Bombardier David Gareth Davies (Service No. 1131493, TNA WO 428/207887) — turning 23 in Burma on 20 May 1945 — marches 400 miles in six weeks and fights three Japanese divisions on 18 fronts with 14th Army’s 19th ("Dagger") Division, establishing the Irrawaddy River bridgehead for Mandalay.',
      context: 'Calling the night crossing under sheer enemy-held banks "a bit ticklish," Gareth’s letter home to Thomas Arthur & Agnes Davies at 15 Glynhir Road, Pontardulais was printed in the local press in June 1945. Fellow maternal great-grandfather Jimmy Morton also served in Burma.',
      people: ['gareth_davies', 'thomas_arthur_davies', 'agnes_roberts', 'gordon_jimmy']
    },
    {
      year: 'Q4 1946 – Q1 1949',
      tier: 'strong',
      title: 'Double Post-War Weddings (Q4 1946) & Births of Dayton & Carol',
      desc: 'In the exact same post-war quarter (Dec Q 1946), BOTH pairs of maternal great-grandparents marry: Gordon James ("Jimmy") Morton weds Violet B. Skyrme in Swansea (GRO 8b/1577), while David Gareth Davies weds Joan Rosemary Isaac in West Glamorgan (GRO 8b/1806). Dayton Stuart Morton arrives in Q4 1947 (8b/1020), followed by Janet Carol ("Carol") Davies in Q1 1949 (W.Glamorgan 8b/1072).',
      context: null,
      people: ['gordon_jimmy', 'violet', 'gareth_davies', 'joan_isaac', 'dayton', 'carol']
    },
    {
      year: 'Nov & Dec 1967',
      tier: 'strong',
      title: 'Passing of Bdr. Gordon L. Morton & Wedding of Dayton & Carol',
      desc: 'Bombardier Gordon Llewellyn Morton passes away at 7 Llwyn Derw, Fforestfach on 5 November 1967 (aged 75). That same quarter (Dec Q 1967, Swansea 8B/1496), his grandson Dayton Stuart Morton marries 18-year-old Janet Carol ("Carol") Davies.',
      context: null,
      people: ['gordon_ll', 'dayton', 'carol']
    },
    {
      year: '1984 – 1995',
      tier: 'strong',
      title: 'Passing of the WWII Generation in Swansea',
      desc: 'Both Gordon James ("Jimmy") Morton (aged 64, GRO 27/2268) and Joan Rosemary Davies née Isaac (aged 60, GRO 27/2475) pass away in Swansea in 1984. WWII Irrawaddy gunner L/Bdr. David Gareth ("Gareth" / "Dats") Davies passes away in Swansea in 1995 aged 72/73 (Reg 8971A, Entry 107).',
      context: null,
      people: ['gordon_jimmy', 'joan_isaac', 'gareth_davies']
    },
    {
      year: '1 Jan 2024',
      tier: 'strong',
      title: 'Legacy of Dayton Stuart Morton in Swansea',
      desc: 'Dayton Stuart Morton passes away in Swansea on 1 January 2024 (aged 76), remembered at Ty-Hedd Chapel, Morriston and survived by children Jayne, Stuart, and Claire.',
      context: null,
      people: ['dayton', 'jayne']
    }
  ],

  citations: [
    { ref: 'GRO 17/53', date: 'Dec Q 1840', type: 'GRO Marriage Index', personId: 'henry_sarah', detail: 'MORTON, HENRY ↔ ATKINS, SARAH · Burton upon Trent (12 miles from Polesworth)', tier: 'strong' },
    { ref: 'Parish #14', date: '9 Jan 1842', type: 'Parish Baptism', personId: 'henry_sarah', detail: 'Thomas Morton baptised St Editha, Polesworth (Entry #14) · Abode: Dordon · Father: Henry Morton (Labourer) & Sarah', tier: 'strong' },
    { ref: 'GRO 26/603', date: 'Mar Q 1844', type: 'GRO Birth Index', personId: 'edward_isaac', detail: 'ISAAC, EDWARD · Llanelly RD (Pembrey, Carmarthenshire) · unique 1840–1846 match', tier: 'strong' },
    { ref: 'GRO 16/240', date: 'Sep Q 1846', type: 'Official GRO Birth', personId: 'henry_morton', detail: 'MORTON, HENRY · Atherstone RD (Polesworth) · Mother: ATKINS (unique 1846–50)', tier: 'strong' },
    { ref: 'FS MJJK-YVQ', date: '11 Oct 1846', type: 'Parish Christening', personId: 'henry_sarah', detail: 'Henry Morton christened Polesworth, Warks · Parents: Henry Morton & Sarah', tier: 'strong' },
    { ref: 'GRO 11a/839', date: 'Sep Q 1869', type: 'GRO Marriage Index', personId: 'edward_isaac', detail: 'ISAAC, EDWARD ↔ ROACH, SARAH · Llanelly RD (full 2-couple page verified)', tier: 'strong' },
    { ref: 'RG10/5472', date: '1871 Census', type: 'UK Census (FreeCEN)', personId: 'edward_isaac', detail: '10 Hendy Row, Llanedy (Pontardulais) · Edward Isaac (27, Tinman, b. Pembrey) & Sarah (22, b. Llanelly)', tier: 'strong' },
    { ref: 'FreeREG #365', date: '1875 – 1894', type: 'Swansea Parish Baptisms', personId: 'henry_morton', detail: '7 St Mary & St Thomas Swansea baptisms for Henry Morton & Helen/Ellen Virtue (incl. Gordon 6 Jan 1892)', tier: 'strong' },
    { ref: 'GRO 11a/656', date: 'Sep Q 1882', type: 'GRO Birth Index', personId: 'arthur_isaac', detail: 'ISAAC, ARTHUR · Swansea RD (Llandeilo Talybont / Pontardulais)', tier: 'strong' },
    { ref: 'RG12/4470', date: '1891 Census', type: 'UK Census (FreeCEN)', personId: 'arthur_isaac', detail: 'Oakfield Rd, Llandeilo Talybont (Pontardulais) · Edward Isaac (48, Tinworks-Assorter), Sarah (42) & 6 children incl. Arthur (8)', tier: 'strong' },
    { ref: 'GRO 11a/930', date: '18 Nov 1891', type: 'Official GRO Birth', personId: 'gordon_ll', detail: 'MORTON, GORDON LLEWELLYN · Swansea · Mother’s Maiden Surname: KEY', tier: 'strong' },
    { ref: 'GRO 11a/1002', date: 'Jun Q 1897', type: 'GRO Birth Index', personId: 'trevor_skyrme', detail: 'SKYRME, TREVOR ROWLAND · Swansea', tier: 'strong' },
    { ref: 'Census 1901–39', date: '1901 – 1939', type: 'UK Censuses & 1939 Reg', personId: 'gordon_ll', detail: '5 Miers St, St Thomas (1901/11/21) → 7 Llwyn Derw, Fforestfach (1939–67) · Master Motor Body Builder', tier: 'strong' },
    { ref: 'GRO 11a/1341', date: 'Mar Q 1914', type: 'GRO Death Index', personId: 'edward_isaac', detail: 'ISAAC, EDWARD · Swansea RD · Age: 70 (1914 − 70 = 1844 exact match)', tier: 'strong' },
    { ref: 'CDL 9 Dec 1914', date: '9 Dec 1914', type: 'WWI Newspaper Photo', personId: 'gordon_ll', detail: 'Cambria Daily Leader group photo · Bdr. G. L. Morton, 1st Welsh (Howitzer) Brigade RFA (5th Row, 2nd Left)', tier: 'strong' },
    { ref: 'GRO 11a/1664', date: '24 Jun 1917', type: 'Parish & GRO Marriage', personId: 'marjorie', detail: 'Gordon Llewellyn Morton & Marjorie Newman · Christ Church, Swansea (Langley Park)', tier: 'strong' },
    { ref: 'GRO 11a/1785', date: 'Sep Q 1917', type: 'GRO Marriage Index', personId: 'thomas_arthur_davies', detail: 'DAVIES, THOMAS A ↔ ROBERTS, AGNES · Swansea RD (unique South-West Wales match; full page verified)', tier: 'strong' },
    { ref: 'GRO 11a/1823–1428', date: '1919 – 1931', type: 'GRO Birth Indexes (4)', personId: 'gordon_ll', detail: 'All 4 Morton/Newman children verified in Swansea: Hilda M. (11a/1823), Gordon J. (11a/2587), John D. (Q3 1927, 11a/1524), Jean C. (Q1 1931, 11a/1428)', tier: 'strong' },
    { ref: 'GRO 11a/2587', date: '19 Apr 1920', type: 'GRO Birth Index', personId: 'gordon_jimmy', detail: 'MORTON, GORDON J. ("Gordon Jas" 1921) · Swansea · Mother: Newman', tier: 'strong' },
    { ref: 'GRO 11a/2732', date: 'Sep Q 1920', type: 'GRO Marriage Index', personId: 'trevor_skyrme', detail: 'Trevor Rowland Skyrme & Gladys M. Tucker · Swansea', tier: 'strong' },
    { ref: 'GRO 11a/2305', date: 'Mar Q 1922', type: 'GRO Birth Index', personId: 'violet', detail: 'SKYRME, VIOLET B. · Swansea · Mother: Tucker (unique UK match)', tier: 'strong' },
    { ref: 'GRO 11a/959', date: 'Jun Q 1922', type: 'GRO Death Index', personId: 'sarah_roach', detail: 'ISAAC, SARAH (née Roach) · Swansea RD · Age: 73 (b. c. 1849)', tier: 'strong' },
    { ref: 'GRO 11a/2162', date: 'Jun Q 1922', type: 'GRO Marriage Index', personId: 'arthur_isaac', detail: 'ISAAC, ARTHUR ↔ REES, SARAH J · Swansea RD (unique male Isaac↔Rees marriage 1910–1947)', tier: 'strong' },
    { ref: 'GRO 11a/1960', date: '20 May 1922', type: 'GRO Birth Index', personId: 'gareth_davies', detail: 'DAVIES, DAVID G ("Gareth" / "Dats") · Swansea RD (Pontardulais) · Mother: ROBERTS (unique Swansea 1922)', tier: 'strong' },
    { ref: 'GRO 11a/1989', date: '8 Feb 1924', type: 'GRO Birth Index', personId: 'joan_isaac', detail: 'ISAAC, JOAN R (Joan Rosemary) · Swansea RD · Mother: REES (unique Glamorgan/CMN 1915–30)', tier: 'strong' },
    { ref: 'TNA WO 428/207887', date: '1939 – 1963', type: 'WWII Service Record', personId: 'gareth_davies', detail: 'Royal Artillery Other Ranks (C19744313) · D G Davies · Service No. 1131493 · DOB: 20 May 1922', tier: 'strong' },
    { ref: 'TNA WO 172', date: '1943 – 1946', type: 'WWII War Diaries', personId: 'gareth_davies', detail: '19th Indian ("Dagger") Div RA Diaries: HQ RA (WO 172/4311, 6998), 115th Field (4650, 7416; CAB 106/159), 134th Med (4745, 7487), 33rd A-Tk (4616, 7379)', tier: 'strong' },
    { ref: 'Clipping Jun 1945', date: 'June 1945', type: 'WWII Newspaper Clipping', personId: 'gareth_davies', detail: '“Pontardulais Gunner’s Story” · L/Bdr. Gareth Davies (14th Army, Irrawaddy/Mandalay) · Parents: Thomas Arthur Davies, 15 Glynhir Rd', tier: 'strong' },
    { ref: 'GRO 8b/1577', date: 'Dec Q 1946', type: 'GRO Marriage Index', personId: 'gordon_jimmy', detail: 'Gordon J. Morton & Violet B. Skyrme · Swansea', tier: 'strong' },
    { ref: 'GRO 8b/1806', date: 'Dec Q 1946', type: 'GRO Marriage Index', personId: 'joan_isaac', detail: 'DAVIES, DAVID G ↔ ISAAC, JOAN R · West Glamorgan RD (Pontardulais)', tier: 'strong' },
    { ref: 'GRO 8b/1020', date: 'Dec Q 1947', type: 'GRO Birth Index', personId: 'dayton', detail: 'MORTON, DAYTON S. · Swansea · Mother: Skyrme', tier: 'strong' },
    { ref: 'GRO 8b/1072', date: 'Mar Q 1949', type: 'GRO Birth Index', personId: 'carol', detail: 'DAVIES, JANET C ("Carol") · West Glamorgan RD · Mother: ISAAC', tier: 'strong' },
    { ref: 'GRO 8b/815', date: 'Dec Q 1960', type: 'GRO Death Index', personId: 'arthur_isaac', detail: 'ISAAC, ARTHUR · West Glamorgan RD (Pontardulais) · Age: 78 (b. 1882)', tier: 'strong' },
    { ref: 'GRO 8B/1496', date: 'Dec Q 1967', type: 'GRO Marriage Index', personId: 'carol', detail: 'MORTON, DAYTON S ↔ DAVIES, JANET C ("Carol") · Swansea', tier: 'strong' },
    { ref: 'GRO 8B/2652', date: 'Jun Q 1968', type: 'GRO Birth Index', personId: 'christian', detail: 'MORTON, CHRISTOPHER STUART · West Glamorgan · Mother: DAVIES', tier: 'strong' },
    { ref: 'GRO 8B/686', date: 'Sep Q 1968', type: 'GRO Death Index', personId: 'christian', detail: 'MORTON, CHRISTOPHER S · West Glamorgan · Age: 0', tier: 'strong' },
    { ref: 'GRO 27/2268', date: '1984', type: 'GRO Death Index', personId: 'gordon_jimmy', detail: 'MORTON, GORDON JAMES · Swansea · Exact DoB: 19 April 1920 (aged 64)', tier: 'strong' },
    { ref: 'GRO 27/2475', date: '1984', type: 'GRO Death Index', personId: 'joan_isaac', detail: 'DAVIES, JOAN ROSEMARY (née Isaac) · Swansea · Exact DoB: 8 February 1924 (aged 60)', tier: 'strong' },
    { ref: 'GRO 8971A/107', date: '1995', type: 'GRO Death Index', personId: 'gareth_davies', detail: 'DAVIES, DAVID GARETH · Swansea · Exact DoB: 20 May 1922 (aged 72/73)', tier: 'strong' },
    { ref: 'FS G84Y-V1H', date: '1884 – 1983', type: 'Census & Index Cluster', personId: 'fred', detail: 'Frederick Westron (1925–83) ← Arthur Alexander Westron & Annie Louisa Ledster (m. 1910)', tier: 'moderate' }
  ],

  frontier: [
    {
      num: 'Priority 01',
      title: 'Immediate TNA FOI Request for L/Bdr. David Gareth Davies’s WWII Service File',
      query: 'The National Archives FOI → WO 428/207887 (Catalogue ID C19744313, ref ARF000059171) · D G Davies · RA Service No. 1131493 · DOB 20 May 1922 (died 1995)',
      why: 'Because David Gareth Davies died over 25 years ago (1995), his full WWII Royal Artillery service record is eligible for FOI release with NO next-of-kin gate — locking his exact 19th Indian Div RA regiment (115th Field / 134th Medium / 33rd A-Tk) and medals!'
    },
    {
      num: 'Priority 02',
      title: 'Unlock Gen 6–7 Pontardulais & Carmarthenshire Fathers via 3 GRO Marriage PDFs',
      query: 'GRO Online (£8 PDFs) → Sep 1917 Swansea 11a/1785 (Thomas A. Davies ↔ Agnes Roberts) · Jun 1922 Swansea 11a/2162 (Arthur Isaac ↔ Sarah J. Rees) · Sep 1869 Llanelly 11a/839 (Edward Isaac ↔ Sarah Roach)',
      why: 'These three verified marriage certificates unlock BOTH Gen 6 Davies/Roberts & Rees fathers and push Edward Isaac & Sarah Roach into Gen 7 Carmarthenshire (~1810–1825)!'
    },
    {
      num: 'Priority 03',
      title: 'Jump Morton to Generation 8 (~1790–1815) & Pull Scottish Key Marriage (c. 1873)',
      query: 'GRO Online (£8 PDF) → Dec 1840 Burton upon Trent 17/53 (Henry Morton ↔ Sarah Atkins) · ScotlandsPeople → Statutory Marriages: Morton + Key (1870–1875, Berwickshire)',
      why: 'Reveals both Gen 8 Morton & Atkins fathers (~1790–1815) and Helen Virtue Key’s Scottish Borders parents (confirming both Key father & Virtue mother!).'
    },
    {
      num: 'Priority 04',
      title: 'Bdr. Gordon Morton’s 1918 Absent Voters List & Fred Westron’s Marriage Variant',
      query: 'Email westglam.archives@swansea.gov.uk (1918 Swansea Absent Voters List: 5 Miers St / Langley Park) · 1939 Register: 15 Glynhir Rd, Pontardulais · FreeBMD: Frederick Weston/Westran (1942–68)',
      why: 'Unlocks Gordon’s WWI service number (smid=7047), lists any siblings of David Gareth Davies at 15 Glynhir Rd, and confirms Betty Westron’s maiden surname.'
    }
  ],

  stories: [
    {
      kicker: 'Swansea · 9 December 1914 · Original Newspaper Photograph',
      tier: 'strong',
      tierLabel: 'Verified Primary Clipping',
      title: '“Departure From Swansea of 1st Welsh Howitzers” — Finding Bdr. Gordon Llewellyn Morton',
      hero: {
        src: 'assets/cdl-1914-12-09-gordon-morton-marked.jpg',
        clipping: true,
        title: 'Cambria Daily Leader, Wednesday 9 December 1914 — Bdr. Gordon L. Morton Circled (Photo by S. P. Chapman)',
        caption: 'Circled in crimson at 5th Row, 2nd from Left: "Gr. G. L. Morton" at age 23 (verified by counting left-to-right #1 through #15 directly to the centre officers, #9 Sergt.-Inst. Sayer → #14 Major W. A. Ford), with his original printed caption highlighted below.'
      },
      paragraphs: [
        'In August and September 1914, 150 Swansea men volunteered for the <strong>1st Welsh (Howitzer) Brigade, Royal Field Artillery</strong> (part of the 53rd Welsh Division, later renumbered the 265th Brigade RFA in May 1916). Among those early 1914 recruits was 23-year-old <strong>Gordon Llewellyn Morton</strong> — son of Railway Joiner Henry Morton and Helen Virtue Key of St Thomas, Swansea.',
        'On <strong>Wednesday, 9 December 1914</strong>, the <em>Cambria Daily Leader</em> printed this full-width group photograph by Swansea photographer S. P. Chapman capturing the Reserve draft on the morning they departed Swansea on the 10:15 a.m. train for training in Northampton and Cambridge. Printed right in the original caption — <strong>5th Row, 2nd from the left</strong> — is <strong>“Gr. G. L. Morton.”</strong>'
      ],
      quote: {
        source: 'Cambria Daily Leader (7 Dec 1914) & Mid Glamorgan Herald (12 Dec 1914)',
        text: '“106 men of the 1st Welsh Howitzer Brigade Reserve were at their Swansea headquarters presented with pipes and tobacco by the Mayor of Swansea… He hoped they would always remember that they were Swansea boys… Marching through Oxford-street and High-street, along which were admiring crowds, the men looked a particularly fit and powerful lot, headed by the Swansea Temperance Band.”'
      },
      gallery: [
        {
          src: 'assets/gordon-morton-1914-closeup.jpg',
          clipping: true,
          title: 'Zoomed View — Gr. G. L. Morton (Age 23)',
          caption: 'Close-up crop from 5th Row, 2nd from left in the 9 December 1914 photograph showing Gordon Llewellyn Morton in RFA uniform.'
        },
        {
          src: 'assets/cdl-1914-12-08-departure.jpg',
          clipping: true,
          title: 'Cambria Daily Leader — 8 December 1914',
          caption: '“HOWITZERS LEAVE TO-MORROW… arranged that the men are to leave Swansea to-morrow (Wednesday) morning by the 10.15 a.m. train.”'
        },
        {
          src: 'assets/gunners-swansea-1914.jpg',
          clipping: true,
          title: 'Gunners, 1st Welsh Howitzers R.F.A., Swansea (1914)',
          caption: 'Original S. P. Chapman Swansea postcard from the R. J. Williams Album showing 1914 brigade gunners in early uniform.'
        }
      ],
      people: ['gordon_ll', 'marjorie', 'gordon_jimmy'],
      links: [
        { label: 'Gordon’s WWI Profile (smid=7047)', url: 'https://1st-welsh-hwtzrs.co.uk/home/the-men/personal-page?smid=7047' },
        { label: '1914 Brigade History', url: 'https://1st-welsh-hwtzrs.co.uk/home/history/brigade-history-1914' },
        { label: 'Search Welsh Newspapers Online', url: 'https://newspapers.library.wales/' }
      ]
    },
    {
      kicker: 'Pontardulais → Irrawaddy River, Burma · 1922 – 1995 · TNA WO 428/207887 & Family Clipping',
      tier: 'strong',
      tierLabel: 'Verified Archive + Clipping',
      title: '“Pontardulais Gunner’s Story” — L/Bdr. David Gareth Davies (#1131493) & the Pontardulais Isaac Line',
      hero: {
        src: 'assets/pontardulais-gunner-1945-gareth-davies.jpg',
        clipping: true,
        title: '“Pontardulais Gunner’s Story” — Original Newspaper Clipping (Dated June 1945 in Ink)',
        caption: 'Original family clipping from Jayne Morton’s mother’s side recounting Lance-Bombardier David Gareth ("Gareth" / "Dats") Davies’s letter home to Thomas Arthur & Agnes Davies (née Roberts) of 15 Glynhir Road, Pontardulais.'
      },
      paragraphs: [
        'On both sides of James’s maternal line stand Welsh Royal Artillery Bombardiers across both World Wars. Thirty years after WWI Bombardier <strong>Gordon Llewellyn Morton</strong> marched out of Swansea with the 1st Welsh Howitzers, Carol Davies’s father — <strong>Lance-Bombardier David Gareth (“Gareth” / “Dats”) Davies</strong> (born <strong>20 May 1922</strong>, GRO Swansea 11a/1960; son of <strong>Thomas Arthur Davies &amp; Agnes Roberts</strong> of <strong>15 Glynhir Road, Pontardulais</strong>) — was serving as Royal Artillery <strong>Service No. 1131493</strong> (verified in The National Archives, <strong>WO 428/207887</strong>) in General Slim’s famed <strong>14th Army (“The Forgotten Army”)</strong> in Burma.',
        'Turning 23 on 20 May 1945 just weeks before the clipping appeared in print, Gareth’s exact battle record — <strong>a 400-mile march in six to seven weeks fighting three Japanese divisions across 18 battles</strong> before crossing the <strong>Irrawaddy River at night</strong> to establish the bridgehead for <strong>Mandalay</strong> — matches the <strong>19th Indian Infantry Division (“The Dagger Division”)</strong> under South Walian <strong>Major-General Thomas Wynford “Pete” Rees</strong>. Their verified TNA <code>WO 172</code> War Diaries cover HQ RA (<code>WO 172/4311, 6998</code>), 115th Field Regt RA (<code>WO 172/4650, 7416; CAB 106/159</code>), 134th Medium Regt RA (<code>WO 172/4745, 7487</code>), and 33rd Anti-Tank Regt RA (<code>WO 172/4616, 7379</code>).',
        'Returning home to Pontardulais after the war, Gareth married fellow Pontardulais native <strong>Joan Rosemary (“Rosemary”) Isaac</strong> (8 Feb 1924 – 1984) in <strong>Q4 1946</strong> (GRO W.Glamorgan 8b/1806) — the exact same post-war quarter that fellow Burma veteran <strong>Gordon James (“Jimmy”) Morton</strong> married Violet B. Skyrme! Rosemary’s own line traces directly through Pontardulais tinworks ancestors <strong>Arthur Isaac</strong> (1882–1960) &amp; <strong>Sarah J. Rees</strong> back to Pembrey-born tinworks-assorter <strong>Edward Isaac (1844–1914)</strong> and Llanelly-born <strong>Sarah Roach (c. 1849–1922)</strong> of 10 Hendy Row and Oakfield Road, Pontardulais.'
      ],
      quote: {
        source: '“Pontardulais Gunner’s Story” — June 1945 Family Newspaper Clipping',
        text: '“Crossing the Irrawaddy was a bit ticklish, he says, as the ground rose very sharply from the river on the Jap’s side. However, the infantry got across at night at a spot where the Japanese never expected them.”'
      },
      gallery: [
        {
          src: 'assets/iwm-se3261-19th-div-gunners-mandalay-1945.jpg',
          clipping: true,
          title: '19th Division Gunners Firing on Fort Dufferin, Mandalay (9–10 Mar 1945)',
          caption: 'Imperial War Museum (IWM SE 3261, Public Domain): Royal Artillery gun crew of Gareth’s division firing a 5.5-inch gun on Mandalay. Archival campaign context photo.'
        },
        {
          src: 'assets/iwm-se1908-irrawaddy-crossing-jan-1945.jpg',
          clipping: true,
          title: 'Crossing the Irrawaddy River, Burma (January 1945)',
          caption: 'Imperial War Museum (IWM SE 1908, Public Domain): 14th Army troops crossing the Irrawaddy toward the steep enemy-held hills Gareth called “a bit ticklish.”'
        },
        {
          src: 'assets/mandalay-1945-19th-div-cossack.jpg',
          clipping: true,
          title: '19th Division & M3 Lee “Cossack” Advancing on Mandalay (10 Mar 1945)',
          caption: 'M3 Lee tanks of “C” Squadron, 150th RAC carrying 19th Indian Division infantry toward Fort Dufferin — the exact combined-arms spearhead Gareth’s divisional artillery supported.'
        }
      ],
      people: ['gareth_davies', 'joan_isaac', 'thomas_arthur_davies', 'agnes_roberts', 'arthur_isaac', 'edward_isaac', 'carol'],
      links: [
        { label: 'TNA Service Record WO 428/207887', url: 'https://discovery.nationalarchives.gov.uk/details/r/C19744313' },
        { label: '19th (“Dagger”) Division History', url: 'https://en.wikipedia.org/wiki/19th_Infantry_Division_(India)' },
        { label: '115th Field Regiment RA (Burma)', url: 'https://en.wikipedia.org/wiki/115th_(North_Midland)_Field_Regiment,_Royal_Artillery' }
      ]
    },
    {
      kicker: 'Polesworth, Warwickshire → St Thomas, Swansea · 1846 – 1911',
      tier: 'strong',
      tierLabel: 'GRO 16/240 & Census',
      title: 'Born on Top of the Railway Boom: Henry Morton & the Trent Valley Line',
      hero: {
        src: 'assets/swansea-docks-1904.jpg',
        clipping: true,
        title: 'Swansea Docks Railway, 20 July 1904 — Public Domain (The Locomotive Magazine)',
        caption: 'The industrial Swansea docks & rail corridor where Warwickshire-born Railway Joiner Henry Morton raised his seven children in St Thomas.'
      },
      paragraphs: [
        'Official GRO civil birth indexes (<strong>Sep Q 1846, Atherstone Vol 16 Page 240, Mother: ATKINS</strong>) and the 11 October 1846 Polesworth parish register anchor <strong>Henry Morton</strong> — son of <strong>Henry Morton &amp; Sarah Atkins</strong> — to the North Warwickshire village of <strong>Polesworth</strong>.',
        'The historical timing is extraordinary: construction of the <strong>Trent Valley Railway</strong> (today the West Coast Main Line) directly through Polesworth began in November 1845. The <strong>London &amp; North Western Railway (LNWR)</strong> acquired the line in <strong>July 1846</strong> — the exact quarter Henry was born — and opened Polesworth station in September 1847 when he was one year old. While navvies cut the tracks past Polesworth in 1846–47, they uncovered the buried medieval ruins of St Leonard’s Chapel on Hoo Hill.',
        'Growing up alongside the booming LNWR mainline explains Henry’s lifetime trade recorded on the 1911 Census — <strong>Joiner (Railway Industry)</strong> — and how the LNWR’s Central Wales / Swansea Valley rail expansion carried a Warwickshire railway craftsman directly into <strong>St Thomas, Swansea</strong>.'
      ],
      gallery: [
        {
          src: 'assets/polesworth-abbey.jpg',
          title: 'Polesworth Abbey Church (St Editha)',
          caption: 'Where Henry Morton was christened on 11 October 1846. Photo: David Rogers (CC BY-SA 2.0).'
        },
        {
          src: 'assets/polesworth-railway.jpg',
          title: 'Trent Valley Railway at Polesworth',
          caption: 'The LNWR line through Henry’s boyhood village. Photo: Angella Streluk (CC BY-SA 2.0).'
        }
      ],
      people: ['henry_morton', 'henry_sarah'],
      links: []
    },
    {
      kicker: 'Polwarth, Berwickshire · Scottish Borders · c. 1853',
      tier: 'strong',
      tierLabel: 'GRO 11a/930 · KEY',
      title: 'The Great Surname Twist: Helen Virtue Key & “Polwarth on the Green”',
      hero: {
        src: 'assets/polwarth-thorn.jpg',
        title: 'The 300-Year-Old Polwarth Thorn, Berwickshire — Photo: Ewen Rennie (CC BY-SA 2.0)',
        caption: 'For over three centuries, newlyweds in Helen’s tiny 251-person village danced around the ancient thorn trees on Polwarth Green.'
      },
      paragraphs: [
        'Family expectations naturally assumed <strong>Morton</strong> was the Scottish branch — yet official GRO civil records delivered a classic genealogy plot twist: <strong>Morton</strong> came from the English Midlands, while <strong>Helen Virtue Key</strong> brought the genuine Scottish Borders heritage from tiny <strong>Polwarth, Berwickshire</strong> (population just 251 in 1861 — around fifty families total!).',
        'Son Gordon Llewellyn Morton’s 1891 Swansea GRO birth registration proved Helen’s legal maiden surname was <strong>KEY</strong> — meaning <strong>“Virtue”</strong> (which she passed down to daughter <strong>Elsie Virtue Morton</strong>) was her middle name, following the classic Scottish Borders custom of giving a child their mother’s maiden surname.',
        'Despite its tiny size, Polwarth is steeped in Scottish folklore: the 300-year wedding-dance tradition immortalized in Allan Ramsay’s song <em>“Polwarth on the Green”</em>; the daring 1684 rescue in which 12-year-old <strong>Lady Grizel Baillie</strong> crept nightly by lantern to smuggle food to her fugitive father hidden in the burial vault beneath Polwarth Kirk; and the local legend that Polwarth was technically the County Town of Berwickshire for a single night when the county charter coach stopped overnight. Best of all, Polwarth parish also had 2¼ miles of railway — hinting at how a Warwickshire Railway Joiner met a Scottish Borders bride.'
      ],
      quote: {
        source: 'Allan Ramsay’s Traditional Borders Song — “Polwarth on the Green”',
        text: '“At Polwarth on the Green, if you’ll meet me in the morn, where lads and lasses do convene, to dance around the thorn.”'
      },
      gallery: [
        {
          src: 'assets/grizel-baillie-lantern.jpg',
          title: 'Lady Grizel Baillie’s 1684 Lantern',
          caption: 'Preserved at the National Museum of Scotland — carried during the 1684 Polwarth Kirk vault escape. Photo: Kim Traynor (CC BY-SA 3.0).'
        }
      ],
      people: ['helen_morton', 'key_parents', 'gordon_ll'],
      links: []
    },
    {
      kicker: 'Swansea, Herefordshire & Cornwall · Rare Surname Trails',
      tier: 'moderate',
      tierLabel: 'One-Name & Archival Context',
      title: 'Skyrme (1310 → Swansea) & the Cornish Westron Artist Mystery',
      paragraphs: [
        '<strong>The Rare Skyrme Line:</strong> Great-grandmother <strong>Violet B. Skyrme</strong> (b. Q1 1922, Swansea, GRO 11a/2305) and her father <strong>Trevor R. Skyrme</strong> carry one of Britain’s rarest surnames, traced by the dedicated <em>Skyrme One-Name Study</em> from Lugwardine, Herefordshire (1310) through Pembrokeshire (1640s) directly into Swansea’s SA6 district.',
        '<strong>The Swansea Westron &amp; Falmouth Connection:</strong> On the paternal line, <strong>Arthur Alexander Westron</strong> (1885–1939, Cockett, Swansea) shares the ultra-rare <em>“Alexander Westron”</em> naming signature with Falmouth painter <strong>Richard Alexander Westron (1825–1872)</strong> of Cornwall — matching the historic 19th-century Cornish migration across the Bristol Channel into Swansea’s copper and shipping industries.'
      ],
      people: ['violet', 'trevor_skyrme', 'arthur', 'cornwall_westron', 'dayton'],
      links: [
        { label: 'Skyrme One-Name Study', url: 'https://www.skyrme.info/' },
        { label: 'Dayton Stuart Morton Swansea Notice', url: 'https://www.walesonline.co.uk/news/wales-news/swansea-death-notices-funeral-january-28469993' }
      ]
    }
  ]
};
