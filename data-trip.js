// Trip plan. All times are Spain time (Granada/Madrid). Boston = Spain − 6 h in December.
// Block kinds:
//   flex    → you can follow the plan or pick another idea from the same slot
//   ticket  → booked / timed entry: keep it
//   flight  → flight, keep it
//   booking → check-in / car, keep it
//   work    → Thảo's meetings (Boston schedule)

// ── Ideas pool: every flexible activity, grouped by `slot` ──
const IDEAS = {
  /* Drive Madrid → Granada (Sat) */
  "drive-lapice": { slot: "drive-south", title: "Lunch in Puerto Lápice (Don Quixote village)", sub: "Right off the A-4, about 1 h 45 min from Madrid", effort: "easy", tags: ["car"],
    steps: [{ t: "Drive south on the A-4 toward Córdoba/Granada" }, { t: "Exit at Puerto Lápice; stroll the little Plaza Mayor", p: "puerto-lapice" }, { t: "Lunch at Venta del Quijote", p: "puerto-lapice" }, { t: "Continue to Granada (about 2 h 45 min)" }] },
  "drive-consuegra": { slot: "drive-south", title: "Detour to the Consuegra windmills + lunch", sub: "Adds about 40 minutes; classic photo stop", effort: "easy", tags: ["car"],
    steps: [{ t: "Leave the A-4 near Madridejos, 20 min to Consuegra", p: "consuegra" }, { t: "Drive up the hill to the windmills & castle", p: "consuegra" }, { t: "Lunch in Consuegra town or back at Puerto Lápice", p: "puerto-lapice" }, { t: "Continue to Granada" }] },
  "drive-direct": { slot: "drive-south", title: "Drive straight through, quick stop on the way", sub: "Fastest — rest for jet lag", effort: "easy", tags: ["car"],
    steps: [{ t: "Coffee & toilet stop at a highway service area" }, { t: "Arrive in Granada early and rest" }] },

  /* Drive Granada → Madrid (Sat 12) */
  "north-valdepenas-lapice": { slot: "drive-north", title: "Valdepeñas giant windmill + lunch in Puerto Lápice", sub: "Two flat stops close to the A-4, with no castle hills. Leave by 9:00 to reach the Royal Palace before its last entry at 17:00.", effort: "easy", tags: ["car", "flat"],
    steps: [{ t: "9:00 Leave Granada: A-44 north, then the A-4 toward Madrid. Take a toilet break at a service area around 10:15" }, { t: "~11:30 Stop 1, about 20 min: the Gregorio Prieto windmill, billed as the biggest in the world. GPS: Plaza de la Guardia Civil s/n, 13300 Valdepeñas (Ciudad Real). Flat, on the edge of town, about 5 min from the A-4 by ordinary avenues. Outside is free at any time", p: "valdepenas" }, { t: "Easy way in: A-4 exit 199 \"Valdepeñas (norte)\", go straight to the roundabout, then follow the wide Avenida del Vino to the windmill; there's a car park beside it. Go back the same way. If the GPS sends you down Avenida de los Estudiantes, ignore it: that way uses a one-lane street", p: "valdepenas" }, { t: "~12:40 Stop 2, about 50 min: lunch at Venta del Quijote. GPS: Calle Molino 4, 13650 Puerto Lápice (Ciudad Real), about 2 min from the A-4 on the flat main street, Calle Cervantes. Park on the main street and walk the last few metres. Call 620 88 77 14 on the way to check they're serving and to book", p: "puerto-lapice" }, { t: "~13:30 Drive on to Madrid (about 1 h 40 min); fill the tank before returning the car" }] },
  "north-valdepenas": { slot: "drive-north", title: "Valdepeñas windmill + lunch at a highway service area", sub: "The easiest driving. Choose this if you already stopped in Puerto Lápice on the way down, or if you're running late.", effort: "easy", tags: ["car", "flat"],
    steps: [{ t: "9:00 Leave Granada: A-44 north, then the A-4 toward Madrid" }, { t: "~11:30 Stop 1, about 20 min: the Gregorio Prieto windmill. GPS: Plaza de la Guardia Civil s/n, 13300 Valdepeñas (Ciudad Real). Flat, free from outside", p: "valdepenas" }, { t: "~13:00 Stop 2: lunch at a service area right on the A-4 (signs: \"Área de servicio\")" }, { t: "Drive on to Madrid; fill the tank before returning the car" }] },
  "north-jaen": { slot: "drive-north", title: "Stop at the Jaén castle viewpoint", sub: "⚠️ Uphill road to the castle. About 1 h in; 10–15 min drive up from the highway", effort: "easy", tags: ["car"],
    steps: [{ t: "Drive north toward Jaén (about 1 hour)" }, { t: "Drive up to Castillo de Santa Catalina; walk to the white cross", p: "jaen-castle" }, { t: "Coffee at the Parador", p: "jaen-castle" }, { t: "Continue to Madrid (about 3 h 30 min)" }] },
  "north-consuegra": { slot: "drive-north", title: "Stop at the Consuegra windmills", sub: "⚠️ Uphill road to the windmills. About 20 min off the A-4 near Madridejos (+40 min)", effort: "easy", tags: ["car"],
    steps: [{ t: "Drive north on the A-44 / A-4" }, { t: "Detour to the Consuegra windmills", p: "consuegra" }, { t: "Continue to Madrid" }] },
  "north-both": { slot: "drive-north", title: "Jaén castle + Consuegra windmills", sub: "⚠️ Uphill roads at both. A longer day", effort: "moderate", tags: ["car"],
    steps: [{ t: "Jaén castle viewpoint (about 1 h in)", p: "jaen-castle" }, { t: "Lunch at Venta del Quijote in Puerto Lápice (on the A-4)", p: "puerto-lapice" }, { t: "Consuegra windmills", p: "consuegra" }, { t: "Arrive in Madrid late afternoon" }] },

  /* Day trips (Sun 6) */
  "trip-coast": { slot: "daytrip", title: "Plan A: Coast — Salobreña castle & beach", sub: "About 1 hour south (70 km): A-44 to the coast, then A-7 west to Salobreña. A 20-minute castle stop, a flat seafront stroll and seafood lunch by the big rock. Holiday today: book lunch and leave before dark.", effort: "easy", tags: ["car", "full day"],
    steps: [{ t: "10:15 Leave Granada on the A-44 toward Motril / Costa. About 15 min out you cross the Suspiro del Moro pass, where legend says the last Moorish king sighed for lost Granada" }, { t: "Call to book lunch for 14:00 (holiday = busy): El Peñón 958 610 538, open 12:00–00:00", p: "salobrena" }, { t: "~11:00 At the coast take the A-7 toward Málaga, exit for Salobreña" }, { t: "~11:15 Stop, 20 min: Salobreña castle (Moorish, 10th–15th c.). Maps: \"Castillo de Salobreña, Plaza de Goya, 18680 Salobreña\". Old-town lanes are narrow and steep: drop Ba Mẹ near the castle, then park in a signed car park. Inside there's a wheelchair-adapted route; views over the sea and sugar-cane plain. About €4; winter mornings usually about 10:00–14:00 (check: 958 61 03 14)", p: "salobrena" }, { t: "~11:45 Drive 5 min down to the beach. Maps: \"Restaurante El Peñón, Paseo Marítimo, 18680 Salobreña\"; free public parking behind Restaurante La Bahía, next to the rock. It can fill on holidays, so street parking along the promenade is the backup", p: "salobrena" }, { t: "Flat stroll on the seafront promenade around El Peñón rock; benches all along", p: "salobrena" }, { t: "14:00 Seafood lunch at El Peñón (on the rock, sea views) or Casa Emilio (Paseo Marítimo 5, known for octopus)", p: "salobrena" }, { t: "Coffee or ice cream on the promenade, sit by the sea" }, { t: "~16:30 Drive back: A-7 then A-44 to Granada. Home by about 17:30, before dark (sunset ~18:00)" }] },
  "trip-alpujarra": { slot: "daytrip", title: "Plan B: Alpujarra mountain villages", sub: "White villages on the Sierra Nevada. 1 h 10 min each way, winding road.", effort: "moderate", tags: ["car", "full day"],
    steps: [{ t: "Leave around 10:00 — last stretch is a winding mountain road, go slowly" }, { t: "Pampaneira: main square, cafés, weaving & chocolate shops", p: "alpujarra" }, { t: "Long lunch in Pampaneira (local ham & stews)", p: "alpujarra" }, { t: "Optional: drive a few minutes up to Bubión and Capileira", p: "alpujarra" }, { t: "Back by 17:00" }] },
  "trip-malaga": { slot: "daytrip", title: "Plan B by train: Málaga", sub: "7:36 train out; 16:38 back, arriving 18:00", effort: "moderate", tags: ["train", "full day"],
    steps: [{ t: "Taxi to Granada station for the 7:36 train" }, { t: "Old town: cathedral, Roman theatre, Alcazaba", p: "malaga" }, { t: "Lunch at Mercado de Atarazanas or El Pimpi", p: "malaga" }, { t: "Port promenade, churros at Casa Aranda", p: "malaga" }, { t: "16:38 train back, arriving 18:00" }] },
  "trip-guadix": { slot: "daytrip", title: "Plan C by train: Guadix cave town", sub: "A town where people still live in cave houses", effort: "moderate", tags: ["train", "full day"],
    steps: [{ t: "Train to Guadix (about 1 hour) — check times" }, { t: "Cathedral and old centre", p: "guadix" }, { t: "Walk up to the cave quarter & interpretation centre", p: "guadix" }, { t: "Tapas lunch at La Bodeguilla or Bodegas Calatrava, then train back", p: "guadix" }] },
  "trip-alhambra-free": { slot: "daytrip", title: "Stay in Granada: Alhambra south gate & Carmen de los Mártires", sub: "Free, no driving. On Sundays and holidays the Carmen is open 10:00–18:00.", effort: "moderate", tags: ["no car", "taxi / C30 minibus", "free"],
    steps: [{ t: "Taxi (or the red C30 minibus from Plaza Isabel la Católica) up to the Alhambra" }, { t: "Free areas: Gate of Justice, Wine Gate, Plaza de los Aljibes", p: "puerta-justicia" }, { t: "Palace of Charles V & Alhambra Museum — rest on the benches in the round courtyard", p: "puerta-justicia" }, { t: "Coffee or lunch at the Parador on Calle Real", p: "alhambra" }, { t: "Taxi or C30 down to Carmen de los Mártires: pond, peacocks, views", p: "carmen-martires" }, { t: "Taxi home (5 min)" }] },
  "trip-holiday": { slot: "daytrip", title: "Holiday Sunday in Granada: Christmas market, Royal Chapel & old town", sub: "No driving: taxis there and back, every stop within 5 min walk, benches along the way. Today is Sunday + Constitution Day, so many shops are closed and hours change. Check Google Maps before each stop, and skip any stop if Ba is tired.", effort: "easy", tags: ["no car", "taxi", "holiday hours"],
    steps: [{ t: "Slow breakfast at home. Before leaving, check \"open now\" in Google Maps" }, { t: "About 11:00: taxi to Plaza Bib-Rambla. Christmas market stalls (nativity figures, sweets), usually open 11:00–14:00; benches by the fountain", p: "bib-rambla" }, { t: "Royal Chapel, 2 min walk. Sundays & holidays usually about 11:30–18:30, but it can change without notice", p: "capilla-real" }, { t: "Madraza palace, right across the street: quick 15-minute look at the old Islamic university (said to open 11:00–14:00 incl. holidays; check)", p: "madraza" }, { t: "Wander the Alcaicería silk-market lanes next door: souvenir shops, many stay open on holidays", p: "alcaiceria" }, { t: "Lunch by 13:30, holiday crowds: Los Manueles near Bib-Rambla, or free tapas at Bodegas Castañeda (short taxi)" }, { t: "Corral del Carbón, 5 min walk: free 14th-century merchants' courtyard, 10 minutes (may close on holidays)", p: "corral-carbon" }, { t: "If Ba is tired: the tourist train from Plaza Isabel la Católica, sitting down the whole way (check it runs today)" }, { t: "Taxi home and rest" }, { t: "Optional 15:00–18:00: the Cathedral opens on Sunday afternoons only (about €7; mornings are for mass). Short taxi back", p: "catedral" }, { t: "After dark (~18:00): Christmas lights on Calle Reyes Católicos and churros at Gran Café Bib-Rambla (market reopens about 17:00)", p: "bib-rambla" }] },
  "trip-stay": { slot: "daytrip", title: "Stay in Granada — slow Sunday", sub: "Rest after the long drive; short walks near home", effort: "easy", tags: ["near home"],
    steps: [{ t: "Late breakfast at home" }, { t: "Walk the riverside gardens", p: "jardines-salon" }, { t: "Long lunch at Los Altramuces, Campo del Príncipe", p: "campo-principe" }, { t: "Rest in the afternoon" }] },

  /* Granada mornings */
  "am-cathedral": { slot: "gr-morning", title: "Royal Chapel, Cathedral & silk market", sub: "Flat old-town loop; lunch near Bib-Rambla", effort: "moderate", tags: ["walk 15 min", "or taxi"],
    steps: [{ t: "Walk or short taxi from the Airbnb (about 15 min on foot)" }, { t: "Royal Chapel first — before its 13:30 cutoff", p: "capilla-real" }, { t: "Palacio de la Madraza (opposite)", p: "madraza" }, { t: "Café break inside Mercado de San Agustín", p: "mercado-san-agustin" }, { t: "Granada Cathedral", p: "catedral" }, { t: "Wander the Alcaicería, then lunch at Los Manueles near Plaza Bib-Rambla", p: "alcaiceria" }, { t: "5 min walk to Corral del Carbón (free, 10–15 min)", p: "corral-carbon" }, { t: "Taxi home and rest" }] },
  "am-jeronimo": { slot: "gr-morning", title: "San Jerónimo Monastery & the market", sub: "Quieter alternative to the Madraza", effort: "easy", tags: ["walk"],
    steps: [{ t: "Real Monasterio de San Jerónimo — cloisters & church", p: "san-jeronimo" }, { t: "Coffee at Mercado de San Agustín", p: "mercado-san-agustin" }, { t: "Royal Chapel (before 13:30)", p: "capilla-real" }, { t: "Lunch at Los Manueles, near Bib-Rambla", p: "bib-rambla" }] },
  "am-salon": { slot: "gr-morning", title: "Riverside gardens & Cuarto Real", sub: "Easy, flat, 5–10 min from the Airbnb", effort: "easy", tags: ["near home"],
    steps: [{ t: "Jardines del Salón & Paseo de la Bomba — benches by the river", p: "jardines-salon" }, { t: "Cuarto Real de Santo Domingo (check opening hours)", p: "cuarto-real" }, { t: "Coffee at Los Altramuces on Campo del Príncipe", p: "campo-principe" }] },
  "am-realejo": { slot: "gr-morning", title: "Realejo: Cuarto Real, Santo Domingo, street art & the Genil river", sub: "Close to home, short walks between stops. Holiday today: hours change, so call ahead or check Google Maps, and skip anything if Ba is tired (taxis wait at Campo del Príncipe).", effort: "easy", tags: ["near home", "short walks", "holiday hours"],
    steps: [{ t: "~10:00 Walk or short taxi to the Cuarto Real de Santo Domingo, Plaza de los Campos 6: 13th-century Nasrid palace hall and garden, about 30 min. Usually 10:00–14:00, about €2; holiday hours unclear, so call 958 849 111", p: "cuarto-real" }, { t: "~10:40 3 min walk to the Iglesia de Santo Domingo, Plaza de Santo Domingo. The church is locked outside mass times, so admire the porch with Isabel & Fernando's emblems from the square", p: "santo-domingo" }, { t: "~10:50 Campo del Príncipe: the stone Cristo de los Favores, then look for El Niño de las Pinturas' street-art murals in the lanes off the square (Calle Molinos, Calle Santiago). They change over time; walk only as far as Ba likes", p: "campo-principe" }, { t: "~11:15 Casa de los Tiros, Calle Pavaneras 19 (5 min): palace with stone muskets on its walls, now a small Granada history museum. Sundays & holidays usually 11:00–14:00; call 958 221 072 to check it opens today", p: "casa-tiros" }, { t: "~11:50 Back to Santo Domingo (5 min) to peek inside if it's open before the noon mass (holiday masses are usually 10:00, 12:00, 13:00, but may differ today). Stay at the back if mass has started", p: "santo-domingo" }, { t: "~12:15 Walk 5–10 min down to the river Genil: flat promenade along the walled river channel, Paseo del Salón and Paseo de la Bomba, benches under the trees", p: "jardines-salon" }, { t: "~13:00 Coffee or a drink at Los Altramuces on Campo del Príncipe, then lunch nearby", p: "campo-principe" }] },
  "am-lorca-darro": { slot: "gr-morning", title: "Lorca's house & park, then Plaza Nueva, the Darro river & the Archaeological Museum", sub: "Flat walks, taxis between the two areas, cheap entry tickets. Lorca's house is closed Sundays, Mondays and holidays.", effort: "easy", tags: ["no car", "taxi", "flat"], closed: ["2026-12-06", "2026-12-07", "2026-12-08", "2026-12-13"],
    steps: [{ t: "~10:15 Taxi (10 min) to the Huerta de San Vicente, inside the García Lorca Park. Maps: \"Huerta de San Vicente, Granada\"", p: "huerta-lorca" }, { t: "10:45 guided visit of the house, 30 min, max 15 people (next starts 11:30). Tickets €3, €1 for seniors. Call 958 849 112 early to save places", p: "huerta-lorca" }, { t: "Short walk in the flat park: rose garden, ponds, benches", p: "huerta-lorca" }, { t: "~11:45 Taxi (15 min) to Plaza Nueva. Free peek: the Real Chancillería's arcaded courtyard on the square (weekdays 8:30–14:30; it's a courthouse, so access may be limited)", p: "plaza-nueva" }, { t: "Stroll the flat, cobbled Carrera del Darro along the river, under the Alhambra walls", p: "carrera-darro" }, { t: "Archaeological Museum in the Casa de Castril, Carrera del Darro 41: 16th-century palace with a courtyard, Roman and Moorish finds, about 30 min. Free for EU citizens, about €1.50 for others (Tue–Sat about 9:00–21:00)", p: "museo-arqueologico" }, { t: "Coffee at Paseo de los Tristes with the Alhambra above", p: "paseo-tristes" }, { t: "~13:30 Taxi home for lunch and a rest before Sacromonte and the flamenco" }] },
  "am-lorca-carmen": { slot: "gr-morning", title: "Lorca's house & park, then Carmen de los Mártires gardens", sub: "Taxis between the stops, short walks, free gardens with benches. Lorca's house is closed Sundays, Mondays and holidays; the gardens close at 14:00 on weekdays.", effort: "easy", tags: ["no car", "taxi", "free gardens"], closed: ["2026-12-06", "2026-12-07", "2026-12-08", "2026-12-13"],
    steps: [{ t: "~10:15 Taxi (10 min) to the Huerta de San Vicente, inside the García Lorca Park. Maps: \"Huerta de San Vicente, Granada\"", p: "huerta-lorca" }, { t: "10:45 guided visit of the house, 30 min, max 15 people (next starts 11:30). Tickets €3, €1 for seniors. Call 958 849 112 early to save places", p: "huerta-lorca" }, { t: "Short walk in the flat park: rose garden, ponds, benches", p: "huerta-lorca" }, { t: "~11:45 Taxi (about 15 min) to Carmen de los Mártires: say \"Carmen de los Mártires, Paseo de los Mártires\". Free. Weekday winter hours 10:00–14:00 and 16:00–18:00 (check the sign)", p: "carmen-martires" }, { t: "Slow walk on the upper terrace: big pond, peacocks, Alhambra towers. Ba can rest on the benches by the pond; the lower gardens have slopes and steps, so only go down if legs are fresh", p: "carmen-martires" }, { t: "(Optional) Coffee on the Hotel Alhambra Palace terrace, a few minutes away, with views over the city", p: "carmen-martires" }, { t: "~13:30 Taxi home (5 min) for lunch and a rest before Sacromonte and the flamenco. Don't walk down: it's steep. Leave before the gardens close at 14:00" }] },
  "am-lorca-ciencias": { slot: "gr-morning", title: "Lorca's house & park, then the Science Park & BioDomo", sub: "Taxis between the stops; the science museum is big, flat and indoors, with a café. Lorca's house is closed Sundays, Mondays and holidays.", effort: "easy", tags: ["no car", "taxi", "indoors"], closed: ["2026-12-06", "2026-12-07", "2026-12-08", "2026-12-13"],
    steps: [{ t: "~10:15 Taxi (10 min) to the Huerta de San Vicente, inside the García Lorca Park. Maps: \"Huerta de San Vicente, Granada\"", p: "huerta-lorca" }, { t: "10:45 guided visit of the house, 30 min, max 15 people (next starts 11:30). Tickets €3, €1 for seniors. Call 958 849 112 early to save places", p: "huerta-lorca" }, { t: "Short walk in the flat park: rose garden, ponds, benches", p: "huerta-lorca" }, { t: "~11:45 Taxi (about 10 min) to the Parque de las Ciencias, Avenida de la Ciencia. Open Tue–Sat 10:00–19:00. Tickets about €10, €8 over 65; the BioDomo costs extra (about €7 / €6). Check prices at the desk; phone 958 131 900", p: "parque-ciencias" }, { t: "BioDomo: a warm indoor zoo-aquarium with animals and plants from the Amazon, Madagascar and the Indo-Pacific. Lemurs, tropical birds and fish; flat paths, about 45 min", p: "parque-ciencias" }, { t: "Pick one or two halls nearby, such as the human-body pavilion, and rest in the café when legs are tired. The site is large: ask at the entrance if they lend wheelchairs", p: "parque-ciencias" }, { t: "~13:45 Taxi home (about 10 min) for lunch and a rest before Sacromonte and the flamenco" }] },
  "am-albaicin-morning": { slot: "gr-morning", title: "Archaeological Museum & the Darro, then the Albaicín: San Nicolás, the mosque garden, Max Moreau & Plaza Larga", sub: "Flat museum and river walk first, then a taxi up the hill; mostly level walking on top, taxi home by about 14:00. Nearly everything is free.", effort: "moderate", tags: ["taxi", "free", "short walks"],
    steps: [{ t: "10:00 Taxi from home (about 10 min) to Plaza Nueva, then a flat 5–10 min walk along the Carrera del Darro", p: "plaza-nueva" }, { t: "10:15 Archaeological Museum in the Casa de Castril, Carrera del Darro 41: 16th-century palace, Roman and Moorish finds, about 30–40 min. Free for EU citizens, about €1.50 for others. Fri 9:00–21:00. Phone 958 034 666", p: "museo-arqueologico" }, { t: "10:55 Flat stroll on along the river to Paseo de los Tristes (5 min), with the Alhambra above", p: "carrera-darro" }, { t: "11:05 Taxi up from Paseo de los Tristes to the Mirador de San Nicolás (about 10 min)", p: "paseo-tristes" }, { t: "11:15 Mirador de San Nicolás: the classic Alhambra view. Free, always open. Watch your bags", p: "mirador-san-nicolas" }, { t: "11:30 Mosque garden (Mezquita Mayor), Plaza de San Nicolás: quiet garden with the same view. Free; reported open from about 11:00", p: "mezquita-mayor" }, { t: "11:40 Peek into the Iglesia de San Nicolás on the square: church free (about 11:00–12:30); the tower is about €3 and stairs only, so not for Ba", p: "mirador-san-nicolas" }, { t: "11:55 Carmen Max Moreau, Camino Nuevo de San Nicolás 12 (2 min): a painter's house and garden with Alhambra views. Free, Tue–Sat about 10:30–13:30 (check the door)", p: "max-moreau" }, { t: "(Optional) Palacio de Dar al-Horra, Callejón de las Monjas: the Nasrid queen's palace. Daily 10:00–17:00. €8.48 Andalusian Monuments ticket, bought online in advance (no ticket office there)", p: "dar-horra" }, { t: "12:30 Walk about 8 min to Plaza Larga and the Arco de las Pesas gate: coffee, bakeries, a snack", p: "plaza-larga" }, { t: "13:30 Taxi home (about 15–20 min): walk back to San Nicolás (5–8 min) for a taxi, or ask the café to call one" }] },
  "am-darro": { slot: "gr-morning", title: "Plaza Nueva, Darro river walk & Arab baths", sub: "Flat river walk under the Alhambra", effort: "easy", tags: ["walk 15 min", "taxi back"],
    steps: [{ t: "Walk or short taxi to Plaza Nueva (about 15 min)", p: "plaza-nueva" }, { t: "Stroll the flat Carrera del Darro along the river", p: "carrera-darro" }, { t: "El Bañuelo — 11th-century Arab baths (15 min inside)", p: "banuelo" }, { t: "Coffee at Paseo de los Tristes with the Alhambra above", p: "paseo-tristes" }, { t: "About 12:30: taxi back" }] },
  "am-albaicin": { slot: "gr-morning", title: "Albaicín: San Nicolás viewpoint & Plaza Larga", sub: "Taxi up, gentle walk, taxi down, lunch by the river", effort: "moderate", tags: ["taxi"],
    steps: [{ t: "Taxi to Mirador de San Nicolás — the postcard Alhambra view", p: "mirador-san-nicolas" }, { t: "Walk 5–10 min to Plaza Larga for coffee", p: "plaza-larga" }, { t: "Taxi down" }, { t: "Lunch at Paseo de los Tristes", p: "paseo-tristes" }, { t: "Or: Moroccan lunch & tea on Calle Calderería, near Plaza Nueva", p: "calderia" }] },
  "am-slow": { slot: "gr-morning", title: "Slow morning at home + market shopping", sub: "Rest day for tired legs", effort: "easy", tags: ["near home"],
    steps: [{ t: "Sleep in, Vietnamese coffee & tea at home" }, { t: "Buy fruit, cheese & olives at Mercado de San Agustín", p: "mercado-san-agustin" }, { t: "Short walk in the riverside gardens", p: "jardines-salon" }] },

  "am-alhambra-south": { slot: "gr-morning", title: "Alhambra south gate & Carmen de los Mártires (no ticket)", sub: "Free areas of the Alhambra plus romantic gardens. Taxi or minibus up, gentle walking on top. Thursday is your ticketed Alhambra day, so use this on another day.", effort: "moderate", tags: ["no car", "taxi / C30 minibus", "free"],
    steps: [{ t: "Taxi, or the red C30 minibus from Plaza Isabel la Católica, up to the Alhambra. Don't walk up the steep Cuesta de Gomérez." }, { t: "Gate of Justice, Wine Gate & Plaza de los Aljibes (free)", p: "puerta-justicia" }, { t: "Palace of Charles V & Alhambra Museum: sit in the round courtyard", p: "puerta-justicia" }, { t: "Browse Laguna Taracea's inlaid boxes on Calle Real", p: "puerta-justicia" }, { t: "Taxi or C30 to Carmen de los Mártires; stay on the upper level by the pond if legs are tired", p: "carmen-martires" }, { t: "Drink with a view at the Hotel Alhambra Palace terrace", p: "carmen-martires" }, { t: "Taxi home by about 13:30 (5 min)" }] },
  "am-carmen": { slot: "gr-morning", title: "Carmen de los Mártires gardens (easy version)", sub: "Just the gardens: 5 min by taxi from the Airbnb, free, benches by the pond. Open on the 8 Dec holiday too (10:00–18:00).", effort: "easy", tags: ["no car", "taxi 5 min", "free"],
    steps: [{ t: "Taxi to Carmen de los Mártires (show the taxi card)", p: "carmen-martires" }, { t: "Slow walk on the upper terrace: big pond, peacocks, Alhambra towers", p: "carmen-martires" }, { t: "Coffee on the Hotel Alhambra Palace terrace, a few minutes away", p: "carmen-martires" }, { t: "Taxi down to Campo del Príncipe for lunch at Los Altramuces", p: "campo-principe" }] },
  "am-botanico": { slot: "gr-morning", title: "University Botanical Garden & Plaza de la Trinidad", sub: "Flat, shady and free, the easiest morning for Ba. Weekdays only.", effort: "easy", tags: ["no car", "flat", "free"], closed: ["2026-12-06", "2026-12-08", "2026-12-12", "2026-12-13"],
    steps: [{ t: "Walk (about 15 min) or short taxi to the garden on Calle Málaga", p: "jardin-botanico" }, { t: "Sit under the old trees; every plant has a name label", p: "jardin-botanico" }, { t: "2 min to Plaza de la Trinidad, a leafy square with benches" }, { t: "Pionono & coffee at Pastelería López-Mezquita", p: "jardin-botanico" }, { t: "Fried-fish lunch at Los Diamantes (Calle Navas), or taxi home", p: "jardin-botanico" }] },
  "am-baroque": { slot: "gr-morning", title: "Golden basilica of San Juan de Dios & San Jerónimo", sub: "Two dazzling churches 3 minutes apart, on flat streets near the centre", effort: "easy", tags: ["no car", "short taxi", "indoor"],
    steps: [{ t: "Short taxi to the Basílica de San Juan de Dios", p: "san-juan-dios" }, { t: "Gilded interior & the saint's golden chamber (audio guide)", p: "san-juan-dios" }, { t: "3 min walk to San Jerónimo Monastery's cloister", p: "san-jeronimo" }, { t: "Coffee or lunch at Mercado de San Agustín", p: "mercado-san-agustin" }, { t: "Taxi home" }] },
  "am-cartuja": { slot: "gr-morning", title: "La Cartuja monastery by taxi", sub: "One of Spain's most dazzling baroque sacristies; short distances inside", effort: "easy", tags: ["no car", "taxi 10 min", "indoor"],
    steps: [{ t: "Taxi to the Monasterio de la Cartuja (opens 10:00)", p: "cartuja" }, { t: "Cloister, church & the white-and-gold sacristy (about 1 hour)", p: "cartuja" }, { t: "Taxi back; lunch at Mercado de San Agustín", p: "mercado-san-agustin" }] },
  "am-train": { slot: "gr-morning", title: "Tourist train ride: see Granada sitting down", sub: "Hop-on train past the Alhambra, Albaicín and city. Almost no walking. 2-day ticket about €14 adults / €7 over 65 (check).", effort: "easy", tags: ["no car", "no walking", "sit down"],
    steps: [{ t: "Board at the nearest Granada City Tour stop (check the map; the Cathedral stop is out of service). Runs about 09:30–19:30 in winter." }, { t: "Ride the loop up toward the Alhambra and through the Albaicín", p: "mirador-san-nicolas" }, { t: "Optional: hop off at the Albaicín for coffee at Plaza Larga, then hop back on", p: "plaza-larga" }, { t: "Lunch near Plaza Nueva at Bodegas Castañeda", p: "plaza-nueva" }] },
  "am-lorca": { slot: "gr-morning", title: "Lorca morning: his summer house, the park & the Lorca Centre", sub: "Flat and easy, taxis between stops. The house is closed Sundays, Mondays and holidays.", effort: "easy", tags: ["no car", "taxi 10 min", "flat"], closed: ["2026-12-06", "2026-12-07", "2026-12-08", "2026-12-13"],
    steps: [{ t: "~10:15 Taxi (10 min) to the Huerta de San Vicente, inside the García Lorca Park. Maps: \"Huerta de San Vicente, Granada\"", p: "huerta-lorca" }, { t: "10:45 or 11:30 guided visit of the house, 30 min, max 15 people. Winter starts 10:00, 10:45, 11:30, 12:15, 13:00. Tickets €3, €1 for seniors. Call 958 849 112 early to save places", p: "huerta-lorca" }, { t: "Slow walk in the flat park: rose garden, ponds, benches", p: "huerta-lorca" }, { t: "~12:15 Taxi (10 min) to the Centro Federico García Lorca, Plaza de la Romanilla by the Cathedral: exhibitions on the poet, flat with lifts (Wed listed 11:00–14:00)", p: "centro-lorca" }, { t: "Optional, 5 min walk: Casa de los Tiros, Calle Pavaneras 19, the palace with stone muskets (listed Tue–Sat 11:00–14:00; call 958 221 072)", p: "casa-tiros" }, { t: "~13:45 Taxi home for lunch and a rest before Sacromonte and the flamenco" }] },

  /* Granada lunches */
  "lunch-castaneda": { slot: "gr-lunch", title: "Tapas at Bodegas Castañeda", sub: "Old-school bar off Plaza Nueva", effort: "easy", tags: ["tapas"],
    steps: [{ t: "Bodegas Castañeda — jamón, cheese, vermut", p: "plaza-nueva" }] },
  "lunch-fish": { slot: "gr-lunch", title: "Fried fish at Los Diamantes", sub: "Pescaíto frito, the Granada classic", effort: "easy", tags: ["tapas"],
    steps: [{ t: "Los Diamantes (Calle Navas or Plaza Nueva)", p: "plaza-nueva" }] },
  "lunch-market": { slot: "gr-lunch", title: "Lunch at Mercado de San Agustín", sub: "Graze seafood & ham at the gourmet counters", effort: "easy", tags: ["indoor"],
    steps: [{ t: "Charcutería Antigua Alacena or a seafood counter inside the market", p: "mercado-san-agustin" }] },
  "lunch-moroccan": { slot: "gr-lunch", title: "Moroccan lunch on Calle Calderería", sub: "Chicken tajine, pastela & mint tea", effort: "easy", tags: ["no lamb: ask"],
    steps: [{ t: "Tetería Kasbah (Calle Calderería Nueva) or Restaurante Arrayanes", p: "calderia" }] },
  "lunch-realejo": { slot: "gr-lunch", title: "Free-tapas lunch in the Realejo", sub: "Close to home — order drinks, tapas keep coming", effort: "easy", tags: ["near home"],
    steps: [{ t: "Los Altramuces or Trasgu on Campo del Príncipe", p: "campo-principe" }] },
  "lunch-tristes": { slot: "gr-lunch", title: "Lunch with an Alhambra view", sub: "Paseo de los Tristes terraces", effort: "easy", tags: ["view"],
    steps: [{ t: "Ruta del Azafrán or Casa 1899", p: "paseo-tristes" }] },
  "lunch-parador": { slot: "gr-lunch", title: "Light lunch at the Parador (inside the Alhambra)", sub: "No need to leave the hill", effort: "easy", tags: ["Alhambra"],
    steps: [{ t: "Parador de Granada café-terrace", p: "alhambra" }] },
  "lunch-home": { slot: "gr-lunch", title: "Lunch at home", sub: "Rest before Thảo's work afternoon", effort: "easy", tags: ["near home"],
    steps: [{ t: "Cook with groceries from Mercadona (Acera del Darro) or Mercado de San Agustín" }] },

  /* Granada afternoons (Thảo is usually working) */
  "pm-sacromonte": { slot: "gr-afternoon", title: "Sacromonte cave quarter walk", sub: "Before the flamenco — tapas with Alhambra views", effort: "moderate", tags: ["taxi"],
    steps: [{ t: "Taxi to Camino del Sacromonte", p: "sacromonte" }, { t: "Walk slowly along the road", p: "sacromonte" }, { t: "Cave Museum of Sacromonte if there is time (steep path)", p: "cave-museum" }, { t: "A drink and some tapas at the bars on the Camino", p: "sacromonte" }, { t: "Walk a few minutes to La Faraona", p: "faraona" }] },
  "pm-rest": { slot: "gr-afternoon", title: "Rest at home (Ba Mẹ nap, Thảo works)", sub: "Siesta like a local", effort: "easy", tags: ["near home"],
    steps: [{ t: "Siesta / tea at home" }, { t: "Short stroll in the gardens at sunset", p: "jardines-salon" }] },
  "pm-salon": { slot: "gr-afternoon", title: "Ba Mẹ stroll: riverside gardens", sub: "Flat, 5–10 min from the Airbnb", effort: "easy", tags: ["near home"],
    steps: [{ t: "Jardines del Salón & Paseo de la Bomba", p: "jardines-salon" }, { t: "Café at Kiosco Las Titas", p: "jardines-salon" }] },
  "pm-shopping": { slot: "gr-afternoon", title: "Souvenir shopping in the Alcaicería", sub: "Ceramics, taracea boxes, lamps", effort: "easy", tags: ["walk 15 min"],
    steps: [{ t: "Alcaicería lanes: El Zoco Nazarí (lamps), Artesanía Alféizar (local crafts)", p: "alcaiceria" }, { t: "Piononos to take home from Casa Ysla (Av. de la Constitución)" }, { t: "Churros at Gran Café Bib-Rambla", p: "bib-rambla" }] },

  "pm-carmen": { slot: "gr-afternoon", title: "Ba Mẹ: Carmen de los Mártires", sub: "Open Mon–Fri 16:00–18:00. 5-min taxi; show the taxi card both ways.", effort: "easy", tags: ["no car", "taxi 5 min", "free"],
    steps: [{ t: "Taxi to Carmen de los Mártires", p: "carmen-martires" }, { t: "Pond, peacocks and Alhambra views from the upper terrace", p: "carmen-martires" }, { t: "Taxi home (show the Airbnb taxi card)" }] },
  "pm-botanico": { slot: "gr-afternoon", title: "Ba Mẹ: Botanical Garden & a pastry", sub: "Flat and free; weekdays until about 20:00", effort: "easy", tags: ["no car", "flat", "free"], closed: ["2026-12-06", "2026-12-08", "2026-12-12", "2026-12-13"],
    steps: [{ t: "Short taxi to the University Botanical Garden", p: "jardin-botanico" }, { t: "Rest on the benches under the trees", p: "jardin-botanico" }, { t: "Merienda (afternoon snack) at Pastelería López-Mezquita", p: "jardin-botanico" }, { t: "Taxi home" }] },

  /* Granada evenings — kept EASY because Thảo works on Boston time */
  "eve-realejo": { slot: "gr-evening", title: "Dinner in the Realejo & Campo del Príncipe", sub: "Close to home — easy evening", effort: "easy", tags: ["near home"],
    steps: [{ t: "Walk to Campo del Príncipe", p: "campo-principe" }, { t: "Tapas dinner at Los Altramuces on the square, or Taberna La Tana", p: "campo-principe" }] },
  "eve-home": { slot: "gr-evening", title: "Easy dinner at home", sub: "Groceries or takeaway; Thảo can work", effort: "easy", tags: ["near home", "work-friendly"],
    steps: [{ t: "Ready-made food from El Corte Inglés supermarket (Puerta Real), or cook at home" }, { t: "Ba Mẹ rest; Thảo works" }] },
  "eve-tana": { slot: "gr-evening", title: "Wine & tapas at Taberna La Tana", sub: "Cosy Realejo bar, go early (20:00)", effort: "easy", tags: ["near home"],
    steps: [{ t: "Taberna La Tana, Placeta del Agua", p: "cuarto-real" }] },
  "eve-churros": { slot: "gr-evening", title: "Christmas lights & churros at Bib-Rambla", sub: "Christmas market + hot chocolate", effort: "easy", tags: ["walk 15 min"],
    steps: [{ t: "Walk to Plaza Bib-Rambla — Christmas market", p: "bib-rambla" }, { t: "Churros con chocolate", p: "bib-rambla" }, { t: "Taxi home" }] },
  "eve-tristes": { slot: "gr-evening", title: "Alhambra lit up at night from Paseo de los Tristes", sub: "Magical but needs taxis both ways", effort: "moderate", tags: ["taxi"],
    steps: [{ t: "Taxi to Paseo de los Tristes", p: "paseo-tristes" }, { t: "Dinner at Ruta del Azafrán or Casa 1899, with the lit-up Alhambra above", p: "paseo-tristes" }, { t: "Taxi home" }] },
  "eve-view": { slot: "gr-evening", title: "Special dinner with a view in the Albaicín", sub: "El Huerto de Juan Ranas or Mirador de Morayma — book ahead", effort: "moderate", tags: ["taxi", "book"],
    steps: [{ t: "Taxi up to the Albaicín", p: "mirador-san-nicolas" }, { t: "Dinner at El Huerto de Juan Ranas or Mirador de Morayma (book ahead)", p: "mirador-san-nicolas" }] },

  /* Madrid */
  "mad-palace": { slot: "mad-afternoon", title: "Royal Palace, then the Christmas market & lights", sub: "Palace open today 10:00–18:00 (last entry 17:00). Christmas market open today 10:00–22:00.", effort: "moderate", tags: ["taxi", "walk"],
    steps: [{ t: "~16:00 Taxi to the Royal Palace (about 25 min from the airport). Leave suitcases at the hotel first: the palace asks visitors not to bring them" }, { t: "By 16:30 Royal Palace, Calle de Bailén s/n; visitors enter from Plaza de la Armería, by the cathedral. Open 10:00–18:00, last entry 17:00; about 45 min inside. €18, €9 over 65. Book at tickets.patrimonionacional.es once you know you'll be on time", p: "palacio-real" }, { t: "If you can't get there by 17:00: see the palace from Plaza de Oriente (free) and visit the Almudena Cathedral next door, open 10:00–20:30, €1 donation", p: "palacio-real" }, { t: "~17:45 Plaza Mayor Christmas market: about 12 min on foot, or a short taxi. Open 10:00–22:00 on Saturdays. Crowded, so keep bags in front", p: "plaza-mayor" }, { t: "~18:45 Puerta del Sol, 5 min away: giant Christmas tree and lights", p: "puerta-sol" }, { t: "~19:30 Taxi to the hotel: Ba Mẹ need to be at the airport by about 4:30 AM" }] },
  "mad-xmas": { slot: "mad-afternoon", title: "Madrid Christmas walk", sub: "Royal Palace gardens → Plaza Mayor market → Puerta del Sol", effort: "moderate", tags: ["taxi", "walk"],
    steps: [{ t: "(Optional) Taxi to Plaza de Oriente; gardens & statues in front of the Royal Palace", p: "palacio-real" }, { t: "Plaza Mayor Christmas market (Sun–Thu 10:00–21:00, Fri & Sat until 22:00)", p: "plaza-mayor" }, { t: "Puerta del Sol — giant Christmas tree and lights, 2 min away", p: "puerta-sol" }] },
  "mad-food": { slot: "mad-afternoon", title: "Madrid food crawl", sub: "Mercado de San Miguel, squid sandwich, churros", effort: "easy", tags: ["walk"],
    steps: [{ t: "Mercado de San Miguel tapas", p: "plaza-mayor" }, { t: "Bocadillo de calamares at La Campana", p: "plaza-mayor" }, { t: "Churros at Chocolatería San Ginés", p: "puerta-sol" }] },
  "mad-rest": { slot: "mad-afternoon", title: "Rest at the hotel, lights after dark", sub: "Early flight tomorrow for Ba Mẹ", effort: "easy", tags: ["easy"],
    steps: [{ t: "Rest after the long drive" }, { t: "Short taxi to Puerta del Sol for the lights", p: "puerta-sol" }] },
  "mad-dinner-plaza": { slot: "mad-evening", title: "Dinner near Plaza Mayor", sub: "Tapas around the square", effort: "easy", tags: [],
    steps: [{ t: "Squid sandwich at La Campana, then graze at Mercado de San Miguel", p: "plaza-mayor" }] },
  "mad-dinner-hotel": { slot: "mad-evening", title: "Early dinner near the hotel", sub: "Ba Mẹ fly at 7 AM — early night", effort: "easy", tags: ["early night"],
    steps: [{ t: "Dinner close to the hotel; pack; early bed" }] },

  /* Arrival evening */
  "arr-rest": { slot: "arrival-pm", title: "Rest & grocery shopping", sub: "Recover from the flight", effort: "easy", tags: ["near home"],
    steps: [{ t: "Rest" }, { t: "Groceries at Mercadona, Acera del Darro 98 (open until about 21:30). Stock up: Sun 6 and Tue 8 are holidays and most shops close." }] },
  "arr-walk": { slot: "arrival-pm", title: "Short walk in the riverside gardens", sub: "Fresh air helps with jet lag", effort: "easy", tags: ["near home"],
    steps: [{ t: "Jardines del Salón", p: "jardines-salon" }, { t: "Groceries at El Corte Inglés supermarket by Puerta Real, next to the gardens" }] },
  "arr-dinner": { slot: "arrival-eve", title: "Early dinner, go to bed early", sub: "Close to home", effort: "easy", tags: ["near home"],
    steps: [{ t: "Early dinner at Los Altramuces, Campo del Príncipe", p: "campo-principe" }, { t: "Go to bed early" }] },
  "arr-home": { slot: "arrival-eve", title: "Dinner at home", sub: "Simple food from the supermarket", effort: "easy", tags: ["near home"],
    steps: [{ t: "Bread, ham, cheese & fruit from Mercadona; early bed" }] }
};

