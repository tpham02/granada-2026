// Bản tiếng Việt cho món ăn, quà lưu niệm và cửa hàng.
const VI_FOOD = {
  "habas-jamon": "Món đặc trưng của Granada: đậu tằm non xào với giăm bông thái hạt lựu.",
  "remojon": "Salad mùa đông gồm cam, cá tuyết muối, ô liu, hành và dầu ô liu — rất hợp tháng 12.",
  "berenjenas-miel": "Cà tím chiên giòn rưới mật mía sẫm màu. Vị ngọt mặn, rất Andalusia.",
  "salmorejo": "Súp kem đặc làm từ cà chua, bánh mì và tỏi, rắc trứng và giăm bông. Ăn lạnh.",
  "pescaito": "Cá nhỏ, mực và tôm tẩm bột mỏng chiên giòn. Vắt chanh lên trên.",
  "boquerones": "Cá cơm chiên giòn, hoặc cá cơm tươi ngâm giấm, tỏi và ngò tây.",
  "espetos": "Cá mòi xiên que nướng trên lửa củi trong một chiếc thuyền cũ trên cát. Món kinh điển vùng biển.",
  "gambas-pilpil": "Tôm sôi lăn tăn trong dầu ô liu với tỏi và chút ớt. Chấm bánh mì vào dầu.",
  "croquetas": "Bánh croquette nhân sốt béo, thường với giăm bông (jamón), gà (pollo) hoặc cá tuyết (bacalao).",
  "tortilla": "Trứng tráng dày với khoai tây và thường có hành. An toàn, đơn giản, đâu cũng có.",
  "jamon-iberico": "Giăm bông ướp khô từ heo đen Iberia, thái mỏng. 'De bellota' = heo ăn hạt sồi, loại ngon nhất.",
  "jamon-trevelez": "Giăm bông ướp trong không khí lạnh và khô của ngôi làng cao nhất Tây Ban Nha, vùng Alpujarra.",
  "plato-alpujarreno": "Khoai tây và ớt chuông chiên, trứng ốp, xúc xích chorizo, dồi huyết (morcilla) và giăm bông. Rất no — nên ăn chung.",
  "migas": "Món của người chăn cừu: vụn bánh mì hoặc bột semolina chiên với tỏi, chorizo hoặc thịt heo, đôi khi ăn kèm nho.",
  "pipirrana": "Cà chua, ớt xanh, hành thái nhỏ trộn nhiều dầu ô liu, thường có cá ngừ hoặc trứng.",
  "paella": "Chảo cơm nghệ tây với hải sản (de marisco) hoặc thập cẩm (mixta). Thường cho 2 người trở lên và chờ 20–30 phút.",
  "tostada": "Bữa sáng kiểu Andalusia: bánh mì nướng với cà chua xay và dầu ô liu. Thêm giăm bông cho ngon.",
  "chirimoya": "Trồng ở vùng biển Granada và đúng mùa vào tháng 12. Vị giống quả na Việt Nam nhưng béo hơn.",
  "pisto": "Cà chua, ớt chuông, bí ngòi và hành hầm lâu, thường có trứng ốp bên trên.",
  "queso-manchego": "Phô mai cứng làm từ sữa cừu vùng La Mancha. (Sữa cừu, không phải thịt cừu.)",
  "duelos": "Trứng bác với giăm bông và chorizo, được nhắc đến ngay chương đầu tiểu thuyết Don Quixote — món ăn ngày thứ Bảy ở La Mancha.",
  "bocadillo-calamares": "Món ăn vặt nổi tiếng nhất Madrid: khoanh mực chiên giòn kẹp bánh mì baguette.",
  "cocido": "Đậu gà, rau, thịt bò, gà và heo; ăn phần nước súp trước rồi đến thịt. Không có thịt cừu.",
  "pastela": "Bánh ngàn lớp nhân gà tẩm gia vị và hạnh nhân, rắc đường và quế.",
  "tajine-pollo": "Gà hầm chậm với chanh và ô liu hoặc với mận khô. Kiểm tra thực đơn ghi pollo (gà), không phải cordero (cừu).",
  "cuscus": "Hạt semolina hấp ăn với rau hầm. Hãy gọi loại gà hoặc rau — mặc định thường là thịt cừu.",
  "churros": "Que bột chiên chấm sô-cô-la nóng đặc. 'Porras' là loại to hơn.",
  "piononos": "Bánh bông lan cuộn nhỏ tẩm siro, phủ kem nướng cháy mặt. Ra đời ở tiệm Casa Ysla, thị trấn Santa Fe năm 1897.",
  "turron": "Kẹo nougat hạnh nhân, loại cứng (de Alicante) hoặc mềm (de Jijona). Tháng 12 đâu cũng bán.",
  "polvorones": "Bánh hạnh nhân Giáng sinh tan ngay trong miệng. Bóp nhẹ trong giấy gói trước khi mở.",
  "cana": "Món gọi quen thuộc nhất. Ở Granada mỗi ly đồ uống đều kèm một đĩa tapas miễn phí.",
  "alhambra-beer": "Nấu ở Granada từ năm 1925. Thử loại 'Reserva 1925' chai xanh.",
  "tinto-verano": "Nhẹ và mát, người địa phương rất thích. Gọi 'con limón' (pha soda chanh).",
  "vermut": "Rượu vermouth đỏ ngọt với đá và lát cam — món khai vị kinh điển buổi trưa.",
  "vino-granada": "Gọi 'un vino de aquí' (một ly vang địa phương). Granada có vùng vang riêng.",
  "vino-costa": "Rượu vang màu hồng, kiểu nhà làm mộc mạc từ đồi núi Alpujarra.",
  "vino-mancha": "Vang đỏ dễ uống từ vùng rượu vang lớn nhất Tây Ban Nha (nhưng nhớ là đang lái xe!).",
  "vino-malaga": "Vang tráng miệng ngọt vị nho khô. Ở El Pimpi rót thẳng từ thùng.",
  "cafe-con-leche": "Giống latte. 'Un cortado' = espresso nhỏ thêm chút sữa; 'un solo' = espresso.",
  "chocolate": "Sô-cô-la nóng kiểu Tây Ban Nha đặc đến mức chấm churros được.",
  "te-moruno": "Trà xanh với lá bạc hà tươi, rót từ trên cao. Gọi 'con poco azúcar' (ít đường).",
  "mosto": "Nước nho ép — người không uống rượu thường gọi món này. Vẫn được kèm tapas miễn phí.",
  "manzanilla-tea": "Cẩn thận: chỉ nói 'manzanilla' có thể bị hiểu là rượu sherry khô! Nói 'infusión de manzanilla' để gọi trà hoa cúc.",
  "zumo": "Nước cam Andalusia vắt tươi vào bữa sáng."
};

