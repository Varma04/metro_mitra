// ============================================================
//  METRO MITRA — Bengaluru Namma Metro Complete Network Data
//  2025 Map • All 5 Lines • Dijkstra Routing Engine
// ============================================================

const METRO = {
  lines: {
    purple: { name: 'Purple Line', color: '#A855F7', glow: '#C084FC', short: 'PL' },
    green:  { name: 'Green Line',  color: '#22C55E', glow: '#4ADE80', short: 'GL' },
    yellow: { name: 'Yellow Line', color: '#EAB308', glow: '#FDE047', short: 'YL' },
    pink:   { name: 'Pink Line',   color: '#EC4899', glow: '#F472B6', short: 'PKL' },
    blue:   { name: 'Blue Line',   color: '#3B82F6', glow: '#60A5FA', short: 'BL' },
  },

  // Interchange stations and which lines they serve
  interchanges: {
    'Kempegowda Stn. Majestic':    ['purple','green'],
    'Mahatma Gandhi Road':          ['green','blue'],
    'Nagawara':                     ['blue','pink'],
    'KR Pura':                      ['green','pink'],
    'Central Silk Board':           ['yellow','pink'],
    'Rashtreeya Vidyalaya Road':    ['green','yellow'],
    'Jayadeva Hospital':            ['yellow','yellow'],
    'Kalena Agrahara':              ['yellow','pink'],
    'Kundalahalli':                 ['green','green'],
  },

  // [stationA, stationB, line, minutes]
  edges: [
    // ═══════════════ PURPLE LINE ═══════════════
    ['Madavara','Nagasandra','purple',3],
    ['Nagasandra','Chikkabidarakallu','purple',2],
    ['Chikkabidarakallu','Manjunathanagar','purple',2],
    ['Manjunathanagar','Dasarahalli','purple',2],
    ['Dasarahalli','Jalahalli','purple',2],
    ['Jalahalli','Peenya Industry','purple',3],
    ['Peenya Industry','Peenya','purple',2],
    ['Peenya','Goraguntepalya','purple',2],
    ['Goraguntepalya','Yeshwantpur','purple',2],
    ['Yeshwantpur','Sandal Soap Factory','purple',2],
    ['Sandal Soap Factory','Mahalakshmi','purple',2],
    ['Mahalakshmi','Srirampura','purple',2],
    ['Srirampura','Kuvempu Road','purple',2],
    ['Kuvempu Road','Rajajinagar','purple',2],
    ['Rajajinagar','Sampige Road','purple',2],
    ['Sampige Road','KSR City Railway Stn.','purple',2],
    ['KSR City Railway Stn.','Kempegowda Stn. Majestic','purple',2],
    ['Kempegowda Stn. Majestic','Magadi Road','purple',2],
    ['Magadi Road','Hosahalli','purple',2],
    ['Hosahalli','Vijayanagar','purple',2],
    ['Vijayanagar','Attiguppe','purple',2],
    ['Attiguppe','Deepanjali Nagar','purple',2],
    ['Deepanjali Nagar','Rajarajeshwari Nagar','purple',3],
    ['Rajarajeshwari Nagar','Jnanabharathi','purple',2],
    ['Jnanabharathi','Pattanagere','purple',2],
    ['Pattanagere','Kengeri','purple',2],
    ['Kengeri','Kengeri Bus Terminal','purple',2],
    ['Kengeri Bus Terminal','Challaghatta','purple',3],

    // ═══════════════ GREEN LINE ═══════════════
    ['Silk Institute','Thalaghattapura','green',3],
    ['Thalaghattapura','Vajarahalli','green',2],
    ['Vajarahalli','Doddakallasandra','green',2],
    ['Doddakallasandra','Konanakunte Cross','green',2],
    ['Konanakunte Cross','Yelachenahalli','green',2],
    ['Yelachenahalli','Jayaprakash Nagar','green',2],
    ['Jayaprakash Nagar','Banashankari','green',2],
    ['Banashankari','Jayanagar','green',2],
    ['Jayanagar','South End Circle','green',2],
    ['South End Circle','Rashtreeya Vidyalaya Road','green',2],
    ['Rashtreeya Vidyalaya Road','National College','green',2],
    ['National College','Lalbagh','green',2],
    ['Lalbagh','Krishna Rajendra Market','green',2],
    ['Krishna Rajendra Market','Chickpete','green',2],
    ['Chickpete','Central College','green',2],
    ['Central College','Kempegowda Stn. Majestic','green',2],
    ['Kempegowda Stn. Majestic','Vidhana Soudha','green',2],
    ['Vidhana Soudha','Cubbon Park','green',2],
    ['Cubbon Park','Mahatma Gandhi Road','green',2],
    ['Mahatma Gandhi Road','Trinity','green',2],
    ['Trinity','Halasuru','green',2],
    ['Halasuru','Indiranagar','green',2],
    ['Indiranagar','Swami Vivekananda Road','green',2],
    ['Swami Vivekananda Road','Baiyappanahalli','green',2],
    ['Baiyappanahalli','Benniganahalli','green',2],
    ['Benniganahalli','Singayyanapalya','green',2],
    ['Singayyanapalya','KR Pura','green',3],
    ['KR Pura','Garudacharpalya','green',2],
    ['Garudacharpalya','Hoodi','green',2],
    ['Hoodi','Seetharam Palya','green',2],
    ['Seetharam Palya','Nallurhalli','green',2],
    ['Nallurhalli','Sri Sathya Sai Hospital','green',2],
    ['Sri Sathya Sai Hospital','Kadugodi Tree Park','green',2],
    ['Kadugodi Tree Park','Pattandur Agrahara','green',2],
    ['Pattandur Agrahara','Kundalahalli','green',2],
    ['Kundalahalli','Whitefield (Kadugodi)','green',3],
    ['Kundalahalli','Channasandra (Hopefarm)','green',3],

    // ═══════════════ YELLOW LINE ═══════════════
    ['Bommasandra','Hebbagodi','yellow',3],
    ['Hebbagodi','Huskur Road','yellow',2],
    ['Huskur Road','Beratena Agrahara','yellow',2],
    ['Beratena Agrahara','Hosa Road','yellow',2],
    ['Hosa Road','Singasandra','yellow',2],
    ['Singasandra','Kudlu Gate','yellow',2],
    ['Kudlu Gate','Hongasandra','yellow',2],
    ['Hongasandra','Bommanahalli','yellow',2],
    ['Bommanahalli','Central Silk Board','yellow',2],
    ['Central Silk Board','BTM Layout','yellow',2],
    ['BTM Layout','Jayadeva Hospital','yellow',2],
    ['Jayadeva Hospital','Rashtreeya Vidyalaya Road','yellow',2],
    // Branch from Jayadeva south
    ['Jayadeva Hospital','Ragigudda','yellow',2],
    ['Ragigudda','JP Nagar 4th Phase','yellow',2],
    ['JP Nagar 4th Phase','IIM Bangalore','yellow',2],
    ['IIM Bangalore','Hulimavu','yellow',2],
    ['Hulimavu','Kalena Agrahara','yellow',3],

    // ═══════════════ PINK LINE ═══════════════
    ['Kalena Agrahara','Lakkasandra','pink',3],
    ['Lakkasandra','Dairy Circle','pink',2],
    ['Dairy Circle','Tavarekere','pink',2],
    ['Tavarekere','Langford Town','pink',2],
    ['Langford Town','Central Silk Board','pink',3],
    ['Central Silk Board','HSR Layout','pink',2],
    ['HSR Layout','Agara Lake','pink',2],
    ['Agara Lake','Iblur','pink',2],
    ['Iblur','Bellandur','pink',2],
    ['Bellandur','Kadubeesanahalli','pink',2],
    ['Kadubeesanahalli','Devarabeesanahalli','pink',2],
    ['Devarabeesanahalli','Marathahalli','pink',2],
    ['Marathahalli','ISRO (Karthik Nagar)','pink',2],
    ['ISRO (Karthik Nagar)','Doddanekundi','pink',2],
    ['Doddanekundi','DRDO Sports Complex','pink',2],
    ['DRDO Sports Complex','Mahadevapura','pink',2],
    ['Mahadevapura','KR Pura','pink',3],
    ['KR Pura','Kasturinagar','pink',2],
    ['Kasturinagar','HRBR Layout','pink',2],
    ['HRBR Layout','Horamavu','pink',2],
    ['Horamavu','Kalyan Nagar','pink',2],
    ['Kalyan Nagar','HBR Layout','pink',2],
    ['HBR Layout','Nagawara','pink',3],

    // ═══════════════ BLUE LINE ═══════════════
    ['Kempegowda International Airport','Airport City','blue',3],
    ['Airport City','Doddajala','blue',4],
    ['Doddajala','Bettahalasuru','blue',3],
    ['Bettahalasuru','Bagalur Cross','blue',3],
    ['Bagalur Cross','Yelahanka','blue',3],
    ['Yelahanka','Jakkur Cross','blue',2],
    ['Jakkur Cross','Kodigehalli','blue',2],
    ['Kodigehalli','Hebbal','blue',3],
    ['Hebbal','Kempapura','blue',2],
    ['Kempapura','Veerannapalya','blue',2],
    ['Veerannapalya','Nagawara','blue',2],
    ['Nagawara','Kadugundanahalli','blue',2],
    ['Kadugundanahalli','Venkateshpura','blue',2],
    ['Venkateshpura','Tannery Road','blue',2],
    ['Tannery Road','Pottery Town','blue',2],
    ['Pottery Town','Cantonment','blue',2],
    ['Cantonment','Shivajinagar','blue',2],
    ['Shivajinagar','Mahatma Gandhi Road','blue',2],
  ],

  // Station SVG coordinates for the metro map (viewBox 0 0 920 960)
  coords: {
    // BLUE LINE
    'Kempegowda International Airport': [490,48],
    'Airport City': [490,82],
    'Doddajala': [490,118],
    'Bettahalasuru': [490,155],
    'Bagalur Cross': [490,192],
    'Yelahanka': [490,228],
    'Jakkur Cross': [490,260],
    'Kodigehalli': [490,290],
    'Hebbal': [490,318],
    'Kempapura': [490,336],
    'Veerannapalya': [490,352],
    'Nagawara': [490,372],
    'Kadugundanahalli': [476,392],
    'Venkateshpura': [462,408],
    'Tannery Road': [450,420],
    'Pottery Town': [440,430],
    'Cantonment': [430,438],
    'Shivajinagar': [418,445],
    'Mahatma Gandhi Road': [406,452],

    // PURPLE LINE (Madavara NW → Majestic → Challaghatta SW)
    'Madavara': [82,108],
    'Nagasandra': [108,148],
    'Chikkabidarakallu': [133,186],
    'Manjunathanagar': [155,220],
    'Dasarahalli': [175,252],
    'Jalahalli': [192,282],
    'Peenya Industry': [207,310],
    'Peenya': [220,336],
    'Goraguntepalya': [232,360],
    'Yeshwantpur': [242,382],
    'Sandal Soap Factory': [250,400],
    'Mahalakshmi': [255,415],
    'Srirampura': [258,426],
    'Kuvempu Road': [261,434],
    'Rajajinagar': [263,441],
    'Sampige Road': [265,447],
    'KSR City Railway Stn.': [267,453],
    'Kempegowda Stn. Majestic': [270,462],
    'Magadi Road': [250,480],
    'Hosahalli': [236,494],
    'Vijayanagar': [224,506],
    'Attiguppe': [213,518],
    'Deepanjali Nagar': [202,529],
    'Rajarajeshwari Nagar': [190,541],
    'Jnanabharathi': [176,553],
    'Pattanagere': [161,566],
    'Kengeri': [142,578],
    'Kengeri Bus Terminal': [122,592],
    'Challaghatta': [95,608],

    // GREEN LINE south (Silk Institute → Majestic)
    'Silk Institute': [168,892],
    'Thalaghattapura': [178,860],
    'Vajarahalli': [188,830],
    'Doddakallasandra': [198,800],
    'Konanakunte Cross': [210,770],
    'Yelachenahalli': [224,740],
    'Jayaprakash Nagar': [236,712],
    'Banashankari': [246,684],
    'Jayanagar': [254,656],
    'South End Circle': [260,628],
    'Rashtreeya Vidyalaya Road': [264,600],
    'National College': [267,572],
    'Lalbagh': [269,546],
    'Krishna Rajendra Market': [270,520],
    'Chickpete': [271,496],
    'Central College': [271,480],
    // Majestic already defined above

    // GREEN LINE east (Majestic → Whitefield)
    'Vidhana Soudha': [306,452],
    'Cubbon Park': [340,452],
    'Trinity': [434,452],
    'Halasuru': [452,452],
    'Indiranagar': [470,452],
    'Swami Vivekananda Road': [488,452],
    'Baiyappanahalli': [506,452],
    'Benniganahalli': [524,452],
    'Singayyanapalya': [542,452],
    'KR Pura': [598,452],
    'Garudacharpalya': [622,452],
    'Hoodi': [641,452],
    'Seetharam Palya': [657,452],
    'Nallurhalli': [672,452],
    'Sri Sathya Sai Hospital': [687,452],
    'Kadugodi Tree Park': [702,452],
    'Pattandur Agrahara': [718,452],
    'Kundalahalli': [738,452],
    'Whitefield (Kadugodi)': [800,452],
    'Channasandra (Hopefarm)': [800,422],

    // YELLOW LINE
    'Bommasandra': [692,858],
    'Hebbagodi': [675,825],
    'Huskur Road': [662,794],
    'Beratena Agrahara': [650,764],
    'Hosa Road': [639,735],
    'Singasandra': [630,708],
    'Kudlu Gate': [622,682],
    'Hongasandra': [615,656],
    'Bommanahalli': [610,630],
    'Central Silk Board': [528,605],
    'BTM Layout': [470,605],
    'Jayadeva Hospital': [432,605],
    'Ragigudda': [418,628],
    'JP Nagar 4th Phase': [408,654],
    'IIM Bangalore': [404,680],
    'Hulimavu': [410,706],
    'Kalena Agrahara': [425,732],

    // PINK LINE (arc from Kalena Agrahara through east to Nagawara)
    'Lakkasandra': [442,712],
    'Dairy Circle': [458,694],
    'Tavarekere': [474,678],
    'Langford Town': [492,662],
    'HSR Layout': [552,605],
    'Agara Lake': [572,605],
    'Iblur': [590,600],
    'Bellandur': [608,588],
    'Kadubeesanahalli': [626,570],
    'Devarabeesanahalli': [641,554],
    'Marathahalli': [654,536],
    'ISRO (Karthik Nagar)': [664,518],
    'Doddanekundi': [672,502],
    'DRDO Sports Complex': [678,486],
    'Mahadevapura': [682,470],
    'Kasturinagar': [622,432],
    'HRBR Layout': [638,412],
    'Horamavu': [648,398],
    'Kalyan Nagar': [645,380],
    'HBR Layout': [625,365],
  }
};

