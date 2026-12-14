export type Locale = 'sl' | 'en';

export interface ChapterItem {
	t: number;
	label: string;
}

export interface ProofRow {
	level: 'ok' | 'mid' | 'wait';
	badge: string;
	scaleTag: string;
	bold: string;
	rest: string;
}

export interface RuleStep {
	num: string;
	title: string;
	body: string;
}

export interface SlideMeta {
	pill: string;
	caption: string;
	alt: string;
}

export interface TemplateLink {
	href: string;
	title: string;
	sub: string;
	format: string;
	featured?: boolean;
}

export interface PortalCopy {
	lang: Locale;
	metaTitle: string;
	metaDescription: string;
	canonicalUrl: string;
	ogImageUrl: string;
	brandSuffix: string;
	navAriaLabel: string;
	nav: {
		string: string;
		protractor: string;
		jig: string;
		laying: string;
		bricks: string;
	};
	donateLabel: string;
	langSwitchAria: string;

	hero: {
		eyebrow: string;
		titleLine1: string;
		titleEm: string;
		leadBeforeStrong: string;
		leadStrong: string;
		leadAfterStrong: string;
		originLabel: string;
		originBeforeNames: string;
		originNames: string;
		originAfterNames: string;
		ctaPrimary: string;
		videoSrc: string;
		videoLabel: string;
		videoDownloadFallback: string;
		videoChaptersAria: string;
		videoChapters: ChapterItem[];
	};

	methods: {
		primerLabel: string;
		primerSlide: SlideMeta;
		startEyebrow: string;
		startTitle: string;
		startSub: string;
		startOption1Tag: string;
		startOption1Title: string;
		startOption1Body: string;
		startOption1Btn: string;
		startOption2Tag: string;
		startOption2Title: string;
		startOption2Body: string;
		startOption2Btn: string;
		eyebrow: string;
		title: string;
		mutedLine: string;
		cards: {
			id: string;
			stage: string;
			href: string;
			title: string;
			sub: string;
			featured?: boolean;
		}[];
		proofTitle: string;
		proofSub: string;
		proofRows: ProofRow[];
	};

	carouselUi: {
		zoomBtn: string;
		zoomTitle: string;
		slideWord: string;
		prevAria: string;
		nextAria: string;
		lbPrev: string;
		lbNext: string;
		lbClose: string;
	};

	stringSec: {
		eyebrow: string;
		title: string;
		steps: RuleStep[];
		carouselLabel: string;
		slides: [SlideMeta, SlideMeta, SlideMeta, SlideMeta];
	};

	protractorSec: {
		eyebrow: string;
		title: string;
		lead: string;
		svgAria: string;
		tableHeaders: [string, string, string, string];
		walkRows: [string, string, string, string][];
		hint: string;
	};

	jigSec: {
		eyebrow: string;
		title: string;
		mutedLine: string;
		steps: RuleStep[];
		tableHeaders: [string, string, string, string, string];
		cutRows: [string, string, string, string, string][];
		carouselLabel: string;
		slides: [SlideMeta, SlideMeta, SlideMeta, SlideMeta, SlideMeta];
	};

	pourSec: {
		eyebrow: string;
		title: string;
		cards: { kicker: string; body: string }[];
		layingEyebrow: string;
		layingTitle: string;
		layingLead: string;
		clockLoopSrc: string;
		clockLoopCaption: string;
		layingSteps: RuleStep[];
		layingVideoSrc: string;
		layingVideoLabel: string;
		layingVideoChapters: ChapterItem[];
		layingPdfHref: string;
		layingPdfBtn: string;
		layingCarouselLabel: string;
		layingSlides: [SlideMeta, SlideMeta];
		safetyTitle: string;
		safetyRules: { bold: string; rest: string }[];
		templates: TemplateLink[];
	};

	bricksSec: {
		eyebrow: string;
		title: string;
		lead1: string;
		lead2: string;
		shortVideoSrc: string;
		shortVideoLabel: string;
		shortVideoChapters: ChapterItem[];
		ytFullBtn: string;
		ytFullNote: string;
		carouselLabel: string;
		slides: [SlideMeta, SlideMeta, SlideMeta, SlideMeta];
	};

	goalSec: {
		videoSrc: string;
		videoLabel: string;
		videoChapters: ChapterItem[];
		eyebrow: string;
		title: string;
		mutedLine: string;
		contribLead: string;
		honestLeadBefore: string;
		honestLeadStrong: string;
		honestLeadAfter: string;
		tipScaleLabel: string;
		tipTiers: { amount: string; desc: string }[];
		githubBtn: string;
		disclaimer: string;
	};

	footer: {
		col1Dt: string;
		col2Dt: string;
		col2Dd: string;
		col3Dt: string;
		col4Dt: string;
		bottomLeft: string;
		bottomRight: string;
	};
}

