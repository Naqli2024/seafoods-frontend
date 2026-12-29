export const CONSIGNMENTS = {
    'CON-0058': {
      id: 'CON-0058', order: 'ORD-1041', type: 'Direct', typechip: '<span class="chip chip-blue">Direct</span>',
      banner: 'DIRECT ORDER', bannerSub: 'No agent involved — zero commission applicable',
      bannerBg: '#dbeafe', bannerBorder: '#93c5fd', bannerText: '#1e40af',
      cust: 'Bluewaters LLC', country: '🇺🇸 USA', agent: 'None (Direct)', comm: 'Nil',
      inv: 'INV-0582', invval: '₹1,44,00,000',
      line: 'Maersk Line', vessel: 'MSC ELEANOR', voyage: 'V.024W',
      bl: 'MAEU-8821044', sb: 'SB-4421009', pol: 'Chennai (INNSA)', pod: 'Los Angeles (USLAX)',
      etd: '12 Jun 2025', eta: '5 Jul 2025', status: 'In Transit', statusChip: 'chip-green',
      containers: [
        ['MSKU-3821044','40\'RF','SL-44021','3,900','12,000','600','Vannamei HLSO 26/30','-22°C','10 Jun'],
        ['MSKU-3821045','40\'RF','SL-44022','3,900','12,000','600','Vannamei HLSO 26/30','-22°C','10 Jun'],
      ]
    },
    'CON-0057': {
      id: 'CON-0057', order: 'ORD-1039', type: 'Agent', typechip: '<span class="chip chip-teal">Agent</span>',
      banner: 'AGENT ORDER', bannerSub: 'Via Sea Trade Intl. · Commission: 2.0% of invoice value',
      bannerBg: '#ccfbf1', bannerBorder: '#5eead4', bannerText: '#0f766e',
      cust: 'Nordic Fish AS', country: '🇳🇴 Norway', agent: 'Sea Trade Intl.', comm: '2.0% → ₹2,58,000',
      inv: 'INV-0581', invval: '₹1,29,00,000',
      line: 'CMA CGM', vessel: 'CMA CGM MARCO POLO', voyage: '144E',
      bl: '⚠ Pending from line', sb: 'SB-4421008', pol: 'Kochi (INCOK)', pod: 'Oslo (NOOSL)',
      etd: '18 Jun 2025', eta: '10 Jul 2025', status: 'BL Pending', statusChip: 'chip-amber',
      containers: [
        ['CMAU-1190044','40\'RF','SL-55100','3,850','10,000','500','Vannamei HLSO 31/40','-22°C','16 Jun'],
        ['CMAU-1190045','40\'RF','SL-55101','3,850','10,000','500','Vannamei HLSO 31/40','-22°C','16 Jun'],
        ['CMAU-1190046','40\'RF','SL-55102','3,850','10,000','500','Vannamei HLSO 31/40','-22°C','16 Jun'],
      ]
    },
    'CON-0056': {
      id: 'CON-0056', order: 'ORD-1038', type: 'Agent', typechip: '<span class="chip chip-teal">Agent</span>',
      banner: 'AGENT ORDER', bannerSub: 'Via AquaLink Japan · Commission: 1.75% of invoice value',
      bannerBg: '#ccfbf1', bannerBorder: '#5eead4', bannerText: '#0f766e',
      cust: 'Tokyo Suisan', country: '🇯🇵 Japan', agent: 'AquaLink Japan', comm: '1.75% → ₹2,24,000',
      inv: 'INV-0580', invval: '₹1,28,00,000',
      line: 'Evergreen', vessel: 'EVER GOLDEN', voyage: '0324',
      bl: 'EGLV-1440822', sb: 'SB-4421007', pol: 'Chennai (INNSA)', pod: 'Yokohama (JPYOK)',
      etd: '8 Jun 2025', eta: '28 Jun 2025', status: 'In Transit', statusChip: 'chip-green',
      containers: [
        ['EGHU-9001122','40\'RF','SL-33400','3,900','9,200','460','Squid Rings IQF','-22°C','6 Jun'],
      ]
    },
    'CON-0055': {
      id: 'CON-0055', order: 'ORD-1037', type: 'Direct', typechip: '<span class="chip chip-blue">Direct</span>',
      banner: 'DIRECT ORDER', bannerSub: 'No agent involved — zero commission applicable',
      bannerBg: '#dbeafe', bannerBorder: '#93c5fd', bannerText: '#1e40af',
      cust: 'Seafresh GmbH', country: '🇩🇪 Germany', agent: 'None (Direct)', comm: 'Nil',
      inv: 'INV-0579', invval: '₹88,40,000',
      line: 'Hapag-Lloyd', vessel: 'SANTA ISABEL', voyage: '0419W',
      bl: 'HLCU-4002988', sb: 'SB-4421006', pol: 'Nhava Sheva (INNSA)', pod: 'Hamburg (DEHAM)',
      etd: '2 Jun 2025', eta: '22 Jun 2025', status: 'Arrived', statusChip: 'chip-blue',
      containers: [
        ['HLXU-3001188','40\'RF','SL-22800','3,900','9,250','462','Vannamei HLSO 26/30','-22°C','31 May'],
        ['HLXU-3001189','40\'RF','SL-22801','3,900','9,250','463','Vannamei HLSO 26/30','-22°C','31 May'],
      ]
    },
  };
