// Food & drink glossary. lamb: true = contains lamb/goat → avoid.
const FOOD = {
  // ── Granada & Andalusia dishes ──
  "habas-jamon": { kind: "dish", es: "Habas con jamón", en: "Broad beans with cured ham", vi: "Đậu tằm xào giăm bông", desc: "Granada's signature dish: tender broad beans sautéed with diced jamón." },
  "remojon": { kind: "dish", es: "Remojón granadino", en: "Orange & salt-cod salad", vi: "Salad cam với cá tuyết muối", desc: "A winter salad of orange, salt cod, olives, onion and olive oil — perfect in December." },
  "berenjenas-miel": { kind: "dish", es: "Berenjenas fritas con miel de caña", en: "Fried aubergine with cane honey", vi: "Cà tím chiên rưới mật mía", desc: "Crispy aubergine sticks drizzled with dark sugar-cane honey. Sweet-salty, very Andalusian." },
  "salmorejo": { kind: "dish", es: "Salmorejo", en: "Cold thick tomato soup", vi: "Súp cà chua lạnh đặc", desc: "Thick tomato-bread-garlic cream topped with egg and ham. Served cold." },
  "pescaito": { kind: "dish", es: "Pescaíto frito", en: "Mixed fried fish", vi: "Cá nhỏ chiên giòn", desc: "Lightly floured and fried small fish, squid and prawns. Squeeze lemon on top." },
  "boquerones": { kind: "dish", es: "Boquerones (fritos o en vinagre)", en: "Anchovies (fried or marinated)", vi: "Cá cơm (chiên hoặc ngâm giấm)", desc: "Fried crispy, or fresh anchovies marinated in vinegar, garlic and parsley." },
  "espetos": { kind: "dish", es: "Espetos de sardinas", en: "Sardine skewers grilled on the beach", vi: "Cá mòi xiên nướng bên bờ biển", desc: "Sardines on a stick, grilled over a wood fire in an old boat on the sand. A coast classic." },
  "gambas-pilpil": { kind: "dish", es: "Gambas al pil-pil", en: "Sizzling garlic prawns", vi: "Tôm xào tỏi ớt dầu ô liu", desc: "Prawns bubbling in olive oil with garlic and a little chilli. Dip bread in the oil." },
  "croquetas": { kind: "dish", es: "Croquetas", en: "Croquettes", vi: "Bánh croquette chiên", desc: "Creamy béchamel croquettes, usually with ham (jamón), chicken (pollo) or cod (bacalao)." },
  "tortilla": { kind: "dish", es: "Tortilla de patatas", en: "Spanish potato omelette", vi: "Trứng tráng khoai tây", desc: "Thick omelette with potato and often onion. Safe, simple, everywhere." },
  "jamon-iberico": { kind: "dish", es: "Jamón ibérico", en: "Iberian cured ham", vi: "Đùi heo muối Iberia", desc: "Cured ham from black Iberian pigs, sliced thin. 'De bellota' = acorn-fed, the best." },
  "jamon-trevelez": { kind: "dish", es: "Jamón de Trevélez", en: "Trevélez mountain-cured ham", vi: "Giăm bông Trevélez (vùng núi Alpujarra)", desc: "Ham cured in the cold, dry air of Spain's highest village, in the Alpujarra." },
  "plato-alpujarreno": { kind: "dish", es: "Plato alpujarreño", en: "Alpujarra mountain platter", vi: "Đĩa đặc sản Alpujarra", desc: "Fried potatoes and peppers, fried egg, chorizo, black pudding (morcilla) and ham. Hearty — share it." },
  "migas": { kind: "dish", es: "Migas", en: "Fried breadcrumbs with garlic & pork", vi: "Vụn bánh mì xào tỏi và thịt heo", desc: "Shepherds' dish of fried bread or semolina crumbs with garlic, chorizo or pork, sometimes grapes." },
  "pipirrana": { kind: "dish", es: "Pipirrana", en: "Jaén tomato-pepper salad", vi: "Salad cà chua ớt chuông kiểu Jaén", desc: "Chopped tomato, green pepper, onion and lots of olive oil, often with tuna or egg." },
  "paella": { kind: "dish", es: "Paella", en: "Saffron rice pan", vi: "Cơm chảo paella", desc: "Saffron rice pan with seafood (de marisco) or mixed (mixta). Usually for 2+ people and takes 20–30 minutes." },
  "tostada": { kind: "dish", es: "Tostada con tomate y aceite", en: "Toast with grated tomato & olive oil", vi: "Bánh mì nướng với cà chua và dầu ô liu", desc: "The Andalusian breakfast. Add jamón for a treat." },
  "chirimoya": { kind: "dish", es: "Chirimoya", en: "Custard apple (cherimoya)", vi: "Quả na Tây Ban Nha", desc: "Grown on the Granada coast and in season in December. It tastes like a creamier Vietnamese na." },

  // ── La Mancha & Madrid ──
  "pisto": { kind: "dish", es: "Pisto manchego", en: "La Mancha vegetable stew", vi: "Rau củ hầm kiểu La Mancha", desc: "Slow-cooked tomato, peppers, courgette and onion, often topped with a fried egg." },
  "queso-manchego": { kind: "dish", es: "Queso manchego", en: "Manchego cheese", vi: "Phô mai Manchego", desc: "Firm sheep's-milk cheese from La Mancha. (Sheep's milk, not lamb meat.)" },
  "duelos": { kind: "dish", es: "Duelos y quebrantos", en: "Scrambled eggs with chorizo & bacon", vi: "Trứng bác với xúc xích chorizo và thịt ba chỉ", desc: "Mentioned in the first chapter of Don Quixote — Saturday food in La Mancha." },
  "bocadillo-calamares": { kind: "dish", es: "Bocadillo de calamares", en: "Fried squid sandwich", vi: "Bánh mì kẹp mực chiên", desc: "Madrid's most iconic snack: crispy squid rings in a baguette." },
  "cocido": { kind: "dish", es: "Cocido madrileño", en: "Madrid chickpea stew", vi: "Món hầm đậu gà kiểu Madrid", desc: "Chickpeas, vegetables, beef, chicken and pork, served soup first then meat. No lamb." },

  // ── Moroccan (Calle Calderería) ──
  "pastela": { kind: "dish", es: "Pastela (pastilla)", en: "Sweet-savoury chicken pie", vi: "Bánh nướng nhân gà kiểu Maroc", desc: "Flaky pastry with spiced chicken and almonds, dusted with sugar and cinnamon." },
  "tajine-pollo": { kind: "dish", es: "Tajín de pollo", en: "Chicken tajine", vi: "Gà hầm nồi tajine", desc: "Chicken slow-cooked with lemon and olives or with prunes. Check it says pollo (chicken), not cordero." },
  "cuscus": { kind: "dish", es: "Cuscús de pollo o de verduras", en: "Chicken or vegetable couscous", vi: "Couscous gà hoặc rau", desc: "Steamed semolina with stewed vegetables. Ask for chicken or vegetable — the default is often lamb." },

  // ── Sweets ──
  "churros": { kind: "sweet", es: "Churros con chocolate", en: "Churros with hot chocolate", vi: "Bánh churros chấm sô-cô-la nóng", desc: "Fried dough sticks dipped in thick hot chocolate. 'Porras' are the fatter version." },
  "piononos": { kind: "sweet", es: "Piononos de Santa Fe", en: "Piononos (Granada's little cake)", vi: "Bánh pionono (đặc sản Granada)", desc: "Tiny syrup-soaked rolled sponge topped with toasted cream. Invented at Casa Ysla in Santa Fe in 1897." },
  "turron": { kind: "sweet", es: "Turrón", en: "Christmas nougat", vi: "Kẹo nougat Giáng sinh", desc: "Almond nougat, either hard (de Alicante) or soft (de Jijona). It's everywhere in December." },
  "polvorones": { kind: "sweet", es: "Polvorones y mantecados", en: "Crumbly Christmas shortbread", vi: "Bánh quy bơ mềm xốp Giáng sinh", desc: "Christmas almond shortbread that melts in your mouth. Squeeze it inside the wrapper before opening." },

  // ── Drinks ──
  "cana": { kind: "drink", es: "Una caña", en: "A small draught beer", vi: "Một ly bia tươi nhỏ", desc: "The standard order. In Granada every drink comes with a free tapa." },
  "alhambra-beer": { kind: "drink", es: "Cerveza Alhambra (Reserva 1925)", en: "Alhambra beer — Granada's own", vi: "Bia Alhambra — bia của Granada", desc: "Brewed in Granada since 1925. Try the 'Reserva 1925' in the green bottle." },
  "tinto-verano": { kind: "drink", es: "Tinto de verano", en: "Red wine with lemon soda", vi: "Rượu vang đỏ pha soda chanh", desc: "Light and refreshing, popular with locals. Ask for 'con limón'." },
  "vermut": { kind: "drink", es: "Vermut de grifo", en: "Draught vermouth", vi: "Rượu vermouth rót vòi", desc: "Sweet red vermouth with ice and an orange slice — the classic midday aperitivo." },
  "vino-granada": { kind: "drink", es: "Vino de Granada", en: "Granada wine", vi: "Rượu vang Granada", desc: "Ask for 'un vino de aquí' (a local wine). Granada has its own wine region." },
  "vino-costa": { kind: "drink", es: "Vino de la Contraviesa (vino costa)", en: "Alpujarra country wine", vi: "Rượu vang quê vùng Alpujarra", desc: "Rustic, rosé-coloured homemade-style wine from the Alpujarra hills." },
  "vino-mancha": { kind: "drink", es: "Vino de La Mancha / Valdepeñas", en: "La Mancha red wine", vi: "Rượu vang đỏ La Mancha", desc: "Easy-drinking reds from Spain's largest wine region (but you're driving!)." },
  "vino-malaga": { kind: "drink", es: "Vino dulce de Málaga", en: "Sweet Málaga wine", vi: "Rượu vang ngọt Málaga", desc: "Raisin-sweet dessert wine. It's served from the barrel at El Pimpi." },
  "cafe-con-leche": { kind: "drink", es: "Café con leche", en: "Coffee with hot milk", vi: "Cà phê sữa nóng", desc: "Like a latte. 'Un cortado' = small espresso with a dash of milk; 'un solo' = espresso." },
  "chocolate": { kind: "drink", es: "Chocolate caliente", en: "Thick hot chocolate", vi: "Sô-cô-la nóng đặc", desc: "Spanish hot chocolate is thick enough to dip churros in." },
  "te-moruno": { kind: "drink", es: "Té moruno (té con hierbabuena)", en: "Moroccan mint tea", vi: "Trà bạc hà kiểu Maroc", desc: "Green tea with fresh mint, poured from high. Ask 'con poco azúcar' (less sugar)." },
  "mosto": { kind: "drink", es: "Mosto", en: "Non-alcoholic white grape juice", vi: "Nước nho ép (không cồn)", desc: "What locals order when they don't drink alcohol. It still comes with the free tapa." },
  "manzanilla-tea": { kind: "drink", es: "Una manzanilla (infusión)", en: "Chamomile tea", vi: "Trà hoa cúc", desc: "Careful: 'manzanilla' alone can also mean a dry sherry! Say 'infusión de manzanilla' for tea." },
  "zumo": { kind: "drink", es: "Zumo de naranja natural", en: "Fresh orange juice", vi: "Nước cam vắt tươi", desc: "Freshly squeezed Andalusian oranges at breakfast." }
};

