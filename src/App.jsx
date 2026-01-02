import React, { useState } from "react";
import {
  Plane,
  Car,
  Utensils,
  Bed,
  MapPin,
  Clock,
  Camera,
  ChevronRight,
  ExternalLink,
  Map,
  Navigation,
  ListChecks,
  Castle,
  Shrub,
  Calendar,
  ShoppingBag,
  Coffee,
  Ghost,
  Eye,
  Flower2,
  Heart,
  Sparkles,
  Gem,
  Wine,
  Footprints,
  Hotel,
  Wind,
  Trees,
  Landmark,
} from "lucide-react";

const ItineraryApp = () => {
  const [activeDay, setActiveDay] = useState(1);

  // --- Day 1 Data ---
  const airportRestaurantsD1 = [
    {
      name: "碳燒牛舌東山",
      url: "https://maps.app.goo.gl/xZ9YXVZyp9PrzTqK6",
      img: "https://img.bigfang.tw/2024/05/1716875346-4efdd2f969559e8b1c92e99f32ded48e.jpg",
    },
    {
      name: "矢場味噌豬排",
      url: "https://maps.app.goo.gl/AmYMgHuyHqe4ND5U8",
      img: "https://bjsmile.tw/wp-content/uploads/2024/09/page-5.jpg",
    },
  ];
  const dinnerOptionsD1 = [
    {
      name: "Petít Verdot",
      url: "https://maps.app.goo.gl/8s1iiw6SYyf4tfBfA",
      tag: "法式家庭",
      img: "https://tblg.k-img.com/restaurant/images/Rvw/320161/320x320_square_fa79c0815c2a52a75d27c76661e67003.jpg",
    },
    {
      name: "蓬ぜん",
      url: "https://maps.app.goo.gl/RcFr1xNz3k3wgn6QA",
      tag: "鰻魚",
      img: "https://tblg.k-img.com/restaurant/images/Rvw/72784/640x640_rect_72784170.jpg",
    },
    {
      name: "さんか亭",
      url: "https://maps.app.goo.gl/WTWDSvUXqtnux9tt8",
      tag: "洋食",
      img: "https://sakadachibooks.com/wp-content/uploads/2021/12/PXL_20211014_042712869-web.jpg",
    },
    {
      name: "開化亭",
      url: "https://maps.app.goo.gl/fQkzyCtYKBSrGXTm6",
      tag: "中華",
      img: "https://tblg.k-img.com/resize/640x360c/restaurant/images/Rvw/212469/e78b4e9745db49d6ec032ab004020cd8.jpg?token=180def9&api=v2",
    },
    {
      name: "串燒 みずき",
      url: "https://maps.app.goo.gl/S7mqNvkN79L845jB7",
      tag: "串燒",
      img: "https://tblg.k-img.com/restaurant/images/Rvw/175889/640x640_rect_7e52e56824a39aef6d355124aeaf96ad.jpg",
    },
  ];

  // --- Day 2 Data ---
  const lunchOptionsD2 = [
    {
      name: "鰻魚富士 (炭焼 うな富士)",
      url: "https://maps.app.goo.gl/YQgf4EqoeeWtUjGW9",
      img: "https://img.bigfang.tw/2023/04/1680784308-db3a17f7bcac837ecc1fe2bc630a5473.jpg",
    },
  ];
  const dinnerOptionsD2 = [
    {
      name: "CESARI!! (世界冠軍披薩)",
      url: "https://maps.app.goo.gl/8jQ5X3s3L7xXy5Z5A",
      img: "https://stat.ameba.jp/user_images/20200626/01/journey1/99/63/j/o1080081014779750189.jpg",
    },
  ];

  // --- Day 3 Data ---
  const lunchOptionsD3 = [
    {
      name: "近江牛鐵板燒",
      url: "https://maps.app.goo.gl/v2gSSDjatb1WPtWY8",
      tag: "鐵板燒",
      img: "https://tblg.k-img.com/restaurant/images/Rvw/276255/640x640_rect_acf78310bb638959a094f4c2323983d4.jpg",
    },
    {
      name: "壽喜燒西村",
      url: "https://maps.app.goo.gl/9pVmf8WbV2Vu3mbq6",
      tag: "壽喜燒",
      img: "https://c1.staticflickr.com/3/2917/33058207623_d32ed52635.jpg",
    },
    {
      name: "近江肉 伽羅",
      url: "https://maps.app.goo.gl/G96YVgcDAwJ9hF5y7",
      tag: "和牛懷石",
      img: "https://img.bigfang.tw/2022/12/1669900278-4efdd2f969559e8b1c92e99f32ded48e.jpg",
    },
  ];

  // --- Day 4 Data ---
  const lunchOptionsD4 = [
    {
      name: "みたに 蕎麥",
      url: "https://maps.app.goo.gl/eNJySQxNft7ywph6A",
      tag: "手打蕎麥",
      img: "https://www.nagazine.jp/wp/wp-content/uploads/2022/11/mitani_04.jpg",
    },
    {
      name: "京極壽司",
      url: "https://maps.app.goo.gl/tXqnpFfoGmhyadvX8",
      tag: "壽司名店",
      img: "https://tblg.k-img.com/resize/640x360c/restaurant/images/Rvw/154697/154697316.jpg?token=1052886&api=v2",
    },
    {
      name: "鳥喜多親子丼",
      url: "https://maps.app.goo.gl/b4nMt6Rz7LaVgvfXA",
      tag: "名物",
      img: "https://tblg.k-img.com/restaurant/images/Rvw/245883/640x640_rect_284ec21f7964311d81982a1a5ddd1dcd.jpg",
    },
    {
      name: "住茂登",
      url: "https://maps.app.goo.gl/LYygv3BdrrUVz6Wz9",
      tag: "鴨料理",
      img: "https://i.autoreserve.com/thumb/800x800/restaurant_image/image/050/396/784/50396784/fc7190ec-3629-4b3f-96de-f97c06b2b602.jpg?format=webp",
    },
    {
      name: "すし慶げんさん",
      url: "https://maps.app.goo.gl/E4cMCDyByB2So8x39",
      tag: "壽司割烹",
      img: "https://imgfp.hotp.jp/IMGH/89/50/P043978950/P043978950_480.jpg",
    },
  ];

  const highlights = {
    1: [
      { time: "08:45", spot: "桃園起飛" },
      { time: "12:25", spot: "名古屋機場" },
      { time: "15:30", spot: "英迪格酒店" },
      { time: "18:30", spot: "犬山晚餐" },
    ],
    2: [
      { time: "09:30", spot: "國寶犬山城" },
      { time: "13:00", spot: "鰻魚富士" },
      { time: "15:00", spot: "熱田神宮" },
      { time: "19:00", spot: "冠軍披薩" },
    ],
    3: [
      { time: "09:30", spot: "八幡堀水鄉" },
      { time: "12:00", spot: "近江和牛" },
      { time: "13:30", spot: "近江八幡甜點" },
      { time: "15:30", spot: "旅館やす井" },
    ],
    4: [
      { time: "09:30", spot: "長濱黑壁廣場" },
      { time: "12:00", spot: "長濱午餐" },
      { time: "14:00", spot: "三方五湖" },
      { time: "16:00", spot: "波華樓螃蟹" },
    ],
    5: [
      { time: "12:00", spot: "歐洲軒豬排" },
      { time: "14:00", spot: "永平寺參拜" },
      { time: "15:30", spot: "柏樹關打坐" },
      { time: "17:00", spot: "能作體驗" },
    ],
    6: [
      { time: "09:30", spot: "平泉寺苔寺" },
      { time: "10:30", spot: "越前大佛" },
      { time: "12:30", spot: "花紫 茶房" },
      { time: "15:30", spot: "湯之國天祥" },
    ],
    7: [
      { time: "10:00", spot: "恐龍博物館" },
      { time: "12:30", spot: "禪之里" },
      { time: "14:00", spot: "黑龍 石田屋" },
      { time: "15:30", spot: "旅館まつさき" },
    ],
    8: [
      { time: "09:30", spot: "那谷寺" },
      { time: "12:00", spot: "小松 武兵衛" },
      { time: "14:00", spot: "白山比咩神社" },
      { time: "17:00", spot: "金澤入住" },
    ],
    9: [
      { time: "09:30", spot: "尾山神社" },
      { time: "10:30", spot: "兼六園" },
      { time: "12:00", spot: "六角堂" },
      { time: "14:00", spot: "東茶屋街" },
    ],
    10: [
      { time: "09:30", spot: "長町武家屋敷" },
      { time: "14:00", spot: "小松機場還車" },
      { time: "16:45", spot: "小松起飛" },
      { time: "19:30", spot: "抵達桃園" },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50 p-2 md:p-8 font-sans text-slate-800">
      <div className="max-w-3xl mx-auto bg-white shadow-2xl rounded-[2.5rem] overflow-hidden border border-slate-200">
        {/* Banner Section */}
        <div className="relative h-72 bg-slate-900 flex items-end p-8 overflow-hidden">
          <img
            src={
              activeDay === 1
                ? "https://photo.settour.com.tw/900x600/https%3A%2F%2Fwww.settour.com.tw%2Fss_img%2FGFG%2F0000%2F0281%2F07%2Fori_76226085.jpg"
                : activeDay === 2
                ? "https://svcstrg.cld.navitime.jp/imgfile/02301_1300937_01.jpg"
                : activeDay === 3
                ? "https://traveltbc.com/wp-content/uploads/2021/06/hikonecastle009-624x416.jpg"
                : activeDay === 4
                ? "https://cdn.jalan.jp/jalan/images/pict3L/Y0/Y314880/Y314880508.jpg"
                : activeDay === 5
                ? "https://www.fuku-e.com/lsc/upfile/spot/0000/1089/1089_2_l.jpg"
                : activeDay === 6
                ? "https://resources.matcha-jp.com/resize/480x2000/2023/05/16-138230.webp"
                : activeDay === 7
                ? "https://www.jrtimes.tw/upload/control/731b8360-61fa-43b5-b20f-8ebcb1af2a0c.jpg"
                : activeDay === 8
                ? "https://i.ytimg.com/vi/rXAZfwQkFGc/maxresdefault.jpg"
                : activeDay === 9
                ? "https://cdn.zekkei-japan.jp/images/articles/740ec3697b384a2cd57be9c68d3d7a6d.jpg"
                : "https://images.ctfassets.net/uoecnmts6wfs/Qg3AoTf3X86RVKowFIJSZ/6b75cc387316aafe73b83c3ac9f2500d/img_spot_002_01.jpg?q=70"
            }
            style={{
              objectPosition: activeDay === 9 ? "center 60%" : "center 40%",
            }}
            className="absolute inset-0 w-full h-full object-cover opacity-60 scale-105 transition-all duration-700"
            alt="Trip Banner"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
          <div className="relative z-10 w-full">
            <div className="flex flex-col gap-4">
              <div>
                <span className="bg-red-600 text-white text-[10px] font-bold px-3 py-1 rounded-full mb-3 inline-block tracking-widest uppercase shadow-lg">
                  2026 Lunar New Year Trip
                </span>
                <h1 className="text-white text-4xl font-extrabold tracking-tight drop-shadow-md">
                  中部北陸 · 春節之旅
                </h1>
              </div>

              {/* Day Selection - Wrapped (No Scrolling) */}
              <div className="flex flex-wrap gap-2 items-center bg-white/10 backdrop-blur-md p-1.5 rounded-2xl w-fit border border-white/20 shadow-inner">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((day) => (
                  <button
                    key={day}
                    onClick={() => setActiveDay(day)}
                    className={`px-3 md:px-5 py-2 rounded-xl font-bold text-[10px] md:text-sm transition-all flex items-center gap-2 ${
                      activeDay === day
                        ? "bg-white text-slate-900 shadow-lg scale-105"
                        : "text-white/60 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {activeDay === day && (
                      <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></span>
                    )}
                    Day {day < 10 ? `0${day}` : day}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Summary TOC */}
        <div className="bg-slate-50 border-b border-slate-100 p-6 md:px-12">
          <div className="flex items-center gap-2 mb-4 text-slate-400">
            <ListChecks className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">
              行程概要目錄
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {highlights[activeDay].map((item, idx) => (
              <div
                key={idx}
                className="bg-white p-3 rounded-2xl border border-slate-200 shadow-sm transition-transform hover:-translate-y-1"
              >
                <div className="text-[10px] font-mono font-bold text-red-500 mb-1">
                  {item.time}
                </div>
                <div className="text-xs font-bold text-slate-700 truncate">
                  {item.spot}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Timeline Content */}
        <div className="p-6 md:p-12 relative bg-white">
          <div className="absolute left-10 md:left-14 top-16 bottom-16 w-1 bg-gradient-to-b from-blue-100 via-slate-100 to-indigo-100"></div>

          {/* DAY 1 */}
          {activeDay === 1 && (
            <>
              <TimelineItem
                time="05:30"
                title="桃園機場接送"
                icon={<Car className="w-5 h-5 text-slate-600" />}
                description="專車接送至機場，開啟舒適的春節假期。"
              />
              <TimelineItem
                time="08:45"
                title="起飛：桃園 TPE"
                icon={<Plane className="w-5 h-5 text-blue-600" />}
                description="搭乘班機飛往名古屋中部國際機場，飛行時間約 2.5 小時。"
                extra={
                  <img
                    src="https://images.unsplash.com/photo-1569154941061-e231b4725ef1?q=80&w=1200&auto=format&fit=crop"
                    className="w-full h-50 object-cover rounded-2xl border border-slate-200 shadow-sm"
                    alt="TPE"
                  />
                }
              />
              <TimelineItem
                time="12:25"
                title="抵達名古屋中部機場"
                icon={<MapPin className="w-5 h-5 text-red-500" />}
                description="中部國際機場不只是交通樞紐，更是美食天堂！推薦品嚐名古屋名物：『矢場味噌豬排』的濃郁紅味噌，或是『碳燒牛舌東山』的厚切炭香滋味，為旅程注入滿滿活力。"
                extra={
                  <div className="space-y-4 mt-2">
                    <img
                      src="https://images.unsplash.com/photo-1542296332-2e4473faf563?q=80&w=1200&auto=format&fit=crop"
                      className="w-full h-50 object-cover rounded-2xl border border-slate-200"
                      alt="NGO"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      {airportRestaurantsD1.map((res, i) => (
                        <a
                          key={i}
                          href={res.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group bg-slate-50 rounded-xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition-all"
                        >
                          <img
                            src={res.img}
                            className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                            alt={res.name}
                          />
                          <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                            {res.name}{" "}
                            <Navigation className="w-3 h-3 opacity-30" />
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                }
              />
              <TimelineItem
                time="15:30"
                title="入住犬山有樂苑英迪格酒店"
                icon={<Bed className="w-5 h-5 text-indigo-600" />}
                description="IHG 旗下的精品設計酒店，坐落於國寶犬山城山腳下。設計融合了犬山祭的熱鬧與國寶茶室『如庵』的靜謐，窗外即可眺望木曾川與古城的絕景。"
                extra={
                  <a
                    href="https://maps.app.goo.gl/RiTZTAPQFwUKdS8h9"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all mt-2"
                  >
                    <img
                      src="https://photo.settour.com.tw/900x600/https%3A%2F%2Fwww.settour.com.tw%2Fss_img%2FGFG%2F0000%2F0281%2F07%2Fori_76226085.jpg"
                      className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                      alt="Hotel"
                    />
                    <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                      犬山有樂苑英迪格酒店{" "}
                      <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                    </div>
                  </a>
                }
              />
              <TimelineItem
                time="18:30"
                title="犬山風味晚宴"
                icon={<Utensils className="w-5 h-5 text-pink-500" />}
                description="今晚在犬山享受在地美食。無論是精緻的法式家庭料理、傳統的鰻魚飯，還是道地的中華料理或串燒，都能滿足您的味蕾。"
                isLast
                extra={
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-2">
                    {dinnerOptionsD1.map((res, i) => (
                      <a
                        key={i}
                        href={res.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group bg-slate-50 rounded-xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition-all"
                      >
                        <img
                          src={res.img}
                          className="w-full h-32 object-cover group-hover:scale-105 transition-transform"
                          alt={res.name}
                        />
                        <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                          {res.name}{" "}
                          <Navigation className="w-3 h-3 opacity-30" />
                        </div>
                      </a>
                    ))}
                  </div>
                }
              />
            </>
          )}

          {/* DAY 2 */}
          {activeDay === 2 && (
            <>
              <TimelineItem
                time="09:30"
                title="國寶犬山城天守"
                icon={<Castle className="w-5 h-5 text-amber-600" />}
                description="別名『白帝城』，擁有日本現存最古老的木造天守。登上陡峭的階梯抵達頂層，360 度俯瞰木曾川的壯闊美景，感受戰國時代的歷史氛圍。"
                extra={
                  <a
                    href="https://maps.app.goo.gl/kKF3R9AneHVyzdbj8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all mt-2"
                  >
                    <img
                      src="https://svcstrg.cld.navitime.jp/imgfile/02301_1300937_01.jpg"
                      className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                      alt="犬山城"
                    />
                    <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                      國寶犬山城天守{" "}
                      <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                    </div>
                  </a>
                }
              />
              <TimelineItem
                time="11:00"
                title="田縣神社"
                icon={<MapPin className="w-5 h-5 text-red-500" />}
                description="以祈求五穀豐收與子孫繁榮聞名的古老神社。這裡獨特的信仰文化與珍奇的供奉物，展現了日本傳統信仰中對生命力的崇敬。"
                extra={
                  <a
                    href="https://maps.app.goo.gl/THDssXceWiAkueAy7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all mt-2"
                  >
                    <img
                      src="https://i0.wp.com/journey.tw/wp-content/uploads/20180324232055_12.jpg"
                      className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                      alt="田縣神社"
                    />
                    <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                      田縣神社{" "}
                      <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                    </div>
                  </a>
                }
              />
              <TimelineItem
                time="13:00"
                title="午餐：名古屋鰻魚三吃"
                icon={<Utensils className="w-5 h-5 text-orange-500" />}
                description="名古屋必吃的人氣鰻魚飯名店『鰻魚富士』。嚴選稀有的青鰻，以高溫炭火烤至外皮酥脆、肉質肥美軟嫩。推薦品嚐鰻魚肝蓋飯或經典的三吃，感受極致的味蕾享受。"
                extra={
                  <div className="grid grid-cols-1 gap-3 mt-2">
                    {lunchOptionsD2.map((res, i) => (
                      <a
                        key={i}
                        href={res.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group bg-slate-50 rounded-xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition-all"
                      >
                        <img
                          src={res.img}
                          className="w-full h-50 object-cover"
                          alt={res.name}
                        />
                        <div className="p-3 text-sm font-bold text-slate-800">
                          {res.name}
                        </div>
                      </a>
                    ))}
                  </div>
                }
              />
              <TimelineItem
                time="15:00"
                title="熱田神宮"
                icon={<Shrub className="w-5 h-5 text-emerald-700" />}
                description="日本三大神宮之一，供奉傳說中的三神器之一『草薙劍』。漫步在古木參天的神聖森林中，感受遠離塵囂的寧靜與莊嚴。"
                extra={
                  <a
                    href="https://maps.app.goo.gl/p9vw9KvJCeaicm5X8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all mt-2"
                  >
                    <img
                      src="https://s3-ap-northeast-1.amazonaws.com/thegate/2020/12/11/18/41/16/Atusta%20shrine.jpg"
                      className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                      alt="熱田神宮"
                    />
                    <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                      熱田神宮{" "}
                      <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                    </div>
                  </a>
                }
              />
              <TimelineItem
                time="19:00"
                title="晚餐：世界冠軍披薩 CESARI!!"
                icon={<Utensils className="w-5 h-5 text-pink-500" />}
                description="2010年世界披薩職人冠軍牧島昭成（Pasquale Makishima）的名店。店內彷彿『大須的小拿坡里』，洋溢著熱情的義大利氛圍。堅持使用柴燒窯烤，展現正宗拿坡里披薩的麵香與Q彈口感，是日本披薩界的傳奇。"
                isLast
                extra={
                  <div className="grid grid-cols-1 gap-3 mt-2">
                    {dinnerOptionsD2.map((res, i) => (
                      <a
                        key={i}
                        href={res.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group bg-slate-50 rounded-xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition-all"
                      >
                        <img
                          src={res.img}
                          className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                          alt={res.name}
                        />
                        <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                          {res.name}{" "}
                          <Navigation className="w-3 h-3 opacity-30" />
                        </div>
                      </a>
                    ))}
                  </div>
                }
              />
            </>
          )}

          {/* DAY 3 */}
          {activeDay === 3 && (
            <>
              <TimelineItem
                time="09:30"
                title="八幡堀 · 水鄉散策"
                icon={<Camera className="w-5 h-5 text-blue-500" />}
                description="豐臣秀次開闢的古老運河，兩岸白壁土藏與搖曳柳樹，構築出如詩如畫的水鄉風情。接著造訪建築大師藤森照信設計的『La Collina』，如童話般的草屋根建築，是甜點控的夢幻聖地。"
                extra={
                  <div className="space-y-4 mt-2">
                    <a
                      href="https://maps.app.goo.gl/CTy9w8eVHt5Gbimm7"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all"
                    >
                      <img
                        src="https://lh3.googleusercontent.com/3LrhRIsou0HNJ-nxhNUwVyYgIHEXM2CyPEVJgvq19x6J4ThJKSSldZzviF552bJHZEMKgRPeThfEnbzwm-TrAVukYItBS4ycEI0_zX1Y6VTi37lwZDrL5osYPLX11wpvSvbdZrlXtg8B4R7NoELDYsGT-NnIEUHq3TUT8YnUjtsS0N9XttqK2DCeUDvgsgc5vCQRPChHi6a44yL79avsI0dlM5mmsF8awo5NoClQ18CDIoQq1OxfQqrBYP3q2WmA5e54ML0EnxFnxsDhc6AFQUcq8pDtEAmcujvH8SP0GuVZzX9QdL-Xe01jdHOLR6jPS89j1lSmBVoLjb8fqHpmTGqc61YuGoWMaYbcu6fbU-JmFLkjwPO8O4jh-3zc9IxomSvG-Wv-jPMQXI_2wWkT0Lf2XtVMxE_YZorGL4u2JYdVSTUJRblv_zszX1s0N_imK83Jhn0vBVvsBpnKrcrO4G8a3TrMjTUv03oMk-hdmxcN2uIHSDEcSCvVajSdNemTei9mDLBhRwQDgP_Gjx7vElNn_EOF999z9JlPrgyAveSaIhp4cFIcp9wjf_xXbEMg26LZ1zq61TkgXB5B4wgWgsjTOFjC9qzitFODMD0=w1600-h1068-no"
                        className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                        alt="八幡堀"
                      />
                      <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                        八幡堀水鄉{" "}
                        <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                      </div>
                    </a>
                    <a
                      href="https://maps.app.goo.gl/Z26rYeNCa7QTSeof6"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all"
                    >
                      <img
                        src="https://auntie.tw/wp-content/uploads/2023/06/20241002006fa.jpg"
                        className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                        alt="La Collina"
                      />
                      <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                        La Collina 草屋根{" "}
                        <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                      </div>
                    </a>
                  </div>
                }
              />
              <TimelineItem
                time="12:00"
                title="午餐：近江牛饗宴"
                icon={<Utensils className="w-5 h-5 text-red-600" />}
                description="來到滋賀，怎能錯過日本三大和牛之一的『近江牛』？無論是入口即化的鐵板燒、香氣四溢的壽喜燒，還是精緻的懷石料理，都能品嚐到頂級和牛的細緻油花。"
                extra={
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-2">
                    {lunchOptionsD3.map((res, i) => (
                      <a
                        key={i}
                        href={res.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group bg-slate-50 rounded-xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition-all"
                      >
                        <img
                          src={res.img}
                          className="w-full h-50 object-cover"
                          alt={res.name}
                        />
                        <div className="p-3 text-sm font-bold text-slate-800">
                          {res.name}
                        </div>
                      </a>
                    ))}
                  </div>
                }
              />
              <TimelineItem
                time="13:30"
                title="甜食：近江八幡名物"
                icon={<Coffee className="w-5 h-5 text-pink-500" />}
                description="近江八幡是許多知名和菓子店的發源地。推薦品嚐日牟禮乃舍的現烤年輪蛋糕，或是いと重菓舗的傳統和菓子，感受甜蜜的午後時光。"
                extra={
                  <div className="grid grid-cols-2 gap-3 mt-2">
                    <a
                      href="https://maps.app.goo.gl/qCynRv9puevtB168"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all"
                    >
                      <img
                        src="https://tblg.k-img.com/restaurant/images/Rvw/116193/640x640_rect_116193353.jpg"
                        className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                        alt="日牟禮乃舍"
                      />
                      <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                        日牟禮乃舍{" "}
                        <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                      </div>
                    </a>
                    <a
                      href="https://maps.app.goo.gl/ao6k1zLGHrhM6Ben8"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all"
                    >
                      <img
                        src="https://image.co-trip.jp/content/book_contents/25010100_3705_1.jpg"
                        className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                        alt="いと重菓舗"
                      />
                      <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                        いと重菓舗{" "}
                        <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                      </div>
                    </a>
                  </div>
                }
              />
              <TimelineItem
                time="14:30"
                title="國寶彥根城"
                icon={<Castle className="w-5 h-5 text-amber-600" />}
                description="井伊家的居城，日本僅存的五座國寶天守之一。結構完整，保存狀態極佳。運氣好的話，還能遇見超人氣吉祥物『彥根貓』(Hikonyan) 登場表演喔！"
                extra={
                  <a
                    href="https://maps.app.goo.gl/4mnNSmtU4r2qCBZG9"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all mt-2"
                  >
                    <img
                      src="https://traveltbc.com/wp-content/uploads/2021/06/hikonecastle009-624x416.jpg"
                      className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                      alt="彥根城"
                    />
                    <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                      國寶彥根城{" "}
                      <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                    </div>
                  </a>
                }
              />
              <TimelineItem
                time="15:30"
                title="入住料亭旅館 やす井"
                icon={<Bed className="w-5 h-5 text-indigo-700" />}
                description="明治時代創業的老舖旅館，以極致的『款待』之心聞名。在這裡，您可以享受傳統日式庭園的靜謐，以及選用當季食材精心烹製的懷石料理。"
                isLast
                extra={
                  <a
                    href="https://maps.app.goo.gl/bH3VF3a1GkDLSAZo7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all mt-2"
                  >
                    <img
                      src="https://www.ryoutei-yasui.jp/cms/wp-content/themes/yasui2020/lib/images/home/main6_pc.jpg"
                      className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                      alt="旅館"
                    />
                    <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                      料亭旅館 やす井{" "}
                      <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                    </div>
                  </a>
                }
              />
            </>
          )}

          {/* DAY 4 */}
          {activeDay === 4 && (
            <>
              <TimelineItem
                time="09:30"
                title="長濱黑壁廣場"
                icon={<Camera className="w-5 h-5 text-indigo-500" />}
                description="漫步於充滿大正浪漫氛圍的街道，探索『慶雲館』的盆梅展與枯山水庭園，或到『海洋堂龍遊館』欣賞精緻的模型藝術。這裡更是玻璃工藝的重鎮，處處充滿文藝氣息。"
                extra={
                  <div className="space-y-3 mt-2">
                    <a
                      href="https://maps.app.goo.gl/mXG6Y7p7PrXz7A6"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all"
                    >
                      <img
                        src="https://travel-tw.line-scdn.net/r/travel/content/79f72193-0745-48e6-afe5-451a9eadcaa4t0d3c90dc"
                        className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                        alt="黑壁廣場"
                      />
                      <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                        長濱黑壁廣場{" "}
                        <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                      </div>
                    </a>
                    <div className="grid grid-cols-2 gap-3">
                      <a
                        href="https://maps.app.goo.gl/2pgcdM4jnrS5H14N7"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all"
                      >
                        <img
                          src="https://www.travalearth.com/wp-content/uploads/flickr/26406926368_8699c6ebda_z.jpg"
                          className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                          alt="慶雲館"
                        />
                        <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                          慶雲館{" "}
                          <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                        </div>
                      </a>
                      <a
                        href="https://maps.app.goo.gl/huKyiQJkff95a6qr9"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all"
                      >
                        <img
                          src="https://live.staticflickr.com/65535/51976824084_e823def560_c.jpg"
                          className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                          alt="海洋堂"
                        />
                        <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                          海洋堂龍遊館{" "}
                          <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                        </div>
                      </a>
                    </div>
                  </div>
                }
              />
              <TimelineItem
                time="12:00"
                title="長濱午餐選擇"
                icon={<Utensils className="w-5 h-5 text-amber-600" />}
                description="長濱美食多元，有傳承百年的手打蕎麥麵、使用琵琶湖鮮魚的壽司，或是排隊名店的親子丼與鴨肉料理，任君挑選。"
                extra={
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mt-2">
                    {lunchOptionsD4.map((res, i) => (
                      <a
                        key={i}
                        href={res.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group bg-slate-50 rounded-xl overflow-hidden border border-slate-100 shadow-sm transition-all hover:border-amber-200 hover:shadow-md"
                      >
                        <img
                          src={res.img}
                          className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                          alt={res.name}
                        />
                        <div className="p-2 text-[10px] font-bold text-slate-800 truncate">
                          {res.name}
                        </div>
                      </a>
                    ))}
                  </div>
                }
              />
              <TimelineItem
                time="14:00"
                title="三方五湖露台"
                icon={<Shrub className="w-5 h-5 text-blue-600" />}
                description="搭乘纜車前往『彩虹之路山頂公園』，360 度俯瞰神秘的『三方五湖』。由於鹽分濃度不同，五個湖泊呈現出深淺不一的藍色，景色絕美。順道參觀『梅之里會館』，品嚐著名的福井梅。"
                extra={
                  <div className="space-y-3 mt-2">
                    <a
                      href="https://maps.app.goo.gl/hfHuRZiRJ9tZDLAj8"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all"
                    >
                      <img
                        src="https://place.matcha-jp.com/resize/1280x2000/2022/10/28-16-21-20-42f2c2bee37e9f205e26fa0e9d80a541.webp?w=656"
                        className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                        alt="三方五湖"
                      />
                      <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                        三方五湖彩虹路{" "}
                        <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                      </div>
                    </a>
                    <a
                      href="https://maps.app.goo.gl/BDVsX6MwGSFgXQwn9"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all"
                    >
                      <img
                        src="https://lh5.googleusercontent.com/proxy/I0N86vN6ZDqwQg5rntF8qMVAGWk4IRP9w9dM3jr99-CmzkupGEaMJRM6kXVqqjxiJpOqVdOISdPfPfVfofayND6r3hpetbZ4uy_ZaPdpuWLG8o8Py9w"
                        className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                        alt="梅之里會館"
                      />
                      <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                        JA福井県 梅の里會館{" "}
                        <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                      </div>
                    </a>
                  </div>
                }
              />
              <TimelineItem
                time="16:00"
                title="入住波華樓"
                icon={<Bed className="w-5 h-5 text-indigo-700" />}
                description="座落於三方五湖畔的寧靜旅館，全館客房皆附有半露天風呂。冬季入住更是為了品嚐著名的『若狹河豚』與『越前蟹』，享受極致的海鮮饗宴。"
                isLast
                extra={
                  <a
                    href="https://maps.app.goo.gl/BVrvPY3aY4wpBRFq6"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all mt-2"
                  >
                    <img
                      src="https://cdn.jalan.jp/jalan/images/pict3L/Y0/Y314880/Y314880508.jpg"
                      className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                      alt="波華樓"
                    />
                    <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                      海邊宿所 波華樓{" "}
                      <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                    </div>
                  </a>
                }
              />
            </>
          )}

          {/* DAY 5 */}
          {activeDay === 5 && (
            <>
              <TimelineItem
                time="10:00"
                title="氣比神宮"
                icon={<Landmark className="w-5 h-5 text-red-700" />}
                description="北陸道總鎮守，擁有日本三大木造鳥居之一的大鳥居。自古以來便是海上交通與農業的守護神，氣場強大，是能量景點巡禮的必訪之地。"
                extra={
                  <a
                    href="https://maps.app.goo.gl/pT9Pc53RY7W8gTwu8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all mt-2"
                  >
                    <img
                      src="https://static.liontech.com.tw/DS/go_images/7303/10406/11135/11138/Q11129346/%E5%B9%B3%E6%88%90%E3%81%AE%E3%81%8A%E8%89%B2%E7%9B%B4%E3%81%97.webp"
                      className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                      alt="氣比神宮"
                    />
                    <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                      越前國一之宮 氣比神宮{" "}
                      <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                    </div>
                  </a>
                }
              />
              <TimelineItem
                time="12:00"
                title="午餐：歐洲軒豬排"
                icon={<Utensils className="w-5 h-5 text-amber-500" />}
                description="福井人的靈魂美食！『醬汁豬排丼』的始祖。酥脆的豬排沾滿特製的酸甜醬汁，鋪在熱騰騰的白飯上，簡單卻令人回味無窮。"
                extra={
                  <a
                    href="https://maps.app.goo.gl/Rq8GkMatpZu4YGY56"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all mt-2"
                  >
                    <img
                      src="https://www.japaholic.com/storage/article/images/2016/01/1554.png"
                      className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                      alt="歐洲軒豬排"
                    />
                    <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                      歐洲軒豬排總店{" "}
                      <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                    </div>
                  </a>
                }
              />
              <TimelineItem
                time="14:00"
                title="大本山永平寺參拜"
                icon={<Trees className="w-5 h-5 text-emerald-800" />}
                description="曹洞宗的大本山，四周環繞著樹齡數百年的古杉。七堂伽藍莊嚴肅穆，至今仍有許多雲水（修行僧）在此修行。走在擦拭得一塵不染的迴廊上，心靈也隨之沉澱。"
                extra={
                  <a
                    href="https://maps.app.goo.gl/jQpwC38jgaJPoagAA"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all mt-2"
                  >
                    <img
                      src="https://www.fuku-e.com/lsc/upfile/spot/0000/1089/1089_2_l.jpg"
                      className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                      alt="永平寺"
                    />
                    <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                      大本山永平寺{" "}
                      <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                    </div>
                  </a>
                }
              />
              <TimelineItem
                time="15:00"
                title="入住柏樹關"
                icon={<Bed className="w-5 h-5 text-indigo-800" />}
                description="永平寺親自認證的『親禪之宿』。旅館內設有專門的坐禪堂，由永平寺修行的僧侶親自指導，帶您體驗正統的坐禪，尋找內心的平靜。"
                extra={
                  <a
                    href="https://maps.app.goo.gl/tLKYnzXgREug2kTs9"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all mt-2"
                  >
                    <img
                      src="https://www.hakujukan-eiheiji.jp/img/index/kv_04.jpg"
                      className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                      alt="柏樹關"
                    />
                    <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                      永平寺親禪之宿 柏樹關{" "}
                      <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                    </div>
                  </a>
                }
              />
              <TimelineItem
                time="15:30"
                title="柏樹關打坐"
                icon={<Wind className="w-5 h-5 text-slate-500" />}
                description="在柏樹關的『開悟之間』，換上作務衣，在僧侶的引導下調整呼吸與姿勢，體驗『只管打坐』的禪意時刻，釋放旅途中的疲憊與雜念。"
                extra={
                  <div className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all mt-2">
                    <img
                      src="https://fujita-kanko.com/sub/wp-content/uploads/2019/09/21.jpg"
                      className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                      alt="打坐"
                    />
                    <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                      柏樹關 坐禪體驗
                    </div>
                  </div>
                }
              />
              <TimelineItem
                time="17:00"
                title="能作體驗"
                icon={<Gem className="w-5 h-5 text-amber-600" />}
                description="來自富山縣的高岡銅器品牌『能作』，以精湛的錫鑄造技術聞名。在這裡您可以欣賞到職人打造的精美錫器，體驗傳統工藝與現代設計的完美結合。"
                extra={
                  <a
                    href="https://maps.app.goo.gl/EVFEEuGoEDa89fmC7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all mt-2"
                  >
                    <img
                      src="https://fupo.jp/wp-content/uploads/2024/11/Kibou_0246.jpg"
                      className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                      alt="能作"
                    />
                    <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                      能作 NOUSAKU{" "}
                      <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                    </div>
                  </a>
                }
              />
              <TimelineItem
                time="18:30"
                title="精進料理晚餐"
                icon={<Utensils className="w-5 h-5 text-green-700" />}
                description="晚餐享用柏樹關精心準備的『精進料理』。雖是全素食，但運用當地食材與細膩的烹調手法，呈現出層次豐富的口感與視覺美感，顛覆您對素食的想像。"
                isLast
                extra={
                  <div className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all mt-2">
                    <img
                      src="https://att-ryokan.net/tc/wp-content/uploads/sites/6/2023/03/b96294e48034510dc4648bbf024d1c17.jpg"
                      className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                      alt="精進料理"
                    />
                    <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                      柏樹關 精進料理
                    </div>
                  </div>
                }
              />
            </>
          )}

          {/* DAY 6 */}
          {activeDay === 6 && (
            <>
              <TimelineItem
                time="09:30"
                title="平泉寺白山神社 (苔寺)"
                icon={<Shrub className="w-5 h-5 text-green-600" />}
                description="被譽為『福井的苔寺』，境內被如天鵝絨般的綠色苔蘚覆蓋，參天古木與灑落的陽光交織出神秘而靜謐的氛圍，彷彿踏入吉卜力的奇幻世界。"
                extra={
                  <a
                    href="https://maps.app.goo.gl/s1DTTdkvYrdzXkjr9"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all mt-2"
                  >
                    <img
                      src="https://cdn.snsimg.carview.co.jp/minkara/userstorage/000/061/862/472/6c1bd6911a.jpg?ct=2604e45bcdba"
                      className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                      alt="平泉寺"
                    />
                    <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                      平泉寺白山神社{" "}
                      <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                    </div>
                  </a>
                }
              />
              <TimelineItem
                time="10:30"
                title="越前大佛 (清大寺)"
                icon={<Ghost className="w-5 h-5 text-slate-400" />}
                description="這座巨大的寺廟擁有日本最大的室內座佛，高度更勝奈良大佛。牆面上整齊排列的千尊小佛像，營造出極具視覺衝擊力的莊嚴景象，是近年熱門的打卡聖地。"
                extra={
                  <a
                    href="https://maps.app.goo.gl/CivwdheKgGkoDdxQ8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all mt-2"
                  >
                    <img
                      src="https://resources.matcha-jp.com/resize/480x2000/2023/05/16-138230.webp"
                      className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                      alt="越前大佛"
                    />
                    <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                      越前大佛{" "}
                      <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                    </div>
                  </a>
                }
              />
              <TimelineItem
                time="11:30"
                title="伴手禮：羽二重餅 金花堂はや川"
                icon={<ShoppingBag className="w-5 h-5 text-pink-500" />}
                description="福井最具代表性的和菓子『羽二重餅』。這家老店的羽二重胡桃餅，口感軟糯細緻，夾帶著胡桃的香脆，是送禮自用兩相宜的絕佳選擇。"
                extra={
                  <a
                    href="https://maps.app.goo.gl/uwditxVLNnDtakXu9"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all mt-2"
                  >
                    <img
                      src="https://www.temiyage-club.com/Wk-N_2naR/images/%E7%BE%BD%E4%BA%8C%E9%87%8D%E3%81%8F%E3%82%8B%E3%81%BF%E3%83%A1%E3%82%A4%E3%83%B3%E3%82%A4%E3%83%A1%E3%83%BC%E3%82%B7%E3%82%99.jpg"
                      className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                      alt="羽二重餅"
                    />
                    <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                      羽二重餅 金花堂はや川{" "}
                      <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                    </div>
                  </a>
                }
              />
              <TimelineItem
                time="12:30"
                title="午餐：花紫 茶房"
                icon={<Coffee className="w-5 h-5 text-orange-400" />}
                description="位於加賀山中溫泉的高級旅館『花紫』附設的茶房。在這裡可以一邊欣賞鶴仙溪的四季美景，一邊享用精緻的午餐或下午茶，感受溫泉鄉的優雅時光。"
                extra={
                  <a
                    href="https://maps.app.goo.gl/gjQWjyS7n6XHLFBF9"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all mt-2"
                  >
                    <img
                      src="https://att-ryokan.net/tc/wp-content/uploads/sites/6/2023/02/20220722-DSC00366-1.jpg"
                      className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                      alt="花紫"
                    />
                    <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                      山中溫泉 花紫{" "}
                      <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                    </div>
                  </a>
                }
              />
              <TimelineItem
                time="14:00"
                title="下午景點"
                icon={<Camera className="w-5 h-5 text-indigo-500" />}
                description="探索加賀溫泉鄉的魅力。造訪『山中座』欣賞傳統藝能與華麗的建築工藝；或到『山代溫泉 古總湯』體驗明治時代復古風格的公共浴場，感受時光倒流的樂趣。"
                extra={
                  <div className="grid grid-cols-2 gap-3 mt-2">
                    <a
                      href="https://maps.app.goo.gl/4pacJGhNjPe3aXj26"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all"
                    >
                      <img
                        src="https://www.tabimati.net/lsc/upfile/spot/0000/0237/237_2_l.jpg"
                        className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                        alt="山中座"
                      />
                      <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                        山中座{" "}
                        <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                      </div>
                    </a>
                    <a
                      href="https://maps.app.goo.gl/8ZfJmTTQEgnw5K1ZA"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all"
                    >
                      <img
                        src="https://media.hoshinoresorts.com/image/authenticated/s--7qpPq8ll--/c_fill,g_auto,h_1113,w_1520/f_auto,q_auto/v1652075541/kai/kaikaga/images/3_KAIKaga_kosoyu.jpg"
                        className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                        alt="古總湯"
                      />
                      <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                        山代溫泉 古總湯{" "}
                        <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                      </div>
                    </a>
                  </div>
                }
              />
              <TimelineItem
                time="15:30"
                title="入住湯之國天祥"
                icon={<Hotel className="w-5 h-5 text-blue-700" />}
                description="山代溫泉的人氣溫泉旅館，擁有多種不同風情的溫泉浴池，包括露天風呂與藥草湯。這裡的『一泊三湯十八巡』讓您盡情享受泡湯的樂趣，搭配豐盛的會席料理，身心皆獲得滿足。"
                isLast
                extra={
                  <a
                    href="https://maps.app.goo.gl/8nzXLh3d9T6Mdk7J7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all mt-2"
                  >
                    <img
                      src="https://s3-ap-northeast-1.amazonaws.com/l-ey-images/26/2665/920315_20220106193045425.jpg"
                      className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                      alt="湯之國天祥"
                    />
                    <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                      湯之國天祥{" "}
                      <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                    </div>
                  </a>
                }
              />
            </>
          )}

          {/* DAY 7 */}
          {activeDay === 7 && (
            <>
              <TimelineItem
                time="10:00"
                title="福井縣立恐龍博物館"
                icon={<Gem className="w-5 h-5 text-amber-700" />}
                description="世界三大恐龍博物館之一，外觀如巨大銀蛋。館內展示超過 40 具恐龍骨骼，還有栩栩如生的機械暴龍，震撼力十足，絕對讓大人小孩都驚呼連連。"
                extra={
                  <a
                    href="https://maps.app.goo.gl/nNXNQZVWwAfnHY5u8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all mt-2"
                  >
                    <img
                      src="https://www.jrtimes.tw/upload/control/731b8360-61fa-43b5-b20f-8ebcb1af2a0c.jpg"
                      className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                      alt="恐龍博物館"
                    />
                    <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                      福井縣立恐龍博物館{" "}
                      <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                    </div>
                  </a>
                }
              />
              <TimelineItem
                time="12:30"
                title="道の駅 禪之里"
                icon={<ShoppingBag className="w-5 h-5 text-blue-500" />}
                description="鄰近永平寺的休息站，設有溫泉設施。這裡販售豐富的福井特產與農產品，是購買伴手禮與享用在地美食的好去處。"
                extra={
                  <a
                    href="https://maps.app.goo.gl/8JccdJtn2sD2c7Mo9"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all mt-2"
                  >
                    <img
                      src="https://www.fuku-e.com/lsc/upfile/spot/0000/1598/1598_4_l.jpg"
                      className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                      alt="禪之里"
                    />
                    <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                      道の駅 禪之里{" "}
                      <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                    </div>
                  </a>
                }
              />
              <TimelineItem
                time="14:00"
                title="黒龍酒造 ESHIKOTO"
                icon={<Wine className="w-5 h-5 text-purple-700" />}
                description="福井著名的『黑龍酒造』打造的複合設施。在充滿現代感的建築中，您可以試飲頂級清酒，欣賞九頭龍川的壯麗景色，感受日本酒文化的深奧。"
                extra={
                  <a
                    href="https://maps.app.goo.gl/CUe1kMPAQNX7zN459"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all mt-2"
                  >
                    <img
                      src="https://discoverjapan-web.com/wp-content/uploads/2023/04/572b7bfdf5dcaec678f271bf337b08ed.jpg"
                      className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                      alt="ESHIKOTO"
                    />
                    <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                      ESHIKOTO (黑龍酒造){" "}
                      <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                    </div>
                  </a>
                }
              />
              <TimelineItem
                time="15:30"
                title="入住旅館まつさき"
                icon={<Bed className="w-5 h-5 text-indigo-700" />}
                description="位於辰口溫泉的日式旅館，擁有江戶時代流傳下來的美麗庭園。這裡曾是文人墨客喜愛的下榻之處，您可以在此享受源泉掛流的溫泉與精緻的懷石料理。"
                isLast
                extra={
                  <a
                    href="https://maps.app.goo.gl/siStqNp3knwcZC996"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all mt-2"
                  >
                    <img
                      src="https://www.city.nomi.ishikawa.jp/www/contents/1595331586070/simple/200409153803_1.jpg"
                      className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                      alt="旅館"
                    />
                    <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                      辰口溫泉 旅館まつさき{" "}
                      <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                    </div>
                  </a>
                }
              />
            </>
          )}

          {/* DAY 8 */}
          {activeDay === 8 && (
            <>
              <TimelineItem
                time="09:30"
                title="上午景點"
                icon={<Trees className="w-5 h-5 text-green-700" />}
                description="探訪擁有1300年歷史的『那谷寺』，奇岩遊仙境與紅葉美景聞名遐邇。接著前往『湯之國森林』，在古民家聚落中體驗金箔、友禪染等加賀傳統工藝。"
                extra={
                  <div className="grid grid-cols-2 gap-3 mt-2">
                    <a
                      href="https://maps.app.goo.gl/LHXGk86NmqSTS97R9"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all"
                    >
                      <img
                        src="https://i.ytimg.com/vi/rXAZfwQkFGc/maxresdefault.jpg"
                        className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                        alt="那谷寺"
                      />
                      <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                        那谷寺{" "}
                        <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                      </div>
                    </a>
                    <a
                      href="https://maps.app.goo.gl/bbQnycYWrYXJVg9L6"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all"
                    >
                      <img
                        src="https://tabiiro.travel/img/articles/19052901/main.JPG"
                        className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                        alt="工藝村"
                      />
                      <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                        湯之國森林{" "}
                        <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                      </div>
                    </a>
                  </div>
                }
              />
              <TimelineItem
                time="12:00"
                title="午餐：小松 武兵衛"
                icon={<Utensils className="w-5 h-5 text-slate-600" />}
                description="深受當地人喜愛的傳統料理店，提供樸實而美味的日式定食與麵食，是品嚐在地風味的絕佳選擇。"
                extra={
                  <a
                    href="https://maps.app.goo.gl/qXsN3yHTEMMckzXj7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all mt-2"
                  >
                    <img
                      src="https://tblg.k-img.com/restaurant/images/Rvw/309773/640x640_rect_287e6c5529914ca95468db6781faec95.jpg"
                      className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                      alt="小松 武兵衛"
                    />
                    <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                      小松 武兵衛{" "}
                      <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                    </div>
                  </a>
                }
              />
              <TimelineItem
                time="14:00"
                title="下午景點"
                icon={<Landmark className="w-5 h-5 text-red-600" />}
                description="參拜加賀國一之宮『白山比咩神社』，這裡是全日本三千多座白山神社的總本宮，充滿靈氣。隨後造訪著名的『車多酒造』，品嚐名酒『天狗舞』，感受加賀地酒的魅力。"
                extra={
                  <div className="grid grid-cols-2 gap-3 mt-2">
                    <a
                      href="https://maps.app.goo.gl/TANDXnQVQorpKQHZ7"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all"
                    >
                      <img
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNhmqtfffLeKs7eKuNmMQqksZ7XjKdZiaPKQ&s"
                        className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                        alt="白山比咩神社"
                      />
                      <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                        白山比咩神社{" "}
                        <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                      </div>
                    </a>
                    <a
                      href="https://maps.app.goo.gl/NBR5ywp39x9hqk7U8"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all"
                    >
                      <img
                        src="https://storage.googleapis.com/winentaste-alcohol-prod-assets/d6bc0dcf52a2f9bce8d01027dc87ed9c9917f5bd.jpg?1645610738"
                        className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                        alt="車多酒造"
                      />
                      <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                        車多酒造{" "}
                        <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                      </div>
                    </a>
                  </div>
                }
              />
              <TimelineItem
                time="17:00"
                title="抵達金澤並入住"
                icon={<MapPin className="w-5 h-5 text-red-500" />}
                description="完成中部北陸大環線，回到金澤市區。您可以選擇入住擁有大浴場與庭園景觀的『三井花園酒店』，或是充滿現代藝術設計感的『凱悅尚萃酒店』，享受舒適的夜晚。"
                extra={
                  <div className="grid grid-cols-2 gap-3 mt-2">
                    <a
                      href="https://maps.app.goo.gl/Dn6KYJepqhAEjz7Y7"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all"
                    >
                      <img
                        src="https://visitkanazawa.jp/lsc/upfile/spot/0004/0023/40023_3_l.jpg"
                        className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                        alt="三井花園"
                      />
                      <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                        金澤三井花園酒店{" "}
                        <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                      </div>
                    </a>
                    <a
                      href="https://maps.app.goo.gl/RaexjvSjXRGDi7oA9"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all"
                    >
                      <img
                        src="https://s3.us-west-1.amazonaws.com/assets.curatorstravel.com/1920/hotels/1367/1700125942762.webp"
                        className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                        alt="凱悅尚萃"
                      />
                      <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                        金澤凱悅尚萃酒店{" "}
                        <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                      </div>
                    </a>
                  </div>
                }
              />
              <TimelineItem
                time="19:00"
                title="晚餐"
                icon={<Utensils className="w-5 h-5 text-pink-500" />}
                description="今晚是自由活動時間，您可以在金澤車站周邊或香林坊地區，探索當地的居酒屋或海鮮餐廳，享受金澤的夜生活。"
                isLast
              />
            </>
          )}

          {/* DAY 9 */}
          {activeDay === 9 && (
            <>
              <TimelineItem
                time="09:30"
                title="尾山神社"
                icon={<Landmark className="w-5 h-5 text-amber-700" />}
                description="祭祀加賀藩祖前田利家的神社。最吸睛的是融合了和風、中國風與西洋風格的神門，頂部的彩繪玻璃在陽光下閃耀，是金澤獨特的代表性建築。"
                extra={
                  <a
                    href="https://maps.app.goo.gl/GGWiYVWRwLC2yXYd8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all mt-2"
                  >
                    <img
                      src="https://i0.wp.com/journey.tw/wp-content/uploads/2025/02/20250224153551_0_272ad9.jpg?resize=1100%2C734&quality=99&ssl=1"
                      className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                      alt="尾山神社"
                    />
                    <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                      尾山神社{" "}
                      <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                    </div>
                  </a>
                }
              />
              <TimelineItem
                time="10:30"
                title="兼六園"
                icon={<Trees className="w-5 h-5 text-green-700" />}
                description="日本三大名園之首，以『宏大、幽邃、人力、蒼古、水泉、眺望』六勝聞名。園內的徽軫燈籠是經典地標，冬季的『雪吊』更是北陸獨有的詩意風景。"
                extra={
                  <a
                    href="https://maps.app.goo.gl/AvJ8ULQva6uQP7Ti7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all mt-2"
                  >
                    <img
                      src="https://cdn.zekkei-japan.jp/images/articles/740ec3697b384a2cd57be9c68d3d7a6d.jpg"
                      className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                      alt="兼六園"
                    />
                    <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                      兼六園{" "}
                      <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                    </div>
                  </a>
                }
              />
              <TimelineItem
                time="12:00"
                title="午餐：六角堂鐵板燒"
                icon={<Utensils className="w-5 h-5 text-red-600" />}
                description="隱身於森林之中的優雅餐廳。主廚在您面前精湛演繹，將頂級能登牛與新鮮海鮮化為盤中珍饈，帶來視覺與味覺的雙重饗宴。"
                extra={
                  <a
                    href="https://maps.app.goo.gl/S2NTSq2wSWttXft69"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all mt-2"
                  >
                    <img
                      src="https://iijikanazawa.com/news/newsfile/-20210613093507.jpg"
                      className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                      alt="六角堂"
                    />
                    <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                      六角堂鐵板燒{" "}
                      <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                    </div>
                  </a>
                }
              />
              <TimelineItem
                time="14:00"
                title="東茶屋街"
                icon={<Camera className="w-5 h-5 text-indigo-500" />}
                description="金澤最大的茶屋街，保留著江戶時代的木造格子窗建築，古色古香。漫步其間，可以體驗金箔冰淇淋，探訪懷舊茶屋，感受昔日加賀藩的繁華風貌。"
                extra={
                  <a
                    href="https://maps.app.goo.gl/VZYK6Uwxn4xSseNr7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all mt-2"
                  >
                    <img
                      src="https://static.gltjp.com/glt/data/article/21000/20551/20231214_145249_260c4bdc_w1920.webp"
                      className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                      alt="東茶屋街"
                    />
                    <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                      東茶屋街{" "}
                      <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                    </div>
                  </a>
                }
              />
              <TimelineItem
                time="18:30"
                title="晚餐"
                icon={<Utensils className="w-5 h-5 text-pink-500" />}
                description="今晚繼續探索金澤美食。推薦品嚐迴轉壽司名店，或是享用加賀傳統料理『治部煮』，為這趟旅程留下美味的回憶。"
                isLast
              />
            </>
          )}

          {/* DAY 10 */}
          {activeDay === 10 && (
            <>
              <TimelineItem
                time="09:30"
                title="長町武家屋敷跡"
                icon={<Landmark className="w-5 h-5 text-slate-700" />}
                description="昔日加賀藩中上階級武士的居住地。這裡保留了獨特的土牆（土塀）、長屋門與石疊小路。冬天時，為了保護土牆免受積雪損壞，會掛上『薦掛』，是金澤冬季特有的風物詩。"
                extra={
                  <a
                    href="https://maps.app.goo.gl/D174dsxv5Pa1Md9Z6"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all mt-2"
                  >
                    <img
                      src="https://images.ctfassets.net/uoecnmts6wfs/Qg3AoTf3X86RVKowFIJSZ/6b75cc387316aafe73b83c3ac9f2500d/img_spot_002_01.jpg?q=70"
                      className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                      alt="長町武家屋敷"
                    />
                    <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                      長町武家屋敷跡{" "}
                      <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                    </div>
                  </a>
                }
              />
              <TimelineItem
                time="14:00"
                title="小松機場還車"
                icon={<Car className="w-5 h-5 text-blue-600" />}
                description="前往小松機場附近的租車公司辦理還車手續。整理這十天滿滿的回憶與戰利品，準備搭機返台。"
                extra={
                  <a
                    href="https://maps.app.goo.gl/2sJVsfSiazsZgaWJ8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all mt-2"
                  >
                    <img
                      src="https://d1grca2t3zpuug.cloudfront.net/2025/06/komatsu_01-860x645-1748865543.webp"
                      className="w-full h-50 object-cover group-hover:scale-105 transition-transform"
                      alt="小松機場"
                    />
                    <div className="p-3 text-sm font-bold text-slate-800 flex justify-between items-center">
                      小松機場{" "}
                      <Navigation className="w-4 h-4 text-blue-500 opacity-50" />
                    </div>
                  </a>
                }
              />
              <TimelineItem
                time="16:45"
                title="起飛：小松 KMQ"
                icon={<Plane className="w-5 h-5 text-blue-600" />}
                description="搭乘班機飛往桃園國際機場，結束這趟豐富的中部北陸春節之旅。"
              />
              <TimelineItem
                time="19:30"
                title="抵達：桃園 TPE"
                icon={<MapPin className="w-5 h-5 text-red-500" />}
                description="平安抵達台灣，期待下次的旅程。"
                isLast
              />
            </>
          )}
        </div>

        {/* Footer info */}
        <div className="bg-slate-50 border-t border-slate-100 p-8 text-center">
          <p className="text-[11px] text-slate-400 font-medium tracking-tight uppercase">
            2026 CNY CHUBU-HOKURIKU TOUR • PRODUCED BY ITINERARY APP
          </p>
        </div>
      </div>
    </div>
  );
};

const TimelineItem = ({
  time,
  title,
  description,
  icon,
  extra,
  isLast = false,
}) => (
  <div className={`relative pl-16 md:pl-28 ${isLast ? "" : "pb-16"}`}>
    <div className="absolute left-2 md:left-8 top-0 w-10 h-10 md:w-12 md:h-12 bg-white border-2 border-slate-100 rounded-2xl flex items-center justify-center z-10 shadow-lg transition-transform hover:scale-110">
      <div className="absolute -inset-1 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-2xl opacity-10"></div>
      {icon}
    </div>
    <div className="relative">
      <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-4 mb-3">
        <div className="bg-slate-100 px-3 py-1 rounded-lg w-fit shadow-sm border border-slate-200">
          <span className="text-xs font-black text-slate-500 font-mono tracking-tighter">
            {time}
          </span>
        </div>
        <h3 className="text-xl font-extrabold text-slate-800 tracking-tight">
          {title}
        </h3>
      </div>
      <p className="text-sm text-slate-500 font-medium leading-relaxed max-w-lg mb-4">
        {description}
      </p>
      {extra && (
        <div className="mt-4 animate-in fade-in slide-in-from-bottom-2 duration-700">
          {extra}
        </div>
      )}
    </div>
  </div>
);

export default function App() {
  return <ItineraryApp />;
}