// ── Days ──
const DAYS = [
  {
    date: "2026-12-05", city: "Madrid → Granada", title: "Arrival & drive south", vi: "Ngày đến — lái xe xuống Granada",
    notes: ["Long day: about 4 h 30 min of driving plus stops. Share the driving if you can."],
    blocks: [
      { id: "d1-land", time: "08:00", kind: "flight", title: "Land in Madrid", steps: [{ t: "Ba Mẹ arrive at 8:00 AM" }, { t: "Dom & Thảo arrive at 8:50 AM" }, { t: "Meet up in arrivals", p: "mad-airport" }] },
      { id: "d1-car", time: "09:30", kind: "booking", title: "Pick up the rental car", steps: [{ t: "Car rental desk at the airport", p: "mad-airport" }] },
      { id: "d1-drive", time: "10:00", end: "14:30", kind: "flex", slot: "drive-south", plan: "drive-lapice" },
      { id: "d1-dom", time: "14:30", kind: "booking", title: "Drop Dom & check in to his hotel", steps: [{ t: "Dom's conference hotel" }] },
      { id: "d1-airbnb", time: "15:00", kind: "booking", title: "Check in to the Airbnb", steps: [{ t: "Address: tap the taxi card below (saved in Info → My private details)" }], home: true },
      { id: "d1-pm", time: "16:00", kind: "flex", slot: "arrival-pm", plan: "arr-rest" },
      { id: "d1-eve", time: "19:00", kind: "flex", slot: "arrival-eve", plan: "arr-dinner" }
    ]
  },
  {
    date: "2026-12-06", city: "Granada → Salobreña", title: "Beach day in Salobreña", vi: "Một ngày ở biển Salobreña",
    notes: ["✓ Done: you spent the day at the beach in Salobreña.", "Sunday + Spain's Constitution Day (public holiday): some shops are closed, restaurants are busy — eat lunch by 14:00."],
    blocks: [
      { id: "d2-trip", time: "10:00", end: "17:00", kind: "flex", slot: "daytrip", plan: "trip-coast" },
      { id: "d2-eve", time: "20:00", kind: "flex", slot: "gr-evening", plan: "eve-realejo" }
    ]
  },
  {
    date: "2026-12-07", city: "Granada", title: "Cathedral quarter", vi: "Khu Nhà thờ chính tòa",
    work: true,
    notes: ["You went to the beach on Sunday, so the Cathedral quarter is back on today. Go to the Royal Chapel first, and check opening hours in Google Maps. The Mercado de San Agustín is open today (it was closed on Sunday)."],
    blocks: [
      { id: "d3-am", time: "10:00", end: "14:30", kind: "flex", slot: "gr-morning", plan: "am-cathedral", backup: "am-baroque" },
      { id: "d3-pm", time: "16:00", kind: "flex", slot: "gr-afternoon", plan: "pm-rest" },
      { id: "d3-meet", time: "17:30", end: "18:30", kind: "work", title: "Thảo has a meeting (1 hour)", steps: [{ t: "11:30 AM – 12:30 PM Boston" }] },
      { id: "d3-eve", time: "20:00", kind: "flex", slot: "gr-evening", plan: "eve-realejo", planNote: "Dinner near Campo del Príncipe" }
    ]
  },
  {
    date: "2026-12-08", city: "Granada", title: "Cuarto Real, San Jerónimo & the river", vi: "Cuarto Real, San Jerónimo & bờ sông",
    work: true,
    notes: ["✓ Done: Cuarto Real de Santo Domingo, San Jerónimo Monastery, the Basilica of San Juan de Dios and the Genil river walk.", "Public holiday in Spain (Immaculate Conception): monuments may have holiday hours, and many shops are closed."],
    blocks: [
      { id: "d4-am", time: "10:00", end: "13:30", kind: "booking", title: "✓ What we visited", steps: [{ t: "Cuarto Real de Santo Domingo", p: "cuarto-real" }, { t: "Royal Monastery of San Jerónimo", p: "san-jeronimo" }, { t: "Basilica of San Juan de Dios", p: "san-juan-dios" }, { t: "Walk along the Genil river", p: "jardines-salon" }] },
      { id: "d4-lunch", time: "14:00", kind: "flex", slot: "gr-lunch", plan: "lunch-realejo" },
      { id: "d4-work", time: "15:00", kind: "work", title: "Thảo works", steps: [{ t: "Ba Mẹ rest or stroll nearby" }] },
      { id: "d4-eve", time: "20:00", kind: "flex", slot: "gr-evening", plan: "eve-home" }
    ]
  },
  {
    date: "2026-12-09", city: "Granada", title: "Lorca's house, Carmen de los Mártires, Sacromonte & flamenco", vi: "Nhà Lorca, vườn Carmen de los Mártires, Sacromonte & Flamenco",
    work: true,
    notes: ["Lorca's house: guided visits only, 30 min, max 15 people, starting 10:00, 10:45, 11:30, 12:15… Call 958 849 112 early to save places.", "Flamenco tonight at 19:15 (keep it). If Ba is tired after the morning, skip the Sacromonte walk: rest at home and take a taxi to Cueva La Faraona at about 18:40."],
    todo: ["Move Wednesday's meeting to a different time"],
    blocks: [
      { id: "d5-am", time: "10:15", end: "13:45", kind: "flex", slot: "gr-morning", plan: "am-lorca-carmen", backup: "am-lorca-ciencias" },
      { id: "d5-lunch", time: "14:00", kind: "flex", slot: "gr-lunch", plan: "lunch-home" },
      { id: "d5-pm", time: "16:00", end: "18:45", kind: "flex", slot: "gr-afternoon", plan: "pm-sacromonte" },
      { id: "d5-flamenco", time: "19:15", kind: "ticket", title: "Flamenco show at Cueva La Faraona", steps: [{ t: "Show starts 19:15 — arrive by 19:00", p: "faraona" }], link: "https://www.cuevalafaraona.com/reservar/?re-product-id=323473" }
    ]
  },
  {
    date: "2026-12-10", city: "Granada", title: "The Alhambra", vi: "Cung điện Alhambra",
    work: true,
    notes: ["Bring passports — Alhambra tickets are checked against ID.", "Be at the Nasrid Palaces entrance by 10:15."],
    blocks: [
      { id: "d6-alh", time: "09:00", end: "10:15", kind: "ticket", title: "Enter the Alhambra — Alcazaba fortress & gardens", steps: [{ t: "Taxi to the Alhambra main entrance (Pabellón de Acceso)", p: "alhambra" }, { t: "Alcazaba towers & Palace of Charles V", p: "alhambra" }] },
      { id: "d6-nasrid", time: "10:30", end: "11:30", kind: "ticket", title: "Nasrid Palaces — timed entry 10:30", steps: [{ t: "Mexuar, Comares Palace, Court of the Lions", p: "nasrid" }] },
      { id: "d6-gen", time: "11:30", end: "12:30", kind: "ticket", title: "Partal & Generalife gardens", steps: [{ t: "Partal gardens, then walk to the Generalife", p: "generalife" }] },
      { id: "d6-lunch", time: "14:00", kind: "flex", slot: "gr-lunch", plan: "lunch-parador" },
      { id: "d6-meet", time: "16:00", kind: "work", title: "Thảo has a meeting", steps: [{ t: "10:00 AM Boston" }] },
      { id: "d6-meet2", time: "20:00", end: "21:00", kind: "work", title: "Thảo has a meeting (1 hour)", steps: [{ t: "2:00 – 3:00 PM Boston" }] },
      { id: "d6-eve", time: "21:00", kind: "flex", slot: "gr-evening", plan: "eve-home", planNote: "Dinner after Thảo's meeting" }
    ]
  },
  {
    date: "2026-12-11", city: "Granada", title: "Albaicín", vi: "Khu phố cổ Albaicín",
    work: true,
    notes: ["Last full day in Granada — buy piononos and souvenirs today.", "Dar al-Horra palace is optional: the €8.48 Andalusian Monuments ticket also covers El Bañuelo, Casa Horno de Oro and Corral del Carbón the same day (EU over-65s pay less with ID). Buy it online by 23:59 the day before at tickets.alhambra-patronato.es: there is no ticket office at the palace."],
    blocks: [
      { id: "d7-am", time: "10:00", end: "14:00", kind: "flex", slot: "gr-morning", plan: "am-albaicin-morning", backup: "am-albaicin" },
      { id: "d7-pm", time: "16:00", kind: "flex", slot: "gr-afternoon", plan: "pm-shopping" },
      { id: "d7-meet0", time: "19:00", end: "20:00", kind: "work", title: "Thảo has a meeting (1 hour)", steps: [{ t: "1:00 – 2:00 PM Boston" }] },
      { id: "d7-eve", time: "20:00", kind: "flex", slot: "gr-evening", plan: "eve-realejo", planNote: "Dinner" },
      { id: "d7-meet", time: "21:00", kind: "work", title: "Thảo has a meeting", steps: [{ t: "3:00 PM Boston" }] }
    ]
  },
  {
    date: "2026-12-12", city: "Granada → Madrid", title: "Drive back to Madrid", vi: "Lái xe về Madrid",
    notes: ["Check the car rental return time & fuel policy.", "Ba Mẹ fly at 7 AM tomorrow — pack tonight.", "Leave by 9:00. The Royal Palace lets the last visitors in at 17:00 and closes at 18:00, so keep both stops short."],
    blocks: [
      { id: "d8-out", time: "08:45", kind: "booking", title: "Check out of the Airbnb", steps: [{ t: "Leave keys as instructed" }] },
      { id: "d8-drive", time: "09:00", end: "15:30", kind: "flex", slot: "drive-north", plan: "north-valdepenas-lapice", backup: "north-valdepenas" },
      { id: "d8-car", time: "15:30", kind: "booking", title: "Return the car", steps: [{ t: "Return the rental car in Madrid" }] },
      { id: "d8-pm", time: "16:00", end: "19:30", kind: "flex", slot: "mad-afternoon", plan: "mad-palace", backup: "mad-xmas" },
      { id: "d8-eve", time: "20:00", kind: "flex", slot: "mad-evening", plan: "mad-dinner-hotel" }
    ]
  },
  {
    date: "2026-12-13", city: "Madrid", title: "Flights home", vi: "Bay về",
    notes: ["Ba Mẹ: be at the airport by about 4:30 AM for the 7:00 AM flight.", "Thảo & Dom: be at the airport by about 1:15 PM."],
    blocks: [
      { id: "d9-bame", time: "07:00", kind: "flight", title: "Ba Mẹ fly home", steps: [{ t: "Taxi to the airport by ~4:30 AM", p: "mad-airport" }] },
      { id: "d9-lunch", time: "13:15", kind: "booking", title: "At the airport — lunch after security", steps: [{ t: "Check in & bag drop", p: "mad-airport" }] },
      { id: "d9-fly", time: "16:15", kind: "flight", title: "Thảo & Dom fly back to Boston", steps: [{ t: "Flight at 4:15 PM", p: "mad-airport" }] }
    ]
  }
];