// ─── Get all unique station names ────────────────────────────────
function getAllStations() {
  const set = new Set();
  METRO.edges.forEach(([a, b]) => { set.add(a); set.add(b); });
  return [...set].sort();
}

// ─── Build adjacency graph ───────────────────────────────────────
function buildGraph() {
  const g = {};
  for (const [a, b, line, t] of METRO.edges) {
    if (!g[a]) g[a] = [];
    if (!g[b]) g[b] = [];
    g[a].push({ to: b, line, time: t });
    g[b].push({ to: a, line, time: t });
  }
  return g;
}

// ─── Dijkstra's Shortest Path ────────────────────────────────────
function findRoute(source, destination) {
  if (source === destination) return null;
  const graph = buildGraph();
  const INTERCHANGE_PENALTY = 5;

  const dist   = {};
  const prev   = {};
  const pLine  = {};
  const visited = new Set();

  getAllStations().forEach(s => (dist[s] = Infinity));
  dist[source] = 0;

  // Min-heap simulation
  const pq = [{ s: source, t: 0, line: null }];

  while (pq.length) {
    pq.sort((a, b) => a.t - b.t);
    const { s, t, line: curLine } = pq.shift();

    if (visited.has(s)) continue;
    visited.add(s);
    if (s === destination) break;

    for (const { to, line, time } of (graph[s] || [])) {
      const pen = curLine && curLine !== line ? INTERCHANGE_PENALTY : 0;
      const nt  = t + time + pen;
      if (nt < dist[to]) {
        dist[to] = nt;
        prev[to] = s;
        pLine[to] = line;
        pq.push({ s: to, t: nt, line });
      }
    }
  }

  if (dist[destination] === Infinity) return null;

  // Reconstruct path
  const path = [];
  let cur = destination;
  while (cur) {
    path.unshift({ station: cur, line: pLine[cur] || null });
    cur = prev[cur];
  }

  // Find interchanges
  const changes = [];
  for (let i = 1; i < path.length; i++) {
    if (path[i].line && path[i-1].line && path[i].line !== path[i-1].line) {
      changes.push({ station: path[i].station, from: path[i-1].line, to: path[i].line });
    }
  }

  // Count stations per segment
  const segments = [];
  let segStart = 0;
  for (let i = 1; i <= path.length; i++) {
    const prevLine = path[i-1]?.line;
    const nextLine = path[i]?.line;
    if (i === path.length || (prevLine && nextLine && prevLine !== nextLine)) {
      segments.push({
        line: path[segStart].line || path[segStart+1]?.line,
        stations: path.slice(segStart, i).map(p => p.station),
      });
      segStart = i - 1;
    }
  }

  return {
    path,
    segments,
    totalTime: dist[destination],
    interchanges: changes,
    fare: calculateFare(path.length),
    stations: path.length,
  };
}

// ─── Fare Calculation (approximate) ─────────────────────────────
function calculateFare(stops) {
  if (stops <= 2)  return 10;
  if (stops <= 5)  return 20;
  if (stops <= 8)  return 30;
  if (stops <= 12) return 40;
  if (stops <= 18) return 50;
  if (stops <= 25) return 60;
  return 70;
}

// ─── Generate Train Schedule ─────────────────────────────────────
function generateSchedule(fromStation, totalMinutes) {
  const now = new Date();
  const schedule = [];
  let offset = 3;
  for (let i = 0; i < 6; i++) {
    const dep = new Date(now.getTime() + offset * 60000);
    const arr = new Date(dep.getTime() + totalMinutes * 60000);
    schedule.push({
      train: `NM${String(Math.floor(Math.random()*900)+100)}`,
      departs: formatTime(dep),
      arrives: formatTime(arr),
      duration: totalMinutes,
      platform: Math.ceil(Math.random()*3),
    });
    offset += Math.floor(Math.random()*5)+8;
  }
  return schedule;
}

function formatTime(date) {
  return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
}

// Export
if (typeof module !== 'undefined') module.exports = { METRO, getAllStations, findRoute, generateSchedule };
