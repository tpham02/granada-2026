// Named shops: groceries, convenience, souvenirs, sweets & food gifts.
// `near` links a shop to places, so it shows in that place's sheet.
// Hours come from travel guides and store listings; they change, so check Maps.
const SHOP_GROUPS = [
  ["grocery", "🛒 Supermarkets near the Airbnb"],
  ["convenience", "🏪 Small shops, late & holidays"],
  ["souvenir", "🎁 Souvenirs & crafts — Granada"],
  ["sweets", "🍰 Sweets & food gifts — Granada"],
  ["madrid", "🇪🇸 Madrid shops"],
  ["road", "🚗 On the road"]
];

const SHOP_TIP = "Sun 6 Dec and Tue 8 Dec are public holidays: most supermarkets close. Stock up on Sat 5 (after check-in) and Mon 7. Small 'Alimentación' shops and some convenience stores stay open.";

const SHOPS = [
  /* ── Groceries (Realejo / Puerta Real) ── */
  { group: "grocery", name: "Mercadona", vi: "Siêu thị Mercadona", addr: "Calle Acera del Darro, 98", q: "Mercadona, Calle Acera del Darro 98, Granada",
    what: "Spain's biggest supermarket chain: cheap fruit, bread, ham, cheese, olive oil, wine, water, milk. Good for breakfast supplies.", hours: "Mon–Sat about 09:00–21:30; closed Sundays & holidays", near: ["jardines-salon"] },
  { group: "grocery", name: "El Corte Inglés (supermarket & Club del Gourmet)", vi: "Siêu thị trong trung tâm thương mại El Corte Inglés", addr: "Carrera del Genil 20–22, by Puerta Real", q: "El Corte Inglés, Carrera del Genil, Granada",
    what: "Department store with a supermarket (ready-made food, fruit, bakery) and a gourmet corner for gift-boxed olive oil, saffron and turrón. Also has toilets and a café.", hours: "Mon–Sat about 10:00–22:00; Sundays/holidays usually closed — check", near: ["jardines-salon", "campo-principe"] },
  { group: "grocery", name: "Carrefour Express", vi: "Cửa hàng tiện lợi Carrefour Express", addr: "Calle Nueva San Antón, 16", q: "Carrefour Express, Calle Nueva San Antón 16, Granada",
    what: "Small supermarket with long hours: drinks, snacks, milk, fruit, basics.", hours: "Long hours; check holiday opening", near: [] },
  { group: "grocery", name: "Mercado de San Agustín", vi: "Chợ San Agustín", addr: "Calle Cristo de San Agustín, next to the Cathedral", q: "Mercado de San Agustín, Granada",
    what: "Indoor market: fresh fruit (try chirimoyas), olives, cheese, ham, fish. Charcutería Antigua Alacena inside sells cheese and ham.", hours: "Mornings are best; closed Sundays", near: ["mercado-san-agustin", "catedral", "capilla-real"] },
  { group: "grocery", name: "Jamonerías Casa Diego", vi: "Cửa hàng giăm bông Casa Diego", addr: "Realejo (near the Airbnb)", q: "Jamonería Casa Diego, Realejo, Granada",
    what: "Neighbourhood deli: cheeses, ham, ready-made food, wine, beer, jams and olive oil.", hours: "Shop hours; closed Sundays", near: ["campo-principe", "cuarto-real"] },
  { group: "grocery", name: "Ecotienda Umbela", vi: "Cửa hàng hữu cơ Umbela", addr: "Realejo", q: "Ecotienda Umbela, Granada",
    what: "Small family-run organic shop: fruit, vegetables, bread, natural products.", hours: "Shop hours", near: ["campo-principe"] },

  /* ── Convenience ── */
  { group: "convenience", name: "\"Alimentación\" corner shops", vi: "Tiệm tạp hóa nhỏ “Alimentación”", addr: "On most streets in the Realejo and centre", q: "alimentación, Realejo, Granada",
    what: "Tiny grocery shops, often open late and on Sundays and holidays: water, milk, bread, fruit, snacks, beer. Prices are a little higher.", hours: "Often until 22:00 or later, every day", near: [] },
  { group: "convenience", name: "Farmacia (pharmacy)", vi: "Nhà thuốc (tìm biển chữ thập xanh)", addr: "Look for the green cross", q: "farmacia, Realejo, Granada",
    what: "For headaches, plasters, stomach medicine. Pharmacists give good advice. At night and on holidays, one pharmacy per area stays open ('farmacia de guardia'); the address is posted on every pharmacy door.", hours: "Usually 09:30–14:00 & 17:00–20:30", near: [] },

  /* ── Souvenirs & crafts ── */
  { group: "souvenir", name: "Laguna Taracea", vi: "Xưởng gỗ khảm Laguna Taracea", addr: "Calle Real de la Alhambra, 30 (inside the Alhambra grounds)", q: "Laguna Taracea, Calle Real de la Alhambra, Granada",
    what: "Family workshop making inlaid-wood boxes, chess boards and trays since 1877. Real handmade taracea; you can sometimes watch them work.", hours: "Daytime; on the free south side of the Alhambra", near: ["alhambra", "puerta-justicia"] },
  { group: "souvenir", name: "Artesanías González", vi: "Đồ gỗ khảm Artesanías González", addr: "Near the Alhambra (on the way up)", q: "Artesanías González, Granada",
    what: "Handmade taracea chess boards, boxes and coasters.", hours: "Shop hours", near: ["alhambra", "plaza-nueva"] },
  { group: "souvenir", name: "Tienda de la Alhambra (official shop)", vi: "Cửa hàng chính thức của Alhambra", addr: "Calle Reyes Católicos (in town) and inside the Alhambra", q: "Tienda Librería de la Alhambra, Calle Reyes Católicos, Granada",
    what: "Books (some in English), tiles, pomegranate gifts, scarves and replicas of Nasrid designs. For big items, read the shipping terms first.", hours: "Shop hours", near: ["capilla-real", "plaza-nueva", "alhambra"] },
  { group: "souvenir", name: "Cerámica Fajalauza (factory shop)", vi: "Xưởng gốm Fajalauza", addr: "Calle Fajalauza 2 / Carretera de Murcia, top of the Albaicín", q: "Cerámica Fajalauza, Granada",
    what: "The historic workshop that gave Granada's green-and-blue pottery its name. Taxi there — it's high up.", hours: "Workshop hours — check", near: ["mirador-san-nicolas"] },
  { group: "souvenir", name: "Albayzín Cerámica · El Corralón", vi: "Gốm Fajalauza ở Albaicín", addr: "Albaicín", q: "Albayzín Cerámica, Granada",
    what: "Two shops that specialise in Fajalauza ceramics: plates, bowls, tiles.", hours: "Shop hours", near: ["mirador-san-nicolas", "plaza-larga"] },
  { group: "souvenir", name: "El Zoco Nazarí", vi: "Đèn lồng & đồ trang trí El Zoco Nazarí", addr: "Alcaicería (by the Cathedral)", q: "El Zoco Nazarí, Alcaicería, Granada",
    what: "Moroccan-style lamps and home décor.", hours: "Shop hours", near: ["alcaiceria"] },
  { group: "souvenir", name: "Artesanía Alféizar", vi: "Đồ thủ công Alféizar", addr: "Alcaicería (by the Cathedral)", q: "Artesanía Alféizar, Granada",
    what: "Traditional pieces, many made by local artisans. Look for the 'Hecho en Granada' label: not everything sold as 'artesanal' is handmade.", hours: "Shop hours", near: ["alcaiceria"] },
  { group: "souvenir", name: "Artesanías Medina", vi: "Quà lưu niệm Artesanías Medina", addr: "Plaza Bib-Rambla", q: "Artesanías Medina, Plaza Bib-Rambla, Granada",
    what: "Easy one-stop souvenirs: fans, ceramics, magnets, T-shirts, postcards.", hours: "Shop hours", near: ["bib-rambla"] },
  { group: "souvenir", name: "Chambo Artesanía y Percusión", vi: "Đồ da & nhạc cụ Chambo", addr: "Albaicín", q: "Chambo Artesanía y Percusión, Granada",
    what: "Leather bags, wooden boxes, drums and other Granada crafts.", hours: "Shop hours", near: ["calderia", "plaza-larga"] },
  { group: "souvenir", name: "Hammam Al Ándalus shop", vi: "Mỹ phẩm dầu ô liu Hammam Al Ándalus", addr: "Near Plaza Nueva / Carrera del Darro", q: "Hammam Al Ándalus, Granada",
    what: "Olive-oil soaps and cosmetics from the Arab-baths spa: light, pretty gifts.", hours: "Daytime", near: ["plaza-nueva", "carrera-darro"] },
  { group: "souvenir", name: "Calle Calderería Nueva bazaars", vi: "Phố chợ Calderería", addr: "Calle Calderería Nueva (off Calle Elvira)", q: "Calle Calderería Nueva, Granada",
    what: "Lanterns, leather slippers (babuchas), spices and mint tea. Bazar Ayoub on nearby Calle Elvira has items for every budget.", hours: "Daytime & evening", near: ["calderia"] },

  /* ── Sweets & food gifts ── */
  { group: "sweets", name: "Casa Ysla (piononos)", vi: "Bánh pionono Casa Ysla", addr: "Avenida de la Constitución, 48", q: "Casa Ysla, Avenida de la Constitución 48, Granada",
    what: "The home of the pionono, Granada's little syrup-soaked cake with toasted cream. Boxes of 6 travel a day or two.", hours: "Usually daily — check", near: ["jardin-botanico", "san-jeronimo"] },
  { group: "sweets", name: "Pastelería López-Mezquita", vi: "Tiệm bánh López-Mezquita", addr: "Calle Reyes Católicos", q: "Pastelería López-Mezquita, Calle Reyes Católicos, Granada",
    what: "Historic pastry shop: piononos, pastela (sweet chicken pie), Christmas sweets. Has a café.", hours: "Usually daily — check", near: ["capilla-real", "jardin-botanico", "plaza-nueva"] },
  { group: "sweets", name: "Flor y Nata", vi: "Tiệm bánh Flor y Nata", addr: "Avenida de la Constitución", q: "Flor y Nata, Avenida de la Constitución, Granada",
    what: "Bakery & café near Casa Ysla; good for a merienda.", hours: "Usually daily — check", near: [] },
  { group: "sweets", name: "Convento de Santa Catalina de Zafra", vi: "Bánh do các nữ tu làm — tu viện Santa Catalina de Zafra", addr: "Carrera del Darro, 43", q: "Convento de Santa Catalina de Zafra, Carrera del Darro 43, Granada",
    what: "Cloistered nuns sell their own Christmas sweets (only November to Christmas — perfect timing). Ring the bell and buy through the revolving hatch, without seeing the nuns.", hours: "Mornings & late afternoons; varies", near: ["carrera-darro", "banuelo"] },
  { group: "sweets", name: "La Oliva", vi: "Cửa hàng dầu ô liu & rượu La Oliva", addr: "Centre (check Maps)", q: "La Oliva, Granada",
    what: "Gourmet shop with fine olive oils and Spanish wines; tastings in the evening. Ask for Jaén oil in tins.", hours: "Check hours", near: [] },

  /* ── Madrid ── */
  { group: "madrid", name: "Casa de Diego", vi: "Quạt & khăn choàng Casa de Diego", addr: "Puerta del Sol, 12", q: "Casa de Diego, Puerta del Sol 12, Madrid",
    what: "Handmade fans, Manila shawls, castanets and umbrellas, since 1823.", hours: "Mon–Sat 09:30–20:00", near: ["puerta-sol"] },
  { group: "madrid", name: "La Violeta", vi: "Kẹo hoa violet La Violeta", addr: "Plaza de Canalejas, 6", q: "La Violeta, Plaza de Canalejas 6, Madrid",
    what: "Tiny shop famous for Madrid's violet candies, in pretty boxes. A very light gift.", hours: "Mon–Sat", near: ["puerta-sol"] },
  { group: "madrid", name: "Casa Mira", vi: "Kẹo nougat turrón Casa Mira", addr: "Carrera de San Jerónimo", q: "Casa Mira, Carrera de San Jerónimo, Madrid",
    what: "Turrón (Christmas nougat), marzipan and polvorones since 1842. Expect a line in December.", hours: "Usually daily in December", near: ["puerta-sol"] },
  { group: "madrid", name: "La Melguiza", vi: "Nghệ tây La Melguiza", addr: "Calle de Santiago, 12", q: "La Melguiza, Calle de Santiago 12, Madrid",
    what: "Saffron specialists, plus honey, oils and jams. Near the Royal Palace.", hours: "Shop hours", near: ["palacio-real", "plaza-mayor"] },
  { group: "madrid", name: "Casa Hernanz", vi: "Giày cói espadrilles Casa Hernanz", addr: "Calle de Toledo, 18 (near Plaza Mayor)", q: "Casa Hernanz, Calle Toledo 18, Madrid",
    what: "Handmade espadrilles (alpargatas) in every colour.", hours: "Mon–Sat; often a queue", near: ["plaza-mayor"] },
  { group: "madrid", name: "Antigua Casa Talavera", vi: "Gốm Antigua Casa Talavera", addr: "Calle Isabel la Católica (near Plaza de España)", q: "Antigua Casa Talavera, Madrid",
    what: "Historic shop with hand-painted Spanish ceramics; the tiled front is worth a photo.", hours: "Mon–Sat", near: ["palacio-real"] },
  { group: "madrid", name: "El Riojano", vi: "Tiệm bánh El Riojano", addr: "Calle Mayor (near Sol)", q: "El Riojano, Calle Mayor, Madrid",
    what: "Old-world pastry shop and tea room; Christmas sweets and pretty boxes.", hours: "Usually daily — check", near: ["puerta-sol", "plaza-mayor"] },
  { group: "madrid", name: "Tienda Casa de la Panadería", vi: "Quà thủ công Madrid ở Plaza Mayor", addr: "Plaza Mayor (tourist office building)", q: "Casa de la Panadería, Plaza Mayor, Madrid",
    what: "Shop of souvenirs made by Madrid artisans, inside the painted building on Plaza Mayor.", hours: "Usually daily — check", near: ["plaza-mayor"] },

  /* ── Road ── */
  { group: "road", name: "Venta del Quijote shop", vi: "Cửa hàng ở quán Venta del Quijote", addr: "Puerto Lápice (A-4)", q: "Venta del Quijote, Puerto Lápice",
    what: "Manchego cheese, saffron, wine and Don Quixote souvenirs at the lunch stop.", hours: "With the restaurant", near: ["puerto-lapice"] }
];