const INFO = {
  airbnb: { label: "Airbnb (Granada)" }, // the address is typed in the app and kept only on the phone
  flights: [
    "Ba Mẹ: land in Madrid Sat 5 Dec, 8:00 AM",
    "Dom & Thảo: land in Madrid Sat 5 Dec, 8:50 AM",
    "Ba Mẹ fly home Sun 13 Dec, 7:00 AM",
    "Thảo & Dom fly home Sun 13 Dec, 4:15 PM"
  ],
  flamenco: "https://www.cuevalafaraona.com/reservar/?re-product-id=323473",
  packing: ["Trà, cà phê, thuốc ngủ", "E-sim", "Print out flight tickets & insurance", "Passports (needed at the Alhambra)", "Headphones (Royal Chapel audio guide)", "Warm layers for the mountains & evenings", "Comfortable walking shoes", "Phone charger & EU plug adapter"],
  tips: [
    "Time: Spain is 6 hours ahead of Boston in December.",
    "Emergency number: 112 (police, ambulance, fire — English spoken).",
    "Meal times: lunch 14:00–16:00, dinner from 20:30. Restaurants are often closed between meals.",
    "Free tapas: in Granada, every drink you order comes with a small free tapa.",
    "Tipping: not expected. Rounding up or leaving €1–2 per person is generous.",
    "Taxis: hail a green-light taxi or find a taxi rank; show the driver the address card in this app."
  ]
};
