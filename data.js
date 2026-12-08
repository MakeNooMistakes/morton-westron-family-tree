/* ==========================================================================
   Morton & Westron — Verified Genealogy Dataset & Tree Geometry
   Privacy Mode Active: Zero living birth dates, addresses, or private data.
   ========================================================================== */

window.FAMILY_DATA = {
  generations: [
    { gen: 1, roman: 'GEN I',    title: 'Children',              era: 'Next Generation' },
    { gen: 2, roman: 'GEN II',   title: 'Present Anchor',        era: 'Living' },
    { gen: 3, roman: 'GEN III',  title: 'Parents',               era: 'Swansea' },
    { gen: 4, roman: 'GEN IV',   title: 'Grandparents',          era: '1925 – 2024' },
    { gen: 5, roman: 'GEN V',    title: 'Great-Grandparents',    era: '1884 – 1995' },
    { gen: 6, roman: 'GEN VI',   title: '2× Great-Grandparents', era: '1854 – 1987' },
    { gen: 7, roman: 'GEN VII',  title: '3× Great-Grandparents', era: '1825 – 1955' },
    { gen: 8, roman: 'GEN VIII', title: '4× Great-Grandparents', era: '1795 – 1877' },
    { gen: 9, roman: 'GEN IX',   title: '5× Great-Grandparents', era: 'c. 1771 – 1800s' }
  ],

  people: {
    louis_morton: {
      id: 'louis_morton',
      gen: 1,
      monogram: 'LM',
      relationship: 'Generation I · Son',
      name: 'Louis Morton',
      dates: 'Living',
      place: 'United Kingdom',
      footnote: 'Next Generation · Morton–Crompton',
      branch: 'self',
      tier: 'strong',
      tierLabel: 'Family Record',
      parents: ['james', 'siobhan_crompton'],
      spouse: null,
      children: [],
      summary: 'Son of James Morton and Siobhan Crompton, carrying forward the Morton, Westron, Davies, Isaac, Skyrme, Key, and Crompton family heritage into the ninth documented generation. Recorded under strict Privacy Mode with all living details withheld.',
      facts: [
        ['Status', 'Living (all private details withheld under Privacy Mode)'],
        ['Parents', 'James Morton & Siobhan Crompton (Living)'],
        ['Sibling', 'Poppy Morton (Living)'],
        ['Verification Note', 'Direct family report (modern UK child birth records are not published in open online civil indexes)']
      ],
      sources: ['Direct family report (James Morton)']
    },

    poppy_morton: {
      id: 'poppy_morton',
      gen: 1,
      monogram: 'PM',
      relationship: 'Generation I · Daughter',
      name: 'Poppy Morton',
      dates: 'Living',
      place: 'United Kingdom',
      footnote: 'Next Generation · Morton–Crompton',
      branch: 'self',
      tier: 'strong',
      tierLabel: 'Family Record',
      parents: ['james', 'siobhan_crompton'],
      spouse: null,
      children: [],
      summary: 'Daughter of James Morton and Siobhan Crompton, carrying forward the Morton, Westron, Davies, Isaac, Skyrme, Key, and Crompton family heritage into the ninth documented generation. Recorded under strict Privacy Mode with all living details withheld.',
      facts: [
        ['Status', 'Living (all private details withheld under Privacy Mode)'],
        ['Parents', 'James Morton & Siobhan Crompton (Living)'],
        ['Sibling', 'Louis Morton (Living)'],
        ['Verification Note', 'Direct family report (modern UK child birth records are not published in open online civil indexes)']
      ],
      sources: ['Direct family report (James Morton)']
    },

    james: {
      id: 'james',
      gen: 2,
      monogram: 'JM',
      relationship: 'Generation II · Direct Anchor',
      name: 'James Morton',
      aka: 'formerly Andrew James Westron',
      dates: 'Living',
      place: 'United Kingdom',
      footnote: '9 Generations · 1771–Present',
      branch: 'self',
      tier: 'strong',
      tierLabel: 'Verified',
      parents: ['andrew', 'jayne'],
      spouse: 'siobhan_crompton',
      children: ['louis_morton', 'poppy_morton'],
      summary: 'Direct research anchor uniting the Swansea & Pontardulais Morton, Skyrme, Westron, Bray, Ledster, Davies, Roberts, Isaac, Rees, and Roach lines with verified 18th–19th century origins in Talland & Falmouth (Cornwall), Liverpool, Leominster (Herefordshire), Polesworth (Warwickshire), Polwarth (Scottish Borders), and Pembrey (Carmarthenshire), alongside spouse Siobhan Crompton and children Louis and Poppy Morton.',
      facts: [
        ['Status', 'Living (exact birth date & address withheld under Privacy Mode)'],
        ['Spouse', 'Siobhan Crompton (Living)'],
        ['Children', 'Louis Morton & Poppy Morton (Living)'],
        ['Father', 'Andrew Westron (Living)'],
        ['Mother', 'Jayne Morton (Living)'],
        ['Archive Depth', '9 Documented Generations (back to c. 1771 Talland & 1795 Falmouth, Q4 1840 Burton upon Trent / Polesworth, and Q1 1844 Pembrey)']
      ],
      sources: ['Direct family report']
    },

    siobhan_crompton: {
      id: 'siobhan_crompton',
      gen: 2,
      monogram: 'SC',
      relationship: 'Generation II · Spouse',
      name: 'Siobhan Crompton',
      dates: 'Living',
      place: 'Swansea, Wales',
      footnote: 'Spouse of James Morton',
      branch: 'self',
      tier: 'strong',
      tierLabel: 'Family Record',
      parents: [],
      spouse: 'james',
      children: ['louis_morton', 'poppy_morton'],
      summary: 'Spouse of James Morton and mother of Louis Morton and Poppy Morton. Recorded under strict Privacy Mode with all living dates and private details withheld.',
      facts: [
        ['Status', 'Living (all private details withheld under Privacy Mode)'],
        ['Spouse', 'James Morton (Living)'],
        ['Children', 'Louis Morton & Poppy Morton (Living)'],
        ['Verification Note', 'Direct family report (modern UK living records are withheld from public online civil indexes)']
      ],
      sources: ['Direct family report (James Morton)']
    },

    andrew: {
      id: 'andrew',
      gen: 3,
      monogram: 'AW',
      relationship: 'Generation III · Father',
      name: 'Andrew Westron',
      dates: 'Living',
      place: 'Swansea, Wales',
      footnote: 'Paternal Westron–Bray Line',
      branch: 'paternal',
      tier: 'strong',
      tierLabel: 'Verified',
      parents: ['fred', 'betty'],
      spouse: 'jayne',
      children: ['james'],
      summary: 'Paternal father. Youngest of seven verified children of Frederick ("Fred") Westron and Betty Bray in Swansea, raised alongside siblings Gloria (Norway), Brian, Graham, Royston, and David A. Westron, and remembering infant sister Susan A. Westron (Q1 1951).',
      facts: [
        ['Status', 'Living (exact birth date & address withheld under Privacy Mode)'],
        ['Parents', 'Frederick ("Fred") Westron (1925–1983) & Betty Bray (m. Q1 1946 Cheltenham)'],
        ['Siblings (All 6 Verified)', 'Gloria (Norway), Brian, Susan A. (Q1 1951 infant loss), Graham, Royston, and David A. Westron']
      ],
      sources: ['Direct family confirmation', 'Verified GRO civil index convergence (living details withheld under Privacy Mode)']
    },

    gloria_westron: {
      id: 'gloria_westron',
      gen: 3,
      monogram: 'GW',
      relationship: 'Generation III · Paternal Aunt',
      name: 'Gloria Westron',
      dates: 'Living',
      place: 'Cornwall → Swansea → Norway',
      footnote: 'Eldest Sister · Norway',
      branch: 'paternal',
      tier: 'strong',
      tierLabel: 'Verified',
      parents: ['fred', 'betty'],
      spouse: null,
      children: [],
      summary: 'Eldest child of Frederick ("Fred") Westron and Betty Bray — registered in Cornwall shortly after her parents’ Q1 1946 Cheltenham wedding before the family settled back in Swansea — later making her home in Norway.',
      facts: [
        ['Status', 'Living / Private (exact birth date & private details withheld under Privacy Mode)'],
        ['Parents', 'Frederick ("Fred") Westron (1925–1983) & Betty Bray'],
        ['Siblings', 'Brian, Susan A. (Q1 1951), Graham, Royston, David A., and Andrew Westron']
      ],
      sources: ['Direct family report', 'Verified GRO civil index convergence (living details withheld under Privacy Mode)']
    },

    brian_westron: {
      id: 'brian_westron',
      gen: 3,
      monogram: 'BW',
      relationship: 'Generation III · Paternal Uncle',
      name: 'Brian Westron',
      dates: 'Living',
      place: 'Swansea Area, Wales',
      footnote: 'Brother of Andrew & Graham',
      branch: 'paternal',
      tier: 'strong',
      tierLabel: 'Verified',
      parents: ['fred', 'betty'],
      spouse: null,
      children: [],
      summary: 'Eldest son of Frederick ("Fred") Westron and Betty Bray, raised in the West Glamorgan / Swansea Westron family alongside siblings Gloria, Susan A. (1951), Graham, Royston, David A., and Andrew.',
      facts: [
        ['Status', 'Living / Private (exact birth date & private details withheld under Privacy Mode)'],
        ['Parents', 'Frederick ("Fred") Westron (1925–1983) & Betty Bray'],
        ['Siblings', 'Gloria (Norway), Susan A. (Q1 1951), Graham, Royston, David A., and Andrew Westron']
      ],
      sources: ['Verified GRO civil index convergence (living details withheld under Privacy Mode)']
    },

    susan_westron: {
      id: 'susan_westron',
      gen: 3,
      monogram: 'SW',
      relationship: 'Generation III · Paternal Aunt',
      name: 'Susan A. Westron',
      dates: 'Q1 1951 – Q1 1951',
      place: 'Swansea, Wales',
      footnote: 'GRO 8b/956 · 8b/1095',
      branch: 'paternal',
      tier: 'strong',
      tierLabel: 'Verified · 1951',
      parents: ['fred', 'betty'],
      spouse: null,
      children: [],
      summary: 'Daughter of Frederick ("Fred") Westron and Betty Bray, born in Swansea in Q1 1951 (GRO 8b/956, Mother: BRAY) and sadly passed away in infancy in the same quarter (GRO 8b/1095, aged 0) — a poignant parallel to infant uncle Christopher Stuart Morton (1968) on the maternal side.',
      facts: [
        ['GRO Birth Index', 'Mar Q 1951, Swansea · Vol 8b, Page 956 — WESTRON, SUSAN A · Mother: BRAY'],
        ['GRO Death Index', 'Mar Q 1951, Swansea · Vol 8b, Page 1095 — WESTRON, SUSAN A · Age: 0'],
        ['Parents', 'Frederick ("Fred") Westron (1925–1983) & Betty Bray (m. Q1 1946 Cheltenham)'],
        ['Siblings', 'Gloria, Brian, Graham, Royston, David A., and Andrew Westron']
      ],
      sources: ['FreeBMD / GRO Birth Index Mar 1951 (Swansea 8b/956, mmn BRAY)', 'FreeBMD / GRO Death Index Mar 1951 (Swansea 8b/1095, age 0)']
    },

    graham_westron: {
      id: 'graham_westron',
      gen: 3,
      monogram: 'GW',
      relationship: 'Generation III · Paternal Uncle',
      name: 'Graham Westron',
      dates: 'Living',
      place: 'Swansea, Wales',
      footnote: 'Confirmed Brother of Andrew',
      branch: 'paternal',
      tier: 'strong',
      tierLabel: 'Verified',
      parents: ['fred', 'betty'],
      spouse: null,
      children: [],
      summary: 'Confirmed son of Frederick ("Fred") Westron and Betty Bray in Swansea — verifying family memory that Andrew’s brother was named Graham.',
      facts: [
        ['Status', 'Living / Private (exact birth date & private details withheld under Privacy Mode)'],
        ['Parents', 'Frederick ("Fred") Westron (1925–1983) & Betty Bray'],
        ['Siblings', 'Gloria (Norway), Brian, Susan A. (Q1 1951), Royston, David A., and Andrew Westron']
      ],
      sources: ['Direct family confirmation (James Morton)', 'Verified GRO civil index convergence (living details withheld under Privacy Mode)']
    },

    royston_westron: {
      id: 'royston_westron',
      gen: 3,
      monogram: 'RW',
      relationship: 'Generation III · Paternal Uncle',
      name: 'Royston Westron',
      dates: 'Living',
      place: 'Swansea, Wales',
      footnote: 'Brother of Andrew & Graham',
      branch: 'paternal',
      tier: 'strong',
      tierLabel: 'Verified',
      parents: ['fred', 'betty'],
      spouse: null,
      children: [],
      summary: 'Son of Frederick ("Fred") Westron and Betty Bray in Swansea, brother of Gloria, Brian, Susan A. (1951), Graham, David A., and Andrew Westron.',
      facts: [
        ['Status', 'Living / Private (exact birth date & private details withheld under Privacy Mode)'],
        ['Parents', 'Frederick ("Fred") Westron (1925–1983) & Betty Bray'],
        ['Siblings', 'Gloria (Norway), Brian, Susan A. (Q1 1951), Graham, David A., and Andrew Westron']
      ],
      sources: ['Direct family report', 'Verified GRO civil index convergence (living details withheld under Privacy Mode)']
    },

    david_westron: {
      id: 'david_westron',
      gen: 3,
      monogram: 'DW',
      relationship: 'Generation III · Paternal Uncle',
      name: 'David A. Westron',
      dates: 'Deceased',
      place: 'Swansea, Wales',
      footnote: 'Brother of Andrew & Graham · Deceased',
      branch: 'paternal',
      tier: 'strong',
      tierLabel: 'Verified',
      parents: ['fred', 'betty'],
      spouse: null,
      children: [],
      summary: 'Son of Frederick ("Fred") Westron and Betty Bray in Swansea, brother of Gloria, Brian, Susan A. (1951), Graham, Royston, and Andrew Westron. Confirmed deceased by family report.',
      facts: [
        ['Status', 'Deceased (confirmed by direct family report; exact dates not yet linked to a public death certificate)'],
        ['Parents', 'Frederick ("Fred") Westron (1925–1983) & Betty Bray'],
        ['Siblings', 'Gloria (Norway), Brian, Susan A. (Q1 1951), Graham, Royston, and Andrew Westron']
      ],
      sources: ['Direct family confirmation (James Morton)', 'Verified GRO civil birth index convergence (MMN: Bray)']
    },

    jayne: {
      id: 'jayne',
      gen: 3,
      monogram: 'JM',
      relationship: 'Generation III · Mother',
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
      gen: 3,
      monogram: 'SM',
      relationship: 'Generation III · Maternal Uncle',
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
      gen: 3,
      monogram: 'CM',
      relationship: 'Generation III · Maternal Aunt',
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
      gen: 3,
      monogram: 'CM',
      relationship: 'Generation III · Maternal Uncle',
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
      gen: 4,
      monogram: 'FW',
      relationship: 'Generation IV · Paternal Grandfather',
      name: 'Frederick ("Fred") Westron',
      dates: '16 Feb 1925 – Q2 1983',
      place: 'Swansea, Wales',
      footnote: 'GRO b. 11a/1899 · m. 6a/913',
      branch: 'paternal',
      tier: 'strong',
      tierLabel: 'Verified',
      parents: ['arthur', 'annie'],
      spouse: 'betty',
      children: ['gloria_westron', 'brian_westron', 'susan_westron', 'graham_westron', 'royston_westron', 'david_westron', 'andrew'],
      summary: 'Born 16 February 1925 in Swansea (GRO Jun Q 1925 11a/1899, Mother: Ledster), youngest of six verified children of Arthur Alexander Westron and Annie Louisa Ledster. Married Betty Bray in Cheltenham in Q1 1946 (GRO 6a/913) before raising seven children in Swansea, passing away in Q2 1983 aged 58 (GRO 27/2485).',
      facts: [
        ['Exact Birth', '16 February 1925, Swansea (GRO Jun Q 1925, Vol 11a, Page 1899 — WESTRON, Fred · Mother: Ledster · exact DoB confirmed on 1983 Death Index)'],
        ['GRO Marriage Verified', 'Mar Q 1946, Cheltenham, Gloucestershire · Vol 6a, Page 913 — WESTRON, FRED ↔ BRAY, BETTY (full page verified)'],
        ['Exact Death', 'Jun Q 1983, Swansea (aged 58 · GRO Vol 27, Page 2485 — WESTRON, FREDERICK · DOB: 16FE1925)'],
        ['Parents', 'Arthur Alexander Westron (1886–1939) & Annie Louisa Ledster (1884–1955)'],
        ['Siblings (All 5 Verified)', 'Alice J. (Q4 1912 Llanelly, m. Hearn 1936), Ernest (Q3–Q4 1915 infant loss), Sidney (14 Sep 1916 – Q1 1993 Swansea, m. Seacombe 1938), Henry J. (Q4 1918 – Q1 1967 Swansea, age 48), and Beryl (Q2 1920 Swansea, m. Evans 1942)'],
        ['Children (All 7 Verified)', 'Gloria (Norway), Brian, Susan A. (Q1 1951 infant loss), Graham, Royston, David A., and Andrew Westron']
      ],
      sources: ['FreeBMD / GRO Birth Index Jun 1925 (Swansea 11a/1899, mmn Ledster)', 'FreeBMD / GRO Marriage Index Mar 1946 (Cheltenham 6a/913 — Fred Westron ↔ Betty Bray)', 'FreeBMD / GRO Death Index Jun 1983 (Swansea 27/2485, DOB 16 Feb 1925)', 'FamilySearch G84Y-V1H']
    },

    betty: {
      id: 'betty',
      gen: 4,
      monogram: 'BB',
      relationship: 'Generation IV · Paternal Grandmother',
      name: 'Betty Bray',
      aka: 'married Fred Westron (Q1 1946)',
      dates: 'm. Q1 1946 · Cheltenham → Swansea',
      place: 'Cornwall / Cheltenham → Swansea',
      footnote: 'GRO m. 6a/913 · Maiden Name BRAY',
      branch: 'paternal',
      tier: 'strong',
      tierLabel: 'Verified · BRAY',
      parents: [],
      spouse: 'fred',
      children: ['gloria_westron', 'brian_westron', 'susan_westron', 'graham_westron', 'royston_westron', 'david_westron', 'andrew'],
      summary: 'Legally registered as Betty Bray on her Q1 1946 Cheltenham marriage to Frederick ("Fred") Westron (GRO 6a/913) and across all seven verified Westron/Bray children — with eldest daughter Gloria registered in Redruth, Cornwall shortly after the wedding, pointing to Cornish Bray roots (a second Cornish chapter alongside Fred’s own Falmouth Westron ancestry!).',
      facts: [
        ['Verified Maiden Name', 'BRAY — proven by her Q1 1946 marriage (Cheltenham 6a/913) and all 7 children’s Mother’s Maiden Surname entries'],
        ['GRO Marriage Verified', 'Mar Q 1946, Cheltenham, Gloucestershire · Vol 6a, Page 913 — BRAY, BETTY ↔ WESTRON, FRED'],
        ['Cornish Clue', 'Eldest child Gloria was registered in Redruth, Cornwall shortly after the 1946 wedding (Redruth/Truro RD holds multiple 1923–29 Betty Bray births — ordering the £8 Cheltenham 6a/913 PDF unlocks Betty’s exact age and father’s name)'],
        ['Spouse', 'Frederick ("Fred") Westron (16 Feb 1925 – Q2 1983, Swansea)'],
        ['Children (All 7 Verified)', 'Gloria (Norway), Brian, Susan A. (Q1 1951 infant loss), Graham, Royston, David A., and Andrew Westron']
      ],
      sources: ['FreeBMD / GRO Marriage Index Mar 1946 (Cheltenham 6a/913, full page verified)', 'FreeBMD / GRO Birth Index Mar 1951 (Swansea 8b/956, mmn BRAY)', 'Direct family confirmation']
    },

    dayton: {
      id: 'dayton',
      gen: 4,
      monogram: 'DM',
      relationship: 'Generation IV · Maternal Grandfather',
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
      summary: 'Born in Swansea in the final quarter of 1947 — verified as the only child of Gordon James ("Jimmy") Morton and Violet B. Skyrme (sole Morton/Skyrme birth 1946–1970). Married Janet Carol Davies in Swansea in Q4 1967 (GRO 8B/1496) and passed away on 1 January 2024 aged 76; remembered at Ty-Hedd Chapel, Morriston.',
      facts: [
        ['GRO Birth Index', 'Dec Q 1947, Swansea · Vol 8b, Page 1020 · Mother: Skyrme (only child — sole Morton/Skyrme birth 1946–1970)'],
        ['GRO Marriage Index', 'Dec Q 1967, Swansea · Vol 8B, Page 1496 · Spouse: Janet C. Davies'],
        ['Death', '1 January 2024, Swansea (aged 76)'],
        ['Funeral', '18 January 2024, Ty-Hedd Chapel, Morriston, Swansea SA6 7QG'],
        ['Parents', 'Gordon James ("Jimmy") Morton (1920–1984) & Violet B. Skyrme (b. Q1 1922, Swansea)'],
        ['Spouse', 'Janet Carol ("Carol") Davies'],
        ['Children', 'Christopher Stuart Morton (Q2–Q3 1968), Jayne, Stuart, and Claire Morton']
      ],
      sources: ['GRO Birth Index Dec 1947 (Swansea 8b/1020)', 'GRO Marriage Index Dec 1967 (Swansea 8B/1496)', 'WalesOnline / Funeral-notices.co.uk (20 Jan 2024)']
    },

    carol: {
      id: 'carol',
      gen: 4,
      monogram: 'CD',
      relationship: 'Generation IV · Maternal Grandmother',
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
      gen: 4,
      monogram: 'AD',
      relationship: 'Generation IV · Maternal Great-Uncle',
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
      gen: 4,
      monogram: 'CD',
      relationship: 'Generation IV · Maternal Great-Uncle',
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
      gen: 4,
      monogram: 'BD',
      relationship: 'Generation IV · Maternal Great-Uncle',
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
      gen: 4,
      monogram: 'ED',
      relationship: 'Generation IV · Maternal Great-Aunt',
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
      gen: 5,
      monogram: 'AW',
      relationship: 'Generation V · Paternal Great-Grandfather',
      name: 'Arthur Alexander Westron',
      aka: 'reg. Arthur Alexander W. Davies (Q1 1886)',
      dates: 'Q1 1886 – Q1 1939',
      place: 'Liverpool → St Helens Ave & Cockett, Swansea',
      footnote: 'GRO b. 8b/581 · m. 11a/1859',
      branch: 'paternal',
      tier: 'strong',
      tierLabel: 'Verified · 1886',
      parents: ['richard_henry_westron', 'alice_jane_davies'],
      spouse: 'annie',
      children: ['fred', 'alice_westron', 'ernest_westron', 'sidney_westron', 'henry_j_westron', 'beryl_westron'],
      summary: 'Born in West Derby (Liverpool), Lancashire in Q1 1886 (GRO 8b/581 — registered as "Arthur Alexander W[estron] Davies" nine months before his Falmouth-born father Richard Henry Westron married Swansea-born Alice Jane Davies in West Derby 8b/581!). Raised in Swansea at 196 St Helens Ave (1891 Census) after his mother was widowed; married Annie Louisa Ledster on 1 August 1910 (Swansea 11a/1859), lived in Cockett & Llanelly, and passed away in Swansea in Q1 1939 (GRO 11a/1204).',
      facts: [
        ['GRO Birth Index', 'Mar Q 1886, West Derby (Liverpool), Lancashire · Vol 8b, Page 581 — DAVIES, ARTHUR ALEXANDER W[ESTRON] (exact match to 1891 Census: age 5, b. Liverpool!)'],
        ['1891 Census (FreeCEN)', 'RG12/4483, Fol 108, p. 42, Sched 274 — 196 St. Helens Ave., St Gabriels, Swansea: Arthur A. WESTRON, nephew, age 5, b. Liverpool, living with widowed mother Alice WESTRON (32, b. Swansea) & aunt Harriet DAVIES (35, b. Aberdare)'],
        ['GRO Marriage Verified', '1 August 1910 (GRO Sep Q 1910, Swansea · Vol 11a, Page 1859 — WESTRON, ARTHUR A ↔ LEDSTER, ANNIE L; full page verified)'],
        ['1911 Census', 'Cockett, Swansea (indexed "Arther Westron") with wife Annie Louisa'],
        ['GRO Death Index', 'Mar Q 1939, Swansea · Vol 11a, Page 1204 — WESTRON, ARTHUR A, Age: 55'],
        ['Parents', 'Richard Henry Westron (b. Q3 1858 Falmouth, Cornwall – bef. 1891) & Alice Jane Davies (b. c. 1859 Swansea · m. Q4 1886 West Derby 8b/581)'],
        ['6 Verified Children', 'Alice J. (1912 Llanelly), Ernest (1915 infant loss), Sidney (1916–1993), Henry J. (1918–1967), Beryl (1920), and Frederick ("Fred", 1925–1983)']
      ],
      history: '<strong>The Cornish Artist Bridge Solved!</strong> Arthur carried his grandfather <strong>Richard Alexander Westron</strong>’s distinctive middle name <em>Alexander</em> from Falmouth, Cornwall through Liverpool into Swansea — proving the Cornish origin theory with primary GRO and 1891 Census records.',
      sources: ['FreeBMD / GRO Birth Index Mar 1886 (W.Derby 8b/581)', '1891 Census (RG12/4483, Fol 108, p. 42 — 196 St Helens Ave, Swansea)', 'FreeBMD / GRO Marriage Index Sep 1910 (Swansea 11a/1859)', '1911 Census (Cockett, Swansea)', 'FreeBMD / GRO Death Index Mar 1939 (Swansea 11a/1204)']
    },

    annie: {
      id: 'annie',
      gen: 5,
      monogram: 'AL',
      relationship: 'Generation V · Paternal Great-Grandmother',
      name: 'Annie Louisa Ledster',
      dates: 'Q1 1884 – Q1 1955',
      place: 'Llangyfelach & Cockett, Swansea',
      footnote: 'GRO b. 11a/681 · d. 8b/903',
      branch: 'paternal',
      tier: 'strong',
      tierLabel: 'Verified · 1884',
      parents: ['john_ledster', 'elizabeth_lewis'],
      spouse: 'arthur',
      children: ['fred', 'alice_westron', 'ernest_westron', 'sidney_westron', 'henry_j_westron', 'beryl_westron'],
      summary: 'Born in Llangyfelach / Penderry (Swansea RD) in Q1 1884 (GRO 11a/681), bilingual Welsh/English daughter of London-born collier John Augustine Ledster and Swansea-born Elizabeth Lewis of Turnpike Road, Penderry. Married Arthur Alexander Westron on 1 August 1910 (Swansea 11a/1859), raised six children, and passed away in Swansea in Q1 1955 aged 71 (GRO 8b/903).',
      facts: [
        ['GRO Birth Index', 'Mar Q 1884, Swansea RD · Vol 11a, Page 681 — LEDSTER, ANNIE LOUISA'],
        ['1891 Census (FreeCEN)', 'RG12/4470, Fol 125, p. 21, Sched 116 — Turnpike Rd., Penderry / Llangyfelach, Swansea: Annie L. LEDSTER, dau, age 7, b. Llangyfelach, bilingual Welsh & English (same RG12/4470 piece as maternal Edward Isaac in Pontardulais!)'],
        ['GRO Marriage Verified', '1 August 1910 (GRO Sep Q 1910, Swansea · Vol 11a, Page 1859 — LEDSTER, ANNIE L ↔ WESTRON, ARTHUR A)'],
        ['GRO Death Index', 'Mar Q 1955, Swansea · Vol 8b, Page 903 — WESTRON, ANNIE L, Age: 71 (1955 − 71 = 1884 exact match)'],
        ['Parents', 'John Augustine Ledster (1854–1938, London → Leominster → Swansea) & Elizabeth Lewis (c. 1854–1930, Swansea · m. Q4 1873 Swansea 11a/1239)'],
        ['Verified Siblings', 'Rebecca (1874), Elizabeth (1876), Mary Hannah (1880 Kington/Leominster), Sarah Jane (1886), Frances (1888), Robert John (1891–1912), Thomas & John (1893), WWI soldier William Henry (1895–1955), Eunice Rosamond (1899), John Thomas (1899)']
      ],
      history: '<strong>Bilingual Swansea & Herefordshire Roots:</strong> On the 1891 Census, 7-year-old Annie Louisa spoke both Welsh and English at Turnpike Road, Penderry — while her younger brother <strong>William Henry Ledster (1895–1955)</strong> served as WWI soldier Pte. William Ledster (3rd Welsh) from Fforestfach.',
      sources: ['FreeBMD / GRO Birth Index Mar 1884 (Swansea 11a/681)', '1891 Census (RG12/4470, Fol 125, p. 21 — Turnpike Rd, Penderry)', 'FreeBMD / GRO Marriage Index Sep 1910 (Swansea 11a/1859)', 'FreeBMD / GRO Death Index Mar 1955 (Swansea 8b/903, age 71)']
    },

    gordon_jimmy: {
      id: 'gordon_jimmy',
      gen: 5,
      monogram: 'GM',
      relationship: 'Generation V · Maternal Great-Grandfather',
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
        ['Only Child', 'Dayton Stuart Morton (Q4 1947 – 1 Jan 2024, GRO Swansea 8b/1020 — sole Morton/Skyrme birth 1946–1970)'],
        ['Parents', 'Bdr. Gordon Llewellyn Morton (1891–1967) & Marjorie ("Margery") Newman (31 Mar 1891 – Q4 1974, aged 83)']
      ],
      history: '<strong>Both Maternal Great-Grandfathers in Burma:</strong> Alongside Carol’s father <strong>L/Bdr. Gareth Davies ("Dats")</strong>, Jimmy Morton also served in the brutal Burma Campaign during WWII — and like thousands of veterans of the “Forgotten Army,” kept what he witnessed locked away, telling family simply to <em>“leave it in the past where it belongs.”</em>',
      sources: ['GRO Birth Index Jun 1920 (Swansea 11a/2587)', 'GRO Death Index 1984 (Swansea 27/2268, DoB 19 Apr 1920)', '1921 Census (5 Miers St, Swansea)', '1939 England & Wales Register (7 Llwyn Derw, Swansea)', 'GRO Marriage Index Dec 1946 (8b/1577)', 'Direct family confirmation (Jayne Morton — WWII Burma)']
    },

    violet: {
      id: 'violet',
      gen: 5,
      monogram: 'VS',
      relationship: 'Generation V · Maternal Great-Grandmother',
      name: 'Violet B. Skyrme',
      dates: 'b. Q1 1922 · m. Q4 1946',
      place: 'Swansea, Glamorgan',
      footnote: 'GRO 11a/2305 · Rare Skyrme Line',
      branch: 'maternal',
      tier: 'strong',
      tierLabel: 'Verified · 1922',
      parents: ['trevor_skyrme', 'gladys_tucker'],
      spouse: 'gordon_jimmy',
      children: ['dayton'],
      summary: 'The only Violet B. Skyrme registered in England and Wales (GRO Swansea 11a/2305), eldest of three verified children of Trevor Rowland Skyrme (1897–1957) and Gladys May Tucker (1899–1987). Married Gordon James ("Jimmy") Morton in Swansea in Q4 1946 (GRO 8b/1577), welcoming only child Dayton Stuart Morton in Q4 1947 (8b/1020).',
      facts: [
        ['GRO Birth Index', 'Mar Q 1922, Swansea · Vol 11a, Page 2305 — SKYRME, VIOLET B · Mother: TUCKER (unique UK match)'],
        ['GRO Marriage', 'Dec Q 1946, Swansea · Vol 8b, Page 1577 — SKYRME, VIOLET B ↔ MORTON, GORDON J (aged ~24)'],
        ['Only Child', 'Dayton Stuart Morton (Q4 1947 – 1 Jan 2024, GRO Swansea 8b/1020 — sole Morton/Skyrme birth 1946–1970)'],
        ['Parents', 'Trevor Rowland Skyrme (Q2 1897 – Q4 1957, aged 60) & Gladys May Tucker (14 Aug 1899 – Q1 1987, aged 87; m. Q3 1920 Swansea 11a/2732)'],
        ['Verified Brothers (2)', 'Kenneth Skyrme (Jun Q 1924 Swansea 11a/2007) & Merchant Navy Seaman Richard R. Skyrme (b. 16 May 1926, Swansea 11a/1860 — TNA BT 372 Seaman’s Pouch R505254 / C8320048)'],
        ['Grandparents', 'Thomas R[owland] Skyrme (c. 1861 – Q3 1914, aged 53) & Margaretta ("Margretta") Perkins (Q1 1863 – Q4 1955, aged 92; m. Q3 1894 Swansea 11a/1252a)']
      ],
      links: [
        { label: 'Skyrme One-Name Study', url: 'https://www.skyrme.info/' },
        { label: 'Brother Richard R. Skyrme — TNA Merchant Navy (C8320048)', url: 'https://discovery.nationalarchives.gov.uk/details/r/C8320048' }
      ],
      history: '<strong>The Rare Skyrme Line & Merchant Navy Brother:</strong> One of Britain’s rarest surnames — tracked by the <a href="https://www.skyrme.info/" target="_blank" rel="noopener">Skyrme One-Name Study</a> from Lugwardine, Herefordshire (1310) through Pembrokeshire (1640s) into Swansea — Violet’s younger brother <strong>Richard R. Skyrme (b. 16 May 1926)</strong> served in the British Merchant Navy (Seaman’s Pouch <code>R505254</code>, TNA <code>BT 372 / C8320048</code>).',
      sources: ['GRO Birth Index Mar 1922 (Swansea 11a/2305, mmn TUCKER)', 'GRO Marriage Index Dec 1946 (Swansea 8b/1577)', 'GRO Birth Indexes 1924–26 (Swansea 11a/2007 Kenneth & 11a/1860 Richard R.)', 'TNA Discovery BT 372 (C8320048 — R505254 Richard R. Skyrme)', 'Skyrme One-Name Study (skyrme.info)']
    },

    gareth_davies: {
      id: 'gareth_davies',
      gen: 5,
      monogram: 'GD',
      relationship: 'Generation V · Maternal Great-Grandfather',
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
      gen: 5,
      monogram: 'RI',
      relationship: 'Generation V · Maternal Great-Grandmother',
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

    richard_henry_westron: {
      id: 'richard_henry_westron',
      gen: 6,
      monogram: 'RW',
      relationship: 'Generation VI · Paternal 2× Great-Grandfather',
      name: 'Richard Henry Westron',
      dates: 'Jul 1858 – 26 Nov 1887',
      place: 'Falmouth → Liverpool → Newfoundland',
      footnote: 'GRO b. 5c/209 · m. 8b/581 · d. 1887 Canada',
      branch: 'paternal',
      tier: 'strong',
      tierLabel: 'Verified · 1858',
      parents: ['richard_alex_westron', 'mary_ann_burton'],
      spouse: 'alice_jane_davies',
      children: ['arthur', 'lionel_ernest_westron'],
      summary: 'Born in Falmouth, Cornwall in July 1858 (GRO Sep Q 1858 5c/209), eldest son of Falmouth artist & steamer steward Richard Alexander Westron and Mary Ann Burton — THE missing bridge proving the Cornish Westron ancestry! Moved to Liverpool (West Derby), where he married Swansea-born Alice Jane Davies on 9 December 1886 at Edge Hill, Lancashire (GRO 8b/581) shortly after the birth of son Arthur Alexander W[estron] Davies (8b/581). Tragically passed away at sea/abroad on 26 November 1887 in Newfoundland & Labrador, Canada aged just 29 (FamilySearch MV37-LWT) — prompting widowed Alice to return home to Swansea with young Arthur.',
      facts: [
        ['GRO Birth Index', 'July 1858 (GRO Sep Q 1858), Falmouth, Cornwall · Vol 5c, Page 209 — WESTRON, RICHARD HENRY'],
        ['GRO Marriage Verified', '9 December 1886, Edge Hill, West Derby (Liverpool), Lancashire · Vol 8b, Page 581 — WESTRON, RICHARD HENRY ↔ DAVIES, ALICE JANE (full page verified)'],
        ['Death Verified', '26 November 1887, Newfoundland and Labrador, Canada (aged 29 · FamilySearch MV37-LWT) — continuing the family’s Atlantic maritime ties'],
        ['Parents', 'Richard Alexander Westron (1825–1872, Artist & Mariner, Falmouth) & Mary Ann Burton (1833–1920, Falmouth → Winthrop, Massachusetts)'],
        ['5 Verified Siblings', 'Mary Jane (1860–1951, m. Homer in Boston MA), Thomas John Burton (b. 1863 Falmouth), Bessie Burton (b. 1867, m. Pendleton in MA), Helen Turner (1870–1904, m. Stowell in MA), and Henrietta Nicholls (chr. 1873 Liverpool)'],
        ['Known Children', 'Arthur Alexander Westron (1885/86 West Derby 8b/581 – Q1 1939 Swansea) & Lionel Ernest Westron (Q1–Q2 1890 Swansea 11a/854 & 11a/471, infant loss)']
      ],
      history: '<strong>The Rhyming `8b/581` Bridge & Transatlantic Tragedy:</strong> Son Arthur was registered in West Derby as <em>Arthur Alexander W. Davies</em> in Q1 1886 (<code>8b/581</code>); months later Richard Henry married Alice Jane Davies at Edge Hill on <strong>9 December 1886</strong> (<code>8b/581</code>). Just eleven months later, on <strong>26 November 1887</strong>, Richard died in <strong>Newfoundland, Canada</strong> at age 29 — sending widowed Alice back to her hometown Swansea, where the Welsh Westron line took root while his mother and three sisters emigrated to Boston, Massachusetts!',
      sources: ['FreeBMD / GRO Birth Index Sep 1858 (Falmouth 5c/209)', 'FreeBMD / GRO Marriage Index Dec 1886 (W.Derby 8b/581, full page verified)', 'FamilySearch MV37-LWT (m. 9 Dec 1886 Edge Hill; d. 26 Nov 1887 Newfoundland, Canada)', '1891 Census (RG12/4483, Fol 108, p. 42 — widow Alice & son Arthur A.)']
    },

    alice_jane_davies: {
      id: 'alice_jane_davies',
      gen: 6,
      monogram: 'AD',
      relationship: 'Generation VI · Paternal 2× Great-Grandmother',
      name: 'Alice Jane Davies',
      aka: 'married Richard Henry Westron (9 Dec 1886)',
      dates: '1858 – 1901',
      place: 'Swansea → Liverpool → 196 St Helens Ave',
      footnote: '1891 RG12/4483 · m. 8b/581',
      branch: 'paternal',
      tier: 'strong',
      tierLabel: 'Verified · 1886',
      parents: [],
      spouse: 'richard_henry_westron',
      children: ['arthur', 'lionel_ernest_westron'],
      summary: 'Born in Swansea in 1858 (sister of Aberdare-born Harriet Davies). Welcomed son Arthur Alexander in Liverpool and married Falmouth-born Richard Henry Westron on 9 December 1886 at Edge Hill, Lancashire (GRO 8b/581). Widowed when Richard died in Newfoundland in November 1887, she returned home to 196 St Helens Avenue, Swansea (1891 Census RG12/4483), remarried in Swansea in Q4 1900 (GRO 11a/1704), and passed away in 1901.',
      facts: [
        ['Lifespan', '1858, Swansea, Glamorgan – 1901 (aged ~42–43 · FamilySearch MV37-LWT; aged 32 on 1891 Census)'],
        ['GRO Marriage Verified', '9 December 1886, Edge Hill, West Derby (Liverpool) · Vol 8b, Page 581 — DAVIES, ALICE JANE ↔ WESTRON, RICHARD HENRY'],
        ['1891 Census (FreeCEN)', 'RG12/4483, Fol 108, p. 42, Sched 274 — 196 St. Helens Ave., St Gabriels, Swansea: Alice WESTRON, Sister, Widow, age 32, b. Swansea, with son Arthur A. WESTRON (5, b. Liverpool) in sister Harriet DAVIES’s household'],
        ['Remarriage', 'Dec Q 1900, Swansea · Vol 11a, Page 1704 — WESTRON, ALICE JANE (with William Henry Brown or William Edwards)'],
        ['Children', 'Arthur Alexander Westron (1885/86 – Q1 1939) & Lionel Ernest Westron (Q1–Q2 1890, Swansea)']
      ],
      sources: ['FreeBMD / GRO Marriage Index Dec 1886 (W.Derby 8b/581)', 'FamilySearch MV37-LWT (1858–1901)', '1891 Census (RG12/4483, Fol 108, p. 42 — 196 St Helens Ave, Swansea)', 'FreeBMD / GRO Marriage Index Dec 1900 (Swansea 11a/1704)']
    },

    john_ledster: {
      id: 'john_ledster',
      gen: 6,
      monogram: 'JL',
      relationship: 'Generation VI · Paternal 2× Great-Grandfather',
      name: 'John Augustine Ledster',
      dates: 'Q1 1854 – Q2 1938',
      place: 'Paddington, London → Leominster → Swansea',
      footnote: 'GRO b. 1a/46 · Collier · Age 83',
      branch: 'paternal',
      tier: 'strong',
      tierLabel: 'Verified · 1854',
      parents: ['robert_ledster', 'rebecca_ledster'],
      spouse: 'elizabeth_lewis',
      children: ['annie', 'rebecca_ledster_1874', 'elizabeth_ledster_1876', 'mary_hannah_ledster', 'sarah_jane_ledster', 'frances_ledster', 'robert_john_ledster', 'thomas_ledster_1893', 'william_henry_ledster', 'eunice_rosamond_ledster', 'john_thomas_ledster'],
      summary: 'Born in Paddington / Kensington (London) in Q1 1854 (GRO 1a/46 — unique John Augustine Ledster in England & Wales!) to Leominster-born Robert Ledster and London-born Rebecca. Migrated to Swansea as a Collier, marrying Swansea-born Elizabeth Lewis in Q4 1873 (GRO 11a/1239), raising a large family at Turnpike Road, Penderry / Llangyfelach (1891 Census RG12/4470), and living to age 83 (d. Q2 1938 Swansea 11a/975).',
      facts: [
        ['GRO Birth Index', 'Mar Q 1854, Kensington RD (covering Paddington, London) · Vol 1a, Page 46 — LEDSTER, JOHN AUGUSTINE (matches 1891 Census: age 37, b. London City!)'],
        ['GRO Marriage Verified', 'Dec Q 1873, Swansea · Vol 11a, Page 1239 — LEDSTER, JOHN ↔ LEWIS, ELIZABETH (sole Elizabeth on verified 2-couple page!)'],
        ['1891 Census (FreeCEN)', 'RG12/4470, Fol 125, p. 21, Sched 116 — Turnpike Rd., Penderry / Llangyfelach, Swansea: John LEDSTER, Head, 37, Collier, b. London (City), with wife Elizabeth (37, b. Swansea, bilingual) and 7 children'],
        ['GRO Death Index', 'Jun Q 1938, Swansea · Vol 11a, Page 975 — LEDSTER, JOHN A, Age: 83 (1938 − 83 = 1854/55 exact match)'],
        ['Parents', 'Robert Ledster (c. 1829–1888, Leominster, Herefordshire) & Rebecca (c. 1825–1897, Paddington, London → Swansea)'],
        ['Children (11+ GRO Verified)', 'Rebecca (1874), Elizabeth (1876), Mary Hannah (1880 Kington/Leominster), Annie Louisa (1884–1955), Sarah Jane (1886), Frances (1888), Robert John (1891–1912), Thomas & John (1893), William Henry (1895–1955, WWI 3rd Welsh), Eunice Rosamond (1899), John Thomas (1899)']
      ],
      history: '<strong>The Leominster & Paddington Trail:</strong> John named his eldest daughter <em>Rebecca</em> (for his Paddington-born mother), daughter <em>Annie Louisa</em> (for his Leominster sister Louisa), and son <em>Robert John</em> (for his Leominster father Robert) — and even returned briefly to Herefordshire around 1880 when daughter Mary Hannah was born!',
      sources: ['FreeBMD / GRO Birth Index Mar 1854 (Kensington 1a/46)', 'FreeBMD / GRO Marriage Index Dec 1873 (Swansea 11a/1239, full page verified)', '1891 Census (RG12/4470, Fol 125, p. 21 — Turnpike Rd, Penderry)', 'FreeBMD / GRO Death Index Jun 1938 (Swansea 11a/975, age 83)']
    },

    elizabeth_lewis: {
      id: 'elizabeth_lewis',
      gen: 6,
      monogram: 'EL',
      relationship: 'Generation VI · Paternal 2× Great-Grandmother',
      name: 'Elizabeth Lewis',
      aka: 'married John Augustine Ledster (Q4 1873)',
      dates: 'c. 1854 – Q4 1930',
      place: 'Swansea & Penderry, Glamorgan',
      footnote: 'GRO m. 11a/1239 · d. 11a/931',
      branch: 'paternal',
      tier: 'strong',
      tierLabel: 'Verified · 1873',
      parents: [],
      spouse: 'john_ledster',
      children: ['annie', 'rebecca_ledster_1874', 'elizabeth_ledster_1876', 'mary_hannah_ledster', 'sarah_jane_ledster', 'frances_ledster', 'robert_john_ledster', 'thomas_ledster_1893', 'william_henry_ledster', 'eunice_rosamond_ledster', 'john_thomas_ledster'],
      summary: 'Swansea-born bilingual Welsh/English speaker who married London-born collier John Augustine Ledster in Swansea in Q4 1873 (GRO 11a/1239 — sole Elizabeth on the verified 2-couple page). Raised eleven documented children at Turnpike Road, Penderry / Llangyfelach and passed away in Swansea in Q4 1930 aged 74 (GRO 11a/931).',
      facts: [
        ['Verified Maiden Name', 'LEWIS — proven via full-page verification of Dec Q 1873 Swansea 11a/1239 (only Elizabeth on page)'],
        ['1891 Census (FreeCEN)', 'RG12/4470, Fol 125, p. 21 — Turnpike Rd., Penderry, Swansea: Elizabeth LEDSTER, Wife, 37, b. Swansea, bilingual Welsh & English'],
        ['GRO Death Index', 'Dec Q 1930, Swansea · Vol 11a, Page 931 — LEDSTER, ELIZABETH, Age: 74'],
        ['Spouse', 'John Augustine Ledster (Q1 1854 London – Q2 1938 Swansea, aged 83)'],
        ['Notable Children', 'Annie Louisa Ledster (1884–1955) & WWI soldier Pte. William Henry Ledster (1895–1955, 3rd Welsh)']
      ],
      sources: ['FreeBMD / GRO Marriage Index Dec 1873 (Swansea 11a/1239, full page verified)', '1891 Census (RG12/4470, Fol 125, p. 21)', 'FreeBMD / GRO Death Index Dec 1930 (Swansea 11a/931, age 74)']
    },

    richard_alex_westron: {
      id: 'richard_alex_westron',
      gen: 7,
      monogram: 'RW',
      relationship: 'Generation VII · Paternal 3× Great-Grandfather',
      name: 'Richard Alexander Westron',
      dates: '26 Oct 1825 – 26 Nov 1872',
      place: 'Falmouth, Cornwall → Liverpool',
      footnote: 'Falmouth Artist & Mariner · m. 20 Nov 1856',
      branch: 'paternal',
      tier: 'strong',
      tierLabel: 'Verified · Artist',
      parents: ['cornwall_westron'],
      spouse: 'mary_ann_burton',
      children: ['richard_henry_westron', 'mary_jane_westron', 'thomas_john_burton_westron', 'bessie_burton_westron', 'helen_turner_westron', 'henrietta_nicholls_westron'],
      summary: 'Born 26 October 1825 and baptized 24 November 1825 at King Charles the Martyr, Falmouth, Cornwall (Cornwall OPC Film 5750458) to cooper Richard Westron and Susanna Turner. Documented in the Cornwall Artists Index and 1851 Census as an unmarried "Artist" (age 25, Downing’s Yard, Falmouth — HO107/1911). Married Mary Ann Burton (daughter of hawker Henry Burton) on 20 November 1856 at Helston (occupation: Mariner; Film 1595566), served as Steward aboard the 150-ton steamer "Sir Walter Raleigh" (1861 Shipping Census), and moved to Kirkdale / West Derby, Liverpool before dying on 26 November 1872 aged 47.',
      facts: [
        ['Exact Parish Birth & Baptism', 'Born 26 October 1825 · Baptized 24 November 1825, King Charles the Martyr, Falmouth (Cornwall OPC Film 5750458 Exeter BTs & FreeREG line 2481 · son of Richard Westron, Cooper, & Susanna)'],
        ['1851 Census (FreeCEN)', 'HO107/1911, Fol 225, p. 26, Sched 102 — Downing’s Yard, Falmouth: Richard WESTRON, Son, Unm, 25, Artist, b. Falmouth'],
        ['Parish Marriage Verified', '20 November 1856, Helston, Cornwall (Cornwall OPC Film 1595566 & GRO Dec Q 1856 5c/389) — Richard Alexander WESTRON (Mariner, s/o Richard Westron, Cooper) ↔ Mary Ann BURTON (d/o Henry Burton, Hawker); Witnesses: Rich Westron, Eliza Jane Westron'],
        ['1861 Shipping Census (Full Roster)', 'RG9/4492, British Ships in Home Ports, Plymouth — 150-ton coastal/foreign steamer "Sir Walter Raleigh": Richard WESTRON, Crew, Married, age 35, Steward, b. Falmouth (under Master Richard Libby & Seaman Richard Uren)'],
        ['Death', '26 November 1872 (aged 47 · FamilySearch LVMJ-BCV; six months before youngest daughter Henrietta was christened in Kirkdale, Liverpool)'],
        ['6 Verified Children (Cornwall & Liverpool)', 'Richard Henry (1858–1887, d. Newfoundland), Mary Jane (1860–1951, Winthrop MA), Thomas John Burton (1863), Bessie Burton (1867, Winthrop/Somerville MA), Helen Turner (1870–1904, Essex MA), and Henrietta Nicholls (chr. 5 Jun 1873 Kirkdale, Liverpool)'],
        ['Parents', 'Richard Westron (10 May 1795 – 24 Apr 1872, Cooper, Falmouth) & Susanna Turner (1799 – 4 Mar 1877, Talland, Cornwall)']
      ],
      links: [
        { label: 'Cornwall Artists Index Profile', url: 'https://cornwallartists.org/cornwall-artists/richard-westron' }
      ],
      history: '<strong>From Young Cornish Artist to Steamer Steward & Liverpool Mariner:</strong> Listed as an unmarried 25-year-old <em>Artist</em> in Falmouth in 1851 (earning his spot in the <em>Cornwall Artists Index</em>), by his <strong>20 November 1856</strong> Helston wedding he was already recorded as a <strong>Mariner</strong>, and by April 1861 served as <strong>Steward</strong> aboard the 150-ton steamer <em>Sir Walter Raleigh</em> at Plymouth before moving to Liverpool (Kirkdale / West Derby). After his untimely death in November 1872 aged 47, eldest son Richard Henry founded the Welsh Westron line in Swansea while widow Mary Ann and three daughters emigrated to <strong>Boston & Winthrop, Massachusetts</strong>!',
      sources: ['Cornwall OPC / Exeter BTs (Film 5750458 — b. 26 Oct 1825, bap. 24 Nov 1825 Falmouth)', '1851 Census (HO107/1911, Fol 225, p. 26 — Downing’s Yard, Falmouth)', 'Cornwall OPC Marriage (Film 1595566 — 20 Nov 1856 Helston) & GRO Dec 1856 5c/389', '1861 Shipping Census (RG9/4492 — Sir Walter Raleigh, Plymouth, Steward)', 'FamilySearch LVMJ-BCV']
    },

    mary_ann_burton: {
      id: 'mary_ann_burton',
      gen: 7,
      monogram: 'MB',
      relationship: 'Generation VII · Paternal 3× Great-Grandmother',
      name: 'Mary Ann Burton',
      aka: 'married Richard Alexander Westron (20 Nov 1856)',
      dates: '1833 – 18 Apr 1920',
      place: 'Falmouth → Liverpool → Winthrop, MA, USA',
      footnote: 'd/o Henry Burton · Buried Winthrop, MA',
      branch: 'paternal',
      tier: 'strong',
      tierLabel: 'Verified · USA',
      parents: ['henry_burton'],
      spouse: 'richard_alex_westron',
      children: ['richard_henry_westron', 'mary_jane_westron', 'thomas_john_burton_westron', 'bessie_burton_westron', 'helen_turner_westron', 'henrietta_nicholls_westron'],
      summary: 'Born in Falmouth, Cornwall in 1833 (FamilySearch M12S-QWJ), daughter of Cornish hawker Henry Burton (proven by her 20 November 1856 Helston marriage register, Film 1595566). Married Falmouth artist & mariner Richard Alexander Westron in Helston (GRO 5c/389) and moved with him from Cornwall to Kirkdale / West Derby, Liverpool. After Richard died in November 1872 aged 47, Mary Ann emigrated to Massachusetts alongside daughters Mary Jane (Homer), Bessie Burton (Pendleton), and Helen Turner (Stowell) — living to age ~87 and resting in Winthrop Cemetery, Suffolk County, Massachusetts (d. 18 April 1920)!',
      facts: [
        ['Exact Lifespan', '1833, Falmouth, Cornwall – 18 April 1920, Massachusetts, USA (aged ~87 · buried Winthrop Cemetery, Suffolk, MA · FamilySearch M12S-QWJ)'],
        ['Parish Father Verified (Gen VIII)', 'Henry Burton, Hawker (recorded directly on 20 Nov 1856 Helston parish marriage register, Cornwall OPC Film 1595566!)'],
        ['Parish & GRO Marriage Verified', '20 November 1856, Helston, Cornwall (Banns called 26 Oct, 2 Nov, 9 Nov 1856 · Film 1595566 & GRO Dec Q 1856 5c/389) — BURTON, MARY ANN ↔ WESTRON, RICHARD ALEXANDER'],
        ['Maiden Name Proof', 'Children registered as Thomas John BURTON Westron (1863 Falmouth 5c/218) and Bessie BURTON Westron (1867 Penzance 5c/345)'],
        ['6 Verified Children', 'Richard Henry (1858–1887), Mary Jane (1860–1951 MA), Thomas John Burton (1863), Bessie Burton (1867 MA), Helen Turner (1870–1904 MA), and Henrietta Nicholls (chr. 1873 Liverpool)']
      ],
      history: '<strong>The Transatlantic Emigration to Winthrop, Massachusetts:</strong> While eldest son Richard Henry carried the Westron name into Swansea, widowed Mary Ann Burton crossed the Atlantic with her daughters Mary Jane, Bessie, and Helen — founding a thriving American branch in Boston, Winthrop, and Somerville, Massachusetts!',
      sources: ['Cornwall OPC Marriage (Film 1595566 — 20 Nov 1856 Helston, father Henry Burton) & GRO Dec 1856 5c/389', 'FreeBMD / GRO Birth Indexes 1858–1873 (Falmouth, Penzance, W.Derby)', 'FamilySearch M12S-QWJ (Mary Ann Burton 1833–18 Apr 1920, Winthrop Cemetery, MA)']
    },

    henry_burton: {
      id: 'henry_burton',
      gen: 8,
      monogram: 'HB',
      relationship: 'Generation VIII · Paternal 4× Great-Grandfather',
      name: 'Henry Burton',
      dates: 'fl. 1833 – 1856',
      place: 'Helston & Falmouth, Cornwall',
      footnote: 'Hawker · Father of Mary Ann Burton',
      branch: 'paternal',
      tier: 'strong',
      tierLabel: 'Parish · 1856',
      parents: [],
      spouse: null,
      children: ['mary_ann_burton'],
      summary: 'Cornish hawker (travelling trader) unlocked directly from the 20 November 1856 Helston parish marriage register (Cornwall OPC Film 1595566), where he is named as father of bride Mary Ann Burton (1833–1920, later buried in Winthrop, Massachusetts) upon her marriage to Falmouth mariner Richard Alexander Westron.',
      facts: [
        ['Parish Marriage Record', '20 November 1856, Helston, Cornwall (Cornwall OPC Film 1595566): Mary Ann BURTON, full age, spinster, res. Helston · Father: Henry BURTON, Hawker'],
        ['Daughter', 'Mary Ann Burton (1833 Falmouth – 18 Apr 1920 Winthrop, Massachusetts, USA · m. Richard Alexander Westron)']
      ],
      sources: ['Cornwall OPC Parish Marriage Register (Helston, 20 Nov 1856, Film 1595566)']
    },

    robert_ledster: {
      id: 'robert_ledster',
      gen: 7,
      monogram: 'RL',
      relationship: 'Generation VII · Paternal 3× Great-Grandfather',
      name: 'Robert Ledster',
      dates: 'c. 1829 – Q4 1888',
      place: '113 Bridge St, Leominster, Herefordshire',
      footnote: '1871 RG10/2715 · GRO d. 6a/319',
      branch: 'paternal',
      tier: 'strong',
      tierLabel: 'Verified · 1829',
      parents: [],
      spouse: 'rebecca_ledster',
      children: ['john_ledster', 'william_robert_ledster', 'elizabeth_rebecca_ledster', 'louisa_ledster', 'thomas_henry_ledster'],
      summary: 'Born in Leominster, Herefordshire around 1829/30 (the historic Herefordshire hub of the ultra-rare Ledster surname). Spent time in West London around 1853–54 with Paddington-born wife Rebecca — where eldest son John Augustine Ledster was born — before returning to 113 Bridge Street, Leominster as a Labourer (1871 Census RG10/2715). Remarkably, his younger Leominster brother John Ledster (b. c. 1837, 102 South St) also married a West London wife (Sarah, b. Notting Hill)! Passed away in Leominster in Q4 1888 aged 59 (GRO 6a/319).',
      facts: [
        ['1871 Census (FreeCEN)', 'RG10/2715, Fol 41, p. 8, Sched 50 — 113 Bridge Street, Leominster, Herefordshire: Robert LEDSTER, Head, 41, Labourer, b. Leominster, with wife Rebecca (42, b. Paddington, London) & children Robert Wm (15), Elizabeth (11), Louisa (9), Thomas (7)'],
        ['Verified Brother (1871 RG10/2714)', 'John Ledster (b. c. 1837 Leominster, Labourer at 102 South Street, Leominster) & wife Sarah (b. c. 1833 Notting Hill, London) with niece Fanny (13, b. Leominster) — BOTH Leominster Ledster brothers married West London wives!'],
        ['GRO Death Index', 'Dec Q 1888, Leominster, Herefordshire · Vol 6a, Page 319 — LEDSTER, ROBERT, Age: 59 (1888 − 59 = 1829 exact match)'],
        ['Spouse', 'Rebecca (b. c. 1825–29 Paddington, London · d. Q2 1897 Swansea 11a/483, aged 72)'],
        ['Children', 'John Augustine (Q1 1854 Kensington/Paddington 1a/46 – 1938 Swansea), William Robert (1856–1938 Leominster), Elizabeth Rebecca (1860), Louise (1862), Thomas Henry (1865)']
      ],
      sources: ['1871 Census (RG10/2715, Fol 41, p. 8 — 113 Bridge St, Leominster)', '1871 Census (RG10/2714 — 102 South St, Leominster: brother John & Sarah Ledster)', 'FreeBMD / GRO Birth Index Mar 1854 (Kensington 1a/46)', 'FreeBMD / GRO Death Index Dec 1888 (Leominster 6a/319, age 59)']
    },

    rebecca_ledster: {
      id: 'rebecca_ledster',
      gen: 7,
      monogram: 'RL',
      relationship: 'Generation VII · Paternal 3× Great-Grandmother',
      name: 'Rebecca [Ledster]',
      dates: 'c. 1825/29 – Q2 1897',
      place: 'Paddington, London → Leominster → Swansea',
      footnote: '1871 RG10/2715 · GRO d. 11a/483',
      branch: 'paternal',
      tier: 'strong',
      tierLabel: 'Verified · 1897',
      parents: [],
      spouse: 'robert_ledster',
      children: ['john_ledster', 'william_robert_ledster', 'elizabeth_rebecca_ledster', 'louisa_ledster', 'thomas_henry_ledster'],
      summary: 'Born in Paddington, London (City) around 1825–29 — alongside sister-in-law Sarah Ledster (born nearby in Notting Hill, London, wife of Robert’s brother John at 102 South St, Leominster!). Raised her family with Leominster labourer Robert Ledster (113 Bridge St, 1871) and, after Robert’s death in 1888, moved to Swansea to be near eldest son John Augustine Ledster, passing away in Swansea in Q2 1897 aged 72 (GRO 11a/483)!',
      facts: [
        ['1871 Census (FreeCEN)', 'RG10/2715, Fol 41, p. 8 — 113 Bridge St, Leominster: Rebecca LEDSTER, Wife, 42, b. London (City), Paddington'],
        ['West London Family Pattern', 'Brother-in-law John Ledster (102 South St, Leominster, RG10/2714) also married a West London bride (Sarah, b. c. 1833 Notting Hill) — pointing to a shared Leominster ↔ Paddington/Kensington work migration in the early 1850s!'],
        ['GRO Death Index', 'Jun Q 1897, Swansea · Vol 11a, Page 483 — LEDSTER, REBECCA, Age: 72 (moved to Swansea after husband Robert died in Leominster in 1888!)'],
        ['Legacy in Names', 'Son John Augustine Ledster named his own eldest daughter Rebecca (b. Q3 1874 Swansea 11a/686) directly after her'],
        ['Next Jump', 'Ordering John Augustine Ledster’s £8 GRO birth PDF (Mar 1854 Kensington 1a/46) reveals Rebecca’s exact maiden surname!']
      ],
      sources: ['1871 Census (RG10/2715, Fol 41, p. 8 — 113 Bridge St, Leominster)', '1871 Census (RG10/2714 — 102 South St, Leominster)', 'FreeBMD / GRO Death Index Jun 1897 (Swansea 11a/483, age 72)']
    },

    cornwall_westron: {
      id: 'cornwall_westron',
      gen: 8,
      monogram: 'RW',
      relationship: 'Generation VIII · Paternal 4× Great-Grandparents',
      name: 'Richard Westron & Susanna Turner',
      dates: '10 May 1795 – 1872 · 1799–1877',
      place: 'High St & Downing’s Yard, Falmouth, Cornwall',
      footnote: 'bap. 11 May 1795 · Cooper · 7 Children',
      branch: 'paternal',
      tier: 'strong',
      tierLabel: 'Verified · 1795',
      parents: ['nathanael_westron_anna_warren', 'john_turner_susanna_lower'],
      spouse: null,
      children: [
        'nathaniel_james_westron',
        'richard_alex_westron',
        'helen_maria_westron',
        'susan_turner_westron',
        'john_william_turner_westron',
        'james_turner_westron',
        'cecilia_jane_westron'
      ],
      summary: 'Born 10 May 1795 and baptized 11 May 1795 at King Charles the Martyr, Falmouth (Cornwall OPC Film 5749273) to Nathanael Westron and Anna Maria Warren. After his father died young, his widowed mother remarried Falmouth cooper Samuel Thomas (7 Jun 1801) — passing the Cooper trade down to young Richard! Married Talland-born Susanna Turner (1799 – 4 Mar 1877) on 26 August 1821 in Falmouth (both signed the register; witnesses John Turner & Mary Rolling/Kelly), raising seven Falmouth children whose branches spanned Cornwall, Sidmouth (Devon), Liverpool, Swansea, and Massachusetts, USA.',
      facts: [
        ['Exact Parish Birth & Baptism', 'Born 10 May 1795 · Baptized 11 May 1795, King Charles the Martyr, Falmouth (Cornwall OPC Film 5749273 Exeter BTs & FreeREG line 846) — son of Nathaniel WESTRON & Anna Maria (née Warren)'],
        ['How Richard Became a Cooper', 'Widowed mother Anna Maria Westron remarried Falmouth Cooper Samuel Thomas on 7 June 1801 (Licence, Film 5749273) — raising Richard in the cooperage trade and naming Richard’s half-sister Jane Wistron Thomas (b. 7 Feb 1808)!'],
        ['Marriage Verified', '26 August 1821, King Charles the Martyr, Falmouth (CRO P63/1/57 & Film 5750457) — Richard Westron (bachelor, signed) ↔ Susanna Turner (spinster, signed); Witnesses: John Turner & Mary Rolling/Kelly'],
        ['1841, 1851 & 1871 Censuses (FreeCEN)', '1841 (HO107/154A, High St): Richard (45, Cooper), Susanna (40) & 5 children · 1851 (HO107/1911, Downing’s Yard): Richard (55, Cooper, b. Falmouth) & Susanna (57) · 1871 (RG10/2292, Falmouth): Richard (75, Cooper, b. Falmouth) & Susanna (71)'],
        ['GRO Death Indexes', 'Richard: 24 Apr 1872 (Jun Q 1872 Falmouth 5c/133, age 77) · Susanna: 4 Mar 1877 (Mar Q 1877 Falmouth 5c/138, age 77)'],
        ['7 Children', 'Nathaniel James (1822, named for Richard’s father!), Helen Maria (1823–1862, m. Brobson), Richard Alexander (1825–1872, Artist), Susan Turner (1827), John William Turner (1830–1833), James Turner (1833, Cooper App.), Cecilia Jane (1839–1925, m. Horn — Sidmouth)'],
        ['Generation IX Parents (Both Sides!)', 'Richard’s parents: Nathanael Westron & Anna Maria Warren (m. 18 Feb 1795 Falmouth) · Susanna’s parents: John Turner (b. c. 1771) & Susanna Lower (b. c. 1778, Talland)']
      ],
      history: '<strong>The Trade Passed Through a Stepfather:</strong> When Richard’s father <strong>Nathanael Westron</strong> died before 1801, his mother <strong>Anna Maria</strong> remarried Falmouth cooper <strong>Samuel Thomas</strong> on 7 June 1801. Richard learned the cooper’s trade from his stepfather and passed it to his own sons Nathaniel and James — while Anna Maria honoured her late first husband by naming her 1808 daughter <em>Jane Wistron Thomas</em>.',
      sources: ['Cornwall OPC / Exeter BTs (Film 5749273 — b. 10 May 1795, bap. 11 May 1795 Falmouth)', 'FreeREG King Charles the Martyr, Falmouth (1795–1833)', 'FreeBMD / GRO Death Indexes (Falmouth 5c/133 & 5c/138)', '1841, 1851 & 1871 Censuses (Falmouth)', 'FamilySearch M4KB-CFD & M4KB-CFP']
    },

    nathanael_westron_anna_warren: {
      id: 'nathanael_westron_anna_warren',
      gen: 9,
      monogram: 'NW',
      relationship: 'Generation IX · Paternal 5× Great-Grandparents',
      name: 'Nathanael Westron & Anna Maria Warren',
      dates: 'm. 18 Feb 1795 · d. bef. 1801',
      place: 'Falmouth, Cornwall (← Cullompton / Halberton, Devon?)',
      footnote: 'Parents of Richard Westron · Cullompton Clan Clue',
      branch: 'paternal',
      tier: 'strong',
      tierLabel: 'Parish · 1795',
      parents: [],
      spouse: null,
      children: ['cornwall_westron'],
      summary: 'Earliest verified Westron male-line ancestors! Nathanael ("Nathaniel") Westron married Anna Maria Warren by Banns on 18 February 1795 at King Charles the Martyr, Falmouth (Cornwall OPC Film 5749273, Image 51 & FreeREG line 678) — the VERY FIRST Westron record in Falmouth across the entire 18th century! They welcomed son Richard Westron on 10 May 1795 before Nathanael passed away prior to 7 June 1801, when widow Anna Maria remarried Falmouth cooper Samuel Thomas.',
      facts: [
        ['Parish Marriage Verified', '18 February 1795, King Charles the Martyr, Falmouth, Cornwall (Cornwall OPC Film 5749273 Image 51 Exeter BTs & FreeREG line 678) — Nathanael WESTRON (otp, bachelor) ↔ Anna Maria WARREN (otp, spinster), by Banns'],
        ['Son Verified', 'Richard Westron — born 10 May 1795, baptized 11 May 1795, Falmouth (Film 5749273 · named his own eldest son Nathaniel James Westron in 1822!)'],
        ['Anna Maria’s 2nd Marriage', '7 June 1801, Falmouth (Licence, Film 5749273 Image 138): Anna Maria WESTRON (widow) ↔ Samuel THOMAS (bachelor, Cooper) — children included Samuel (d. 1824 age 21, churchyard MI), Jane Wistron Thomas (b. 7 Feb 1808) & Caroline Anna Thomas (b. 10 Jul 1809)'],
        ['Devon Cullompton–Halberton Bloodline Breakthrough', 'Zero Westrons existed in Falmouth before Feb 1795, and zero "Nathaniel Westrons" existed in Somerset (0 of 63 FreeREG entries). Across all of England, "Nathaniel Westron" is the signature family name of the Cullompton & Halberton, Devon Westron dynasty (1726–1809, incl. Nathaniel bap. 18 Mar 1753 Cullompton & Nathaniel & Sarah in Halberton 1777–1809) — the EXACT SAME parish where the Kent/Bromley Westron line originated (Richard Westron "of Cullumpton" m. Jane Webber 7 Jun 1792 Halberton → Robert Chattey Westron → Bromley/Kent)!']
      ],
      history: '<strong>The Cullompton–Halberton Smoking Gun:</strong> Nathanael Westron arrived at Falmouth port as the town’s very first Westron right before February 1795, carrying the signature <em>Nathaniel</em> given name unique to the <strong>Cullompton &amp; Halberton, Devon</strong> Westron clan — the exact same Devon village where the Kent/Bromley Westrons (<em>Richard Westron of Cullumpton</em>, m. 1792 Halberton) originated! While 18th-century marriage registers did not list fathers’ names (so the exact pre-1795 father link awaits Devon parish wills/baptisms or DNA), this strongly points to a shared mid-1700s Devon root between the Swansea and Kent Westron lines.',
      sources: ['Cornwall OPC / Exeter BTs (Film 5749273 Image 51 & 138 — Falmouth 1795 & 1801 marriages, 1795 baptism)', 'FreeREG King Charles the Martyr, Falmouth (lines 678, 846, 1108)', 'FreeREG Devon (St Andrew Cullompton 1726–1799 & St Andrew Halberton 1774–1816 — Nathaniel & Richard Westron)']
    },

    john_turner_susanna_lower: {
      id: 'john_turner_susanna_lower',
      gen: 9,
      monogram: 'JT',
      relationship: 'Generation IX · Paternal 5× Great-Grandparents',
      name: 'John Turner & Susanna Lower',
      dates: 'b. c. 1771 · b. c. 1778',
      place: 'Talland, Cornwall',
      footnote: 'Parents of Susanna Turner · 12 Children',
      branch: 'paternal',
      tier: 'strong',
      tierLabel: 'Verified · 1771',
      parents: [],
      spouse: null,
      children: ['cornwall_westron'],
      summary: 'Earliest verified ancestors in the entire archive! John Turner (b. c. 1771) and Susanna Lower (b. c. 1778) of Talland, Cornwall raised a large coastal Cornish family of twelve documented children — including daughter Susanna Turner (1799–1877), who married Falmouth cooper Richard Westron on 26 August 1821.',
      facts: [
        ['Parish Origin', 'Talland, south-east Cornwall (between Looe and Polperro)'],
        ['Documented Ages at Susanna’s 1799 Birth', 'Father John Turner aged 28 (b. c. 1771) · Mother Susanna Lower aged 21 (b. c. 1778)'],
        ['Family Size', '12 documented children in Talland parish registers (including Susanna, Anthony, John, and Mary Turner)'],
        ['Connection to Tree', 'Daughter Susanna Turner (1799–1877) married Richard Westron (1795–1872) on 26 Aug 1821 in Falmouth, Cornwall']
      ],
      sources: ['FamilySearch M4KB-CFP (Susanna Turner 1799–1877 · England Births & Christenings 1538–1975, Talland, Cornwall)']
    },

    gordon_ll: {
      id: 'gordon_ll',
      gen: 6,
      monogram: 'GL',
      relationship: 'Generation VI · Maternal 2× Great-Grandfather',
      name: 'Bdr. Gordon Llewellyn Morton',
      dates: '18 Nov 1891 – 5 Nov 1967',
      place: 'St Thomas & Fforestfach, Swansea',
      footnote: 'Master Motor Body Builder · WWI',
      branch: 'maternal',
      tier: 'strong',
      tierLabel: 'Verified · WWI',
      parents: ['henry_morton', 'helen_morton'],
      spouse: 'marjorie',
      children: ['gordon_jimmy', 'hilda_m_morton_1919', 'john_d_morton', 'jean_c_morton'],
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
      gen: 6,
      monogram: 'MN',
      relationship: 'Generation VI · Maternal 2× Great-Grandmother',
      name: 'Marjorie ("Margery") Newman',
      dates: '31 Mar 1891 – Q4 1974',
      place: 'Llanelly, Carmarthenshire → Swansea',
      footnote: 'GRO b. 11a/1018 · d. 27/2659 · Age 83',
      branch: 'maternal',
      tier: 'strong',
      tierLabel: 'Verified · 1891',
      parents: [],
      spouse: 'gordon_ll',
      children: ['gordon_jimmy', 'hilda_m_morton_1919', 'john_d_morton', 'jean_c_morton'],
      summary: 'Born 31 March 1891 in Llanelly RD, Carmarthenshire (GRO Jun Q 1891 11a/1018, registered "Margery Newman" — sole Marjorie/Margery Newman birth in all of Wales 1890–1900!). Married WWI Bombardier Gordon Llewellyn Morton at Christ Church, Swansea on 24 June 1917 (GRO 11a/1664), raised four children at 5 Miers St and 7 Llwyn Derw, Fforestfach, and lived to age 83 (d. Q4 1974 Swansea 27/2659 — outliving Gordon by seven years).',
      facts: [
        ['Exact Birth', '31 March 1891, Llanelly RD, Carmarthenshire (GRO Jun Q 1891, Vol 11a, Page 1018 — NEWMAN, MARGERY · sole Wales match 1890–1900; exact DOB proven by 1974 Death Index!)'],
        ['Marriage', '24 June 1917, Christ Church, Swansea · GRO Jun 1917 Vol 11a, Page 1664 (Address recorded: Langley Park, Swansea)'],
        ['Swansea Homes', '5 Miers Street, St Thomas (1921 Census) → 7 Llwyn Derw, Fforestfach, Swansea (1939 Register)'],
        ['Exact Death', 'Dec Q 1974, Swansea (aged 83 · GRO Vol 27, Page 2659 — MORTON, MARJORIE · DOB: 31MR1891 · outlived husband Gordon by 7 years!)'],
        ['Children (All 4 Verified)', 'Hilda M. (Q1 1919, 11a/1823), Gordon James ("Jimmy", 19 Apr 1920 – 1984, 11a/2587), John D. (Q3 1927, 11a/1524), and Jean C. (Q1 1931, 11a/1428)']
      ],
      sources: ['FreeBMD / GRO Birth Index Jun 1891 (Llanelly 11a/1018 — Margery Newman)', 'Glamorgan Parish Registers & GRO Marriage Index Jun 1917 (Swansea 11a/1664)', '1921 Census & 1939 Register (Swansea)', 'FreeBMD / GRO Death Index Dec 1974 (Swansea 27/2659, DOB 31 Mar 1891, age 83)']
    },

    trevor_skyrme: {
      id: 'trevor_skyrme',
      gen: 6,
      monogram: 'TS',
      relationship: 'Generation VI · Maternal 2× Great-Grandfather',
      name: 'Trevor Rowland Skyrme',
      dates: 'Q2 1897 – Q4 1957',
      place: 'Swansea, Glamorgan',
      footnote: 'GRO b. 11a/1002 · d. 8b/781 · Age 60',
      branch: 'maternal',
      tier: 'strong',
      tierLabel: 'Verified · 1897',
      parents: ['thomas_skyrme', 'margaretta_perkins'],
      spouse: 'gladys_tucker',
      children: ['violet', 'kenneth_skyrme', 'richard_r_skyrme'],
      summary: 'Born in Swansea in Q2 1897 (GRO 11a/1002), eldest child of Thomas R[owland] Skyrme (c. 1861–1914) and Swansea-born Margaretta Perkins (1863–1955, aged 92!). Married Gladys May Tucker in Swansea in Q3 1920 (GRO 11a/2732), raising three verified children — Violet B. (1922), Kenneth (1924), and Merchant Navy Seaman Richard R. Skyrme (1926) — before passing away in Swansea in Q4 1957 aged 60 (GRO 8b/781).',
      facts: [
        ['GRO Birth Index', 'Jun Q 1897, Swansea · Vol 11a, Page 1002 — SKYRME, TREVOR ROWLAND'],
        ['GRO Marriage', 'Sep Q 1920, Swansea · Vol 11a, Page 2732 — SKYRME, TREVOR R ↔ TUCKER, GLADYS M'],
        ['GRO Death Index', 'Dec Q 1957, Swansea · Vol 8b, Page 781 — SKYRME, TREVOR R · Age: 60 (1957 − 60 = 1897 exact match; sole Trevor Skyrme death in England & Wales!)'],
        ['Parents', 'Thomas R[owland] Skyrme (c. 1861 – Q3 1914, aged 53) & Margaretta ("Margretta") Perkins (Q1 1863 – Q4 1955, aged 92; m. Q3 1894 Swansea 11a/1252a)'],
        ['Verified Siblings (Swansea)', 'John Cecil (Jun Q 1899, 11a/1020), Margretta Louisa (Sep Q 1901, 11a/1063 — named for mother Margaretta!), and Ethany Adeline B. (Sep Q 1903, 11a/1058)'],
        ['All 3 Verified Children (MMN: Tucker)', 'Violet B. (Mar Q 1922, 11a/2305), Kenneth (Jun Q 1924, 11a/2007), and Merchant Navy Seaman Richard R. Skyrme (b. 16 May 1926, Jun Q 1926, 11a/1860 — TNA BT 372 Seaman’s Pouch R505254 / C8320048)']
      ],
      links: [
        { label: 'Skyrme One-Name Study', url: 'https://www.skyrme.info/' },
        { label: 'Son Richard R. Skyrme — TNA Merchant Navy (C8320048)', url: 'https://discovery.nationalarchives.gov.uk/details/r/C8320048' }
      ],
      history: '<strong>Three Generations of Rare Skyrmes in Swansea:</strong> Carrying his father Thomas R. Skyrme’s <em>Rowland</em> middle name, Trevor links Violet directly to the historic Pembrokeshire/Herefordshire Skyrme clan (documented from 1310) — while his youngest son <strong>Richard R. Skyrme (b. 16 May 1926)</strong> went to sea in the British Merchant Navy (TNA <code>BT 372 / C8320048</code>).',
      sources: ['FreeBMD / GRO Birth Index Jun 1897 (Swansea 11a/1002)', 'FreeBMD / GRO Marriage Index Sep 1920 (Swansea 11a/2732)', 'FreeBMD / GRO Death Index Dec 1957 (Swansea 8b/781, age 60)', 'FreeBMD / GRO Birth Indexes 1922–26 (Swansea 11a/2305, 11a/2007, 11a/1860)', 'TNA Discovery BT 372 (C8320048 — R505254 Richard R. Skyrme)']
    },

    gladys_tucker: {
      id: 'gladys_tucker',
      gen: 6,
      monogram: 'GT',
      relationship: 'Generation VI · Maternal 2× Great-Grandmother',
      name: 'Gladys May Tucker',
      aka: 'married Trevor Rowland Skyrme (Q3 1920)',
      dates: '14 Aug 1899 – Q1 1987',
      place: 'Swansea, Glamorgan',
      footnote: 'GRO b. 11a/910 · d. 27/2324 · Age 87',
      branch: 'maternal',
      tier: 'strong',
      tierLabel: 'Verified · 1899',
      parents: [],
      spouse: 'trevor_skyrme',
      children: ['violet', 'kenneth_skyrme', 'richard_r_skyrme'],
      summary: 'Born 14 August 1899 in Swansea (GRO Sep Q 1899 11a/910). Married Trevor Rowland Skyrme in Swansea in Q3 1920 (GRO 11a/2732), raised three verified children (Violet B., Kenneth, and Merchant Navy seaman Richard R. Skyrme), and lived to age 87 — passing away in Swansea in Q1 1987 (GRO 27/2324), thirty years after Trevor.',
      facts: [
        ['Exact Birth', '14 August 1899, Swansea (GRO Sep Q 1899, Vol 11a, Page 910 — TUCKER, GLADYS M · exact DOB confirmed on 1987 Death Index!)'],
        ['GRO Marriage', 'Sep Q 1920, Swansea · Vol 11a, Page 2732 — TUCKER, GLADYS M ↔ SKYRME, TREVOR R'],
        ['Exact Death', 'Mar Q 1987, Swansea (aged 87 · GRO Vol 27, Page 2324 — SKYRME, GLADYS MAY · DOB: 14AU1899 · outlived husband Trevor by 30 years!)'],
        ['All 3 Verified Children', 'Violet B. Skyrme (Q1 1922, 11a/2305), Kenneth Skyrme (Q2 1924, 11a/2007), and Richard R. Skyrme (16 May 1926, 11a/1860 — Merchant Navy, TNA C8320048)']
      ],
      sources: ['FreeBMD / GRO Birth Index Sep 1899 (Swansea 11a/910)', 'FreeBMD / GRO Marriage Index Sep 1920 (Swansea 11a/2732)', 'FreeBMD / GRO Death Index Mar 1987 (Swansea 27/2324, DOB 14 Aug 1899, age 87)']
    },

    thomas_arthur_davies: {
      id: 'thomas_arthur_davies',
      gen: 6,
      monogram: 'TD',
      relationship: 'Generation VI · Maternal 2× Great-Grandfather',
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
        ['Next Jump (Gen 7)', 'Order GRO Marriage PDF Sep 1917 Swansea 11a/1785 → unlocks exact age, occupation & father’s name + check 1939 Register at 15 Glynhir Rd for any siblings of Gareth']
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
      gen: 6,
      monogram: 'AR',
      relationship: 'Generation VI · Maternal 2× Great-Grandmother',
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
        ['Next Jump (Gen 7)', 'GRO Marriage PDF Sep 1917 Swansea 11a/1785 reveals Agnes’s exact age, residence, and father’s name & occupation']
      ],
      sources: ['FreeBMD / GRO Marriage Index Sep 1917 (Swansea 11a/1785)', 'GRO Birth Index Sep 1922 (Swansea 11a/1960, mmn ROBERTS)', 'Original family newspaper clipping: "Pontardulais Gunner’s Story" (June 1945)']
    },

    arthur_isaac: {
      id: 'arthur_isaac',
      gen: 6,
      monogram: 'AI',
      relationship: 'Generation VI · Maternal 2× Great-Grandfather',
      name: 'Arthur Isaac',
      dates: 'Q3 1882 – Q4 1960',
      place: 'Oakfield Rd, Pontardulais',
      footnote: 'GRO b. 11a/656 · m. 11a/2162',
      branch: 'maternal',
      tier: 'strong',
      tierLabel: 'Verified · 1882',
      parents: ['edward_isaac', 'sarah_roach'],
      spouse: 'sarah_rees',
      children: ['joan_isaac', 'ivor_isaac_1923', 'richard_j_isaac', 'elizabeth_isaac_c1926'],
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
      gen: 6,
      monogram: 'SR',
      relationship: 'Generation VI · Maternal 2× Great-Grandmother',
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
      children: ['joan_isaac', 'ivor_isaac_1923', 'richard_j_isaac', 'elizabeth_isaac_c1926'],
      summary: 'Married Pontardulais-born Arthur Isaac in Swansea RD in Q2 1922 (GRO 11a/2162 — unique male Isaac↔Rees marriage in Swansea/West Glamorgan/Llanelly 1910–1947), mother of four children including Joan Rosemary Isaac (1924–1984).',
      facts: [
        ['GRO Marriage Verified', 'Jun Q 1922, Swansea RD · Vol 11a, Page 2162 — REES, SARAH J ↔ ISAAC, ARTHUR (full page verified)'],
        ['Probable Death', 'Dec Q 1947, Swansea · Vol 8b, Page 684 — ISAAC, SARAH J, Age: 61 (b. c. 1886; sole Sarah J. Isaac death in Swansea/W.Glam 1924–1999)'],
        ['Children (All 4 Verified)', 'Ivor Isaac (8 Jan 1923 – Q1 1992), Joan Rosemary Isaac (8 Feb 1924 – 1984), Richard J. Isaac, and Elizabeth Isaac'],
        ['Next Jump (Gen 7)', 'Order GRO Marriage PDF Jun 1922 Swansea 11a/2162 to unlock Sarah J. Rees’s exact father & origin']
      ],
      sources: ['FreeBMD / GRO Marriage Index Jun 1922 (Swansea 11a/2162)', 'GRO Birth Index Mar 1924 (Swansea 11a/1989, mmn REES)', 'GRO Death Index Dec 1947 (Swansea 8b/684, age 61 — probable)']
    },

    henry_morton: {
      id: 'henry_morton',
      gen: 7,
      monogram: 'HM',
      relationship: 'Generation VII · Maternal 3× Great-Grandfather',
      name: 'Henry Morton',
      dates: 'b. Q3 1846 · chr. 11 Oct 1846',
      place: 'Polesworth, Warks → St Thomas, Swansea',
      footnote: 'Railway Joiner · 5 Miers St',
      branch: 'maternal',
      tier: 'strong',
      tierLabel: 'Verified · 1846',
      parents: ['henry_sarah'],
      spouse: 'helen_morton',
      children: ['gordon_ll', 'george_henry_morton', 'jessie_mary_morton', 'james_morton_1881', 'william_john_morton', 'sarah_helen_morton', 'hilda_margaret_morton', 'elsie_virtue_morton'],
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
      gen: 7,
      monogram: 'HK',
      relationship: 'Generation VII · Maternal 3× Great-Grandmother',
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
      children: ['gordon_ll', 'george_henry_morton', 'jessie_mary_morton', 'james_morton_1881', 'william_john_morton', 'sarah_helen_morton', 'hilda_margaret_morton', 'elsie_virtue_morton'],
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

    thomas_skyrme: {
      id: 'thomas_skyrme',
      gen: 7,
      monogram: 'TS',
      relationship: 'Generation VII · Maternal 3× Great-Grandfather',
      name: 'Thomas R[owland] Skyrme',
      dates: 'c. 1861 – Q3 1914',
      place: 'Pembrokeshire → Swansea, Glamorgan',
      footnote: 'GRO m. 11a/1252a · d. 11a/1001 · Age 53',
      branch: 'maternal',
      tier: 'strong',
      tierLabel: 'Verified · 1894',
      parents: [],
      spouse: 'margaretta_perkins',
      children: ['trevor_skyrme', 'john_cecil_skyrme', 'margretta_louisa_skyrme', 'ethany_adeline_skyrme'],
      summary: 'Married Swansea-born Margaretta ("Margretta") Perkins in Swansea in Q3 1894 (GRO 11a/1252a — full page verified with ONLY two names on the entire page!). Father of four Swansea children — including Trevor Rowland Skyrme (1897–1957), who inherited his middle initial "R" (Rowland) — before passing away in Swansea in Q3 1914 aged 53 (GRO 11a/1001, pointing to c. 1861 Pembrokeshire birth).',
      facts: [
        ['GRO Marriage Verified', 'Sep Q 1894, Swansea · Vol 11a, Page 1252a — SKYRME, THOMAS ↔ PERKINS, MARGARETTA (full page verified — ONLY 2 names on the entire page!)'],
        ['GRO Death Index', 'Sep Q 1914, Swansea · Vol 11a, Page 1001 — SKYRME, THOMAS R · Age: 53 (1914 − 53 = 1861 exact match; carries exact middle initial R passed to son Trevor Rowland Skyrme!)'],
        ['Proof of Parentage', 'Sole Swansea Skyrme marriage prior to Trevor’s Q2 1897 birth; daughter Margretta Louisa (Sep Q 1901, 11a/1063) carries mother Margaretta’s rare name; death entry confirms middle initial R'],
        ['4 Verified Swansea Children', 'Trevor Rowland (Q2 1897 – Q4 1957, 11a/1002), John Cecil (Q2 1899, 11a/1020), Margretta Louisa (Q3 1901, 11a/1063), and Ethany Adeline B. (Q3 1903, 11a/1058)'],
        ['Pembrokeshire 1871 Leads (Pending Cert)', 'Two strong 1871 FreeCEN Pembrokeshire candidates: Thomas Skyrme (age 10, b. Manorbier, at Mount Sion, Castlemartin RG10/5519, son of William & Mary) and Thomas Skyrme (age 12, b. Llangan, at Pant-dwfn Upper RG10/5496, son of James & Eliza; GRO Narberth Sep 1859 11a/652). Ordering the £8 GRO PDF of Sep 1894 Swansea 11a/1252a locks Thomas’s exact Gen VIII father!']
      ],
      links: [
        { label: 'Skyrme One-Name Study', url: 'https://www.skyrme.info/' }
      ],
      history: '<strong>The Rare Skyrme Migration into Swansea:</strong> Originating in Lugwardine, Herefordshire (1310) and settling in Pembrokeshire by the 1640s, the ultra-rare Skyrme family arrived in industrial Swansea with Thomas R. Skyrme’s 1894 wedding to Swansea-born Margaretta Perkins — confirmed by a rare two-person-only GRO marriage page (<code>11a/1252a</code>).',
      sources: ['FreeBMD / GRO Marriage Index Sep 1894 (Swansea 11a/1252a — 2-name page verified)', 'FreeBMD / GRO Death Index Sep 1914 (Swansea 11a/1001, age 53)', 'FreeBMD / GRO Birth Indexes 1897–1903 (Swansea 11a/1002, 1020, 1063, 1058)', '1871 FreeCEN Pembrokeshire Leads (RG10/5519 Castlemartin & RG10/5496 Llangan)']
    },

    margaretta_perkins: {
      id: 'margaretta_perkins',
      gen: 7,
      monogram: 'MP',
      relationship: 'Generation VII · Maternal 3× Great-Grandmother',
      name: 'Margaretta ("Margretta") Perkins',
      aka: 'married Thomas R. Skyrme (Q3 1894)',
      dates: 'Q1 1863 – Q4 1955',
      place: 'Swansea, Glamorgan',
      footnote: 'GRO b. 11a/496 · d. 8b/597 · Age 92!',
      branch: 'maternal',
      tier: 'strong',
      tierLabel: 'Verified · Age 92',
      parents: [],
      spouse: 'thomas_skyrme',
      children: ['trevor_skyrme', 'john_cecil_skyrme', 'margretta_louisa_skyrme', 'ethany_adeline_skyrme'],
      summary: 'Born in Swansea in Q1 1863 (GRO 11a/496 — sole Swansea Margaretta Perkins birth in 1860–1866 and one of only three in all of England & Wales!). Married Thomas R. Skyrme in Swansea in Q3 1894 (GRO 11a/1252a), raised four children, and lived to the remarkable age of 92 (d. Q4 1955 Swansea 8b/597) — outliving Thomas by 41 years and holding the longevity record of the verified archive!',
      facts: [
        ['GRO Birth Index', 'Mar Q 1863, Swansea · Vol 11a, Page 496 — PERKINS, MARGARETTA (sole Swansea match 1860–1866; one of only 3 in England & Wales!)'],
        ['GRO Marriage Verified', 'Sep Q 1894, Swansea · Vol 11a, Page 1252a — PERKINS, MARGARETTA ↔ SKYRME, THOMAS (ONLY 2 names on the entire verified GRO page!)'],
        ['GRO Death Index', 'Dec Q 1955, Swansea · Vol 8b, Page 597 — SKYRME, MARGRETTA · Age: 92 (1955 − 92 = 1863 exact match — oldest verified lifespan in the archive!)'],
        ['4 Verified Swansea Children', 'Trevor Rowland (1897–1957), John Cecil (1899), Margretta Louisa (1901 — named directly after her!), and Ethany Adeline B. (1903)'],
        ['Next Jump (Gen 8)', 'Ordering the £8 GRO PDF of Sep 1894 Swansea 11a/1252a reveals Margaretta’s father’s name & occupation in Victorian Swansea!']
      ],
      history: '<strong>Archive Longevity Record (Age 92):</strong> Widowed in Q3 1914 at age 51, Margaretta lived another 41 years in Swansea — witnessing both World Wars, her grandson Richard R. Skyrme serving in the Merchant Navy, granddaughter Violet marrying Jimmy Morton (1946), and the birth of great-grandson Dayton Stuart Morton (1947)!',
      sources: ['FreeBMD / GRO Birth Index Mar 1863 (Swansea 11a/496)', 'FreeBMD / GRO Marriage Index Sep 1894 (Swansea 11a/1252a — 2-name page verified)', 'FreeBMD / GRO Death Index Dec 1955 (Swansea 8b/597, age 92)']
    },

    edward_isaac: {
      id: 'edward_isaac',
      gen: 7,
      monogram: 'EI',
      relationship: 'Generation VII · Maternal 3× Great-Grandfather',
      name: 'Edward Isaac',
      dates: 'Q1 1844 – Q1 1914',
      place: 'Pembrey → Hendy → Pontardulais',
      footnote: 'GRO b. 26/603 · Tinworks Assorter',
      branch: 'maternal',
      tier: 'strong',
      tierLabel: 'Verified · 1844',
      parents: [],
      spouse: 'sarah_roach',
      children: ['arthur_isaac', 'sarah_ann_isaac', 'elizabeth_isaac_1877', 'ivor_isaac_1879', 'rosetta_isaac', 'sophia_isaac'],
      summary: 'Born in Pembrey, Carmarthenshire (Llanelly RD) in Q1 1844 (GRO 26/603). Worked as a Tinman (1871, 10 Hendy Row, Llanedy) and Tinworks-Assorter (1891, Oakfield Rd, Pontardulais) — part of South Wales’s famed tinplate industry — raising six bilingual Welsh/English children with Llanelly-born wife Sarah Roach.',
      facts: [
        ['GRO Birth Index', 'Mar Q 1844, Llanelly RD (Pembrey, Carmarthenshire) · Vol 26, Page 603 — ISAAC, EDWARD (unique Carmarthenshire match 1840–1846)'],
        ['GRO Marriage Verified', 'Sep Q 1869, Llanelly RD · Vol 11a, Page 839 — ISAAC, EDWARD ↔ ROACH, SARAH (unique CMN/GLA match 1865–1872; full page verified)'],
        ['1871 Census (FreeCEN)', 'RG10/5472, Fol 61, p. 22, Sched 104 — 10 Hendy Row, Llanedy (Hendy, Pontardulais): Edward ISAAC, Head, 27, Tinman, b. Pembrey, Carmarthenshire'],
        ['1891 Census (FreeCEN)', 'RG12/4470, Fol 24, p. 18, Sched 107 — Oakfield Rd., Llandeilo Talybont (Pontardulais): Edward ISAAC, Head, 48, Tinworks-Assorter, b. Pembrey (bilingual Welsh & English)'],
        ['GRO Death Index', 'Mar Q 1914, Swansea RD · Vol 11a, Page 1341 — ISAAC, EDWARD, Age: 70 (1914 − 70 = 1844 exact match)'],
        ['6 Verified Children', 'Sarah Ann (Q4 1873, tinworks-rubber), Elizabeth (Q1 1877), Ivor (Q4 1879), Arthur (Q3 1882, 11a/656), Rosetta (Q3 1885), Sophia (Q2 1890)'],
        ['Next Jump (Gen 8)', 'Order GRO Marriage PDF Sep 1869 Llanelly 11a/839 → unlocks both Edward Isaac’s and Sarah Roach’s Carmarthenshire fathers (~1810–1825)!']
      ],
      history: '<strong>Welsh Tinplate Capital of the World:</strong> Pontardulais and Llanelli were the heart of the 19th-century global tinplate trade. Both Edward Isaac (<em>Tinman → Tinworks-Assorter</em>) and his eldest daughter Sarah Ann (<em>Tinworks-Rubber</em>, age 17 in 1891) worked in the local Pontardulais / Hendy tinworks.',
      sources: ['FreeBMD / GRO Birth Index Mar 1844 (Llanelly 26/603)', 'GRO Marriage Index Sep 1869 (Llanelly 11a/839)', '1871 Census (RG10/5472, Fol 61, p. 22 — 10 Hendy Row)', '1891 Census (RG12/4470, Fol 24, p. 18 — Oakfield Rd, Pontardulais)', 'GRO Death Index Mar 1914 (Swansea 11a/1341, age 70)']
    },

    sarah_roach: {
      id: 'sarah_roach',
      gen: 7,
      monogram: 'SR',
      relationship: 'Generation VII · Maternal 3× Great-Grandmother',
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
      children: ['arthur_isaac', 'sarah_ann_isaac', 'elizabeth_isaac_1877', 'ivor_isaac_1879', 'rosetta_isaac', 'sophia_isaac'],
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
      gen: 8,
      monogram: 'HS',
      relationship: 'Generation VIII · Maternal 4× Great-Grandparents',
      name: 'Henry Morton & Sarah Atkins',
      dates: 'm. Q4 1840 · fl. 1842–46',
      place: 'Burton upon Trent & Dordon / Polesworth',
      footnote: 'GRO m. 17/53 · Labourer (Dordon)',
      branch: 'maternal',
      tier: 'strong',
      tierLabel: 'Verified · 1840',
      parents: [],
      spouse: null,
      children: ['henry_morton', 'thomas_morton_1842'],
      summary: 'Verified Generation 8 ancestors! Married in Q4 1840 in Burton upon Trent (FreeBMD Vol 17, Page 53 — both Henry Morton and Sarah Atkins confirmed on page 53!), twelve miles north of Polesworth, Warwickshire. Resided at Dordon, Polesworth (Henry’s occupation: Labourer) where they baptised sons Thomas (9 Jan 1842) and Henry Morton (11 Oct 1846) at St Editha, Polesworth.',
      facts: [
        ['GRO Marriage Verified!', 'Dec Q 1840, Burton upon Trent · Vol 17, Page 53 — MORTON, HENRY ↔ ATKINS, SARAH (verified on page 53!)'],
        ['Abode & Occupation (1842)', 'Dordon, Polesworth, Warwickshire · Occupation: Labourer (St Editha Polesworth Baptism Register, Entry #14, 9 Jan 1842)'],
        ['Verified Children', 'Thomas Morton (bapt. 9 Jan 1842, St Editha, Polesworth, Entry #14) & Henry Morton (GRO Sep Q 1846 Atherstone 16/240, mmn ATKINS; chr. 11 Oct 1846, Polesworth)'],
        ['Next Jump (Gen 9)', 'Ordering the £8 GRO PDF of the Dec 1840 Burton upon Trent marriage (17/53) reveals BOTH fathers’ full names & occupations (~1790–1815)!']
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
      gen: 8,
      monogram: 'KV',
      relationship: 'Generation VIII · Maternal 4× Great-Grandparents (Lead)',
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
    },

    /* ======================================================================
       EXTENDED FAMILY — VERIFIED HISTORICAL SIBLINGS & COLLATERAL BRANCHES
       ====================================================================== */
    alice_westron: {
      "id": "alice_westron",
      "gen": 4,
      "extended": true,
      "monogram": "AW",
      "relationship": "Generation IV · Paternal Great-Aunt",
      "name": "Alice J. Westron (Hearn)",
      "dates": "b. Q4 1912 · m. 1936",
      "place": "Llanelly → Swansea, Wales",
      "footnote": "m. William A. Hearn (1936)",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "Verified",
      "parents": [
        "arthur",
        "annie"
      ],
      "spouse": null,
      "children": [],
      "summary": "Eldest child of Arthur Alexander Westron and Annie Louisa Ledster, registered in Llanelly in Q4 1912 (GRO 11a/2411, MMN: Ledster) before the family settled in Swansea, where she married William A. Hearn in Q1 1936 (GRO 11a/1284).",
      "facts": [
        [
          "GRO Birth",
          "Dec Q 1912, Llanelly RD · Vol 11a, Page 2411 (WESTRON, Alice J · MMN: Ledster)"
        ],
        [
          "Marriage Verified",
          "Mar Q 1936, Swansea · Vol 11a, Page 1284 (WESTRON, Alice J ↔ HEARN, William A)"
        ],
        [
          "Parents",
          "Arthur Alexander Westron (1886–1939) & Annie Louisa Ledster (1884–1955)"
        ]
      ],
      "sources": [
        "FreeBMD / GRO Birth Index Dec Q 1912 (Llanelly 11a/2411, MMN Ledster)",
        "FreeBMD / GRO Marriage Index Mar Q 1936 (Swansea 11a/1284 — William A. Hearn)"
      ]
    },

    ernest_westron: {
      "id": "ernest_westron",
      "gen": 4,
      "extended": true,
      "monogram": "EW",
      "relationship": "Generation IV · Paternal Great-Uncle",
      "name": "Ernest Westron",
      "dates": "Q3 1915 – Q4 1915",
      "place": "Llanelly → Swansea, Wales",
      "footnote": "Infant Loss · Age 0",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "Verified",
      "parents": [
        "arthur",
        "annie"
      ],
      "spouse": null,
      "children": [],
      "summary": "Second child of Arthur Alexander Westron and Annie Louisa Ledster, registered in Llanelly in Q3 1915 (GRO 11a/2271, MMN: Ledster) and tragically lost in infancy in Q4 1915 in Swansea (GRO 11a/1088, age 0).",
      "facts": [
        [
          "GRO Birth & Death",
          "Born Sep Q 1915 Llanelly (11a/2271, MMN: Ledster) · Died Dec Q 1915 Swansea (11a/1088, Age 0)"
        ],
        [
          "Parents",
          "Arthur Alexander Westron (1886–1939) & Annie Louisa Ledster (1884–1955)"
        ]
      ],
      "sources": [
        "FreeBMD / GRO Birth (Llanelly 11a/2271) & Death (Swansea 11a/1088) Q3–Q4 1915"
      ]
    },

    sidney_westron: {
      "id": "sidney_westron",
      "gen": 4,
      "extended": true,
      "monogram": "SW",
      "relationship": "Generation IV · Paternal Great-Uncle",
      "name": "Sidney Westron",
      "dates": "14 Sep 1916 – 1993",
      "place": "Swansea, Wales",
      "footnote": "m. Eileen A. Seacombe (1938) · 4 Children",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "Verified · Branch",
      "parents": [
        "arthur",
        "annie"
      ],
      "spouse": null,
      "children": [
        "paul_westron",
        "sheila_a_westron",
        "eileen_m_westron",
        "mary_westron"
      ],
      "summary": "Eldest surviving son of Arthur Alexander Westron and Annie Louisa Ledster and elder brother of Fred Westron. Born 14 September 1916 in Swansea (GRO 11a/1855), married Eileen A. Seacombe (c. 1921 – Jun 1966 Swansea, age 45, GRO 8B/677) in Dec Q 1938 (GRO 11a/2041) — raising four verified Swansea children (Paul, Sheila A., Eileen M., and Mary Westron) — and later married Annie H. Warmington in Sep Q 1968 (GRO 8B/1880). Passed away in Swansea in 1993 aged 76 (GRO 8971A/112).",
      "facts": [
        [
          "Exact Birth",
          "14 September 1916, Swansea (GRO Dec Q 1916 11a/1855, MMN: Ledster · DoB confirmed on 1993 Death Index)"
        ],
        [
          "1st Marriage",
          "Dec Q 1938, Swansea · Vol 11a, Page 2041 — WESTRON, Sidney ↔ SEACOMBE, Eileen A (she d. Jun Q 1966 Swansea 8B/677, age 45)"
        ],
        [
          "2nd Marriage",
          "Sep Q 1968, Swansea · Vol 8B, Page 1880 — WESTRON, Sidney ↔ WARMINGTON, Annie H"
        ],
        [
          "Exact Death",
          "1993, Swansea · Reg 8971A, Entry 112 (Age 76 · DoB: 14SE1916)"
        ],
        [
          "4 Verified Children (Privacy Mode)",
          "Paul Westron, Sheila A. Westron (Grey), Eileen M. Westron (Davies), and Mary Westron (Jones) — founding the active Swansea Westron cousin branch!"
        ],
        [
          "Parents",
          "Arthur Alexander Westron (1886–1939) & Annie Louisa Ledster (1884–1955)"
        ]
      ],
      "sources": [
        "FreeBMD / GRO Birth Dec 1916 (Swansea 11a/1855)",
        "FreeBMD / GRO Marriages Dec 1938 (11a/2041 Eileen A. Seacombe) & Sep 1968 (8B/1880 Annie H. Warmington)",
        "FreeBMD / GRO Death 1993 (Swansea 8971A/112, DoB 14 Sep 1916)"
      ]
    },

    paul_westron: {
      "id": "paul_westron",
      "gen": 3,
      "extended": true,
      "extTag": "Swansea Cousin",
      "monogram": "PW",
      "relationship": "Generation III · Father’s 1st Cousin (Westron)",
      "name": "Paul Westron",
      "dates": "Private (Swansea)",
      "place": "Swansea, Wales",
      "footnote": "Son of Sidney Westron · 2 Children",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "Verified",
      "parents": ["sidney_westron"],
      "spouse": null,
      "children": ["mark_westron", "alison_westron"],
      "summary": "Son of Sidney Westron (1916–1993) and Eileen A. Seacombe (c. 1921–1966) in Swansea — first cousin to Andrew Westron and head of the continuing Swansea Westron male-line cousin branch (father of Mark and Alison Westron). All exact living/private dates withheld under Privacy Mode.",
      "facts": [
        ["Status", "Private / Living status withheld under Privacy Mode (no exact birth dates or private addresses published)"],
        ["Parents", "Sidney Westron (1916–1993) & Eileen A. Seacombe (c. 1921–1966)"],
        ["Swansea Family", "Married June M. Smith in Swansea; father of Mark Westron and Alison Westron"],
        ["Relationship to James", "First cousin once removed (father Andrew’s first cousin)"]
      ],
      "sources": ["Verified GRO civil index convergence (Swansea; private details withheld under Privacy Mode)"]
    },

    sheila_a_westron: {
      "id": "sheila_a_westron",
      "gen": 3,
      "extended": true,
      "extTag": "Swansea Cousin",
      "monogram": "SW",
      "relationship": "Generation III · Father’s 1st Cousin (Westron)",
      "name": "Sheila A. Westron (Grey)",
      "dates": "Private (Swansea)",
      "place": "Swansea, Wales",
      "footnote": "Daughter of Sidney Westron",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "Verified",
      "parents": ["sidney_westron"],
      "spouse": null,
      "children": [],
      "summary": "Daughter of Sidney Westron (1916–1993) and Eileen A. Seacombe (c. 1921–1966) in Swansea — first cousin to Andrew Westron; married David B. Grey in Swansea. Exact dates withheld under Privacy Mode.",
      "facts": [
        ["Status", "Private / Living details withheld under Privacy Mode"],
        ["Parents", "Sidney Westron (1916–1993) & Eileen A. Seacombe (c. 1921–1966)"],
        ["Relationship to James", "First cousin once removed (father Andrew’s first cousin)"]
      ],
      "sources": ["Verified GRO civil index convergence (Swansea; private details withheld under Privacy Mode)"]
    },

    eileen_m_westron: {
      "id": "eileen_m_westron",
      "gen": 3,
      "extended": true,
      "extTag": "Swansea Cousin",
      "monogram": "EW",
      "relationship": "Generation III · Father’s 1st Cousin (Westron)",
      "name": "Eileen M. Westron (Davies)",
      "dates": "Private (Swansea)",
      "place": "Swansea, Wales",
      "footnote": "Daughter of Sidney Westron",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "Verified",
      "parents": ["sidney_westron"],
      "spouse": null,
      "children": [],
      "summary": "Daughter of Sidney Westron (1916–1993) and Eileen A. Seacombe (c. 1921–1966) in Swansea — first cousin to Andrew Westron; married Raymond J. Davies in West Glamorgan. Exact dates withheld under Privacy Mode.",
      "facts": [
        ["Status", "Private / Living details withheld under Privacy Mode"],
        ["Parents", "Sidney Westron (1916–1993) & Eileen A. Seacombe (c. 1921–1966)"],
        ["Relationship to James", "First cousin once removed (father Andrew’s first cousin)"]
      ],
      "sources": ["Verified GRO civil index convergence (Swansea; private details withheld under Privacy Mode)"]
    },

    mary_westron: {
      "id": "mary_westron",
      "gen": 3,
      "extended": true,
      "extTag": "Swansea Cousin",
      "monogram": "MW",
      "relationship": "Generation III · Father’s 1st Cousin (Westron)",
      "name": "Mary Westron (Jones)",
      "dates": "Private (Swansea)",
      "place": "Swansea, Wales",
      "footnote": "Daughter of Sidney Westron",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "Verified",
      "parents": ["sidney_westron"],
      "spouse": null,
      "children": [],
      "summary": "Youngest daughter of Sidney Westron (1916–1993) and Eileen A. Seacombe (c. 1921–1966) in Swansea — first cousin to Andrew Westron; married Howard Jones in Swansea. Exact dates withheld under Privacy Mode.",
      "facts": [
        ["Status", "Private / Living details withheld under Privacy Mode"],
        ["Parents", "Sidney Westron (1916–1993) & Eileen A. Seacombe (c. 1921–1966)"],
        ["Relationship to James", "First cousin once removed (father Andrew’s first cousin)"]
      ],
      "sources": ["Verified GRO civil index convergence (Swansea; private details withheld under Privacy Mode)"]
    },

    mark_westron: {
      "id": "mark_westron",
      "gen": 2,
      "extended": true,
      "extTag": "2nd Cousin",
      "monogram": "MW",
      "relationship": "Generation II · Paternal 2nd Cousin (Westron)",
      "name": "Mark Westron",
      "dates": "Living",
      "place": "Swansea, Wales",
      "footnote": "Grandson of Sidney Westron",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "Verified",
      "parents": ["paul_westron"],
      "spouse": null,
      "children": ["kurt_aaron_westron"],
      "summary": "Son of Paul Westron and June M. Smith in Swansea — James Morton’s paternal second cousin through shared great-grandparents Arthur Alexander Westron (1886–1939) and Annie Louisa Ledster (1884–1955). All living details withheld under strict Privacy Mode.",
      "facts": [
        ["Status", "Living / Private (exact birth date & private details withheld under Privacy Mode)"],
        ["Shared Ancestors", "Arthur Alexander Westron (1886–1939) & Annie Louisa Ledster (1884–1955)"],
        ["Relationship to James", "Paternal Second Cousin (via Great-Uncle Sidney → Paul → Mark)"]
      ],
      "sources": ["Verified GRO civil index convergence (Swansea; living details withheld under Privacy Mode)"]
    },

    alison_westron: {
      "id": "alison_westron",
      "gen": 2,
      "extended": true,
      "extTag": "2nd Cousin",
      "monogram": "AW",
      "relationship": "Generation II · Paternal 2nd Cousin (Westron)",
      "name": "Alison Westron",
      "dates": "Living",
      "place": "Swansea, Wales",
      "footnote": "Granddaughter of Sidney Westron",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "Verified",
      "parents": ["paul_westron"],
      "spouse": null,
      "children": [],
      "summary": "Daughter of Paul Westron and June M. Smith in Swansea — James Morton’s paternal second cousin through shared great-grandparents Arthur Alexander Westron and Annie Louisa Ledster. All living details withheld under strict Privacy Mode.",
      "facts": [
        ["Status", "Living / Private (exact birth date & private details withheld under Privacy Mode)"],
        ["Shared Ancestors", "Arthur Alexander Westron (1886–1939) & Annie Louisa Ledster (1884–1955)"],
        ["Relationship to James", "Paternal Second Cousin (via Great-Uncle Sidney → Paul → Alison)"]
      ],
      "sources": ["Verified GRO civil index convergence (Swansea; living details withheld under Privacy Mode)"]
    },

    kurt_aaron_westron: {
      "id": "kurt_aaron_westron",
      "gen": 1,
      "extended": true,
      "extTag": "2nd Cousin 1×R",
      "monogram": "KW",
      "relationship": "Generation I · 2nd Cousin Once Removed (Westron)",
      "name": "Kurt Aaron Westron",
      "dates": "Living",
      "place": "Swansea, Wales",
      "footnote": "Great-Grandson of Sidney · Ospreys U18",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "Verified",
      "parents": ["mark_westron"],
      "spouse": null,
      "children": [],
      "summary": "Son of Mark Westron and Alison H. Williams in Swansea, and great-grandson of Fred’s elder brother Sidney Westron (1916–1993). Represented the Ospreys U18 Eyasses (Hooker #2, 2014–15) in public regional rugby reports. Sits on Generation I as Louis & Poppy Morton’s third cousin (and James’s second cousin once removed). All living details withheld under strict Privacy Mode.",
      "facts": [
        ["Status", "Living / Private (exact birth date & private details withheld under Privacy Mode)"],
        ["Public Rugby Record", "Ospreys U18 Eyasses #2 Hooker (2014–2015 regional rugby match reports at St Helen’s, Swansea)"],
        ["Shared Ancestors", "Arthur Alexander Westron (1886–1939) & Annie Louisa Ledster (1884–1955)"],
        ["Relationship", "James Morton’s 2nd cousin once removed · Louis & Poppy Morton’s 3rd cousin"]
      ],
      "sources": ["Verified GRO civil index convergence (Swansea; living details withheld under Privacy Mode)", "Ospreys Rugby & Dragons RFC public U18 match reports (2014–2015)"]
    },

    henry_j_westron: {
      "id": "henry_j_westron",
      "gen": 4,
      "extended": true,
      "monogram": "HW",
      "relationship": "Generation IV · Paternal Great-Uncle",
      "name": "Henry J. Westron",
      "dates": "Q4 1918 – Q1 1967",
      "place": "Swansea, Wales",
      "footnote": "Brother of Fred · Age 48",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "Verified",
      "parents": [
        "arthur",
        "annie"
      ],
      "spouse": null,
      "children": [],
      "summary": "Son of Arthur Alexander Westron and Annie Louisa Ledster, born in Swansea at the end of WWI (Dec Q 1918, GRO 11a/1860) and passed away in Swansea in Mar Q 1967 aged 48 (GRO 8b/664).",
      "facts": [
        [
          "GRO Birth",
          "Dec Q 1918, Swansea · Vol 11a, Page 1860 (WESTRON, Henry J · MMN: Ledster)"
        ],
        [
          "GRO Death",
          "Mar Q 1967, Swansea · Vol 8b, Page 664 (Age 48)"
        ],
        [
          "Parents",
          "Arthur Alexander Westron (1886–1939) & Annie Louisa Ledster (1884–1955)"
        ]
      ],
      "sources": [
        "FreeBMD / GRO Birth Dec 1918 (Swansea 11a/1860) & Death Mar 1967 (Swansea 8b/664)"
      ]
    },

    beryl_westron: {
      "id": "beryl_westron",
      "gen": 4,
      "extended": true,
      "monogram": "BW",
      "relationship": "Generation IV · Paternal Great-Aunt",
      "name": "Beryl Westron (Evans)",
      "dates": "b. Q2 1920 · m. 1942",
      "place": "Swansea, Wales",
      "footnote": "m. Evan E. Evans (1942)",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "Verified",
      "parents": [
        "arthur",
        "annie"
      ],
      "spouse": null,
      "children": [],
      "summary": "Daughter of Arthur Alexander Westron and Annie Louisa Ledster, born in Swansea in Q2 1920 (GRO 11a/2426, MMN: Ledster) and married Evan E. Evans in Swansea during WWII in Sep Q 1942 (GRO 11a/2416).",
      "facts": [
        [
          "GRO Birth",
          "Jun Q 1920, Swansea · Vol 11a, Page 2426 (WESTRON, Beryl · MMN: Ledster)"
        ],
        [
          "Marriage Verified",
          "Sep Q 1942, Swansea · Vol 11a, Page 2416 (WESTRON, Beryl ↔ EVANS, Evan E)"
        ],
        [
          "Parents",
          "Arthur Alexander Westron (1886–1939) & Annie Louisa Ledster (1884–1955)"
        ]
      ],
      "sources": [
        "FreeBMD / GRO Birth Jun 1920 (Swansea 11a/2426) & Marriage Sep 1942 (Swansea 11a/2416 — Evan E. Evans)"
      ]
    },

    lionel_ernest_westron: {
      "id": "lionel_ernest_westron",
      "gen": 5,
      "extended": true,
      "monogram": "LW",
      "relationship": "Generation V · Paternal 2× Great-Uncle",
      "name": "Lionel Ernest Westron",
      "dates": "Q1 1890 – Q2 1890",
      "place": "Swansea, Wales",
      "footnote": "Younger Brother of Arthur · Infant Loss",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "Verified",
      "parents": [
        "richard_henry_westron",
        "alice_jane_davies"
      ],
      "spouse": null,
      "children": [],
      "summary": "Younger brother of Arthur Alexander Westron, born in Swansea in Q1 1890 (GRO 11a/854) and lost in infancy in Q2 1890 (GRO 11a/471) shortly before his father Richard Henry Westron also passed away.",
      "facts": [
        [
          "GRO Birth",
          "Mar Q 1890, Swansea · Vol 11a, Page 854"
        ],
        [
          "GRO Death",
          "Jun Q 1890, Swansea · Vol 11a, Page 471 (Age 0)"
        ],
        [
          "Parents",
          "Richard Henry Westron (1858–bef. 1891) & Alice Jane Davies (b. c. 1859)"
        ]
      ],
      "sources": [
        "FreeBMD / GRO Birth 11a/854 (Mar 1890) & Death 11a/471 (Jun 1890), Swansea"
      ]
    },

    rebecca_ledster_1874: {
      "id": "rebecca_ledster_1874",
      "gen": 5,
      "extended": true,
      "monogram": "RL",
      "relationship": "Generation V · Paternal 2× Great-Aunt",
      "name": "Rebecca Ledster",
      "dates": "b. c. 1874",
      "place": "Swansea, Wales",
      "footnote": "Eldest Sister of Annie Louisa",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "Verified",
      "parents": [
        "john_ledster",
        "elizabeth_lewis"
      ],
      "spouse": null,
      "children": [],
      "summary": "Eldest daughter of Collier John Augustine Ledster and Elizabeth Lewis, named for her Paddington-born grandmother Rebecca Ledster.",
      "facts": [
        [
          "Birth",
          "c. 1874, Swansea (named for paternal grandmother Rebecca)"
        ],
        [
          "Parents",
          "John Augustine Ledster (1854–1938) & Elizabeth Lewis (c. 1854–1930)"
        ]
      ],
      "sources": [
        "FreeBMD / GRO Birth Index (1874 Swansea)",
        "1891 Census RG12/4470 (Turnpike Rd, Penderry)"
      ]
    },

    elizabeth_ledster_1876: {
      "id": "elizabeth_ledster_1876",
      "gen": 5,
      "extended": true,
      "monogram": "EL",
      "relationship": "Generation V · Paternal 2× Great-Aunt",
      "name": "Elizabeth Ledster",
      "dates": "b. c. 1876",
      "place": "Swansea, Wales",
      "footnote": "Sister of Annie Louisa",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "Verified",
      "parents": [
        "john_ledster",
        "elizabeth_lewis"
      ],
      "spouse": null,
      "children": [],
      "summary": "Second daughter of John Augustine Ledster and Elizabeth Lewis in Swansea.",
      "facts": [
        [
          "Birth",
          "c. 1876, Swansea"
        ],
        [
          "Parents",
          "John Augustine Ledster (1854–1938) & Elizabeth Lewis (c. 1854–1930)"
        ]
      ],
      "sources": [
        "FreeBMD / GRO Birth Index (1876 Swansea)",
        "1891 Census RG12/4470"
      ]
    },

    mary_hannah_ledster: {
      "id": "mary_hannah_ledster",
      "gen": 5,
      "extended": true,
      "monogram": "ML",
      "relationship": "Generation V · Paternal 2× Great-Aunt",
      "name": "Mary Hannah Ledster",
      "dates": "b. c. 1880",
      "place": "Kington / Leominster → Swansea",
      "footnote": "Born During Herefordshire Visit",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "Verified",
      "parents": [
        "john_ledster",
        "elizabeth_lewis"
      ],
      "spouse": null,
      "children": [],
      "summary": "Daughter of John Augustine Ledster and Elizabeth Lewis, born around 1880 in Kington/Leominster, Herefordshire — confirming the family’s ongoing ties back to grandfather Robert Ledster’s Leominster home.",
      "facts": [
        [
          "Birth",
          "c. 1880, Kington / Leominster, Herefordshire"
        ],
        [
          "Parents",
          "John Augustine Ledster (1854–1938) & Elizabeth Lewis (c. 1854–1930)"
        ]
      ],
      "sources": [
        "FreeBMD / GRO Birth Index (1880 Kington)",
        "1891 Census RG12/4470"
      ]
    },

    sarah_jane_ledster: {
      "id": "sarah_jane_ledster",
      "gen": 5,
      "extended": true,
      "monogram": "SL",
      "relationship": "Generation V · Paternal 2× Great-Aunt",
      "name": "Sarah Jane Ledster",
      "dates": "b. c. 1886",
      "place": "Penderry / Swansea, Wales",
      "footnote": "Sister of Annie Louisa",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "Verified",
      "parents": [
        "john_ledster",
        "elizabeth_lewis"
      ],
      "spouse": null,
      "children": [],
      "summary": "Daughter of John Augustine Ledster and Elizabeth Lewis, recorded at Turnpike Rd., Penderry in the 1891 Census.",
      "facts": [
        [
          "Birth",
          "c. 1886, Swansea"
        ],
        [
          "1891 Census",
          "Turnpike Rd., Penderry / Llangyfelach (RG12/4470)"
        ]
      ],
      "sources": [
        "FreeBMD / GRO Birth Index (1886 Swansea)",
        "1891 Census RG12/4470"
      ]
    },

    frances_ledster: {
      "id": "frances_ledster",
      "gen": 5,
      "extended": true,
      "monogram": "FL",
      "relationship": "Generation V · Paternal 2× Great-Aunt",
      "name": "Frances Ledster",
      "dates": "b. c. 1888",
      "place": "Penderry / Swansea, Wales",
      "footnote": "Sister of Annie Louisa",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "Verified",
      "parents": [
        "john_ledster",
        "elizabeth_lewis"
      ],
      "spouse": null,
      "children": [],
      "summary": "Daughter of John Augustine Ledster and Elizabeth Lewis, recorded at Turnpike Rd., Penderry in the 1891 Census.",
      "facts": [
        [
          "Birth",
          "c. 1888, Swansea"
        ],
        [
          "1891 Census",
          "Turnpike Rd., Penderry / Llangyfelach (RG12/4470)"
        ]
      ],
      "sources": [
        "FreeBMD / GRO Birth Index (1888 Swansea)",
        "1891 Census RG12/4470"
      ]
    },

    robert_john_ledster: {
      "id": "robert_john_ledster",
      "gen": 5,
      "extended": true,
      "monogram": "RL",
      "relationship": "Generation V · Paternal 2× Great-Uncle",
      "name": "Robert John Ledster",
      "dates": "1891 – 1912",
      "place": "Swansea, Wales",
      "footnote": "Brother of Annie Louisa · Age 21",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "Verified",
      "parents": [
        "john_ledster",
        "elizabeth_lewis"
      ],
      "spouse": null,
      "children": [],
      "summary": "Son of John Augustine Ledster and Elizabeth Lewis, named for grandfather Robert Ledster of Leominster; passed away young in Swansea in 1912 aged 21.",
      "facts": [
        [
          "Lifespan",
          "1891 – 1912, Swansea (Age ~21)"
        ],
        [
          "Parents",
          "John Augustine Ledster (1854–1938) & Elizabeth Lewis (c. 1854–1930)"
        ]
      ],
      "sources": [
        "FreeBMD / GRO Birth (1891) & Death Index (1912), Swansea"
      ]
    },

    thomas_ledster_1893: {
      "id": "thomas_ledster_1893",
      "gen": 5,
      "extended": true,
      "monogram": "TL",
      "relationship": "Generation V · Paternal 2× Great-Uncle",
      "name": "Thomas & John Ledster",
      "dates": "b. 1893",
      "place": "Swansea, Wales",
      "footnote": "1893 Ledster Twin/Sibling Births",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "Verified",
      "parents": [
        "john_ledster",
        "elizabeth_lewis"
      ],
      "spouse": null,
      "children": [],
      "summary": "Brothers Thomas and John Ledster, registered in Swansea in 1893 as sons of John Augustine Ledster and Elizabeth Lewis.",
      "facts": [
        [
          "Birth",
          "1893, Swansea (Thomas & John Ledster)"
        ],
        [
          "Parents",
          "John Augustine Ledster (1854–1938) & Elizabeth Lewis (c. 1854–1930)"
        ]
      ],
      "sources": [
        "FreeBMD / GRO Birth Indexes (1893 Swansea)"
      ]
    },

    william_henry_ledster: {
      "id": "william_henry_ledster",
      "gen": 5,
      "extended": true,
      "monogram": "WL",
      "relationship": "Generation V · Paternal 2× Great-Uncle",
      "name": "Pte. William Henry Ledster",
      "dates": "1895 – 1955",
      "place": "Swansea, Wales",
      "footnote": "WWI · 3rd Welsh Regiment",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "WWI Veteran",
      "parents": [
        "john_ledster",
        "elizabeth_lewis"
      ],
      "spouse": null,
      "children": [],
      "summary": "Son of John Augustine Ledster and Elizabeth Lewis. Born in Swansea in 1895, served during the First World War in the 3rd Battalion, Welsh Regiment, and lived until 1955 in Swansea.",
      "facts": [
        [
          "Lifespan",
          "1895 – 1955, Swansea (Age ~60)"
        ],
        [
          "WWI Service",
          "3rd Battalion, Welsh Regiment (WWI)"
        ],
        [
          "Parents",
          "John Augustine Ledster (1854–1938) & Elizabeth Lewis (c. 1854–1930)"
        ]
      ],
      "sources": [
        "FreeBMD / GRO Birth (1895) & Death (1955), Swansea",
        "WWI Service Record — 3rd Welsh Regiment"
      ]
    },

    eunice_rosamond_ledster: {
      "id": "eunice_rosamond_ledster",
      "gen": 5,
      "extended": true,
      "monogram": "EL",
      "relationship": "Generation V · Paternal 2× Great-Aunt",
      "name": "Eunice Rosamond Ledster",
      "dates": "b. 1899",
      "place": "Swansea, Wales",
      "footnote": "Youngest Sister of Annie Louisa",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "Verified",
      "parents": [
        "john_ledster",
        "elizabeth_lewis"
      ],
      "spouse": null,
      "children": [],
      "summary": "Younger daughter of John Augustine Ledster and Elizabeth Lewis, registered in Swansea in 1899 alongside brother John Thomas Ledster.",
      "facts": [
        [
          "Birth",
          "1899, Swansea"
        ],
        [
          "Parents",
          "John Augustine Ledster (1854–1938) & Elizabeth Lewis (c. 1854–1930)"
        ]
      ],
      "sources": [
        "FreeBMD / GRO Birth Index (1899 Swansea)"
      ]
    },

    john_thomas_ledster: {
      "id": "john_thomas_ledster",
      "gen": 5,
      "extended": true,
      "monogram": "JL",
      "relationship": "Generation V · Paternal 2× Great-Uncle",
      "name": "John Thomas Ledster",
      "dates": "b. 1899",
      "place": "Swansea, Wales",
      "footnote": "Youngest Brother of Annie Louisa",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "Verified",
      "parents": [
        "john_ledster",
        "elizabeth_lewis"
      ],
      "spouse": null,
      "children": [],
      "summary": "Youngest son of John Augustine Ledster and Elizabeth Lewis, registered in Swansea in 1899.",
      "facts": [
        [
          "Birth",
          "1899, Swansea"
        ],
        [
          "Parents",
          "John Augustine Ledster (1854–1938) & Elizabeth Lewis (c. 1854–1930)"
        ]
      ],
      "sources": [
        "FreeBMD / GRO Birth Index (1899 Swansea)"
      ]
    },

    hilda_m_morton_1919: {
      "id": "hilda_m_morton_1919",
      "gen": 5,
      "extended": true,
      "monogram": "HM",
      "relationship": "Generation V · Maternal Great-Aunt",
      "name": "Hilda M. Morton",
      "dates": "b. Q1 1919",
      "place": "St Thomas, Swansea, Wales",
      "footnote": "Eldest Sister of Jimmy Morton",
      "branch": "morton",
      "tier": "strong",
      "tierLabel": "GRO 11a/1823",
      "parents": [
        "gordon_ll",
        "marjorie"
      ],
      "spouse": null,
      "children": [],
      "summary": "Eldest child of WWI Gunner Bdr. Gordon Llewellyn Morton and Marjorie Newman, born in Swansea in Q1 1919 (GRO 11a/1823, MMN: Newman) and named after her aunt Hilda Margaret Morton.",
      "facts": [
        [
          "GRO Birth",
          "Mar Q 1919, Swansea · Vol 11a, Page 1823 (MMN: Newman)"
        ],
        [
          "Parents",
          "Bdr. Gordon Llewellyn Morton (1891–1967) & Marjorie Newman (1891–1974)"
        ]
      ],
      "sources": [
        "FreeBMD / GRO Birth Index Mar Q 1919 (Swansea 11a/1823, MMN Newman)"
      ]
    },

    john_d_morton: {
      "id": "john_d_morton",
      "gen": 5,
      "extended": true,
      "monogram": "JM",
      "relationship": "Generation V · Maternal Great-Uncle",
      "name": "John D. Morton",
      "dates": "b. Q3 1927",
      "place": "Fforestfach, Swansea, Wales",
      "footnote": "Brother of Jimmy · 1939 Reg. Child",
      "branch": "morton",
      "tier": "strong",
      "tierLabel": "GRO 11a/1524",
      "parents": [
        "gordon_ll",
        "marjorie"
      ],
      "spouse": null,
      "children": [],
      "summary": "Younger brother of WWII Burma veteran Jimmy Morton, born in Swansea in Q3 1927 (GRO 11a/1524, MMN: Newman) and raised at 7 Llwyn Derw, Fforestfach (the closed child entry on the 1939 Register!).",
      "facts": [
        [
          "GRO Birth",
          "Sep Q 1927, Swansea · Vol 11a, Page 1524 (MMN: Newman)"
        ],
        [
          "1939 Register",
          "7 Llwyn Derw, Fforestfach, Swansea (unlocked closed child entry)"
        ],
        [
          "Parents",
          "Bdr. Gordon Llewellyn Morton (1891–1967) & Marjorie Newman (1891–1974)"
        ]
      ],
      "sources": [
        "FreeBMD / GRO Birth Index Sep Q 1927 (Swansea 11a/1524, MMN Newman)"
      ]
    },

    jean_c_morton: {
      "id": "jean_c_morton",
      "gen": 5,
      "extended": true,
      "monogram": "JM",
      "relationship": "Generation V · Maternal Great-Aunt",
      "name": "Jean C. Morton",
      "dates": "b. Q1 1931",
      "place": "Fforestfach, Swansea, Wales",
      "footnote": "Youngest Sister of Jimmy Morton",
      "branch": "morton",
      "tier": "strong",
      "tierLabel": "GRO 11a/1428",
      "parents": [
        "gordon_ll",
        "marjorie"
      ],
      "spouse": null,
      "children": [],
      "summary": "Youngest child of Bdr. Gordon Llewellyn Morton and Marjorie Newman, born in Swansea in Q1 1931 (GRO 11a/1428, MMN: Newman) and raised at 7 Llwyn Derw, Fforestfach.",
      "facts": [
        [
          "GRO Birth",
          "Mar Q 1931, Swansea · Vol 11a, Page 1428 (MMN: Newman)"
        ],
        [
          "Parents",
          "Bdr. Gordon Llewellyn Morton (1891–1967) & Marjorie Newman (1891–1974)"
        ]
      ],
      "sources": [
        "FreeBMD / GRO Birth Index Mar Q 1931 (Swansea 11a/1428, MMN Newman)"
      ]
    },

    kenneth_skyrme: {
      "id": "kenneth_skyrme",
      "gen": 5,
      "extended": true,
      "monogram": "KS",
      "relationship": "Generation V · Maternal Great-Uncle",
      "name": "Kenneth Skyrme",
      "dates": "b. Q2 1924",
      "place": "Swansea, Wales",
      "footnote": "Brother of Violet Skyrme",
      "branch": "morton",
      "tier": "strong",
      "tierLabel": "GRO 11a/2007",
      "parents": [
        "trevor_skyrme",
        "gladys_tucker"
      ],
      "spouse": null,
      "children": [],
      "summary": "Elder brother of Merchant Navy Seaman Richard R. Skyrme and younger brother of Violet B. Skyrme (Morton), born in Swansea in Q2 1924 (GRO 11a/2007, MMN: Tucker).",
      "facts": [
        [
          "GRO Birth",
          "Jun Q 1924, Swansea · Vol 11a, Page 2007 (MMN: Tucker)"
        ],
        [
          "Parents",
          "Trevor Rowland Skyrme (1897–1957) & Gladys May Tucker (1899–1987)"
        ]
      ],
      "sources": [
        "FreeBMD / GRO Birth Index Jun Q 1924 (Swansea 11a/2007, MMN Tucker)"
      ]
    },

    richard_r_skyrme: {
      "id": "richard_r_skyrme",
      "gen": 5,
      "extended": true,
      "monogram": "RS",
      "relationship": "Generation V · Maternal Great-Uncle",
      "name": "Richard R. Skyrme",
      "dates": "b. 16 May 1926",
      "place": "Swansea · British Merchant Navy",
      "footnote": "Merchant Navy · TNA BT 372",
      "branch": "morton",
      "tier": "strong",
      "tierLabel": "TNA Merchant Navy",
      "parents": [
        "trevor_skyrme",
        "gladys_tucker"
      ],
      "spouse": null,
      "children": [],
      "summary": "Youngest child of Trevor Rowland Skyrme and Gladys May Tucker, born 16 May 1926 in Swansea (GRO Jun 1926, 11a/1860, MMN: Tucker). Documented in The National Archives as a British Merchant Navy Seaman (BT 372, Pouch R505254 / C8320048)!",
      "facts": [
        [
          "Exact Birth",
          "16 May 1926, Swansea (GRO Jun Q 1926 · Vol 11a, Page 1860 · MMN: Tucker)"
        ],
        [
          "Merchant Navy",
          "TNA BT 372 Seaman’s Pouch R505254 (Catalogue ID: C8320048)"
        ],
        [
          "Parents",
          "Trevor Rowland Skyrme (1897–1957) & Gladys May Tucker (1899–1987)"
        ]
      ],
      "sources": [
        "FreeBMD / GRO Birth Index Jun Q 1926 (Swansea 11a/1860, MMN Tucker)",
        "UK National Archives BT 372 (C8320048, Pouch R505254)"
      ],
      "links": [
        {
          "label": "TNA Merchant Navy Pouch (C8320048)",
          "url": "https://discovery.nationalarchives.gov.uk/details/r/C8320048"
        }
      ]
    },

    ivor_isaac_1923: {
      "id": "ivor_isaac_1923",
      "gen": 5,
      "extended": true,
      "monogram": "II",
      "relationship": "Generation V · Maternal Great-Uncle",
      "name": "Ivor Isaac",
      "dates": "8 Jan 1923 – Q1 1992",
      "place": "Pontardulais / Swansea, Wales",
      "footnote": "Brother of Rosemary · Age 69",
      "branch": "davies",
      "tier": "strong",
      "tierLabel": "GRO 27/1878",
      "parents": [
        "arthur_isaac",
        "sarah_rees"
      ],
      "spouse": null,
      "children": [],
      "summary": "Eldest son of Arthur Isaac and Sarah J. Rees (named after his uncle Ivor Isaac, b. 1879). Born 8 January 1923 and passed away in Swansea in Q1 1992 aged 69 (GRO Vol 27, Page 1878).",
      "facts": [
        [
          "Exact Birth",
          "8 January 1923 (confirmed on GRO Death Index, MMN: Rees)"
        ],
        [
          "GRO Death",
          "Q1 1992, Swansea · Vol 27, Page 1878 (Age 69)"
        ],
        [
          "Parents",
          "Arthur Isaac (1882–1960) & Sarah J. Rees (m. 1922)"
        ]
      ],
      "sources": [
        "FreeBMD / GRO Birth (1923, MMN Rees) & Death Index Q1 1992 (Swansea 27/1878)"
      ]
    },

    richard_j_isaac: {
      "id": "richard_j_isaac",
      "gen": 5,
      "extended": true,
      "monogram": "RI",
      "relationship": "Generation V · Maternal Great-Uncle",
      "name": "Richard J. Isaac",
      "dates": "b. 1920s–30s",
      "place": "Pontardulais / Swansea, Wales",
      "footnote": "Brother of Rosemary Isaac",
      "branch": "davies",
      "tier": "strong",
      "tierLabel": "Verified",
      "parents": [
        "arthur_isaac",
        "sarah_rees"
      ],
      "spouse": null,
      "children": [],
      "summary": "Son of Arthur Isaac and Sarah J. Rees and younger brother of Ivor and Joan Rosemary (\"Rosemary\") Isaac in the Pontardulais / Swansea Isaac family.",
      "facts": [
        [
          "Parents",
          "Arthur Isaac (1882–1960) & Sarah J. Rees (m. Q2 1922 Swansea 11a/2162)"
        ],
        [
          "Siblings",
          "Ivor Isaac (1923–1992), Joan Rosemary Isaac (1924–1984), and Elizabeth Isaac"
        ]
      ],
      "sources": [
        "FreeBMD / GRO Birth Index (Swansea, MMN Rees)"
      ]
    },

    elizabeth_isaac_c1926: {
      "id": "elizabeth_isaac_c1926",
      "gen": 5,
      "extended": true,
      "monogram": "EI",
      "relationship": "Generation V · Maternal Great-Aunt",
      "name": "Elizabeth Isaac",
      "dates": "b. 1920s–30s",
      "place": "Pontardulais / Swansea, Wales",
      "footnote": "Sister of Rosemary Isaac",
      "branch": "davies",
      "tier": "strong",
      "tierLabel": "Verified",
      "parents": [
        "arthur_isaac",
        "sarah_rees"
      ],
      "spouse": null,
      "children": [],
      "summary": "Daughter of Arthur Isaac and Sarah J. Rees and sister of Ivor, Joan Rosemary (\"Rosemary\"), and Richard J. Isaac.",
      "facts": [
        [
          "Parents",
          "Arthur Isaac (1882–1960) & Sarah J. Rees (m. Q2 1922 Swansea 11a/2162)"
        ],
        [
          "Siblings",
          "Ivor Isaac (1923–1992), Joan Rosemary Isaac (1924–1984), and Richard J. Isaac"
        ]
      ],
      "sources": [
        "FreeBMD / GRO Birth Index (Swansea, MMN Rees)"
      ]
    },

    nathaniel_james_westron: {
      "id": "nathaniel_james_westron",
      "gen": 7,
      "extended": true,
      "monogram": "NW",
      "relationship": "Generation VII · Paternal 3× Great-Uncle",
      "name": "Nathaniel James Westron",
      "dates": "b. 20 Feb 1822",
      "place": "High St, Falmouth, Cornwall",
      "footnote": "1841 Census · Cooper · Eldest Son",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "1841 Census",
      "parents": ["cornwall_westron"],
      "spouse": null,
      "children": [],
      "summary": "Eldest son of Falmouth cooper Richard Westron (1795–1872) and Talland-born Susanna Turner (1799–1877), born 20 February 1822 in Falmouth (FamilySearch M7B6-Q8T). Recorded working alongside his father as a Cooper on High Street, Falmouth in the 1841 Census (HO107/154A, age 15 rounded).",
      "facts": [
        ["Exact Birth", "20 February 1822, Falmouth, Cornwall (FamilySearch M7B6-Q8T)"],
        ["1841 Census (FreeCEN)", "HO107/154A, Fol 9, p. 10 — High St, Falmouth: Nathaniel WESTRON, age 15 (rounded), Cooper, b. Cornwall, with parents Richard & Susanna"],
        ["Parents", "Richard Westron (1795–1872, Cooper) & Susanna Turner (1799–1877, m. 26 Aug 1821 Falmouth)"]
      ],
      "sources": ["1841 Census (HO107/154A, High St, Falmouth)", "FamilySearch M7B6-Q8T & M4KB-CFP"]
    },

    helen_maria_westron: {
      "id": "helen_maria_westron",
      "gen": 7,
      "extended": true,
      "monogram": "HW",
      "relationship": "Generation VII · Paternal 3× Great-Aunt",
      "name": "Helen Maria Westron (Brobson)",
      "dates": "22 Sep 1823 – Feb 1862",
      "place": "Falmouth & Budock Water, Cornwall",
      "footnote": "m. Robert Brobson (1846) · 6 Children",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "Verified · Branch",
      "parents": ["cornwall_westron"],
      "spouse": null,
      "children": [
        "robert_james_brobson",
        "helen_m_brobson",
        "richard_thomas_brobson",
        "hannah_matilda_brobson",
        "walter_john_brobson",
        "edwin_brobson"
      ],
      "summary": "Elder sister of Falmouth artist Richard Alexander Westron, born 22 September 1823 and baptized 6 November 1823 at King Charles the Martyr, Falmouth (Cornwall OPC Film 5750457 — matching her exact age 27 on the 1851 Census!). Married Scottish-born veteran Colour Sergeant Robert Brobson (1807–1881, 65th Regiment of Foot) in Dec Q 1846 in Falmouth (GRO 9/123), raising six verified Brobson children in Budock, Cornwall before passing away in February 1862 aged 38.",
      "facts": [
        ["Exact Parish Birth & Baptism", "Born 22 September 1823 · Baptized 6 November 1823, King Charles the Martyr, Falmouth (Cornwall OPC Film 5750457 Exeter BTs & FreeREG line 2088 · matches 1851 age 27!)"],
        ["Death", "February 1862, Budock Water, Cornwall (aged 38 · FamilySearch M7BH-WP3)"],
        ["GRO Marriage Verified", "Dec Q 1846, Falmouth, Cornwall · Vol 9, Page 123 — WESTRON, Helen Maria ↔ BROBSON, Robert (Colour Sgt., 65th Regt. of Foot, Staff Sergeant of Pensioners)"],
        ["1851 Census (HO107/1911)", "Fol 321, p. 37, Sched 101 — Budock, Falmouth RD: Robert Brobson (45, b. Perth) & Helen M. Brobson (27, b. Falmouth) with eldest children Robert James (3) & Helen M. (1)"],
        ["6 Verified Brobson Children", "Robert James (1848), Helen M. (1850), Richard Thomas (1853), Hannah \"Annie\" Matilda (1857), Walter John (1858–1901), and Edwin Brobson (1861)"],
        ["Parents", "Richard Westron (1795–1872) & Susanna Turner (1799–1877)"]
      ],
      "history": "<strong>A Scottish-Cornish Military Family:</strong> Months after Colour Sergeant Robert Brobson received his Long Service and Good Conduct recommendation (24 Mar 1845, WO 102/9) following 21 years in the 65th Regiment of Foot, he settled near Pendennis Castle and married 23-year-old Helen Maria Westron in Falmouth (Dec Q 1846, GRO 9/123), founding a 6-child Cornish Brobson branch.",
      "sources": ["Cornwall OPC / Exeter BTs (Film 5750457 — b. 22 Sep 1823, bap. 6 Nov 1823 Falmouth)", "FreeBMD / GRO Marriage Index Dec 1846 (Falmouth 9/123)", "1851 Census (HO107/1911, Fol 321, p. 37 — Budock, Cornwall)", "WikiTree Brobson-10 (TNA WO 119 & WO 102/9)", "FamilySearch M7BH-WP3"]
    },

    robert_james_brobson: {
      "id": "robert_james_brobson",
      "gen": 6,
      "extended": true,
      "extTag": "Brobson Line",
      "monogram": "RB",
      "relationship": "Generation VI · 1st Cousin of Richard Henry Westron",
      "name": "Robert James Brobson",
      "dates": "b. 1848",
      "place": "Budock, Cornwall",
      "footnote": "Eldest Son of Helen Maria Westron",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "1851 Census",
      "parents": ["helen_maria_westron"],
      "spouse": null,
      "children": [],
      "summary": "Eldest son of Helen Maria Westron and Colour Sgt. Robert Brobson, born in Budock, Cornwall in 1848 (age 3 on 1851 Census HO107/1911 f.321; FamilySearch M7BH-WP3).",
      "facts": [
        ["Birth", "1848, Budock, Falmouth RD, Cornwall"],
        ["Parents", "Colour Sgt. Robert Brobson (1807–1881) & Helen Maria Westron (1826–1862)"]
      ],
      "sources": ["1851 Census (HO107/1911, Fol 321, p. 37 — Budock)", "FamilySearch M7BH-WP3"]
    },

    helen_m_brobson: {
      "id": "helen_m_brobson",
      "gen": 6,
      "extended": true,
      "extTag": "Brobson Line",
      "monogram": "HB",
      "relationship": "Generation VI · 1st Cousin of Richard Henry Westron",
      "name": "Helen M. Brobson",
      "dates": "b. 1850",
      "place": "Budock, Cornwall",
      "footnote": "Daughter of Helen Maria Westron",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "1851 Census",
      "parents": ["helen_maria_westron"],
      "spouse": null,
      "children": [],
      "summary": "Daughter of Helen Maria Westron and Colour Sgt. Robert Brobson, born in Budock, Cornwall in 1850 (age 1 on 1851 Census HO107/1911 f.321; FamilySearch M7BH-WP3).",
      "facts": [
        ["Birth", "1850, Budock, Falmouth RD, Cornwall"],
        ["Parents", "Colour Sgt. Robert Brobson (1807–1881) & Helen Maria Westron (1826–1862)"]
      ],
      "sources": ["1851 Census (HO107/1911, Fol 321, p. 37 — Budock)", "FamilySearch M7BH-WP3"]
    },

    richard_thomas_brobson: {
      "id": "richard_thomas_brobson",
      "gen": 6,
      "extended": true,
      "extTag": "Brobson Line",
      "monogram": "RB",
      "relationship": "Generation VI · 1st Cousin of Richard Henry Westron",
      "name": "Richard Thomas Brobson",
      "dates": "b. 1853",
      "place": "Budock, Cornwall",
      "footnote": "Son of Helen Maria Westron",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "FS M7BH-WP3",
      "parents": ["helen_maria_westron"],
      "spouse": null,
      "children": [],
      "summary": "Son of Helen Maria Westron and Colour Sgt. Robert Brobson, born in Cornwall in 1853 and named after maternal grandfather Richard Westron (FamilySearch M7BH-WP3).",
      "facts": [
        ["Birth", "1853, Budock / Falmouth, Cornwall"],
        ["Parents", "Colour Sgt. Robert Brobson (1807–1881) & Helen Maria Westron (1826–1862)"]
      ],
      "sources": ["FamilySearch M7BH-WP3 (1861 Census & Cornwall Parish Registers)"]
    },

    hannah_matilda_brobson: {
      "id": "hannah_matilda_brobson",
      "gen": 6,
      "extended": true,
      "extTag": "Brobson Line",
      "monogram": "HB",
      "relationship": "Generation VI · 1st Cousin of Richard Henry Westron",
      "name": "Hannah \"Annie\" Matilda Brobson",
      "dates": "b. 1857",
      "place": "Budock, Cornwall",
      "footnote": "Daughter of Helen Maria Westron",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "FS M7BH-WP3",
      "parents": ["helen_maria_westron"],
      "spouse": null,
      "children": [],
      "summary": "Daughter of Helen Maria Westron and Colour Sgt. Robert Brobson, born in Cornwall in 1857 (FamilySearch M7BH-WP3).",
      "facts": [
        ["Birth", "1857, Budock / Falmouth, Cornwall"],
        ["Parents", "Colour Sgt. Robert Brobson (1807–1881) & Helen Maria Westron (1826–1862)"]
      ],
      "sources": ["FamilySearch M7BH-WP3 (1861 Census & Cornwall Parish Registers)"]
    },

    walter_john_brobson: {
      "id": "walter_john_brobson",
      "gen": 6,
      "extended": true,
      "extTag": "Brobson Line",
      "monogram": "WB",
      "relationship": "Generation VI · 1st Cousin of Richard Henry Westron",
      "name": "Walter John Brobson",
      "dates": "1858 – 1901",
      "place": "Budock, Cornwall",
      "footnote": "Son of Helen Maria Westron · Age 43",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "FS M7BH-WP3",
      "parents": ["helen_maria_westron"],
      "spouse": null,
      "children": [],
      "summary": "Son of Helen Maria Westron and Colour Sgt. Robert Brobson, born in Cornwall in 1858 and lived until 1901 (FamilySearch M7BH-WP3).",
      "facts": [
        ["Lifespan", "1858 – 1901 (aged ~43)"],
        ["Parents", "Colour Sgt. Robert Brobson (1807–1881) & Helen Maria Westron (1826–1862)"]
      ],
      "sources": ["FamilySearch M7BH-WP3"]
    },

    edwin_brobson: {
      "id": "edwin_brobson",
      "gen": 6,
      "extended": true,
      "extTag": "Brobson Line",
      "monogram": "EB",
      "relationship": "Generation VI · 1st Cousin of Richard Henry Westron",
      "name": "Edwin Brobson",
      "dates": "b. 1861",
      "place": "Budock Water, Cornwall",
      "footnote": "Youngest Son of Helen Maria Westron",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "FS M7BH-WP3",
      "parents": ["helen_maria_westron"],
      "spouse": null,
      "children": [],
      "summary": "Youngest child of Helen Maria Westron and Colour Sgt. Robert Brobson, born in Budock Water, Cornwall in 1861 shortly before his mother’s untimely passing in February 1862 (FamilySearch M7BH-WP3).",
      "facts": [
        ["Birth", "1861, Budock Water, Cornwall"],
        ["Parents", "Colour Sgt. Robert Brobson (1807–1881) & Helen Maria Westron (1826–1862)"]
      ],
      "sources": ["FamilySearch M7BH-WP3"]
    },

    susan_turner_westron: {
      "id": "susan_turner_westron",
      "gen": 7,
      "extended": true,
      "monogram": "SW",
      "relationship": "Generation VII · Paternal 3× Great-Aunt",
      "name": "Susan Turner Westron",
      "dates": "b. 28 Oct 1827",
      "place": "Downing’s Yard, Falmouth, Cornwall",
      "footnote": "1851 Census · Tailoress · Age 23",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "1851 Census",
      "parents": ["cornwall_westron"],
      "spouse": null,
      "children": [],
      "summary": "Daughter of Richard Westron and Susanna Turner, born 28 October 1827 in Falmouth (FamilySearch M7YN-11C). Recorded living with her parents and artist brother Richard at Downing’s Yard, Falmouth in the 1851 Census (HO107/1911, aged 23, Tailoress).",
      "facts": [
        ["Exact Birth", "28 October 1827, Falmouth, Cornwall (FamilySearch M7YN-11C)"],
        ["1841 & 1851 Censuses (FreeCEN)", "1841 (High St, age 13) · 1851 (HO107/1911, Downing’s Yard): Susan WESTRON, Daughter, Unm, 23, Tailoress, b. Falmouth"],
        ["Parents", "Richard Westron (1795–1872) & Susanna Turner (1799–1877)"]
      ],
      "sources": ["1841 & 1851 Censuses (HO107/154A & HO107/1911, Falmouth)", "FamilySearch M7YN-11C & M4KB-CFP"]
    },

    john_william_turner_westron: {
      "id": "john_william_turner_westron",
      "gen": 7,
      "extended": true,
      "monogram": "JW",
      "relationship": "Generation VII · Paternal 3× Great-Uncle",
      "name": "John William Turner Westron",
      "dates": "10 Nov 1830 – Dec 1833",
      "place": "Falmouth, Cornwall",
      "footnote": "Bur. 27 Dec 1833 · Age 3y 2m",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "Parish · 1830",
      "parents": ["cornwall_westron"],
      "spouse": null,
      "children": [],
      "summary": "Son of Falmouth cooper Richard Westron and Susanna Turner, born 10 November 1830 and baptized Christmas Day (25 December 1830) at King Charles the Martyr, Falmouth (Cornwall OPC Film 5750459). Sadly lost in early childhood and buried in Falmouth on 27 December 1833 aged 3 years 2 months (CRO P63/1/59).",
      "facts": [
        ["Exact Parish Birth & Baptism", "Born 10 November 1830 · Baptized 25 December 1830, King Charles the Martyr, Falmouth (Cornwall OPC Film 5750459 Exeter BTs & FreeREG line 3348)"],
        ["Exact Parish Burial", "27 December 1833, King Charles the Martyr, Falmouth — Age 3y 2m (CRO Ref P63/1/59 & Film 5750459 Image 291)"],
        ["Parents", "Richard Westron (1795–1872, Cooper) & Susanna Turner (1799–1877)"]
      ],
      "sources": ["Cornwall OPC / Exeter BTs (Film 5750459 — bap. 25 Dec 1830 & bur. 27 Dec 1833 age 3y 2m)", "FreeREG King Charles the Martyr, Falmouth"]
    },

    james_turner_westron: {
      "id": "james_turner_westron",
      "gen": 7,
      "extended": true,
      "monogram": "JW",
      "relationship": "Generation VII · Paternal 3× Great-Uncle",
      "name": "James Turner Westron",
      "dates": "bap. 29 May 1833",
      "place": "Downing’s Yard, Falmouth, Cornwall",
      "footnote": "1851 Census · Cooper Apprentice",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "1851 Census",
      "parents": ["cornwall_westron"],
      "spouse": null,
      "children": [],
      "summary": "Younger brother of Richard Alexander Westron, baptized 29 May 1833 at King Charles the Martyr, Falmouth (Cornwall OPC Film 5750459). Followed directly in his father Richard’s footsteps — recorded at age 18 in the 1851 Census (HO107/1911, Downing’s Yard, Falmouth) as a Cooper Apprentice.",
      "facts": [
        ["Parish Baptism", "29 May 1833, King Charles the Martyr, Falmouth (Cornwall OPC Film 5750459 Exeter BTs & FreeREG line 3811 · son of Richard Westron, Cooper, & Susanna)"],
        ["1841 & 1851 Censuses (FreeCEN)", "1841 (High St, age 8) · 1851 (HO107/1911, Downing’s Yard): James WESTRON, Son, age 18, Cooper Apprentice, b. Falmouth"],
        ["Parents", "Richard Westron (1795–1872, Cooper) & Susanna Turner (1799–1877)"]
      ],
      "sources": ["Cornwall OPC / Exeter BTs (Film 5750459 — bap. 29 May 1833 Falmouth)", "1841 & 1851 Censuses (HO107/154A & HO107/1911, Falmouth)", "FamilySearch M7YL-RPV"]
    },

    cecilia_jane_westron: {
      "id": "cecilia_jane_westron",
      "gen": 7,
      "extended": true,
      "monogram": "CW",
      "relationship": "Generation VII · Paternal 3× Great-Aunt",
      "name": "Cecilia Jane Westron (Horn)",
      "dates": "1839 – Apr 1925",
      "place": "Falmouth, Cornwall → Sidmouth, Devon",
      "footnote": "m. George Horn (1858) · 3 Children",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "Verified · Branch",
      "parents": ["cornwall_westron"],
      "spouse": null,
      "children": [
        "james_frederick_horn",
        "cecilia_horn",
        "mary_a_horn"
      ],
      "summary": "Youngest of the seven children of Falmouth cooper Richard Westron and Susanna Turner, born in Falmouth in 1839 (FamilySearch PZ6T-K2R). Married George Horn (1832–1913) on 11 May 1858 in Falmouth (GRO Jun Q 1858 5c/307), relocating to Sidmouth, Devon where she lived for ~40 years and raised three children before passing away in April 1925 aged 86.",
      "facts": [
        ["Lifespan", "1839, Falmouth, Cornwall – April 1925, Sidmouth, Devon (aged 86 · FamilySearch PZ6T-K2R)"],
        ["GRO Marriage Verified", "11 May 1858 (GRO Jun Q 1858, Falmouth · Vol 5c, Page 307) — WESTRON, Cecilia Jane ↔ HORN, George (1832–1913)"],
        ["1851 & 1891 Residences", "Downing’s Yard, Falmouth (1851, age 14) → Sidmouth, Devon (~40 years; buried Sidmouth)"],
        ["3 Verified Horn Children", "James Frederick Horn (1859–1918), Cecilia Horn (b. 1863), and Mary A. Horn (b. 1865)"],
        ["Parents", "Richard Westron (1795–1872) & Susanna Turner (1799–1877)"]
      ],
      "sources": ["FreeBMD / GRO Marriage Index Jun 1858 (Falmouth 5c/307 — George Horn)", "1851 Census (HO107/1911, Falmouth)", "FamilySearch PZ6T-K2R (1891 Census & Sidmouth Burial)"]
    },

    james_frederick_horn: {
      "id": "james_frederick_horn",
      "gen": 6,
      "extended": true,
      "extTag": "Horn Line",
      "monogram": "JH",
      "relationship": "Generation VI · 1st Cousin of Richard Henry Westron",
      "name": "James Frederick Horn",
      "dates": "1859 – 1918",
      "place": "Devon (Sidmouth), England",
      "footnote": "Son of Cecilia Jane Westron · Age 59",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "FS PZ6T-K2R",
      "parents": ["cecilia_jane_westron"],
      "spouse": null,
      "children": [],
      "summary": "Eldest child of Cecilia Jane Westron and George Horn, born in 1859 and lived until 1918 (FamilySearch PZ6T-K2R).",
      "facts": [
        ["Lifespan", "1859 – 1918 (aged ~59)"],
        ["Parents", "George Horn (1832–1913) & Cecilia Jane Westron (1839–1925, Sidmouth, Devon)"]
      ],
      "sources": ["FamilySearch PZ6T-K2R"]
    },

    cecilia_horn: {
      "id": "cecilia_horn",
      "gen": 6,
      "extended": true,
      "extTag": "Horn Line",
      "monogram": "CH",
      "relationship": "Generation VI · 1st Cousin of Richard Henry Westron",
      "name": "Cecilia Horn",
      "dates": "b. 1863",
      "place": "Sidmouth, Devon",
      "footnote": "Daughter of Cecilia Jane Westron",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "FS PZ6T-K2R",
      "parents": ["cecilia_jane_westron"],
      "spouse": null,
      "children": [],
      "summary": "Daughter of Cecilia Jane Westron and George Horn of Sidmouth, Devon, born in 1863 (FamilySearch PZ6T-K2R).",
      "facts": [
        ["Birth", "1863, Devon"],
        ["Parents", "George Horn (1832–1913) & Cecilia Jane Westron (1839–1925)"]
      ],
      "sources": ["FamilySearch PZ6T-K2R"]
    },

    mary_a_horn: {
      "id": "mary_a_horn",
      "gen": 6,
      "extended": true,
      "extTag": "Horn Line",
      "monogram": "MH",
      "relationship": "Generation VI · 1st Cousin of Richard Henry Westron",
      "name": "Mary A. Horn",
      "dates": "b. 1865",
      "place": "Sidmouth, Devon",
      "footnote": "Daughter of Cecilia Jane Westron",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "FS PZ6T-K2R",
      "parents": ["cecilia_jane_westron"],
      "spouse": null,
      "children": [],
      "summary": "Youngest child of Cecilia Jane Westron and George Horn of Sidmouth, Devon, born in 1865 (FamilySearch PZ6T-K2R).",
      "facts": [
        ["Birth", "1865, Devon"],
        ["Parents", "George Horn (1832–1913) & Cecilia Jane Westron (1839–1925)"]
      ],
      "sources": ["FamilySearch PZ6T-K2R"]
    },

    mary_jane_westron: {
      "id": "mary_jane_westron",
      "gen": 6,
      "extended": true,
      "extTag": "USA Branch",
      "monogram": "MW",
      "relationship": "Generation VI · Paternal 2× Great-Aunt",
      "name": "Mary Jane Westron (Homer)",
      "dates": "Q4 1860 – 1951",
      "place": "Falmouth → Winthrop, MA, USA",
      "footnote": "m. F. H. Homer (1883 Boston) · Age 90",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "Verified · USA",
      "parents": [
        "richard_alex_westron",
        "mary_ann_burton"
      ],
      "spouse": null,
      "children": ["ethel_homer", "hattie_homer"],
      "summary": "Daughter of Falmouth artist & mariner Richard Alexander Westron and Mary Ann Burton, born in Falmouth in Q4 1860 (GRO 5c/194). Emigrated to Boston, Massachusetts after her father’s 1872 passing, marrying Frederick Holmes Homer (1857–1937) on 1 September 1883 in Boston. Lived over 30 years in Winthrop, Massachusetts, raised daughters Ethel and Hattie Homer, and lived to age ~90 (d. 1951, buried Winthrop Cemetery, MA · FamilySearch G5QL-XKC)!",
      "facts": [
        ["GRO Birth", "Dec Q 1860, Falmouth, Cornwall · Vol 5c, Page 194 (WESTRON, Mary Jane)"],
        ["US Marriage Verified", "1 September 1883, Boston, Suffolk, Massachusetts — Mary Jane Westron ↔ Frederick Holmes Homer (1857–1937)"],
        ["Death & Burial", "1951 (aged ~90), Winthrop Cemetery, Suffolk, Massachusetts, USA (FamilySearch G5QL-XKC)"],
        ["2 American Daughters", "Ethel Homer (b. 1886, MA) & Hattie Homer (b. 1890, MA)"],
        ["Parents", "Richard Alexander Westron (1825–1872) & Mary Ann Burton (1833–1920, buried Winthrop, MA)"]
      ],
      "sources": [
        "FreeBMD / GRO Birth Index Dec Q 1860 (Falmouth 5c/194)",
        "FamilySearch G5QL-XKC (1883 Boston Marriage, US Censuses & Winthrop Cemetery MA)"
      ]
    },

    ethel_homer: {
      "id": "ethel_homer",
      "gen": 5,
      "extended": true,
      "extTag": "USA · Homer",
      "monogram": "EH",
      "relationship": "Generation V · American 1st Cousin of Arthur Westron",
      "name": "Ethel Homer",
      "dates": "b. 1886 (Deceased)",
      "place": "Winthrop, Massachusetts, USA",
      "footnote": "Daughter of Mary Jane Westron",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "FS G5QL-XKC",
      "parents": ["mary_jane_westron"],
      "spouse": null,
      "children": [],
      "summary": "American first cousin of Arthur Alexander Westron (born the exact same year, 1886!), daughter of Cornish-born Mary Jane Westron and Frederick Holmes Homer of Winthrop, Massachusetts (FamilySearch G5QL-XKC).",
      "facts": [
        ["Birth", "1886, Massachusetts, USA (exact same year Arthur Alexander Westron was born in Liverpool!)"],
        ["Parents", "Frederick Holmes Homer (1857–1937) & Mary Jane Westron (1860–1951)"]
      ],
      "sources": ["FamilySearch G5QL-XKC"]
    },

    hattie_homer: {
      "id": "hattie_homer",
      "gen": 5,
      "extended": true,
      "extTag": "USA · Homer",
      "monogram": "HH",
      "relationship": "Generation V · American 1st Cousin of Arthur Westron",
      "name": "Hattie Homer",
      "dates": "b. 1890 (Deceased)",
      "place": "Winthrop, Massachusetts, USA",
      "footnote": "Daughter of Mary Jane Westron",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "FS G5QL-XKC",
      "parents": ["mary_jane_westron"],
      "spouse": null,
      "children": [],
      "summary": "American first cousin of Arthur Alexander Westron, younger daughter of Mary Jane Westron and Frederick Holmes Homer of Winthrop, Massachusetts, born in 1890 (FamilySearch G5QL-XKC).",
      "facts": [
        ["Birth", "1890, Massachusetts, USA"],
        ["Parents", "Frederick Holmes Homer (1857–1937) & Mary Jane Westron (1860–1951)"]
      ],
      "sources": ["FamilySearch G5QL-XKC"]
    },

    thomas_john_burton_westron: {
      "id": "thomas_john_burton_westron",
      "gen": 6,
      "extended": true,
      "monogram": "TW",
      "relationship": "Generation VI · Paternal 2× Great-Uncle",
      "name": "Thomas John Burton Westron",
      "dates": "b. Q2 1863",
      "place": "Falmouth, Cornwall",
      "footnote": "Proved Mother’s Maiden Name BURTON",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "GRO 5c/218",
      "parents": [
        "richard_alex_westron",
        "mary_ann_burton"
      ],
      "spouse": null,
      "children": [],
      "summary": "Son of Richard Alexander Westron and Mary Ann Burton, registered in Falmouth in Q2 1863 (GRO Vol 5c, Page 218). Carrying his mother’s maiden name \"Burton\" as his middle name clinched the 1856 Helston marriage match!",
      "facts": [
        ["GRO Birth", "Jun Q 1863, Falmouth, Cornwall · Vol 5c, Page 218"],
        ["Genealogical Significance", "Middle name \"Burton\" proved Mary Ann Burton (m. Dec Q 1856 Helston 5c/389) was the exact mother"],
        ["Parents", "Richard Alexander Westron (1825–1872) & Mary Ann Burton (1833–1920)"]
      ],
      "sources": [
        "FreeBMD / GRO Birth Index Jun Q 1863 (Falmouth 5c/218)"
      ]
    },

    bessie_burton_westron: {
      "id": "bessie_burton_westron",
      "gen": 6,
      "extended": true,
      "extTag": "USA Branch",
      "monogram": "BW",
      "relationship": "Generation VI · Paternal 2× Great-Aunt",
      "name": "Bessie Burton Westron (Pendleton)",
      "dates": "b. 1867 (Deceased)",
      "place": "Penzance / Liverpool → Somerville, MA",
      "footnote": "m. W. M. Pendleton · 3 US Children",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "Verified · USA",
      "parents": ["richard_alex_westron", "mary_ann_burton"],
      "spouse": null,
      "children": ["helen_homer_pendleton", "bessie_b_pendleton", "ethel_maude_pendleton"],
      "summary": "Daughter of Richard Alexander Westron and Mary Ann Burton, registered in Penzance in Q1 1867 (GRO 5c/345; FamilySearch K648-QH7 also notes Kirkdale, Lancashire 19 Aug 1867). Emigrated to Massachusetts with her mother and sisters, marrying Washington Montgomery Pendleton (1842–1905) and living in Winthrop (1900) and Somerville, Massachusetts (1930) with three daughters.",
      "facts": [
        ["GRO Birth", "Mar Q 1867, Penzance, Cornwall · Vol 5c, Page 345 (WESTRON, Bessie Burton · also listed 19 Aug 1867 Kirkdale on FS K648-QH7)"],
        ["US Marriage & Homes", "Married Washington Montgomery Pendleton (1842–1905); resided Winthrop, MA (1900 Census) & Somerville, MA (1930 Census)"],
        ["3 American Daughters", "Helen Homer Pendleton (1894–1895), Bessie B. Pendleton (b. 1896), and Ethel Maude Pendleton (b. 1896)"],
        ["Parents", "Richard Alexander Westron (1825–1872) & Mary Ann Burton (1833–1920)"]
      ],
      "sources": ["FreeBMD / GRO Birth Index Mar Q 1867 (Penzance 5c/345)", "FamilySearch K648-QH7 (1900 Winthrop & 1930 Somerville MA Censuses)"]
    },

    helen_homer_pendleton: {
      "id": "helen_homer_pendleton",
      "gen": 5,
      "extended": true,
      "extTag": "USA · Pendleton",
      "monogram": "HP",
      "relationship": "Generation V · American 1st Cousin of Arthur Westron",
      "name": "Helen Homer Pendleton",
      "dates": "1894 – 1895",
      "place": "Winthrop, Massachusetts, USA",
      "footnote": "Infant Loss · Named for Aunt Homer",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "FS K648-QH7",
      "parents": ["bessie_burton_westron"],
      "spouse": null,
      "children": [],
      "summary": "Eldest daughter of Bessie Burton Westron and Washington Montgomery Pendleton in Massachusetts (1894–1895), carrying the middle name \"Homer\" in tribute to Bessie’s elder sister Mary Jane (Westron) Homer in Winthrop, MA (FamilySearch K648-QH7).",
      "facts": [
        ["Lifespan", "1894 – 1895, Massachusetts, USA (infant loss)"],
        ["Parents", "Washington Montgomery Pendleton (1842–1905) & Bessie Burton Westron (b. 1867)"]
      ],
      "sources": ["FamilySearch K648-QH7"]
    },

    bessie_b_pendleton: {
      "id": "bessie_b_pendleton",
      "gen": 5,
      "extended": true,
      "extTag": "USA · Pendleton",
      "monogram": "BP",
      "relationship": "Generation V · American 1st Cousin of Arthur Westron",
      "name": "Bessie B. Pendleton",
      "dates": "b. 1896 (Deceased)",
      "place": "Winthrop & Somerville, MA, USA",
      "footnote": "Daughter of Bessie Burton Westron",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "FS K648-QH7",
      "parents": ["bessie_burton_westron"],
      "spouse": null,
      "children": [],
      "summary": "American first cousin of Arthur Alexander Westron, daughter of Bessie Burton Westron and Washington Montgomery Pendleton, born in Massachusetts in 1896 (FamilySearch K648-QH7).",
      "facts": [
        ["Birth", "1896, Massachusetts, USA"],
        ["Parents", "Washington Montgomery Pendleton (1842–1905) & Bessie Burton Westron (b. 1867)"]
      ],
      "sources": ["FamilySearch K648-QH7"]
    },

    ethel_maude_pendleton: {
      "id": "ethel_maude_pendleton",
      "gen": 5,
      "extended": true,
      "extTag": "USA · Pendleton",
      "monogram": "EP",
      "relationship": "Generation V · American 1st Cousin of Arthur Westron",
      "name": "Ethel Maude Pendleton",
      "dates": "b. 1896 (Deceased)",
      "place": "Winthrop & Somerville, MA, USA",
      "footnote": "Daughter of Bessie Burton Westron",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "FS K648-QH7",
      "parents": ["bessie_burton_westron"],
      "spouse": null,
      "children": [],
      "summary": "American first cousin of Arthur Alexander Westron, daughter of Bessie Burton Westron and Washington Montgomery Pendleton, born in Massachusetts in 1896 (FamilySearch K648-QH7).",
      "facts": [
        ["Birth", "1896, Massachusetts, USA"],
        ["Parents", "Washington Montgomery Pendleton (1842–1905) & Bessie Burton Westron (b. 1867)"]
      ],
      "sources": ["FamilySearch K648-QH7"]
    },

    helen_turner_westron: {
      "id": "helen_turner_westron",
      "gen": 6,
      "extended": true,
      "extTag": "USA Branch",
      "monogram": "HW",
      "relationship": "Generation VI · Paternal 2× Great-Aunt",
      "name": "Helen (\"Ellen\") Turner Westron (Stowell)",
      "dates": "Q1 1870 – 11 Jun 1904",
      "place": "West Derby, Liverpool → Winthrop, MA",
      "footnote": "m. C. W. Stowell (1890 MA) · Age 35",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "Verified · USA",
      "parents": ["richard_alex_westron", "mary_ann_burton"],
      "spouse": null,
      "children": [],
      "summary": "Daughter of Richard Alexander Westron and Mary Ann Burton, registered as Ellen Turner Westron in West Derby, Liverpool in Q1 1870 (GRO 8b/360; carrying grandmother Susanna Turner’s maiden name!). Emigrated to Massachusetts with her mother and sisters, marrying Charles Winthrop Stowell on 17 December 1890 in Massachusetts before passing away on 11 June 1904 in Essex, MA aged 35 (buried Winthrop Cemetery, MA · FamilySearch K4JZ-V3T).",
      "facts": [
        ["GRO Birth", "Mar Q 1870, West Derby (Liverpool), Lancashire · Vol 8b, Page 360 (WESTRON, Ellen Turner)"],
        ["US Marriage Verified", "17 December 1890, Massachusetts — Helen Turner Westron ↔ Charles Winthrop Stowell (b. 1870)"],
        ["Death & Burial", "11 June 1904, Essex, Essex County, Massachusetts (aged 35; buried Winthrop Cemetery, Suffolk, MA · FamilySearch K4JZ-V3T)"],
        ["Parents", "Richard Alexander Westron (1825–1872) & Mary Ann Burton (1833–1920)"]
      ],
      "sources": ["FreeBMD / GRO Birth Index Mar Q 1870 (W.Derby 8b/360)", "FamilySearch K4JZ-V3T (1890 MA Marriage & Winthrop Cemetery Burial)"]
    },

    henrietta_nicholls_westron: {
      "id": "henrietta_nicholls_westron",
      "gen": 6,
      "extended": true,
      "monogram": "HW",
      "relationship": "Generation VI · Paternal 2× Great-Aunt",
      "name": "Henrietta Nicholls Westron",
      "dates": "Q2 1873 (chr. 5 Jun 1873)",
      "place": "Kirkdale / West Derby, Liverpool",
      "footnote": "Born Posthumously · GRO 8b/389",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "GRO 8b/389",
      "parents": ["richard_alex_westron", "mary_ann_burton"],
      "spouse": null,
      "children": [],
      "summary": "Youngest child of Richard Alexander Westron and Mary Ann Burton, registered in West Derby, Liverpool in Q2 1873 (GRO 8b/389) and christened on 5 June 1873 in Kirkdale, Lancashire (FamilySearch 9HSV-M7C) — arriving six months after her father’s untimely death in November 1872.",
      "facts": [
        ["GRO Birth & Christening", "Jun Q 1873, West Derby (Liverpool) · Vol 8b, Page 389 (WESTRON, Henrietta Nicholls) · Christened 5 June 1873, Kirkdale, Lancashire"],
        ["Posthumous Birth", "Born ~6 months after father Richard Alexander Westron died on 26 November 1872"],
        ["Parents", "Richard Alexander Westron (1825–1872) & Mary Ann Burton (1833–1920)"]
      ],
      "sources": ["FreeBMD / GRO Birth Index Jun Q 1873 (W.Derby 8b/389)", "FamilySearch 9HSV-M7C (Kirkdale Christening 5 Jun 1873)"]
    },

    william_robert_ledster: {
      "id": "william_robert_ledster",
      "gen": 6,
      "extended": true,
      "monogram": "WL",
      "relationship": "Generation VI · Paternal 3× Great-Uncle",
      "name": "William Robert Ledster",
      "dates": "1856 – 1938",
      "place": "Leominster, Herefordshire",
      "footnote": "Brother of John Augustine · Age 82",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "1871 Census",
      "parents": [
        "robert_ledster",
        "rebecca_ledster"
      ],
      "spouse": null,
      "children": [],
      "summary": "Second son of Robert and Rebecca Ledster, recorded as \"Robert Wm\" (age 15) at 113 Bridge Street, Leominster in the 1871 Census (RG10/2715); lived in Leominster to age 82 (1938).",
      "facts": [
        [
          "Lifespan",
          "1856 – 1938, Leominster, Herefordshire (Age ~82)"
        ],
        [
          "1871 Census",
          "113 Bridge Street, Leominster (RG10/2715, age 15)"
        ],
        [
          "Parents",
          "Robert Ledster (c. 1829–1888) & Rebecca (c. 1825–1897)"
        ]
      ],
      "sources": [
        "1871 Census RG10/2715 (Leominster)",
        "FreeBMD / GRO Indexes (Leominster)"
      ]
    },

    elizabeth_rebecca_ledster: {
      "id": "elizabeth_rebecca_ledster",
      "gen": 6,
      "extended": true,
      "monogram": "EL",
      "relationship": "Generation VI · Paternal 3× Great-Aunt",
      "name": "Elizabeth Rebecca Ledster",
      "dates": "b. c. 1860",
      "place": "Leominster, Herefordshire",
      "footnote": "1871 Census · 113 Bridge St",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "1871 Census",
      "parents": [
        "robert_ledster",
        "rebecca_ledster"
      ],
      "spouse": null,
      "children": [],
      "summary": "Daughter of Robert and Rebecca Ledster, recorded age 11 at 113 Bridge Street, Leominster in the 1871 Census (RG10/2715).",
      "facts": [
        [
          "Birth",
          "c. 1860, Leominster, Herefordshire"
        ],
        [
          "1871 Census",
          "113 Bridge Street, Leominster (RG10/2715, age 11)"
        ]
      ],
      "sources": [
        "1871 Census RG10/2715 (Leominster)"
      ]
    },

    louisa_ledster: {
      "id": "louisa_ledster",
      "gen": 6,
      "extended": true,
      "monogram": "LL",
      "relationship": "Generation VI · Paternal 3× Great-Aunt",
      "name": "Louisa Ledster",
      "dates": "b. c. 1862",
      "place": "Leominster, Herefordshire",
      "footnote": "1871 Census · 113 Bridge St",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "1871 Census",
      "parents": [
        "robert_ledster",
        "rebecca_ledster"
      ],
      "spouse": null,
      "children": [],
      "summary": "Daughter of Robert and Rebecca Ledster, recorded age 9 at 113 Bridge Street, Leominster in the 1871 Census (RG10/2715).",
      "facts": [
        [
          "Birth",
          "c. 1862, Leominster, Herefordshire"
        ],
        [
          "1871 Census",
          "113 Bridge Street, Leominster (RG10/2715, age 9)"
        ]
      ],
      "sources": [
        "1871 Census RG10/2715 (Leominster)"
      ]
    },

    thomas_henry_ledster: {
      "id": "thomas_henry_ledster",
      "gen": 6,
      "extended": true,
      "monogram": "TL",
      "relationship": "Generation VI · Paternal 3× Great-Uncle",
      "name": "Thomas Henry Ledster",
      "dates": "b. c. 1865",
      "place": "Leominster, Herefordshire",
      "footnote": "1871 Census · 113 Bridge St",
      "branch": "paternal",
      "tier": "strong",
      "tierLabel": "1871 Census",
      "parents": [
        "robert_ledster",
        "rebecca_ledster"
      ],
      "spouse": null,
      "children": [],
      "summary": "Youngest son of Robert and Rebecca Ledster, recorded age 7 at 113 Bridge Street, Leominster in the 1871 Census (RG10/2715).",
      "facts": [
        [
          "Birth",
          "c. 1865, Leominster, Herefordshire"
        ],
        [
          "1871 Census",
          "113 Bridge Street, Leominster (RG10/2715, age 7)"
        ]
      ],
      "sources": [
        "1871 Census RG10/2715 (Leominster)"
      ]
    },

    george_henry_morton: {
      "id": "george_henry_morton",
      "gen": 6,
      "extended": true,
      "monogram": "GM",
      "relationship": "Generation VI · Maternal 2× Great-Uncle",
      "name": "George Henry Morton",
      "dates": "bap. 1875",
      "place": "St Thomas, Swansea, Wales",
      "footnote": "Eldest Brother of Bdr. Gordon",
      "branch": "morton",
      "tier": "strong",
      "tierLabel": "1901 Census",
      "parents": [
        "henry_morton",
        "helen_morton"
      ],
      "spouse": null,
      "children": [],
      "summary": "Eldest son of Railway Joiner Henry Morton (b. Polesworth) and Helen Virtue Key (b. Polwarth), baptised in 1875 and recorded in the 1901 Swansea Census.",
      "facts": [
        [
          "Birth / Baptism",
          "Baptised 1875; recorded in 1901 Swansea Census"
        ],
        [
          "Parents",
          "Henry Morton (b. 1846 Polesworth) & Helen Virtue Key (b. c. 1853 Polwarth)"
        ]
      ],
      "sources": [
        "1901 Census (Swansea, FamilySearch)",
        "Swansea Parish Baptism Record (1875)"
      ]
    },

    jessie_mary_morton: {
      "id": "jessie_mary_morton",
      "gen": 6,
      "extended": true,
      "monogram": "JM",
      "relationship": "Generation VI · Maternal 2× Great-Aunt",
      "name": "Jessie Mary Morton",
      "dates": "b. c. 1877",
      "place": "St Thomas, Swansea, Wales",
      "footnote": "Eldest Sister of Bdr. Gordon",
      "branch": "morton",
      "tier": "strong",
      "tierLabel": "Verified",
      "parents": [
        "henry_morton",
        "helen_morton"
      ],
      "spouse": null,
      "children": [],
      "summary": "Eldest daughter of Henry Morton and Helen Virtue Key in the St Thomas, Swansea Morton household.",
      "facts": [
        [
          "Birth",
          "c. 1877, Swansea"
        ],
        [
          "Parents",
          "Henry Morton (b. 1846 Polesworth) & Helen Virtue Key (b. c. 1853 Polwarth)"
        ]
      ],
      "sources": [
        "FamilySearch / Swansea Parish & Census Records"
      ]
    },

    james_morton_1881: {
      "id": "james_morton_1881",
      "gen": 6,
      "extended": true,
      "monogram": "JM",
      "relationship": "Generation VI · Maternal 2× Great-Uncle",
      "name": "James Morton",
      "dates": "b. c. 1881",
      "place": "St Thomas, Swansea, Wales",
      "footnote": "Brother of Bdr. Gordon · 1901 Census",
      "branch": "morton",
      "tier": "strong",
      "tierLabel": "1901 Census",
      "parents": [
        "henry_morton",
        "helen_morton"
      ],
      "spouse": null,
      "children": [],
      "summary": "Son of Railway Joiner Henry Morton and Helen Virtue Key, recorded in the 1901 Swansea Census alongside his parents and six siblings.",
      "facts": [
        [
          "Birth",
          "c. 1881, Swansea"
        ],
        [
          "1901 Census",
          "St Thomas, Swansea (household of Henry & Helen V. Morton)"
        ]
      ],
      "sources": [
        "1901 Census (Swansea, FamilySearch)"
      ]
    },

    william_john_morton: {
      "id": "william_john_morton",
      "gen": 6,
      "extended": true,
      "monogram": "WM",
      "relationship": "Generation VI · Maternal 2× Great-Uncle",
      "name": "William John Morton",
      "dates": "b. c. 1884",
      "place": "St Thomas, Swansea, Wales",
      "footnote": "Brother of Bdr. Gordon · 1901 Census",
      "branch": "morton",
      "tier": "strong",
      "tierLabel": "1901 Census",
      "parents": [
        "henry_morton",
        "helen_morton"
      ],
      "spouse": null,
      "children": [],
      "summary": "Son of Henry Morton and Helen Virtue Key, recorded in the 1901 Swansea Census.",
      "facts": [
        [
          "Birth",
          "c. 1884, Swansea"
        ],
        [
          "1901 Census",
          "St Thomas, Swansea (household of Henry & Helen V. Morton)"
        ]
      ],
      "sources": [
        "1901 Census (Swansea, FamilySearch)"
      ]
    },

    sarah_helen_morton: {
      "id": "sarah_helen_morton",
      "gen": 6,
      "extended": true,
      "monogram": "SM",
      "relationship": "Generation VI · Maternal 2× Great-Aunt",
      "name": "Sarah Helen Morton",
      "dates": "b. c. 1889",
      "place": "St Thomas, Swansea, Wales",
      "footnote": "Named for Both Grandmothers · 1901–11",
      "branch": "morton",
      "tier": "strong",
      "tierLabel": "1901 & 1911 Census",
      "parents": [
        "henry_morton",
        "helen_morton"
      ],
      "spouse": null,
      "children": [],
      "summary": "Daughter of Henry Morton and Helen Virtue Key — carrying the names of BOTH her Warwickshire grandmother Sarah Atkins and her Scottish Borders mother Helen Virtue Key! Recorded in both the 1901 and 1911 Swansea Censuses.",
      "facts": [
        [
          "Birth",
          "c. 1889, Swansea"
        ],
        [
          "Censuses",
          "1901 & 1911 Censuses, St Thomas, Swansea"
        ]
      ],
      "sources": [
        "1901 & 1911 England and Wales Censuses (St Thomas, Swansea)"
      ]
    },

    hilda_margaret_morton: {
      "id": "hilda_margaret_morton",
      "gen": 6,
      "extended": true,
      "monogram": "HM",
      "relationship": "Generation VI · Maternal 2× Great-Aunt",
      "name": "Hilda Margaret Morton",
      "dates": "b. c. 1893",
      "place": "St Thomas, Swansea, Wales",
      "footnote": "Sister of Bdr. Gordon · 1901–11",
      "branch": "morton",
      "tier": "strong",
      "tierLabel": "1901 & 1911 Census",
      "parents": [
        "henry_morton",
        "helen_morton"
      ],
      "spouse": null,
      "children": [],
      "summary": "Younger sister of Bdr. Gordon Llewellyn Morton (who later named his own eldest daughter Hilda M. Morton after her!). Recorded in both the 1901 and 1911 St Thomas, Swansea Censuses.",
      "facts": [
        [
          "Birth",
          "c. 1893, Swansea"
        ],
        [
          "Censuses",
          "1901 & 1911 Censuses, St Thomas, Swansea"
        ]
      ],
      "sources": [
        "1901 & 1911 England and Wales Censuses (St Thomas, Swansea)"
      ]
    },

    elsie_virtue_morton: {
      "id": "elsie_virtue_morton",
      "gen": 6,
      "extended": true,
      "monogram": "EM",
      "relationship": "Generation VI · Maternal 2× Great-Aunt",
      "name": "Elsie Virtue Morton",
      "dates": "b. c. 1896",
      "place": "St Thomas, Swansea, Wales",
      "footnote": "Carried Scottish Middle Name \"Virtue\"",
      "branch": "morton",
      "tier": "strong",
      "tierLabel": "1901 & 1911 Census",
      "parents": [
        "henry_morton",
        "helen_morton"
      ],
      "spouse": null,
      "children": [],
      "summary": "Youngest daughter of Henry Morton and Helen Virtue Key, recorded in the 1901 and 1911 St Thomas, Swansea Censuses. She inherited her mother’s distinctive Scottish Borders middle name \"Virtue\" from Polwarth, Berwickshire.",
      "facts": [
        [
          "Birth",
          "c. 1896, Swansea"
        ],
        [
          "Naming Heritage",
          "Inherited middle name \"Virtue\" directly from Polwarth-born mother Helen Virtue Key"
        ],
        [
          "Censuses",
          "1901 & 1911 Censuses, St Thomas, Swansea"
        ]
      ],
      "sources": [
        "1901 & 1911 England and Wales Censuses (St Thomas, Swansea)"
      ]
    },

    john_cecil_skyrme: {
      "id": "john_cecil_skyrme",
      "gen": 6,
      "extended": true,
      "monogram": "JS",
      "relationship": "Generation VI · Maternal 2× Great-Uncle",
      "name": "John Cecil Skyrme",
      "dates": "b. Q2 1899",
      "place": "Swansea, Wales",
      "footnote": "Brother of Trevor Skyrme · 11a/1020",
      "branch": "morton",
      "tier": "strong",
      "tierLabel": "GRO 11a/1020",
      "parents": [
        "thomas_skyrme",
        "margaretta_perkins"
      ],
      "spouse": null,
      "children": [],
      "summary": "Second son of Thomas R. Skyrme and Margaretta Perkins, registered in Swansea in Q2 1899 (GRO Vol 11a, Page 1020).",
      "facts": [
        [
          "GRO Birth",
          "Jun Q 1899, Swansea · Vol 11a, Page 1020"
        ],
        [
          "Parents",
          "Thomas R. Skyrme (c. 1861–1914) & Margaretta Perkins (1863–1955)"
        ]
      ],
      "sources": [
        "FreeBMD / GRO Birth Index Jun Q 1899 (Swansea 11a/1020)"
      ]
    },

    margretta_louisa_skyrme: {
      "id": "margretta_louisa_skyrme",
      "gen": 6,
      "extended": true,
      "monogram": "MS",
      "relationship": "Generation VI · Maternal 2× Great-Aunt",
      "name": "Margretta Louisa Skyrme",
      "dates": "b. Q3 1901",
      "place": "Swansea, Wales",
      "footnote": "Named for Mother Margaretta · 11a/1063",
      "branch": "morton",
      "tier": "strong",
      "tierLabel": "GRO 11a/1063",
      "parents": [
        "thomas_skyrme",
        "margaretta_perkins"
      ],
      "spouse": null,
      "children": [],
      "summary": "Daughter of Thomas R. Skyrme and Margaretta Perkins, registered in Swansea in Q3 1901 (GRO Vol 11a, Page 1063) and named directly after her mother.",
      "facts": [
        [
          "GRO Birth",
          "Sep Q 1901, Swansea · Vol 11a, Page 1063"
        ],
        [
          "Parents",
          "Thomas R. Skyrme (c. 1861–1914) & Margaretta Perkins (1863–1955)"
        ]
      ],
      "sources": [
        "FreeBMD / GRO Birth Index Sep Q 1901 (Swansea 11a/1063)"
      ]
    },

    ethany_adeline_skyrme: {
      "id": "ethany_adeline_skyrme",
      "gen": 6,
      "extended": true,
      "monogram": "ES",
      "relationship": "Generation VI · Maternal 2× Great-Aunt",
      "name": "Ethany Adeline B. Skyrme",
      "dates": "b. Q3 1903",
      "place": "Swansea, Wales",
      "footnote": "Youngest Sister of Trevor · 11a/1058",
      "branch": "morton",
      "tier": "strong",
      "tierLabel": "GRO 11a/1058",
      "parents": [
        "thomas_skyrme",
        "margaretta_perkins"
      ],
      "spouse": null,
      "children": [],
      "summary": "Youngest daughter of Thomas R. Skyrme and Margaretta Perkins, registered in Swansea in Q3 1903 (GRO Vol 11a, Page 1058).",
      "facts": [
        [
          "GRO Birth",
          "Sep Q 1903, Swansea · Vol 11a, Page 1058"
        ],
        [
          "Parents",
          "Thomas R. Skyrme (c. 1861–1914) & Margaretta Perkins (1863–1955)"
        ]
      ],
      "sources": [
        "FreeBMD / GRO Birth Index Sep Q 1903 (Swansea 11a/1058)"
      ]
    },

    sarah_ann_isaac: {
      "id": "sarah_ann_isaac",
      "gen": 6,
      "extended": true,
      "monogram": "SI",
      "relationship": "Generation VI · Maternal 2× Great-Aunt",
      "name": "Sarah Ann Isaac",
      "dates": "b. Q4 1873",
      "place": "Pontardulais, Wales",
      "footnote": "Tinworks-Rubber · 1891 Census",
      "branch": "davies",
      "tier": "strong",
      "tierLabel": "1891 Census",
      "parents": [
        "edward_isaac",
        "sarah_roach"
      ],
      "spouse": null,
      "children": [],
      "summary": "Eldest child of Tinworks Assorter Edward Isaac and Sarah Roach, born Q4 1873 and recorded in the 1891 Census at Oakfield Rd., Pontardulais (RG12/4470) working as a Tinworks-Rubber alongside her father.",
      "facts": [
        [
          "Birth",
          "Q4 1873, Pontardulais / Swansea RD"
        ],
        [
          "1891 Occupation",
          "Tinworks-Rubber (Oakfield Rd., Llandeilo Talybont · RG12/4470)"
        ]
      ],
      "sources": [
        "1891 Census RG12/4470 (Oakfield Rd., Pontardulais)",
        "FreeBMD / GRO Birth Q4 1873"
      ]
    },

    elizabeth_isaac_1877: {
      "id": "elizabeth_isaac_1877",
      "gen": 6,
      "extended": true,
      "monogram": "EI",
      "relationship": "Generation VI · Maternal 2× Great-Aunt",
      "name": "Elizabeth Isaac",
      "dates": "b. Q1 1877",
      "place": "Pontardulais, Wales",
      "footnote": "Sister of Arthur Isaac · 1891 Census",
      "branch": "davies",
      "tier": "strong",
      "tierLabel": "1891 Census",
      "parents": [
        "edward_isaac",
        "sarah_roach"
      ],
      "spouse": null,
      "children": [],
      "summary": "Second daughter of Edward Isaac and Sarah Roach, born Q1 1877 and recorded in the 1891 Census at Oakfield Rd., Pontardulais (RG12/4470).",
      "facts": [
        [
          "Birth",
          "Q1 1877, Pontardulais / Swansea RD"
        ],
        [
          "1891 Census",
          "Oakfield Rd., Llandeilo Talybont (RG12/4470)"
        ]
      ],
      "sources": [
        "1891 Census RG12/4470 (Oakfield Rd., Pontardulais)",
        "FreeBMD / GRO Birth Q1 1877"
      ]
    },

    ivor_isaac_1879: {
      "id": "ivor_isaac_1879",
      "gen": 6,
      "extended": true,
      "monogram": "II",
      "relationship": "Generation VI · Maternal 2× Great-Uncle",
      "name": "Ivor Isaac",
      "dates": "b. Q4 1879",
      "place": "Pontardulais, Wales",
      "footnote": "Elder Brother of Arthur Isaac",
      "branch": "davies",
      "tier": "strong",
      "tierLabel": "1891 Census",
      "parents": [
        "edward_isaac",
        "sarah_roach"
      ],
      "spouse": null,
      "children": [],
      "summary": "Elder brother of Arthur Isaac (who later named his own eldest son Ivor Isaac after him!). Born Q4 1879 and recorded at Oakfield Rd., Pontardulais in the 1891 Census (RG12/4470).",
      "facts": [
        [
          "Birth",
          "Q4 1879, Pontardulais / Swansea RD"
        ],
        [
          "1891 Census",
          "Oakfield Rd., Llandeilo Talybont (RG12/4470)"
        ]
      ],
      "sources": [
        "1891 Census RG12/4470 (Oakfield Rd., Pontardulais)",
        "FreeBMD / GRO Birth Q4 1879"
      ]
    },

    rosetta_isaac: {
      "id": "rosetta_isaac",
      "gen": 6,
      "extended": true,
      "monogram": "RI",
      "relationship": "Generation VI · Maternal 2× Great-Aunt",
      "name": "Rosetta Isaac",
      "dates": "b. Q3 1885",
      "place": "Pontardulais, Wales",
      "footnote": "Sister of Arthur Isaac · 1891 Census",
      "branch": "davies",
      "tier": "strong",
      "tierLabel": "1891 Census",
      "parents": [
        "edward_isaac",
        "sarah_roach"
      ],
      "spouse": null,
      "children": [],
      "summary": "Daughter of Edward Isaac and Sarah Roach, born Q3 1885 and recorded at Oakfield Rd., Pontardulais in the 1891 Census (RG12/4470).",
      "facts": [
        [
          "Birth",
          "Q3 1885, Pontardulais / Swansea RD"
        ],
        [
          "1891 Census",
          "Oakfield Rd., Llandeilo Talybont (RG12/4470)"
        ]
      ],
      "sources": [
        "1891 Census RG12/4470 (Oakfield Rd., Pontardulais)",
        "FreeBMD / GRO Birth Q3 1885"
      ]
    },

    sophia_isaac: {
      "id": "sophia_isaac",
      "gen": 6,
      "extended": true,
      "monogram": "SI",
      "relationship": "Generation VI · Maternal 2× Great-Aunt",
      "name": "Sophia Isaac",
      "dates": "b. Q2 1890",
      "place": "Pontardulais, Wales",
      "footnote": "Youngest Sister of Arthur Isaac",
      "branch": "davies",
      "tier": "strong",
      "tierLabel": "1891 Census",
      "parents": [
        "edward_isaac",
        "sarah_roach"
      ],
      "spouse": null,
      "children": [],
      "summary": "Youngest daughter of Edward Isaac and Sarah Roach, born Q2 1890 and recorded as an infant at Oakfield Rd., Pontardulais in the 1891 Census (RG12/4470).",
      "facts": [
        [
          "Birth",
          "Q2 1890, Pontardulais / Swansea RD"
        ],
        [
          "1891 Census",
          "Oakfield Rd., Llandeilo Talybont (RG12/4470)"
        ]
      ],
      "sources": [
        "1891 Census RG12/4470 (Oakfield Rd., Pontardulais)",
        "FreeBMD / GRO Birth Q2 1890"
      ]
    },

    thomas_morton_1842: {
      "id": "thomas_morton_1842",
      "gen": 7,
      "extended": true,
      "monogram": "TM",
      "relationship": "Generation VII · Maternal 3× Great-Uncle",
      "name": "Thomas Morton",
      "dates": "bap. 9 Jan 1842",
      "place": "Dordon, Polesworth, Warwickshire",
      "footnote": "Elder Brother of Henry Morton (1846)",
      "branch": "morton",
      "tier": "strong",
      "tierLabel": "Parish Register",
      "parents": [
        "henry_sarah"
      ],
      "spouse": null,
      "children": [],
      "summary": "Elder brother of Railway Joiner Henry Morton (1846), baptised 9 January 1842 at St Editha, Polesworth (Entry #14; Abode: Dordon; Father: Henry Morton, Labourer; Mother: Sarah).",
      "facts": [
        [
          "Parish Baptism",
          "9 January 1842, St Editha, Polesworth, Warwickshire (Entry #14)"
        ],
        [
          "Abode & Parents",
          "Dordon, Polesworth — son of Henry Morton (Labourer) & Sarah Atkins"
        ]
      ],
      "sources": [
        "St Editha Parish Baptism Register, Polesworth (9 Jan 1842, Entry #14)"
      ]
    }
  },

  /* Pedigree coordinates in a 4080px virtual canvas (Gen VIII canopy to Gen I children) */
  layout: {
    width: 4080,
    rowStart: 64,
    rowGap: 210,
    cardW: 232,
    cardH: 132,
    /* Exact X coordinates (left edge of each 232px bookplate) tuned for zero overlap and balanced symmetry */
    positions: {
      // Gen 1 (Next Generation: Louis & Poppy centered symmetrically under James 1832 + Siobhan 2092 → unionX = 2078)
      louis_morton:         { x: 1832 },
      poppy_morton:         { x: 2092 },
      // Gen 2 (Present Anchor: James centered under Andrew 1600 + Jayne 2064, joined to Siobhan Crompton)
      james:                { x: 1832 },
      siobhan_crompton:     { x: 2092 },
      // Gen 4 (Andrew's 6 verified siblings + Andrew; Jayne + siblings Stuart, Claire & Christopher)
      gloria_westron:       { x: 40 },
      brian_westron:        { x: 300 },
      susan_westron:        { x: 560 },
      graham_westron:       { x: 820 },
      royston_westron:      { x: 1080 },
      david_westron:        { x: 1340 },
      andrew:               { x: 1600 },
      jayne:                { x: 2064 },
      stuart:               { x: 2324 },
      claire:               { x: 2584 },
      christian:            { x: 2844 },
      // Gen 4 (Fred+Betty centered over 7 Westron children; Dayton+Carol; Carol's siblings fanning from Gareth+Rosemary)
      fred:                 { x: 690 },
      betty:                { x: 950 },
      dayton:               { x: 2260 },
      carol:                { x: 2520 },
      andrew_davies:        { x: 2980 },
      craig_davies:         { x: 3240 },
      brian_davies:         { x: 3500 },
      elaine_davies:        { x: 3760 },
      // Gen 5 (Arthur+Annie over Fred; Jimmy+Violet; Gareth+Rosemary)
      arthur:               { x: 560 },
      annie:                { x: 820 },
      gordon_jimmy:         { x: 2090 },
      violet:               { x: 2350 },
      gareth_davies:        { x: 3220 },
      joan_isaac:           { x: 3480 },
      // Gen 6 (12 verified cards cleanly spaced)
      richard_henry_westron:{ x: 140 },
      alice_jane_davies:    { x: 400 },
      john_ledster:         { x: 760 },
      elizabeth_lewis:      { x: 1020 },
      gordon_ll:            { x: 1828 },
      marjorie:             { x: 2088 },
      trevor_skyrme:        { x: 2376 },
      gladys_tucker:        { x: 2636 },
      thomas_arthur_davies: { x: 2940 },
      agnes_roberts:        { x: 3200 },
      arthur_isaac:         { x: 3488 },
      sarah_rees:           { x: 3748 },
      // Gen 7 (Falmouth Artist + Mary Ann; Robert + Rebecca Ledster; Henry+Helen; Thomas Skyrme+Margaretta Perkins; Edward+Sarah)
      richard_alex_westron: { x: 40 },
      mary_ann_burton:      { x: 300 },
      robert_ledster:       { x: 660 },
      rebecca_ledster:      { x: 920 },
      henry_morton:         { x: 1698 },
      helen_morton:         { x: 1958 },
      thomas_skyrme:        { x: 2376 },
      margaretta_perkins:   { x: 2636 },
      edward_isaac:         { x: 3358 },
      sarah_roach:          { x: 3618 },
      // Gen 8 (Falmouth Cooper Richard & Susanna 1795; Henry Burton; Henry & Sarah 1840; Key & Virtue)
      cornwall_westron:     { x: 40 },
      henry_burton:         { x: 300 },
      henry_sarah:          { x: 1698 },
      key_parents:          { x: 1958 },
      // Gen 9 (Falmouth 1795: Nathanael Westron & Anna Maria Warren; Talland 1771: John Turner & Susanna Lower)
      nathanael_westron_anna_warren: { x: 40 },
      john_turner_susanna_lower: { x: 300 }
    },
    marriages: [
      ['james', 'siobhan_crompton', ['louis_morton', 'poppy_morton']],
      ['andrew', 'jayne', ['james']],
      ['fred', 'betty', ['gloria_westron', 'brian_westron', 'susan_westron', 'graham_westron', 'royston_westron', 'david_westron', 'andrew']],
      ['dayton', 'carol', ['jayne', 'stuart', 'claire', 'christian']],
      ['arthur', 'annie', ['fred']],
      ['gordon_jimmy', 'violet', ['dayton']],
      ['gareth_davies', 'joan_isaac', ['carol', 'andrew_davies', 'craig_davies', 'brian_davies', 'elaine_davies']],
      ['richard_henry_westron', 'alice_jane_davies', ['arthur']],
      ['john_ledster', 'elizabeth_lewis', ['annie']],
      ['gordon_ll', 'marjorie', ['gordon_jimmy']],
      ['trevor_skyrme', 'gladys_tucker', ['violet']],
      ['thomas_arthur_davies', 'agnes_roberts', ['gareth_davies']],
      ['arthur_isaac', 'sarah_rees', ['joan_isaac']],
      ['richard_alex_westron', 'mary_ann_burton', ['richard_henry_westron']],
      ['robert_ledster', 'rebecca_ledster', ['john_ledster']],
      ['henry_morton', 'helen_morton', ['gordon_ll']],
      ['thomas_skyrme', 'margaretta_perkins', ['trevor_skyrme']],
      ['edward_isaac', 'sarah_roach', ['arthur_isaac']]
    ],
    singleLinks: [
      ['nathanael_westron_anna_warren', 'cornwall_westron', false],
      ['john_turner_susanna_lower', 'cornwall_westron', false],
      ['cornwall_westron', 'richard_alex_westron', false],
      ['henry_burton', 'mary_ann_burton', false],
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
        era: '1844 – 1891',
        region: 'wales',
        lat: 51.6865, lng: -4.2740, zoom: 11,
        kicker: 'Carmarthenshire Tinplate Coast',
        summary: 'Birthplace of Edward Isaac (Q1 1844, Llanelly 26/603), Sarah Roach (c. 1849, m. Llanelly Sep 1869 11a/839), AND Marjorie ("Margery") Newman (born 31 March 1891, Llanelly 11a/1018 — later wife of Bdr. Gordon Llewellyn Morton in Swansea!).',
        people: ['edward_isaac', 'sarah_roach', 'marjorie']
      },
      {
        id: 'swansea',
        name: 'Swansea (St Thomas, Fforestfach & Cockett)',
        era: '1863 – Present',
        region: 'wales',
        lat: 51.6214, lng: -3.9436, zoom: 12,
        kicker: 'West Glamorgan · Convergence Hub',
        summary: 'Where every branch of the family converges: Margaretta Perkins was born here in Q1 1863 (living to age 92!) and married Thomas R. Skyrme in 1894; Henry Morton & Helen Virtue Key arrived by Feb 1875; Bdr. Gordon Llewellyn Morton mobilised with the 1st Welsh Howitzers (1914); and Jimmy Morton, Violet Skyrme, Dayton & Carol, and the Westron & Ledster lines all anchored here.',
        people: ['louis_morton', 'poppy_morton', 'james', 'siobhan_crompton', 'jayne', 'dayton', 'gordon_jimmy', 'violet', 'gordon_ll', 'marjorie', 'trevor_skyrme', 'gladys_tucker', 'thomas_skyrme', 'margaretta_perkins', 'henry_morton', 'helen_morton', 'fred', 'arthur', 'annie']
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
        name: 'Falmouth & Helston, Cornwall',
        era: '1795 – 1863',
        region: 'cornwall',
        lat: 50.1526, lng: -5.0663, zoom: 10,
        kicker: 'Verified Paternal Origin · 1795',
        summary: 'PROVEN home of four Westron generations: Falmouth cooper Richard Westron (1795–1872) & Talland-born Susanna Turner (1799–1877), artist & mariner Richard Alexander Westron (1825–1872) & Mary Ann Burton (m. 1856 Helston 5c/389), and son Richard Henry Westron (b. Q3 1858 Falmouth 5c/209) — plus Betty Bray’s 1946 Redruth link!',
        people: ['cornwall_westron', 'richard_alex_westron', 'mary_ann_burton', 'richard_henry_westron', 'betty']
      },
      {
        id: 'liverpool',
        name: 'Liverpool (West Derby)',
        era: '1885 – 1887',
        region: 'cornwall',
        lat: 53.4084, lng: -2.9916, zoom: 10,
        kicker: 'Lancashire Port · The 8b/581 Bridge',
        summary: 'The crucial maritime bridge linking Falmouth to Swansea: Falmouth-born Richard Henry Westron & Swansea-born Alice Jane Davies welcomed Arthur Alexander Westron here in Q1 1886 (GRO W.Derby 8b/581) and married in West Derby in Q4 1886 (GRO 8b/581).',
        people: ['richard_henry_westron', 'alice_jane_davies', 'arthur']
      },
      {
        id: 'leominster',
        name: 'Leominster & Paddington',
        era: '1829 – 1888',
        region: 'cornwall',
        lat: 52.2286, lng: -2.7376, zoom: 10,
        kicker: 'Herefordshire · Ledster Origin',
        summary: 'Historic home of the rare Ledster family: Robert Ledster (1829–1888, 113 Bridge St, Leominster) & Paddington-born Rebecca (d. 1897 Swansea), parents of Swansea collier John Augustine Ledster (b. Q1 1854 Kensington/Paddington 1a/46, d. 1938 Swansea).',
        people: ['robert_ledster', 'rebecca_ledster', 'john_ledster', 'annie']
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
      { from: 'cornwall', to: 'liverpool', region: 'cornwall', label: 'Westron · Falmouth → Liverpool (1858–86)' },
      { from: 'liverpool', to: 'swansea', region: 'cornwall', label: 'Westron · Liverpool → Swansea (1886–91)' },
      { from: 'leominster', to: 'swansea', region: 'cornwall', label: 'Ledster · Leominster → Swansea (1854–97)' },
      { from: 'pontardulais', to: 'burma', region: 'burma', label: 'Dats & Jimmy · 14th Army (1944–45)' }
    ]
  },

  chronicle: [
    {
      year: '1795 – 1861',
      tier: 'strong',
      title: 'VERIFIED: Falmouth Cooper, Cornish Artist & “Sir Walter Raleigh” Steward',
      desc: 'Richard Westron (1795–1872, Cooper of Downing’s Yard, Falmouth) marries Talland-born Susanna Turner (1799–1877) on 26 August 1821. Their son Richard Alexander Westron (1825–1872) is recorded as a 25-year-old Artist (1851, Downing’s Yard) and — after marrying Mary Ann Burton in Helston (Q4 1856, 5c/389) and welcoming son Richard Henry (Q3 1858, 5c/209) — as Steward (age 35) aboard the 150-ton steamer "Sir Walter Raleigh" at Plymouth (1861, RG9/4492).',
      context: 'Through Susanna Turner’s documented parents John Turner (b. c. 1771) and Susanna Lower (b. c. 1778, Talland), the paternal archive reaches back to the late 18th century.',
      people: ['cornwall_westron', 'richard_alex_westron', 'mary_ann_burton', 'richard_henry_westron']
    },
    {
      year: 'Q4 1840 – 1842',
      tier: 'strong',
      title: 'Henry Morton & Sarah Atkins Marry in Burton upon Trent & Settle in Dordon',
      desc: 'Verified on FreeBMD Marriages Dec Q 1840 (Burton upon Trent, Vol 17, Page 53) — both Henry Morton and Sarah Atkins confirmed on page 53. By January 1842 they reside at Dordon, Polesworth (Henry working as a Labourer), where son Thomas Morton is baptised at St Editha, Polesworth on 9 January 1842 (Entry #14).',
      context: 'Ordering the £8 GRO PDF of Dec 1840 Burton upon Trent (17/53) reveals BOTH Generation 9 fathers’ names and occupations (~1790–1815).',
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
      year: '1854 – 1873',
      tier: 'strong',
      title: 'John Augustine Ledster: Paddington & Leominster to Swansea',
      desc: 'Born in Paddington/Kensington, London (Q1 1854, 1a/46) to Leominster labourer Robert Ledster (1829–1888) and Paddington-born Rebecca (d. 1897 Swansea), collier John Augustine Ledster marries Swansea-born Elizabeth Lewis in Q4 1873 (Swansea 11a/1239), raising eleven children at Turnpike Road, Penderry.',
      context: 'Remarkably, Robert’s Leominster brother John Ledster (102 South St, 1871 RG10/2714) also married a West London bride (Sarah, b. Notting Hill).',
      people: ['robert_ledster', 'rebecca_ledster', 'john_ledster', 'elizabeth_lewis', 'annie']
    },
    {
      year: '1861 – 1894',
      tier: 'strong',
      title: 'Thomas R. Skyrme & Margaretta Perkins Unite the Skyrme Line in Swansea',
      desc: 'Swansea-born Margaretta ("Margretta") Perkins (Q1 1863, GRO 11a/496) marries Thomas R[owland] Skyrme (c. 1861 – Q3 1914, aged 53, GRO 11a/1001) in Swansea in Q3 1894 (GRO 11a/1252a — verified 2-person-only page!). They raise four children — Trevor Rowland, John Cecil, Margretta Louisa, and Ethany Adeline B. — and Margaretta lives to age 92 (d. Q4 1955 Swansea 8b/597).',
      context: 'Margaretta’s 92-year lifespan (1863–1955) is the longest verified life in the archive — outliving Thomas by 41 years and living to see great-grandson Dayton Stuart Morton born in 1947!',
      people: ['thomas_skyrme', 'margaretta_perkins', 'trevor_skyrme']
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
      year: '1886 – 1910',
      tier: 'strong',
      title: 'Liverpool to Swansea: Arthur Alexander Westron & Annie Louisa Ledster',
      desc: 'Born in West Derby (Liverpool) in Q1 1886 (8b/581) to Falmouth-born Richard Henry Westron and Swansea-born Alice Jane Davies (m. Q4 1886 W.Derby 8b/581), Arthur is raised at 196 St Helens Ave, Swansea after Alice is widowed, before marrying Annie Louisa Ledster (b. Q1 1884 Swansea 11a/681) on 1 August 1910 (Swansea 11a/1859).',
      context: 'The couple raise six verified children in Cockett, Llanelly & Swansea: Alice J. (1912), Ernest (1915), Sidney (1916–1993), Henry J. (1918–1967), Beryl (1920), and Frederick ("Fred", 1925–1983).',
      people: ['richard_henry_westron', 'alice_jane_davies', 'arthur', 'annie']
    },
    {
      year: 'Mar & Nov 1891',
      tier: 'strong',
      title: 'Marjorie ("Margery") Newman & Gordon Llewellyn Morton Born in 1891',
      desc: 'Marjorie ("Margery") Newman is born 31 March 1891 in Llanelly RD (GRO Jun 1891 11a/1018 — living to age 83, d. Q4 1974 Swansea 27/2659). Eight months later, Gordon Llewellyn Morton is born 18 November 1891 in Swansea (GRO Dec 1891 11a/930, Mother: KEY) and baptised 6 January 1892 at St Thomas, Swansea.',
      context: null,
      people: ['marjorie', 'gordon_ll', 'henry_morton', 'helen_morton']
    },
    {
      year: '1897 – 1926',
      tier: 'strong',
      title: 'Trevor Rowland Skyrme, Gladys May Tucker & Merchant Navy Son Richard R. Skyrme',
      desc: 'Trevor Rowland Skyrme (Q2 1897 – Q4 1957, aged 60, Swansea 11a/1002 & 8b/781) marries Gladys May Tucker (14 Aug 1899 – Q1 1987, aged 87, Swansea 11a/910 & 27/2324) in Q3 1920 (11a/2732). They welcome three verified Swansea children: Violet B. (1922), Kenneth (1924, 11a/2007), and Richard R. Skyrme (16 May 1926, 11a/1860 — British Merchant Navy Seaman’s Pouch R505254, TNA BT 372 / C8320048).',
      context: null,
      people: ['trevor_skyrme', 'gladys_tucker', 'violet', 'thomas_skyrme', 'margaretta_perkins']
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
      title: 'Generation V Born in Swansea & Pontardulais: Jimmy, Violet, Gareth & Joan',
      desc: 'Gordon James ("Jimmy") Morton arrives 19 April 1920 (Swansea 11a/2587, mmn Newman) and Violet B. Skyrme in Q1 1922 (11a/2305, mmn Tucker). In Pontardulais, David Gareth ("Gareth" / "Dats") Davies is born 20 May 1922 (Swansea 11a/1960, mmn Roberts) to Thomas Arthur & Agnes; Arthur Isaac marries Sarah J. Rees in Q2 1922 (11a/2162), welcoming Joan Rosemary Isaac on 8 February 1924 (11a/1989).',
      context: null,
      people: ['gordon_jimmy', 'violet', 'gareth_davies', 'joan_isaac', 'arthur_isaac', 'sarah_rees']
    },
    {
      year: '1925 – 1983',
      tier: 'strong',
      title: 'Frederick ("Fred") Westron & Betty Bray (Cheltenham → Swansea)',
      desc: 'Born 16 February 1925 in Swansea (11a/1899, mmn Ledster), Fred Westron marries Betty Bray in Cheltenham in Q1 1946 (6a/913). They welcome seven verified children — Gloria (Norway), Brian, infant Susan A. (Q1 1951), Graham, Royston, David A., and Andrew — before Fred passes away in Q2 1983 aged 58 (27/2485).',
      context: null,
      people: ['fred', 'betty', 'andrew', 'graham_westron', 'susan_westron']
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
      desc: 'In the exact same post-war quarter (Dec Q 1946), BOTH pairs of maternal great-grandparents marry: Gordon James ("Jimmy") Morton weds Violet B. Skyrme in Swansea (GRO 8b/1577), while David Gareth Davies weds Joan Rosemary Isaac in West Glamorgan (GRO 8b/1806). Dayton Stuart Morton arrives in Q4 1947 (8b/1020, only child), followed by Janet Carol ("Carol") Davies in Q1 1949 (W.Glamorgan 8b/1072).',
      context: null,
      people: ['gordon_jimmy', 'violet', 'gareth_davies', 'joan_isaac', 'dayton', 'carol']
    },
    {
      year: 'Nov & Dec 1967',
      tier: 'strong',
      title: 'Passing of Bdr. Gordon L. Morton & Wedding of Dayton & Carol',
      desc: 'Bombardier Gordon Llewellyn Morton passes away at 7 Llwyn Derw, Fforestfach on 5 November 1967 (aged 75; Marjorie survives until Q4 1974 aged 83). That same quarter (Dec Q 1967, Swansea 8B/1496), his grandson Dayton Stuart Morton marries 18-year-old Janet Carol ("Carol") Davies.',
      context: null,
      people: ['gordon_ll', 'marjorie', 'dayton', 'carol']
    },
    {
      year: '1984 – 1995',
      tier: 'strong',
      title: 'Passing of the WWII & Skyrme Generations in Swansea',
      desc: 'Gordon James ("Jimmy") Morton (aged 64, GRO 27/2268) and Joan Rosemary Davies née Isaac (aged 60, GRO 27/2475) pass away in 1984; Gladys May Skyrme née Tucker passes away in Q1 1987 aged 87 (GRO 27/2324); and WWII Irrawaddy gunner L/Bdr. David Gareth ("Gareth" / "Dats") Davies passes away in 1995 aged 72/73 (Reg 8971A, Entry 107).',
      context: null,
      people: ['gordon_jimmy', 'joan_isaac', 'gladys_tucker', 'gareth_davies']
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
    { ref: 'GRO 11a/496', date: 'Mar Q 1863', type: 'GRO Birth Index', personId: 'margaretta_perkins', detail: 'PERKINS, MARGARETTA · Swansea RD (sole Swansea match 1860–66; matches 1955 death age 92)', tier: 'strong' },
    { ref: 'GRO 11a/839', date: 'Sep Q 1869', type: 'GRO Marriage Index', personId: 'edward_isaac', detail: 'ISAAC, EDWARD ↔ ROACH, SARAH · Llanelly RD (full 2-couple page verified)', tier: 'strong' },
    { ref: 'RG10/5472', date: '1871 Census', type: 'UK Census (FreeCEN)', personId: 'edward_isaac', detail: '10 Hendy Row, Llanedy (Pontardulais) · Edward Isaac (27, Tinman, b. Pembrey) & Sarah (22, b. Llanelly)', tier: 'strong' },
    { ref: 'FreeREG #365', date: '1875 – 1894', type: 'Swansea Parish Baptisms', personId: 'henry_morton', detail: '7 St Mary & St Thomas Swansea baptisms for Henry Morton & Helen/Ellen Virtue (incl. Gordon 6 Jan 1892)', tier: 'strong' },
    { ref: 'GRO 11a/656', date: 'Sep Q 1882', type: 'GRO Birth Index', personId: 'arthur_isaac', detail: 'ISAAC, ARTHUR · Swansea RD (Llandeilo Talybont / Pontardulais)', tier: 'strong' },
    { ref: 'RG12/4470', date: '1891 Census', type: 'UK Census (FreeCEN)', personId: 'arthur_isaac', detail: 'Oakfield Rd, Llandeilo Talybont (Pontardulais) · Edward Isaac (48, Tinworks-Assorter), Sarah (42) & 6 children incl. Arthur (8)', tier: 'strong' },
    { ref: 'GRO 11a/1018', date: '31 Mar 1891', type: 'GRO Birth Index', personId: 'marjorie', detail: 'NEWMAN, MARGERY · Llanelly RD, Carmarthenshire (sole Wales match 1890–1900; DOB confirmed on 1974 death)', tier: 'strong' },
    { ref: 'GRO 11a/930', date: '18 Nov 1891', type: 'Official GRO Birth', personId: 'gordon_ll', detail: 'MORTON, GORDON LLEWELLYN · Swansea · Mother’s Maiden Surname: KEY', tier: 'strong' },
    { ref: 'GRO 11a/1252a', date: 'Sep Q 1894', type: 'GRO Marriage Index', personId: 'thomas_skyrme', detail: 'SKYRME, THOMAS ↔ PERKINS, MARGARETTA · Swansea RD (ONLY 2 names on verified GRO page!)', tier: 'strong' },
    { ref: 'GRO 11a/1002', date: 'Jun Q 1897', type: 'GRO Birth Index', personId: 'trevor_skyrme', detail: 'SKYRME, TREVOR ROWLAND · Swansea (with siblings John Cecil 1899, Margretta Louisa 1901, Ethany Adeline B. 1903)', tier: 'strong' },
    { ref: 'GRO 11a/910', date: '14 Aug 1899', type: 'GRO Birth Index', personId: 'gladys_tucker', detail: 'TUCKER, GLADYS M (Gladys May) · Swansea RD (exact DOB 14 Aug 1899 confirmed on 1987 death)', tier: 'strong' },
    { ref: 'Census 1901–39', date: '1901 – 1939', type: 'UK Censuses & 1939 Reg', personId: 'gordon_ll', detail: '5 Miers St, St Thomas (1901/11/21) → 7 Llwyn Derw, Fforestfach (1939–67) · Master Motor Body Builder', tier: 'strong' },
    { ref: 'GRO 11a/1341', date: 'Mar Q 1914', type: 'GRO Death Index', personId: 'edward_isaac', detail: 'ISAAC, EDWARD · Swansea RD · Age: 70 (1914 − 70 = 1844 exact match)', tier: 'strong' },
    { ref: 'GRO 11a/1001', date: 'Sep Q 1914', type: 'GRO Death Index', personId: 'thomas_skyrme', detail: 'SKYRME, THOMAS R · Swansea RD · Age: 53 (b. c. 1861; confirms middle initial R for Rowland)', tier: 'strong' },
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
    { ref: 'GRO 11a/2007 & 1860', date: '1924 & 1926', type: 'GRO Birth Indexes (2)', personId: 'trevor_skyrme', detail: 'Violet’s brothers in Swansea (mmn TUCKER): Kenneth Skyrme (Jun Q 1924, 11a/2007) & Richard R. Skyrme (Jun Q 1926, 11a/1860)', tier: 'strong' },
    { ref: 'TNA BT 372 C8320048', date: '16 May 1926', type: 'Merchant Navy Record', personId: 'violet', detail: 'TNA Seaman’s Pouch R505254 · SKYRME, R R · DOB: 16/05/1926 · Birthplace: Swansea (brother of Violet B. Skyrme)', tier: 'strong' },
    { ref: 'TNA WO 428/207887', date: '1939 – 1963', type: 'WWII Service Record', personId: 'gareth_davies', detail: 'Royal Artillery Other Ranks (C19744313) · D G Davies · Service No. 1131493 · DOB: 20 May 1922', tier: 'strong' },
    { ref: 'TNA WO 172', date: '1943 – 1946', type: 'WWII War Diaries', personId: 'gareth_davies', detail: '19th Indian ("Dagger") Div RA Diaries: HQ RA (WO 172/4311, 6998), 115th Field (4650, 7416; CAB 106/159), 134th Med (4745, 7487), 33rd A-Tk (4616, 7379)', tier: 'strong' },
    { ref: 'Clipping Jun 1945', date: 'June 1945', type: 'WWII Newspaper Clipping', personId: 'gareth_davies', detail: '“Pontardulais Gunner’s Story” · L/Bdr. Gareth Davies (14th Army, Irrawaddy/Mandalay) · Parents: Thomas Arthur Davies, 15 Glynhir Rd', tier: 'strong' },
    { ref: 'GRO 8b/1577', date: 'Dec Q 1946', type: 'GRO Marriage Index', personId: 'gordon_jimmy', detail: 'Gordon J. Morton & Violet B. Skyrme · Swansea', tier: 'strong' },
    { ref: 'GRO 8b/1806', date: 'Dec Q 1946', type: 'GRO Marriage Index', personId: 'joan_isaac', detail: 'DAVIES, DAVID G ↔ ISAAC, JOAN R · West Glamorgan RD (Pontardulais)', tier: 'strong' },
    { ref: 'GRO 8b/1020', date: 'Dec Q 1947', type: 'GRO Birth Index', personId: 'dayton', detail: 'MORTON, DAYTON S. · Swansea · Mother: Skyrme (only child — sole Morton/Skyrme birth 1946–70)', tier: 'strong' },
    { ref: 'GRO 8b/1072', date: 'Mar Q 1949', type: 'GRO Birth Index', personId: 'carol', detail: 'DAVIES, JANET C ("Carol") · West Glamorgan RD · Mother: ISAAC', tier: 'strong' },
    { ref: 'GRO 8b/597', date: 'Dec Q 1955', type: 'GRO Death Index', personId: 'margaretta_perkins', detail: 'SKYRME, MARGRETTA (née Perkins) · Swansea · Age: 92 (1955 − 92 = 1863; archive longevity record!)', tier: 'strong' },
    { ref: 'GRO 8b/781', date: 'Dec Q 1957', type: 'GRO Death Index', personId: 'trevor_skyrme', detail: 'SKYRME, TREVOR R · Swansea · Age: 60 (1957 − 60 = 1897 exact match; sole UK Trevor Skyrme death)', tier: 'strong' },
    { ref: 'GRO 8b/815', date: 'Dec Q 1960', type: 'GRO Death Index', personId: 'arthur_isaac', detail: 'ISAAC, ARTHUR · West Glamorgan RD (Pontardulais) · Age: 78 (b. 1882)', tier: 'strong' },
    { ref: 'GRO 8B/1496', date: 'Dec Q 1967', type: 'GRO Marriage Index', personId: 'carol', detail: 'MORTON, DAYTON S ↔ DAVIES, JANET C ("Carol") · Swansea', tier: 'strong' },
    { ref: 'GRO 8B/2652', date: 'Jun Q 1968', type: 'GRO Birth Index', personId: 'christian', detail: 'MORTON, CHRISTOPHER STUART · West Glamorgan · Mother: DAVIES', tier: 'strong' },
    { ref: 'GRO 8B/686', date: 'Sep Q 1968', type: 'GRO Death Index', personId: 'christian', detail: 'MORTON, CHRISTOPHER S · West Glamorgan · Age: 0', tier: 'strong' },
    { ref: 'GRO 27/2659', date: 'Dec Q 1974', type: 'GRO Death Index', personId: 'marjorie', detail: 'MORTON, MARJORIE (née Newman) · Swansea · Exact DoB: 31 March 1891 (aged 83)', tier: 'strong' },
    { ref: 'GRO 27/2268', date: '1984', type: 'GRO Death Index', personId: 'gordon_jimmy', detail: 'MORTON, GORDON JAMES · Swansea · Exact DoB: 19 April 1920 (aged 64)', tier: 'strong' },
    { ref: 'GRO 27/2475', date: '1984', type: 'GRO Death Index', personId: 'joan_isaac', detail: 'DAVIES, JOAN ROSEMARY (née Isaac) · Swansea · Exact DoB: 8 February 1924 (aged 60)', tier: 'strong' },
    { ref: 'GRO 27/2324', date: 'Mar Q 1987', type: 'GRO Death Index', personId: 'gladys_tucker', detail: 'SKYRME, GLADYS MAY (née Tucker) · Swansea · Exact DoB: 14 August 1899 (aged 87)', tier: 'strong' },
    { ref: 'GRO 8971A/107', date: '1995', type: 'GRO Death Index', personId: 'gareth_davies', detail: 'DAVIES, DAVID GARETH · Swansea · Exact DoB: 20 May 1922 (aged 72/73)', tier: 'strong' },
    { ref: 'HO107/1911', date: '1851 Census', type: 'UK Census (FreeCEN)', personId: 'richard_alex_westron', detail: 'Downing’s Yard, Falmouth, Cornwall · Richard Westron (55, Cooper), Susanna (57) & son Richard (25, Artist)', tier: 'strong' },
    { ref: 'GRO 1a/46', date: 'Mar Q 1854', type: 'GRO Birth Index', personId: 'john_ledster', detail: 'LEDSTER, JOHN AUGUSTINE · Kensington RD (Paddington, London) · unique UK match', tier: 'strong' },
    { ref: 'GRO 5c/389', date: 'Dec Q 1856', type: 'GRO Marriage Index', personId: 'richard_alex_westron', detail: 'WESTRON, RICHARD ALEXANDER ↔ BURTON, MARY ANN · Helston, Cornwall (proven by 1863 son Thomas John Burton Westron)', tier: 'strong' },
    { ref: 'GRO 5c/209', date: 'Sep Q 1858', type: 'GRO Birth Index', personId: 'richard_henry_westron', detail: 'WESTRON, RICHARD HENRY · Falmouth, Cornwall (eldest son of Artist Richard Alexander Westron)', tier: 'strong' },
    { ref: 'RG9/4492', date: '1861 Census', type: 'Shipping Census', personId: 'richard_alex_westron', detail: '150-ton steamer "Sir Walter Raleigh", Plymouth · Richard Westron (35, Married, Steward, b. Falmouth) under Master Richard Libby & Seaman Richard Uren', tier: 'strong' },
    { ref: 'RG10/2715', date: '1871 Census', type: 'UK Census (FreeCEN)', personId: 'robert_ledster', detail: '113 Bridge St, Leominster, Herefordshire · Robert Ledster (41, Labourer, b. Leominster) & Rebecca (42, b. Paddington, London)', tier: 'strong' },
    { ref: 'RG10/2714', date: '1871 Census', type: 'UK Census (FreeCEN)', personId: 'robert_ledster', detail: '102 South St, Leominster · Brother John Ledster (34, Labourer, b. Leominster) & wife Sarah (38, b. Notting Hill, London)', tier: 'strong' },
    { ref: 'GRO 5c/133 & 138', date: '1872 & 1877', type: 'GRO Death Indexes', personId: 'cornwall_westron', detail: 'Richard Westron (Jun 1872 Falmouth 5c/133, age 77) & Susanna Westron (Mar 1877 Falmouth 5c/138, age 77)', tier: 'strong' },
    { ref: 'GRO 11a/1239', date: 'Dec Q 1873', type: 'GRO Marriage Index', personId: 'john_ledster', detail: 'LEDSTER, JOHN ↔ LEWIS, ELIZABETH · Swansea RD (sole Elizabeth on verified 2-couple page)', tier: 'strong' },
    { ref: 'GRO 11a/681', date: 'Mar Q 1884', type: 'GRO Birth Index', personId: 'annie', detail: 'LEDSTER, ANNIE LOUISA · Swansea RD (Llangyfelach / Penderry)', tier: 'strong' },
    { ref: 'GRO 8b/581 (b)', date: 'Mar Q 1886', type: 'GRO Birth Index', personId: 'arthur', detail: 'DAVIES, ARTHUR ALEXANDER W[ESTRON] · West Derby (Liverpool), Lancashire (exact match to 1891 age 5, b. Liverpool)', tier: 'strong' },
    { ref: 'GRO 8b/581 (m)', date: 'Dec Q 1886', type: 'GRO Marriage Index', personId: 'richard_henry_westron', detail: 'WESTRON, RICHARD HENRY ↔ DAVIES, ALICE JANE · West Derby (Liverpool), Lancashire (full page verified)', tier: 'strong' },
    { ref: 'GRO 6a/319', date: 'Dec Q 1888', type: 'GRO Death Index', personId: 'robert_ledster', detail: 'LEDSTER, ROBERT · Leominster, Herefordshire · Age: 59 (b. c. 1829)', tier: 'strong' },
    { ref: 'RG12/4483', date: '1891 Census', type: 'UK Census (FreeCEN)', personId: 'alice_jane_davies', detail: '196 St Helens Ave, Swansea · Widow Alice Westron (32, b. Swansea) & son Arthur A. Westron (5, b. Liverpool) with sister Harriet Davies', tier: 'strong' },
    { ref: 'RG12/4470 (p.21)', date: '1891 Census', type: 'UK Census (FreeCEN)', personId: 'john_ledster', detail: 'Turnpike Rd, Penderry / Llangyfelach, Swansea · John Ledster (37, Collier, b. London City), Elizabeth (37, b. Swansea) & 7 children incl. Annie L. (7)', tier: 'strong' },
    { ref: 'GRO 11a/483', date: 'Jun Q 1897', type: 'GRO Death Index', personId: 'rebecca_ledster', detail: 'LEDSTER, REBECCA · Swansea RD · Age: 72 (widow of Robert Ledster of Leominster)', tier: 'strong' },
    { ref: 'GRO 11a/1859', date: '1 Aug 1910', type: 'GRO Marriage Index', personId: 'arthur', detail: 'WESTRON, ARTHUR A ↔ LEDSTER, ANNIE L · Swansea RD (full page verified)', tier: 'strong' },
    { ref: 'GRO 11a/1899', date: '16 Feb 1925', type: 'GRO Birth Index', personId: 'fred', detail: 'WESTRON, FRED · Swansea RD · Mother: Ledster (youngest of 6 verified Westron/Ledster children)', tier: 'strong' },
    { ref: 'GRO 11a/931 & 975', date: '1930 & 1938', type: 'GRO Death Indexes', personId: 'john_ledster', detail: 'Elizabeth Ledster (Dec 1930 Swansea 11a/931, age 74) & John A. Ledster (Jun 1938 Swansea 11a/975, age 83)', tier: 'strong' },
    { ref: 'GRO 11a/1204', date: 'Mar Q 1939', type: 'GRO Death Index', personId: 'arthur', detail: 'WESTRON, ARTHUR A · Swansea RD · Age: 55', tier: 'strong' },
    { ref: 'GRO 6a/913', date: 'Mar Q 1946', type: 'GRO Marriage Index', personId: 'betty', detail: 'WESTRON, FRED ↔ BRAY, BETTY · Cheltenham, Gloucestershire (full page verified)', tier: 'strong' },
    { ref: 'GRO 8b/956 & 1095', date: 'Mar Q 1951', type: 'GRO Birth & Death', personId: 'susan_westron', detail: 'WESTRON, SUSAN A · Swansea · Mother: BRAY (born & died infant age 0, Q1 1951)', tier: 'strong' },
    { ref: 'GRO 8b/903', date: 'Mar Q 1955', type: 'GRO Death Index', personId: 'annie', detail: 'WESTRON, ANNIE L (née Ledster) · Swansea · Age: 71 (1955 − 71 = 1884 exact match)', tier: 'strong' },
    { ref: 'GRO 27/2485', date: 'Jun Q 1983', type: 'GRO Death Index', personId: 'fred', detail: 'WESTRON, FREDERICK · Swansea · Exact DoB: 16 February 1925 (aged 58)', tier: 'strong' },
    { ref: 'GRO 11a/1284', date: 'Mar Q 1936', type: 'GRO Marriage Index', personId: 'alice_westron', detail: 'WESTRON, ALICE J ↔ HEARN · Swansea (eldest sister of Fred Westron)', tier: 'strong' },
    { ref: 'GRO 11a/2041', date: 'Dec Q 1938', type: 'GRO Marriage Index', personId: 'sidney_westron', detail: 'WESTRON, SIDNEY ↔ SEACOMBE · Swansea (elder brother of Fred Westron)', tier: 'strong' },
    { ref: 'GRO 11a/2416', date: 'Sep Q 1942', type: 'GRO Marriage Index', personId: 'beryl_westron', detail: 'WESTRON, BERYL ↔ EVANS · Swansea (sister of Fred Westron)', tier: 'strong' },
    { ref: 'GRO 8B/1880', date: 'Sep Q 1968', type: 'GRO Marriage Index', personId: 'sidney_westron', detail: 'WESTRON, SIDNEY ↔ WARMINGTON · Swansea (second marriage of Sidney Westron)', tier: 'strong' },
    { ref: 'FS M4KB-CFP', date: 'c. 1771 – 1877', type: 'Cornwall Parish & Census', personId: 'john_turner_susanna_lower', detail: 'John Turner (b. c. 1771) & Susanna Lower (b. c. 1778) of Talland, Cornwall — parents of Susanna Turner (1799–1877, m. Richard Westron 26 Aug 1821 Falmouth)', tier: 'strong' },
    { ref: 'FS M4KB-CFP (7)', date: '1822 – 1925', type: 'Falmouth Parish & Census', personId: 'cornwall_westron', detail: '7 Falmouth children of Richard Westron & Susanna Turner: Nathaniel James (1822), Richard Alexander (1825), Helen Maria (1826), Susan Turner (1827), John William Turner (1830–33), James Turner (1833), Cecilia Jane (1839–1925)', tier: 'strong' },
    { ref: 'HO107/1911 (f.321)', date: 'Oct 1846 & 1851', type: 'Marriage & UK Census', personId: 'helen_maria_westron', detail: 'Budock, Falmouth RD · Helen Maria Westron (b. Falmouth) m. Colour Sgt. Robert Brobson (65th Regt., b. Perth, Scotland) with children Robert James (3) & Helen M. (1); GRO Dec 1846 Falmouth 9/123 & WikiTree Brobson-10', tier: 'strong' },
    { ref: 'HO107/154A & RG10/2292', date: '1841 & 1871 Census', type: 'UK Census (FreeCEN)', personId: 'cornwall_westron', detail: 'High St & Falmouth · Richard Westron (Cooper, b. Falmouth) & Susanna Turner recorded across 1841 (with Cooper son Nathaniel), 1851 & 1871 Falmouth censuses', tier: 'strong' },
    { ref: 'GRO 5c/307 & FS PZ6T-K2R', date: '11 May 1858 – 1925', type: 'Marriage & Census', personId: 'cecilia_jane_westron', detail: 'WESTRON, CECILIA JANE ↔ HORN, GEORGE · Falmouth (Jun Q 1858 5c/307); lived ~40 years in Sidmouth, Devon with children James Frederick, Cecilia & Mary A. Horn', tier: 'strong' },
    { ref: 'GRO 5c/345, 8b/360 & 389', date: '1867 – 1873', type: 'GRO Birth Indexes', personId: 'bessie_burton_westron', detail: 'Bessie Burton (Mar 1867 Penzance 5c/345), Ellen/Helen Turner (Mar 1870 W.Derby 8b/360) & Henrietta Nicholls Westron (Jun 1873 W.Derby 8b/389, chr. Kirkdale)', tier: 'strong' },
    { ref: 'FS MV37-LWT', date: '9 Dec 1886 & 26 Nov 1887', type: 'Marriage & Death', personId: 'richard_henry_westron', detail: 'Richard Henry Westron m. Alice Jane Davies at Edge Hill, Lancashire (9 Dec 1886, 8b/581) & died 26 Nov 1887 in Newfoundland & Labrador, Canada aged 29', tier: 'strong' },
    { ref: 'FS M12S-QWJ', date: '1833 – 18 Apr 1920', type: 'US Burial & FamilySearch', personId: 'mary_ann_burton', detail: 'Mary Ann (Burton) Westron emigrated from Liverpool to Massachusetts; buried Winthrop Cemetery, Suffolk, MA (d. 18 Apr 1920 aged ~87)', tier: 'strong' },
    { ref: 'FS G5QL-XKC', date: '1 Sep 1883 – 1951', type: 'US Marriage & Census', personId: 'mary_jane_westron', detail: 'Mary Jane Westron m. Frederick Holmes Homer in Boston, MA (1 Sep 1883); lived Winthrop, MA with daughters Ethel (1886) & Hattie (1890); buried Winthrop Cemetery', tier: 'strong' },
    { ref: 'FS K648-QH7 & K4JZ-V3T', date: '1890 – 1930', type: 'US Census & Marriage', personId: 'helen_turner_westron', detail: 'Bessie Burton Westron m. W. M. Pendleton (Winthrop/Somerville MA, 3 daughters); Helen Turner Westron m. Charles Winthrop Stowell (17 Dec 1890 MA, d. 11 Jun 1904)', tier: 'strong' },
    { ref: 'GRO 8971A/112 & 8B/677', date: '1966 & 1993', type: 'GRO Death Indexes', personId: 'sidney_westron', detail: 'Eileen A. Westron née Seacombe (Jun 1966 Swansea 8B/677, age 45) & Sidney Westron (1993 Swansea 8971A/112, DoB 14 Sep 1916, age 76) — founding the Swansea Westron cousin branch', tier: 'strong' },
    { ref: 'FS M7BH-WP3', date: '1848 – 1861', type: 'Cornwall Parish & Census', personId: 'helen_maria_westron', detail: 'Six verified Brobson children of Helen Maria Westron & Colour Sgt. Robert Brobson in Budock, Cornwall: Robert James (1848), Helen M. (1850), Richard Thomas (1853), Hannah Matilda (1857), Walter John (1858–1901) & Edwin (1861)', tier: 'strong' },
    { ref: 'FreeBMD & FS KLMT-CJ6', date: '1793 – 1996', type: 'National Surname Study', personId: 'cornwall_westron', detail: 'Complete England & Wales Westron sweep: Falmouth (Richard b. 1795) vs Halberton, Devon → Essex/Kent (Richard b. 1793 → Robert Chattey 1820–1898 → Bromley/Greenwich)', tier: 'strong' },
    { ref: 'Cornwall OPC 5749273 (m)', date: '18 Feb 1795', type: 'Parish Marriage (Exeter BT)', personId: 'nathanael_westron_anna_warren', detail: 'King Charles the Martyr, Falmouth (Image 51 & FreeREG line 678) · Nathanael WESTRON (otp, bachelor) ↔ Anna Maria WARREN (otp, spinster), by Banns — very first Westron record in Falmouth', tier: 'strong' },
    { ref: 'Cornwall OPC 5749273 (b)', date: '10–11 May 1795', type: 'Parish Baptism (Exeter BT)', personId: 'cornwall_westron', detail: 'King Charles the Martyr, Falmouth (FreeREG line 846) · Richd. WESTRON, son of Nathanl. & Anna Maria (born 10 May, baptized 11 May 1795)', tier: 'strong' },
    { ref: 'Cornwall OPC 5749273 (m2)', date: '7 Jun 1801', type: 'Parish Marriage (Licence)', personId: 'nathanael_westron_anna_warren', detail: 'King Charles the Martyr, Falmouth (Image 138) · Anna Maria WESTRON (widow) ↔ Samuel THOMAS (Cooper) — stepfather who passed the Cooper trade to young Richard Westron; daughter Jane Wistron Thomas b. 7 Feb 1808', tier: 'strong' },
    { ref: 'Cornwall OPC 1595566', date: '20 Nov 1856', type: 'Parish Marriage Register', personId: 'henry_burton', detail: 'Helston, Cornwall · Richard Alexander WESTRON (Mariner, s/o Richard Westron, Cooper) ↔ Mary Ann BURTON (d/o Henry BURTON, Hawker); Witnesses: Rich Westron & Eliza Jane Westron', tier: 'strong' },
    { ref: 'FreeREG Devon (Cullompton/Halberton)', date: '1726 – 1816', type: 'Parish Registers (Devon)', personId: 'nathanael_westron_anna_warren', detail: 'Cullompton & Halberton St Andrew · Multi-generation Nathaniel Westron clan (1726–1809, incl. Nathaniel bap. 18 Mar 1753 Cullompton) in the exact parish of Richard Westron "of Cullumpton" (m. Jane Webber 7 Jun 1792 Halberton → Kent/Bromley line)', tier: 'strong' }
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
      title: 'Unlock Gen 7–8 Skyrme, Perkins, Davies & Isaac Fathers via GRO Marriage PDFs',
      query: 'GRO Online (£8 PDFs) → Sep 1894 Swansea 11a/1252a (Thomas Skyrme ↔ Margaretta Perkins) · Sep 1917 Swansea 11a/1785 (Thomas A. Davies ↔ Agnes Roberts) · Jun 1922 Swansea 11a/2162 (Arthur Isaac ↔ Sarah J. Rees) · Sep 1869 Llanelly 11a/839 (Edward Isaac ↔ Sarah Roach)',
      why: 'Locks Thomas R. Skyrme’s Pembrokeshire father (Castlemartin vs Llangan) & Margaretta Perkins’s Swansea father, unlocks Gen 7 Davies/Roberts & Rees fathers, and pushes Edward Isaac & Sarah Roach into Gen 8 Carmarthenshire (~1810–1825)!'
    },
    {
      num: 'Priority 03',
      title: 'Jump Morton to Generation 9 (~1790–1815) & Pull Scottish Key Marriage (c. 1873)',
      query: 'GRO Online (£8 PDF) → Dec 1840 Burton upon Trent 17/53 (Henry Morton ↔ Sarah Atkins) · ScotlandsPeople → Statutory Marriages: Morton + Key (1870–1875, Berwickshire)',
      why: 'Reveals both Gen 9 Morton & Atkins fathers (~1790–1815) and Helen Virtue Key’s Scottish Borders parents (confirming both Key father & Virtue mother!).'
    },
    {
      num: 'Priority 04',
      title: 'Unlock Betty Bray, Alice Jane Davies, Rebecca Ledster & Falmouth RCPS Art Catalogues',
      query: 'GRO Online (£8 PDFs) → Mar 1946 Cheltenham 6a/913 (Fred Westron ↔ Betty Bray) · Dec 1886 W.Derby 8b/581 (Richard Henry Westron ↔ Alice Jane Davies) · Mar 1854 Kensington 1a/46 (John Augustine Ledster) · Kresen Kernow / The Poly (RCPS 1843–56 catalogues for Richard Alexander Westron)',
      why: 'Unlocks Betty Bray’s Cornish father, Alice Jane Davies’s Swansea father, Rebecca Ledster’s London maiden surname, and checks whether 25-year-old Falmouth Artist Richard Alexander Westron ever entered a drawing in the Royal Cornwall Polytechnic Society annual exhibitions!'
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
      kicker: 'Falmouth → Plymouth → Liverpool → Leominster → Swansea · 1795 – 1987 · Primary GRO & TNA Proof',
      tier: 'strong',
      tierLabel: 'Verified Breakthrough',
      title: 'Cracked: The Falmouth Artist Turned Steamer Steward, the Ledster Trail & the 92-Year Skyrme–Perkins Line',
      paragraphs: [
        '<strong>From Falmouth Artist to “Sir Walter Raleigh” Steward (1795–1872):</strong> Proven across four primary generations back to <strong>1795 Falmouth, Cornwall</strong>! Cooper <strong>Richard Westron (1795–1872)</strong> &amp; Talland-born <strong>Susanna Turner (1799–1877)</strong> raised documented Falmouth <strong>Artist Richard Alexander Westron (1825–1872)</strong> (1851 Downing’s Yard, Falmouth; <em>Cornwall Artists Index</em>). After marrying <strong>Mary Ann Burton</strong> in Helston (Q4 1856, <code>5c/389</code>) and welcoming son <strong>Richard Henry</strong> (Q3 1858, <code>5c/209</code>), the 1861 Shipping Census (<code>RG9/4492</code>, Plymouth) catches him earning steady sea wages as <strong>Steward</strong> (age 35, married) aboard the 150-ton coastal/foreign steamer <em>Sir Walter Raleigh</em> under Master Richard Libby and Seaman Richard Uren — explaining why no commercial gallery paintings survive online!',
        '<strong>Liverpool’s Rhyming <code>8b/581</code> Bridge &amp; the West London Ledsters:</strong> Son <strong>Richard Henry Westron</strong> &amp; Swansea-born <strong>Alice Jane Davies</strong> welcomed <strong>Arthur Alexander W[estron] Davies</strong> in West Derby (Liverpool) in Q1 1886 (<code>8b/581</code>) and married nine months later in West Derby (<code>8b/581</code>). Widowed by April 1891 at <strong>196 St Helens Avenue, Swansea</strong> (<code>RG12/4483</code>), Alice raised Arthur in Swansea — where he married <strong>Annie Louisa Ledster</strong> in 1910 (<code>11a/1859</code>), uniting the Cornish Westrons with <strong>John Augustine Ledster</strong> (1854 Paddington – 1938 Swansea, son of Leominster labourer <strong>Robert Ledster</strong> &amp; Paddington-born <strong>Rebecca</strong> — whose brother <strong>John Ledster</strong> at 102 South St also married a Notting Hill bride!) and <strong>Elizabeth Lewis</strong> (m. Q4 1873 Swansea <code>11a/1239</code>). Their son <strong>Fred Westron</strong> (1925–1983) &amp; <strong>Betty Bray</strong> (m. Q1 1946 Cheltenham <code>6a/913</code>) raised seven verified children: <strong>Gloria, Brian, infant Susan A. (Q1 1951), Graham, Royston, David A., and Andrew</strong>.',
        '<strong>The Rare Skyrme–Perkins Longevity Line &amp; Merchant Navy Discovery:</strong> On the maternal tree, great-grandmother <strong>Violet B. Skyrme</strong> (b. Q1 1922, <code>11a/2305</code>; only child <strong>Dayton Stuart Morton</strong>) now connects cleanly through <strong>Trevor Rowland Skyrme</strong> (Q2 1897 – Q4 1957, aged 60, <code>8b/781</code>) &amp; <strong>Gladys May Tucker</strong> (14 Aug 1899 – Q1 1987, aged 87, <code>11a/910</code> &amp; <code>27/2324</code>) to Gen VII parents <strong>Thomas R[owland] Skyrme</strong> (c. 1861 – Q3 1914, aged 53, <code>11a/1001</code>) &amp; Swansea-born <strong>Margaretta (“Margretta”) Perkins</strong> (Q1 1863 – Q4 1955, <code>11a/496</code> &amp; <code>8b/597</code> — living to an archive-record <strong>age 92</strong>!; m. Q3 1894 Swansea <code>11a/1252a</code>, verified 2-name-only page!). Best of all, Violet’s younger brother <strong>Richard R. Skyrme (b. 16 May 1926)</strong> was uncovered in The National Archives as a British <strong>Merchant Navy Seaman</strong> (<code>BT 372 / C8320048</code>, Pouch <code>R505254</code>)!'
      ],
      people: ['cornwall_westron', 'richard_alex_westron', 'richard_henry_westron', 'arthur', 'annie', 'robert_ledster', 'fred', 'betty', 'thomas_skyrme', 'margaretta_perkins', 'trevor_skyrme', 'gladys_tucker', 'violet'],
      links: [
        { label: 'Cornwall Artists Index — Richard Westron', url: 'https://cornwallartists.org/cornwall-artists/richard-westron' },
        { label: 'TNA Merchant Navy — Richard R. Skyrme (C8320048)', url: 'https://discovery.nationalarchives.gov.uk/details/r/C8320048' },
        { label: 'Skyrme One-Name Study', url: 'https://www.skyrme.info/' }
      ]
    }
  ]
};
