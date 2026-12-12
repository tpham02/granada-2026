// Places: Spanish name, English & Vietnamese names, Vietnamese history,
// nearby food (restaurants), things to try and things to buy.
// Restaurant details come from travel guides: always check hours on Maps.

const PLACES = {
  /* ───────────── ROAD: MADRID ⇄ GRANADA ───────────── */
  "mad-airport": {
    city: "madrid",
    es: "Aeropuerto Adolfo Suárez Madrid-Barajas",
    en: "Madrid-Barajas Airport",
    vi: "Sân bay Madrid-Barajas",
    q: "Aeropuerto Adolfo Suárez Madrid-Barajas",
    visit: "Check which terminal each flight uses (T1, T2, T4 are far apart — free shuttle bus between them). Car rental desks are in the arrivals halls.",
    history: "Sân bay Barajas mở cửa năm 1931, khi đó chỉ là một bãi cỏ nhỏ ở ngoại ô Madrid. Ngày nay đây là sân bay lớn nhất Tây Ban Nha. Năm 2014 sân bay được đặt theo tên Adolfo Suárez — vị thủ tướng đầu tiên được bầu cử dân chủ sau khi nhà độc tài Franco qua đời (1975), người có công đưa đất nước chuyển sang dân chủ.\n\nNhà ga T4 (khánh thành năm 2006) do kiến trúc sư Richard Rogers và Antonio Lamela thiết kế, nổi tiếng với trần nhà lượn sóng ốp tre và các cột thép đổi màu dần như cầu vồng.",
    eat: [],
    try: [],
    buy: ["Turrón (Christmas nougat) and olive oil in the duty-free shops if you forgot gifts"]
  },
  "puerto-lapice": {
    city: "road",
    es: "Puerto Lápice",
    en: "Puerto Lápice (Don Quixote village)",
    vi: "Làng Puerto Lápice (làng Don Quixote)",
    q: "Puerto Lápice, Ciudad Real",
    visit: "About 1 h 45 min south of Madrid, right off the A-4 highway. Walk around the small Plaza Mayor with its wooden balconies. Easy, flat, 30–60 minutes plus lunch.",
    history: "Puerto Lápice là một ngôi làng nhỏ ở vùng La Mancha — vùng đồng bằng khô cằn nơi nhà văn Miguel de Cervantes đặt bối cảnh cho tiểu thuyết “Don Quixote” (1605), một trong những tiểu thuyết nổi tiếng nhất thế giới. Cervantes nhắc tên Puerto Lápice trong truyện, và theo truyền thống, quán trọ (venta) nơi chàng hiệp sĩ hão huyền Don Quixote được “phong tước hiệp sĩ” nằm ở chính nơi này.\n\nNgày xưa làng là trạm dừng chân trên con đường từ Madrid xuống Andalucía. Quảng trường chính (Plaza Mayor) thế kỷ 17 với hành lang gỗ sơn màu nâu đỏ là kiểu kiến trúc đặc trưng của La Mancha.",
    eat: [
      { name: "Venta del Quijote", tapas: "none", q: "Venta del Quijote, Puerto Lápice", note: "Big Don Quixote-themed inn, a classic lunch stop on the Madrid–Andalusia drive. Busy with tour buses around 1–2 PM.", order: "pisto manchego, queso manchego, migas, duelos y quebrantos" }
    ],
    try: ["pisto", "queso-manchego", "migas", "duelos", "vino-mancha"],
    buy: ["Queso manchego (sheep's-milk cheese; vacuum-packed travels well)", "La Mancha saffron (azafrán de La Mancha)", "Little Don Quixote & Sancho Panza figurines"]
  },
  "banos-encina": {
    city: "road",
    es: "Castillo de Burgalimar (Baños de la Encina)",
    en: "Burgalimar Castle, Baños de la Encina",
    vi: "Lâu đài Burgalimar (Baños de la Encina)",
    q: "Castillo de Burgalimar, Plaza de Santa María 1, 23711 Baños de la Encina, Jaén",
    visit: "About 1 h 40 min north of Granada and about 10 minutes off the A-4. Plaza de Santa María 1, 23711 Baños de la Encina. Parking about 120 m away; the village streets are narrow and the castle is on a hill, so go slowly with Ba. Good for a 20-minute look from outside. The inside is by 45-minute guided tour only: Sat, Sun & holidays 10:30, 11:15, 12:00, 12:45 and 13:30, plus late afternoon (about €4.50, €3.50 over 65). Hours vary by source, so call 626 818 446.",
    history: "Burgalimar là một pháo đài Hồi giáo xây bằng đất nện màu vàng đỏ, với hàng tháp vuông bao quanh đỉnh đồi. Theo truyền thống, lâu đài được xây vào thế kỷ 10, thời các caliph Córdoba; một số nhà nghiên cứu cho rằng công trình có từ thế kỷ 12.\n\nNơi đây canh giữ con đường giữa Andalucía và vùng cao nguyên miền trung, nên hai phe Hồi giáo và Thiên Chúa giáo nhiều lần tranh giành. Đến thế kỷ 13, vua Fernando III của Castilla chiếm hẳn lâu đài. Từ trên đồi nhìn xuống là làng cổ Baños de la Encina và những rừng ô liu của tỉnh Jaén.",
    eat: [],
    try: [],
    buy: []
  },
  "consuegra": {
    city: "road",
    es: "Molinos de Consuegra",
    en: "Consuegra Windmills",
    vi: "Cối xay gió Consuegra",
    q: "Molinos de Consuegra",
    visit: "About 20 minutes off the A-4 near Madridejos (adds ~40 min round trip). You can drive right up the hill to the windmills. Windy and cold in December — bring a jacket.",
    history: "Trên ngọn đồi Calderico có 12 chiếc cối xay gió trắng, được xây từ thế kỷ 16 đến 19 để xay lúa mì, đứng cạnh lâu đài La Muela (thế kỷ 10, do người Hồi giáo xây, sau thuộc về Dòng Hiệp sĩ Thánh Gioan). Mỗi cối xay đều có tên riêng, ví dụ “Sancho” hay “Bolero”.\n\nNhững chiếc cối xay như thế này đã đi vào văn học qua cảnh nổi tiếng nhất của “Don Quixote”: chàng hiệp sĩ tưởng các cối xay gió là những gã khổng lồ và phi ngựa lao vào chiến đấu. Consuegra cũng là thủ phủ nghệ tây (saffron) của La Mancha — mỗi tháng 10 có lễ hội Hoa Nghệ Tây.",
    eat: [],
    try: ["queso-manchego", "pisto"],
    buy: ["La Mancha saffron — some windmills have small shops", "Queso manchego"]
  },
  "jaen-castle": {
    city: "road",
    es: "Castillo de Santa Catalina (Jaén)",
    en: "Saint Catherine's Castle, Jaén",
    vi: "Lâu đài Thánh Catalina (Jaén)",
    q: "Castillo de Santa Catalina, Jaén",
    visit: "About 1 hour north of Granada; 10–15 minutes' drive up from the highway to the top of the hill. Walk to the big white cross for the view over a sea of olive trees. The Parador hotel next door has a café.",
    history: "Lâu đài nằm trên đỉnh đồi cao nhìn xuống thành phố Jaén. Người Hồi giáo xây pháo đài đầu tiên tại đây; năm 1246 vua Fernando III của Castilla chiếm được Jaén, và vì sự kiện diễn ra quanh ngày lễ Thánh Catalina nên lâu đài mang tên bà. Sau đó các vua Thiên Chúa giáo xây lại và mở rộng thành pháo đài biên giới, đối mặt với vương quốc Hồi giáo Granada suốt hơn 200 năm.\n\nNăm 1965 nhà nước xây một khách sạn “Parador” theo kiểu lâu đài trung cổ ngay bên cạnh. Từ cây thánh giá trắng trên vách đá, bạn sẽ thấy hàng triệu cây ô liu — Jaén là vùng sản xuất dầu ô liu lớn nhất thế giới.",
    eat: [
      { name: "Parador de Jaén (café & restaurant)", tapas: "none", q: "Parador de Jaén", note: "Inside the castle-style hotel next to the ruins. Good for coffee and a toilet stop; the restaurant does Andalusian food with local olive oil.", order: "café con leche, pipirrana (Jaén salad), anything with local olive oil" }
    ],
    try: ["pipirrana"],
    buy: ["Jaén extra-virgin olive oil (AOVE), e.g. the Picual variety — tins are safest to pack"]
  },

  /* ───────────── MADRID ───────────── */
  "palacio-real": {
    city: "madrid",
    es: "Plaza de Oriente y Palacio Real",
    en: "East Square & Royal Palace",
    vi: "Quảng trường Oriente & Cung điện Hoàng gia Madrid",
    q: "Plaza de Oriente, Madrid",
    visit: "Flat, pleasant walk through the gardens and statues in front of the palace. Going inside the palace takes about 45 minutes. Oct–Mar: Mon–Sat 10:00–18:00, Sun 10:00–16:00; last entry one hour before closing. €18, €9 over 65. Entrance from Plaza de la Armería, by the cathedral. It can close for official events, so check tickets.patrimonionacional.es.",
    history: "Nơi đây từng là pháo đài Hồi giáo do tiểu vương Muhammad I của Córdoba xây vào thế kỷ 9 — chính là khởi nguồn của thành phố Madrid. Sau này pháo đài thành lâu đài của các vua Tây Ban Nha, nhưng bị cháy rụi vào đêm Giáng sinh năm 1734.\n\nVua Felipe V cho xây cung điện mới bằng đá (1738–1755). Với khoảng 3.400 phòng, đây là cung điện hoàng gia lớn nhất Tây Âu. Ngày nay vua Tây Ban Nha không sống ở đây mà chỉ dùng cho các nghi lễ quốc gia. Quảng trường Oriente phía trước có hàng tượng các vị vua cổ — ban đầu những bức tượng này được làm để đặt trên nóc cung điện.",
    eat: [
      { name: "Café de Oriente", tapas: "none", q: "Café de Oriente, Plaza de Oriente, Madrid", note: "Elegant old café facing the palace — nice for a hot drink.", order: "chocolate caliente, café con leche" }
    ],
    try: ["chocolate", "cafe-con-leche"],
    buy: []
  },
  "plaza-mayor": {
    city: "madrid",
    es: "Plaza Mayor (Mercado de Navidad)",
    en: "Main Square & Christmas Market",
    vi: "Quảng trường Thị chính & Chợ Giáng sinh",
    q: "Plaza Mayor, Madrid",
    visit: "Christmas market stalls fill the square in December (nativity figures, decorations, funny wigs). Open 27 Nov–31 Dec: Sun–Thu 10:00–21:00, Fri & Sat 10:00–22:00. Can be very crowded in the evening — keep bags in front.",
    history: "Quảng trường hình chữ nhật khép kín này được hoàn thành năm 1619 dưới thời vua Felipe III (tượng vua cưỡi ngựa ở giữa). Suốt nhiều thế kỷ, đây là “sân khấu” của Madrid: đấu bò, lễ đăng quang, lễ phong thánh, và cả những cuộc xử án của Tòa án Dị giáo. Quảng trường bị cháy ba lần; lần cháy năm 1790 khiến kiến trúc sư Juan de Villanueva phải xây lại thành dạng khép kín như ngày nay.\n\nChợ Giáng sinh ở đây có từ thế kỷ 19. Người Madrid đến mua tượng nhỏ để dựng hang đá Chúa Giáng sinh (belén) — truyền thống quan trọng hơn cả cây thông Noel ở Tây Ban Nha.",
    eat: [
      { name: "La Campana", tapas: "order", q: "La Campana, Calle Botoneras, Madrid", note: "Tiny bar just off the square, famous for the Madrid squid sandwich. Stand-up, quick, cheap.", order: "bocadillo de calamares, una caña" },
      { name: "Mercado de San Miguel", tapas: "order", q: "Mercado de San Miguel, Madrid", note: "Pretty 1916 iron-and-glass market 2 minutes away with tapas stalls. Touristy and pricey, but fun to graze.", order: "croquetas, jamón ibérico, oysters, vermut" }
    ],
    try: ["bocadillo-calamares", "croquetas", "jamon-iberico", "vermut"],
    buy: ["Nativity figurines (figuras de belén) from the Christmas market", "Christmas ornaments"]
  },
  "puerta-sol": {
    city: "madrid",
    es: "Puerta del Sol",
    en: "Gate of the Sun",
    vi: "Quảng trường Cổng Mặt Trời",
    q: "Puerta del Sol, Madrid",
    visit: "Huge Christmas tree and light displays in December. Find the 'Kilómetro Cero' plaque on the ground and the bear-and-tree statue.",
    history: "Thế kỷ 15, nơi đây là một cổng thành của Madrid, có lẽ được gọi là “Cổng Mặt Trời” vì quay về hướng đông, nơi mặt trời mọc. Ngày nay đây là trung tâm của Madrid và của cả Tây Ban Nha: tấm biển “Kilómetro Cero” trên mặt đất là điểm số 0 để đo khoảng cách của mọi con đường quốc lộ.\n\nĐêm giao thừa, cả nước xem truyền hình chiếc đồng hồ trên tòa nhà Real Casa de Correos: mỗi tiếng chuông lúc nửa đêm, mọi người ăn một quả nho — 12 quả nho cầu may cho 12 tháng. Bức tượng con gấu bên cây dâu (El Oso y el Madroño) là biểu tượng của Madrid.",
    eat: [
      { name: "Chocolatería San Ginés", tapas: "none", q: "Chocolatería San Ginés, Madrid", note: "Madrid's most famous churros since 1894, a few minutes' walk from Sol. Line moves fast.", order: "churros (or porras) con chocolate" },
      { name: "La Mallorquina", tapas: "none", q: "La Mallorquina, Puerta del Sol, Madrid", note: "Historic pastry shop right on the square.", order: "napolitana de crema, a little box of Christmas sweets" }
    ],
    try: ["churros", "turron", "polvorones"],
    buy: ["Turrón from Casa Mira (Carrera de San Jerónimo, since 1842)", "Espadrilles from Casa Hernanz (Calle Toledo, near Plaza Mayor)", "A Christmas lottery ticket (Lotería de Navidad, drawn Dec 22) — a very Spanish tradition"]
  },

  /* ───────────── GRANADA: CATHEDRAL QUARTER ───────────── */
  "capilla-real": {
    city: "granada",
    es: "Capilla Real de Granada",
    en: "Royal Chapel of Granada",
    vi: "Nhà nguyện Hoàng gia Granada",
    q: "Capilla Real de Granada",
    visit: "Go first — morning entry ends around 13:30 (then a lunch break). Ticket about €7, separate from the Cathedral. Free audio guide (~45 min): bring headphones. No backpacks inside.",
    history: "Sau khi chiếm được Granada — vương quốc Hồi giáo cuối cùng trên bán đảo Iberia — vào ngày 2/1/1492, Nữ hoàng Isabel I và vua Fernando II (được gọi là “hai vị Quân vương Công giáo”) muốn được chôn cất tại đây để đánh dấu chiến thắng. Cũng chính năm 1492 ấy, bà Isabel tài trợ cho Columbus đi tìm châu Mỹ.\n\nNhà nguyện được xây từ 1505 đến 1517 theo phong cách Gothic. Bên trong có mộ đá cẩm thạch trắng của Isabel và Fernando, bên cạnh là mộ con gái họ — nữ hoàng Juana “la Loca” (Juana Điên) — và chồng bà, Felipe “el Hermoso” (Felipe Đẹp trai). Dưới hầm mộ bạn có thể thấy những quan tài chì thật. Phòng bảo tàng trưng bày vương miện, quyền trượng của Isabel, thanh kiếm của Fernando và bộ sưu tập tranh của nữ hoàng.",
    eat: [
      { name: "Gran Café Bib-Rambla", tapas: "none", q: "Gran Café Bib-Rambla, Granada", note: "Old-style café on Plaza Bib-Rambla, 3 minutes away. The classic spot for churros.", order: "churros con chocolate, café con leche" },
      { name: "Mercado de San Agustín", tapas: "order", q: "Mercado de San Agustín, Granada", note: "Indoor market right beside the Cathedral with food stalls — good for a café break.", order: "coffee, a little seafood or ham" }
    ],
    try: ["churros", "piononos"],
    buy: []
  },
  "catedral": {
    city: "granada",
    es: "Catedral de Granada",
    en: "Granada Cathedral",
    vi: "Nhà thờ chính tòa Granada",
    q: "Catedral de Granada",
    visit: "Allow about 45–60 minutes; audio guide included. Huge, bright white interior — look up at the round main chapel.",
    history: "Sau năm 1492, người Công giáo quyết định xây nhà thờ lớn ngay trên nền Đại thánh đường Hồi giáo cũ của Granada. Công trình khởi công năm 1523 theo kiểu Gothic, nhưng kiến trúc sư Diego de Siloé đã đổi sang phong cách Phục Hưng — vì vậy đây là một trong những nhà thờ chính tòa Phục Hưng đầu tiên của Tây Ban Nha.\n\nViệc xây dựng kéo dài gần 200 năm (đến 1704). Mặt tiền chính do họa sĩ – kiến trúc sư Alonso Cano người Granada thiết kế năm 1667, bên trong còn nhiều tranh của ông. Tháp chuông chưa bao giờ được xây xong như thiết kế ban đầu — chỉ có một tháp và thấp hơn dự định.",
    eat: [
      { name: "Mercado de San Agustín", tapas: "order", q: "Mercado de San Agustín, Granada", note: "Right next to the Cathedral. Fresh-food stalls in the morning, gourmet counters for a light lunch.", order: "coffee, oysters or seafood tapas, jamón" },
      { name: "La Cueva de 1900", tapas: "free", q: "La Cueva de 1900, Calle Reyes Católicos, Granada", note: "Deli-bar a few minutes away; simple plates of ham, cheese and cured meats.", order: "tabla de jamón y queso, salmorejo" }
    ],
    try: ["jamon-iberico", "salmorejo"],
    buy: []
  },
  "madraza": {
    city: "granada",
    es: "Palacio de la Madraza",
    en: "The Madrasa (old Islamic university)",
    vi: "Trường học Hồi giáo Madraza",
    q: "Palacio de la Madraza, Granada",
    visit: "Directly opposite the Royal Chapel. Small — 15–20 minutes. Don't miss the colourful prayer room on the ground floor.",
    history: "Năm 1349, vua Yusuf I của vương triều Nasrid (triều đại Hồi giáo cuối cùng ở Tây Ban Nha, người xây cung điện Alhambra) lập ra Madraza — trường đại học công lập đầu tiên của Granada, nơi dạy luật Hồi giáo, toán học, thiên văn và y học.\n\nSau năm 1492, các vua Công giáo biến nơi đây thành Tòa thị chính; mặt tiền theo phong cách Baroque mà bạn thấy ngày nay được làm vào thế kỷ 18. Điều kỳ diệu là phòng cầu nguyện nhỏ với hốc mihrab chạm thạch cao nhiều màu từ thế kỷ 14 vẫn còn nguyên vẹn. Ngày nay tòa nhà thuộc Đại học Granada.",
    eat: [],
    try: [],
    buy: []
  },
  "san-jeronimo": {
    city: "granada",
    es: "Real Monasterio de San Jerónimo",
    en: "Royal Monastery of Saint Jerome",
    vi: "Tu viện Hoàng gia Thánh Jerome",
    q: "Real Monasterio de San Jerónimo, Granada",
    visit: "A quiet 10-minute walk from the Cathedral. Two cloisters with orange trees and a richly decorated church — about 30–45 minutes. Small ticket.",
    history: "Tu viện được hai vị Quân vương Công giáo thành lập, rồi chuyển về Granada vào năm 1504. Nhà thờ của tu viện là một trong những nhà thờ đầu tiên trên thế giới được xây từ đầu theo phong cách Phục Hưng.\n\nNơi đây là mộ phần của Gonzalo Fernández de Córdoba — vị tướng lừng danh được gọi là “Đại Tướng quân” (El Gran Capitán), người góp công lớn trong cuộc chiếm Granada. Chính vợ ông đã bỏ tiền xây nhà thờ, nên khắp nơi bạn sẽ thấy huy hiệu gia đình ông. Năm 1810, quân đội Napoleon chiếm tu viện làm doanh trại và lấy đá tháp chuông đi xây cầu. Đến nay các nữ tu dòng kín vẫn sống ở đây.",
    eat: [
      { name: "Mercado de San Agustín", tapas: "order", q: "Mercado de San Agustín, Granada", note: "About 5 minutes' walk back toward the Cathedral.", order: "coffee break" }
    ],
    try: [],
    buy: []
  },
  "mercado-san-agustin": {
    city: "granada",
    es: "Mercado de San Agustín",
    en: "Saint Augustine Market",
    vi: "Chợ San Agustín",
    q: "Mercado de San Agustín, Granada",
    visit: "Fresh-food stalls run Mon–Sat mornings (roughly 9:00–15:00); gourmet counters stay open longer. Carry some small euro notes — not every stall takes cards.",
    history: "Chợ mang tên tu viện dòng Augustine từng đứng ở vị trí này trong nhiều thế kỷ. Đây là chợ truyền thống của người dân khu trung tâm, nằm sát bên Nhà thờ chính tòa: buổi sáng người Granada đến mua cá, thịt, rau quả, ô liu.\n\nSau khi được cải tạo, chợ có thêm khu ẩm thực với hơn hai mươi quầy bán hải sản, thịt nguội, sushi và tapas — một nơi tiện lợi để nghỉ chân uống cà phê giữa buổi tham quan.",
    eat: [
      { name: "Charcutería Antigua Alacena (inside the market)", tapas: "order", q: "Mercado de San Agustín, Granada", note: "Cheese and ham counter that also serves tapas, a good place to sit and graze.", order: "a plate of jamón and manchego, a glass of wine" },
      { name: "Seafood counters (inside the market)", tapas: "order", q: "Mercado de San Agustín, Granada", note: "Pick the busiest counter. Seafood is the market's strong point.", order: "gambas, oysters, café con leche" }
    ],
    try: ["jamon-iberico", "gambas-pilpil"],
    buy: ["Olives, spices, local cheese and fruit for the Airbnb", "Chirimoyas (custard apples) — in season in December"]
  },
  "alcaiceria": {
    city: "granada",
    es: "Alcaicería",
    en: "The old silk market",
    vi: "Chợ lụa Alcaicería",
    q: "Alcaicería, Granada",
    visit: "A maze of narrow lanes beside the Cathedral, packed with souvenir shops. Prices vary — compare a few shops; polite bargaining is OK for bigger items.",
    history: "Tên “Alcaicería” bắt nguồn từ tiếng Ả Rập al-qaysariyya, nghĩa là “chợ của Hoàng đế”, vì ngày xưa quyền buôn bán lụa được hoàng đế Byzantine ban cho. Dưới thời vương triều Nasrid, đây là khu chợ lụa sầm uất bên cạnh Đại thánh đường Hồi giáo, với khoảng 200 cửa hàng; ban đêm các cổng chợ được khóa lại và có lính canh.\n\nLụa Granada khi ấy nổi tiếng khắp Địa Trung Hải. Năm 1843 một trận hỏa hoạn thiêu rụi khu chợ cũ, và khu chợ bạn thấy hôm nay được xây lại nhỏ hơn theo phong cách “Tân Moor” mô phỏng kiến trúc Hồi giáo.",
    eat: [
      { name: "Los Manueles", tapas: "free", q: "Los Manueles, Granada", note: "Classic Granada tavern near the Cathedral, known for croquettes and tortilla.", order: "croquetas, tortilla de patatas, habas con jamón" }
    ],
    try: ["croquetas", "habas-jamon"],
    buy: ["Taracea — wooden boxes with Nasrid-style inlay (wood, bone, mother-of-pearl)", "Fajalauza ceramics — white with green & blue, usually a pomegranate design", "Moroccan-style lamps, leather bags and slippers", "Spices and tea"]
  },
  "bib-rambla": {
    city: "granada",
    es: "Plaza Bib-Rambla",
    en: "Bib-Rambla Square (Gate of the Sand)",
    vi: "Quảng trường Bib-Rambla (Cổng Cát)",
    q: "Plaza Bib-Rambla, Granada",
    visit: "Granada's Christmas market is usually set up here in December. Flower stalls, cafés and the Fountain of the Giants in the middle.",
    history: "Tên quảng trường xuất phát từ tiếng Ả Rập Bab al-Ramla — “Cổng Cát” — vì ngày xưa cổng thành ở đây mở ra bãi cát bên bờ sông Darro. Thời Hồi giáo và sau đó, đây là quảng trường chính của thành phố: nơi diễn ra đấu thương trên lưng ngựa, đấu bò, lễ hội và chợ phiên.\n\nNăm 1499, Hồng y Cisneros cho đốt hàng nghìn cuốn sách tiếng Ả Rập tại đây — một sự kiện đau lòng đánh dấu việc ép người Hồi giáo cải đạo. Đài phun nước ở giữa có những bức tượng người khổng lồ đỡ tượng thần biển Neptune.",
    eat: [
      { name: "Gran Café Bib-Rambla", tapas: "none", q: "Gran Café Bib-Rambla, Granada", note: "The classic place for churros and hot chocolate, right on the square.", order: "churros con chocolate" },
      { name: "Los Manueles", tapas: "free", q: "Los Manueles, Granada", note: "Traditional tavern a couple of minutes away.", order: "croquetas, tortilla, berenjenas con miel" }
    ],
    try: ["churros", "berenjenas-miel", "croquetas"],
    buy: ["Christmas market stalls: decorations, sweets, nativity figures"]
  },
  "corral-carbon": {
    city: "granada",
    es: "Corral del Carbón",
    en: "The Coal Yard (14th-century merchants' inn)",
    vi: "Lữ quán Corral del Carbón (Sân Than)",
    q: "Corral del Carbón, Granada",
    visit: "Free, 10–15 minutes. About 5 minutes' walk from Bib-Rambla. Look up at the horseshoe gateway with its honeycomb (muqarnas) ceiling.",
    history: "Được xây vào thế kỷ 14 dưới thời vương triều Nasrid, đây là một lữ quán dành cho thương nhân (tiếng Ả Rập gọi là funduq): tầng dưới là kho chứa hàng và chuồng ngựa, các tầng trên là phòng ngủ cho thương nhân từ xa đến bán hàng ở chợ lụa. Đây là lữ quán thời Hồi giáo duy nhất còn nguyên vẹn ở Tây Ban Nha.\n\nSau năm 1492, nơi này từng là nhà hát kịch, rồi khu nhà ở, và đến thế kỷ 19 thì những người buôn than dùng làm kho chứa — vì vậy mới có tên “Sân Than”. Ngày nay đây là trung tâm văn hóa, thỉnh thoảng có hòa nhạc trong sân.",
    eat: [],
    try: [],
    buy: []
  },

  /* ───────────── GRANADA: NEAR THE AIRBNB ───────────── */
  "jardines-salon": {
    city: "granada",
    es: "Jardines del Salón y Paseo de la Bomba",
    en: "Salón Gardens & Bomba Promenade",
    vi: "Vườn Salón & Đường dạo Bomba",
    q: "Paseo del Salón, Granada",
    visit: "Flat riverside gardens with benches, 5–10 minutes' walk from the Airbnb. Perfect for a slow walk with Ba Mẹ.",
    history: "Hai con đường dạo song song chạy dọc bờ sông Genil, được làm từ thế kỷ 17–19, khi đó là nơi giới thượng lưu Granada đi dạo, gặp gỡ và khoe trang phục vào buổi chiều. Hàng cây tiêu huyền (platanus) cao lớn, các đài phun nước và tượng đá tạo nên một khung cảnh lãng mạn kiểu thế kỷ 19.\n\nĐến nay đây vẫn là nơi người dân đi bộ, cho trẻ con chơi và các cụ già ngồi trò chuyện trên ghế đá — một góc rất “đời thường” của Granada, khác hẳn những khu đông khách du lịch.",
    eat: [
      { name: "Kiosco Las Titas", tapas: "free", q: "Kiosco Las Titas, Paseo del Salón, Granada", note: "Classic café-kiosk with a terrace in the gardens.", order: "café con leche, a drink with a tapa" }
    ],
    try: ["cafe-con-leche"],
    buy: []
  },
  "santo-domingo": {
    city: "granada",
    es: "Iglesia de Santo Domingo",
    en: "Church of Santo Domingo (Realejo)",
    vi: "Nhà thờ Santo Domingo",
    q: "Iglesia de Santo Domingo, Plaza de Santo Domingo, Granada",
    visit: "The big church of the Realejo, 3 minutes' walk from the Cuarto Real. It opens only around mass times (weekdays about 9:00 and 20:00; Sundays & holidays usually 10:00, 12:00, 13:00, 20:00), so step in quietly just before or after a mass and stay at the back during a service. Free. Phone 958 227 331.",
    history: "Sau khi chiếm được Granada năm 1492, hai vị Quân vương Công giáo Isabel và Fernando lập tại đây một tu viện dòng Đa Minh, trong khu Realejo — nơi xưa kia là khu phố của người Do Thái. Nhà thờ được xây trong thế kỷ 16, pha trộn phong cách Gothic và Phục hưng.\n\nHãy nhìn mặt tiền: ba vòm cổng lớn có khắc biểu tượng “ách và bó tên” cùng chữ cái đầu tên của Isabel và Fernando. Bên trong có nhà nguyện Đức Mẹ Mân Côi (Virgen del Rosario) với gian thờ kiểu Baroque thế kỷ 18 trang trí rất lộng lẫy. Người Granada gọi đây là “nhà thờ chính tòa của khu Realejo”.",
    eat: [],
    try: [],
    buy: []
  },

  "casa-tiros": {
    city: "granada",
    es: "Casa de los Tiros",
    en: "House of the Shots (Granada history museum)",
    vi: "Bảo tàng Casa de los Tiros",
    q: "Museo Casa de los Tiros, Calle Pavaneras 19, Granada",
    visit: "Small museum of Granada's history in a 16th-century palace, 5 minutes' walk from Campo del Príncipe. About 30 minutes. Sundays & holidays usually 11:00–14:00; closed Mondays. Small fee or free for EU citizens. Phone 958 221 072.",
    history: "Dinh thự được xây đầu thế kỷ 16 cho dòng họ Granada Venegas, hậu duệ của một hoàng tử Hồi giáo thời Nasrid đã cải đạo và theo phe hai vị Quân vương Công giáo. Mặt tiền trông như một pháo đài nhỏ: trên đỉnh tường có những nòng súng hỏa mai bằng đá chĩa ra ngoài — vì vậy mới có tên “Casa de los Tiros” (Ngôi nhà của những phát súng). Hãy để ý năm bức tượng chiến binh bằng đá trên mặt tiền.\n\nBên trong là bảo tàng về lịch sử Granada thế kỷ 19–20: ảnh cũ, sách báo, đồ dùng của các nhà văn, và căn phòng “Cuadra Dorada” với trần gỗ chạm khắc dát vàng rất đẹp.",
    eat: [],
    try: [],
    buy: []
  },

  "centro-lorca": {
    city: "granada",
    es: "Centro Federico García Lorca",
    en: "Federico García Lorca Centre",
    vi: "Trung tâm Federico García Lorca",
    q: "Centro Federico García Lorca, Plaza de la Romanilla, Granada",
    visit: "Modern cultural centre beside the Cathedral that holds Lorca's archive, with exhibitions about the poet. Flat, indoors, lifts. Wednesdays listed as about 11:00–14:00 and 17:00–20:00; check what's on: 958 274 062.",
    history: "Federico García Lorca (1898–1936) là nhà thơ và nhà viết kịch nổi tiếng nhất của Tây Ban Nha thế kỷ 20, người Granada. Ông viết về tình yêu, cái chết và tâm hồn Andalucía, với thơ “Romancero gitano” và các vở kịch như “Đám cưới máu” và “Ngôi nhà của Bernarda Alba”. Năm 1936, khi nội chiến Tây Ban Nha vừa nổ ra, ông bị bắt và bị xử bắn gần Granada; đến nay vẫn chưa tìm thấy hài cốt.\n\nTrung tâm mang tên ông mở cửa năm 2015, lưu giữ kho tư liệu của gia đình Lorca: bản thảo, thư từ, tranh vẽ và ảnh. Buổi sáng đi thăm nhà mùa hè của ông, rồi đến đây là trọn một ngày về Lorca.",
    eat: [],
    try: [],
    buy: []
  },

  "parque-ciencias": {
    city: "granada",
    es: "Parque de las Ciencias y BioDomo",
    en: "Science Park & BioDomo",
    vi: "Công viên Khoa học & BioDomo",
    q: "Parque de las Ciencias, Avenida de la Ciencia, Granada",
    visit: "A big interactive science museum about 10 minutes by taxi from the Realejo. Mostly indoors and flat, with ramps, lifts and a café. Tue–Sat 10:00–19:00, Sun 10:00–15:00, closed Mon (holiday hours change, so check). Tickets about €10, €8 over 65; the BioDomo (tropical animals) costs extra, about €7 / €6. Pick two or three areas rather than trying to see it all. Phone 958 131 900.",
    history: "Parque de las Ciencias mở cửa năm 1995 và là một trong những bảo tàng được nhiều người đến thăm nhất Andalucía. Đây là bảo tàng khoa học tương tác: khách được tự tay chạm, thử và chơi với các thí nghiệm, nên rất hợp cho mọi lứa tuổi. Khu bảo tàng rộng hàng chục nghìn mét vuông, gồm nhiều tòa nhà, có cung thiên văn, khu về cơ thể con người, khu về Al-Andalus và khoa học thời Hồi giáo, cùng một tháp quan sát nhìn ra toàn thành phố và dãy Sierra Nevada.\n\nBioDomo khai trương năm 2016: một mái vòm kính lớn tái tạo ba hệ sinh thái nhiệt đới — rừng Amazon, đảo Madagascar và vùng biển Ấn Độ – Thái Bình Dương — với hàng trăm loài động vật và cây cối. Bên trong ấm áp quanh năm, rất dễ chịu vào ngày tháng Mười Hai lạnh.",
    eat: [],
    try: [],
    buy: []
  },
  "museo-arqueologico": {
    city: "granada",
    es: "Museo Arqueológico (Casa de Castril)",
    en: "Archaeological Museum (Casa de Castril)",
    vi: "Bảo tàng Khảo cổ (Casa de Castril)",
    q: "Museo Arqueológico de Granada, Carrera del Darro 41, Granada",
    visit: "On the Darro walk, opposite the church of San Pedro y San Pablo. A 16th-century palace with a quiet courtyard and two floors of finds (there are stairs; ask about the lift). About 30 minutes. Tue–Sat about 9:00–21:00, Sun 9:00–15:00, closed Mon. Free for EU citizens, about €1.50 for others. Phone 958 034 666.",
    history: "Casa de Castril là dinh thự của gia đình Hernando de Zafra — thư ký của hai vị Quân vương Công giáo — xây năm 1539. Mặt tiền đá theo phong cách Phục hưng chạm khắc rất tinh xảo; người Granada kể truyền thuyết về ô cửa sổ bị bịt kín với dòng chữ “Esperándola del cielo” (Chờ nàng từ trời cao), gắn với một mối tình bi thảm.\n\nBên trong là bảo tàng khảo cổ của tỉnh Granada: đồ đá thời tiền sử, tượng và đồ gốm La Mã, và nhiều hiện vật Hồi giáo thời Al-Andalus như bình gốm, đèn đồng và chữ khắc Ả Rập. Sân trong có hàng cột yên tĩnh, có ghế để nghỉ chân.",
    eat: [],
    try: [],
    buy: []
  },

  "cuarto-real": {
    city: "granada",
    es: "Cuarto Real de Santo Domingo",
    en: "Royal Quarters of Saint Dominic",
    vi: "Cung Cuarto Real Santo Domingo",
    q: "Cuarto Real de Santo Domingo, Granada",
    visit: "Small Nasrid palace hall with gardens in the Realejo, near the Airbnb. Usually free; opening hours are limited — check before going.",
    history: "Đây là một trong những công trình cung điện Nasrid cổ nhất còn tồn tại, xây vào thế kỷ 13 — còn sớm hơn phần lớn các cung điện ở Alhambra. Ngày xưa đây là một gian sảnh hình tháp nằm trong khu vườn nghỉ dưỡng của hoàng gia, ngay bên ngoài tường thành.\n\nSau năm 1492, hai vị Quân vương Công giáo tặng khu đất này cho tu viện dòng Đa Minh (Santo Domingo), nên mới có tên như hiện nay. Bên trong vẫn còn trần gỗ, gạch men nhiều màu và hoa văn thạch cao chạm khắc chữ Ả Rập tinh xảo — như một “Alhambra thu nhỏ” mà ít khách du lịch biết tới.",
    eat: [
      { name: "Taberna La Tana", tapas: "free", q: "Taberna La Tana, Placeta del Agua, Granada", note: "Cosy wine bar in the Realejo, a few minutes' walk. Great wine list and cold tapas.", order: "a glass of Granada wine, jamón, anchoas, tomato salad" }
    ],
    try: ["jamon-iberico", "vino-granada"],
    buy: []
  },
  "campo-principe": {
    city: "granada",
    es: "Campo del Príncipe (Realejo)",
    en: "The Prince's Field (Realejo quarter)",
    vi: "Quảng trường Campo del Príncipe (khu Realejo)",
    q: "Campo del Príncipe, Granada",
    visit: "Big, lively square in the Realejo lined with tapas bars and terraces. Close to the Airbnb — ideal for an easy dinner. Walk around and pick a busy bar.",
    history: "Khu Realejo xưa là khu Do Thái của Granada thời Hồi giáo (gọi là Garnata al-Yahud). Quảng trường Campo del Príncipe — “Cánh đồng của Hoàng tử” — được làm năm 1497 để tổ chức lễ mừng đám cưới của Hoàng tử Juan, con trai duy nhất của Isabel và Fernando, với công chúa Margarita nước Áo. Đáng buồn là hoàng tử qua đời chỉ vài tháng sau đó, khi mới 19 tuổi.\n\nỞ đầu quảng trường có tượng Chúa “Cristo de los Favores”. Theo truyền thống, vào 3 giờ chiều Thứ Sáu Tuần Thánh, người dân đến đây cầu ba điều ước. Ngày nay khu Realejo nổi tiếng với các quán tapas của người địa phương và tranh vẽ graffiti nghệ thuật trên tường.",
    eat: [
      { name: "Los Altramuces", tapas: "free", q: "Los Altramuces, Campo del Príncipe, Granada", note: "Family tapas bar right on the square, known for generous free tapas and traditional Andalusian dishes. Every drink brings a new tapa.", order: "una caña or tinto de verano + the free tapa; then raciones to share" },
      { name: "Trasgu", tapas: "free", q: "Trasgu, Campo del Príncipe, Granada", note: "Asturian (northern Spanish) bar on the square, liked for its ham croquettes.", order: "croquetas de jamón, a glass of cider (sidra)" },
      { name: "Taberna La Tana", tapas: "free", q: "Taberna La Tana, Placeta del Agua, Granada", note: "Small and popular — go early (around 20:00) for a seat.", order: "wine by the glass, jamón, cheese" },
      { name: "Carmela Restaurante", tapas: "order", q: "Carmela Restaurante, Calle Colcha, Granada", note: "Sit-down restaurant at the edge of the Realejo with a modern Andalusian menu.", order: "berenjenas con miel, croquetas, fish of the day" }
    ],
    try: ["habas-jamon", "berenjenas-miel", "remojon", "cana", "tinto-verano"],
    buy: []
  },

  /* ───────────── GRANADA: DARRO & ALBAICÍN ───────────── */
  "plaza-nueva": {
    city: "granada",
    es: "Plaza Nueva",
    en: "New Square",
    vi: "Quảng trường Mới",
    q: "Plaza Nueva, Granada",
    visit: "About 15 minutes' walk (or a short taxi) from the Airbnb. Starting point for the Darro walk and the Albaicín.",
    history: "Dù tên là “Quảng trường Mới”, đây lại là một trong những quảng trường lâu đời nhất Granada. Vào thế kỷ 16, người ta xây vòm che phủ dòng sông Darro để tạo ra khoảng đất rộng này — dòng sông vẫn chảy ngầm bên dưới chân bạn.\n\nTòa nhà đồ sộ ở một bên là Real Chancillería (Tòa án Hoàng gia, cuối thế kỷ 16), ngày nay là Tòa án Tối cao của vùng Andalucía. Ở cuối quảng trường là nhà thờ Santa Ana, được xây trên nền một nhà thờ Hồi giáo; tháp chuông của nó từng là tháp gọi cầu nguyện (minaret).",
    eat: [
      { name: "Bodegas Castañeda", tapas: "free", q: "Bodegas Castañeda, Calle Almireceros, Granada", note: "Old-school tapas bar with barrels and hanging hams, just off the square. Locals' favourite.", order: "vermut or a glass of wine, jamón, cheese, 'tabla' to share" },
      { name: "Los Diamantes", tapas: "free", q: "Bar Los Diamantes, Granada", note: "Famous for fried fish. The original is on Calle Navas; there's also a branch on Plaza Nueva.", order: "pescaíto frito, boquerones, calamares, gambas" }
    ],
    try: ["pescaito", "boquerones", "vermut", "alhambra-beer"],
    buy: []
  },
  "carrera-darro": {
    city: "granada",
    es: "Carrera del Darro",
    en: "Darro Riverside Street",
    vi: "Phố ven sông Darro",
    q: "Carrera del Darro, Granada",
    visit: "Flat, cobbled street along the little river with the Alhambra walls above. Mostly pedestrian — watch for the occasional bus and taxi.",
    history: "Đây được xem là một trong những con phố đẹp nhất châu Âu. Con đường chạy dọc sông Darro, nằm giữa đồi Alhambra và khu phố cổ Albaicín. Tên sông Darro được cho là bắt nguồn từ tiếng Latin aurum (vàng), vì từ thời La Mã người ta đã đãi được vàng cám trong lòng sông.\n\nDọc đường bạn sẽ đi qua những cây cầu đá nhỏ có từ thời Hồi giáo, nhà tắm Ả Rập El Bañuelo thế kỷ 11, và lâu đài Casa de Castril với mặt tiền Phục Hưng năm 1539 (nay là Bảo tàng Khảo cổ). Có truyền thuyết rằng trên ban công đã bị xây bít của ngôi nhà này có khắc dòng chữ “Chờ đợi thiên đường” — gắn với một câu chuyện tình bi thảm.",
    eat: [
      { name: "La Tabernilla del Darro", tapas: "free", q: "La Tabernilla del Darro, Granada", note: "Tiny bar between Plaza Nueva and Paseo de los Tristes; good conservas and cured meats.", order: "a drink + tapa, smoked fish, jamón" },
      { name: "Bar La Hermosa", tapas: "free", q: "Bar La Hermosa, Carrera del Darro, Granada", note: "Local produce and craft beer on the river street.", order: "craft beer, local tapas" }
    ],
    try: ["alhambra-beer", "jamon-iberico"],
    buy: []
  },
  "banuelo": {
    city: "granada",
    es: "El Bañuelo (Baño del Nogal)",
    en: "The Little Bath (Walnut Tree Bath)",
    vi: "Nhà tắm Ả Rập El Bañuelo",
    q: "El Bañuelo, Carrera del Darro, Granada",
    visit: "About 15 minutes inside. Small ticket (or part of the 'Dobla de Oro' combined pass). Look up at the star-shaped skylights.",
    history: "Đây là một trong những nhà tắm công cộng Ả Rập cổ nhất và còn nguyên vẹn nhất ở Tây Ban Nha, xây vào thế kỷ 11 dưới thời vương triều Zirid — trước cả thời Nasrid xây Alhambra. Người Hồi giáo coi việc tắm rửa là một phần của đời sống tôn giáo và xã hội; nhà tắm (hammam) cũng là nơi gặp gỡ, trò chuyện.\n\nNgười tắm đi qua ba phòng: phòng lạnh, phòng ấm và phòng nóng (xông hơi). Trần vòm có những lỗ hình ngôi sao và bát giác để lấy ánh sáng mà vẫn giữ nhiệt. Một số cột được tái sử dụng từ các công trình La Mã và Visigoth cổ hơn. Nhà tắm còn tồn tại đến nay vì sau năm 1492 nó nằm bên trong sân một ngôi nhà tư nhân.",
    eat: [],
    try: [],
    buy: []
  },
  "paseo-tristes": {
    city: "granada",
    es: "Paseo de los Tristes (Paseo del Padre Manjón)",
    en: "Promenade of the Sad Ones",
    vi: "Lối dạo Paseo de los Tristes (Đường của Người Buồn)",
    q: "Paseo de los Tristes, Granada",
    visit: "Terraces right under the Alhambra walls — lovely for coffee. Taxis and small buses can reach it; cars cannot.",
    history: "Tên chính thức là Paseo del Padre Manjón, nhưng người Granada gọi là “Đường của Người Buồn”. Lý do: ngày xưa các đoàn đưa tang phải đi qua đây trên đường lên nghĩa trang San José ở phía sau đồi Alhambra, và người thân thường dừng lại ở đây để nói lời từ biệt cuối cùng.\n\nNgày nay nơi này hoàn toàn ngược lại — vui vẻ và nhộn nhịp, với các quán cà phê ngoài trời nhìn thẳng lên những bức tường đỏ và tháp Comares của Alhambra. Buổi tối, khi Alhambra được chiếu sáng, đây là một trong những khung cảnh đẹp nhất Granada.",
    eat: [
      { name: "Ruta del Azafrán", tapas: "none", q: "Restaurante Ruta del Azafrán, Granada", note: "Restaurant at the start of the Paseo with Alhambra views; Andalusian food with Moorish touches.", order: "salmorejo, croquetas, fish, saffron rice (check that dishes aren't lamb)" },
      { name: "Casa 1899", tapas: "none", q: "Casa 1899, Paseo de los Tristes, Granada", note: "Andalusian cooking and set lunch menus with views.", order: "menú del día" },
      { name: "Tetería Sahara", tapas: "none", q: "Tetería Sahara, Carrera del Darro, Granada", note: "Moroccan-style teahouse on the walk.", order: "té moruno (mint tea), Arabic pastries" }
    ],
    try: ["cafe-con-leche", "salmorejo", "te-moruno"],
    buy: []
  },
  "mirador-san-nicolas": {
    city: "granada",
    es: "Mirador de San Nicolás",
    en: "Saint Nicholas Viewpoint",
    vi: "Đài ngắm cảnh San Nicolás",
    q: "Mirador de San Nicolás, Granada",
    visit: "Take a taxi up (the Albaicín is steep). The famous postcard view of the Alhambra with the Sierra Nevada behind. Busy at sunset; mornings are calmer. Watch your bag.",
    history: "Albaicín là khu phố cổ nhất Granada, được hình thành từ thế kỷ 11 khi vương triều Zirid xây pháo đài trên ngọn đồi này. Thời cực thịnh, khu phố có hàng chục nhà thờ Hồi giáo và hàng nghìn ngôi nhà nhỏ với vườn riêng (gọi là “carmen”). Năm 1994, Albaicín được UNESCO công nhận là Di sản Thế giới cùng với Alhambra.\n\nĐài ngắm cảnh nằm trước nhà thờ San Nicolás, được xây năm 1525 trên nền một nhà thờ Hồi giáo cũ. Ngay cạnh là Đại thánh đường Hồi giáo Granada mới (khánh thành năm 2003) — nhà thờ Hồi giáo đầu tiên được xây ở Granada sau 500 năm. Người ta kể rằng cựu Tổng thống Mỹ Bill Clinton từng gọi hoàng hôn ở đây là “hoàng hôn đẹp nhất thế giới”.",
    eat: [
      { name: "El Huerto de Juan Ranas", tapas: "none", q: "El Huerto de Juan Ranas, Granada", note: "Restaurant right at the viewpoint with Alhambra views. Pricier (mains ~€19–40); book for a window table.", order: "Andalusian dishes with Moorish touches — ask for fish or pork options" },
      { name: "Bar Kiki", tapas: "free", q: "Bar Kiki, Plaza de San Miguel Bajo, Granada", note: "Well-known Albaicín bar a few minutes' walk away.", order: "tapas, entrecot with Mozarabic sauce" },
      { name: "Mirador de Morayma", tapas: "none", q: "Mirador de Morayma, Granada", note: "Romantic garden restaurant (a 'carmen') lower in the Albaicín, with Alhambra views.", order: "traditional Granada dishes — book ahead" }
    ],
    try: ["remojon", "berenjenas-miel"],
    buy: ["Fajalauza ceramics from small Albaicín workshops — the style is named after the Fajalauza gate in the old wall"]
  },
  "max-moreau": {
    city: "granada",
    es: "Carmen Museo Max Moreau",
    en: "Max Moreau House-Museum",
    vi: "Nhà – bảo tàng họa sĩ Max Moreau",
    q: "Carmen Museo Max Moreau, Camino Nuevo de San Nicolás 12, Granada",
    visit: "Camino Nuevo de San Nicolás 12, two minutes from the Mirador de San Nicolás. Free. A small house and terraced garden with paintings and a view of the Alhambra. Hours vary by source: about Tue–Sat 10:30–13:30, closed Sun and Mon, so check the door. A few steps in the garden.",
    history: "Max Moreau là họa sĩ người Bỉ ở thế kỷ 20, nổi tiếng với tranh chân dung. Ông yêu Granada và sống những năm cuối đời trong ngôi “carmen” — kiểu nhà có vườn tường bao quanh đặc trưng của Albaicín — ngay cạnh điểm ngắm San Nicolás.\n\nSau khi ông mất, gia đình hiến tặng ngôi nhà cho thành phố. Ngày nay đây là bảo tàng nhỏ, giữ nguyên phòng ốc, xưởng vẽ và nhiều bức tranh của ông, cùng khu vườn bậc thang nhìn thẳng sang Alhambra.",
    eat: [],
    try: [],
    buy: []
  },
  "mezquita-mayor": {
    city: "granada",
    es: "Mezquita Mayor de Granada (jardín)",
    en: "Great Mosque of Granada (garden)",
    vi: "Vườn Nhà thờ Hồi giáo lớn Granada",
    q: "Mezquita Mayor de Granada, Plaza de San Nicolás, Granada",
    visit: "Right beside the Mirador de San Nicolás. Visitors can enter the garden free of charge; it's quiet, with benches and the same Alhambra view as the Mirador but fewer people. Reported open from about 11:00 (hours not confirmed). The prayer hall is for worship, so stay in the garden and dress modestly.",
    history: "Nhà thờ Hồi giáo lớn Granada khánh thành năm 2003. Đây là nhà thờ Hồi giáo đầu tiên được xây ở Granada sau hơn 500 năm, kể từ khi vương quốc Hồi giáo cuối cùng ở Tây Ban Nha sụp đổ năm 1492.\n\nCông trình được xây theo phong cách Andalusí truyền thống, với tháp minaret bằng gạch. Khu vườn mở cửa cho mọi người vào ngắm cảnh Alhambra trong yên tĩnh.",
    eat: [],
    try: [],
    buy: []
  },
  "dar-horra": {
    city: "granada",
    es: "Palacio de Dar al-Horra",
    en: "Palace of the Honest Lady (Dar al-Horra)",
    vi: "Cung điện Dar al-Horra (Cung của Hoàng hậu)",
    q: "Palacio de Dar al-Horra, Callejón de las Monjas, Granada",
    visit: "Callejón de las Monjas, in the upper Albaicín between San Nicolás and Plaza Larga. Daily 10:00–17:00 in winter. Andalusian Monuments ticket €8.48: it also covers El Bañuelo, Casa Horno de Oro and Corral del Carbón the same day. EU citizens over 65 pay less with ID. There is no ticket office at the palace, so buy online by 23:59 the day before at tickets.alhambra-patronato.es. Small, about 20 minutes; the courtyard is on one level.",
    history: "Dar al-Horra nghĩa là “Nhà của Phu nhân Cao quý”. Cung điện nhỏ này xây vào thế kỷ 15 trên nền cung điện cũ thế kỷ 11, là nơi ở của hoàng hậu Aixa — mẹ của Boabdil, vị vua Hồi giáo cuối cùng của Granada. Bà nổi tiếng mạnh mẽ; tương truyền khi Boabdil khóc lúc rời Granada, bà nói: “Hãy khóc như đàn bà cho điều con không giữ được như đàn ông.”\n\nSau năm 1492, Nữ hoàng Isabel giao khu đất cho tu viện Santa Isabel la Real. Cung điện còn giữ sân trong với cổng vòm và hành lang kiểu Nasrid, cùng tầm nhìn ra Alhambra.",
    eat: [],
    try: [],
    buy: []
  },
  "plaza-larga": {
    city: "granada",
    es: "Plaza Larga",
    en: "The Long Square",
    vi: "Quảng trường Dài",
    q: "Plaza Larga, Granada",
    visit: "About 5–10 minutes' gentle walk from San Nicolás. Small morning market, cafés and bakeries — the everyday heart of the Albaicín.",
    history: "Đây là quảng trường sinh hoạt của người dân Albaicín từ hàng trăm năm nay, nơi buổi sáng có chợ bán rau quả nhỏ. Bên cạnh quảng trường là cổng Arco de las Pesas (Cổng Quả Cân), một cổng thành thế kỷ 11 của vương triều Zirid.\n\nTên cổng có một câu chuyện thú vị: thời xưa, khi người buôn ở chợ bị phát hiện dùng quả cân gian lận, quả cân giả sẽ bị treo lên cổng này để mọi người cùng thấy và làm gương. Ngày nay bạn vẫn có thể nhìn thấy những quả cân treo trên cổng.",
    eat: [
      { name: "Bar Aixa", tapas: "free", q: "Bar Aixa, Plaza Larga, Granada", note: "Tapas bar with a terrace on the square.", order: "café con leche, tostada con tomate y aceite" },
      { name: "La Porrona", tapas: "free", q: "La Porrona, Plaza Larga, Granada", note: "Restaurant & tapas bar on the square; known for paella.", order: "paella (order for 2+ people), tapas" },
      { name: "Casa Torcuato", tapas: "free", q: "Casa Torcuato, Granada", note: "Long-established Albaicín tapas bar with a terrace, generous tapas.", order: "a drink + free tapa, raciones to share" }
    ],
    try: ["tostada", "paella", "cafe-con-leche"],
    buy: []
  },
  "calderia": {
    city: "granada",
    es: "Calle Calderería Nueva",
    en: "Teahouse Street (Cauldron-makers' Street)",
    vi: "Phố Trà Calderería",
    q: "Calle Calderería Nueva, Granada",
    visit: "Steep, narrow lane up from Calle Elvira near Plaza Nueva, full of Moroccan teahouses and shops. Go slowly with Ba Mẹ.",
    history: "Thời vương triều Nasrid, con phố này là nơi các thợ đồng làm nồi, vạc (caldera) — vì vậy có tên “Calderería” (phố thợ làm nồi). Từ những năm 1980–1990, người nhập cư từ Maroc và Bắc Phi mở các quán trà (tetería), cửa hàng đèn lồng, đồ da và gia vị, khiến con phố trông giống một khu chợ (souk) ở Fez hay Marrakech.\n\nCó thể nói đây là nơi gợi lại rõ nhất quá khứ Hồi giáo kéo dài gần 800 năm của Granada. Một số quán trà được đặt theo tên Ziryab — nhạc sĩ nổi tiếng ở Córdoba thế kỷ 9, người được cho là đã mang đến châu Âu thói quen ăn uống theo từng món (khai vị, món chính, tráng miệng).",
    eat: [
      { name: "Tetería Kasbah", tapas: "none", q: "Tetería Kasbah, Calle Calderería Nueva, Granada", note: "Cosy teahouse with cushions and low tables.", order: "té moruno (mint tea), pastela de pollo, Arabic sweets" },
      { name: "Restaurante Arrayanes", tapas: "none", q: "Restaurante Arrayanes, Granada", note: "Moroccan restaurant just around the corner (no alcohol served).", order: "chicken tajine with lemon or prunes, couscous with chicken or vegetables, pastela" }
    ],
    try: ["te-moruno", "pastela", "tajine-pollo", "cuscus"],
    buy: ["Babuchas (leather slippers)", "Coloured glass lanterns", "Spices (ras el hanout, cumin, saffron) and mint tea", "Leather bags"]
  },

  /* ───────────── GRANADA: SACROMONTE ───────────── */
  "sacromonte": {
    city: "granada",
    es: "Camino del Sacromonte",
    en: "Sacromonte Road (Holy Mountain)",
    vi: "Đồi Sacromonte (Núi Thánh)",
    q: "Camino del Sacromonte, Granada",
    visit: "Take a taxi to the start. The road itself is fairly gentle; side paths up to the caves are steep. Bars along the road have Alhambra views.",
    history: "Sacromonte (“Núi Thánh”) là khu đồi nơi người Gitano (người Di-gan, Roma) và một số người Morisco (người Hồi giáo bị ép cải đạo) đến sinh sống trong những ngôi nhà hang đào vào sườn đồi, sau khi Granada về tay người Công giáo năm 1492.\n\nTên “Núi Thánh” có từ năm 1595, khi người ta “tìm thấy” trong hang những thánh tích của thánh Cecilio (thánh bảo trợ Granada) cùng những tấm sách bằng chì viết chữ Ả Rập; một tu viện lớn được xây ngay trên đỉnh đồi. Gần 100 năm sau, Giáo hoàng tuyên bố những sách chì đó là đồ giả mạo! Trong các hang động này, điệu múa flamenco kiểu “zambra” — vốn bắt nguồn từ tiệc cưới của người Gitano — ra đời. Trận lũ lớn năm 1963 khiến nhiều gia đình phải rời bỏ hang.",
    eat: [
      { name: "Bar Pibe", tapas: "free", q: "Bar Bocadillería Pibe, Camino del Sacromonte, Granada", note: "Friendly bar with Alhambra views; free tapa with each drink.", order: "una caña + tapa, bocadillos" },
      { name: "Los Faroles", tapas: "free", q: "Los Faroles, Camino del Sacromonte, Granada", note: "Simple tapas bar with outdoor tables and views.", order: "a drink + free tapa" },
      { name: "Casa Juanillo", tapas: "none", q: "Casa Juanillo, Camino del Sacromonte, Granada", note: "Sit-down restaurant serving traditional Granada & Andalusian dishes.", order: "habas con jamón, berenjenas con miel, pork dishes" },
      { name: "Venta El Gallo", tapas: "none", q: "Venta El Gallo, Barranco de los Negros, Granada", note: "Cave restaurant with a patio facing the Alhambra (also has its own flamenco).", order: "Andalusian dinner — ask for non-lamb options" }
    ],
    try: ["alhambra-beer", "habas-jamon", "berenjenas-miel"],
    buy: ["Hand-woven baskets and small cave-craft souvenirs", "Flamenco fans (abanicos) and castanets (castañuelas)"]
  },
  "cave-museum": {
    city: "granada",
    es: "Museo Cuevas del Sacromonte",
    en: "Sacromonte Cave Museum",
    vi: "Bảo tàng Hang động Sacromonte",
    q: "Museo Cuevas del Sacromonte, Granada",
    visit: "Up a steep path from the main road — tiring for older legs; skip if Ba Mẹ are tired. Winter hours usually end around 6 PM: check. About 45 minutes.",
    history: "Bảo tàng là một nhóm hang động thật được giữ nguyên như khi người dân còn sống trong đó, kể lại cuộc sống của cộng đồng Sacromonte qua nhiều thế kỷ: nhà bếp, phòng ngủ, chuồng gia súc, xưởng rèn, xưởng gốm và đan giỏ.\n\nHang có ưu điểm lớn: mùa đông ấm, mùa hè mát, vì nhiệt độ bên trong gần như không đổi quanh năm. Bạn sẽ hiểu vì sao hàng trăm gia đình đã chọn sống ở đây, và vì sao âm nhạc, điệu múa và nghề thủ công của người Gitano lại gắn bó chặt chẽ với khu đồi này. Từ sân bảo tàng có tầm nhìn tuyệt đẹp sang Alhambra.",
    eat: [],
    try: [],
    buy: []
  },
  "faraona": {
    city: "granada",
    es: "Cueva La Faraona",
    en: "La Faraona Cave (flamenco)",
    vi: "Hang La Faraona (biểu diễn Flamenco)",
    q: "Cueva La Faraona, Camino del Sacromonte, Granada",
    visit: "Show at 19:15 on Wed 9 Dec (booked). Arrive 15 minutes early. Cave venues are small — front seats fill first. Photos are usually allowed only at the end; ask.",
    history: "Flamenco là nghệ thuật ca hát, đàn guitar và múa của vùng Andalucía, hình thành qua nhiều thế kỷ từ sự giao thoa văn hóa của người Gitano, người Hồi giáo, người Do Thái và người Andalucía bản địa. Năm 2010, UNESCO công nhận flamenco là Di sản Văn hóa Phi vật thể của Nhân loại.\n\nỞ Sacromonte, flamenco được biểu diễn ngay trong hang — kiểu “zambra” — với khán giả ngồi sát vách, chỉ cách nghệ sĩ vài bước chân, nghe rõ cả tiếng gót giày và tiếng vỗ tay nhịp (palmas). Tên “La Faraona” (Nữ Pharaoh) gợi lại niềm tin xưa rằng người Gitano đến từ Ai Cập — chữ “gitano” trong tiếng Tây Ban Nha chính là bắt nguồn từ “egiptano” (người Ai Cập).",
    eat: [],
    try: [],
    buy: []
  },

  /* ───────────── GRANADA: ALHAMBRA ───────────── */
  "alhambra": {
    city: "granada",
    es: "La Alhambra",
    en: "The Alhambra ('The Red One')",
    vi: "Cung điện Alhambra (Thành Đỏ)",
    q: "Alhambra, Granada",
    visit: "Bring passports — tickets are in your names and checked. Comfortable shoes, water, a snack. The complex is big: about 3 hours with lots of walking (some slopes).",
    history: "Tên Alhambra bắt nguồn từ tiếng Ả Rập al-Qal'a al-Hamra — “Thành Đỏ” — vì màu đỏ của đất sét và gạch dưới ánh nắng. Từ năm 1238, vua Muhammad I, người sáng lập vương triều Nasrid, bắt đầu xây dựng nơi đây thành một thành phố – cung điện trên đồi Sabika. Hai vua Yusuf I và Muhammad V (thế kỷ 14) xây những cung điện đẹp nhất.\n\nNgày 2/1/1492, vị vua Hồi giáo cuối cùng là Boabdil trao chìa khóa thành cho Isabel và Fernando, khép lại gần 800 năm người Hồi giáo cai trị ở bán đảo Iberia. Tương truyền khi rời đi, ông ngoái lại nhìn và bật khóc. Sau đó Alhambra bị bỏ quên, bị quân Napoleon làm hư hại (1812), cho đến khi nhà văn Mỹ Washington Irving viết cuốn “Truyện kể Alhambra” (1832) khiến cả thế giới say mê. Năm 1984, Alhambra được UNESCO công nhận là Di sản Thế giới. Trên tường bạn sẽ thấy một câu chữ Ả Rập lặp lại hàng nghìn lần: “Không có kẻ chiến thắng nào ngoài Thượng đế.”",
    eat: [
      { name: "Parador de Granada", tapas: "none", q: "Parador de Granada, Alhambra", note: "Hotel inside the Alhambra grounds in a former convent (where Isabel & Fernando were first buried). Café-terrace with garden views.", order: "café con leche, a sandwich or light lunch" }
    ],
    try: ["cafe-con-leche"],
    buy: ["Official Alhambra shop: books, tiles and pomegranate-themed gifts", "Taracea boxes — Laguna Taracea workshop on Calle Real de la Alhambra has made them since 1877"]
  },
  "nasrid": {
    city: "granada",
    es: "Palacios Nazaríes",
    en: "Nasrid Palaces",
    vi: "Các cung điện Nasrid",
    q: "Palacios Nazaríes, Alhambra, Granada",
    visit: "Timed entry 10:30 — be at the Nasrid entrance by 10:15 (it can take 15–20 min to walk there from the main gate). Late = no entry. About 1 hour inside.",
    history: "Đây là trái tim của Alhambra, gồm ba cung điện nối nhau:\n• Mexuar — nơi nhà vua xét xử và tiếp dân.\n• Cung Comares — với Sân Hồ Sim (Patio de los Arrayanes), mặt hồ phản chiếu tháp Comares; bên trong là Sảnh Sứ thần, nơi đặt ngai vàng, trần gỗ khảm tượng trưng cho bảy tầng trời.\n• Cung Sư Tử — xây dưới thời vua Muhammad V, có Sân Sư Tử với đài phun nước được đỡ bởi 12 con sư tử bằng đá cẩm thạch.\n\nỞ Sảnh Abencerrajes, hãy ngước lên nhìn trần nhà hình ngôi sao như tổ ong (muqarnas). Truyền thuyết kể rằng nhà vua đã giết các hiệp sĩ dòng họ Abencerrajes ngay tại đây, và những vệt đỏ trên đài phun nước chính là vết máu của họ. Đối diện là Sảnh Hai Chị Em, với trần muqarnas được xem là đẹp nhất thế giới Hồi giáo.",
    eat: [],
    try: [],
    buy: []
  },
  "generalife": {
    city: "granada",
    es: "Generalife",
    en: "The Generalife (summer palace & gardens)",
    vi: "Vườn và cung điện mùa hè Generalife",
    q: "Generalife, Granada",
    visit: "Gardens are on a gentle slope; there are benches. In December the fountains and cypress hedges still look beautiful, even without flowers.",
    history: "Generalife là cung điện mùa hè của các vua Nasrid, xây vào đầu thế kỷ 14, nằm trên ngọn đồi bên cạnh Alhambra. Tên gọi có thể bắt nguồn từ tiếng Ả Rập Jannat al-'Arif, thường được dịch là “Khu vườn của Kiến trúc sư” hoặc “Vườn Thiên đường”.\n\nTrong văn hóa Hồi giáo, khu vườn có nước chảy là hình ảnh của thiên đường. Nước được dẫn từ núi Sierra Nevada qua kênh “Acequia Real” để tưới vườn và chảy trong Sân Kênh nước (Patio de la Acequia). Đừng bỏ lỡ “Cầu thang Nước” — tay vịn cầu thang là những máng nước chảy róc rách.",
    eat: [],
    try: [],
    buy: []
  },

  /* ───────────── GRANADA: BACKUP IDEAS (no driving, little walking) ───────────── */
  "puerta-justicia": {
    city: "granada",
    es: "Puerta de la Justicia y zonas libres de la Alhambra",
    en: "Gate of Justice (Alhambra south entrance) & the free areas",
    vi: "Cổng Công lý (lối vào phía nam Alhambra) & các khu vào cửa tự do",
    q: "Puerta de la Justicia, Alhambra, Granada",
    visit: "The south side of the Alhambra can be seen without a ticket: the Gate of Justice, the Wine Gate, Plaza de los Aljibes (a big square with views), the Palace of Charles V with the Alhambra Museum inside, the church of Santa María and Calle Real. Guides say these are free, but check at the door. Winter hours are about 08:30–18:00. Don't walk up the Cuesta de Gomérez: it's steep and too much for Ba. Take a taxi to the Alhambra, or the small red C30 minibus from Plaza Isabel la Católica by the Cathedral (about €1.60). Ask the driver: \"¿Para cerca de la Puerta de la Justicia?\" At the top it is mostly flat, and the round courtyard of Charles V's palace has shade and stone benches.",
    history: "Cổng Công lý (tiếng Ả Rập: Bab al-Sharia) do vua Yusuf I xây năm 1348. Đây là cổng lớn nhất của Alhambra, đón người từ phía nam đi lên. Trên vòm ngoài có khắc hình một bàn tay, còn trên vòm trong là hình một chiếc chìa khóa. Có người cho rằng năm ngón tay tượng trưng cho năm trụ cột của đạo Hồi. Dân gian thì kể rằng Alhambra chỉ sụp đổ vào ngày bàn tay với tới được chiếc chìa khóa. Cổng mang tên “Công lý” vì xưa kia các quan tòa ngồi xử kiện ngay tại cổng thành. Sau năm 1492, người Công giáo đặt thêm tượng Đức Mẹ bế Chúa Hài đồng vào hốc phía trên.\n\nĐi qua cổng là Cổng Rượu (Puerta del Vino) và Quảng trường Bể nước (Plaza de los Aljibes). Bên dưới quảng trường là những bể chứa nước khổng lồ, xây sau năm 1492 để lấp khoảng hào giữa pháo đài Alcazaba và khu cung điện.\n\nNgay cạnh đó là Cung điện Carlos V. Hoàng đế Carlos V, cháu ngoại của Isabel và Fernando, cho khởi công năm 1527 theo phong cách Phục Hưng Ý. Bên ngoài cung điện hình vuông, nhưng sân bên trong lại hình tròn, rất lạ mắt. Công trình bị bỏ dở hàng trăm năm, đến thế kỷ 20 mới hoàn thành. Bên trong có Bảo tàng Alhambra trưng bày gốm, gỗ chạm và đồ dùng thời Nasrid, trong đó có chiếc “Bình Linh dương” (Jarrón de las Gacelas) nổi tiếng.",
    eat: [
      { name: "Parador de Granada", tapas: "none", q: "Parador de Granada, Alhambra", note: "Café-terrace in the old convent on Calle Real, a few minutes' flat walk from the Palace of Charles V.", order: "café con leche, a light lunch" },
      { name: "Hotel América (restaurant)", tapas: "none", q: "Hotel América, Calle Real de la Alhambra, Granada", note: "Small family hotel on Calle Real with a patio restaurant. Simple home cooking; check opening days.", order: "menú del día, tortilla, salmorejo" }
    ],
    try: ["cafe-con-leche", "salmorejo"],
    buy: ["Taracea boxes from Laguna Taracea, Calle Real de la Alhambra 30 (family workshop since 1877)", "Books, tiles and pomegranate gifts from the official Alhambra shop"]
  },
  "carmen-martires": {
    city: "granada",
    es: "Carmen de los Mártires",
    en: "Garden-villa of the Martyrs",
    vi: "Vườn biệt thự Carmen de los Mártires (Vườn các Thánh tử đạo)",
    q: "Carmen de los Mártires, Paseo de los Mártires, Granada",
    visit: "Free romantic gardens on the Alhambra hill, about 5 minutes by taxi from the Realejo. Winter hours (check before going): Mon–Fri 10:00–14:00 and 16:00–18:00; Sat, Sun and holidays 10:00–18:00, so it's open on Sun 6 and Tue 8 Dec. You can also take the C30 minibus to the \"Carmen de los Mártires\" stop. The gardens are on terraces with slopes and steps. Ba can stay on the upper level by the big pond, where there are benches, and skip the lower gardens. Peacocks walk the paths. The palace building is usually closed.",
    history: "Ở Granada, chữ “carmen” không phải là tên người. Nó bắt nguồn từ tiếng Ả Rập “karm” (vườn nho) và chỉ những ngôi nhà có vườn, tường bao quanh, trên các sườn đồi. Carmen de los Mártires là một trong những khu vườn lớn và đẹp nhất thành phố, nằm ngay dưới đồi Alhambra.\n\nThời vương triều Nasrid, nơi đây có những hầm chứa lúa đào sâu dưới đất. Về sau các hầm này thành ngục giam tù binh Cơ Đốc giáo. Sau khi chiếm lại Granada năm 1492, Nữ hoàng Isabel cho xây một nhà nguyện để tưởng nhớ những người tù đã chết ở đây, vì vậy nơi này mới có tên “của các Thánh tử đạo”. Sau đó tu viện dòng Cát Minh được lập. Nhà thơ thần bí Thánh Gioan Thánh Giá (San Juan de la Cruz) làm bề trên tu viện trong những năm 1580 và viết một phần thơ của mình tại đây.\n\nĐến thế kỷ 19, tu viện bị phá bỏ. Một vị thượng nghị sĩ xây dinh thự và làm vườn, rồi cuối thế kỷ đó nhà tài phiệt người Bỉ Humbert Meersmans mở rộng thêm. Vì thế khu vườn có nhiều phong cách: sân vườn kiểu Nasrid, vườn kiểu Pháp, và vườn lãng mạn kiểu Anh với hồ nước, đảo nhỏ và tháp giả cổ. Năm 1958 khu vườn thuộc về thành phố Granada và mở cửa tự do cho mọi người.",
    eat: [
      { name: "Hotel Alhambra Palace (terrace bar)", tapas: "none", q: "Hotel Alhambra Palace, Granada", note: "A 1910 Moorish-style hotel a few minutes away, known for its terrace view over the whole city. Non-guests can have a drink there; check the hours.", order: "café con leche or a glass of wine with the view" },
      { name: "Los Altramuces", tapas: "free", q: "Los Altramuces, Campo del Príncipe, Granada", note: "Back down in the Realejo, a 5-minute taxi away. A family tapas bar with generous tapas.", order: "una caña + tapa, berenjenas con miel, croquetas" }
    ],
    try: ["cafe-con-leche", "vino-granada"],
    buy: []
  },
  "jardin-botanico": {
    city: "granada",
    es: "Jardín Botánico de la Universidad de Granada",
    en: "University of Granada Botanical Garden",
    vi: "Vườn Bách thảo Đại học Granada",
    q: "Jardín Botánico de la Universidad de Granada, Calle Málaga, Granada",
    visit: "A small, flat, shady garden in the city centre, next to the Law Faculty. It's about 15 minutes from the Airbnb on foot or a short taxi ride. Entry is free. It opens on university days, Mon–Fri about 08:00–20:00. It is closed at weekends and on holidays such as Tue 8 Dec. Mon 7 Dec may also be a university day off, so check. There are benches everywhere, so it's very easy for Ba. The entrances are on Calle Málaga and Calle Duquesa. Plaza de la Trinidad, a leafy little square, is 2 minutes away.",
    history: "Đại học Granada được hoàng đế Carlos V thành lập năm 1531 và là một trong những trường đại học lâu đời nhất Tây Ban Nha. Tòa nhà Khoa Luật ngay cạnh vườn vốn là trường học của dòng Tên (Colegio de San Pablo). Năm 1767 vua Carlos III trục xuất dòng Tên khỏi Tây Ban Nha. Sau đó trường đại học chuyển vào tòa nhà này, và khu vườn của các tu sĩ trở thành vườn của trường.\n\nVườn bách thảo được lập để sinh viên y khoa và dược học nghiên cứu cây thuốc. Ngày nay vườn có hàng trăm loài cây từ khắp nơi trên thế giới, nhiều cây cổ thụ lớn, mỗi cây đều có biển tên nhỏ. Đây là một góc yên tĩnh giữa trung tâm thành phố, nơi sinh viên ngồi đọc sách dưới bóng cây, rất hợp cho một buổi sáng nhẹ nhàng.",
    eat: [
      { name: "Pastelería López-Mezquita", tapas: "none", q: "Pastelería López-Mezquita, Calle Reyes Católicos, Granada", note: "Historic pastry shop and café a few minutes away, famous for piononos and the sweet-savoury chicken pie.", order: "pionono, pastela moruna de pollo (chicken pie), café con leche" },
      { name: "Los Diamantes (Calle Navas)", tapas: "free", q: "Bar Los Diamantes, Calle Navas, Granada", note: "The original fried-fish bar, about 5 minutes' walk. Busy and standing-room at peak times; go before 14:00.", order: "pescaíto frito, boquerones, calamares" }
    ],
    try: ["piononos", "pastela", "pescaito"],
    buy: []
  },
  "san-juan-dios": {
    city: "granada",
    es: "Basílica de San Juan de Dios",
    en: "Basilica of Saint John of God",
    vi: "Vương cung thánh đường Thánh Gioan Thiên Chúa",
    q: "Basílica de San Juan de Dios, Calle San Juan de Dios, Granada",
    visit: "A flat street about 10 minutes' walk north of the Cathedral, or a short taxi ride. It's one of the most richly gilded churches in Spain. Visits are usually in the morning with a small fee and an audio guide. Sources disagree on hours, so check Maps or the door. San Jerónimo Monastery is 3 minutes away, so you can see both in one morning.",
    history: "Thánh Gioan Thiên Chúa (San Juan de Dios), tên thật là João Cidade, là một người Bồ Đào Nha (1495–1550). Sau khi nghe một bài giảng ở Granada, ông bỏ hết mọi thứ để chăm sóc người nghèo và người bệnh. Ông lập một bệnh viện ngay tại thành phố này, và từ đó ra đời Dòng Anh em Bệnh viện, ngày nay điều hành bệnh viện ở khắp thế giới. Ông được coi là vị thánh bảo trợ của bệnh nhân, y tá và bệnh viện.\n\nVương cung thánh đường được xây giữa thế kỷ 18 (khoảng 1737–1759) theo phong cách Baroque. Bên trong gần như phủ kín vàng lá, gương và tranh. Phía sau bàn thờ chính có “camarín”, một căn phòng nhỏ dát vàng lộng lẫy chứa hài cốt của thánh. Bệnh viện cũ của dòng ở ngay bên cạnh vẫn còn khoảng sân đẹp với giếng nước và gạch men.",
    eat: [
      { name: "Mercado de San Agustín", tapas: "order", q: "Mercado de San Agustín, Granada", note: "About 7 minutes back toward the Cathedral; easy coffee or a light lunch.", order: "coffee, a little seafood or ham" }
    ],
    try: ["cafe-con-leche"],
    buy: []
  },
  "cartuja": {
    city: "granada",
    es: "Monasterio de la Cartuja",
    en: "Carthusian Monastery (La Cartuja)",
    vi: "Tu viện dòng Chartreux (La Cartuja)",
    q: "Monasterio de la Cartuja, Granada",
    visit: "About 10 minutes by taxi north of the centre. The visit is almost all on one floor with short distances. Last-known hours: Mon–Sat 10:00–13:00 and 15:30–18:00; Sun 11:00–13:00 and 15:30–18:30. There's a small entry fee. Check before going. Allow about an hour, then take a taxi back for lunch.",
    history: "Tu viện được lập năm 1506 trên khu đất do tướng Gonzalo Fernández de Córdoba, được mệnh danh là “Đại Tướng quân” (el Gran Capitán), hiến tặng. Đây là tu viện của dòng Chartreux (Cartujos), những tu sĩ sống gần như hoàn toàn trong im lặng, mỗi người một phòng riêng, chỉ gặp nhau khi cầu nguyện chung.\n\nBên ngoài trông khá giản dị, nhưng bên trong là một trong những kiệt tác Baroque rực rỡ nhất Tây Ban Nha. Phòng thánh (Sacristía), làm trong thế kỷ 18, phủ kín thạch cao trắng chạm trổ uốn lượn, đá cẩm thạch nhiều màu, cửa tủ khảm gỗ, ngà và xà cừ. Hãy nhìn kỹ những bức tranh trong tu viện: có những bức kể lại cảnh các tu sĩ dòng Chartreux bị bách hại ở nước Anh thế kỷ 16.",
    eat: [],
    try: [],
    buy: []
  },
  "huerta-lorca": {
    city: "granada",
    es: "Huerta de San Vicente (Casa-Museo de Federico García Lorca)",
    en: "Lorca's summer house & García Lorca Park",
    vi: "Nhà mùa hè của nhà thơ Lorca & Công viên García Lorca",
    q: "Huerta de San Vicente, Parque Federico García Lorca, Granada",
    visit: "A white farmhouse inside a big, flat park with rose gardens and benches, about 10 minutes by taxi. The house is seen on short guided visits at set times, usually in Spanish. It's closed on Mondays. Check times and book ahead if you can. The park alone is a lovely easy walk for Ba.",
    history: "Federico García Lorca (1898–1936) là nhà thơ và nhà viết kịch nổi tiếng nhất của Tây Ban Nha thế kỷ 20, người con của Granada. Gia đình ông dùng ngôi nhà này làm nơi nghỉ hè từ năm 1926 đến 1936, khi đó xung quanh còn là những cánh đồng và vườn cây. Lorca viết nhiều tác phẩm quan trọng ngay tại bàn làm việc trong căn phòng trên lầu, căn phòng vẫn còn được giữ lại đến ngày nay.\n\nTháng 8 năm 1936, khi Nội chiến Tây Ban Nha vừa bùng nổ, Lorca bị bắt ở Granada và bị xử bắn, đến nay vẫn chưa tìm thấy hài cốt. Thơ ông viết nhiều về Granada, về flamenco, trăng và hoa cam. Công viên rộng lớn bao quanh ngôi nhà được làm sau này để tưởng nhớ ông.",
    eat: [],
    try: [],
    buy: ["Lorca poetry books and postcards from the small museum shop"]
  },

  /* ───────────── DAY TRIPS ───────────── */
  "salobrena": {
    city: "daytrip",
    es: "Salobreña",
    en: "Salobreña (white town on the coast)",
    vi: "Thị trấn trắng ven biển Salobreña",
    q: "Salobreña, Granada",
    visit: "About 1 hour south of Granada by car. White houses climbing up to a castle on a rock, a long beach and a flat seafront promenade.",
    history: "Salobreña có lịch sử hơn 2.000 năm: người Phoenicia lập một cảng buôn ở đây, gọi là “Selambina”. Người Hồi giáo xây lâu đài trên đỉnh đồi; dưới thời vương triều Nasrid, lâu đài vừa là nơi nghỉ dưỡng vừa là nhà ngục hoàng gia, nơi các vua giam giữ những người thân bị thất sủng.\n\nNhà văn Washington Irving kể lại truyền thuyết “Ba nàng công chúa xinh đẹp” bị vua cha giam trong tháp lâu đài Salobreña để tránh xa thế gian. Vùng bờ biển này được gọi là “Costa Tropical” vì khí hậu ấm quanh năm: người Hồi giáo trồng mía từ thế kỷ 10, và ngày nay nơi đây trồng bơ, xoài và đặc biệt là na (chirimoya) — chín đúng vào mùa tháng 12.",
    eat: [
      { name: "El Peñón", tapas: "none", q: "Restaurante El Peñón, Salobreña", note: "Seafood restaurant built into the big rock on the beach. Great setting; reviews are mixed on food and price.", order: "pescaíto frito, grilled fish, seafood paella, espetos de sardinas" },
      { name: "Casa Emilio", tapas: "order", q: "Casa Emilio, Paseo Marítimo 5, Salobreña", note: "Beach bar that grew into a proper restaurant on the promenade. Known for octopus.", order: "pulpo (octopus), espetos de sardinas, pescaíto frito" },
      { name: "El Trasmallo", tapas: "none", q: "Restaurante El Trasmallo, Salobreña", note: "Seafront restaurant whose speciality is red tuna fillet.", order: "atún rojo (red tuna), grilled fish of the day" },
      { name: "Verdejo", tapas: "none", q: "Restaurante Verdejo, Paseo Marítimo 2, Salobreña", note: "On the promenade (Edificio Venus), recommended for rice dishes and fish.", order: "arroz (seafood rice, for 2+), pescado a la plancha" }
    ],
    try: ["espetos", "pescaito", "boquerones", "chirimoya"],
    buy: ["Chirimoyas (custard apples) from a fruit stall — the local speciality", "Rum from Motril (Costa Tropical sugar-cane rum, e.g. Ron Montero)"]
  },
  "almunecar": {
    city: "daytrip",
    es: "Almuñécar",
    en: "Almuñécar (Roman & Moorish beach town)",
    vi: "Thị trấn biển Almuñécar",
    q: "Almuñécar, Granada",
    visit: "About 1 hour 10 minutes south of Granada. Seafront promenades, a castle and Roman ruins; a bit bigger and livelier than Salobreña.",
    history: "Người Phoenicia lập thành phố “Sexi” ở đây từ khoảng thế kỷ 8 trước Công nguyên. Người La Mã gọi là “Sexi Firmum Iulium” và xây những nhà máy muối cá khổng lồ để làm nước mắm “garum” — loại nước chấm làm từ cá lên men rất được ưa chuộng ở Rome (nghe khá giống nước mắm Việt Nam!). Bạn vẫn có thể thấy tàn tích các bể muối cá và cầu dẫn nước La Mã.\n\nNăm 755, hoàng tử Abd al-Rahman I — người sống sót duy nhất của vương triều Umayyad ở Damascus — đổ bộ lên bờ biển này rồi lập nên Tiểu vương quốc Córdoba, mở đầu thời kỳ huy hoàng của Al-Andalus. Tượng của ông đứng trên đường dạo ven biển.",
    eat: [
      { name: "Mar de Plata", tapas: "none", q: "Restaurante Mar de Plata, Almuñécar", note: "Seafood specialist near San Cristóbal beach with outdoor tables. Known for black squid-ink rice.", order: "arroz negro (squid-ink rice), gambas, grilled fish" },
      { name: "Lute y Jesús", tapas: "order", q: "Lute y Jesús, Playa de San Cristóbal, Almuñécar", note: "Classic fried-fish place on San Cristóbal beach.", order: "pescaíto frito, boquerones, calamares" },
      { name: "Casa Paco", tapas: "none", q: "Casa Paco, Almuñécar", note: "Beach restaurant at the far end of San Cristóbal, toward La China beach.", order: "espetos de sardinas, grilled fish of the day" }
    ],
    try: ["espetos", "pescaito", "chirimoya"],
    buy: ["Chirimoyas and avocados", "Tropical-fruit jams"]
  },
  "alpujarra": {
    city: "daytrip",
    es: "Las Alpujarras: Pampaneira, Bubión y Capileira",
    en: "The Alpujarra mountain villages",
    vi: "Làng trắng vùng núi Alpujarra",
    q: "Pampaneira, Granada",
    visit: "About 1 h 10 min each way; the last part is a winding mountain road — drive slowly. Pampaneira is the easiest village to walk. It can be cold in December: bring warm layers.",
    history: "Alpujarra là vùng thung lũng nằm trên sườn nam dãy núi Sierra Nevada. Sau khi mất Granada năm 1492, vua Boabdil được ban cho vùng đất này, và nơi đây trở thành chốn nương náu cuối cùng của người Hồi giáo. Năm 1568, người Morisco (người Hồi giáo bị ép cải đạo) nổi dậy chống lại nhà vua Công giáo trong cuộc “Khởi nghĩa Alpujarras” kéo dài hai năm. Sau khi bị dẹp, họ bị trục xuất, và các làng được đưa người từ miền bắc Tây Ban Nha đến ở.\n\nNhững ngôi làng trắng vẫn giữ kiến trúc của người Berber Bắc Phi: mái bằng phủ đất sét xám (launa), ống khói hình nấm, lối đi có mái che (tinao), và hệ thống kênh nước tưới ruộng bậc thang có từ thời Hồi giáo. Pampaneira, Bubión và Capileira nằm trong hẻm núi Poqueira, cách nhau chỉ vài phút lái xe.",
    eat: [
      { name: "Casa Diego (Pampaneira)", tapas: "none", q: "Restaurante Casa Diego, Pampaneira", note: "Upstairs terrace looking at the church on Plaza de la Libertad. Note: 'choto al ajillo' on the menu is goat kid.", order: "plato alpujarreño, migas, jamón de Trevélez" },
      { name: "Casa de la Abuela (Pampaneira)", tapas: "none", q: "Casa de la Abuela, Pampaneira", note: "Small family restaurant on a little square, open all day.", order: "plato alpujarreño, migas, solomillo (pork sirloin)" },
      { name: "Ruta del Mulhacén (Pampaneira)", tapas: "none", q: "Ruta del Mulhacén, Pampaneira", note: "Traditional Alpujarra food with a view terrace; has some vegetarian options.", order: "local stews, migas, jamón" }
    ],
    try: ["plato-alpujarreno", "jamon-trevelez", "migas", "vino-costa"],
    buy: ["Jarapas — colourful hand-woven rugs and blankets (Pampaneira has weaving workshops)", "Chocolate from Abuela Ili (chocolate shop in Pampaneira)", "Local honey and mountain herbs", "Jamón de Trevélez (but see the customs note before packing meat)"]
  },
  "guadix": {
    city: "daytrip",
    es: "Guadix",
    en: "Guadix (town of cave houses)",
    vi: "Thị trấn nhà hang Guadix",
    q: "Guadix, Granada",
    visit: "About 1 hour by train or car from Granada. Walk from the cathedral up to the Barrio de las Cuevas (cave quarter) and visit the cave interpretation centre.",
    history: "Guadix là một trong những thị trấn cổ nhất châu Âu. Người La Mã gọi là “Acci”; sau đó người Hồi giáo xây pháo đài Alcazaba ở đây vào thế kỷ 11 và gọi là “Wadi Ash” (Thung lũng Sông) — tên Guadix bắt nguồn từ đó. Nhà thờ chính tòa bằng đá màu hồng được xây trên nền nhà thờ Hồi giáo cũ.\n\nĐiều đặc biệt nhất là khu phố hang: khoảng 2.000 ngôi nhà được đào vào những đồi đất sét mềm, nhiều nhà vẫn có người ở. Bạn sẽ thấy những ống khói trắng mọc lên từ mặt đất. Nhà hang mát về mùa hè và ấm về mùa đông, nhiệt độ bên trong luôn khoảng 18–20°C.",
    eat: [
      { name: "La Bodeguilla", tapas: "free", q: "La Bodeguilla, Guadix", note: "Old-fashioned bar full of locals, praised for sherry and tapas.", order: "a glass of fino + tapa, migas (lamb is common in Guadix stews — ask)" },
      { name: "Bodegas Calatrava", tapas: "free", q: "Bodegas Calatrava, Guadix", note: "Popular wine bar with good tapas.", order: "a glass of local wine + tapa" },
      { name: "Búho Gastro-Bar", tapas: "order", q: "Búho Gastro-Bar, Guadix", note: "In the centre, with a good terrace and a long tapas menu.", order: "tapas, menú del día" }
    ],
    try: ["migas"],
    buy: ["Jarra accitana — Guadix's traditional decorated pottery jug"]
  },
  "malaga": {
    city: "daytrip",
    es: "Málaga",
    en: "Málaga",
    vi: "Thành phố biển Málaga",
    q: "Málaga Centro",
    visit: "About 1 h 10 min by train. Walk from the station into the old town: cathedral, Alcazaba fortress, Roman theatre, Picasso's birthplace, then the port promenade.",
    history: "Málaga do người Phoenicia lập ra gần 3.000 năm trước, sau đó trở thành thành phố La Mã (còn nhà hát La Mã ngay trung tâm). Người Hồi giáo xây pháo đài Alcazaba trên đồi vào thế kỷ 11; đây là cảng biển quan trọng nhất của vương quốc Nasrid cho đến năm 1487.\n\nNhà thờ chính tòa được gọi đùa là “La Manquita” (Cô gái Một tay) vì chỉ có một tháp chuông — tháp thứ hai chưa bao giờ được xây xong. Danh họa Pablo Picasso sinh ra ở đây năm 1881. Chợ Atarazanas được xây trên nền xưởng đóng tàu cũ thời Hồi giáo, và vẫn giữ lại cổng vòm Ả Rập.",
    eat: [
      { name: "Mercado de Atarazanas", tapas: "order", q: "Mercado Central de Atarazanas, Málaga", note: "Central market with tapas counters — great for fried fish.", order: "boquerones fritos, gambas, fresh fruit" },
      { name: "El Pimpi", tapas: "order", q: "El Pimpi, Málaga", note: "Famous old bodega next to the Roman theatre.", order: "a glass of sweet Málaga wine, tapas" },
      { name: "Casa Aranda", tapas: "none", q: "Casa Aranda, Málaga", note: "Churros & chocolate institution near the market.", order: "churros con chocolate" }
    ],
    try: ["boquerones", "espetos", "vino-malaga", "churros"],
    buy: ["A bottle of sweet Málaga wine", "Picasso museum shop gifts"]
  }
};
