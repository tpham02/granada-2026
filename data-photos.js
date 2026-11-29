// Photos from Wikipedia / Wikimedia Commons (tap the credit to see license)
const PHOTOS = {
 "puerto-lapice": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Plaza_Cosntituci%C3%B3n_Puerto_L%C3%A1pice_3.jpg/960px-Plaza_Cosntituci%C3%B3n_Puerto_L%C3%A1pice_3.jpg?utm_source=es.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "page": "https://es.wikipedia.org/wiki/Puerto_L%C3%A1pice",
  "file": "Plaza_Cosntitución_Puerto_Lápice_3.jpg"
 },
 "consuegra": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Consuegra_%2849081705347%29_%28cropped%29.jpg/960px-Consuegra_%2849081705347%29_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "page": "https://en.wikipedia.org/wiki/Consuegra",
  "file": "Consuegra_(49081705347)_(cropped).jpg"
 },
 "jaen-castle": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Ja%C3%A9n_-_Castillo.jpg/960px-Ja%C3%A9n_-_Castillo.jpg?utm_source=es.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "page": "https://es.wikipedia.org/wiki/Castillo_de_Santa_Catalina_(Ja%C3%A9n)",
  "file": "Jaén_-_Castillo.jpg"
 },
 "palacio-real": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Palacio_Real_de_Madrid_Julio_2016_%28cropped%29.jpg/960px-Palacio_Real_de_Madrid_Julio_2016_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "page": "https://en.wikipedia.org/wiki/Royal_Palace_of_Madrid",
  "file": "Palacio_Real_de_Madrid_Julio_2016_(cropped).jpg"
 },
 "plaza-mayor": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Madrid_Plaza_Mayor_%2848733706273%29.jpg/960px-Madrid_Plaza_Mayor_%2848733706273%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "page": "https://en.wikipedia.org/wiki/Plaza_Mayor,_Madrid",
  "file": "Madrid_Plaza_Mayor_(48733706273).jpg"
 },
 "puerta-sol": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/2026-09-03_-_Puerta_del_Sol_in_Madrid_Spain.jpg/960px-2026-09-03_-_Puerta_del_Sol_in_Madrid_Spain.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "page": "https://en.wikipedia.org/wiki/Puerta_del_Sol",
  "file": "2026-09-03_-_Puerta_del_Sol_in_Madrid_Spain.jpg"
 },
 "capilla-real": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Royal_Chapel_of_Granada_%28Spain%29.jpg/960px-Royal_Chapel_of_Granada_%28Spain%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "page": "https://en.wikipedia.org/wiki/Royal_Chapel_of_Granada",
  "file": "Royal_Chapel_of_Granada_(Spain).jpg"
 },
 "catedral": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Granada_-_Cathedral_Front.jpg/960px-Granada_-_Cathedral_Front.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "page": "https://en.wikipedia.org/wiki/Granada_Cathedral",
  "file": "Granada_-_Cathedral_Front.jpg"
 },
 "madraza": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Spain_Andalusia_Granada_BW_2015-10-25_13-14-26_7_7_1.jpg/960px-Spain_Andalusia_Granada_BW_2015-10-25_13-14-26_7_7_1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "page": "https://en.wikipedia.org/wiki/Madrasa_of_Granada",
  "file": "Spain_Andalusia_Granada_BW_2015-10-25_13-14-26_7_7_1.jpg"
 },
 "san-jeronimo": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Iglesia_de_San_Jer%C3%B3nimo_vista_desde_parque.jpg/960px-Iglesia_de_San_Jer%C3%B3nimo_vista_desde_parque.jpg?utm_source=es.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "page": "https://es.wikipedia.org/wiki/Real_Monasterio_de_San_Jer%C3%B3nimo_(Granada)",
  "file": "Iglesia_de_San_Jerónimo_vista_desde_parque.jpg"
 },
 "alcaiceria": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Entrada_a_la_alcaicer%C3%ADa_de_Granada.jpg/960px-Entrada_a_la_alcaicer%C3%ADa_de_Granada.jpg?utm_source=es.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "page": "https://es.wikipedia.org/wiki/Alcaicer%C3%ADa_de_Granada",
  "file": "Entrada_a_la_alcaicería_de_Granada.jpg"
 },
 "bib-rambla": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Spain_Andalusia_Granada_BW_2015-10-25_14-16-08.jpg/960px-Spain_Andalusia_Granada_BW_2015-10-25_14-16-08.jpg?utm_source=es.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "page": "https://es.wikipedia.org/wiki/Plaza_de_Bib-Rambla",
  "file": "Spain_Andalusia_Granada_BW_2015-10-25_14-16-08.jpg"
 },
 "corral-carbon": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/1/14/Corral_del_Carb%C3%B3n.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "page": "https://en.wikipedia.org/wiki/Corral_del_Carb%C3%B3n",
  "file": "Corral_del_Carbón.jpg"
 },
 "cuarto-real": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Cuarto_Real_de_Santo_Domingo_DSCF6308.jpg/960px-Cuarto_Real_de_Santo_Domingo_DSCF6308.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "page": "https://en.wikipedia.org/wiki/Cuarto_Real_de_Santo_Domingo",
  "file": "Cuarto_Real_de_Santo_Domingo_DSCF6308.jpg"
 },
 "campo-principe": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Granada_-_Iglesia_de_Santo_Domingo.jpg/960px-Granada_-_Iglesia_de_Santo_Domingo.jpg?utm_source=es.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "page": "https://es.wikipedia.org/wiki/Realejo-San_Mat%C3%ADas",
  "file": "Granada_-_Iglesia_de_Santo_Domingo.jpg"
 },
 "plaza-nueva": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Plaza_Nueva_de_Granada.jpg/960px-Plaza_Nueva_de_Granada.jpg?utm_source=es.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "page": "https://es.wikipedia.org/wiki/Plaza_Nueva_(Granada)",
  "file": "Plaza_Nueva_de_Granada.jpg"
 },
 "banuelo": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/El_Ba%C3%B1uelo._Sala_central.jpg/960px-El_Ba%C3%B1uelo._Sala_central.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "page": "https://en.wikipedia.org/wiki/El_Ba%C3%B1uelo",
  "file": "El_Bañuelo._Sala_central.jpg"
 },
 "paseo-tristes": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Paseo_de_los_Tristes_-_Granada.JPG/960px-Paseo_de_los_Tristes_-_Granada.JPG?utm_source=es.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "page": "https://es.wikipedia.org/wiki/Paseo_del_Padre_Manj%C3%B3n",
  "file": "Paseo_de_los_Tristes_-_Granada.JPG"
 },
 "mirador-san-nicolas": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/El_Albayz%C3%ADn_panorama_%282010%29.jpg/960px-El_Albayz%C3%ADn_panorama_%282010%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "page": "https://en.wikipedia.org/wiki/Albaic%C3%ADn",
  "file": "El_Albayzín_panorama_(2010).jpg"
 },
 "sacromonte": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Sacromonte_Nasrid_wall_Granada_Spain.jpg/960px-Sacromonte_Nasrid_wall_Granada_Spain.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "page": "https://en.wikipedia.org/wiki/Sacromonte",
  "file": "Sacromonte_Nasrid_wall_Granada_Spain.jpg"
 },
 "cave-museum": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Barrio_del_Sacromonte%2C_en_Granada_%28Espa%C3%B1a%29.jpg/960px-Barrio_del_Sacromonte%2C_en_Granada_%28Espa%C3%B1a%29.jpg?utm_source=es.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "page": "https://es.wikipedia.org/wiki/Sacromonte",
  "file": "Barrio_del_Sacromonte,_en_Granada_(España).jpg"
 },
 "faraona": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/4/44/Zambra-moriscos.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "page": "https://en.wikipedia.org/wiki/Zambra_(dance)",
  "file": "Zambra-moriscos.jpg"
 },
 "alhambra": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Dawn_Charles_V_Palace_Alhambra_Granada_Andalusia_Spain.jpg/960px-Dawn_Charles_V_Palace_Alhambra_Granada_Andalusia_Spain.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "page": "https://en.wikipedia.org/wiki/Alhambra",
  "file": "Dawn_Charles_V_Palace_Alhambra_Granada_Andalusia_Spain.jpg"
 },
 "nasrid": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Fountain_in_Patio_de_los_Leones%2C_Alhambra%2C_16.08.14.jpg/960px-Fountain_in_Patio_de_los_Leones%2C_Alhambra%2C_16.08.14.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "page": "https://en.wikipedia.org/wiki/Court_of_the_Lions",
  "file": "Fountain_in_Patio_de_los_Leones,_Alhambra,_16.08.14.jpg"
 },
 "generalife": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Patio_de_la_Acequia_%28Generalife%29_-_DSC07863_%28slightly_cropped_and_sharpened%29.jpg/960px-Patio_de_la_Acequia_%28Generalife%29_-_DSC07863_%28slightly_cropped_and_sharpened%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "page": "https://en.wikipedia.org/wiki/Generalife",
  "file": "Patio_de_la_Acequia_(Generalife)_-_DSC07863_(slightly_cropped_and_sharpened).jpg"
 },
 "salobrena": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/f/fc/Salobre%C3%B1a%2C_en_Granada_%28Espa%C3%B1a%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "page": "https://en.wikipedia.org/wiki/Salobre%C3%B1a",
  "file": "Salobreña,_en_Granada_(España).jpg"
 },
 "almunecar": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Almunecar.jpg/960px-Almunecar.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "page": "https://en.wikipedia.org/wiki/Almu%C3%B1%C3%A9car",
  "file": "Almunecar.jpg"
 },
 "alpujarra": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/f/fe/La_Alpujarra.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
  "page": "https://en.wikipedia.org/wiki/Alpujarras",
  "file": "La_Alpujarra.png"
 },
 "guadix": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Moorish_Castle_-_Cathedral_-_in_Guadix_Spain_-_panoramio.jpg/960px-Moorish_Castle_-_Cathedral_-_in_Guadix_Spain_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "page": "https://en.wikipedia.org/wiki/Guadix",
  "file": "Moorish_Castle_-_Cathedral_-_in_Guadix_Spain_-_panoramio.jpg"
 },
 "malaga": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Alcazaba_de_M%C3%A1laga_overview.jpg/960px-Alcazaba_de_M%C3%A1laga_overview.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
  "page": "https://en.wikipedia.org/wiki/Alcazaba_of_M%C3%A1laga",
  "file": "Alcazaba_de_Málaga_overview.jpg"
 }
};
// Hand-picked Wikimedia Commons files for places without a Wikipedia page photo
(function () {
  const enc = f => encodeURIComponent(f).replace(/'/g, "%27"); // ' would break CSS url('…')
  const fp = f => ({ src: "https://commons.wikimedia.org/wiki/Special:FilePath/" + enc(f) + "?width=900", page: "https://commons.wikimedia.org/wiki/File:" + enc(f), file: f });
  Object.assign(PHOTOS, {
    "consuegra": fp("Molinos de Consuegra, Consuegra (cropped).jpg"),
    "mad-airport": fp("Terminal 4 del aeropuerto de Madrid-Barajas, España, 2013-01-09, DD 01.jpg"),
    "jardines-salon": fp("Granada - Paseo del Salón.jpg"),
    "carrera-darro": fp("Carrera del Darro Granada Spain.jpg"),
    "plaza-larga": fp("Arco de las Pesas (Albaicin) DSCF2019.jpg"),
    "calderia": fp("Granada, Calle Calderería Nueva (1).jpg"),
    "alpujarra": fp("Pampaneira and Sierra Nevada (cropped).jpg"),
    "campo-principe": fp("Monumento del Santísimo Cristo de los Favores que se haya en el Campo del Príncipe de Granada.jpg"),
    "puerta-justicia": fp("Puerta_de_la_Justicia,_o_Bab_al-Shari'a_(la_Alhambra).jpg"),
    "carmen-martires": fp("Pavomartires.jpg"),
    "jardin-botanico": fp("JardinBotanicoGranada6.jpg"),
    "san-juan-dios": fp("Granada-Basílica_de_San_Juan_de_Dios-1-Fachada.JPG"),
    "cartuja": fp("Cartuja_de_Granada_Cupula_del_Sagrario.jpg"),
    "huerta-lorca": fp("Huerta_de_San_Vicente.jpg")
  });
})();
