export type Locale = 'sl' | 'en';

export interface ChapterItem {
	t: number;
	label: string;
}

export interface ProofRow {
	level: 'ok' | 'mid' | 'wait';
	badge: string;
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
		ctaPrimary: string;
		videoSrc: string;
		videoPosterKey: Locale;
		videoLabel: string;
		videoDownloadFallback: string;
		videoChaptersAria: string;
		videoChapters: ChapterItem[];
	};

	methods: {
		eyebrow: string;
		title: string;
		mutedLine: string;
		cards: {
			id: string;
			href: string;
			title: string;
			sub: string;
			featured?: boolean;
		}[];
		hintPrefix: string;
		hintTemplateLink: string;
		hintMiddle: string;
		hintStepC: string;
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
		layingSteps: RuleStep[];
		layingPdfHref: string;
		layingPdfBtn: string;
		layingCarouselLabel: string;
		layingSlide: SlideMeta;
		safetyTitle: string;
		safetyRules: { bold: string; rest: string }[];
		templates: TemplateLink[];
	};

	bricksSec: {
		eyebrow: string;
		title: string;
		lead1: string;
		lead2: string;
		ytTitle: string;
		ytNote: string;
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
		attrLabel: string;
		attrBeforeNames: string;
		attrNames: string;
		attrAfterNames: string;
		honestLeadBefore: string;
		honestLeadStrong: string;
		honestLeadAfter: string;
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
		metaTitle: 'ein·stein · Samo ena ploščica — Brezplačni DIY kalupi, šablone 1:1 in ročni polagalni načrt',
		metaDescription:
			'Ena 13-strana ploščica einstein (nem. ein Stein = en kamen) pokrije tla v vzorcu, ki se nikoli ne ponovi. Brezplačne 1:1 šablone, 4 načini izdelave kalupa, 8 mm kocke in 4-obročni ročni polagalni načrt.',
		canonicalUrl: 'https://einstein.smilepowered.org/',
		ogImageUrl: 'https://einstein.smilepowered.org/og-image-sl.png',
		brandSuffix: 'SAMO ENA PLOŠČICA',
		navAriaLabel: 'Poglavja strani',
		nav: {
			string: 'Vrvica',
			protractor: 'Kotomer',
			jig: 'Leseni kalup',
			laying: 'Polaganje',
			bricks: '8 mm kocke',
		},
		donateLabel: 'Doniraj ♥',
		langSwitchAria: 'Izbira jezika',

		hero: {
			eyebrow: 'NEMŠKO »EIN STEIN« = EN KAMEN (NE PO FIZIKU) · BREZPLAČNO IN PRIJAZNO ZA SAMOGRADITELJE',
			titleLine1: 'Ena ploščica.',
			titleEm: 'Tla, ki se nikoli ne ponovijo.',
			leadBeforeStrong:
				'Ena sama 13-strana oblika pokrije tla, ne da bi se vzorec kdaj koli ponovil: ',
			leadStrong:
				'približno 6 ploščic obrneš z osnovnim licem navzgor, približno 1 od 7 pa je ista oblika, obrnjena zrcalno',
			leadAfterStrong:
				'. Preizkusni kalup lahko sestaviš sam; vsi načrti, 1:1 šablone in polagalna karta so brezplačni.',
			ctaPrimary: 'Izdelaj kalup ↓',
			videoSrc: '/videos/mold_howto_sl.mp4',
			videoPosterKey: 'sl',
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
			eyebrow: 'KORAK 0 · IZBERI SVOJ NAČIN',
			title: 'Štiri poti do iste oblike.',
			mutedLine: 'Izberi tisto, kar imaš pri roki v delavnici.',
			cards: [
				{
					id: 'A',
					href: '#string',
					title: 'Vrvica in žebelj',
					sub: 'Brez ravnila in električnega orodja. Polna velikost 63 cm.',
				},
				{
					id: 'B',
					href: '#protractor',
					title: 'Kotomer in ravnilo',
					sub: 'Najhitreje na papirju. Preizkusna velikost 31,5 cm.',
				},
				{
					id: 'C',
					href: '#jig',
					title: 'Leseni kalup za ulivanje',
					sub: 'Zajeralna žaga, samo kota 30° in 45°.',
					featured: true,
				},
				{
					id: 'D',
					href: '#bricks',
					title: '8 mm igrače-kocke',
					sub: 'Za otroke, šole in 3D-tisk. Velikost 19,2 cm (1 list A4).',
				},
			],
			hintPrefix: 'Nimaš časa za risanje? ',
			hintTemplateLink: 'Natisni 1:1 A4 šablono',
			hintMiddle: ' in skoči naravnost na ',
			hintStepC: 'leseni kalup (C)',
			proofTitle: 'KAJ JE ŽE PREIZKUŠENO V PRAKSI',
			proofSub: 'Kaj je potrjeno danes in kaj sam preizkusi, preden se lotiš velikega dvorišča',
			proofRows: [
				{
					level: 'ok',
					badge: 'DOKAZANO',
					bold: '13-strana geometrija ploščice',
					rest: 'točna matematika monotile (2023) in zaprti stiki brez rež',
				},
				{
					level: 'ok',
					badge: 'DOKAZANO',
					bold: '1:1 A4 šablone in CNC/laserski SVG',
					rest: 'preverjeno s kontrolnim merilom 100,0 mm na vsakem listu',
				},
				{
					level: 'mid',
					badge: 'PREVERJENO NA MIZI',
					bold: 'Vrvica, kotomer, leseni rezi 30°/45° in 8 mm kocke',
					rest: 'preverjeno v CAD-u in delavniškem merilu',
				},
				{
					level: 'wait',
					badge: 'ŠE NI TESTIRANO',
					bold: 'Zunanja zmrzal, dež in soljenje čez zimo',
					rest: 'najprej odlij 1 ploščico in jo pusti zunaj čez zimo',
				},
				{
					level: 'wait',
					badge: 'ŠE NI TESTIRANO',
					bold: 'Povozna in konstrukcijska nosilnost',
					rest: 'meritve za vozila in večje obremenitve še niso opravljene',
				},
				{
					level: 'wait',
					badge: 'SAMO SIMULACIJA',
					bold: '12 m (809 ploščic) poslikana tla po naročilu',
					rest: 'trenutno računalniška simulacija, še ne zgrajena tla',
				},
			],
		},

		carouselUi: {
			zoomBtn: '⤢ Povečaj',
			zoomTitle: 'Odpri skico v polni ločljivosti (1600 × 1040)',
			slideWord: 'KORAK',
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
					title: 'Izreži enkrat, obrni za zrcalno B',
					body: 'Poveži vseh 13 točk, izreži iz 4 mm vezane plošče in napiši »ZGORAJ«. Ko šablono obrneš okrog, dobiš točno zrcalno ploščico B.',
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
					caption: 'ENA 4 MM ŠABLONA ZA KALUP A IN ZRCALNI KALUP B',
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
					body: 'Z lesenim šestilom ali natisnjeno 1:1 šablono izreži eno samo 4 mm vezano ploščo in označi »ZGORAJ«.',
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
					title: 'Sestavi še zrcalni kalup B',
					body: 'Obrni isto šablono z napisom navzgor in obrni nesimetrične letve. Potrebuješ približno 1 zrcalno ploščico B na vsakih 6 osnovnih A.',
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
			eyebrow: 'ULIVANJE, ROČNO POLAGANJE IN VARNOST',
			title: 'Ulij, označi smer 12h in polagaj po urah.',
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
					kicker: '03 · PUŠČICA 12h IN RAZMIK',
					body: 'Po 48 urah ploščico razkalupi, na hrbtni strani s kredo preriši puščico 12h iz 1:1 šablone in polagaj od sredine navzven s 3,5 mm distančniki.',
				},
			],
			layingEyebrow: 'NOVO · ROČNI POLAGALNI NAČRT ZA PRVE 4 OBROČE (58 PLOŠČIC = Ø ~3,4 M)',
			layingTitle: 'Brez kotomera na dvorišču: vsaka ploščica kaže na eno od 6 ur.',
			layingLead:
				'Vsaka 1:1 šablona ima vtisnjeno puščico 12h (GOR). Za 3,4 m vrtni krog odliješ 51 svetlih osnovnih ploščic A in le 7 modrih zrcalnih ploščic B (#1, #16, #20, #24, #28, #33 in #52), nato pa vsako ploščico obrneš na 12h, 2h, 4h, 6h, 8h ali 10h.',
			layingSteps: [
				{
					num: '12h',
					title: 'Prenesi puščico 12h s šablone na ploščico',
					body: 'Na dnu kalupa označi majhno zarezo ali puščico 12h, da ob vsaki razkalupitvi takoj veš, kam kaže vrh ploščice.',
				},
				{
					num: '51+7',
					title: '51× osnovna A + 7× zrcalna B = 58 ploščic',
					body: 'Začni v središču z zrcalno ploščico #1B (obrnjeno na 12h) in po številkah #2..#58 polagaj v spirali navzven.',
				},
				{
					num: 'A4',
					title: 'Natisni 1-stranski terenski seznam #1–#58',
					body: 'A4 PDF vsebuje zemljevid vseh 58 ploščic in pregledno tabelo #01..#58 za sprotno odkljukavanje med polaganjem.',
				},
			],
			layingPdfHref: '/templates/hat_4ring_58tile_polagalni_nacrt_A4_sl.pdf',
			layingPdfBtn: 'Prenesi A4 polagalni načrt #1–#58 (PDF) ↓',
			layingCarouselLabel: 'ROČNI POLAGALNI NAČRT · 4 OBROČI (58 PLOŠČIC)',
			layingSlide: {
				pill: 'Karta 58 ploščic',
				caption: '51× OSNOVNA A + 7× ZRCALNA B · SMERI 12h, 2h, 4h, 6h, 8h, 10h',
				alt: 'Orientacijski polagalni načrt za prve 4 obroče (58 ploščic) z označenimi urami 12h do 10h',
			},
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
					href: '/templates/hat_4ring_58tile_polagalni_nacrt_A4_sl.pdf',
					title: 'Polagalni načrt (58)',
					sub: '4 obroči · Ø ~3,4 m (A4)',
					format: 'PDF',
					featured: true,
				},
				{
					href: '/templates/hat_63cm_tile_A_1to1_A4_tiled.pdf',
					title: '63 cm ploščica A',
					sub: 'A4 listi 1:1 + puščica 12h',
					format: 'PDF',
				},
				{
					href: '/templates/hat_63cm_tile_B_mirror_1to1_A4_tiled.pdf',
					title: '63 cm zrcalna B',
					sub: 'A4 listi 1:1 + puščica 12h',
					format: 'PDF',
				},
				{
					href: '/templates/hat_315mm_halfscale_AB_1to1_A4.pdf',
					title: '31,5 cm par A + B',
					sub: 'Preizkusno polovično merilo',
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
					sub: '1:1 milimetrski vektor',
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
			ytTitle: 'KALUP IZ 8 MM KOCK IN MOZAIK IZ 61 PLOŠČIC',
			ytNote: 'Zgornji YouTube posnetek prikazuje celoten postopek sestave 19,2 cm kalupa in 61-delnega mozaika sonca.',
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
			attrLabel: 'Avtorstvo oblike:',
			attrBeforeNames: ' 13-strani aperidični monotile einstein (»Hat«) so leta 2023 odkrili ',
			attrNames: 'David Smith, Joseph Samuel Myers, Craig S. Kaplan in Chaim Goodman-Strauss',
			attrAfterNames:
				' (članek »An aperiodic monotile«). Naš prispevek na tej strani so odprtokodni delavniški postopki: risanje z vrvico in zvezdo, 13-koračna pot s kotomerom, leseni kalup s koti 30°/45°, 4-obročni ročni polagalni načrt ter okvir iz 8 mm kock.',
			honestLeadBefore:
				'809-delna 12-metrska poslikana tla na levi strani trenutno obstajajo ',
			honestLeadStrong: 'izključno kot naša računalniška simulacija',
			honestLeadAfter:
				'. Vse DIY šablone in načrte ohranjamo brezplačne, hkrati pa zbiramo podporo skupnosti za naslednji razvojni korak: zimske preizkuse trdnosti, vzdržljive kalupe in predrazvrščene zaboje za večje mozaike.',
			githubBtn: 'Vprašanja in razvoj na GitHubu →',
			disclaimer:
				'Donacije so namenjene fizičnim preizkusom v delavnici in razvoju orodij. Trenutno ne prodajamo in ne pošiljamo nobenih izdelkov; vse DIY šablone ostajajo brezplačne (BSD-3-Clause).',
		},

		footer: {
			col1Dt: 'Portal',
			col2Dt: 'Brezplačne šablone',
			col2Dd: '1:1 PDF-ji, polagalni načrt in SVG',
			col3Dt: 'Odprtokodni repozitorij',
			col4Dt: 'Licenca in skupnost',
			bottomLeft: 'EIN·STEIN · EN KAMEN · SAMO ENA PLOŠČICA',
			bottomRight: 'BREZPLAČNO · PRIJAZNO ZA SAMOGRADITELJE',
		},
	},

	en: {
		lang: 'en',
		metaTitle: 'ein·stein · Only One Tile — Free DIY Molds, 1:1 Templates & Hand-Laying Map',
		metaDescription:
			'One 13-sided einstein tile (German ein Stein = one stone) covers a floor in a pattern that never repeats. Free 1:1 printable templates, 4 DIY mold methods, 8 mm toy-brick frames, and a 4-ring hand-laying orientation map.',
		canonicalUrl: 'https://einstein.smilepowered.org/en/',
		ogImageUrl: 'https://einstein.smilepowered.org/og-image-en.png',
		brandSuffix: 'ONLY 1 TILE',
		navAriaLabel: 'Page sections',
		nav: {
			string: 'String',
			protractor: 'Protractor',
			jig: 'Mold box',
			laying: 'Hand-laying',
			bricks: 'Toy bricks',
		},
		donateLabel: 'Donate ♥',
		langSwitchAria: 'Language selector',

		hero: {
			eyebrow: 'GERMAN "EIN STEIN" = ONE STONE (NOT THE PHYSICIST) · FREE & DIY FRIENDLY',
			titleLine1: 'One tile.',
			titleEm: 'A floor that never repeats.',
			leadBeforeStrong:
				'One 13-sided shape covers a floor without ever repeating its pattern: ',
			leadStrong:
				'roughly 6 tiles laid face-up, plus 1 in 7 using the exact same shape flipped over',
			leadAfterStrong:
				'. Build a test mold yourself this weekend; all plans, 1:1 templates, and the hand-laying map are free.',
			ctaPrimary: 'Build the mold ↓',
			videoSrc: '/videos/mold_howto_en.mp4',
			videoPosterKey: 'en',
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
			eyebrow: 'STEP 0 · PICK YOUR METHOD',
			title: 'Four ways to the same shape.',
			mutedLine: "Choose what's on your bench.",
			cards: [
				{
					id: 'A',
					href: '#string',
					title: 'String & nail',
					sub: 'No ruler or power tools. 63 cm full size.',
				},
				{
					id: 'B',
					href: '#protractor',
					title: 'Protractor',
					sub: 'Fastest on paper. 31.5 cm test size.',
				},
				{
					id: 'C',
					href: '#jig',
					title: 'Wooden mold box',
					sub: 'Miter saw, 30° & 45° only. For casting.',
					featured: true,
				},
				{
					id: 'D',
					href: '#bricks',
					title: '8 mm toy bricks',
					sub: 'Kids, classrooms & 3D printing. 19.2 cm (1 A4).',
				},
			],
			hintPrefix: 'Short on time? ',
			hintTemplateLink: 'Print the 1:1 A4 template',
			hintMiddle: ' and jump straight to ',
			hintStepC: 'the wooden mold box (C)',
			proofTitle: 'HOW FAR THIS IS PROVEN TODAY',
			proofSub: 'What is verified today vs. what to test yourself before pouring a large patio',
			proofRows: [
				{
					level: 'ok',
					badge: 'PROVEN',
					bold: '13-sided tile geometry',
					rest: 'exact 2023 monotile math and closed interlocking seams',
				},
				{
					level: 'ok',
					badge: 'PROVEN',
					bold: '1:1 printable A4 & CNC templates',
					rest: 'verified against a 100.0 mm scale check bar on every sheet',
				},
				{
					level: 'mid',
					badge: 'BENCH-VERIFIED',
					bold: 'String, protractor, 30°/45° wood & 8 mm brick layouts',
					rest: 'verified in CAD and workshop bench scale',
				},
				{
					level: 'wait',
					badge: 'NOT TESTED YET',
					bold: 'Outdoor winter frost & freeze-thaw cycles',
					rest: 'cast one test tile and leave it outdoors through a winter first',
				},
				{
					level: 'wait',
					badge: 'NOT TESTED YET',
					bold: 'Vehicle or structural load-bearing',
					rest: 'driveway and heavy load measurements have not been run yet',
				},
				{
					level: 'wait',
					badge: 'SIMULATION ONLY',
					bold: '12 m (809-tile) custom-artwork floors',
					rest: 'computer simulation today, not a built physical floor yet',
				},
			],
		},

		carouselUi: {
			zoomBtn: '⤢ Full size',
			zoomTitle: 'Open full-resolution diagram (1600 × 1040)',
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
					title: 'Cut once, flip over for Mirror B',
					body: 'Connect all 13 corners, cut from 4 mm plywood, and write "TOP" on one face. Flipping the same cutout over gives Mirror Tile B.',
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
					caption: 'ONE 4 MM TEMPLATE BUILDS MOLD A & MIRROR MOLD B',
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
			hint: "Tip: for a full 63 cm tile, double every length in the first column. If your last line misses the start by more than 2 mm, re-check turns 4 and 8 (the only two 90° right turns).",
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
					body: 'Use the 2-hole ruler or printed 1:1 sheet to cut one clean 4 mm plywood master and mark "TOP" on one face.',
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
					title: 'Build Mirror Mold B with the same cuts',
					body: 'Flip the template face-up and flip asymmetric strips end-for-end. A floor uses roughly 1 Mirror Tile B for every 6 standard Tile A.',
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
			eyebrow: 'POUR, HAND-LAYING & WORKSHOP SAFETY',
			title: 'Pour, mark 12h, and lay by clock hours.',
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
					kicker: '03 · MARK 12h & SPACING',
					body: 'Demold after 48 h, chalk the 12h arrow from the 1:1 template on the back of each tile, and lay outward with 3.5 mm joint spacers.',
				},
			],
			layingEyebrow: 'NEW · 4-RING HAND-LAYING ORIENTATION MAP (58 TILES = Ø ~3.4 M)',
			layingTitle: 'No protractor on the patio: every tile points to one of 6 clock hours.',
			layingLead:
				'Every 1:1 template now carries a 12h (UP) arrow. For a 3.4 m patio circle, cast 51 light standard A tiles and just 7 blue flipped Mirror B tiles (#1, #16, #20, #24, #28, #33, and #52), then point each tile’s arrow to 12h, 2h, 4h, 6h, 8h, or 10h.',
			layingSteps: [
				{
					num: '12h',
					title: 'Transfer the 12h arrow from your mold',
					body: 'Mark the 12h direction inside your mold box once so you can chalk the upward arrow on every cast tile as you pop it out.',
				},
				{
					num: '51+7',
					title: '51× standard Tile A + 7× Mirror Tile B = 58 tiles',
					body: 'Start at the center with Mirror Tile #1B pointing to 12h, then lay #2..#58 outward ring by ring.',
				},
				{
					num: 'A4',
					title: 'Print the 1-page outdoor #1–#58 checklist',
					body: 'The printable A4 map includes both the visual 58-tile diagram and a #01..#58 checklist table you can tick off outdoors.',
				},
			],
			layingPdfHref: '/templates/hat_4ring_58tile_hand_laying_map_A4_en.pdf',
			layingPdfBtn: 'Download A4 Hand-Laying Map #1–#58 (PDF) ↓',
			layingCarouselLabel: 'HAND-LAYING ORIENTATION MAP · 4 RINGS (58 TILES)',
			layingSlide: {
				pill: '58-tile map',
				caption: '51× TILE A + 7× MIRROR B · CLOCK DIRECTIONS 12h, 2h, 4h, 6h, 8h, 10h',
				alt: 'Clock-face hand-laying orientation map for the first 4 rings (58 tiles) showing 12h to 10h directions',
			},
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
					href: '/templates/hat_4ring_58tile_hand_laying_map_A4_en.pdf',
					title: 'Hand-laying map (58)',
					sub: '4 rings · Ø ~3.4 m (A4)',
					format: 'PDF',
					featured: true,
				},
				{
					href: '/templates/hat_63cm_tile_A_1to1_A4_tiled.pdf',
					title: '63 cm Tile A',
					sub: 'A4 pages 1:1 + 12h arrow',
					format: 'PDF',
				},
				{
					href: '/templates/hat_63cm_tile_B_mirror_1to1_A4_tiled.pdf',
					title: '63 cm Mirror B',
					sub: 'A4 pages 1:1 + 12h arrow',
					format: 'PDF',
				},
				{
					href: '/templates/hat_315mm_halfscale_AB_1to1_A4.pdf',
					title: '31.5 cm pair A + B',
					sub: 'Half-scale test sheets',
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
					sub: '1:1 millimeter vector',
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
			ytTitle: '8 MM BRICK MOLD & 61-TILE SUN MOSAIC',
			ytNote: 'The 02:15 walkthrough above shows the 19.2 cm top-clip brick mold and 61-tile solid-color sun assembly.',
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
			attrLabel: 'Shape attribution:',
			attrBeforeNames: ' The 13-sided aperiodic einstein ("Hat") monotile was discovered in 2023 by ',
			attrNames: 'David Smith, Joseph Samuel Myers, Craig S. Kaplan, and Chaim Goodman-Strauss',
			attrAfterNames:
				' ("An aperiodic monotile"). What we contributed here are the open-source workshop builds: the string-and-star layout, 13-step protractor walk, 30°/45° miter-saw mold box, 4-ring clock-face hand-laying map, and 8 mm top-clip brick frame.',
			honestLeadBefore:
				'Right now, the 809-tile 12 m custom floors on the left exist ',
			honestLeadStrong: 'only in our computer simulations',
			honestLeadAfter:
				'. We keep every DIY mold plan free while gathering community support for the next R&D cycle: winter durability tests, long-life molds, and pre-sorted motif crates.',
			githubBtn: 'Questions / Follow R&D on GitHub →',
			disclaimer:
				'Donations fund physical workshop tests and next-cycle tooling. No products are sold or shipped yet, and all DIY templates remain free (BSD-3-Clause).',
		},

		footer: {
			col1Dt: 'Portal',
			col2Dt: 'Free DIY Templates',
			col2Dd: '1:1 PDFs, Hand-Laying Map & SVG',
			col3Dt: 'Open Source Repo',
			col4Dt: 'License & Ethos',
			bottomLeft: 'EIN·STEIN · ONE STONE · SAMO ENA PLOŠČICA',
			bottomRight: 'FREE · DIY FRIENDLY',
		},
	},
};