// Theo thứ tự SOUVENIRS
const VI_SOUVENIRS = [
  { where: "Cerámica Fajalauza & Albayzín Cerámica (Albaicín), El Corralón; hàng nhái rẻ hơn ở chợ Alcaicería", note: "Gốm riêng của Granada: men trắng vẽ xanh lá và xanh dương, thường có hình quả lựu." },
  { where: "Laguna Taracea (số 30 phố Calle Real de la Alhambra), Artesanías González", note: "Kỹ thuật thời Nasrid: khảm gỗ, xương và xà cừ thành hoa văn hình sao." },
  { where: "Tienda de la Alhambra (phố Reyes Católicos), Artesanías Medina (Bib-Rambla)", note: "Granada nghĩa là “quả lựu”, nên hình quả lựu có ở khắp nơi, từ gạch men đến cột chắn đường." },
  { where: "Casa Ysla, đại lộ Constitución, Granada", note: "Một hộp 6 chiếc để được một hai ngày. Nên mua vào cuối chuyến." },
  { where: "Pampaneira (Alpujarra)", note: "Thảm và chăn dệt từ vải vụn nhiều màu trên khung dệt truyền thống." },
  { where: "Vùng quanh Parador de Jaén, quầy Club del Gourmet ở El Corte Inglés (Puerta Real), La Oliva, Mercadona (loại lon giá rẻ)", note: "Dầu nguyên chất (AOVE), giống Picual. Loại đóng lon để hành lý ký gửi là an toàn nhất." },
  { where: "Consuegra, Puerto Lápice, Madrid", note: "Tìm nhãn 'D.O.P. Azafrán de La Mancha'. Nhẹ, nhỏ gọn và là món quà quý." },
  { where: "Casa Mira (Madrid), siêu thị nào cũng có", note: "Bánh kẹo Giáng sinh dễ mang theo. Siêu thị (Mercadona, El Corte Inglés) bán rẻ." },
  { where: "Phố Calderería", note: "Vui mắt, nhiều màu sắc và rẻ. So giá vài tiệm trước khi mua." },
  { where: "Sacromonte, chợ Alcaicería", note: "Quạt vẽ tay là món quà nhỏ xinh." },
  { where: "Casa Hernanz, phố Toledo, Madrid", note: "Giày đế cói truyền thống từ một tiệm lâu đời ở Madrid." },
  { where: "Các ki-ốt bán vé số; Doña Manolita (Madrid)", note: "Giải 'El Gordo' (giải béo) xổ ngày 22/12. Mua một 'décimo' (một phần mười tờ vé) làm kỷ niệm cho vui." }
];