// Dishes that contain lamb/goat — avoid.
const AVOID = [
  { es: "Cordero", en: "Lamb", vi: "Thịt cừu" },
  { es: "Choto / Cabrito (al ajillo)", en: "Goat kid (often in garlic) — tastes similar to lamb", vi: "Thịt dê non" },
  { es: "Tortilla del Sacromonte", en: "Sacromonte omelette — traditionally made with lamb brains & offal", vi: "Trứng tráng Sacromonte (có óc và nội tạng cừu)" },
  { es: "Caldereta", en: "Stew — often lamb or goat", vi: "Món hầm (thường là cừu hoặc dê)" },
  { es: "Pinchitos / Pinchos morunos", en: "Spiced skewers — can be pork, chicken or lamb: ask", vi: "Thịt xiên tẩm gia vị (hỏi trước)" },
  { es: "Tajín / Cuscús de cordero", en: "Lamb tajine / lamb couscous", vi: "Cừu hầm tajine / couscous cừu" },
  { es: "Kefta / Kofta", en: "Spiced meatballs — often lamb or beef-lamb mix", vi: "Thịt viên (thường có thịt cừu)" },
  { es: "Chuletillas / Paletilla", en: "Little chops / shoulder — usually lamb", vi: "Sườn nhỏ / vai (thường là cừu)" },
  { es: "Cordero segureño", en: "Segura lamb (common around Guadix & Jaén)", vi: "Cừu Segureño (vùng Guadix, Jaén)" }
];