export const PORTAL_COPY: Record<Locale, PortalCopy> = {
	sl: {
		lang: 'sl',
		metaTitle: 'ein·stein · Samo ena ploščica: brezplačni DIY kalupi, šablone 1:1 in priročnik 1..6 (do 1.202 ploščic)',
		metaDescription:
			'Ena 13-strana ploščica pokrije poljubno velika tla brez ponavljanja vzorca. Brezplačne 1:1 šablone, 4 načini izdelave kalupa, 8 mm kocke in večobročni polagalni priročnik 1..6 za 58 do 1.202 ploščic (R = 7,65 m).',
		canonicalUrl: 'https://einstein.smilepowered.org/',
		ogImageUrl: 'https://einstein.smilepowered.org/og-image-sl.png',
		brandSuffix: 'SAMO ENA PLOŠČICA',
		navAriaLabel: 'Poglavja strani',
		nav: {
			string: 'Vrvica',
			protractor: 'Kotomer',
			jig: 'Leseni kalup',
			laying: 'Vzorec 1..6',
			bricks: '8 mm kocke',
		},
		donateLabel: 'Doniraj ♥',
		langSwitchAria: 'Izbira jezika',

		hero: {
			eyebrow: 'NEMŠKO »EIN STEIN« = EN KAMEN · BREZPLAČNO IN PRIJAZNO ZA SAMOGRADITELJE',
			titleLine1: 'Ena ploščica.',
			titleEm: 'Tla, ki se nikoli ne ponovijo.',
			leadBeforeStrong: 'Ena sama 13-strana oblika pokrije poljubno velika tla brez ponavljanja vzorca: ',
			leadStrong:
				'približno 6 rdečih osnovnih ploščic A obrneš z licem navzgor, približno 1 od 7 pa je ista šablona, obrnjena zrcalno (modra B)',
			leadAfterStrong:
				'. Vsi načrti, 1:1 šablone in večobročni priročnik (vse do 1.202 ploščic / R = 7,65 m) so brezplačni.',
			originLabel: 'Zakaj ime »einstein« in kdo je odkril obliko:',
			originBeforeNames:
				'Ime izhaja iz nemške besedne zveze »ein Stein«, ki dobesedno pomeni »en kamen« oziroma ena sama ploščica, in nima nobene povezave s fizikom Albertom Einsteinom. To 13-strano aperiodično obliko (»Hat«) so leta 2023 s pravilom nadomeščanja in združevanja sklopov odkrili ',
			originNames: 'David Smith, Joseph Samuel Myers, Craig S. Kaplan in Chaim Goodman-Strauss',
			originAfterNames: ' (»An aperiodic monotile«).',
			ctaPrimary: 'Začni v 10 minutah ↓',
			videoSrc: '/videos/mold_howto_sl.mp4',
			videoLabel: 'IZDELAVA KALUPA · OD ZAČETKA DO KONCA',
			videoDownloadFallback: 'Prenesi video',
			videoChaptersAria: 'Skok na korak videa',
			videoChapters: [
				{ t: 0, label: 'Letev z 2 luknjama' },
				{ t: 20, label: 'Krog in 13 oglišč' },
				{ t: 62, label: 'Razrez 30°/45°' },
				{ t: 98, label: 'Sestava kalupa A' },
				{ t: 108, label: 'Zrcalni kalup B' },
			],
		},

		methods: {
			primerLabel: 'OSNOVNA GEOMETRIJA · RDEČA A + MODRA ZRCALNA B + PRVI PROPELER',
			primerSlide: {
				pill: 'Razumi obliko',
				caption: 'SAMO 3 DOLŽINE STRANIC (105,0 · 181,9 · 210,0 MM) · ISTA ŠABLONA OBRNJENA OKROG DA MODRO B',
				alt: 'Pregledna skica 13-strane rdeče ploščice A, obrnjene modre zrcalne B in prvega 5-delnega sklopa propelerja',
			},
			startEyebrow: 'PRVI KORAK · PREIZKUSI OBLIKO V 10 MINUTAH (IZBERI ENO OD DVEH POTI)',
			startTitle: 'Najprej pridobi 13-strano šablono:',
			startSub: 'Ko imaš šablono iz papirja ali 4 mm vezane plošče v roki, z njo sestaviš leseni kalup za beton (C) ali okvir iz 8 mm kock (D).',
			startOption1Tag: 'POT 1 · NAJHITREJŠI ZAČETEK NA MIZI',
			startOption1Title: 'Natisni polovično 31,5 cm šablono A + B (PDF)',
			startOption1Body: 'Natisni pri 100 % (preveri 100,0 mm merilo), izreži 6 rdečih A in 1 modro B iz kartona ter sestavi prvi propeler na mizi.',
			startOption1Btn: 'Prenesi 31,5 cm A+B PDF ↓',
			startOption2Tag: 'POT 2 · BREZ TISKALNIKA IN ELEKTRIČNEGA ORODJA',
			startOption2Title: 'Nariši polno 63 cm šablono z vrvico in žebljem',
			startOption2Body: 'En žebelj, 31,5 cm vrvice in svinčnik na vezani plošči določijo vseh 13 oglišč brez ravnila in brez kotomera.',
			startOption2Btn: 'Odpri postopek z vrvico (A) ↓',

			eyebrow: 'VSI 4 DELAVNIŠKI POSTOPKI · OD ŠABLONE DO ODLITKA',
			title: 'Štiri poti do iste ploščice.',
			mutedLine: '1. in 2. narišeta šablono · 3. in 4. izdelata prave ploščice.',
			cards: [
				{
					id: 'A',
					stage: '1. FAZA · ŠABLONA',
					href: '#string',
					title: 'Vrvica in žebelj',
					sub: 'Brez ravnila in električnega orodja. Polna velikost 63 cm.',
				},
				{
					id: 'B',
					stage: '1. FAZA · ŠABLONA',
					href: '#protractor',
					title: 'Kotomer in ravnilo',
					sub: 'Najhitreje na papirju. Preizkusna velikost 31,5 cm.',
				},
				{
					id: 'C',
					stage: '2. FAZA · KALUP ZA ULIVANJE',
					href: '#jig',
					title: 'Leseni kalup 30° / 45°',
					sub: '13 letev na zajeralni žagi (samo kota 30° in 45°). Za beton ali mavec.',
					featured: true,
				},
				{
					id: 'D',
					stage: '2. FAZA · ŠOLE IN 3D-TISK',
					href: '#bricks',
					title: '8 mm igrače-kocke',
					sub: '13 ravnih kock + 13 zgornjih kotnikov na 1 listu A4 (19,2 cm).',
				},
			],
			proofTitle: 'KAJ PREVERIŠ PRI VSAKEM MERILU (OD MIZE DO ZIMSKEGA TESTA)',
			proofSub: ' Kaj je že dokazano danes in kaj je načrtovano za terenske preizkuse trdnosti',
			proofRows: [
				{
					level: 'ok',
					badge: 'DOKAZANO',
					scaleTag: '19,2 cm · Šolska miza',
					bold: 'Geometrija in ujemanje kod 1..6:',
					rest: '1 list A4, 8 mm kocke in zaprti stiki modro-rdečih propelerjev.',
				},
				{
					level: 'ok',
					badge: 'DOKAZANO',
					scaleTag: '31,5 cm · Polovična šablona',
					bold: '1:1 A4 šablone in CNC/laserski SVG:',
					rest: 'preverjeno s kontrolnim merilom 100,0 mm in obratom A / zrcalna B.',
				},
				{
					level: 'mid',
					badge: 'PREVERJENO NA MIZI',
					scaleTag: '63,0 cm · Delavniški kalup',
					bold: 'Vrvica, 2-luknjasta letev in rezi 30°/45°:',
					rest: '7 mer stenskih letev (25 × 15 mm) sestavi oba kalupa A in B.',
				},
				{
					level: 'wait',
					badge: 'NAČRTOVAN TEST',
					scaleTag: '63,0 cm · 1 zunanji odlitek',
					bold: 'Zmrzal, dež in cikli tajanja čez zimo:',
					rest: 'še ni testirano. Najprej odlij 1 ploščico in jo pusti zunaj čez zimo.',
				},
				{
					level: 'wait',
					badge: 'NAČRTOVAN TEST',
					scaleTag: '63,0 cm · Obremenitev',
					bold: 'Upogibna trdnost ožine in povoznost:',
					rest: 'meritve nosilnosti z AR-mrežico in V-utori so v načrtu.',
				},
				{
					level: 'wait',
					badge: 'SAMO SIMULACIJA',
					scaleTag: 'Ø 12–15,3 m · 809–1.202 kos',
					bold: 'Velika poslikana tla z motivi po naročilu:',
					rest: 'računalniška simulacija cilja, še ne zgrajena fizična tla.',
				},
			],
		},

		carouselUi: {
			zoomBtn: '⤢ Povečaj',
			zoomTitle: 'Odpri skico v polni ločljivosti',
			slideWord: 'SKICA',
			prevAria: 'Prejšnja skica',
			nextAria: 'Naslednja skica',
			lbPrev: '← Nazaj',
			lbNext: 'Naprej →',
			lbClose: '✕ Zapri',
		},

		stringSec: {
			eyebrow: 'METODA A · VRVICA IN ŽEBELJ (BREZ ELEKTRIČNEGA ORODJA)',
			title: 'En sam krog določi vseh 13 oglišč.',
			steps: [
				{
					num: '01',
					title: 'Žebelj + 31,5 cm vrvice',
					body: 'Zaveži svinčnik na vrvico, na vezano ploščo nariši krog in skozi središčni žebelj potegni ravno vodoravnico.',
				},
				{
					num: '02',
					title: 'Šest korakov po obodu kroga',
					body: 'Z isto dolžino vrvice 6-krat odmeri lok okoli krožnice. Dobiš 6 točk pravilnega šestkotnika.',
				},
				{
					num: '03',
					title: 'Nariši 6-krako zvezdo',
					body: 'Z ravno letvijo poveži vsako drugo točko (dva velika trikotnika). Notranja križišča so nova 3 oglišča.',
				},
				{
					num: '04',
					title: 'Vozel na 10,5 cm (brez ravnila)',
					body: 'Tam, kjer vodoravna črta zvezde prečka žarek iz središča, je točno ⅓ polmera (10,5 cm). S tem kratkim vozlom odmeri zadnjih 5 oglišč.',
				},
				{
					num: '05',
					title: 'Izreži enkrat, obrni za modro zrcalno B',
					body: 'Poveži vseh 13 točk, izreži iz 4 mm vezane plošče in označi »ZGORAJ + puščica lega 1 (12h)«. Obrnjena šablona da modro zrcalno B.',
				},
			],
			carouselLabel: 'VRVICA IN ŽEBELJ · 4 ZAPOREDNI KORAKI',
			slides: [
				{
					pill: 'Krog in obod',
					caption: 'KROG 31,5 CM IN 6 KORAKOV ŠESTKOTNIKA',
					alt: 'Korak 1 metode z vrvico: krog polmera 31,5 cm in 6 točk na obodu',
				},
				{
					pill: 'Zvezda in vozel',
					caption: '6-KRAKA ZVEZDA IN VOZEL NA 10,5 CM',
					alt: 'Korak 2 metode z vrvico: 6-kraka zvezda in vozel na tretjini polmera (10,5 cm)',
				},
				{
					pill: 'Vseh 13 oglišč',
					caption: 'PET KORAKOV PO 10,5 CM ZAKLENE VSEH 13 OGLIŠČ',
					alt: 'Korak 3 metode z vrvico: pet kratkih korakov po 10,5 cm za vseh 13 oglišč',
				},
				{
					pill: 'Zrcalni obrat',
					caption: 'ENA 4 MM ŠABLONA ZA RDEČI KALUP A IN MODRI KALUP B',
					alt: 'Korak 4 metode z vrvico: obrat iste 4 mm šablone za zrcalni kalup B',
				},
			],
		},

		protractorSec: {
			eyebrow: 'METODA B · RISANJE S KOTOMEROM',
			title: 'Nariši črto, zavij, ponovi 13-krat.',
			lead: 'Začni v zelenem krožcu, nariši stranico 1 v desno in sledi tabeli. Modre pike pomenijo zasuk v levo, oranžne v desno. Pojavijo se le tri dolžine in trije koti.',
			svgAria: 'Pot s kotomerom: 13 stranic in zasukov oboda ploščice',
			tableHeaders: ['Stranica', '31,5 cm (mm)', '15,75 cm (mm)', 'Zasuk na koncu'],
			walkRows: [
				['1', '90,9', '45,5', 'levo 90°'],
				['2', '52,5', '26,3', 'levo 60°'],
				['3', '105,0', '52,5', 'levo 60°'],
				['4', '52,5', '26,3', 'desno 90°'],
				['5', '90,9', '45,5', 'levo 60°'],
				['6', '90,9', '45,5', 'levo 90°'],
				['7', '52,5', '26,3', 'levo 60°'],
				['8', '52,5', '26,3', 'desno 90°'],
				['9', '90,9', '45,5', 'levo 60°'],
				['10', '90,9', '45,5', 'levo 90°'],
				['11', '52,5', '26,3', 'desno 60°'],
				['12', '52,5', '26,3', 'levo 90°'],
				['13', '90,9', '45,5', 'se zapre v začetku'],
			],
			hint: 'Nasvet: za polno 63 cm ploščico podvoji vsako dolžino iz prvega stolpca. Če zadnja črta zgreši začetek za več kot 2 mm, preveri zasuka 4 in 8 (edina desna zasuka za 90°).',
		},

		jigSec: {
			eyebrow: 'METODA C · LESENI KALUP ZA ULIVANJE BETONA ALI MAVCA',
			title: '13 letev, samo dva kota žage.',
			mutedLine: 'Vsak stik na kalupu je standardnih 30° ali 45°.',
			steps: [
				{
					num: '01',
					title: 'Leseno šestilo z 2 luknjama',
					body: 'V ravno leseno letev izvrtaj luknje Ø 5 mm pri 0, 105 in 315 mm. Žebelj skozi 0 mm da togo šestilo brez raztezanja vrvice.',
				},
				{
					num: '02',
					title: 'Izreži eno 4 mm šablono',
					body: 'Z lesenim šestilom ali natisnjeno 1:1 šablono izreži eno samo 4 mm vezano ploščo in označi smer lege 1 (12h).',
				},
				{
					num: '03',
					title: 'Odreži 13 stenskih letev (25 × 15 mm)',
					body: 'Porabiš ~2,15 m letve na kalup. Notranjo ploskev vedno drži ob prislonu žage: (+) se odpira navzven, (-) tvori ostro V-konico za 4 notranje zareze.',
				},
				{
					num: '04',
					title: 'Suhi preizkus, nato lepljenje in vijaki',
					body: 'Vseh 13 letev najprej tesno stisni okoli šablone na gladki melaminski plošči, preveri stike, privijači in dno zatesni s tankim silikonom.',
				},
				{
					num: '05',
					title: 'Sestavi še modri zrcalni kalup B',
					body: 'Obrni isto šablono z napisom navzgor in obrni nesimetrične letve. Tla potrebujejo ~6 rdečih osnovnih A na vsako 1 modro zrcalno B.',
				},
			],
			tableHeaders: ['Kos', 'Št.', 'Notranja (mm)', 'Zunanja (mm)', 'Kot L / D'],
			cutRows: [
				['D1', '1×', '210,0', '238,9', '+30° / +30°'],
				['S1', '2×', '105,0', '144,4', '+45° / +30°'],
				['S2', '2×', '105,0', '115,6', '+45° / -30°'],
				['S3', '2×', '105,0', '94,4', '+30° / -45°'],
				['L1', '2×', '181,9', '221,3', '+30° / +45°'],
				['L2', '2×', '181,9', '192,5', '-30° / +45°'],
				['L3', '2×', '181,9', '171,3', '-45° / +30°'],
			],
			carouselLabel: 'LESENI KALUP · 5 TEHNIČNIH SKIC V VISOKI LOČLJIVOSTI',
			slides: [
				{
					pill: 'Letev z 2 luknjama',
					caption: 'LUKNJE Ø 5 MM PRI 0, 105 IN 315 MM',
					alt: 'Lesena letev z izvrtanimi luknjami pri 0, 105 in 315 mm',
				},
				{
					pill: 'Pravilo prislona',
					caption: '(+) ZUNANJI ZAJERALNI REZ IN (-) NOTRANJA V-KONICA',
					alt: 'Kako rezati +30/+45 zunanje kote in -30/-45 notranje V-konice ob prislonu žage',
				},
				{
					pill: '7 profilov letev',
					caption: 'VSEH 7 MER LETEV V PRAVEM RAZMERJU',
					alt: 'Notranje in zunanje dolžine vseh 7 stenskih letev kalupa',
				},
				{
					pill: 'Sestava kalupa A',
					caption: 'RAZPOREDITEV 13 LETEV OKOLI KALUPA A (~6 OD 7)',
					alt: 'Barvni načrt postavitve vseh 13 letev okoli osnovnega kalupa A',
				},
				{
					pill: 'Zrcalni kalup B',
					caption: 'ISTIH 7 MER LETEV ZA ZRCALNI KALUP B (~1 OD 7)',
					alt: 'Barvni načrt postavitve istih 7 mer letev za zrcalni kalup B',
				},
			],
		},

		pourSec: {
			eyebrow: 'ULIVANJE, SISTEM ORIENTACIJ 1..6 (DO 1.202 PLOŠČIC) IN VARNOST',
			title: 'Ulij, označi lego 1 (12h) in polagaj poljubno število obročev.',
			cards: [
				{
					kicker: '01 · PRIPRAVA IN MREŽICA',
					body: 'Kalup tanko namaži z ločilnim oljem. Na polovici višine položi alkalno odporno (AR) stekleno mrežico, ki ojača ožji osrednji pas ploščice.',
				},
				{
					kicker: '02 · ULIVANJE IN VIBRIRANJE',
					body: 'Vlij beton z nizkim deležem vode (30–40 mm za vrtne plošče ali 15 mm za preizkus). Ob stranice za 30 s pritisni vibracijski brusilnik brez papirja, da iztisneš mehurčke.',
				},
				{
					kicker: '03 · PUŠČICA LEGE 1 (12h)',
					body: 'Po 48 urah ploščico razkalupi, na hrbtni strani s kredo označi puščico lege 1 (A1 za rdečo A, B1 za modro B) in polagaj s 3,5 mm distančniki.',
				},
			],
			layingEyebrow: 'USMERJENOST PO URI (1..6) · SREDIŠČE #1 + OBROČI 1–4 (58) VSE DO OBROČA 17 (1.202 PLOŠČIC = R 7,65 M)',
			layingTitle: 'Usmerjenost sredinske modre ploščice najlažje označujemo po smeri urinega kazalca.',
			layingLead:
				'Začetni položaj postavimo na 12. uro (0°), ker takrat puščica na ploščici kaže naravnost navzgor. Ker se vse stranice ploščice stikajo na 60-stopinjski mreži, celoten krog 360° razdelimo na šest enakih korakov po 60°. Na številčnici ure vsak korak za 60° pomeni premik za dve uri naprej: 12h (0°, lega 1), 2h (+60°, lega 2), 4h (+120°, lega 3), 6h (+180°, lega 4), 8h (+240°, lega 5) in 10h (+300°, lega 6). Enako številčnico uporabimo tudi za rdeče ploščice A (A1..A6). Pri samem polaganju v roki pa ploščice za lego 6 (+300°) ne vrtimo petkrat v desno, temveč jo obrnemo za en korak v levo (1L = -60°), za lego 5 (+240°) pa za dva koraka v levo (2L = -120°).',
			clockLoopSrc: '/videos/clock_to_tile_sl.mp4',
			clockLoopCaption: 'PREPROSTO PRAVILO URE: 12. URA JE ZAČETEK (0° NAVZGOR) · VSAKIH +60° POMENI +2 URI IN NASLEDNJO ŠTEVILKO 1..6',
			layingSteps: [
				{
					num: '12h',
					title: 'Zakaj začnemo pri 12. uri in zakaj korak za +60° pomeni +2 uri',
					body: '12. ura (0°) je naravna pokončna lega šablone s puščico navzgor (B1 oziroma A1). Polni krog ima 360° in 12 ur, zato vsak 60-stopinjski zasuk pomeni natanko 2 uri v smeri urinega kazalca. Pri legah 5 (8h) in 6 (10h) v roki uporabimo hitro levo bližnjico 2L (-120°) oziroma 1L (-60°).',
				},
				{
					num: 'B+4A',
					title: 'Sredinska modra B zaklene štiri rdeče sosede A po istem urnem pravilu',
					body: 'Sredinska modra ploščica B1 (12h) zaklene rdeči propeler sosed A2 (2h), A2 (2h), A4 (6h) in A1 (12h). Ko se celoten propeler zavrti za en korak (+60°), se vsaka številka 1..6 preprosto poveča za +1 (po 6 sledi spet 1). Zaporedje črk A in B (A -> AB, B -> A) na pogled spominja na zapis zaporedja črk v verigi DNK, saj je 100 % določeno in se nikoli ne ponovi.',
				},
				{
					num: '1202',
					title: '3-stranski A4 priročnik: 58 (3,4 m) -> 809 (12 m) -> 1.202 ploščic (R = 7,65 m)',
					body: 'Stran 1 vsebuje barvno karto središča #1 in obročev 1–4 (58 kosov), strani 2 in 3 pa celoten seznam kod za središče #1 in obroče R01..R17 (1.202 kosov, premer 15,3 m, površina 183,6 m²).',
				},
			],
			layingVideoSrc: '/videos/pattern_1to6_sl.mp4',
			layingVideoLabel: '02:28 RAZLAGA · ZAKAJ ŠTEJEMO LEGE 1..6 V DESNO IN KAKO POLAGAMO BREZ VRZELI DO 15,3 M',
			layingVideoChapters: [
				{ t: 0, label: '1 · Rdeča A, Modra B in 1..6' },
				{ t: 20, label: '2 · Sočasni štart: 1..6 proti 1L/2L' },
				{ t: 38, label: '3 · Pravilo nadomeščanja (A -> AB)' },
				{ t: 74, label: '4 · Polaganje brez vrzeli + puščice' },
				{ t: 112, label: '5 · Rast do 1.202 ploščic' },
			],
			layingPdfHref: '/templates/hat_17ring_1202tile_prirocnik_1do6_A4_sl.pdf',
			layingPdfBtn: 'Prenesi 3-stranski A4 priročnik 1..6 (58 do 1.202 ploščic · PDF) ↓',
			layingCarouselLabel: 'KARTE ORIENTACIJ 1..6 · SREDIŠČE #1 + OBROČI 1–4 (58) DO OBROČA 17 (1.202 PLOŠČIC)',
			layingSlides: [
				{
					pill: 'Središče + obroči 1–4 (58)',
					caption: '51× RDEČA A + 7× MODRA B · ENOTNE KODE A1..A6 IN B1..B6 (R = 1,70 M)',
					alt: 'Rdeče-modra orientacijska karta za središče #1 in prve 4 obroče (58 ploščic) s kodami A1..A6 in B1..B6',
				},
				{
					pill: 'Središče + obroči 1–17 (1.202)',
					caption: '1.049× RDEČA A + 153× MODRA B · POLMER R = 7,65 M / PREMER Ø 15,3 M (183,6 M²)',
					alt: 'Rdeče-modri zemljevid središča #1 in vseh 17 koncentričnih obročev (1.202 ploščic, polmer 7,65 m)',
				},
			],
			safetyTitle: 'PRED REZANJEM IN ULIVANJEM · ŠTIRI DELAVNIŠKA PRAVILA',
			safetyRules: [
				{
					bold: 'Moker cement in apno povzročata kemične opekline (pH 12–13):',
					rest: 'pri mešanju in ulivanju vedno nosi vodotesne nitrilne rokavice in zaščitna očala.',
				},
				{
					bold: 'Prah pri žaganju lesa in suhe mešanice:',
					rest: 'pri rezanju vezane plošče, letev in suhega betona uporabljaj protiprašno masko FFP2/FFP3 ter zaščito sluha.',
				},
				{
					bold: 'Ločilna olja in tesnilne mase:',
					rest: 'ločilna sredstva in silikon nanašaj v zračnem prostoru daleč od ognja, v skladu z navodili proizvajalca.',
				},
				{
					bold: 'Najprej zimski preizkus ene ploščice:',
					rest: 'odlij eno poskusno ploščico in jo pusti zunaj skozi dež in zmrzal, preden odliješ celotno dvorišče.',
				},
			],
			templates: [
				{
					href: '/templates/hat_17ring_1202tile_prirocnik_1do6_A4_sl.pdf',
					title: 'Priročnik 1..6 (1.202)',
					sub: '3 strani A4 · 58 do 1.202 kos (R 7,65 m)',
					format: 'PDF',
					featured: true,
				},
				{
					href: '/templates/hat_63cm_tile_A_1to1_A4_tiled.pdf',
					title: '63 cm Rdeča A',
					sub: 'A4 listi 1:1 + lega 1 (A1)',
					format: 'PDF',
				},
				{
					href: '/templates/hat_63cm_tile_B_mirror_1to1_A4_tiled.pdf',
					title: '63 cm Modra B',
					sub: 'A4 listi 1:1 + lega 1 (B1)',
					format: 'PDF',
				},
				{
					href: '/templates/hat_315mm_halfscale_AB_1to1_A4.pdf',
					title: '31,5 cm par A + B',
					sub: 'Najhitrejši 10-min papirni test',
					format: 'PDF',
				},
				{
					href: '/templates/hat_8mm_brick_school_kindergarten_1to1_A4.pdf',
					title: '19,2 cm (8 mm kocke)',
					sub: '1 list A4 za A + 1 list za B',
					format: 'PDF',
				},
				{
					href: '/templates/hat_63cm_and_315mm_laser_cnc.svg',
					title: 'Laser / CNC izrez',
					sub: '1:1 milimetrski vektor (A+B)',
					format: 'SVG',
				},
			],
		},

		bricksSec: {
			eyebrow: 'METODA D · 8 MM IGRAČE-KOCKE IN VEČMATERIALNI 3D-TISK',
			title: 'Sestavi kalup iz ravnih kock, ki jih že imaš doma.',
			lead1:
				'13 standardnih ravnih 8 mm kock (6× 1×2, 6× 1×4 in 1× 1×6) + 13 majhnih 3D-natisnjenih kotnikov, ki se nataknejo od zgoraj na kateri koli ravni mizi. Kocke 1×1 služijo kot distančniki za enakomerno fugo, na koncu pa jih pobereš ven.',
			lead2:
				'Če ploščice natisneš v čistih barvah filamenta s prožno osnovo TPU 95A in V-utori, dobiš trpežen šolski mozaik brez kapljice barve.',
			shortVideoSrc: '/videos/brick_mold_short_sl.mp4',
			shortVideoLabel: 'HITRI PREGLED · KALUP IZ 8 MM KOCK IN 61-DELNI MOZAIK',
			shortVideoChapters: [
				{ t: 0, label: '13 kock + kotniki' },
				{ t: 8, label: 'Prožni V-utori' },
				{ t: 16, label: '61 ploščic + 1×1' },
				{ t: 24, label: '0 odpadka + 3D igra' },
			],
			ytFullBtn: 'Glejte celotna podrobna navodila (02:15) na YouTubu →',
			ytFullNote: 'Na strani se predvaja hiter 32-sekundni MP4 povzetek brez piškotkov; podrobni vodniki z možnostjo podpore so na YouTubu.',
			carouselLabel: 'SISTEM 8 MM KOCK · 4 SKICE V VISOKI LOČLJIVOSTI',
			slides: [
				{
					pill: 'Zgornji kotniki',
					caption: '13 RAVNIH 8 MM KOCK + 13 3D-NATISNJENIH KOTNIKOV',
					alt: '13 ravnih 8 mm kock, povezanih od zgoraj s 13 3D-natisnjenimi kotniki',
				},
				{
					pill: 'V-utori in 1×1',
					caption: 'PROŽNA OSNOVA Z V-UTORI + KOCKE 1×1 KOT DISTANČNIKI',
					alt: 'Prerez togih barvnih ploskev na prožni osnovi TPU 95A ter kocka 1x1 za razmik',
				},
				{
					pill: 'Stopnje merila',
					caption: 'OD ŠOLSKE MIZE (19,2 CM) DO DVORIŠČNIH PLOŠČ (63 CM)',
					alt: 'Modularna lestvica meril od 19,2 cm šolskih ploščic do 63 cm betonskih plošč',
				},
				{
					pill: 'Mozaik 61 ploščic',
					caption: '61 ENOBARVNIH PLOŠČIC SESTAVI 1,15 M ŠOLSKO SONCE',
					alt: 'Sestavljen 61-delni večbarvni 3D-natisnjen šolski mozaik sonca',
				},
			],
		},

		goalSec: {
			videoSrc: '/videos/custom_floor_goal_sl.mp4',
			videoLabel: 'SIMULACIJA · KONCEPT MANDALE IN PREDRAZVRŠČENIH ZABOJEV',
			videoChapters: [
				{ t: 0, label: '1. prehod · Č/B oblike' },
				{ t: 11, label: '2. prehod · Barve in zaboji' },
				{ t: 30, label: 'Mandala + Sonce (cilj)' },
			],
			eyebrow: 'NAŠ DOLGOROČNI CILJ · DANES RAČUNALNIŠKA SIMULACIJA',
			title: 'Kam želimo pripeljati projekt:',
			mutedLine: 'predrazvrščeni zaboji z motivi in prava poslikana tla.',
			contribLead:
				'Naš praktični prispevek k odkritju iz leta 2023 so odprtokodni delavniški postopki za samograditelje: risanje z vrvico in zvezdo, 13-koračna pot s kotomerom, leseni kalup s koti 30°/45°, večobročni polagalni sistem po številčnici ure 1..6 (do 1.202 ploščic) ter okvir iz 8 mm kock.',
			honestLeadBefore: '809-delna poslikana tla na levi strani trenutno obstajajo ',
			honestLeadStrong: 'izključno kot naša računalniška simulacija',
			honestLeadAfter:
				'. Vse DIY šablone in priročnike ohranjamo 100 % brezplačne, hkrati pa zbiramo prostovoljno podporo skupnosti za naslednji razvojni cikel: zimske preizkuse trdnosti, trajne kalupe in predrazvrščene zaboje.',
			tipScaleLabel: 'PROSTOVOLJNA LESTVICA PODPORE (REVOLUT · POLJUBEN ZNESEK):',
			tipTiers: [
				{ amount: '1 €', desc: 'Kava za delavnico' },
				{ amount: '3 €', desc: 'Filament / beton za testni odlitek' },
				{ amount: '5 €+', desc: 'Zimski testi in naslednji razvojni cikel' },
			],
			githubBtn: 'Vprašanja in razvoj na GitHubu →',
			disclaimer:
				'Donacije so namenjene fizičnim preizkusom v delavnici in razvoju orodij. Trenutno ne prodajamo in ne pošiljamo nobenih izdelkov; vse DIY šablone ostajajo brezplačne (BSD-3-Clause).',
		},

		footer: {
			col1Dt: 'Portal',
			col2Dt: 'Brezplačni priročniki',
			col2Dd: '1:1 PDF-ji, karta 1.202 kosov in SVG',
			col3Dt: 'Odprtokodni repozitorij',
			col4Dt: 'Licenca in skupnost',
			bottomLeft: 'EIN·STEIN · EN KAMEN · SAMO ENA PLOŠČICA',
			bottomRight: 'BREZPLAČNO · PRIJAZNO ZA SAMOGRADITELJE',
		},
	},

	en: {
		lang: 'en',
		metaTitle: 'ein·stein · Only One Tile: Free DIY Molds, 1:1 Templates & 1..6 Multi-Ring Manual (1,202 Tiles)',
		metaDescription:
			'One 13-sided tile covers any floor without ever repeating its pattern. Free 1:1 templates, 4 DIY mold methods, 8 mm brick kits, and a 3-page 1..6 laying manual up to 1,202 tiles (R = 7.65 m).',
		canonicalUrl: 'https://einstein.smilepowered.org/en/',
		ogImageUrl: 'https://einstein.smilepowered.org/og-image-en.png',
		brandSuffix: 'ONLY 1 TILE',
		navAriaLabel: 'Page sections',
		nav: {
			string: 'String',
			protractor: 'Protractor',
			jig: 'Mold box',
			laying: '1..6 Pattern',
			bricks: 'Toy bricks',
		},
		donateLabel: 'Donate ♥',
		langSwitchAria: 'Language selector',

		hero: {
			eyebrow: 'GERMAN "EIN STEIN" = ONE STONE · FREE & DIY FRIENDLY',
			titleLine1: 'One tile.',
			titleEm: 'A floor that never repeats.',
			leadBeforeStrong: 'One 13-sided shape covers a floor of any size without ever repeating its pattern: ',
			leadStrong:
				'roughly 6 Red standard A tiles laid face-up, plus 1 in 7 using the exact same cutout flipped over (Blue Mirror B)',
			leadAfterStrong:
				'. Every plan, 1:1 template, and the multi-ring 1..6 laying manual (out to 1,202 tiles / R = 7.65 m) is free.',
			originLabel: 'Why "einstein" & who discovered the shape:',
			originBeforeNames:
				'The term comes from the German words "ein Stein", meaning literally "one stone" (a single tile shape), and has no connection to the physicist Albert Einstein. This 13-sided aperiodic monotile ("Hat") and its substitution-clustering mechanism were discovered in 2023 by ',
			originNames: 'David Smith, Joseph Samuel Myers, Craig S. Kaplan, and Chaim Goodman-Strauss',
			originAfterNames: ' ("An aperiodic monotile").',
			ctaPrimary: 'Start in 10 minutes ↓',
			videoSrc: '/videos/mold_howto_en.mp4',
			videoLabel: 'MOLD BUILD · START TO FINISH',
			videoDownloadFallback: 'Download the video',
			videoChaptersAria: 'Jump to video step',
			videoChapters: [
				{ t: 0, label: '2-hole ruler' },
				{ t: 20, label: 'Circle & 13 corners' },
				{ t: 62, label: '30°/45° strip cuts' },
				{ t: 98, label: 'Frame Mold A' },
				{ t: 108, label: 'Mirror Mold B' },
			],
		},

		methods: {
			primerLabel: 'CORE GEOMETRY · RED TILE A + BLUE MIRROR B + FIRST PROPELLER CLUSTER',
			primerSlide: {
				pill: 'Understand the tile',
				caption: 'ONLY 3 EDGE LENGTHS (105.0 · 181.9 · 210.0 MM) · FLIPPING THE SAME CUTOUT GIVES BLUE MIRROR B',
				alt: 'Visual overview of Red Standard Tile A, flipped Blue Mirror Tile B, and their 5-tile Propeller cluster',
			},
			startEyebrow: 'FIRST ACTION · TRY THE SHAPE IN 10 MINUTES (TWO UNMISTAKABLE PATHS)',
			startTitle: 'Get your 13-sided template first:',
			startSub: 'Once you hold a paper or 4 mm plywood cutout in your hand, use it to frame the wooden concrete casting box (C) or 8 mm brick mold (D).',
			startOption1Tag: 'PATH 1 · FASTEST BENCHTOP TEST',
			startOption1Title: 'Print the half-scale 31.5 cm A + B PDF',
			startOption1Body: 'Print at 100% (verify the 100.0 mm check bar), cut 6 Red A + 1 Blue B out of cardstock, and lock your first Propeller together.',
			startOption1Btn: 'Download 31.5 cm A+B PDF ↓',
			startOption2Tag: 'PATH 2 · NO PRINTER & NO POWER TOOLS',
			startOption2Title: 'Draw the full 63 cm template with string & a nail',
			startOption2Body: 'One nail, a 31.5 cm piece of string, and a pencil mark all 13 corners directly on plywood with no ruler or protractor.',
			startOption2Btn: 'Jump to String & Nail (A) ↓',

			eyebrow: 'ALL 4 WORKSHOP METHODS · FROM TEMPLATE TO CAST PAVER',
			title: 'Four ways to the same shape.',
			mutedLine: 'A & B make the template · C & D cast or print real tiles.',
			cards: [
				{
					id: 'A',
					stage: 'STAGE 1 · TEMPLATE',
					href: '#string',
					title: 'String & nail',
					sub: 'No ruler or power tools. 63 cm full size.',
				},
				{
					id: 'B',
					stage: 'STAGE 1 · TEMPLATE',
					href: '#protractor',
					title: 'Protractor walk',
					sub: 'Fastest on paper. 31.5 cm test size.',
				},
				{
					id: 'C',
					stage: 'STAGE 2 · CASTING MOLD',
					href: '#jig',
					title: 'Wooden 30° / 45° box',
					sub: '13 strips on a miter saw (30° & 45° stops only). Concrete or plaster.',
					featured: true,
				},
				{
					id: 'D',
					stage: 'STAGE 2 · CLASSROOMS & 3D',
					href: '#bricks',
					title: '8 mm toy bricks',
					sub: '13 straight bricks + 13 top-clip corners on 1 A4 sheet (19.2 cm).',
				},
			],
			proofTitle: 'WHAT IS PROVEN AT EACH SCALE (DESK MODEL TO WINTER TEST)',
			proofSub: 'What is verified today vs. physical outdoor checks planned next',
			proofRows: [
				{
					level: 'ok',
					badge: 'PROVEN',
					scaleTag: '19.2 cm · Classroom desk',
					bold: 'Geometry & 1..6 Propeller fit:',
					rest: 'single A4 sheet, 8 mm brick mold, and closed Red/Blue seams.',
				},
				{
					level: 'ok',
					badge: 'PROVEN',
					scaleTag: '31.5 cm · Half-scale sheet',
					bold: '1:1 printable A4 & CNC vector paths:',
					rest: 'verified against a 100.0 mm scale bar and A / Mirror B flip check.',
				},
				{
					level: 'mid',
					badge: 'BENCH-VERIFIED',
					scaleTag: '63.0 cm · Workshop mold',
					bold: 'String, 2-hole ruler & 30°/45° wood cuts:',
					rest: '7 batten sizes (25 × 15 mm) build both Mold A and Mirror Mold B.',
				},
				{
					level: 'wait',
					badge: 'PLANNED CHECK',
					scaleTag: '63.0 cm · 1 outdoor paver',
					bold: 'Winter frost & freeze-thaw cycles:',
					rest: 'not tested yet. Cast 1 tile and leave it outdoors through a winter first.',
				},
				{
					level: 'wait',
					badge: 'PLANNED CHECK',
					scaleTag: '63.0 cm · Load test',
					bold: 'Waist flexural strength & vehicle load:',
					rest: 'physical break tests with AR-glass mesh and V-grooves are planned.',
				},
				{
					level: 'wait',
					badge: 'SIMULATION ONLY',
					scaleTag: 'Ø 12–15.3 m · 809–1,202 pcs',
					bold: 'Large custom-artwork floors:',
					rest: 'software simulation of our R&D goal, not a built physical floor yet.',
				},
			],
		},

		carouselUi: {
			zoomBtn: '⤢ Full size',
			zoomTitle: 'Open full-resolution diagram',
			slideWord: 'SLIDE',
			prevAria: 'Previous slide',
			nextAria: 'Next slide',
			lbPrev: '← Prev',
			lbNext: 'Next →',
			lbClose: '✕ Close',
		},

		stringSec: {
			eyebrow: 'METHOD A · STRING & NAIL (NO POWER TOOLS)',
			title: 'One circle gives you every corner.',
			steps: [
				{
					num: '01',
					title: 'Nail + 31.5 cm string',
					body: 'Tie a pencil to the string, draw a circle on plywood, and snap a straight horizontal line through the center nail.',
				},
				{
					num: '02',
					title: 'Walk the string 6× around the rim',
					body: 'Keep the exact same string length and step it around the circle 6 times to mark a regular hexagon.',
				},
				{
					num: '03',
					title: 'Draw the 6-point star',
					body: 'Connect every second rim point into two big triangles. Their inner crossings give 3 more tile corners.',
				},
				{
					num: '04',
					title: 'Tie a knot at 10.5 cm (no ruler needed)',
					body: 'Where the horizontal star line crosses a spoke is exactly ⅓ of the radius (10.5 cm). Use that knot to step out the last 5 corners.',
				},
				{
					num: '05',
					title: 'Cut once, flip over for Blue Mirror B',
					body: 'Connect all 13 corners, cut from 4 mm plywood, and mark "TOP + Position 1 (12h) arrow". Flipping the cutout over gives Blue Mirror B.',
				},
			],
			carouselLabel: 'STRING & NAIL · 4 SEQUENTIAL STEPS',
			slides: [
				{
					pill: 'Circle & rim',
					caption: '31.5 CM CIRCLE & 6-STEP HEXAGON WALK',
					alt: 'Step 1 of string method: 31.5 cm circle and 6 hexagon rim marks',
				},
				{
					pill: 'Star & knot',
					caption: '6-POINT STAR & AUTOMATIC 10.5 CM KNOT',
					alt: 'Step 2 of string method: 6-point star crossings and 10.5 cm string knot',
				},
				{
					pill: '13 corners',
					caption: 'FIVE 10.5 CM STEPS LOCK ALL 13 CORNERS',
					alt: 'Step 3 of string method: stepping five 10.5 cm segments to lock all 13 corners',
				},
				{
					pill: 'Flip mirror',
					caption: 'ONE 4 MM TEMPLATE BUILDS RED MOLD A & BLUE MIRROR B',
					alt: 'Step 4 of string method: flipping one plywood template over for Mirror Mold B',
				},
			],
		},

		protractorSec: {
			eyebrow: 'METHOD B · PROTRACTOR WALK',
			title: 'Draw a line, turn, repeat 13×.',
			lead: 'Start at the green circle, draw edge 1 to the right, and follow the table. Blue dots mean turn left, orange mean turn right. Only three lengths and three angles appear.',
			svgAria: 'Protractor walk: 13 edges and turns of the tile outline',
			tableHeaders: ['Edge', '31.5 cm (mm)', '15.75 cm (mm)', 'Then turn'],
			walkRows: [
				['1', '90.9', '45.5', 'left 90°'],
				['2', '52.5', '26.3', 'left 60°'],
				['3', '105.0', '52.5', 'left 60°'],
				['4', '52.5', '26.3', 'right 90°'],
				['5', '90.9', '45.5', 'left 60°'],
				['6', '90.9', '45.5', 'left 90°'],
				['7', '52.5', '26.3', 'left 60°'],
				['8', '52.5', '26.3', 'right 90°'],
				['9', '90.9', '45.5', 'left 60°'],
				['10', '90.9', '45.5', 'left 90°'],
				['11', '52.5', '26.3', 'right 60°'],
				['12', '52.5', '26.3', 'left 90°'],
				['13', '90.9', '45.5', 'closes at start'],
			],
			hint: 'Tip: for a full 63 cm tile, double every length in the first column. If your last line misses the start by more than 2 mm, re-check turns 4 and 8 (the only two 90° right turns).',
		},

		jigSec: {
			eyebrow: 'METHOD C · WOODEN MOLD BOX FOR CASTING',
			title: '13 strips, two saw angles.',
			mutedLine: 'Every corner on the box is 30° or 45°.',
			steps: [
				{
					num: '01',
					title: 'Make the 2-hole wooden ruler',
					body: 'Drill Ø 5 mm holes at 0, 105, and 315 mm in a straight scrap slat. A brad nail at 0 mm gives a rigid compass that will not stretch.',
				},
				{
					num: '02',
					title: 'Cut one 4 mm plywood template',
					body: 'Use the 2-hole ruler or printed 1:1 sheet to cut one clean 4 mm plywood master and mark the Position 1 (12h) arrow.',
				},
				{
					num: '03',
					title: 'Cut 13 wall strips (25 × 15 mm)',
					body: 'Uses ~2.15 m of strip stock per mold. Keep the inner face against the saw fence: (+) flares outward, (-) forms a spear point for the 4 inward notches.',
				},
				{
					num: '04',
					title: 'Dry-fit, then glue & screw',
					body: 'Clamp all 13 strips snug around your plywood cutout on glossy melamine first, verify every joint, screw down, and seal seams with silicone.',
				},
				{
					num: '05',
					title: 'Build Blue Mirror Mold B with the same cuts',
					body: 'Flip the template face-up and flip asymmetric strips end-for-end. A floor uses ~6 Red standard Tile A per 1 Blue Mirror Tile B.',
				},
			],
			tableHeaders: ['Part', 'Qty', 'Inner (mm)', 'Outer (mm)', 'Miter L / R'],
			cutRows: [
				['D1', '1×', '210.0', '238.9', '+30° / +30°'],
				['S1', '2×', '105.0', '144.4', '+45° / +30°'],
				['S2', '2×', '105.0', '115.6', '+45° / -30°'],
				['S3', '2×', '105.0', '94.4', '+30° / -45°'],
				['L1', '2×', '181.9', '221.3', '+30° / +45°'],
				['L2', '2×', '181.9', '192.5', '-30° / +45°'],
				['L3', '2×', '181.9', '171.3', '-45° / +30°'],
			],
			carouselLabel: 'WOODEN MOLD BOX · 5 HIGH-RES SLIDES',
			slides: [
				{
					pill: '2-hole ruler',
					caption: 'DRILL Ø 5 MM HOLES AT 0, 105 & 315 MM',
					alt: '2-hole wooden ruler compass with holes at 0, 105 and 315 mm',
				},
				{
					pill: 'Miter rule',
					caption: '(+) OUTWARD MITERS VS. (-) INWARD V-NOTCH SPEARS',
					alt: 'How to cut +30/+45 outward miters vs -30/-45 inward V-notch spear cuts against the saw fence',
				},
				{
					pill: '7 strip sizes',
					caption: 'TRUE-SCALE PROFILES OF ALL 7 STRIP PARTS',
					alt: 'True-proportion profiles and inner/outer lengths of all 7 mold wall strips',
				},
				{
					pill: 'Mold A map',
					caption: 'WHERE ALL 13 STRIPS SIT AROUND MOLD A (~6 IN 7)',
					alt: 'Color-coded assembly placement map of all 13 wall strips around Mold A',
				},
				{
					pill: 'Mirror B map',
					caption: 'SAME 7 STRIP SIZES FLIPPED FOR MIRROR MOLD B (~1 IN 7)',
					alt: 'Color-coded assembly placement map for Mirror Mold B using the same 7 strip sizes',
				},
			],
		},

		pourSec: {
			eyebrow: 'POUR, 1..6 ROTATION SYSTEM (UP TO 1,202 TILES) & SAFETY',
			title: 'Pour, mark Position 1 (12h), and scale to any ring count.',
			cards: [
				{
					kicker: '01 · PREP & MESH',
					body: 'Lightly oil the mold. Lay alkali-resistant (AR) fiberglass mesh halfway through the pour to reinforce the tile’s narrower central waist.',
				},
				{
					kicker: '02 · POUR & VIBRATE',
					body: 'Use low-water concrete (30–40 mm for outdoor pavers, 15 mm for bench tests). Press an orbital sander (no pad) against the outside walls for 30 s to release air.',
				},
				{
					kicker: '03 · MARK POSITION 1 (12h)',
					body: 'Demold after 48 h, chalk the Position 1 (12h) arrow from the template (A1 on Red A, B1 on Blue Mirror B), and lay with 3.5 mm spacers.',
				},
			],
			layingEyebrow: 'CLOCKWISE ORIENTATION (1..6) · CENTER #1 + RINGS 1–4 (58) UP TO RING 17 (1,202 TILES = R 7.65 M)',
			layingTitle: 'The easiest way to mark the center blue tile orientation is clockwise around a watch face.',
			layingLead:
				'We set 12 o\'clock (0°) as our starting reference because the chalked arrow on the tile points straight up. Since every tile edge meets on a 60-degree grid, a full 360° circle divides cleanly into six equal 60° steps. On a watch face, each 60° step moves two hours clockwise: 12h (0°, Position 1), 2h (+60°, Position 2), 4h (+120°, Position 3), 6h (+180°, Position 4), 8h (+240°, Position 5), and 10h (+300°, Position 6). We use the exact same six clock codes for Red Tile A (A1..A6). When rotating a tile in your hands, you never need to turn five steps right to reach Position 6 (+300°); one quick turn to the left (1L = -60°) lands on the exact same pose, and two steps left (2L = -120°) reach Position 5 (+240°).',
			clockLoopSrc: '/videos/clock_to_tile_en.mp4',
			clockLoopCaption: 'WATCH-TO-TILE RULE: 12 O\'CLOCK IS THE TOP REFERENCE (0°) · EACH +60° STEP ADVANCES +2 HOURS TO THE NEXT POSE 1..6',
			layingSteps: [
				{
					num: '12h',
					title: 'Why 12 o\'clock is the start and why +60° equals +2 hours',
					body: '12 o\'clock (0°) is the upright home position with the tile arrow pointing straight up (B1 or A1). A full circle has 360° and 12 hours, so every 60° turn moves exactly 2 hours clockwise. For Positions 5 (8h) and 6 (10h), your hands simply take the short left turn 2L (-120°) or 1L (-60°).',
				},
				{
					num: 'B+4A',
					title: 'Center Blue B locks four Red A neighbors by the same clock rule',
					body: 'Center Blue B1 (12h) locks four Red neighbors at A2 (2h), A2 (2h), A4 (6h), and A1 (12h). Rotate an entire Propeller by one 60° click and every number 1..6 increases by +1 (after 6 comes 1 again). Written as A and B letter sequences (A -> AB, B -> A), this substitution rule visually resembles letter sequences in a DNA strand because it is 100% deterministic yet never repeats.',
				},
				{
					num: '1202',
					title: '3-page A4 manual: 58 (3.4 m) -> 809 (12 m) -> 1,202 tiles (R = 7.65 m)',
					body: 'Page 1 shows the 58-tile visual map (Center #1 and Rings 1–4); Pages 2 and 3 list all Center #1 and R01..R17 codes for 1,202 tiles (15.3 m diameter, 183.6 m²).',
				},
			],
			layingVideoSrc: '/videos/pattern_1to6_en.mp4',
			layingVideoLabel: '02:28 EXPLAINER · WHY WE COUNT POSITIONS 1..6 CLOCKWISE & LAY GAP-FREE TO 15.3 M',
			layingVideoChapters: [
				{ t: 0, label: '1 · Red A, Blue B & 1..6' },
				{ t: 20, label: '2 · Simultaneous race: 1..6 vs 1L/2L' },
				{ t: 38, label: '3 · Substitution rule (A -> AB)' },
				{ t: 74, label: '4 · Gap-free laying + arrows' },
				{ t: 112, label: '5 · Scaling to 1,202 tiles' },
			],
			layingPdfHref: '/templates/hat_17ring_1202tile_manual_1to6_A4_en.pdf',
			layingPdfBtn: 'Download 3-Page 1..6 Laying Manual (58 to 1,202 Tiles · PDF) ↓',
			layingCarouselLabel: '1..6 ORIENTATION MAPS · CENTER #1 + RINGS 1–4 (58) TO RING 17 (1,202 TILES)',
			layingSlides: [
				{
					pill: 'Center + Rings 1–4 (58)',
					caption: '51× RED A + 7× BLUE MIRROR B · UNIFIED A1..A6 & B1..B6 CODES (R = 1.70 M)',
					alt: 'Red and Blue 1..6 orientation map for Center #1 and the first 4 rings (58 tiles)',
				},
				{
					pill: 'Center + Rings 1–17 (1,202)',
					caption: '1,049× RED A + 153× BLUE B · RADIUS R = 7.65 M / DIAMETER Ø 15.3 M (183.6 M²)',
					alt: 'Red and Blue overview map of Center #1 and all 17 concentric rings (1,202 tiles, radius 7.65 m)',
				},
			],
			safetyTitle: 'BEFORE YOU CUT OR POUR · FOUR WORKSHOP RULES',
			safetyRules: [
				{
					bold: 'Wet cement & lime burn skin (pH 12–13):',
					rest: 'wear waterproof nitrile gloves and eye protection whenever mixing or pouring.',
				},
				{
					bold: 'Sawing & dry-mix dust:',
					rest: 'wear an FFP2/FFP3 dust mask and hearing/eye protection when cutting wood, plywood, or dry concrete.',
				},
				{
					bold: 'Mold release & sealants:',
					rest: 'apply release agents and silicone in a ventilated area away from heat or flames, following the product label.',
				},
				{
					bold: 'Winter-test one tile first:',
					rest: 'cast a single test paver and leave it outside through rain and frost before committing to a full patio.',
				},
			],
			templates: [
				{
					href: '/templates/hat_17ring_1202tile_manual_1to6_A4_en.pdf',
					title: '1..6 Manual (1,202)',
					sub: '3-page A4 · 58 to 1,202 pcs (R 7.65 m)',
					format: 'PDF',
					featured: true,
				},
				{
					href: '/templates/hat_63cm_tile_A_1to1_A4_tiled.pdf',
					title: '63 cm Red Tile A',
					sub: 'A4 pages 1:1 + Pos 1 (A1)',
					format: 'PDF',
				},
				{
					href: '/templates/hat_63cm_tile_B_mirror_1to1_A4_tiled.pdf',
					title: '63 cm Blue Mirror B',
					sub: 'A4 pages 1:1 + Pos 1 (B1)',
					format: 'PDF',
				},
				{
					href: '/templates/hat_315mm_halfscale_AB_1to1_A4.pdf',
					title: '31.5 cm pair A + B',
					sub: 'Fastest 10-min paper test',
					format: 'PDF',
				},
				{
					href: '/templates/hat_8mm_brick_school_kindergarten_1to1_A4.pdf',
					title: '19.2 cm (8 mm bricks)',
					sub: '1 A4 sheet A + 1 sheet B',
					format: 'PDF',
				},
				{
					href: '/templates/hat_63cm_and_315mm_laser_cnc.svg',
					title: 'Laser / CNC cut',
					sub: '1:1 millimeter vector (A+B)',
					format: 'SVG',
				},
			],
		},

		bricksSec: {
			eyebrow: 'METHOD D · 8 MM TOY BRICKS & MULTI-MATERIAL 3D PRINTING',
			title: 'Snap a mold from straight bricks you already own.',
			lead1:
				'13 standard 8 mm straight bricks (6× 1×2, 6× 1×4, and 1× 1×6) + 13 small 3D-printed corners that clip downward from above on any flat table. Standard 1×1 bricks act as even joint spacers, then pop right out to reuse.',
			lead2:
				'Co-printing tiles in solid filament colors over a thin flexible TPU 95A V-groove base creates a durable classroom mosaic with zero paint.',
			shortVideoSrc: '/videos/brick_mold_short_en.mp4',
			shortVideoLabel: 'QUICK SUMMARY · 8 MM BRICK MOLD & 61-TILE SUN MOSAIC',
			shortVideoChapters: [
				{ t: 0, label: '13 bricks + clips' },
				{ t: 8, label: 'Flexible V-grooves' },
				{ t: 16, label: '61 tiles + 1×1' },
				{ t: 24, label: 'Zero waste + 3D play' },
			],
			ytFullBtn: 'Watch full 02:15 detailed instructions on YouTube →',
			ytFullNote: 'A fast 32-second cookie-free MP4 teaser plays here; full step-by-step builds and creator support live on YouTube.',
			carouselLabel: '8 MM BRICK SYSTEM · 4 HIGH-RES SLIDES',
			slides: [
				{
					pill: 'Top-clip mold',
					caption: '13 STRAIGHT 8 MM BRICKS + 13 TOP-CLIP CORNERS',
					alt: '13 straight 8 mm toy bricks joined from above by 13 3D-printed top-clip corners',
				},
				{
					pill: 'Flex & spacers',
					caption: 'FLEXIBLE V-GROOVE BASE + REUSABLE 1×1 SPACERS',
					alt: 'Cross-section of rigid colored facets over a flexible V-groove base plus 1x1 brick spacer',
				},
				{
					pill: 'Scale ladder',
					caption: '19.2 CM DESK SCALE UP TO 63 CM PATIO PAVERS',
					alt: 'Modular 8.00 mm scale ladder from 19.2 cm classroom tiles up to 63 cm patio slabs',
				},
				{
					pill: '61-tile mosaic',
					caption: 'SOLID-COLOR 61-TILE CLASSROOM SUN (ZERO PAINT)',
					alt: 'Completed 61-tile multi-color 3D-printed classroom sun mosaic spaced with 1x1 bricks',
				},
			],
		},

		goalSec: {
			videoSrc: '/videos/custom_floor_goal_en.mp4',
			videoLabel: 'SIMULATION · MANDALA & PRE-SORTED CRATE CONCEPT',
			videoChapters: [
				{ t: 0, label: 'Pass 1 · B/W shapes' },
				{ t: 11, label: 'Pass 2 · Colour & crates' },
				{ t: 30, label: 'Mandala + Sun goal' },
			],
			eyebrow: 'OUR LONG-TERM GOAL · COMPUTER SIMULATION TODAY',
			title: 'Where we want to take this:',
			mutedLine: 'pre-sorted motif crates & real custom floors.',
			contribLead:
				'Our practical contribution to the 2023 monotile discovery is open-source workshop tooling for DIY builders: the string-and-star layout, 13-step protractor walk, 30°/45° miter-saw mold box, clockwise 1..6 multi-ring laying system (up to 1,202 tiles), and 8 mm top-clip brick frame.',
			honestLeadBefore: 'Right now, the 809-tile custom floors on the left exist ',
			honestLeadStrong: 'only in our computer simulations',
			honestLeadAfter:
				'. We keep every DIY mold plan and laying manual 100% free while gathering community support for the next R&D cycle: winter durability tests, long-life molds, and pre-sorted motif crates.',
			tipScaleLabel: 'VOLUNTARY WORKSHOP TIP SCALE (REVOLUT · ANY AMOUNT):',
			tipTiers: [
				{ amount: '€1', desc: 'Workshop coffee' },
				{ amount: '€3', desc: 'Filament / concrete for a test cast' },
				{ amount: '€5+', desc: 'Winter tests & next R&D tooling cycle' },
			],
			githubBtn: 'Questions / Follow R&D on GitHub →',
			disclaimer:
				'Donations fund physical workshop tests and next-cycle tooling. No products are sold or shipped yet, and all DIY templates remain free (BSD-3-Clause).',
		},

		footer: {
			col1Dt: 'Portal',
			col2Dt: 'Free DIY Manuals',
			col2Dd: '1:1 PDFs, 1,202-Tile Manual & SVG',
			col3Dt: 'Open Source Repo',
			col4Dt: 'License & Ethos',
			bottomLeft: 'EIN·STEIN · ONE STONE · SAMO ENA PLOŠČICA',
			bottomRight: 'FREE · DIY FRIENDLY',
		},
	},
};