const VI_CUSTOMS_NOTE = "Trước khi xếp hành lý: Mỹ không cho mang giăm bông, chorizo hay các loại thịt Tây Ban Nha khác trong hành lý, kể cả loại hút chân không. Phô mai cứng, dầu ô liu, nghệ tây, turrón và rượu vang thường không sao (nhớ khai báo thực phẩm). Ba Mẹ cũng nên kiểm tra quy định của nơi mình bay về.";

// Theo thứ tự SHOPS: địa chỉ, bán gì, giờ mở cửa
const VI_SHOPS = [
  { addr: "Số 98 phố Acera del Darro", what: "Chuỗi siêu thị lớn nhất Tây Ban Nha: trái cây, bánh mì, giăm bông, phô mai, dầu ô liu, rượu vang, nước, sữa giá rẻ. Tiện mua đồ ăn sáng.", hours: "Thứ Hai–thứ Bảy khoảng 09:00–21:30; đóng cửa Chủ nhật & ngày lễ" },
  { addr: "Số 20–22 phố Carrera del Genil, cạnh Puerta Real", what: "Trung tâm thương mại có siêu thị (đồ ăn làm sẵn, trái cây, bánh mì) và quầy đặc sản bán dầu ô liu, nghệ tây, turrón đóng hộp quà. Có nhà vệ sinh và quán cà phê.", hours: "Thứ Hai–thứ Bảy khoảng 10:00–22:00; Chủ nhật/ngày lễ thường đóng — kiểm tra" },
  { addr: "Số 16 phố Nueva San Antón", what: "Siêu thị nhỏ mở cửa lâu: đồ uống, đồ ăn vặt, sữa, trái cây, đồ thiết yếu.", hours: "Mở cửa lâu; kiểm tra giờ ngày lễ" },
  { addr: "Phố Cristo de San Agustín, cạnh Nhà thờ lớn", what: "Chợ trong nhà: trái cây tươi (thử chirimoya), ô liu, phô mai, giăm bông, cá. Quầy Charcutería Antigua Alacena bên trong bán phô mai và giăm bông.", hours: "Nên đi buổi sáng; đóng cửa Chủ nhật" },
  { addr: "Khu Realejo (gần Airbnb)", what: "Cửa hàng đồ nguội trong khu phố: phô mai, giăm bông, đồ ăn làm sẵn, rượu vang, bia, mứt và dầu ô liu.", hours: "Giờ hành chính; đóng cửa Chủ nhật" },
  { addr: "Khu Realejo", what: "Cửa hàng hữu cơ nhỏ của một gia đình: trái cây, rau, bánh mì, sản phẩm tự nhiên.", hours: "Giờ hành chính" },
  { addr: "Có ở hầu hết các phố trong khu Realejo và trung tâm", what: "Tiệm tạp hóa nhỏ, thường mở muộn và cả Chủ nhật, ngày lễ: nước, sữa, bánh mì, trái cây, đồ ăn vặt, bia. Giá cao hơn một chút.", hours: "Thường mở đến 22:00 hoặc muộn hơn, mỗi ngày" },
  { addr: "Tìm biển chữ thập màu xanh lá", what: "Thuốc đau đầu, băng dán, thuốc đau bụng. Dược sĩ tư vấn tốt. Ban đêm và ngày lễ, mỗi khu có một nhà thuốc trực ('farmacia de guardia'); địa chỉ được dán ở cửa mọi nhà thuốc.", hours: "Thường 09:30–14:00 & 17:00–20:30" },
  { addr: "Số 30 phố Calle Real de la Alhambra (trong khuôn viên Alhambra)", what: "Xưởng gia đình làm hộp, bàn cờ và khay gỗ khảm từ năm 1877. Taracea thủ công thật sự; đôi khi được xem thợ làm.", hours: "Ban ngày; ở khu vào tự do phía nam Alhambra" },
  { addr: "Gần Alhambra (trên đường đi lên)", what: "Bàn cờ, hộp và lót ly gỗ khảm taracea làm thủ công.", hours: "Giờ hành chính" },
  { addr: "Phố Reyes Católicos (trong thành phố) và trong Alhambra", what: "Sách (có sách tiếng Anh), gạch men, quà hình quả lựu, khăn và bản sao hoa văn Nasrid. Mua đồ lớn thì đọc kỹ điều kiện gửi hàng.", hours: "Giờ hành chính" },
  { addr: "Số 2 phố Fajalauza / đường Carretera de Murcia, trên đỉnh Albaicín", what: "Xưởng gốm lịch sử đã đặt tên cho dòng gốm xanh lá–xanh dương của Granada. Đi taxi — ở trên cao.", hours: "Giờ làm việc của xưởng — kiểm tra" },
  { addr: "Khu Albaicín", what: "Hai cửa hàng chuyên gốm Fajalauza: đĩa, bát, gạch men.", hours: "Giờ hành chính" },
  { addr: "Chợ Alcaicería (cạnh Nhà thờ lớn)", what: "Đèn lồng kiểu Ma-rốc và đồ trang trí nhà cửa.", hours: "Giờ hành chính" },
  { addr: "Chợ Alcaicería (cạnh Nhà thờ lớn)", what: "Đồ truyền thống, nhiều món do nghệ nhân địa phương làm. Tìm nhãn 'Hecho en Granada' (làm tại Granada): không phải món nào ghi 'artesanal' cũng là đồ thủ công.", hours: "Giờ hành chính" },
  { addr: "Quảng trường Bib-Rambla", what: "Mua quà một chỗ cho tiện: quạt, gốm, nam châm tủ lạnh, áo phông, bưu thiếp.", hours: "Giờ hành chính" },
  { addr: "Khu Albaicín", what: "Túi da, hộp gỗ, trống và các đồ thủ công Granada khác.", hours: "Giờ hành chính" },
  { addr: "Gần Plaza Nueva / phố Carrera del Darro", what: "Xà phòng và mỹ phẩm dầu ô liu của spa nhà tắm Ả Rập: quà nhẹ và xinh.", hours: "Ban ngày" },
  { addr: "Phố Calderería Nueva (rẽ từ phố Elvira)", what: "Đèn lồng, dép da (babuchas), gia vị và trà bạc hà. Bazar Ayoub ở phố Elvira gần đó có đồ cho mọi túi tiền.", hours: "Ban ngày & buổi tối" },
  { addr: "Số 48 đại lộ Constitución", what: "Quê hương của bánh pionono, bánh nhỏ tẩm siro phủ kem nướng của Granada. Hộp 6 chiếc để được một hai ngày.", hours: "Thường mở mỗi ngày — kiểm tra" },
  { addr: "Phố Reyes Católicos", what: "Tiệm bánh lâu đời: pionono, pastela (bánh gà ngọt mặn), bánh kẹo Giáng sinh. Có quán cà phê.", hours: "Thường mở mỗi ngày — kiểm tra" },
  { addr: "Đại lộ Constitución", what: "Tiệm bánh & cà phê gần Casa Ysla; hợp để ăn xế (merienda).", hours: "Thường mở mỗi ngày — kiểm tra" },
  { addr: "Số 43 phố Carrera del Darro", what: "Các nữ tu sống khép kín bán bánh kẹo Giáng sinh tự làm (chỉ từ tháng 11 đến Giáng sinh — đúng dịp). Bấm chuông và mua qua ô cửa xoay, không nhìn thấy các sơ.", hours: "Buổi sáng & chiều muộn; giờ thay đổi" },
  { addr: "Trung tâm (xem Maps)", what: "Cửa hàng đặc sản bán dầu ô liu ngon và rượu vang Tây Ban Nha; buổi tối có nếm thử. Hỏi mua dầu Jaén đóng lon.", hours: "Kiểm tra giờ" },
  { addr: "Số 12 Puerta del Sol", what: "Quạt làm tay, khăn choàng Manila, castanets và ô dù, từ năm 1823.", hours: "Thứ Hai–thứ Bảy 09:30–20:00" },
  { addr: "Số 6 quảng trường Canalejas", what: "Tiệm nhỏ nổi tiếng với kẹo hoa violet của Madrid, đựng trong hộp xinh. Quà rất nhẹ.", hours: "Thứ Hai–thứ Bảy" },
  { addr: "Phố Carrera de San Jerónimo", what: "Turrón (kẹo nougat Giáng sinh), bánh hạnh nhân marzipan và polvorones từ năm 1842. Tháng 12 thường phải xếp hàng.", hours: "Tháng 12 thường mở mỗi ngày" },
  { addr: "Số 12 phố Santiago", what: "Chuyên nghệ tây, cùng mật ong, dầu và mứt. Gần Cung điện Hoàng gia.", hours: "Giờ hành chính" },
  { addr: "Số 18 phố Toledo (gần Plaza Mayor)", what: "Giày cói espadrilles (alpargatas) làm tay đủ màu.", hours: "Thứ Hai–thứ Bảy; thường phải xếp hàng" },
  { addr: "Phố Isabel la Católica (gần Plaza de España)", what: "Tiệm lâu đời bán gốm Tây Ban Nha vẽ tay; mặt tiền ốp gạch men rất đáng chụp ảnh.", hours: "Thứ Hai–thứ Bảy" },
  { addr: "Phố Calle Mayor (gần Sol)", what: "Tiệm bánh và phòng trà kiểu xưa; bánh kẹo Giáng sinh và hộp quà đẹp.", hours: "Thường mở mỗi ngày — kiểm tra" },
  { addr: "Quảng trường Plaza Mayor (tòa nhà văn phòng du lịch)", what: "Cửa hàng đồ lưu niệm do nghệ nhân Madrid làm, trong tòa nhà có tranh vẽ trên Plaza Mayor.", hours: "Thường mở mỗi ngày — kiểm tra" },
  { addr: "Puerto Lápice (đường A-4)", what: "Phô mai manchego, nghệ tây, rượu vang và quà Don Quixote ngay chỗ dừng ăn trưa.", hours: "Theo giờ nhà hàng" }
];

const VI_SHOP_GROUPS = {
  grocery: "🛒 Siêu thị gần Airbnb", convenience: "🏪 Tiệm nhỏ, mở muộn & ngày lễ", souvenir: "🎁 Quà lưu niệm & đồ thủ công — Granada",
  sweets: "🍰 Bánh kẹo & đặc sản làm quà — Granada", madrid: "🇪🇸 Cửa hàng ở Madrid", road: "🚗 Trên đường đi"
};
const VI_SHOP_TIP = "Chủ nhật 6/12 và thứ Ba 8/12 là ngày lễ: phần lớn siêu thị đóng cửa. Mua đủ đồ vào thứ Bảy 5/12 (sau khi nhận phòng) và thứ Hai 7/12. Các tiệm tạp hóa nhỏ 'Alimentación' và vài cửa hàng tiện lợi vẫn mở.";
const VI_TAPAS_NOTE = "Tapas miễn phí là phong tục ở các quán bar Granada (cả Guadix và Jaén): gọi một ly đồ uống là được tặng kèm một đĩa nhỏ, mỗi lượt một món khác. Nhãn ở đây dựa theo phong tục đó, nên hãy hỏi lại khi gọi.";