const SOUVENIRS = [
  { name: "Fajalauza ceramics", vi: "Gốm Fajalauza", where: "Cerámica Fajalauza & Albayzín Cerámica (Albaicín), El Corralón; cheaper copies in the Alcaicería", note: "Granada's own pottery: white glaze with green and blue, usually a pomegranate design." },
  { name: "Taracea (inlaid wood boxes)", vi: "Hộp gỗ khảm Taracea", where: "Laguna Taracea (Calle Real de la Alhambra 30), Artesanías González", note: "A Nasrid technique of inlaying wood, bone and mother-of-pearl into star patterns." },
  { name: "Pomegranate (granada) gifts", vi: "Quà hình quả lựu", where: "Tienda de la Alhambra (Calle Reyes Católicos), Artesanías Medina (Bib-Rambla)", note: "Granada means 'pomegranate', and you'll see it on everything from tiles to bollards." },
  { name: "Piononos from Casa Ysla", vi: "Bánh pionono Casa Ysla", where: "Casa Ysla, Av. de la Constitución, Granada", note: "A box of six travels for a day or two. Buy them near the end of the stay." },
  { name: "Jarapas (woven rugs)", vi: "Thảm dệt Jarapa", where: "Pampaneira (Alpujarra)", note: "Colourful rag-weave rugs and blankets made on traditional looms." },
  { name: "Olive oil from Jaén", vi: "Dầu ô liu Jaén", where: "Parador de Jaén area, El Corte Inglés Club del Gourmet (Puerta Real), La Oliva, Mercadona for cheap tins", note: "Extra-virgin (AOVE), Picual variety. Tins pack best in checked bags." },
  { name: "La Mancha saffron", vi: "Nghệ tây (saffron) La Mancha", where: "Consuegra, Puerto Lápice, Madrid", note: "Look for 'D.O.P. Azafrán de La Mancha'. Light, small and a precious gift." },
  { name: "Turrón & polvorones", vi: "Kẹo turrón & bánh polvorón", where: "Casa Mira (Madrid), any supermarket", note: "Christmas sweets that are easy to pack. Supermarkets (Mercadona, El Corte Inglés) are cheap." },
  { name: "Moroccan lamps, slippers & spices", vi: "Đèn lồng, dép da, gia vị Maroc", where: "Calle Calderería", note: "Fun, colourful and cheap. Compare a few shops first." },
  { name: "Flamenco fans & castanets", vi: "Quạt flamenco & lục lạc castanet", where: "Sacromonte, Alcaicería", note: "Hand-painted fans make good small gifts." },
  { name: "Espadrilles (alpargatas)", vi: "Giày cói Espadrille", where: "Casa Hernanz, Calle Toledo, Madrid", note: "Traditional rope-soled shoes from a historic Madrid shop." },
  { name: "Christmas lottery ticket", vi: "Vé số Giáng sinh", where: "Lottery kiosks; Doña Manolita (Madrid)", note: "'El Gordo' (the fat one) is drawn on Dec 22. Buy a 'décimo' (tenth of a ticket) as a fun keepsake." }
];

