/**
 * Real goods: hand tools and electrics. The code is the SKU and the name of the
 * picture in /public/products. Names follow the finished product cards.
 *
 * PRICES: add `price` (KGS per piece) to a row and the shop shows it everywhere.
 * Without a price the product says «Цена по запросу».
 */
import type { Product } from "../mock/catalog";

type Row = {
  code: string;
  title: string;
  category: "otvertki" | "ruletki" | "shpateli" | "silovye-rozetki" | "domashnyaya-elektrika" | "svetilniki" | "ugolniki" | "dushevye-leyki";
  kind: string;
  size?: string;
  brand?: string;
  price?: number;
  /** the customer has to choose one, e.g. a colour or a tip */
  option?: { label: string; values: string[] };
  specs?: [string, string][];
};

const KGS_PER_USD = 87.4;

const TIP = { label: "Наконечник", values: ["Крест (жёлтая)", "Шлиц (зелёная)"] };
const color = (...values: string[]) => ({ label: "Цвет", values });
const CRV: [string, string] = ["Материал", "Сталь CR-V"];

const ROWS: Row[] = [
  // Отвёртки
  { code: "0001", title: "Отвёртка двусторонняя, крест и шлиц", category: "otvertki", kind: "Двусторонняя", option: color("Янтарный", "Красный"), specs: [["Стержень", "Съёмный"], ["Рукоятка", "Резиновая"]] },
  { code: "0002", title: "Отвёртка JIA XIAO двусторонняя, малая", category: "otvertki", kind: "Двусторонняя", brand: "JIA XIAO", option: color("Зелёный", "Оранжевый", "Жёлтый"), specs: [["Наконечник", "Крест и шлиц"], ["Стержень", "Съёмный"]] },
  { code: "0003", title: "Отвёртка Wynn's W0393, 75 мм", category: "otvertki", kind: "Крестовая / шлицевая", size: "75 мм", brand: "Wynn's", option: TIP },
  { code: "0004", title: "Отвёртка Wynn's W0393, 125 мм", category: "otvertki", kind: "Крестовая / шлицевая", size: "125 мм", brand: "Wynn's", option: TIP },
  { code: "0005", title: "Отвёртка Wynn's W0393, 100 мм", category: "otvertki", kind: "Крестовая / шлицевая", size: "100 мм", brand: "Wynn's", option: TIP },
  { code: "0006", title: "Отвёртка XITELI 0842 шлицевая", category: "otvertki", kind: "Шлицевая", brand: "XITELI", specs: [CRV, ["Рукоятка", "Резиновая"]] },
  { code: "0007", title: "Отвёртка Wynn's W0394 шлицевая, 75 мм", category: "otvertki", kind: "Шлицевая", size: "75 мм", brand: "Wynn's", specs: [["Рукоятка", "Прозрачная"]] },
  { code: "0008", title: "Отвёртка Wynn's W0394 шлицевая, 100 мм", category: "otvertki", kind: "Шлицевая", size: "100 мм", brand: "Wynn's", specs: [CRV, ["Наконечник", "Магнитный"], ["Рукоятка", "Прозрачная"]] },
  { code: "0009", title: "Отвёртка Wynn's W0394 шлицевая, 125 мм", category: "otvertki", kind: "Шлицевая", size: "125 мм", brand: "Wynn's", specs: [CRV, ["Наконечник", "Магнитный"], ["Рукоятка", "Прозрачная"]] },
  { code: "0010", title: "Отвёртка XITELI 0842 шлицевая, удлинённая", category: "otvertki", kind: "Шлицевая", brand: "XITELI", specs: [CRV, ["Стержень", "Длинный"], ["Рукоятка", "Резиновая"]] },
  { code: "0011", title: "Отвёртка XITELI 0857 шлицевая, сине-белая", category: "otvertki", kind: "Шлицевая", brand: "XITELI", specs: [CRV] },
  { code: "0012", title: "Отвёртка JIA XIAO двусторонняя, крест и шлиц", category: "otvertki", kind: "Двусторонняя", brand: "JIA XIAO", option: color("Зелёный", "Жёлтый", "Красный"), specs: [["Стержень", "Съёмный"]] },
  { code: "0013", title: "Отвёртка Wynn's W4402D шлицевая, 3×150 мм", category: "otvertki", kind: "Шлицевая", size: "3×150 мм", brand: "Wynn's" },
  { code: "0014", title: "Отвёртка Wynn's W4402F шлицевая, 5×100 мм", category: "otvertki", kind: "Шлицевая", size: "5×100 мм", brand: "Wynn's" },
  { code: "0015", title: "Отвёртка XITELI шлицевая, удлинённая, сине-серая", category: "otvertki", kind: "Шлицевая", brand: "XITELI", specs: [CRV, ["Стержень", "Длинный"]] },
  { code: "0016", title: "Отвёртка двусторонняя SL/PH, 6×200 мм", category: "otvertki", kind: "Двусторонняя", size: "6×200 мм", specs: [["Рукоятка", "Рельефная, красно-чёрная"]] },
  { code: "0017", title: "Отвёртка Т-образная с храповым механизмом", category: "otvertki", kind: "Двусторонняя", specs: [["Стержень", "Телескопический"], ["Механизм", "Храповой, реверсивный"]] },

  // Рулетки
  { code: "0018", title: "Рулетка KAIDA, 3 м", category: "ruletki", kind: "Строительная", size: "3 м", brand: "KAIDA" },
  { code: "0019", title: "Рулетка KAIDA, 5 м", category: "ruletki", kind: "Строительная", size: "5 м", brand: "KAIDA" },
  { code: "0020", title: "Рулетка KAIDA, 7,5 м", category: "ruletki", kind: "Строительная", size: "7,5 м", brand: "KAIDA" },
  { code: "0090", title: "Рулетка KAIDA, 10 м", category: "ruletki", kind: "Строительная", size: "10 м", brand: "KAIDA" },
  { code: "0021", title: "Рулетка ЭЛИТА, 3 м", category: "ruletki", kind: "Строительная", size: "3 м", brand: "ЭЛИТА", specs: [["Корпус", "Обрезиненный"]] },
  { code: "0022", title: "Рулетка ЭЛИТА, 5 м", category: "ruletki", kind: "Строительная", size: "5 м", brand: "ЭЛИТА", specs: [["Корпус", "Обрезиненный"]] },
  { code: "0023", title: "Рулетка Ракета, 3 м × 16 мм", category: "ruletki", kind: "Строительная", size: "3 м", brand: "Ракета", specs: [["Ширина ленты", "16 мм"], ["Корпус", "Обрезиненный"]] },
  { code: "0024", title: "Рулетка Ракета, 5 м × 25 мм", category: "ruletki", kind: "Строительная", size: "5 м", brand: "Ракета", specs: [["Ширина ленты", "25 мм"], ["Корпус", "Обрезиненный"]] },
  { code: "0025", title: "Рулетка Ракета, 10 м × 25 мм", category: "ruletki", kind: "Строительная", size: "10 м", brand: "Ракета", specs: [["Ширина ленты", "25 мм"], ["Корпус", "Обрезиненный"]] },
  { code: "0026", title: "Рулетка Ракета, 3 м × 16 мм, прозрачный корпус", category: "ruletki", kind: "Строительная", size: "3 м", brand: "Ракета", specs: [["Ширина ленты", "16 мм"], ["Корпус", "Прозрачный"]] },
  { code: "0027", title: "Рулетка Ракета, 5 м × 19 мм, прозрачный корпус", category: "ruletki", kind: "Строительная", size: "5 м", brand: "Ракета", specs: [["Ширина ленты", "19 мм"], ["Корпус", "Прозрачный"]] },
  { code: "0028", title: "Рулетка Ракета, 10 м × 25 мм, прозрачный корпус", category: "ruletki", kind: "Строительная", size: "10 м", brand: "Ракета", specs: [["Ширина ленты", "25 мм"], ["Корпус", "Прозрачный"]] },
  { code: "0029", title: "Рулетка Professional, 3 м × 16 мм", category: "ruletki", kind: "Строительная", size: "3 м", brand: "Professional", specs: [["Ширина ленты", "16 мм"], ["Корпус", "Обрезиненный"]] },
  { code: "0030", title: "Рулетка Professional, 5 м × 19 мм", category: "ruletki", kind: "Строительная", size: "5 м", brand: "Professional", specs: [["Ширина ленты", "19 мм"], ["Корпус", "Обрезиненный"]] },
  { code: "0031", title: "Рулетка Professional, 10 м × 25 мм", category: "ruletki", kind: "Строительная", size: "10 м", brand: "Professional", specs: [["Ширина ленты", "25 мм"], ["Корпус", "Обрезиненный"]] },
  { code: "0032", title: "Рулетка TOYO SEIKO, 3 м × 16 мм", category: "ruletki", kind: "Строительная", size: "3 м", brand: "TOYO SEIKO", specs: [["Ширина ленты", "16 мм"], ["Корпус", "Обрезиненный"], ["Класс точности", "II"]] },
  { code: "0033", title: "Рулетка TOYOSEIKO, 7,5 м × 25 мм", category: "ruletki", kind: "Строительная", size: "7,5 м", brand: "TOYO SEIKO", specs: [["Ширина ленты", "25 мм"], ["Корпус", "Обрезиненный"], ["Класс точности", "II"]] },
  { code: "0098", title: "Рулетка TOTAL, 3 м × 16 мм", category: "ruletki", kind: "Строительная", size: "3 м", brand: "TOTAL", specs: [["Ширина ленты", "16 мм"], ["Лента", "Стальная"]] },
  { code: "0038", title: "Рулетка TOTAL, 5 м × 19 мм", category: "ruletki", kind: "Строительная", size: "5 м", brand: "TOTAL", specs: [["Ширина ленты", "19 мм"], ["Лента", "Стальная"]] },
  { code: "0270", title: "Рулетка геодезическая, 30 м, закрытый корпус", category: "ruletki", kind: "Геодезическая", size: "30 м", option: color("Жёлтый", "Синий"), specs: [["Смотка", "Складная ручка"]] },
  { code: "0036", title: "Рулетка геодезическая, 50 м, закрытый корпус", category: "ruletki", kind: "Геодезическая", size: "50 м", option: color("Жёлтый", "Синий"), specs: [["Смотка", "Складная ручка"]] },
  { code: "0271", title: "Рулетка геодезическая, 30 м, синяя рамка", category: "ruletki", kind: "Геодезическая", size: "30 м", specs: [["Смотка", "Ручка быстрой смотки"], ["Наконечник", "Металлический"]] },
  { code: "0037", title: "Рулетка геодезическая, 50 м, синяя рамка", category: "ruletki", kind: "Геодезическая", size: "50 м", specs: [["Смотка", "Ручка быстрой смотки"], ["Наконечник", "Металлический"]] },
  { code: "0034", title: "Рулетка геодезическая, 50 м, открытая рамка", category: "ruletki", kind: "Геодезическая", size: "50 м", specs: [["Смотка", "Ручка быстрой смотки"], ["Наконечник", "Для грунта"]] },
  { code: "0039", title: "Рулетка геодезическая, 100 м, открытая рамка", category: "ruletki", kind: "Геодезическая", size: "100 м", specs: [["Смотка", "Ручка быстрой смотки"], ["Наконечник", "Для грунта"]] },
  { code: "0035", title: "Рулетка геодезическая TOTAL, 100 м × 12,5 мм", category: "ruletki", kind: "Геодезическая", size: "100 м", brand: "TOTAL", specs: [["Ширина ленты", "12,5 мм"], ["Лента", "Стекловолоконная"], ["Наконечник", "Для грунта"]] },

  // Шпатели и штукатурный инструмент
  { code: "0040", title: "Шпатель нержавеющий SCRAPER, 200 мм", category: "shpateli", kind: "Шпатель", size: "200 мм", brand: "SCRAPER", specs: [["Полотно", "Нержавеющая сталь"]] },
  { code: "0041", title: "Шпатель нержавеющий SCRAPER, 250 мм", category: "shpateli", kind: "Шпатель", size: "250 мм", brand: "SCRAPER", specs: [["Полотно", "Нержавеющая сталь"]] },
  { code: "0042", title: "Шпатель нержавеющий SCRAPER, 300 мм", category: "shpateli", kind: "Шпатель", size: "300 мм", brand: "SCRAPER", specs: [["Полотно", "Нержавеющая сталь"]] },
  { code: "0043", title: "Шпатель нержавеющий SCRAPER, 400 мм", category: "shpateli", kind: "Шпатель", size: "400 мм", brand: "SCRAPER", specs: [["Полотно", "Нержавеющая сталь"]] },
  { code: "0044", title: "Шпатель фасадный Ракета Professional, 150 мм", category: "shpateli", kind: "Шпатель", size: "150 мм", brand: "Ракета", specs: [["Полотно", "Нержавеющая сталь"]] },
  { code: "0045", title: "Шпатель фасадный Ракета Professional, 200 мм", category: "shpateli", kind: "Шпатель", size: "200 мм", brand: "Ракета", specs: [["Полотно", "Нержавеющая сталь"]] },
  { code: "0046", title: "Шпатель фасадный Ракета Professional, 250 мм", category: "shpateli", kind: "Шпатель", size: "250 мм", brand: "Ракета", specs: [["Полотно", "Нержавеющая сталь"]] },
  { code: "0047", title: "Шпатель фасадный Ракета Professional, 300 мм", category: "shpateli", kind: "Шпатель", size: "300 мм", brand: "Ракета", specs: [["Полотно", "Нержавеющая сталь"]] },
  { code: "0048", title: "Кельма штукатурная Ракета, прямоугольная", category: "shpateli", kind: "Кельма", brand: "Ракета", specs: [["Рукоятка", "Рельефная"]] },
  { code: "0049", title: "Кельма штукатурная Ракета, «сердечко»", category: "shpateli", kind: "Кельма", brand: "Ракета", specs: [["Рукоятка", "Рельефная"]] },
  { code: "0277", title: "Кельма штукатурная Ракета, треугольная", category: "shpateli", kind: "Кельма", brand: "Ракета", specs: [["Рукоятка", "Рельефная"]] },
  { code: "0304", title: "Мастерок угловой matrix для внешних углов, 80×60×60 мм", category: "shpateli", kind: "Кельма", size: "80×60×60 мм", brand: "matrix", specs: [["Полотно", "Нержавеющая сталь"], ["Рукоятка", "Деревянная"]] },
  { code: "0050", title: "Ковш штукатурный Ракета", category: "shpateli", kind: "Ковш", brand: "Ракета", specs: [["Чаша", "Металлическая"], ["Рукоятка", "Пластиковая"]] },
  { code: "0276", title: "Гладилка штукатурная TOTAL, 280×130 мм", category: "shpateli", kind: "Гладилка", size: "280×130 мм", brand: "TOTAL", specs: [["Полотно", "Нержавеющая сталь"]] },
  { code: "0051", title: "Гладилка зубчатая TOTAL, 280×130 мм, зуб 10×10", category: "shpateli", kind: "Гладилка", size: "280×130 мм", brand: "TOTAL", specs: [["Полотно", "Нержавеющая сталь"], ["Зуб", "10×10 мм"]] },
  { code: "0274", title: "Гладилка штукатурная с красной ручкой", category: "shpateli", kind: "Гладилка", specs: [["Полотно", "Стальное"]] },
  { code: "0052", title: "Тёрка резиновая TOTAL для затирки швов, 240×100 мм", category: "shpateli", kind: "Тёрка", size: "240×100 мм", brand: "TOTAL", specs: [["Подошва", "Резиновая"]] },
  { code: "0275", title: "Тёрка губчатая TOTAL, 230×100 мм", category: "shpateli", kind: "Тёрка", size: "230×100 мм", brand: "TOTAL", specs: [["Подошва", "Губчатая резина"]] },

  // Силовые розетки и вилки
  { code: "0295", title: "Розетка силовая IP44, 16 А, 220–250 В, синяя", category: "silovye-rozetki", kind: "Розетка", size: "16 А", specs: [["Напряжение", "220–250 В"], ["Сеть", "Однофазная"], ["Защита", "IP44"], ["Стандарт", "IEC 309-2"]] },
  { code: "0058", title: "Розетка силовая KEMASI KMS-223, 32 А, 220–250 В", category: "silovye-rozetki", kind: "Розетка", size: "32 А", brand: "KEMASI", specs: [["Напряжение", "220–250 В"], ["Сеть", "Однофазная"], ["Стандарт", "IEC 309-2"]] },
  { code: "0060", title: "Розетка силовая KEMASI KMS-125, 32 А, 220–380 В", category: "silovye-rozetki", kind: "Розетка", size: "32 А", brand: "KEMASI", specs: [["Напряжение", "220–380 В"], ["Сеть", "Трёхфазная"], ["Стандарт", "IEC 309-2"]] },
  { code: "0297", title: "Розетка силовая KEMASI KMS-224, 32 А, 380–415 В", category: "silovye-rozetki", kind: "Розетка", size: "32 А", brand: "KEMASI", specs: [["Напряжение", "380–415 В"], ["Сеть", "Трёхфазная"], ["Стандарт", "IEC 309-2"]] },
  { code: "0296", title: "Розетка силовая IP44, 32 А, 380–415 В, красная", category: "silovye-rozetki", kind: "Розетка", size: "32 А", specs: [["Напряжение", "380–415 В"], ["Сеть", "Трёхфазная"], ["Защита", "IP44"]] },
  { code: "0059", title: "Розетка силовая KEMASI KMS-133, 63 А, 220–380 В", category: "silovye-rozetki", kind: "Розетка", size: "63 А", brand: "KEMASI", specs: [["Напряжение", "220–380 В"], ["Стандарт", "IEC 309-2"]] },
  { code: "0291", title: "Розетка силовая KEMASI KMS-134, 63 А, 380–415 В", category: "silovye-rozetki", kind: "Розетка", size: "63 А", brand: "KEMASI", specs: [["Напряжение", "380–415 В"], ["Сеть", "Трёхфазная"], ["Стандарт", "IEC 309-2"]] },
  { code: "0053", title: "Розетка силовая KEMASI KMS-235, 63 А, 380–415 В", category: "silovye-rozetki", kind: "Розетка", size: "63 А", brand: "KEMASI", specs: [["Напряжение", "380–415 В"], ["Сеть", "Трёхфазная"], ["Стандарт", "IEC 309-2"]] },
  { code: "0294", title: "Вилка кабельная KEMASI, 32 А, 220–250 В, синяя", category: "silovye-rozetki", kind: "Вилка", size: "32 А", brand: "KEMASI", specs: [["Напряжение", "220–250 В"], ["Сеть", "Однофазная"]] },
  { code: "0293", title: "Вилка кабельная KEMASI KMS-033, 63 А, 220–380 В", category: "silovye-rozetki", kind: "Вилка", size: "63 А", brand: "KEMASI", specs: [["Напряжение", "220–380 В"], ["Фиксация", "Накидная гайка"]] },
  { code: "0055", title: "Вилка кабельная KEMASI KMS-035, 63 А, 220–380 В", category: "silovye-rozetki", kind: "Вилка", size: "63 А", brand: "KEMASI", specs: [["Напряжение", "220–380 В"], ["Сеть", "Трёхфазная"], ["Фиксация", "Накидная гайка"]] },

  // Угольники
  { code: "0273", title: "Угольник строительный с уровнем, 25 см", category: "ugolniki", kind: "С уровнем", size: "25 см", specs: [["Материал", "Алюминий"], ["Шкала", "Сантиметры и дюймы"], ["Угол", "90°"]] },
  { code: "0075", title: "Угольник строительный с уровнем, 30 см", category: "ugolniki", kind: "С уровнем", size: "30 см", specs: [["Материал", "Алюминий"], ["Шкала", "Сантиметры и дюймы"], ["Угол", "90°"]] },
  { code: "0076", title: "Угольник строительный с уровнем, 40 см", category: "ugolniki", kind: "С уровнем", size: "40 см", specs: [["Материал", "Алюминий"], ["Шкала", "Сантиметры и дюймы"], ["Угол", "90°"]] },
  { code: "0077", title: "Угольник строительный с уровнем, 50 см", category: "ugolniki", kind: "С уровнем", size: "50 см", specs: [["Материал", "Алюминий"], ["Шкала", "Сантиметры и дюймы"], ["Угол", "90°"]] },
  { code: "0072", title: "Угольник слесарно-столярный, 25 см", category: "ugolniki", kind: "Слесарно-столярный", size: "25 см", specs: [["Материал", "Закалённая сталь"], ["Шкала", "Двусторонняя"], ["Угол", "90°"]] },
  { code: "0073", title: "Угольник слесарно-столярный, 40 см", category: "ugolniki", kind: "Слесарно-столярный", size: "40 см", specs: [["Материал", "Закалённая сталь"], ["Шкала", "Двусторонняя"], ["Угол", "90°"]] },
  { code: "0074", title: "Угольник слесарно-столярный, 50 см", category: "ugolniki", kind: "Слесарно-столярный", size: "50 см", specs: [["Материал", "Закалённая сталь"], ["Шкала", "Двусторонняя"], ["Угол", "90°"]] },
  { code: "0068", title: "Угольник магнитный для сварки, до 12 кг", category: "ugolniki", kind: "Магнитный", specs: [["Удержание", "До 12 кг"], ["Углы", "45°, 90°, 135°, 180°"]] },
  { code: "0069", title: "Угольник магнитный для сварки, до 22 кг", category: "ugolniki", kind: "Магнитный", specs: [["Удержание", "До 22 кг"], ["Углы", "45°, 90°, 135°, 180°"]] },
  { code: "0070", title: "Угольник магнитный для сварки, до 33 кг", category: "ugolniki", kind: "Магнитный", specs: [["Удержание", "До 33 кг"], ["Углы", "45°, 90°, 135°, 180°"]] },
  { code: "0071", title: "Угольник магнитный для сварки JINSHUAI-F75, до 33 кг", category: "ugolniki", kind: "Магнитный", brand: "JINSHUAI", specs: [["Удержание", "До 33 кг"], ["Углы", "45°, 90°, 135°"]] },

  // Душевые лейки
  { code: "0108", title: "Лейка душевая, 5 режимов, Ø 15 см, хром", category: "dushevye-leyki", kind: "Ручная", size: "Ø 15 см", specs: [["Режимы", "5"], ["Покрытие", "Хром"], ["Форсунки", "Силиконовые"]] },
  { code: "0111", title: "Верхний душ, Ø 20 см, чёрный матовый", category: "dushevye-leyki", kind: "Верхний душ", size: "Ø 20 см", specs: [["Цвет", "Чёрный матовый"], ["Форсунки", "Силиконовые"]] },
  { code: "0103", title: "Лейка душевая квадратная, хром", category: "dushevye-leyki", kind: "Ручная", specs: [["Форма", "Квадратная"], ["Покрытие", "Зеркальный хром"]] },
  { code: "0088", title: "Лейка душевая ZUBIN, Ø 85 мм, оранжевая", category: "dushevye-leyki", kind: "Ручная", size: "Ø 85 мм", brand: "ZUBIN", specs: [["Режимы", "Несколько"], ["Покрытие", "Хром"]] },
  { code: "0097", title: "Лейка душевая DISHI, 3 режима, салатовая", category: "dushevye-leyki", kind: "Ручная", brand: "DISHI", specs: [["Режимы", "3"], ["Покрытие", "Хром"]] },

  // Светильники и лампы
  { code: "0258", title: "Точечный светильник Lumin'arte хрустальный, золотой край", category: "svetilniki", kind: "Точечный", brand: "Lumin'arte", specs: [["Лампа", "GU5.3 / MR16"], ["Мощность лампы", "до 50 Вт"], ["Диаметр", "98 мм"]] },
  { code: "0254", title: "Точечный светильник Lumin'arte «Цветок» с янтарными камнями", category: "svetilniki", kind: "Точечный", brand: "Lumin'arte", specs: [["Лампа", "GU5.3 / MR16"], ["Мощность лампы", "до 50 Вт"], ["Диаметр", "98 мм"]] },
  { code: "0256", title: "Точечный светильник Lumin'arte «Цветок», янтарный", category: "svetilniki", kind: "Точечный", brand: "Lumin'arte", specs: [["Лампа", "GU5.3 / MR16"], ["Мощность лампы", "до 50 Вт"], ["Диаметр", "98 мм"]] },
  { code: "0255", title: "Точечный светильник Lumin'arte золотой, с LED-подсветкой", category: "svetilniki", kind: "Точечный", brand: "Lumin'arte", specs: [["Лампа", "GU5.3 / MR16"], ["Мощность лампы", "до 50 Вт"], ["Диаметр", "98 мм"], ["Подсветка", "LED по контуру, 3 Вт"]] },
  { code: "0257", title: "Точечный светильник Lumin'arte «Розы», розовый, с LED-подсветкой", category: "svetilniki", kind: "Точечный", brand: "Lumin'arte", specs: [["Лампа", "GU5.3 / MR16"], ["Мощность лампы", "до 50 Вт"], ["Диаметр", "98 мм"], ["Подсветка", "LED по контуру, 3 Вт"]] },
  { code: "0244", title: "Светильник поворотный Lumin'arte, хром", category: "svetilniki", kind: "Точечный", brand: "Lumin'arte", specs: [["Лампа", "GU5.3 / MR16"], ["Мощность лампы", "до 50 Вт"], ["Диаметр", "92 мм"], ["Поворотный", "Да"]] },
  { code: "0243", title: "Светильник накладной YAKI Electric, модель 1041", category: "svetilniki", kind: "Накладной", brand: "YAKI Electric", specs: [["Цоколь", "E27"], ["Монтаж", "Потолок или стена"]] },
  { code: "0253", title: "Светильник линейный BM LED накладной, 10 Вт", category: "svetilniki", kind: "Линейный", size: "10 Вт", brand: "BM", specs: [["Монтаж", "Накладной"], ["Напряжение", "110–220 В"]] },
  { code: "0242", title: "LED-панель YAKI Electric 3 Вт, круглая, Ø 8 см", category: "svetilniki", kind: "LED-панель", size: "3 Вт", brand: "YAKI Electric", specs: [["Монтаж", "Встраиваемый"], ["Диаметр", "8 см"], ["Врезка", "6 см"], ["Напряжение", "85–265 В"]] },
  { code: "0251", title: "LED-панель BM LED 6 Вт, квадратная, 11×11 см", category: "svetilniki", kind: "LED-панель", size: "6 Вт", brand: "BM", specs: [["Размер", "11×11 см"], ["Напряжение", "85–268 В"], ["Экономия энергии", "До 80%"]] },
  { code: "0247", title: "LED-панель YAKI Electric 9 Вт, круглая, Ø 12 см", category: "svetilniki", kind: "LED-панель", size: "9 Вт", brand: "YAKI Electric", specs: [["Монтаж", "Встраиваемый"], ["Диаметр", "12 см"], ["Врезка", "10,5 см"], ["Напряжение", "85–265 В"]] },
  { code: "0241", title: "LED-панель YAKI Electric 15 Вт, круглая, Ø 19 см", category: "svetilniki", kind: "LED-панель", size: "15 Вт", brand: "YAKI Electric", specs: [["Монтаж", "Встраиваемый"], ["Диаметр", "19 см"], ["Врезка", "17 см"], ["Напряжение", "85–265 В"]] },
  { code: "0248", title: "LED-панель BM LED 15 Вт, круглая, Ø 19 см", category: "svetilniki", kind: "LED-панель", size: "15 Вт", brand: "BM", specs: [["Монтаж", "Встраиваемый"], ["Диаметр", "19 см"], ["Врезка", "16,5 см"], ["Напряжение", "85–268 В"]] },
  { code: "0240", title: "LED-панель YAKI Electric 24 Вт, круглая, Ø 29,5 см", category: "svetilniki", kind: "LED-панель", size: "24 Вт", brand: "YAKI Electric", specs: [["Монтаж", "Встраиваемый"], ["Диаметр", "29,5 см"], ["Врезка", "27 см"], ["Напряжение", "85–265 В"]] },
  { code: "0246", title: "LED-лампа T8, 10 Вт, 600 мм", category: "svetilniki", kind: "LED-лампа", size: "10 Вт", specs: [["Длина", "600 мм"], ["Напряжение", "165–265 В"]] },
  { code: "0249", title: "LED-лампа T8, 18 Вт, 900 мм", category: "svetilniki", kind: "LED-лампа", size: "18 Вт", specs: [["Длина", "900 мм"], ["Напряжение", "165–265 В"]] },
  { code: "0252", title: "LED-лампа BM LED 60 Вт, E27, холодный свет", category: "svetilniki", kind: "LED-лампа", size: "60 Вт", brand: "BM", specs: [["Цоколь", "E27"], ["Свет", "Холодный"], ["Экономия энергии", "80%"]] },

  // Домашняя электрика
  { code: "0302", title: "Выключатель трёхклавишный BM", category: "domashnyaya-elektrika", kind: "Выключатель", brand: "BM", specs: [["Монтаж", "Скрытый"], ["Материал", "Глянцевый пластик"]] },
  { code: "0301", title: "Розетка компьютерная BM Premium, RJ-45", category: "domashnyaya-elektrika", kind: "Розетка", brand: "BM", specs: [["Разъём", "RJ-45"], ["Монтаж", "Скрытый"]] },
  { code: "0318", title: "Розетка ТВ + интернет BM Premium", category: "domashnyaya-elektrika", kind: "Розетка", brand: "BM", specs: [["Разъёмы", "ТВ и интернет"], ["Монтаж", "Скрытый"]] },
  { code: "0317", title: "Розетка телевизионная Right Hausen", category: "domashnyaya-elektrika", kind: "Розетка", brand: "Right Hausen", specs: [["Разъём", "ТВ"], ["Монтаж", "Скрытый"]] },
  { code: "0289", title: "Розетка телефонная Right Hausen, RJ-11", category: "domashnyaya-elektrika", kind: "Розетка", brand: "Right Hausen", specs: [["Разъём", "RJ-11"], ["Монтаж", "Скрытый"]] },
  { code: "0320", title: "Рамка двойная BM Premium, чёрный глянец", category: "domashnyaya-elektrika", kind: "Рамка", brand: "BM", specs: [["Постов", "2"], ["Цвет", "Чёрный глянец"]] },
  { code: "0321", title: "Рамка четверная BM Premium, чёрный глянец", category: "domashnyaya-elektrika", kind: "Рамка", brand: "BM", specs: [["Постов", "4"], ["Цвет", "Чёрный глянец"]] },
];

const SIZE_LABEL: Record<Row["category"], string> = {
  otvertki: "Размер",
  ruletki: "Длина ленты",
  shpateli: "Размер",
  "silovye-rozetki": "Ток",
  "domashnyaya-elektrika": "Размер",
  svetilniki: "Мощность",
  ugolniki: "Длина",
  "dushevye-leyki": "Размер",
};

export const TOOLS: Product[] = ROWS.map((r) => ({
  slug: r.code,
  sku: r.code,
  title: r.title,
  category: r.category,
  brand: r.brand,
  kind: r.kind,
  size: r.size,
  priceUsd: r.price == null ? null : r.price / KGS_PER_USD,
  unit: "шт",
  image: `/products/${r.code}.webp`,
  art: "screw",
  option: r.option,
  stock: [],
  specs: [["Вид", r.kind], ...(r.size ? [[SIZE_LABEL[r.category], r.size] as [string, string]] : []), ...(r.brand ? [["Бренд", r.brand] as [string, string]] : []), ...(r.specs ?? [])],
}));
