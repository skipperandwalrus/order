// Skipper & Walrus — настройки анкеты заказа.
// Здесь меняются модели, цены, описания и фото. Остальную страницу трогать не нужно.
//
// Как устроена одна модель:
//   id       — короткое имя латиницей, без пробелов (не менять у существующих моделей)
//   name     — название, как его видит покупатель
//   price    — цена по меркам в евро, без доставки
//   sleeves  — true, если у модели есть рукава (тогда спрашиваем обхват передней лапы)
//   photo    — фото из папки images/
//   desc     — описание на трёх языках
//   colors   — только если у модели несколько цветов: у каждого свой id, оттенок кружка, название и фото
//   active   — false, чтобы временно скрыть модель из анкеты, не удаляя её

window.SW_CONFIG = {
  // Адрес приёмника заказов (Google-таблица). Заполняется при подключении отправки.
  endpoint: "https://script.google.com/macros/s/AKfycbyyw3Dyf0gaA3m03qSq0sBF_4E3Hh-NmvEt0AH1dbJFct2YIl5XyW5nnNj-7rcTvA4IuA/exec",

  models: [
    {
      id: "xmas",
      name: "Xmas Candy",
      price: 35,
      sleeves: true,
      photo: "images/xmas-candy.jpg",
      desc: {
        ru: "Красная флисовая кофта с белым воротником-стойкой",
        lv: "Sarkana flīsa jaka ar baltu stāvapkakli",
        en: "Red fleece jumper with a white stand-up collar"
      }
    },
    {
      id: "cocoa",
      name: "Cocoa",
      price: 35,
      sleeves: false,
      photo: "images/cocoa.jpg",
      desc: {
        ru: "Шоколадная флисовая безрукавка",
        lv: "Šokolādes krāsas flīsa veste",
        en: "Chocolate fleece vest"
      }
    },
    {
      id: "hood",
      name: "Hood Dog",
      price: 39,
      sleeves: true,
      photo: "images/hood-dog-navy.jpg",
      desc: {
        ru: "Худи с капюшоном, тёплый футер с начёсом",
        lv: "Hūdijs ar kapuci no silta trikotāža ar plūksnu",
        en: "Hoodie, warm brushed-back jersey"
      },
      colors: [
        { id: "blue", hex: "#8fb7dc", photo: "images/hood-dog-blue.jpg",
          name: { ru: "голубой", lv: "gaiši zils", en: "light blue" } },
        { id: "navy", hex: "#23325a", photo: "images/hood-dog-navy.jpg",
          name: { ru: "тёмно-синий", lv: "tumši zils", en: "navy" } }
      ]
    }
  ]
};