const CUSTOMS_NOTE = "Before packing: the US does not allow Spanish ham, chorizo or other meat in luggage, even vacuum-packed. Hard cheese, olive oil, saffron, turrón and wine are generally fine (declare food). Ba Mẹ should check the rules for their own destination too.";

const PHRASES = [
  { group: "Basics", es: "Hola / Buenos días", say: "OH-lah / BWEH-nohs DEE-ahs", en: "Hello / Good morning", vi: "Xin chào / Chào buổi sáng" },
  { group: "Basics", es: "Gracias", say: "GRAH-thyahs", en: "Thank you", vi: "Cảm ơn" },
  { group: "Basics", es: "Por favor", say: "por fah-VOR", en: "Please", vi: "Làm ơn" },
  { group: "Basics", es: "Perdón / Disculpe", say: "pair-DOHN / dees-KOOL-peh", en: "Sorry / Excuse me", vi: "Xin lỗi" },
  { group: "Basics", es: "No hablo español", say: "noh AH-bloh es-pah-NYOL", en: "I don't speak Spanish", vi: "Tôi không nói tiếng Tây Ban Nha" },
  { group: "Basics", es: "¿Habla inglés?", say: "AH-blah een-GLEHS", en: "Do you speak English?", vi: "Bạn có nói tiếng Anh không?" },
  { group: "Restaurant", es: "Una mesa para cuatro, por favor", say: "OO-nah MEH-sah PAH-rah KWAH-troh", en: "A table for four, please", vi: "Cho một bàn bốn người" },
  { group: "Restaurant", es: "No como cordero", say: "noh KOH-moh kor-DEH-roh", en: "I don't eat lamb", vi: "Tôi không ăn thịt cừu" },
  { group: "Restaurant", es: "¿Lleva cordero?", say: "YEH-vah kor-DEH-roh", en: "Does it have lamb in it?", vi: "Món này có thịt cừu không?" },
  { group: "Restaurant", es: "¿Qué me recomienda?", say: "keh meh reh-koh-MYEN-dah", en: "What do you recommend?", vi: "Bạn gợi ý món gì?" },
  { group: "Restaurant", es: "Para compartir", say: "PAH-rah kom-par-TEER", en: "To share", vi: "Để ăn chung" },
  { group: "Restaurant", es: "Agua sin gas / con gas", say: "AH-gwah seen gahs / kon gahs", en: "Still water / sparkling water", vi: "Nước lọc / nước có ga" },
  { group: "Restaurant", es: "La cuenta, por favor", say: "lah KWEN-tah por fah-VOR", en: "The bill, please", vi: "Cho xin hóa đơn" },
  { group: "Restaurant", es: "¿Puedo pagar con tarjeta?", say: "PWEH-doh pah-GAR kon tar-HEH-tah", en: "Can I pay by card?", vi: "Tôi trả bằng thẻ được không?" },
  { group: "Restaurant", es: "¡Está buenísimo!", say: "es-TAH bweh-NEE-see-moh", en: "It's delicious!", vi: "Ngon quá!" },
  { group: "Getting around", es: "Lléveme a esta dirección, por favor", say: "YEH-veh-meh ah ES-tah dee-rek-THYOHN", en: "Take me to this address, please", vi: "Làm ơn chở tôi đến địa chỉ này" },
  { group: "Getting around", es: "¿Dónde está el baño?", say: "DOHN-deh es-TAH el BAH-nyoh", en: "Where is the toilet?", vi: "Nhà vệ sinh ở đâu?" },
  { group: "Getting around", es: "¿Cuánto cuesta?", say: "KWAHN-toh KWES-tah", en: "How much is it?", vi: "Cái này bao nhiêu tiền?" },
  { group: "Getting around", es: "Más despacio, por favor", say: "mahs des-PAH-thyoh", en: "Slower, please", vi: "Làm ơn nói chậm lại" },
  { group: "Getting around", es: "Mis padres caminan despacio", say: "mees PAH-dres kah-MEE-nahn des-PAH-thyoh", en: "My parents walk slowly", vi: "Bố mẹ tôi đi chậm" },
  { group: "Help", es: "¡Ayuda!", say: "ah-YOO-dah", en: "Help!", vi: "Cứu với!" },
  { group: "Help", es: "¿Dónde hay una farmacia?", say: "DOHN-deh eye OO-nah far-MAH-thyah", en: "Where is a pharmacy?", vi: "Hiệu thuốc ở đâu?" },
  { group: "Help", es: "Necesito un médico", say: "neh-theh-SEE-toh oon MEH-dee-koh", en: "I need a doctor", vi: "Tôi cần bác sĩ" }
];
