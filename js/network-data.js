/* 上海轨道交通线网示意数据。站名、站序和坐标来自公开资料，图由本游戏自己绘制。
 * 截至 2026-12-19：1 至 18 号线、浦江线、磁浮线、市域机场线。21、22 号线尚未开通，未画入。
 * OpenMetro 数据采用 MPL-2.0：https://github.com/Naptie/openmetro
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.MetroGame = root.MetroGame || {};
    root.MetroGame.Network = factory();
  }
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  return {
  "source": "OpenMetro cn-shanghai 2026-09-21T07:35:30.840Z；磁浮线按公开站点补画。示意图由本游戏按坐标自行绘制，不是官方线路图。",
  "asOf": "2026-12-19",
  "MAP_VIEWBOX": {
    "width": 2200,
    "height": 1180
  },
  "LINE_ORDER": [
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "10",
    "11",
    "12",
    "13",
    "14",
    "15",
    "16",
    "17",
    "18",
    "pujiang",
    "maglev",
    "airport"
  ],
  "LINES": {
    "1": {
      "id": "1",
      "name": "1号线",
      "shortName": "1",
      "color": "#E3002B",
      "textColor": "#FFFFFF",
      "softColor": "#FAD1D9",
      "isLoop": false,
      "summary": "莘庄 ↔ 富锦路",
      "stationOrder": [
        "xinzhuang",
        "waihuanlu",
        "lianhua_road",
        "jinjiang_park",
        "shanghai_south_railway_station",
        "caobao_road",
        "shanghai_indoor_stadium",
        "xujiahui",
        "hengshan_road",
        "changshu_road",
        "south_shaanxi_road",
        "site_of_the_first_cpc_national_congress_south_huangpi_road",
        "people_s_square",
        "xinzha_road",
        "hanzhong_road",
        "shanghai_railway_station",
        "north_zhongshan_road",
        "yanchang_road",
        "shanghai_circus_world",
        "wenshui_road",
        "pengpu_xincun",
        "gongkang_road",
        "tonghe_xincun",
        "hulan_road",
        "gongfu_xincun",
        "bao_an_highway",
        "west_youyi_road",
        "fujin_road"
      ],
      "paths": [
        [
          "xinzhuang",
          "waihuanlu",
          "lianhua_road",
          "jinjiang_park",
          "shanghai_south_railway_station",
          "caobao_road",
          "shanghai_indoor_stadium",
          "xujiahui",
          "hengshan_road",
          "changshu_road",
          "south_shaanxi_road",
          "site_of_the_first_cpc_national_congress_south_huangpi_road",
          "people_s_square",
          "xinzha_road",
          "hanzhong_road",
          "shanghai_railway_station",
          "north_zhongshan_road",
          "yanchang_road",
          "shanghai_circus_world",
          "wenshui_road",
          "pengpu_xincun",
          "gongkang_road",
          "tonghe_xincun",
          "hulan_road",
          "gongfu_xincun",
          "bao_an_highway",
          "west_youyi_road",
          "fujin_road"
        ]
      ]
    },
    "2": {
      "id": "2",
      "name": "2号线",
      "shortName": "2",
      "color": "#82BF25",
      "textColor": "#FFFFFF",
      "softColor": "#E9F3D8",
      "isLoop": false,
      "summary": "蟠祥路·国家会计学院 ↔ 浦东1号2号航站楼",
      "stationOrder": [
        "panxiang_road_shanghai_national_accounting_institute",
        "national_exhibition_and_convention_center",
        "hongqiao_railway_station",
        "hongqiao_airport_terminal_2",
        "songhong_road",
        "beixinjing",
        "weining_road",
        "loushanguan_road",
        "zhongshan_park",
        "jiangsu_road",
        "jing_an_temple",
        "west_nanjing_road",
        "people_s_square",
        "east_nanjing_road",
        "lujiazui",
        "south_pudong_road",
        "century_avenue",
        "shanghai_science_technology_museum",
        "century_park",
        "longyang_road",
        "zhangjiang_high_technology_park",
        "jinke_road",
        "guanglan_road",
        "tangzhen",
        "middle_chuangxin_road",
        "east_huaxia_road",
        "chuansha",
        "lingkong_road",
        "yuandong_avenue",
        "haitiansan_road",
        "pudong_airport_terminal_1_2"
      ],
      "paths": [
        [
          "panxiang_road_shanghai_national_accounting_institute",
          "national_exhibition_and_convention_center",
          "hongqiao_railway_station",
          "hongqiao_airport_terminal_2",
          "songhong_road",
          "beixinjing",
          "weining_road",
          "loushanguan_road",
          "zhongshan_park",
          "jiangsu_road",
          "jing_an_temple",
          "west_nanjing_road",
          "people_s_square",
          "east_nanjing_road",
          "lujiazui",
          "south_pudong_road",
          "century_avenue",
          "shanghai_science_technology_museum",
          "century_park",
          "longyang_road",
          "zhangjiang_high_technology_park",
          "jinke_road",
          "guanglan_road",
          "tangzhen",
          "middle_chuangxin_road",
          "east_huaxia_road",
          "chuansha",
          "lingkong_road",
          "yuandong_avenue",
          "haitiansan_road",
          "pudong_airport_terminal_1_2"
        ]
      ]
    },
    "3": {
      "id": "3",
      "name": "3号线",
      "shortName": "3",
      "color": "#FCD600",
      "textColor": "#231F20",
      "softColor": "#FEF8D1",
      "isLoop": false,
      "summary": "上海南站 ↔ 江杨北路",
      "stationOrder": [
        "shanghai_south_railway_station",
        "shilong_road",
        "longcao_road",
        "caoxi_road",
        "yishan_road",
        "hongqiao_road",
        "west_yan_an_road",
        "zhongshan_park",
        "jinshajiang_road",
        "caoyang_road",
        "zhenping_road",
        "zhongtan_road",
        "shanghai_railway_station",
        "baoshan_road",
        "dongbaoxing_road",
        "hongkou_football_stadium",
        "chifeng_road",
        "dabaishu",
        "jiangwan_town",
        "west_yingao_road",
        "south_changjiang_road",
        "songfa_road",
        "zhanghuabang",
        "songbin_road",
        "shuichan_road",
        "baoyang_road",
        "youyi_road",
        "tieli_road",
        "north_jiangyang_road"
      ],
      "paths": [
        [
          "shanghai_south_railway_station",
          "shilong_road",
          "longcao_road",
          "caoxi_road",
          "yishan_road",
          "hongqiao_road",
          "west_yan_an_road",
          "zhongshan_park",
          "jinshajiang_road",
          "caoyang_road",
          "zhenping_road",
          "zhongtan_road",
          "shanghai_railway_station",
          "baoshan_road",
          "dongbaoxing_road",
          "hongkou_football_stadium",
          "chifeng_road",
          "dabaishu",
          "jiangwan_town",
          "west_yingao_road",
          "south_changjiang_road",
          "songfa_road",
          "zhanghuabang",
          "songbin_road",
          "shuichan_road",
          "baoyang_road",
          "youyi_road",
          "tieli_road",
          "north_jiangyang_road"
        ]
      ]
    },
    "4": {
      "id": "4",
      "name": "4号线",
      "shortName": "4",
      "color": "#461D84",
      "textColor": "#FFFFFF",
      "softColor": "#DED6E9",
      "isLoop": true,
      "summary": "环线 · 26 站",
      "stationOrder": [
        "shanghai_indoor_stadium",
        "yishan_road",
        "hongqiao_road",
        "west_yan_an_road",
        "zhongshan_park",
        "jinshajiang_road",
        "caoyang_road",
        "zhenping_road",
        "zhongtan_road",
        "shanghai_railway_station",
        "baoshan_road",
        "hailun_road",
        "linping_road",
        "dalian_road",
        "yangshupu_road",
        "pudong_avenue",
        "century_avenue",
        "xiangcheng_road",
        "lancun_road",
        "tangqiao",
        "nanpu_bridge",
        "south_xizang_road",
        "luban_road",
        "damuqiao_road",
        "dong_an_road",
        "shanghai_stadium"
      ],
      "paths": [
        [
          "shanghai_indoor_stadium",
          "yishan_road",
          "hongqiao_road",
          "west_yan_an_road",
          "zhongshan_park",
          "jinshajiang_road",
          "caoyang_road",
          "zhenping_road",
          "zhongtan_road",
          "shanghai_railway_station",
          "baoshan_road",
          "hailun_road",
          "linping_road",
          "dalian_road",
          "yangshupu_road",
          "pudong_avenue",
          "century_avenue",
          "xiangcheng_road",
          "lancun_road",
          "tangqiao",
          "nanpu_bridge",
          "south_xizang_road",
          "luban_road",
          "damuqiao_road",
          "dong_an_road",
          "shanghai_stadium"
        ]
      ]
    },
    "5": {
      "id": "5",
      "name": "5号线",
      "shortName": "5",
      "color": "#944D9A",
      "textColor": "#FFFFFF",
      "softColor": "#ECDFED",
      "isLoop": false,
      "summary": "莘庄 ↔ 奉贤新城 / 闵行开发区",
      "stationOrder": [
        "xinzhuang",
        "chunshen_road",
        "yindu_road",
        "zhuanqiao",
        "beiqiao",
        "jianchuan_road",
        "dongchuan_road",
        "jiangchuan_road",
        "xidu",
        "xiaotang",
        "fengpu_avenue",
        "huanchengdong_road",
        "wangyuan_road",
        "jinhai_lake",
        "fengxian_xincheng",
        "jinping_road",
        "huaning_road",
        "wenjing_road",
        "minhang_development_zone"
      ],
      "paths": [
        [
          "xinzhuang",
          "chunshen_road",
          "yindu_road",
          "zhuanqiao",
          "beiqiao",
          "jianchuan_road",
          "dongchuan_road",
          "jiangchuan_road",
          "xidu",
          "xiaotang",
          "fengpu_avenue",
          "huanchengdong_road",
          "wangyuan_road",
          "jinhai_lake",
          "fengxian_xincheng"
        ],
        [
          "dongchuan_road",
          "jinping_road",
          "huaning_road",
          "wenjing_road",
          "minhang_development_zone"
        ]
      ]
    },
    "6": {
      "id": "6",
      "name": "6号线",
      "shortName": "6",
      "color": "#D40068",
      "textColor": "#FFFFFF",
      "softColor": "#F7D1E4",
      "isLoop": false,
      "summary": "东方体育中心 ↔ 港城路",
      "stationOrder": [
        "oriental_sports_center",
        "south_lingyan_road",
        "shangnan_road",
        "west_huaxia_road",
        "gaoqing_road",
        "dongming_road",
        "west_gaoke_road",
        "linyi_xincun",
        "shanghai_children_s_medical_center",
        "lancun_road",
        "pudian_road",
        "century_avenue",
        "yuanshen_sports_center",
        "minsheng_road",
        "beiyangjing_road",
        "deping_road",
        "yunshan_road",
        "jinqiao_road",
        "boxing_road",
        "wulian_road",
        "jufeng_road",
        "dongjing_road",
        "wuzhou_avenue",
        "zhouhai_road",
        "south_waigaoqiao_free_trade_zone",
        "hangjin_road",
        "north_waigaoqiao_free_trade_zone",
        "gangcheng_road"
      ],
      "paths": [
        [
          "oriental_sports_center",
          "south_lingyan_road",
          "shangnan_road",
          "west_huaxia_road",
          "gaoqing_road",
          "dongming_road",
          "west_gaoke_road",
          "linyi_xincun",
          "shanghai_children_s_medical_center",
          "lancun_road",
          "pudian_road",
          "century_avenue",
          "yuanshen_sports_center",
          "minsheng_road",
          "beiyangjing_road",
          "deping_road",
          "yunshan_road",
          "jinqiao_road",
          "boxing_road",
          "wulian_road",
          "jufeng_road",
          "dongjing_road",
          "wuzhou_avenue",
          "zhouhai_road",
          "south_waigaoqiao_free_trade_zone",
          "hangjin_road",
          "north_waigaoqiao_free_trade_zone",
          "gangcheng_road"
        ]
      ]
    },
    "7": {
      "id": "7",
      "name": "7号线",
      "shortName": "7",
      "color": "#ED6F00",
      "textColor": "#FFFFFF",
      "softColor": "#FCE5D1",
      "isLoop": false,
      "summary": "美兰湖 ↔ 花木路",
      "stationOrder": [
        "meilan_lake",
        "luonan_xincun",
        "panguang_road",
        "liuhang",
        "gucun_park",
        "qihua_road",
        "shanghai_university",
        "nanchen_road",
        "shangda_road",
        "changzhong_road",
        "dachang_town",
        "xingzhi_road",
        "dahuasan_road",
        "xincun_road",
        "langao_road",
        "zhenping_road",
        "changshou_road",
        "changping_road",
        "jing_an_temple",
        "changshu_road",
        "zhaojiabang_road",
        "dong_an_road",
        "middle_longhua_road",
        "houtan",
        "changqing_road",
        "yaohua_road",
        "yuntai_road",
        "west_gaoke_road",
        "south_yanggao_road",
        "jinxiu_road",
        "fanghua_road",
        "longyang_road",
        "huamu_road"
      ],
      "paths": [
        [
          "meilan_lake",
          "luonan_xincun",
          "panguang_road",
          "liuhang",
          "gucun_park",
          "qihua_road",
          "shanghai_university",
          "nanchen_road",
          "shangda_road",
          "changzhong_road",
          "dachang_town",
          "xingzhi_road",
          "dahuasan_road",
          "xincun_road",
          "langao_road",
          "zhenping_road",
          "changshou_road",
          "changping_road",
          "jing_an_temple",
          "changshu_road",
          "zhaojiabang_road",
          "dong_an_road",
          "middle_longhua_road",
          "houtan",
          "changqing_road",
          "yaohua_road",
          "yuntai_road",
          "west_gaoke_road",
          "south_yanggao_road",
          "jinxiu_road",
          "fanghua_road",
          "longyang_road",
          "huamu_road"
        ]
      ]
    },
    "8": {
      "id": "8",
      "name": "8号线",
      "shortName": "8",
      "color": "#0094D8",
      "textColor": "#FFFFFF",
      "softColor": "#D1ECF8",
      "isLoop": false,
      "summary": "沈杜公路 ↔ 市光路",
      "stationOrder": [
        "shendu_highway",
        "lianhang_road",
        "jiangyue_road",
        "pujiang_town",
        "luheng_road",
        "lingzhao_xincun",
        "oriental_sports_center",
        "yangsi",
        "chengshan_road",
        "yaohua_road",
        "china_art_museum",
        "south_xizang_road",
        "lujiabang_road",
        "laoximen",
        "dashijie",
        "people_s_square",
        "qufu_road",
        "zhongxing_road",
        "north_xizang_road",
        "hongkou_football_stadium",
        "quyang_road",
        "siping_road",
        "anshan_xincun",
        "jiangpu_road",
        "huangxing_road",
        "middle_yanji_road",
        "huangxing_park",
        "xiangyin_road",
        "nenjiang_road",
        "shiguang_road"
      ],
      "paths": [
        [
          "shendu_highway",
          "lianhang_road",
          "jiangyue_road",
          "pujiang_town",
          "luheng_road",
          "lingzhao_xincun",
          "oriental_sports_center",
          "yangsi",
          "chengshan_road",
          "yaohua_road",
          "china_art_museum",
          "south_xizang_road",
          "lujiabang_road",
          "laoximen",
          "dashijie",
          "people_s_square",
          "qufu_road",
          "zhongxing_road",
          "north_xizang_road",
          "hongkou_football_stadium",
          "quyang_road",
          "siping_road",
          "anshan_xincun",
          "jiangpu_road",
          "huangxing_road",
          "middle_yanji_road",
          "huangxing_park",
          "xiangyin_road",
          "nenjiang_road",
          "shiguang_road"
        ]
      ]
    },
    "9": {
      "id": "9",
      "name": "9号线",
      "shortName": "9",
      "color": "#87CAED",
      "textColor": "#10344E",
      "softColor": "#E9F5FC",
      "isLoop": false,
      "summary": "上海松江站 ↔ 曹路",
      "stationOrder": [
        "shanghai_songjiang_railway_station",
        "zuibaichi_park",
        "songjiang_sports_center",
        "songjiang_xincheng",
        "songjiang_university_town",
        "dongjing",
        "sheshan",
        "sijing",
        "jiuting",
        "zhongchun_road",
        "qibao",
        "xingzhong_road",
        "hechuan_road",
        "caohejing_hi_tech_park",
        "guilin_road",
        "yishan_road",
        "xujiahui",
        "zhaojiabang_road",
        "jiashan_road",
        "dapuqiao",
        "madang_road",
        "lujiabang_road",
        "xiaonanmen",
        "shangcheng_road",
        "century_avenue",
        "middle_yanggao_road",
        "fangdian_road",
        "lantian_road",
        "taierzhuang_road",
        "jinqiao",
        "jinji_road",
        "jinhai_road",
        "gutang_road",
        "minlei_road",
        "caolu"
      ],
      "paths": [
        [
          "shanghai_songjiang_railway_station",
          "zuibaichi_park",
          "songjiang_sports_center",
          "songjiang_xincheng",
          "songjiang_university_town",
          "dongjing",
          "sheshan",
          "sijing",
          "jiuting",
          "zhongchun_road",
          "qibao",
          "xingzhong_road",
          "hechuan_road",
          "caohejing_hi_tech_park",
          "guilin_road",
          "yishan_road",
          "xujiahui",
          "zhaojiabang_road",
          "jiashan_road",
          "dapuqiao",
          "madang_road",
          "lujiabang_road",
          "xiaonanmen",
          "shangcheng_road",
          "century_avenue",
          "middle_yanggao_road",
          "fangdian_road",
          "lantian_road",
          "taierzhuang_road",
          "jinqiao",
          "jinji_road",
          "jinhai_road",
          "gutang_road",
          "minlei_road",
          "caolu"
        ]
      ]
    },
    "10": {
      "id": "10",
      "name": "10号线",
      "shortName": "10",
      "color": "#C6AFD4",
      "textColor": "#2E1E3F",
      "softColor": "#F5F1F7",
      "isLoop": false,
      "summary": "虹桥火车站 ↔ 基隆路 / 航中路",
      "stationOrder": [
        "hongqiao_railway_station",
        "hongqiao_airport_terminal_2",
        "hongqiao_airport_terminal_1",
        "shanghai_zoo",
        "longxi_road",
        "shuicheng_road",
        "yili_road",
        "songyuan_road",
        "hongqiao_road",
        "jiao_tong_university",
        "shanghai_library",
        "south_shaanxi_road",
        "site_of_the_first_cpc_national_congress_xintiandi",
        "laoximen",
        "yuyuan_garden",
        "east_nanjing_road",
        "tiantong_road",
        "north_sichuan_road",
        "hailun_road",
        "youdian_xincun",
        "siping_road",
        "tongji_university",
        "guoquan_road",
        "wujiaochang",
        "jiangwan_stadium",
        "sanmen_road",
        "east_yingao_road",
        "xinjiangwancheng",
        "guofan_road",
        "shuangjiang_road",
        "west_gaoqiao",
        "gaoqiao",
        "gangcheng_road",
        "jilong_road",
        "longbai_xincun",
        "ziteng_road",
        "hangzhong_road"
      ],
      "paths": [
        [
          "hongqiao_railway_station",
          "hongqiao_airport_terminal_2",
          "hongqiao_airport_terminal_1",
          "shanghai_zoo",
          "longxi_road",
          "shuicheng_road",
          "yili_road",
          "songyuan_road",
          "hongqiao_road",
          "jiao_tong_university",
          "shanghai_library",
          "south_shaanxi_road",
          "site_of_the_first_cpc_national_congress_xintiandi",
          "laoximen",
          "yuyuan_garden",
          "east_nanjing_road",
          "tiantong_road",
          "north_sichuan_road",
          "hailun_road",
          "youdian_xincun",
          "siping_road",
          "tongji_university",
          "guoquan_road",
          "wujiaochang",
          "jiangwan_stadium",
          "sanmen_road",
          "east_yingao_road",
          "xinjiangwancheng",
          "guofan_road",
          "shuangjiang_road",
          "west_gaoqiao",
          "gaoqiao",
          "gangcheng_road",
          "jilong_road"
        ],
        [
          "longxi_road",
          "longbai_xincun",
          "ziteng_road",
          "hangzhong_road"
        ]
      ]
    },
    "11": {
      "id": "11",
      "name": "11号线",
      "shortName": "11",
      "color": "#871C2B",
      "textColor": "#FFFFFF",
      "softColor": "#E9D6D9",
      "isLoop": false,
      "summary": "嘉定北 ↔ 迪士尼 / 花桥",
      "stationOrder": [
        "north_jiading",
        "west_jiading",
        "baiyin_road",
        "jiading_xincheng",
        "malu",
        "chenxiang_highway",
        "nanxiang",
        "taopu_xincun",
        "wuwei_road",
        "qilianshan_road",
        "liziyuan",
        "shanghai_west_railway_station",
        "zhenru",
        "fengqiao_road",
        "caoyang_road",
        "longde_road",
        "jiangsu_road",
        "jiao_tong_university",
        "xujiahui",
        "shanghai_swimming_center",
        "longhua",
        "yunjin_road",
        "longyao_road",
        "oriental_sports_center",
        "sanlin",
        "east_sanlin",
        "pusan_road",
        "kangheng_road",
        "yuqiao",
        "luoshan_road",
        "xiuyan_road",
        "kangxin_highway",
        "disney_resort",
        "shanghai_circuit",
        "east_changji_road",
        "shanghai_automobile_city",
        "anting",
        "zhaofeng_road",
        "guangming_road",
        "huaqiao"
      ],
      "paths": [
        [
          "north_jiading",
          "west_jiading",
          "baiyin_road",
          "jiading_xincheng",
          "malu",
          "chenxiang_highway",
          "nanxiang",
          "taopu_xincun",
          "wuwei_road",
          "qilianshan_road",
          "liziyuan",
          "shanghai_west_railway_station",
          "zhenru",
          "fengqiao_road",
          "caoyang_road",
          "longde_road",
          "jiangsu_road",
          "jiao_tong_university",
          "xujiahui",
          "shanghai_swimming_center",
          "longhua",
          "yunjin_road",
          "longyao_road",
          "oriental_sports_center",
          "sanlin",
          "east_sanlin",
          "pusan_road",
          "kangheng_road",
          "yuqiao",
          "luoshan_road",
          "xiuyan_road",
          "kangxin_highway",
          "disney_resort"
        ],
        [
          "jiading_xincheng",
          "shanghai_circuit",
          "east_changji_road",
          "shanghai_automobile_city",
          "anting",
          "zhaofeng_road",
          "guangming_road",
          "huaqiao"
        ]
      ]
    },
    "12": {
      "id": "12",
      "name": "12号线",
      "shortName": "12",
      "color": "#007A60",
      "textColor": "#FFFFFF",
      "softColor": "#D1E7E2",
      "isLoop": false,
      "summary": "七莘路 ↔ 金海路",
      "stationOrder": [
        "qixin_road",
        "hongxin_road",
        "gudai_road",
        "donglan_road",
        "hongmei_road",
        "hongcao_road",
        "guilin_park",
        "caobao_road",
        "longcao_road",
        "longhua",
        "middle_longhua_road",
        "damuqiao_road",
        "jiashan_road",
        "south_shaanxi_road",
        "west_nanjing_road",
        "hanzhong_road",
        "qufu_road",
        "tiantong_road",
        "international_cruise_terminal",
        "tilanqiao",
        "dalian_road",
        "jiangpu_park",
        "ningguo_road",
        "longchang_road",
        "aiguo_road",
        "fuxing_island",
        "donglu_road",
        "jufeng_road",
        "north_yanggao_road",
        "jinjing_road",
        "shenjiang_road",
        "jinhai_road"
      ],
      "paths": [
        [
          "qixin_road",
          "hongxin_road",
          "gudai_road",
          "donglan_road",
          "hongmei_road",
          "hongcao_road",
          "guilin_park",
          "caobao_road",
          "longcao_road",
          "longhua",
          "middle_longhua_road",
          "damuqiao_road",
          "jiashan_road",
          "south_shaanxi_road",
          "west_nanjing_road",
          "hanzhong_road",
          "qufu_road",
          "tiantong_road",
          "international_cruise_terminal",
          "tilanqiao",
          "dalian_road",
          "jiangpu_park",
          "ningguo_road",
          "longchang_road",
          "aiguo_road",
          "fuxing_island",
          "donglu_road",
          "jufeng_road",
          "north_yanggao_road",
          "jinjing_road",
          "shenjiang_road",
          "jinhai_road"
        ]
      ]
    },
    "13": {
      "id": "13",
      "name": "13号线",
      "shortName": "13",
      "color": "#E999C0",
      "textColor": "#3B1D2C",
      "softColor": "#FBEDF4",
      "isLoop": false,
      "summary": "金运路 ↔ 张江路",
      "stationOrder": [
        "jinyun_road",
        "west_jinshajiang_road",
        "fengzhuang",
        "south_qilianshan_road",
        "zhenbei_road",
        "daduhe_road",
        "jinshajiang_road",
        "longde_road",
        "wuning_road",
        "changshou_road",
        "jiangning_road",
        "hanzhong_road",
        "shanghai_natural_history_museum",
        "west_nanjing_road",
        "middle_huaihai_road",
        "site_of_the_first_cpc_national_congress_xintiandi",
        "madang_road",
        "world_expo_museum",
        "shibo_avenue",
        "changqing_road",
        "chengshan_road",
        "dongming_road",
        "huapeng_road",
        "xia_nan_road",
        "beicai",
        "chengchun_road",
        "lianxi_road",
        "middle_huaxia_road",
        "zhongke_road",
        "xuelin_road",
        "zhangjiang_road"
      ],
      "paths": [
        [
          "jinyun_road",
          "west_jinshajiang_road",
          "fengzhuang",
          "south_qilianshan_road",
          "zhenbei_road",
          "daduhe_road",
          "jinshajiang_road",
          "longde_road",
          "wuning_road",
          "changshou_road",
          "jiangning_road",
          "hanzhong_road",
          "shanghai_natural_history_museum",
          "west_nanjing_road",
          "middle_huaihai_road",
          "site_of_the_first_cpc_national_congress_xintiandi",
          "madang_road",
          "world_expo_museum",
          "shibo_avenue",
          "changqing_road",
          "chengshan_road",
          "dongming_road",
          "huapeng_road",
          "xia_nan_road",
          "beicai",
          "chengchun_road",
          "lianxi_road",
          "middle_huaxia_road",
          "zhongke_road",
          "xuelin_road",
          "zhangjiang_road"
        ]
      ]
    },
    "14": {
      "id": "14",
      "name": "14号线",
      "shortName": "14",
      "color": "#616020",
      "textColor": "#FFFFFF",
      "softColor": "#E3E2D7",
      "isLoop": false,
      "summary": "封浜 ↔ 桂桥路",
      "stationOrder": [
        "fengbang",
        "lexiu_road",
        "lintao_road",
        "jiayi_road",
        "dingbian_road",
        "zhenxin_xincun",
        "zhenguang_road",
        "tongchuan_road",
        "zhenru",
        "zhongning_road",
        "caoyang_road",
        "wuning_road",
        "wuding_road",
        "jing_an_temple",
        "site_of_the_first_cpc_national_congress_south_huangpi_road",
        "dashijie",
        "yuyuan_garden",
        "lujiazui",
        "south_pudong_road_14",
        "pudong_avenue",
        "yuanshen_road",
        "changyi_road",
        "xiepu_road",
        "yunshan_road",
        "lantian_road",
        "huangyang_road",
        "yunshun_road",
        "pudong_football_stadium",
        "jinyue_road",
        "guiqiao_road"
      ],
      "paths": [
        [
          "fengbang",
          "lexiu_road",
          "lintao_road",
          "jiayi_road",
          "dingbian_road",
          "zhenxin_xincun",
          "zhenguang_road",
          "tongchuan_road",
          "zhenru",
          "zhongning_road",
          "caoyang_road",
          "wuning_road",
          "wuding_road",
          "jing_an_temple",
          "site_of_the_first_cpc_national_congress_south_huangpi_road",
          "dashijie",
          "yuyuan_garden",
          "lujiazui",
          "south_pudong_road_14",
          "pudong_avenue",
          "yuanshen_road",
          "changyi_road",
          "xiepu_road",
          "yunshan_road",
          "lantian_road",
          "huangyang_road",
          "yunshun_road",
          "pudong_football_stadium",
          "jinyue_road",
          "guiqiao_road"
        ]
      ]
    },
    "15": {
      "id": "15",
      "name": "15号线",
      "shortName": "15",
      "color": "#C8B38E",
      "textColor": "#3A2E1C",
      "softColor": "#F5F1EB",
      "isLoop": false,
      "summary": "紫竹高新区 ↔ 顾村公园",
      "stationOrder": [
        "zizhu_hi_tech_park",
        "yongde_road",
        "yuanjiang_road",
        "shuangbai_road",
        "shujian_road",
        "jingxi_road",
        "south_hongmei_road",
        "jinghong_road",
        "zhumei_road",
        "luoxiu_road",
        "east_china_university_of_science_and_technology",
        "shanghai_south_railway_station",
        "guilin_park",
        "guilin_road",
        "wuzhong_road",
        "yaohong_road",
        "hongbaoshi_road",
        "loushanguan_road",
        "changfeng_park",
        "daduhe_road",
        "north_meiling_road",
        "tongchuan_road",
        "shanghai_west_railway_station",
        "east_wuwei_road",
        "gulang_road",
        "qi_an_road",
        "nanda_road",
        "fengxiang_road",
        "jinqiu_road",
        "gucun_park"
      ],
      "paths": [
        [
          "zizhu_hi_tech_park",
          "yongde_road",
          "yuanjiang_road",
          "shuangbai_road",
          "shujian_road",
          "jingxi_road",
          "south_hongmei_road",
          "jinghong_road",
          "zhumei_road",
          "luoxiu_road",
          "east_china_university_of_science_and_technology",
          "shanghai_south_railway_station",
          "guilin_park",
          "guilin_road",
          "wuzhong_road",
          "yaohong_road",
          "hongbaoshi_road",
          "loushanguan_road",
          "changfeng_park",
          "daduhe_road",
          "north_meiling_road",
          "tongchuan_road",
          "shanghai_west_railway_station",
          "east_wuwei_road",
          "gulang_road",
          "qi_an_road",
          "nanda_road",
          "fengxiang_road",
          "jinqiu_road",
          "gucun_park"
        ]
      ]
    },
    "16": {
      "id": "16",
      "name": "16号线",
      "shortName": "16",
      "color": "#98D1C0",
      "textColor": "#16352C",
      "softColor": "#ECF7F4",
      "isLoop": false,
      "summary": "龙阳路 ↔ 滴水湖",
      "stationOrder": [
        "longyang_road",
        "middle_huaxia_road",
        "luoshan_road",
        "east_zhoupu",
        "heshahangcheng",
        "east_hangtou",
        "xinchang",
        "wild_animal_park",
        "huinan",
        "east_huinan",
        "shuyuan",
        "lingang_avenue",
        "dishui_lake"
      ],
      "paths": [
        [
          "longyang_road",
          "middle_huaxia_road",
          "luoshan_road",
          "east_zhoupu",
          "heshahangcheng",
          "east_hangtou",
          "xinchang",
          "wild_animal_park",
          "huinan",
          "east_huinan",
          "shuyuan",
          "lingang_avenue",
          "dishui_lake"
        ]
      ]
    },
    "17": {
      "id": "17",
      "name": "17号线",
      "shortName": "17",
      "color": "#BB796F",
      "textColor": "#FFFFFF",
      "softColor": "#F3E7E5",
      "isLoop": false,
      "summary": "虹桥火车站 ↔ 西岑",
      "stationOrder": [
        "hongqiao_railway_station",
        "national_exhibition_and_convention_center",
        "panlong_road",
        "xuying_road",
        "xujingbeicheng",
        "middle_jiasong_road",
        "zhaoxiang",
        "huijin_road",
        "qingpu_xincheng",
        "caoying_road",
        "dianshanhu_avenue",
        "zhujiajiao",
        "oriental_land",
        "xicen"
      ],
      "paths": [
        [
          "hongqiao_railway_station",
          "national_exhibition_and_convention_center",
          "panlong_road",
          "xuying_road",
          "xujingbeicheng",
          "middle_jiasong_road",
          "zhaoxiang",
          "huijin_road",
          "qingpu_xincheng",
          "caoying_road",
          "dianshanhu_avenue",
          "zhujiajiao",
          "oriental_land",
          "xicen"
        ]
      ]
    },
    "18": {
      "id": "18",
      "name": "18号线",
      "shortName": "18",
      "color": "#C09453",
      "textColor": "#FFFFFF",
      "softColor": "#F4ECE0",
      "isLoop": false,
      "summary": "航头 ↔ 康文路",
      "stationOrder": [
        "hangtou",
        "xiasha",
        "hetao_road",
        "shenmei_road",
        "fanrong_road",
        "zhoupu",
        "kangqiao",
        "yuqiao",
        "lianxi_road",
        "beizhong_road",
        "fangxin_road",
        "longyang_road",
        "yingchun_road",
        "middle_yanggao_road",
        "minsheng_road",
        "changyi_road",
        "danyang_road",
        "pingliang_road",
        "jiangpu_park",
        "jiangpu_road",
        "fushun_road",
        "guoquan_road",
        "fudan_university",
        "shanghai_university_of_finance_and_economics",
        "yingao_road",
        "south_changjiang_road",
        "tongnan_road",
        "west_changjiang_road",
        "aihui_road",
        "hulan_road",
        "kangwen_road"
      ],
      "paths": [
        [
          "hangtou",
          "xiasha",
          "hetao_road",
          "shenmei_road",
          "fanrong_road",
          "zhoupu",
          "kangqiao",
          "yuqiao",
          "lianxi_road",
          "beizhong_road",
          "fangxin_road",
          "longyang_road",
          "yingchun_road",
          "middle_yanggao_road",
          "minsheng_road",
          "changyi_road",
          "danyang_road",
          "pingliang_road",
          "jiangpu_park",
          "jiangpu_road",
          "fushun_road",
          "guoquan_road",
          "fudan_university",
          "shanghai_university_of_finance_and_economics",
          "yingao_road",
          "south_changjiang_road",
          "tongnan_road",
          "west_changjiang_road",
          "aihui_road",
          "hulan_road",
          "kangwen_road"
        ]
      ]
    },
    "pujiang": {
      "id": "pujiang",
      "name": "浦江线",
      "shortName": "浦江",
      "color": "#B5B6B6",
      "textColor": "#1F2933",
      "softColor": "#F2F2F2",
      "isLoop": false,
      "summary": "沈杜公路 ↔ 汇臻路",
      "stationOrder": [
        "shendu_highway",
        "sanlu_highway",
        "minrui_road",
        "puhang_road",
        "dongchengyi_road",
        "huizhen_road"
      ],
      "paths": [
        [
          "shendu_highway",
          "sanlu_highway",
          "minrui_road",
          "puhang_road",
          "dongchengyi_road",
          "huizhen_road"
        ]
      ]
    },
    "maglev": {
      "id": "maglev",
      "name": "磁浮线",
      "shortName": "磁浮",
      "color": "#E87722",
      "textColor": "#FFFFFF",
      "softColor": "#FBE7D7",
      "isLoop": false,
      "summary": "龙阳路 ↔ 浦东1号2号航站楼",
      "stationOrder": [
        "longyang_road",
        "pudong_airport_terminal_1_2"
      ],
      "paths": [
        [
          "longyang_road",
          "pudong_airport_terminal_1_2"
        ]
      ]
    },
    "airport": {
      "id": "airport",
      "name": "市域机场线",
      "shortName": "机场",
      "color": "#3E7C98",
      "textColor": "#FFFFFF",
      "softColor": "#DCE7EC",
      "isLoop": false,
      "summary": "虹桥2号航站楼 ↔ 浦东1号2号航站楼",
      "stationOrder": [
        "hongqiao_airport_terminal_2",
        "zhongchun_road",
        "jinghong_road",
        "south_sanlin",
        "east_kangqiao",
        "shanghai_international_resort",
        "pudong_airport_terminal_1_2"
      ],
      "paths": [
        [
          "hongqiao_airport_terminal_2",
          "zhongchun_road",
          "jinghong_road",
          "south_sanlin",
          "east_kangqiao",
          "shanghai_international_resort",
          "pudong_airport_terminal_1_2"
        ]
      ]
    }
  },
  "STATIONS": [
    {
      "id": "aiguo_road",
      "name": "爱国路",
      "mapName": "爱国路",
      "displayLines": [
        "爱国路"
      ],
      "spokenName": "爱国路",
      "lines": [
        "12"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1464.6,
      "y": 369.5,
      "label": {
        "dx": 74,
        "dy": 0,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "aihui_road",
      "name": "爱辉路",
      "mapName": "爱辉路",
      "displayLines": [
        "爱辉路"
      ],
      "spokenName": "爱辉路",
      "lines": [
        "18"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1014.5,
      "y": 188.9,
      "label": {
        "dx": 0,
        "dy": -48,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "anting",
      "name": "安亭",
      "mapName": "安亭",
      "displayLines": [
        "安亭"
      ],
      "spokenName": "安亭",
      "lines": [
        "11"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 118.1,
      "y": 381.8,
      "label": {
        "dx": 0,
        "dy": -20,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "anshan_xincun",
      "name": "鞍山新村",
      "mapName": "鞍山新村",
      "displayLines": [
        "鞍山新村"
      ],
      "spokenName": "鞍山新村",
      "lines": [
        "8"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1279.1,
      "y": 386.4,
      "label": {
        "dx": 42,
        "dy": -61,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "baiyin_road",
      "name": "白银路",
      "mapName": "白银路",
      "displayLines": [
        "白银路"
      ],
      "spokenName": "白银路",
      "lines": [
        "11"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 303.3,
      "y": 237.5,
      "label": {
        "dx": -11,
        "dy": -16,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "bao_an_highway",
      "name": "宝安公路",
      "mapName": "宝安公路",
      "displayLines": [
        "宝安公路"
      ],
      "spokenName": "宝安公路",
      "lines": [
        "1"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 942.7,
      "y": 130.8,
      "label": {
        "dx": 22,
        "dy": -31,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "baoshan_road",
      "name": "宝山路",
      "mapName": "宝山路",
      "displayLines": [
        "宝山路"
      ],
      "spokenName": "宝山路",
      "lines": [
        "3",
        "4"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1129.7,
      "y": 451.4,
      "label": {
        "dx": 48,
        "dy": -22,
        "anchor": "start"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "baoyang_road",
      "name": "宝杨路",
      "mapName": "宝杨路",
      "displayLines": [
        "宝杨路"
      ],
      "spokenName": "宝杨路",
      "lines": [
        "3"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1143.8,
      "y": 72.9,
      "label": {
        "dx": 16,
        "dy": -23,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "beicai",
      "name": "北蔡",
      "mapName": "北蔡",
      "displayLines": [
        "北蔡"
      ],
      "spokenName": "北蔡",
      "lines": [
        "13"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1461,
      "y": 664,
      "label": {
        "dx": 22,
        "dy": -31,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "beiqiao",
      "name": "北桥",
      "mapName": "北桥",
      "displayLines": [
        "北桥"
      ],
      "spokenName": "北桥",
      "lines": [
        "5"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 878.1,
      "y": 987.5,
      "label": {
        "dx": -20,
        "dy": 0,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "bridge"
    },
    {
      "id": "beixinjing",
      "name": "北新泾",
      "mapName": "北新泾",
      "displayLines": [
        "北新泾"
      ],
      "spokenName": "北新泾",
      "lines": [
        "2"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 682.6,
      "y": 556.9,
      "label": {
        "dx": -44,
        "dy": 20,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "beiyangjing_road",
      "name": "北洋泾路",
      "mapName": "北洋泾路",
      "displayLines": [
        "北洋泾路"
      ],
      "spokenName": "北洋泾路",
      "lines": [
        "6"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1466.9,
      "y": 489.5,
      "label": {
        "dx": 74,
        "dy": 0,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "beizhong_road",
      "name": "北中路",
      "mapName": "北中路",
      "displayLines": [
        "北中路"
      ],
      "spokenName": "北中路",
      "lines": [
        "18"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1501.8,
      "y": 656.3,
      "label": {
        "dx": 42,
        "dy": 61,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "boxing_road",
      "name": "博兴路",
      "mapName": "博兴路",
      "displayLines": [
        "博兴路"
      ],
      "spokenName": "博兴路",
      "lines": [
        "6"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1607.8,
      "y": 423,
      "label": {
        "dx": 67,
        "dy": 31,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "caolu",
      "name": "曹路",
      "mapName": "曹路",
      "displayLines": [
        "曹路"
      ],
      "spokenName": "曹路",
      "lines": [
        "9"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1930.2,
      "y": 408,
      "label": {
        "dx": 18,
        "dy": -8,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "caoyang_road",
      "name": "曹杨路",
      "mapName": "曹杨路",
      "displayLines": [
        "曹杨路"
      ],
      "spokenName": "曹杨路",
      "lines": [
        "3",
        "4",
        "11",
        "14"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 868.5,
      "y": 490.9,
      "label": {
        "dx": 46,
        "dy": -66,
        "anchor": "start"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "caobao_road",
      "name": "漕宝路",
      "mapName": "漕宝路",
      "displayLines": [
        "漕宝路"
      ],
      "spokenName": "漕宝路",
      "lines": [
        "1",
        "12"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 936.4,
      "y": 702.7,
      "label": {
        "dx": -60,
        "dy": 28,
        "anchor": "end"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "caohejing_hi_tech_park",
      "name": "漕河泾开发区",
      "mapName": "漕河泾开发区",
      "displayLines": [
        "漕河泾开发区"
      ],
      "spokenName": "漕河泾开发区",
      "lines": [
        "9"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 787.2,
      "y": 690.9,
      "label": {
        "dx": -67,
        "dy": 31,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "caoxi_road",
      "name": "漕溪路",
      "mapName": "漕溪路",
      "displayLines": [
        "漕溪路"
      ],
      "spokenName": "漕溪路",
      "lines": [
        "3"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 956.1,
      "y": 682.8,
      "label": {
        "dx": 0,
        "dy": 74,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "caoying_road",
      "name": "漕盈路",
      "mapName": "漕盈路",
      "displayLines": [
        "漕盈路"
      ],
      "spokenName": "漕盈路",
      "lines": [
        "17"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 56,
      "y": 645,
      "label": {
        "dx": 61,
        "dy": 0,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "east_changji_road",
      "name": "昌吉东路",
      "mapName": "昌吉东路",
      "displayLines": [
        "昌吉东路"
      ],
      "spokenName": "昌吉东路",
      "lines": [
        "11"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 174.4,
      "y": 366.9,
      "label": {
        "dx": 20,
        "dy": 0,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "changping_road",
      "name": "昌平路",
      "mapName": "昌平路",
      "displayLines": [
        "昌平路"
      ],
      "spokenName": "昌平路",
      "lines": [
        "7"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 977.4,
      "y": 505.7,
      "label": {
        "dx": -42,
        "dy": -61,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "changyi_road",
      "name": "昌邑路",
      "mapName": "昌邑路",
      "displayLines": [
        "昌邑路"
      ],
      "spokenName": "昌邑路",
      "lines": [
        "14",
        "18"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1414.4,
      "y": 475,
      "label": {
        "dx": 66,
        "dy": 0,
        "anchor": "start"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "changshu_road",
      "name": "常熟路",
      "mapName": "常熟路",
      "displayLines": [
        "常熟路"
      ],
      "spokenName": "常熟路",
      "lines": [
        "1",
        "7"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1007.1,
      "y": 567,
      "label": {
        "dx": 60,
        "dy": -28,
        "anchor": "start"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "changzhong_road",
      "name": "场中路",
      "mapName": "场中路",
      "displayLines": [
        "场中路"
      ],
      "spokenName": "场中路",
      "lines": [
        "7"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 855.2,
      "y": 300,
      "label": {
        "dx": 0,
        "dy": -28,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "chengchun_road",
      "name": "陈春路",
      "mapName": "陈春路",
      "displayLines": [
        "陈春路"
      ],
      "spokenName": "陈春路",
      "lines": [
        "13"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1485.3,
      "y": 678.9,
      "label": {
        "dx": 0,
        "dy": 61,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "chenxiang_highway",
      "name": "陈翔公路",
      "mapName": "陈翔公路",
      "displayLines": [
        "陈翔公路"
      ],
      "spokenName": "陈翔公路",
      "lines": [
        "11"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 450.6,
      "y": 309.9,
      "label": {
        "dx": 44,
        "dy": -20,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "chengshan_road",
      "name": "成山路",
      "mapName": "成山路",
      "displayLines": [
        "成山路"
      ],
      "spokenName": "成山路",
      "lines": [
        "8",
        "13"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1220.1,
      "y": 699.3,
      "label": {
        "dx": 46,
        "dy": 66,
        "anchor": "start"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "chifeng_road",
      "name": "赤峰路",
      "mapName": "赤峰路",
      "displayLines": [
        "赤峰路"
      ],
      "spokenName": "赤峰路",
      "lines": [
        "3"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1156.7,
      "y": 364,
      "label": {
        "dx": -11,
        "dy": -16,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "chuansha",
      "name": "川沙",
      "mapName": "川沙",
      "displayLines": [
        "川沙"
      ],
      "spokenName": "川沙",
      "lines": [
        "2"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1967.8,
      "y": 626,
      "label": {
        "dx": 11,
        "dy": 16,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "middle_chuangxin_road",
      "name": "创新中路",
      "mapName": "创新中路",
      "displayLines": [
        "创新中路"
      ],
      "spokenName": "创新中路",
      "lines": [
        "2"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1907.8,
      "y": 558.8,
      "label": {
        "dx": 11,
        "dy": -16,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "chunshen_road",
      "name": "春申路",
      "mapName": "春申路",
      "displayLines": [
        "春申路"
      ],
      "spokenName": "春申路",
      "lines": [
        "5"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 763.1,
      "y": 875.3,
      "label": {
        "dx": -11,
        "dy": 16,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "dapuqiao",
      "name": "打浦桥",
      "mapName": "打浦桥",
      "displayLines": [
        "打浦桥"
      ],
      "spokenName": "打浦桥",
      "lines": [
        "9"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1095.1,
      "y": 589.2,
      "label": {
        "dx": 28,
        "dy": 39,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "bridge"
    },
    {
      "id": "dabaishu",
      "name": "大柏树",
      "mapName": "大柏树",
      "displayLines": [
        "大柏树"
      ],
      "spokenName": "大柏树",
      "lines": [
        "3"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1160.8,
      "y": 336.3,
      "label": {
        "dx": 42,
        "dy": -61,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "dachang_town",
      "name": "大场镇",
      "mapName": "大场镇",
      "displayLines": [
        "大场镇"
      ],
      "spokenName": "大场镇",
      "lines": [
        "7"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 864.9,
      "y": 329.3,
      "label": {
        "dx": -42,
        "dy": -61,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "daduhe_road",
      "name": "大渡河路",
      "mapName": "大渡河路",
      "displayLines": [
        "大渡河路"
      ],
      "spokenName": "大渡河路",
      "lines": [
        "13",
        "15"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 765.4,
      "y": 508.4,
      "label": {
        "dx": -38,
        "dy": 54,
        "anchor": "end"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "dahuasan_road",
      "name": "大华三路",
      "mapName": "大华三路",
      "displayLines": [
        "大华三路"
      ],
      "spokenName": "大华三路",
      "lines": [
        "7"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 891.8,
      "y": 384.7,
      "label": {
        "dx": 0,
        "dy": -74,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "dalian_road",
      "name": "大连路",
      "mapName": "大连路",
      "displayLines": [
        "大连路"
      ],
      "spokenName": "大连路",
      "lines": [
        "4",
        "12"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1294.4,
      "y": 431.6,
      "label": {
        "dx": 38,
        "dy": -54,
        "anchor": "start"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "damuqiao_road",
      "name": "大木桥路",
      "mapName": "大木桥路",
      "displayLines": [
        "大木桥路"
      ],
      "spokenName": "大木桥路",
      "lines": [
        "4",
        "12"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1071,
      "y": 626,
      "label": {
        "dx": -46,
        "dy": 66,
        "anchor": "end"
      },
      "fontSize": 24,
      "stamp": "bridge"
    },
    {
      "id": "dashijie",
      "name": "大世界",
      "mapName": "大世界",
      "displayLines": [
        "大世界"
      ],
      "spokenName": "大世界",
      "lines": [
        "8",
        "14"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1144,
      "y": 526.2,
      "label": {
        "dx": -38,
        "dy": 54,
        "anchor": "end"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "danyang_road",
      "name": "丹阳路",
      "mapName": "丹阳路",
      "displayLines": [
        "丹阳路"
      ],
      "spokenName": "丹阳路",
      "lines": [
        "18"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1378,
      "y": 447.5,
      "label": {
        "dx": -28,
        "dy": -39,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "deping_road",
      "name": "德平路",
      "mapName": "德平路",
      "displayLines": [
        "德平路"
      ],
      "spokenName": "德平路",
      "lines": [
        "6"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1516.8,
      "y": 471.2,
      "label": {
        "dx": 42,
        "dy": -61,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "dishui_lake",
      "name": "滴水湖",
      "mapName": "滴水湖",
      "displayLines": [
        "滴水湖"
      ],
      "spokenName": "滴水湖",
      "lines": [
        "16"
      ],
      "isTransfer": false,
      "isStarter": true,
      "x": 1961.3,
      "y": 918.5,
      "label": {
        "dx": -15,
        "dy": 21,
        "anchor": "end"
      },
      "fontSize": 28,
      "stamp": "metro"
    },
    {
      "id": "disney_resort",
      "name": "迪士尼",
      "mapName": "迪士尼",
      "displayLines": [
        "迪士尼"
      ],
      "spokenName": "迪士尼",
      "lines": [
        "11"
      ],
      "isTransfer": false,
      "isStarter": true,
      "x": 1863.3,
      "y": 745,
      "label": {
        "dx": 44,
        "dy": -63,
        "anchor": "start"
      },
      "fontSize": 28,
      "stamp": "landmark"
    },
    {
      "id": "dianshanhu_avenue",
      "name": "淀山湖大道",
      "mapName": "淀山湖大道",
      "displayLines": [
        "淀山湖大道"
      ],
      "spokenName": "淀山湖大道",
      "lines": [
        "17"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 65,
      "y": 681.6,
      "label": {
        "dx": 18,
        "dy": 8,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "square"
    },
    {
      "id": "dingbian_road",
      "name": "定边路",
      "mapName": "定边路",
      "displayLines": [
        "定边路"
      ],
      "spokenName": "定边路",
      "lines": [
        "14"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 637,
      "y": 439.8,
      "label": {
        "dx": -42,
        "dy": 61,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "dong_an_road",
      "name": "东安路",
      "mapName": "东安路",
      "displayLines": [
        "东安路"
      ],
      "spokenName": "东安路",
      "lines": [
        "4",
        "7"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1034.4,
      "y": 634.8,
      "label": {
        "dx": 46,
        "dy": 66,
        "anchor": "start"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "dongbaoxing_road",
      "name": "东宝兴路",
      "mapName": "东宝兴路",
      "displayLines": [
        "东宝兴路"
      ],
      "spokenName": "东宝兴路",
      "lines": [
        "3"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1147.3,
      "y": 426,
      "label": {
        "dx": 28,
        "dy": -39,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "dongchengyi_road",
      "name": "东城一路",
      "mapName": "东城一路",
      "displayLines": [
        "东城一路"
      ],
      "spokenName": "东城一路",
      "lines": [
        "pujiang"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1337.2,
      "y": 1023.6,
      "label": {
        "dx": 18,
        "dy": -8,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "dongchuan_road",
      "name": "东川路",
      "mapName": "东川路",
      "displayLines": [
        "东川路"
      ],
      "spokenName": "东川路",
      "lines": [
        "5"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 926.1,
      "y": 1033.1,
      "label": {
        "dx": 0,
        "dy": 38,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "oriental_land",
      "name": "东方绿舟",
      "mapName": "东方绿舟",
      "displayLines": [
        "东方绿舟"
      ],
      "spokenName": "东方绿舟",
      "lines": [
        "17"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 56,
      "y": 708.1,
      "label": {
        "dx": 44,
        "dy": 20,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "oriental_sports_center",
      "name": "东方体育中心",
      "mapName": "东方体育中心",
      "displayLines": [
        "东方体育中心"
      ],
      "spokenName": "东方体育中心",
      "lines": [
        "6",
        "8",
        "11"
      ],
      "isTransfer": true,
      "isStarter": true,
      "x": 1147,
      "y": 744,
      "label": {
        "dx": 0,
        "dy": 94,
        "anchor": "middle"
      },
      "fontSize": 28,
      "stamp": "stadium"
    },
    {
      "id": "dongjing_road",
      "name": "东靖路",
      "mapName": "东靖路",
      "displayLines": [
        "东靖路"
      ],
      "spokenName": "东靖路",
      "lines": [
        "6"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1608.3,
      "y": 339.2,
      "label": {
        "dx": 0,
        "dy": -74,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "donglan_road",
      "name": "东兰路",
      "mapName": "东兰路",
      "displayLines": [
        "东兰路"
      ],
      "spokenName": "东兰路",
      "lines": [
        "12"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 764.7,
      "y": 732.5,
      "label": {
        "dx": -67,
        "dy": 31,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "donglu_road",
      "name": "东陆路",
      "mapName": "东陆路",
      "displayLines": [
        "东陆路"
      ],
      "spokenName": "东陆路",
      "lines": [
        "12"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1572.7,
      "y": 364,
      "label": {
        "dx": 11,
        "dy": -16,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "dongming_road",
      "name": "东明路",
      "mapName": "东明路",
      "displayLines": [
        "东明路"
      ],
      "spokenName": "东明路",
      "lines": [
        "6",
        "13"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1282.9,
      "y": 688.4,
      "label": {
        "dx": -46,
        "dy": 66,
        "anchor": "end"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "dongjing",
      "name": "洞泾",
      "mapName": "洞泾",
      "displayLines": [
        "洞泾"
      ],
      "spokenName": "洞泾",
      "lines": [
        "9"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 302.4,
      "y": 844.4,
      "label": {
        "dx": 11,
        "dy": -16,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "fanrong_road",
      "name": "繁荣路",
      "mapName": "繁荣路",
      "displayLines": [
        "繁荣路"
      ],
      "spokenName": "繁荣路",
      "lines": [
        "18"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1510.9,
      "y": 864.4,
      "label": {
        "dx": 11,
        "dy": -16,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "fangdian_road",
      "name": "芳甸路",
      "mapName": "芳甸路",
      "displayLines": [
        "芳甸路"
      ],
      "spokenName": "芳甸路",
      "lines": [
        "9"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1492.9,
      "y": 511.4,
      "label": {
        "dx": 42,
        "dy": -61,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "fanghua_road",
      "name": "芳华路",
      "mapName": "芳华路",
      "displayLines": [
        "芳华路"
      ],
      "spokenName": "芳华路",
      "lines": [
        "7"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1455.1,
      "y": 626.5,
      "label": {
        "dx": 67,
        "dy": -31,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "fangxin_road",
      "name": "芳芯路",
      "mapName": "芳芯路",
      "displayLines": [
        "芳芯路"
      ],
      "spokenName": "芳芯路",
      "lines": [
        "18"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1492.3,
      "y": 629.9,
      "label": {
        "dx": -28,
        "dy": 39,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "fengxiang_road",
      "name": "丰翔路",
      "mapName": "丰翔路",
      "displayLines": [
        "丰翔路"
      ],
      "spokenName": "丰翔路",
      "lines": [
        "15"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 721.7,
      "y": 289.5,
      "label": {
        "dx": 20,
        "dy": 0,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "fengzhuang",
      "name": "丰庄",
      "mapName": "丰庄",
      "displayLines": [
        "丰庄"
      ],
      "spokenName": "丰庄",
      "lines": [
        "13"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 607.6,
      "y": 480.2,
      "label": {
        "dx": -42,
        "dy": 61,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "fengqiao_road",
      "name": "枫桥路",
      "mapName": "枫桥路",
      "displayLines": [
        "枫桥路"
      ],
      "spokenName": "枫桥路",
      "lines": [
        "11"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 835.5,
      "y": 485,
      "label": {
        "dx": -42,
        "dy": 61,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "bridge"
    },
    {
      "id": "fengbang",
      "name": "封浜",
      "mapName": "封浜",
      "displayLines": [
        "封浜"
      ],
      "spokenName": "封浜",
      "lines": [
        "14"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 405.7,
      "y": 414.3,
      "label": {
        "dx": -25,
        "dy": 12,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "fengpu_avenue",
      "name": "奉浦大道",
      "mapName": "奉浦大道",
      "displayLines": [
        "奉浦大道"
      ],
      "spokenName": "奉浦大道",
      "lines": [
        "5"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1043,
      "y": 1117.4,
      "label": {
        "dx": 42,
        "dy": -61,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "square"
    },
    {
      "id": "fengxian_xincheng",
      "name": "奉贤新城",
      "mapName": "奉贤新城",
      "displayLines": [
        "奉贤新城"
      ],
      "spokenName": "奉贤新城",
      "lines": [
        "5"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1195.4,
      "y": 1134,
      "label": {
        "dx": 16,
        "dy": -23,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "fushun_road",
      "name": "抚顺路",
      "mapName": "抚顺路",
      "displayLines": [
        "抚顺路"
      ],
      "spokenName": "抚顺路",
      "lines": [
        "18"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1305.3,
      "y": 355.9,
      "label": {
        "dx": -74,
        "dy": 0,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "fudan_university",
      "name": "复旦大学",
      "mapName": "复旦大学",
      "displayLines": [
        "复旦大学"
      ],
      "spokenName": "复旦大学",
      "lines": [
        "18"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1232.6,
      "y": 318.5,
      "label": {
        "dx": -35,
        "dy": -50,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "university"
    },
    {
      "id": "fuxing_island",
      "name": "复兴岛",
      "mapName": "复兴岛",
      "displayLines": [
        "复兴岛"
      ],
      "spokenName": "复兴岛",
      "lines": [
        "12"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1500.5,
      "y": 367.3,
      "label": {
        "dx": 42,
        "dy": -61,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "fujin_road",
      "name": "富锦路",
      "mapName": "富锦路",
      "displayLines": [
        "富锦路"
      ],
      "spokenName": "富锦路",
      "lines": [
        "1"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 922.3,
      "y": 78.7,
      "label": {
        "dx": -11,
        "dy": -16,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "gangcheng_road",
      "name": "港城路",
      "mapName": "港城路",
      "displayLines": [
        "港城路"
      ],
      "spokenName": "港城路",
      "lines": [
        "6",
        "10"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1532.1,
      "y": 177.1,
      "label": {
        "dx": 0,
        "dy": -22,
        "anchor": "middle"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "west_gaoke_road",
      "name": "高科西路",
      "mapName": "高科西路",
      "displayLines": [
        "高科西路"
      ],
      "spokenName": "高科西路",
      "lines": [
        "6",
        "7"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1279.5,
      "y": 650.1,
      "label": {
        "dx": 80,
        "dy": 0,
        "anchor": "start"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "gaoqiao",
      "name": "高桥",
      "mapName": "高桥",
      "displayLines": [
        "高桥"
      ],
      "spokenName": "高桥",
      "lines": [
        "10"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1486,
      "y": 176,
      "label": {
        "dx": -28,
        "dy": -39,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "bridge"
    },
    {
      "id": "west_gaoqiao",
      "name": "高桥西",
      "mapName": "高桥西",
      "displayLines": [
        "高桥西"
      ],
      "spokenName": "高桥西",
      "lines": [
        "10"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1432.6,
      "y": 176.2,
      "label": {
        "dx": 42,
        "dy": -61,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "bridge"
    },
    {
      "id": "gaoqing_road",
      "name": "高青路",
      "mapName": "高青路",
      "displayLines": [
        "高青路"
      ],
      "spokenName": "高青路",
      "lines": [
        "6"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1303.1,
      "y": 723.2,
      "label": {
        "dx": 67,
        "dy": 31,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "gongfu_xincun",
      "name": "共富新村",
      "mapName": "共富新村",
      "displayLines": [
        "共富新村"
      ],
      "spokenName": "共富新村",
      "lines": [
        "1"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 952.1,
      "y": 163,
      "label": {
        "dx": -11,
        "dy": -16,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "gongkang_road",
      "name": "共康路",
      "mapName": "共康路",
      "displayLines": [
        "共康路"
      ],
      "spokenName": "共康路",
      "lines": [
        "1"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1002,
      "y": 255.3,
      "label": {
        "dx": -34,
        "dy": 16,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "gulang_road",
      "name": "古浪路",
      "mapName": "古浪路",
      "displayLines": [
        "古浪路"
      ],
      "spokenName": "古浪路",
      "lines": [
        "15"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 762.3,
      "y": 353.1,
      "label": {
        "dx": -42,
        "dy": -61,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "gucun_park",
      "name": "顾村公园",
      "mapName": "顾村公园",
      "displayLines": [
        "顾村公园"
      ],
      "spokenName": "顾村公园",
      "lines": [
        "7",
        "15"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 704,
      "y": 198.5,
      "label": {
        "dx": -60,
        "dy": -28,
        "anchor": "end"
      },
      "fontSize": 24,
      "stamp": "park"
    },
    {
      "id": "gudai_road",
      "name": "顾戴路",
      "mapName": "顾戴路",
      "displayLines": [
        "顾戴路"
      ],
      "spokenName": "顾戴路",
      "lines": [
        "12"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 770.6,
      "y": 771.7,
      "label": {
        "dx": -28,
        "dy": 39,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "gutang_road",
      "name": "顾唐路",
      "mapName": "顾唐路",
      "displayLines": [
        "顾唐路"
      ],
      "spokenName": "顾唐路",
      "lines": [
        "9"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1853.2,
      "y": 418.5,
      "label": {
        "dx": 55,
        "dy": 26,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "guangming_road",
      "name": "光明路",
      "mapName": "光明路",
      "displayLines": [
        "光明路"
      ],
      "spokenName": "光明路",
      "lines": [
        "11"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 81.7,
      "y": 381.9,
      "label": {
        "dx": 0,
        "dy": -61,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "guanglan_road",
      "name": "广兰路",
      "mapName": "广兰路",
      "displayLines": [
        "广兰路"
      ],
      "spokenName": "广兰路",
      "lines": [
        "2"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1736.7,
      "y": 570.1,
      "label": {
        "dx": 20,
        "dy": 0,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "guilin_park",
      "name": "桂林公园",
      "mapName": "桂林公园",
      "displayLines": [
        "桂林公园"
      ],
      "spokenName": "桂林公园",
      "lines": [
        "12",
        "15"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 881.4,
      "y": 705.3,
      "label": {
        "dx": -38,
        "dy": 54,
        "anchor": "end"
      },
      "fontSize": 24,
      "stamp": "park"
    },
    {
      "id": "guilin_road",
      "name": "桂林路",
      "mapName": "桂林路",
      "displayLines": [
        "桂林路"
      ],
      "spokenName": "桂林路",
      "lines": [
        "9",
        "15"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 871.8,
      "y": 679,
      "label": {
        "dx": 0,
        "dy": 80,
        "anchor": "middle"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "guiqiao_road",
      "name": "桂桥路",
      "mapName": "桂桥路",
      "displayLines": [
        "桂桥路"
      ],
      "spokenName": "桂桥路",
      "lines": [
        "14"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1786.3,
      "y": 462.2,
      "label": {
        "dx": 42,
        "dy": 61,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "bridge"
    },
    {
      "id": "guofan_road",
      "name": "国帆路",
      "mapName": "国帆路",
      "displayLines": [
        "国帆路"
      ],
      "spokenName": "国帆路",
      "lines": [
        "10"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1286.6,
      "y": 201.5,
      "label": {
        "dx": -35,
        "dy": -50,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "international_cruise_terminal",
      "name": "国际客运中心",
      "mapName": "国际客运中心",
      "displayLines": [
        "国际客运中心"
      ],
      "spokenName": "国际客运中心",
      "lines": [
        "12"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1228.3,
      "y": 455.6,
      "label": {
        "dx": 61,
        "dy": 0,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "national_exhibition_and_convention_center",
      "name": "国家会展中心",
      "mapName": "国家会展中心",
      "displayLines": [
        "国家会展中心"
      ],
      "spokenName": "国家会展中心",
      "lines": [
        "2",
        "17"
      ],
      "isTransfer": true,
      "isStarter": true,
      "x": 415.1,
      "y": 629.2,
      "label": {
        "dx": 0,
        "dy": -62,
        "anchor": "middle"
      },
      "fontSize": 28,
      "stamp": "metro"
    },
    {
      "id": "guoquan_road",
      "name": "国权路",
      "mapName": "国权路",
      "displayLines": [
        "国权路"
      ],
      "spokenName": "国权路",
      "lines": [
        "10",
        "18"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1280.1,
      "y": 338.6,
      "label": {
        "dx": 0,
        "dy": -66,
        "anchor": "middle"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "hailun_road",
      "name": "海伦路",
      "mapName": "海伦路",
      "displayLines": [
        "海伦路"
      ],
      "spokenName": "海伦路",
      "lines": [
        "4",
        "10"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1185.6,
      "y": 427.8,
      "label": {
        "dx": -46,
        "dy": -66,
        "anchor": "end"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "haitiansan_road",
      "name": "海天三路",
      "mapName": "海天三路",
      "displayLines": [
        "海天三路"
      ],
      "spokenName": "海天三路",
      "lines": [
        "2"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 2144,
      "y": 646.1,
      "label": {
        "dx": -18,
        "dy": 8,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "hanzhong_road",
      "name": "汉中路",
      "mapName": "汉中路",
      "displayLines": [
        "汉中路"
      ],
      "spokenName": "汉中路",
      "lines": [
        "1",
        "12",
        "13"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1044.6,
      "y": 481.8,
      "label": {
        "dx": -46,
        "dy": 66,
        "anchor": "end"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "hangjin_road",
      "name": "航津路",
      "mapName": "航津路",
      "displayLines": [
        "航津路"
      ],
      "spokenName": "航津路",
      "lines": [
        "6"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1611.7,
      "y": 225,
      "label": {
        "dx": 0,
        "dy": -20,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "hangtou",
      "name": "航头",
      "mapName": "航头",
      "displayLines": [
        "航头"
      ],
      "spokenName": "航头",
      "lines": [
        "18"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1561.2,
      "y": 984.4,
      "label": {
        "dx": 11,
        "dy": -16,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "east_hangtou",
      "name": "航头东",
      "mapName": "航头东",
      "displayLines": [
        "航头东"
      ],
      "spokenName": "航头东",
      "lines": [
        "16"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1644.1,
      "y": 946.2,
      "label": {
        "dx": 16,
        "dy": 23,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "hangzhong_road",
      "name": "航中路",
      "mapName": "航中路",
      "displayLines": [
        "航中路"
      ],
      "spokenName": "航中路",
      "lines": [
        "10"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 619,
      "y": 700,
      "label": {
        "dx": -42,
        "dy": 61,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "hechuan_road",
      "name": "合川路",
      "mapName": "合川路",
      "displayLines": [
        "合川路"
      ],
      "spokenName": "合川路",
      "lines": [
        "9"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 734.7,
      "y": 701.2,
      "label": {
        "dx": -48,
        "dy": 0,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "heshahangcheng",
      "name": "鹤沙航城",
      "mapName": "鹤沙航城",
      "displayLines": [
        "鹤沙航城"
      ],
      "spokenName": "鹤沙航城",
      "lines": [
        "16"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1641.2,
      "y": 905.4,
      "label": {
        "dx": 11,
        "dy": -16,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "hetao_road",
      "name": "鹤涛路",
      "mapName": "鹤涛路",
      "displayLines": [
        "鹤涛路"
      ],
      "spokenName": "鹤涛路",
      "lines": [
        "18"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1550.3,
      "y": 925.6,
      "label": {
        "dx": 11,
        "dy": -16,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "hengshan_road",
      "name": "衡山路",
      "mapName": "衡山路",
      "displayLines": [
        "衡山路"
      ],
      "spokenName": "衡山路",
      "lines": [
        "1"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 994.6,
      "y": 596.3,
      "label": {
        "dx": -67,
        "dy": 31,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "hongbaoshi_road",
      "name": "红宝石路",
      "mapName": "红宝石路",
      "displayLines": [
        "红宝石路"
      ],
      "spokenName": "红宝石路",
      "lines": [
        "15"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 784.2,
      "y": 610,
      "label": {
        "dx": -42,
        "dy": 61,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "hongcao_road",
      "name": "虹漕路",
      "mapName": "虹漕路",
      "displayLines": [
        "虹漕路"
      ],
      "spokenName": "虹漕路",
      "lines": [
        "12"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 842.3,
      "y": 710.9,
      "label": {
        "dx": -42,
        "dy": 61,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "hongkou_football_stadium",
      "name": "虹口足球场",
      "mapName": "虹口足球场",
      "displayLines": [
        "虹口足球场"
      ],
      "spokenName": "虹口足球场",
      "lines": [
        "3",
        "8"
      ],
      "isTransfer": true,
      "isStarter": true,
      "x": 1142.5,
      "y": 391.4,
      "label": {
        "dx": -54,
        "dy": -77,
        "anchor": "end"
      },
      "fontSize": 28,
      "stamp": "metro"
    },
    {
      "id": "hongmei_road",
      "name": "虹梅路",
      "mapName": "虹梅路",
      "displayLines": [
        "虹梅路"
      ],
      "spokenName": "虹梅路",
      "lines": [
        "12"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 789.1,
      "y": 718.9,
      "label": {
        "dx": -67,
        "dy": 31,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "south_hongmei_road",
      "name": "虹梅南路",
      "mapName": "虹梅南路",
      "displayLines": [
        "虹梅南路"
      ],
      "spokenName": "虹梅南路",
      "lines": [
        "15"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 949.1,
      "y": 870.2,
      "label": {
        "dx": 18,
        "dy": 8,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "hongqiao_airport_terminal_1",
      "name": "虹桥1号航站楼",
      "mapName": "虹桥1号航站楼",
      "displayLines": [
        "虹桥1号",
        "航站楼"
      ],
      "spokenName": "虹桥1号航站楼",
      "lines": [
        "10"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 581.9,
      "y": 627,
      "label": {
        "dx": -67,
        "dy": 31,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "airport"
    },
    {
      "id": "hongqiao_airport_terminal_2",
      "name": "虹桥2号航站楼",
      "mapName": "虹桥2号航站楼",
      "displayLines": [
        "虹桥2号",
        "航站楼"
      ],
      "spokenName": "虹桥2号航站楼",
      "lines": [
        "2",
        "10",
        "airport"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 502.5,
      "y": 617.2,
      "label": {
        "dx": 0,
        "dy": 80,
        "anchor": "middle"
      },
      "fontSize": 24,
      "stamp": "airport"
    },
    {
      "id": "hongqiao_railway_station",
      "name": "虹桥火车站",
      "mapName": "虹桥火车站",
      "displayLines": [
        "虹桥火车站"
      ],
      "spokenName": "虹桥火车站",
      "lines": [
        "2",
        "10",
        "17"
      ],
      "isTransfer": true,
      "isStarter": true,
      "x": 474.6,
      "y": 616.5,
      "label": {
        "dx": -85,
        "dy": 40,
        "anchor": "end"
      },
      "fontSize": 28,
      "stamp": "bridge"
    },
    {
      "id": "hongqiao_road",
      "name": "虹桥路",
      "mapName": "虹桥路",
      "displayLines": [
        "虹桥路"
      ],
      "spokenName": "虹桥路",
      "lines": [
        "3",
        "4",
        "10"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 882,
      "y": 614.6,
      "label": {
        "dx": 80,
        "dy": 0,
        "anchor": "start"
      },
      "fontSize": 24,
      "stamp": "bridge"
    },
    {
      "id": "hongxin_road",
      "name": "虹莘路",
      "mapName": "虹莘路",
      "displayLines": [
        "虹莘路"
      ],
      "spokenName": "虹莘路",
      "lines": [
        "12"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 725.6,
      "y": 778.7,
      "label": {
        "dx": 0,
        "dy": 74,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "houtan",
      "name": "后滩",
      "mapName": "后滩",
      "displayLines": [
        "后滩"
      ],
      "spokenName": "后滩",
      "lines": [
        "7"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1118.2,
      "y": 691.3,
      "label": {
        "dx": -38,
        "dy": 0,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "hulan_road",
      "name": "呼兰路",
      "mapName": "呼兰路",
      "displayLines": [
        "呼兰路"
      ],
      "spokenName": "呼兰路",
      "lines": [
        "1",
        "18"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 964.2,
      "y": 200.4,
      "label": {
        "dx": -28,
        "dy": -13,
        "anchor": "end"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "huamu_road",
      "name": "花木路",
      "mapName": "花木路",
      "displayLines": [
        "花木路"
      ],
      "spokenName": "花木路",
      "lines": [
        "7"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1510.1,
      "y": 572.5,
      "label": {
        "dx": 74,
        "dy": 0,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "huaqiao",
      "name": "花桥",
      "mapName": "花桥",
      "displayLines": [
        "花桥"
      ],
      "spokenName": "花桥",
      "lines": [
        "11"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 56,
      "y": 370.8,
      "label": {
        "dx": 0,
        "dy": 28,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "bridge"
    },
    {
      "id": "east_china_university_of_science_and_technology",
      "name": "华东理工大学",
      "mapName": "华东理工大学",
      "displayLines": [
        "华东理工大学"
      ],
      "spokenName": "华东理工大学",
      "lines": [
        "15"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 924.5,
      "y": 767.1,
      "label": {
        "dx": 0,
        "dy": 74,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "university"
    },
    {
      "id": "huaning_road",
      "name": "华宁路",
      "mapName": "华宁路",
      "displayLines": [
        "华宁路"
      ],
      "spokenName": "华宁路",
      "lines": [
        "5"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 843.7,
      "y": 1041.8,
      "label": {
        "dx": -11,
        "dy": -16,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "huapeng_road",
      "name": "华鹏路",
      "mapName": "华鹏路",
      "displayLines": [
        "华鹏路"
      ],
      "spokenName": "华鹏路",
      "lines": [
        "13"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1351.8,
      "y": 677,
      "label": {
        "dx": 0,
        "dy": 20,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "east_huaxia_road",
      "name": "华夏东路",
      "mapName": "华夏东路",
      "displayLines": [
        "华夏东路"
      ],
      "spokenName": "华夏东路",
      "lines": [
        "2"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1925,
      "y": 603.5,
      "label": {
        "dx": -11,
        "dy": 16,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "west_huaxia_road",
      "name": "华夏西路",
      "mapName": "华夏西路",
      "displayLines": [
        "华夏西路"
      ],
      "spokenName": "华夏西路",
      "lines": [
        "6"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1298,
      "y": 750.8,
      "label": {
        "dx": 42,
        "dy": 61,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "middle_huaxia_road",
      "name": "华夏中路",
      "mapName": "华夏中路",
      "displayLines": [
        "华夏中路"
      ],
      "spokenName": "华夏中路",
      "lines": [
        "13",
        "16"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1586.7,
      "y": 673.1,
      "label": {
        "dx": 60,
        "dy": 28,
        "anchor": "start"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "middle_huaihai_road",
      "name": "淮海中路",
      "mapName": "淮海中路",
      "displayLines": [
        "淮海中路"
      ],
      "spokenName": "淮海中路",
      "lines": [
        "13"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1075.6,
      "y": 547.4,
      "label": {
        "dx": 67,
        "dy": 31,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "huanchengdong_road",
      "name": "环城东路",
      "mapName": "环城东路",
      "displayLines": [
        "环城东路"
      ],
      "spokenName": "环城东路",
      "lines": [
        "5"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1088.2,
      "y": 1125.4,
      "label": {
        "dx": 0,
        "dy": 20,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "huangxing_park",
      "name": "黄兴公园",
      "mapName": "黄兴公园",
      "displayLines": [
        "黄兴公园"
      ],
      "spokenName": "黄兴公园",
      "lines": [
        "8"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1379.8,
      "y": 323.2,
      "label": {
        "dx": 44,
        "dy": -20,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "park"
    },
    {
      "id": "huangxing_road",
      "name": "黄兴路",
      "mapName": "黄兴路",
      "displayLines": [
        "黄兴路"
      ],
      "spokenName": "黄兴路",
      "lines": [
        "8"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1360.8,
      "y": 370.8,
      "label": {
        "dx": 22,
        "dy": -31,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "huangyang_road",
      "name": "黄杨路",
      "mapName": "黄杨路",
      "displayLines": [
        "黄杨路"
      ],
      "spokenName": "黄杨路",
      "lines": [
        "14"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1625.2,
      "y": 505,
      "label": {
        "dx": 42,
        "dy": 61,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "huijin_road",
      "name": "汇金路",
      "mapName": "汇金路",
      "displayLines": [
        "汇金路"
      ],
      "spokenName": "汇金路",
      "lines": [
        "17"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 108.5,
      "y": 660.6,
      "label": {
        "dx": -16,
        "dy": -23,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "huizhen_road",
      "name": "汇臻路",
      "mapName": "汇臻路",
      "displayLines": [
        "汇臻路"
      ],
      "spokenName": "汇臻路",
      "lines": [
        "pujiang"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1306,
      "y": 1022.9,
      "label": {
        "dx": -11,
        "dy": 16,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "huinan",
      "name": "惠南",
      "mapName": "惠南",
      "displayLines": [
        "惠南"
      ],
      "spokenName": "惠南",
      "lines": [
        "16"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1988,
      "y": 870.3,
      "label": {
        "dx": 0,
        "dy": -20,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "east_huinan",
      "name": "惠南东",
      "mapName": "惠南东",
      "displayLines": [
        "惠南东"
      ],
      "spokenName": "惠南东",
      "lines": [
        "16"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 2007,
      "y": 890.9,
      "label": {
        "dx": 22,
        "dy": -31,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "jilong_road",
      "name": "基隆路",
      "mapName": "基隆路",
      "displayLines": [
        "基隆路"
      ],
      "spokenName": "基隆路",
      "lines": [
        "10"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1596.7,
      "y": 181.4,
      "label": {
        "dx": -34,
        "dy": 16,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "north_jiading",
      "name": "嘉定北",
      "mapName": "嘉定北",
      "displayLines": [
        "嘉定北"
      ],
      "spokenName": "嘉定北",
      "lines": [
        "11"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 328.4,
      "y": 150.5,
      "label": {
        "dx": 0,
        "dy": -20,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "west_jiading",
      "name": "嘉定西",
      "mapName": "嘉定西",
      "displayLines": [
        "嘉定西"
      ],
      "spokenName": "嘉定西",
      "lines": [
        "11"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 293.2,
      "y": 181.7,
      "label": {
        "dx": -11,
        "dy": -16,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "jiading_xincheng",
      "name": "嘉定新城",
      "mapName": "嘉定新城",
      "displayLines": [
        "嘉定新城"
      ],
      "spokenName": "嘉定新城",
      "lines": [
        "11"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 313.7,
      "y": 268,
      "label": {
        "dx": 11,
        "dy": -16,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "jiashan_road",
      "name": "嘉善路",
      "mapName": "嘉善路",
      "displayLines": [
        "嘉善路"
      ],
      "spokenName": "嘉善路",
      "lines": [
        "9",
        "12"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1059.3,
      "y": 599.8,
      "label": {
        "dx": -38,
        "dy": 54,
        "anchor": "end"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "middle_jiasong_road",
      "name": "嘉松中路",
      "mapName": "嘉松中路",
      "displayLines": [
        "嘉松中路"
      ],
      "spokenName": "嘉松中路",
      "lines": [
        "17"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 225.1,
      "y": 674.4,
      "label": {
        "dx": 0,
        "dy": -61,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "jiayi_road",
      "name": "嘉怡路",
      "mapName": "嘉怡路",
      "displayLines": [
        "嘉怡路"
      ],
      "spokenName": "嘉怡路",
      "lines": [
        "14"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 573.1,
      "y": 432.8,
      "label": {
        "dx": -42,
        "dy": -61,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "jianchuan_road",
      "name": "剑川路",
      "mapName": "剑川路",
      "displayLines": [
        "剑川路"
      ],
      "spokenName": "剑川路",
      "lines": [
        "5"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 904.8,
      "y": 1014.9,
      "label": {
        "dx": -35,
        "dy": 50,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "jiangchuan_road",
      "name": "江川路",
      "mapName": "江川路",
      "displayLines": [
        "江川路"
      ],
      "spokenName": "江川路",
      "lines": [
        "5"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 944.5,
      "y": 1054.2,
      "label": {
        "dx": 38,
        "dy": 0,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "jiangning_road",
      "name": "江宁路",
      "mapName": "江宁路",
      "displayLines": [
        "江宁路"
      ],
      "spokenName": "江宁路",
      "lines": [
        "13"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 987.5,
      "y": 473.6,
      "label": {
        "dx": 74,
        "dy": 0,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "jiangpu_park",
      "name": "江浦公园",
      "mapName": "江浦公园",
      "displayLines": [
        "江浦公园"
      ],
      "spokenName": "江浦公园",
      "lines": [
        "12",
        "18"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1338.3,
      "y": 408.7,
      "label": {
        "dx": 73,
        "dy": -34,
        "anchor": "start"
      },
      "fontSize": 24,
      "stamp": "park"
    },
    {
      "id": "jiangpu_road",
      "name": "江浦路",
      "mapName": "江浦路",
      "displayLines": [
        "江浦路"
      ],
      "spokenName": "江浦路",
      "lines": [
        "8",
        "18"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1317.4,
      "y": 381.7,
      "label": {
        "dx": -46,
        "dy": -66,
        "anchor": "end"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "jiangsu_road",
      "name": "江苏路",
      "mapName": "江苏路",
      "displayLines": [
        "江苏路"
      ],
      "spokenName": "江苏路",
      "lines": [
        "2",
        "11"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 924,
      "y": 546,
      "label": {
        "dx": -46,
        "dy": -66,
        "anchor": "end"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "jiangwan_stadium",
      "name": "江湾体育场",
      "mapName": "江湾体育场",
      "displayLines": [
        "江湾体育场"
      ],
      "spokenName": "江湾体育场",
      "lines": [
        "10"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1292.3,
      "y": 292.9,
      "label": {
        "dx": 35,
        "dy": -50,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "stadium"
    },
    {
      "id": "jiangwan_town",
      "name": "江湾镇",
      "mapName": "江湾镇",
      "displayLines": [
        "江湾镇"
      ],
      "spokenName": "江湾镇",
      "lines": [
        "3"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1168.1,
      "y": 291.9,
      "label": {
        "dx": -55,
        "dy": -26,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "north_jiangyang_road",
      "name": "江杨北路",
      "mapName": "江杨北路",
      "displayLines": [
        "江杨北路"
      ],
      "spokenName": "江杨北路",
      "lines": [
        "3"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 986.4,
      "y": 48.2,
      "label": {
        "dx": 0,
        "dy": -20,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "jiangyue_road",
      "name": "江月路",
      "mapName": "江月路",
      "displayLines": [
        "江月路"
      ],
      "spokenName": "江月路",
      "lines": [
        "8"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1259.3,
      "y": 912.2,
      "label": {
        "dx": -38,
        "dy": 0,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "jiao_tong_university",
      "name": "交通大学",
      "mapName": "交通大学",
      "displayLines": [
        "交通大学"
      ],
      "spokenName": "交通大学",
      "lines": [
        "10",
        "11"
      ],
      "isTransfer": true,
      "isStarter": true,
      "x": 944.2,
      "y": 597.7,
      "label": {
        "dx": -54,
        "dy": -77,
        "anchor": "end"
      },
      "fontSize": 28,
      "stamp": "university"
    },
    {
      "id": "jinhai_lake",
      "name": "金海湖",
      "mapName": "金海湖",
      "displayLines": [
        "金海湖"
      ],
      "spokenName": "金海湖",
      "lines": [
        "5"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1172,
      "y": 1118.7,
      "label": {
        "dx": 67,
        "dy": 31,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "jinhai_road",
      "name": "金海路",
      "mapName": "金海路",
      "displayLines": [
        "金海路"
      ],
      "spokenName": "金海路",
      "lines": [
        "9",
        "12"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1796,
      "y": 424.5,
      "label": {
        "dx": 38,
        "dy": -54,
        "anchor": "start"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "jinji_road",
      "name": "金吉路",
      "mapName": "金吉路",
      "displayLines": [
        "金吉路"
      ],
      "spokenName": "金吉路",
      "lines": [
        "9"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1762.2,
      "y": 420.4,
      "label": {
        "dx": 0,
        "dy": -61,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "jinjing_road",
      "name": "金京路",
      "mapName": "金京路",
      "displayLines": [
        "金京路"
      ],
      "spokenName": "金京路",
      "lines": [
        "12"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1711.6,
      "y": 375.9,
      "label": {
        "dx": 35,
        "dy": -50,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "jinke_road",
      "name": "金科路",
      "mapName": "金科路",
      "displayLines": [
        "金科路"
      ],
      "spokenName": "金科路",
      "lines": [
        "2"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1665.4,
      "y": 590.7,
      "label": {
        "dx": 11,
        "dy": 16,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "jinping_road",
      "name": "金平路",
      "mapName": "金平路",
      "displayLines": [
        "金平路"
      ],
      "spokenName": "金平路",
      "lines": [
        "5"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 892.7,
      "y": 1040.6,
      "label": {
        "dx": 0,
        "dy": 74,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "jinqiao",
      "name": "金桥",
      "mapName": "金桥",
      "displayLines": [
        "金桥"
      ],
      "spokenName": "金桥",
      "lines": [
        "9"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1700.5,
      "y": 428.6,
      "label": {
        "dx": 55,
        "dy": -26,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "bridge"
    },
    {
      "id": "jinqiao_road",
      "name": "金桥路",
      "mapName": "金桥路",
      "displayLines": [
        "金桥路"
      ],
      "spokenName": "金桥路",
      "lines": [
        "6"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1585.1,
      "y": 439.5,
      "label": {
        "dx": 67,
        "dy": -31,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "bridge"
    },
    {
      "id": "jinshajiang_road",
      "name": "金沙江路",
      "mapName": "金沙江路",
      "displayLines": [
        "金沙江路"
      ],
      "spokenName": "金沙江路",
      "lines": [
        "3",
        "4",
        "13"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 847.2,
      "y": 510.4,
      "label": {
        "dx": -46,
        "dy": -66,
        "anchor": "end"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "west_jinshajiang_road",
      "name": "金沙江西路",
      "mapName": "金沙江西路",
      "displayLines": [
        "金沙江西路"
      ],
      "spokenName": "金沙江西路",
      "lines": [
        "13"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 532.1,
      "y": 484.8,
      "label": {
        "dx": -28,
        "dy": 39,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "jinyue_road",
      "name": "金粤路",
      "mapName": "金粤路",
      "displayLines": [
        "金粤路"
      ],
      "spokenName": "金粤路",
      "lines": [
        "14"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1765.8,
      "y": 482.4,
      "label": {
        "dx": 28,
        "dy": -39,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "jinyun_road",
      "name": "金运路",
      "mapName": "金运路",
      "displayLines": [
        "金运路"
      ],
      "spokenName": "金运路",
      "lines": [
        "13"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 476,
      "y": 485.5,
      "label": {
        "dx": -20,
        "dy": 0,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "jinjiang_park",
      "name": "锦江乐园",
      "mapName": "锦江乐园",
      "displayLines": [
        "锦江乐园"
      ],
      "spokenName": "锦江乐园",
      "lines": [
        "1"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 861.9,
      "y": 771.1,
      "label": {
        "dx": 55,
        "dy": 26,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "jinqiu_road",
      "name": "锦秋路",
      "mapName": "锦秋路",
      "displayLines": [
        "锦秋路"
      ],
      "spokenName": "锦秋路",
      "lines": [
        "15"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 728.8,
      "y": 259,
      "label": {
        "dx": 28,
        "dy": -39,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "jinxiu_road",
      "name": "锦绣路",
      "mapName": "锦绣路",
      "displayLines": [
        "锦绣路"
      ],
      "spokenName": "锦绣路",
      "lines": [
        "7"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1411.4,
      "y": 641.3,
      "label": {
        "dx": 42,
        "dy": 61,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "jinghong_road",
      "name": "景洪路",
      "mapName": "景洪路",
      "displayLines": [
        "景洪路"
      ],
      "spokenName": "景洪路",
      "lines": [
        "15",
        "airport"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 994.8,
      "y": 856.8,
      "label": {
        "dx": 46,
        "dy": 66,
        "anchor": "start"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "jingxi_road",
      "name": "景西路",
      "mapName": "景西路",
      "displayLines": [
        "景西路"
      ],
      "spokenName": "景西路",
      "lines": [
        "15"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 892.5,
      "y": 873.5,
      "label": {
        "dx": 0,
        "dy": 61,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "jing_an_temple",
      "name": "静安寺",
      "mapName": "静安寺",
      "displayLines": [
        "静安寺"
      ],
      "spokenName": "静安寺",
      "lines": [
        "2",
        "7",
        "14"
      ],
      "isTransfer": true,
      "isStarter": true,
      "x": 995.1,
      "y": 537.6,
      "label": {
        "dx": 85,
        "dy": -40,
        "anchor": "start"
      },
      "fontSize": 28,
      "stamp": "garden"
    },
    {
      "id": "jiuting",
      "name": "九亭",
      "mapName": "九亭",
      "displayLines": [
        "九亭"
      ],
      "spokenName": "九亭",
      "lines": [
        "9"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 503.2,
      "y": 765.5,
      "label": {
        "dx": 0,
        "dy": 48,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "jufeng_road",
      "name": "巨峰路",
      "mapName": "巨峰路",
      "displayLines": [
        "巨峰路"
      ],
      "spokenName": "巨峰路",
      "lines": [
        "6",
        "12"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1609.5,
      "y": 367.1,
      "label": {
        "dx": 24,
        "dy": -34,
        "anchor": "start"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "kangheng_road",
      "name": "康恒路",
      "mapName": "康恒路",
      "displayLines": [
        "康恒路"
      ],
      "spokenName": "康恒路",
      "lines": [
        "11"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1462.7,
      "y": 736.5,
      "label": {
        "dx": 0,
        "dy": 74,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "kangqiao",
      "name": "康桥",
      "mapName": "康桥",
      "displayLines": [
        "康桥"
      ],
      "spokenName": "康桥",
      "lines": [
        "18"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1511.5,
      "y": 787.5,
      "label": {
        "dx": -42,
        "dy": 61,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "bridge"
    },
    {
      "id": "east_kangqiao",
      "name": "康桥东",
      "mapName": "康桥东",
      "displayLines": [
        "康桥东"
      ],
      "spokenName": "康桥东",
      "lines": [
        "airport"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1695.4,
      "y": 745.4,
      "label": {
        "dx": 67,
        "dy": -31,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "bridge"
    },
    {
      "id": "kangwen_road",
      "name": "康文路",
      "mapName": "康文路",
      "displayLines": [
        "康文路"
      ],
      "spokenName": "康文路",
      "lines": [
        "18"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 886.6,
      "y": 214,
      "label": {
        "dx": -42,
        "dy": -61,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "kangxin_highway",
      "name": "康新公路",
      "mapName": "康新公路",
      "displayLines": [
        "康新公路"
      ],
      "spokenName": "康新公路",
      "lines": [
        "11"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1695.3,
      "y": 785.8,
      "label": {
        "dx": 18,
        "dy": 8,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "langao_road",
      "name": "岚皋路",
      "mapName": "岚皋路",
      "displayLines": [
        "岚皋路"
      ],
      "spokenName": "岚皋路",
      "lines": [
        "7"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 885.8,
      "y": 440.3,
      "label": {
        "dx": -42,
        "dy": -61,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "lancun_road",
      "name": "蓝村路",
      "mapName": "蓝村路",
      "displayLines": [
        "蓝村路"
      ],
      "spokenName": "蓝村路",
      "lines": [
        "4",
        "6"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1359.1,
      "y": 575.8,
      "label": {
        "dx": 38,
        "dy": 54,
        "anchor": "start"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "lantian_road",
      "name": "蓝天路",
      "mapName": "蓝天路",
      "displayLines": [
        "蓝天路"
      ],
      "spokenName": "蓝天路",
      "lines": [
        "9",
        "14"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1573.4,
      "y": 484.4,
      "label": {
        "dx": 30,
        "dy": 43,
        "anchor": "start"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "laoximen",
      "name": "老西门",
      "mapName": "老西门",
      "displayLines": [
        "老西门"
      ],
      "spokenName": "老西门",
      "lines": [
        "8",
        "10"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1162.7,
      "y": 548.9,
      "label": {
        "dx": -46,
        "dy": 66,
        "anchor": "end"
      },
      "fontSize": 24,
      "stamp": "garden"
    },
    {
      "id": "lexiu_road",
      "name": "乐秀路",
      "mapName": "乐秀路",
      "displayLines": [
        "乐秀路"
      ],
      "spokenName": "乐秀路",
      "lines": [
        "14"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 461.2,
      "y": 418.2,
      "label": {
        "dx": -22,
        "dy": -31,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "liziyuan",
      "name": "李子园",
      "mapName": "李子园",
      "displayLines": [
        "李子园"
      ],
      "spokenName": "李子园",
      "lines": [
        "11"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 748.1,
      "y": 405.4,
      "label": {
        "dx": 0,
        "dy": -74,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "lianhua_road",
      "name": "莲花路",
      "mapName": "莲花路",
      "displayLines": [
        "莲花路"
      ],
      "spokenName": "莲花路",
      "lines": [
        "1"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 818.6,
      "y": 799.4,
      "label": {
        "dx": 0,
        "dy": 48,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "lianxi_road",
      "name": "莲溪路",
      "mapName": "莲溪路",
      "displayLines": [
        "莲溪路"
      ],
      "spokenName": "莲溪路",
      "lines": [
        "13",
        "18"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1518.4,
      "y": 693.9,
      "label": {
        "dx": 46,
        "dy": 66,
        "anchor": "start"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "lianhang_road",
      "name": "联航路",
      "mapName": "联航路",
      "displayLines": [
        "联航路"
      ],
      "spokenName": "联航路",
      "lines": [
        "8"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1267,
      "y": 939.1,
      "label": {
        "dx": -11,
        "dy": 16,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "lingang_avenue",
      "name": "临港大道",
      "mapName": "临港大道",
      "displayLines": [
        "临港大道"
      ],
      "spokenName": "临港大道",
      "lines": [
        "16"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1988.6,
      "y": 912,
      "label": {
        "dx": 25,
        "dy": -12,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "square"
    },
    {
      "id": "linping_road",
      "name": "临平路",
      "mapName": "临平路",
      "displayLines": [
        "临平路"
      ],
      "spokenName": "临平路",
      "lines": [
        "4"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1239.4,
      "y": 423.2,
      "label": {
        "dx": -74,
        "dy": 0,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "lintao_road",
      "name": "临洮路",
      "mapName": "临洮路",
      "displayLines": [
        "临洮路"
      ],
      "spokenName": "临洮路",
      "lines": [
        "14"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 519.1,
      "y": 423,
      "label": {
        "dx": -55,
        "dy": 26,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "linyi_xincun",
      "name": "临沂新村",
      "mapName": "临沂新村",
      "displayLines": [
        "临沂新村"
      ],
      "spokenName": "临沂新村",
      "lines": [
        "6"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1310.3,
      "y": 627.8,
      "label": {
        "dx": -28,
        "dy": -39,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "south_lingyan_road",
      "name": "灵岩南路",
      "mapName": "灵岩南路",
      "displayLines": [
        "灵岩南路"
      ],
      "spokenName": "灵岩南路",
      "lines": [
        "6"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1212.5,
      "y": 756.6,
      "label": {
        "dx": -42,
        "dy": 61,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "lingkong_road",
      "name": "凌空路",
      "mapName": "凌空路",
      "displayLines": [
        "凌空路"
      ],
      "spokenName": "凌空路",
      "lines": [
        "2"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 2030.9,
      "y": 606.6,
      "label": {
        "dx": -11,
        "dy": -16,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "lingzhao_xincun",
      "name": "凌兆新村",
      "mapName": "凌兆新村",
      "displayLines": [
        "凌兆新村"
      ],
      "spokenName": "凌兆新村",
      "lines": [
        "8"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1187.4,
      "y": 776.9,
      "label": {
        "dx": 42,
        "dy": 61,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "liuhang",
      "name": "刘行",
      "mapName": "刘行",
      "displayLines": [
        "刘行"
      ],
      "spokenName": "刘行",
      "lines": [
        "7"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 672,
      "y": 171.2,
      "label": {
        "dx": -28,
        "dy": -39,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "longbai_xincun",
      "name": "龙柏新村",
      "mapName": "龙柏新村",
      "displayLines": [
        "龙柏新村"
      ],
      "spokenName": "龙柏新村",
      "lines": [
        "10"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 674.7,
      "y": 670.5,
      "label": {
        "dx": -25,
        "dy": -12,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "longcao_road",
      "name": "龙漕路",
      "mapName": "龙漕路",
      "displayLines": [
        "龙漕路"
      ],
      "spokenName": "龙漕路",
      "lines": [
        "3",
        "12"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 988.4,
      "y": 698.5,
      "label": {
        "dx": 0,
        "dy": 80,
        "anchor": "middle"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "longhua",
      "name": "龙华",
      "mapName": "龙华",
      "displayLines": [
        "龙华"
      ],
      "spokenName": "龙华",
      "lines": [
        "11",
        "12"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1025.5,
      "y": 688.6,
      "label": {
        "dx": 0,
        "dy": 53,
        "anchor": "middle"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "middle_longhua_road",
      "name": "龙华中路",
      "mapName": "龙华中路",
      "displayLines": [
        "龙华中路"
      ],
      "spokenName": "龙华中路",
      "lines": [
        "7",
        "12"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1046,
      "y": 660.2,
      "label": {
        "dx": -46,
        "dy": 66,
        "anchor": "end"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "longxi_road",
      "name": "龙溪路",
      "mapName": "龙溪路",
      "displayLines": [
        "龙溪路"
      ],
      "spokenName": "龙溪路",
      "lines": [
        "10"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 709.7,
      "y": 621.3,
      "label": {
        "dx": -61,
        "dy": 0,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "longyang_road",
      "name": "龙阳路",
      "mapName": "龙阳路",
      "displayLines": [
        "龙阳路"
      ],
      "spokenName": "龙阳路",
      "lines": [
        "2",
        "7",
        "16",
        "18",
        "maglev"
      ],
      "isTransfer": true,
      "isStarter": true,
      "x": 1488.1,
      "y": 595.3,
      "label": {
        "dx": 54,
        "dy": 77,
        "anchor": "start"
      },
      "fontSize": 28,
      "stamp": "metro"
    },
    {
      "id": "longyao_road",
      "name": "龙耀路",
      "mapName": "龙耀路",
      "displayLines": [
        "龙耀路"
      ],
      "spokenName": "龙耀路",
      "lines": [
        "11"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1057.2,
      "y": 729.9,
      "label": {
        "dx": 35,
        "dy": 50,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "longchang_road",
      "name": "隆昌路",
      "mapName": "隆昌路",
      "displayLines": [
        "隆昌路"
      ],
      "spokenName": "隆昌路",
      "lines": [
        "12"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1431.5,
      "y": 382.2,
      "label": {
        "dx": 42,
        "dy": -61,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "longde_road",
      "name": "隆德路",
      "mapName": "隆德路",
      "displayLines": [
        "隆德路"
      ],
      "spokenName": "隆德路",
      "lines": [
        "11",
        "13"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 892.8,
      "y": 515.4,
      "label": {
        "dx": -73,
        "dy": -34,
        "anchor": "end"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "loushanguan_road",
      "name": "娄山关路",
      "mapName": "娄山关路",
      "displayLines": [
        "娄山关路"
      ],
      "spokenName": "娄山关路",
      "lines": [
        "2",
        "15"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 808.4,
      "y": 573.3,
      "label": {
        "dx": -38,
        "dy": 54,
        "anchor": "end"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "luheng_road",
      "name": "芦恒路",
      "mapName": "芦恒路",
      "displayLines": [
        "芦恒路"
      ],
      "spokenName": "芦恒路",
      "lines": [
        "8"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1222.6,
      "y": 834.5,
      "label": {
        "dx": 44,
        "dy": 20,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "luban_road",
      "name": "鲁班路",
      "mapName": "鲁班路",
      "displayLines": [
        "鲁班路"
      ],
      "spokenName": "鲁班路",
      "lines": [
        "4"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1124.4,
      "y": 610.6,
      "label": {
        "dx": 42,
        "dy": 61,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "lujiabang_road",
      "name": "陆家浜路",
      "mapName": "陆家浜路",
      "displayLines": [
        "陆家浜路"
      ],
      "spokenName": "陆家浜路",
      "lines": [
        "8",
        "9"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1174.7,
      "y": 574.3,
      "label": {
        "dx": 73,
        "dy": 34,
        "anchor": "start"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "lujiazui",
      "name": "陆家嘴",
      "mapName": "陆家嘴",
      "displayLines": [
        "陆家嘴"
      ],
      "spokenName": "陆家嘴",
      "lines": [
        "2",
        "14"
      ],
      "isTransfer": true,
      "isStarter": true,
      "x": 1246.3,
      "y": 491.9,
      "label": {
        "dx": 54,
        "dy": 77,
        "anchor": "start"
      },
      "fontSize": 28,
      "stamp": "landmark"
    },
    {
      "id": "luonan_xincun",
      "name": "罗南新村",
      "mapName": "罗南新村",
      "displayLines": [
        "罗南新村"
      ],
      "spokenName": "罗南新村",
      "lines": [
        "7"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 671.2,
      "y": 103.6,
      "label": {
        "dx": 11,
        "dy": -16,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "luoshan_road",
      "name": "罗山路",
      "mapName": "罗山路",
      "displayLines": [
        "罗山路"
      ],
      "spokenName": "罗山路",
      "lines": [
        "11",
        "16"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1618.4,
      "y": 733,
      "label": {
        "dx": 37,
        "dy": 17,
        "anchor": "start"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "luoxiu_road",
      "name": "罗秀路",
      "mapName": "罗秀路",
      "displayLines": [
        "罗秀路"
      ],
      "spokenName": "罗秀路",
      "lines": [
        "15"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 953.8,
      "y": 798.3,
      "label": {
        "dx": 28,
        "dy": 39,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "madang_road",
      "name": "马当路",
      "mapName": "马当路",
      "displayLines": [
        "马当路"
      ],
      "spokenName": "马当路",
      "lines": [
        "9",
        "13"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1135.9,
      "y": 583.6,
      "label": {
        "dx": -46,
        "dy": -66,
        "anchor": "end"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "malu",
      "name": "马陆",
      "mapName": "马陆",
      "displayLines": [
        "马陆"
      ],
      "spokenName": "马陆",
      "lines": [
        "11"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 367.2,
      "y": 284.9,
      "label": {
        "dx": -11,
        "dy": 16,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "north_meiling_road",
      "name": "梅岭北路",
      "mapName": "梅岭北路",
      "displayLines": [
        "梅岭北路"
      ],
      "spokenName": "梅岭北路",
      "lines": [
        "15"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 777.7,
      "y": 480,
      "label": {
        "dx": -18,
        "dy": -8,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "meilan_lake",
      "name": "美兰湖",
      "mapName": "美兰湖",
      "displayLines": [
        "美兰湖"
      ],
      "spokenName": "美兰湖",
      "lines": [
        "7"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 654,
      "y": 80.7,
      "label": {
        "dx": -11,
        "dy": -16,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "minlei_road",
      "name": "民雷路",
      "mapName": "民雷路",
      "displayLines": [
        "民雷路"
      ],
      "spokenName": "民雷路",
      "lines": [
        "9"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1888.2,
      "y": 413.7,
      "label": {
        "dx": 35,
        "dy": -50,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "minsheng_road",
      "name": "民生路",
      "mapName": "民生路",
      "displayLines": [
        "民生路"
      ],
      "spokenName": "民生路",
      "lines": [
        "6",
        "18"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1429.4,
      "y": 499.3,
      "label": {
        "dx": 73,
        "dy": 34,
        "anchor": "start"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "minrui_road",
      "name": "闵瑞路",
      "mapName": "闵瑞路",
      "displayLines": [
        "闵瑞路"
      ],
      "spokenName": "闵瑞路",
      "lines": [
        "pujiang"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1346,
      "y": 977.6,
      "label": {
        "dx": 20,
        "dy": 0,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "minhang_development_zone",
      "name": "闵行开发区",
      "mapName": "闵行开发区",
      "displayLines": [
        "闵行开发区"
      ],
      "spokenName": "闵行开发区",
      "lines": [
        "5"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 764.5,
      "y": 1042.7,
      "label": {
        "dx": -18,
        "dy": -8,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "nanchen_road",
      "name": "南陈路",
      "mapName": "南陈路",
      "displayLines": [
        "南陈路"
      ],
      "spokenName": "南陈路",
      "lines": [
        "7"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 796.4,
      "y": 252.3,
      "label": {
        "dx": -44,
        "dy": -20,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "nanda_road",
      "name": "南大路",
      "mapName": "南大路",
      "displayLines": [
        "南大路"
      ],
      "spokenName": "南大路",
      "lines": [
        "15"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 715.6,
      "y": 316.8,
      "label": {
        "dx": -42,
        "dy": -61,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "east_nanjing_road",
      "name": "南京东路",
      "mapName": "南京东路",
      "displayLines": [
        "南京东路"
      ],
      "spokenName": "南京东路",
      "lines": [
        "2",
        "10"
      ],
      "isTransfer": true,
      "isStarter": true,
      "x": 1169.7,
      "y": 496,
      "label": {
        "dx": 54,
        "dy": -77,
        "anchor": "start"
      },
      "fontSize": 28,
      "stamp": "metro"
    },
    {
      "id": "west_nanjing_road",
      "name": "南京西路",
      "mapName": "南京西路",
      "displayLines": [
        "南京西路"
      ],
      "spokenName": "南京西路",
      "lines": [
        "2",
        "12",
        "13"
      ],
      "isTransfer": true,
      "isStarter": true,
      "x": 1052.4,
      "y": 522.3,
      "label": {
        "dx": -54,
        "dy": 77,
        "anchor": "end"
      },
      "fontSize": 28,
      "stamp": "metro"
    },
    {
      "id": "nanpu_bridge",
      "name": "南浦大桥",
      "mapName": "南浦大桥",
      "displayLines": [
        "南浦大桥"
      ],
      "spokenName": "南浦大桥",
      "lines": [
        "4"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1235.4,
      "y": 583.4,
      "label": {
        "dx": -74,
        "dy": 0,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "bridge"
    },
    {
      "id": "nanxiang",
      "name": "南翔",
      "mapName": "南翔",
      "displayLines": [
        "南翔"
      ],
      "spokenName": "南翔",
      "lines": [
        "11"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 501.3,
      "y": 331.4,
      "label": {
        "dx": -28,
        "dy": -39,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "nenjiang_road",
      "name": "嫩江路",
      "mapName": "嫩江路",
      "displayLines": [
        "嫩江路"
      ],
      "spokenName": "嫩江路",
      "lines": [
        "8"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1371.4,
      "y": 268.6,
      "label": {
        "dx": 35,
        "dy": -50,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "ningguo_road",
      "name": "宁国路",
      "mapName": "宁国路",
      "displayLines": [
        "宁国路"
      ],
      "spokenName": "宁国路",
      "lines": [
        "12"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1379.2,
      "y": 401.1,
      "label": {
        "dx": -28,
        "dy": -39,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "panguang_road",
      "name": "潘广路",
      "mapName": "潘广路",
      "displayLines": [
        "潘广路"
      ],
      "spokenName": "潘广路",
      "lines": [
        "7"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 648.7,
      "y": 155.6,
      "label": {
        "dx": 25,
        "dy": -12,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "panlong_road",
      "name": "蟠龙路",
      "mapName": "蟠龙路",
      "displayLines": [
        "蟠龙路"
      ],
      "spokenName": "蟠龙路",
      "lines": [
        "17"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 353.2,
      "y": 631.4,
      "label": {
        "dx": 0,
        "dy": -20,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "panxiang_road_shanghai_national_accounting_institute",
      "name": "蟠祥路·国家会计学院",
      "mapName": "蟠祥路·国家会计学院",
      "displayLines": [
        "蟠祥路·",
        "国家会计学院"
      ],
      "spokenName": "蟠祥路，国家会计学院",
      "lines": [
        "2"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 377.3,
      "y": 645.6,
      "label": {
        "dx": 0,
        "dy": 61,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "university"
    },
    {
      "id": "pengpu_xincun",
      "name": "彭浦新村",
      "mapName": "彭浦新村",
      "displayLines": [
        "彭浦新村"
      ],
      "spokenName": "彭浦新村",
      "lines": [
        "1"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1007.6,
      "y": 289.4,
      "label": {
        "dx": 0,
        "dy": -61,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "pingliang_road",
      "name": "平凉路",
      "mapName": "平凉路",
      "displayLines": [
        "平凉路"
      ],
      "spokenName": "平凉路",
      "lines": [
        "18"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1355.4,
      "y": 431,
      "label": {
        "dx": 34,
        "dy": -16,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "pudian_road",
      "name": "浦电路",
      "mapName": "浦电路",
      "displayLines": [
        "浦电路"
      ],
      "spokenName": "浦电路",
      "lines": [
        "6"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1360.9,
      "y": 547.8,
      "label": {
        "dx": 55,
        "dy": -26,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "pudong_airport_terminal_1_2",
      "name": "浦东1号2号航站楼",
      "mapName": "浦东1号2号航站楼",
      "displayLines": [
        "浦东1号2",
        "号航站楼"
      ],
      "spokenName": "浦东1号2号航站楼",
      "lines": [
        "2",
        "maglev",
        "airport"
      ],
      "isTransfer": true,
      "isStarter": true,
      "x": 2144,
      "y": 678.8,
      "label": {
        "dx": -15,
        "dy": 21,
        "anchor": "end"
      },
      "fontSize": 28,
      "stamp": "airport"
    },
    {
      "id": "pudong_avenue",
      "name": "浦东大道",
      "mapName": "浦东大道",
      "displayLines": [
        "浦东大道"
      ],
      "spokenName": "浦东大道",
      "lines": [
        "4",
        "14"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1326.1,
      "y": 483,
      "label": {
        "dx": 46,
        "dy": -66,
        "anchor": "start"
      },
      "fontSize": 24,
      "stamp": "square"
    },
    {
      "id": "south_pudong_road",
      "name": "浦东南路",
      "mapName": "浦东南路（2）",
      "displayLines": [
        "浦东南路",
        "（2）"
      ],
      "spokenName": "浦东南路",
      "lines": [
        "2"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1304.7,
      "y": 501.1,
      "label": {
        "dx": -34,
        "dy": 16,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "south_pudong_road_14",
      "name": "浦东南路",
      "mapName": "浦东南路（14）",
      "displayLines": [
        "浦东南路",
        "（14）"
      ],
      "spokenName": "浦东南路",
      "lines": [
        "14"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1278.8,
      "y": 490.5,
      "label": {
        "dx": -55,
        "dy": -26,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "pudong_football_stadium",
      "name": "浦东足球场",
      "mapName": "浦东足球场",
      "displayLines": [
        "浦东足球场"
      ],
      "spokenName": "浦东足球场",
      "lines": [
        "14"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1717.5,
      "y": 483.3,
      "label": {
        "dx": 74,
        "dy": 0,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "puhang_road",
      "name": "浦航路",
      "mapName": "浦航路",
      "displayLines": [
        "浦航路"
      ],
      "spokenName": "浦航路",
      "lines": [
        "pujiang"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1326.5,
      "y": 997.7,
      "label": {
        "dx": -20,
        "dy": 0,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "pujiang_town",
      "name": "浦江镇",
      "mapName": "浦江镇",
      "displayLines": [
        "浦江镇"
      ],
      "spokenName": "浦江镇",
      "lines": [
        "8"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1252.1,
      "y": 885.1,
      "label": {
        "dx": -18,
        "dy": -8,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "pusan_road",
      "name": "浦三路",
      "mapName": "浦三路",
      "displayLines": [
        "浦三路"
      ],
      "spokenName": "浦三路",
      "lines": [
        "11"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1400.7,
      "y": 747.4,
      "label": {
        "dx": 55,
        "dy": 26,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "qibao",
      "name": "七宝",
      "mapName": "七宝",
      "displayLines": [
        "七宝"
      ],
      "spokenName": "七宝",
      "lines": [
        "9"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 599.8,
      "y": 726.2,
      "label": {
        "dx": 0,
        "dy": 74,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "qixin_road",
      "name": "七莘路",
      "mapName": "七莘路",
      "displayLines": [
        "七莘路"
      ],
      "spokenName": "七莘路",
      "lines": [
        "12"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 659.2,
      "y": 790.1,
      "label": {
        "dx": -35,
        "dy": 50,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "qi_an_road",
      "name": "祁安路",
      "mapName": "祁安路",
      "displayLines": [
        "祁安路"
      ],
      "spokenName": "祁安路",
      "lines": [
        "15"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 733.8,
      "y": 338.1,
      "label": {
        "dx": -34,
        "dy": -16,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "qihua_road",
      "name": "祁华路",
      "mapName": "祁华路",
      "displayLines": [
        "祁华路"
      ],
      "spokenName": "祁华路",
      "lines": [
        "7"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 697,
      "y": 254.6,
      "label": {
        "dx": -28,
        "dy": -39,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "qilianshan_road",
      "name": "祁连山路",
      "mapName": "祁连山路",
      "displayLines": [
        "祁连山路"
      ],
      "spokenName": "祁连山路",
      "lines": [
        "11"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 693.6,
      "y": 394.7,
      "label": {
        "dx": -55,
        "dy": -26,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "south_qilianshan_road",
      "name": "祁连山南路",
      "mapName": "祁连山南路",
      "displayLines": [
        "祁连山南路"
      ],
      "spokenName": "祁连山南路",
      "lines": [
        "13"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 655.1,
      "y": 494.3,
      "label": {
        "dx": -67,
        "dy": -31,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "qingpu_xincheng",
      "name": "青浦新城",
      "mapName": "青浦新城",
      "displayLines": [
        "青浦新城"
      ],
      "spokenName": "青浦新城",
      "lines": [
        "17"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 80.6,
      "y": 658.3,
      "label": {
        "dx": 0,
        "dy": -61,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "qufu_road",
      "name": "曲阜路",
      "mapName": "曲阜路",
      "displayLines": [
        "曲阜路"
      ],
      "spokenName": "曲阜路",
      "lines": [
        "8",
        "12"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1113.7,
      "y": 474.6,
      "label": {
        "dx": 80,
        "dy": 0,
        "anchor": "start"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "quyang_road",
      "name": "曲阳路",
      "mapName": "曲阳路",
      "displayLines": [
        "曲阳路"
      ],
      "spokenName": "曲阳路",
      "lines": [
        "8"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1196.2,
      "y": 376.3,
      "label": {
        "dx": 42,
        "dy": -61,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "people_s_square",
      "name": "人民广场",
      "mapName": "人民广场",
      "displayLines": [
        "人民广场"
      ],
      "spokenName": "人民广场",
      "lines": [
        "1",
        "2",
        "8"
      ],
      "isTransfer": true,
      "isStarter": true,
      "x": 1123.3,
      "y": 507.1,
      "label": {
        "dx": -94,
        "dy": 0,
        "anchor": "end"
      },
      "fontSize": 28,
      "stamp": "square"
    },
    {
      "id": "sanlin",
      "name": "三林",
      "mapName": "三林",
      "displayLines": [
        "三林"
      ],
      "spokenName": "三林",
      "lines": [
        "11"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1281.9,
      "y": 773.7,
      "label": {
        "dx": 0,
        "dy": 28,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "east_sanlin",
      "name": "三林东",
      "mapName": "三林东",
      "displayLines": [
        "三林东"
      ],
      "spokenName": "三林东",
      "lines": [
        "11"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1332,
      "y": 761,
      "label": {
        "dx": 25,
        "dy": 12,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "south_sanlin",
      "name": "三林南",
      "mapName": "三林南",
      "displayLines": [
        "三林南"
      ],
      "spokenName": "三林南",
      "lines": [
        "airport"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1174.6,
      "y": 817.1,
      "label": {
        "dx": -42,
        "dy": 61,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "sanlu_highway",
      "name": "三鲁公路",
      "mapName": "三鲁公路",
      "displayLines": [
        "三鲁公路"
      ],
      "spokenName": "三鲁公路",
      "lines": [
        "pujiang"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1320.9,
      "y": 965.2,
      "label": {
        "dx": 0,
        "dy": -74,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "sanmen_road",
      "name": "三门路",
      "mapName": "三门路",
      "displayLines": [
        "三门路"
      ],
      "spokenName": "三门路",
      "lines": [
        "10"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1270.3,
      "y": 275.6,
      "label": {
        "dx": -28,
        "dy": -39,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "south_shaanxi_road",
      "name": "陕西南路",
      "mapName": "陕西南路",
      "displayLines": [
        "陕西南路"
      ],
      "spokenName": "陕西南路",
      "lines": [
        "1",
        "10",
        "12"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1050.2,
      "y": 562.4,
      "label": {
        "dx": -80,
        "dy": 0,
        "anchor": "end"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "shangcheng_road",
      "name": "商城路",
      "mapName": "商城路",
      "displayLines": [
        "商城路"
      ],
      "spokenName": "商城路",
      "lines": [
        "9"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1314.3,
      "y": 527.4,
      "label": {
        "dx": 61,
        "dy": 0,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "shangda_road",
      "name": "上大路",
      "mapName": "上大路",
      "displayLines": [
        "上大路"
      ],
      "spokenName": "上大路",
      "lines": [
        "7"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 837.3,
      "y": 269.3,
      "label": {
        "dx": 0,
        "dy": -38,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "shanghai_university_of_finance_and_economics",
      "name": "上海财经大学",
      "mapName": "上海财经大学",
      "displayLines": [
        "上海财经大学"
      ],
      "spokenName": "上海财经大学",
      "lines": [
        "18"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1217.6,
      "y": 286.2,
      "label": {
        "dx": -42,
        "dy": -61,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "university"
    },
    {
      "id": "shanghai_university",
      "name": "上海大学",
      "mapName": "上海大学",
      "displayLines": [
        "上海大学"
      ],
      "spokenName": "上海大学",
      "lines": [
        "7"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 757.4,
      "y": 256.8,
      "label": {
        "dx": 0,
        "dy": -74,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "university"
    },
    {
      "id": "shanghai_zoo",
      "name": "上海动物园",
      "mapName": "上海动物园",
      "displayLines": [
        "上海动物园"
      ],
      "spokenName": "上海动物园",
      "lines": [
        "10"
      ],
      "isTransfer": false,
      "isStarter": true,
      "x": 662.4,
      "y": 632.4,
      "label": {
        "dx": -94,
        "dy": 0,
        "anchor": "end"
      },
      "fontSize": 28,
      "stamp": "zoo"
    },
    {
      "id": "shanghai_children_s_medical_center",
      "name": "上海儿童医学中心",
      "mapName": "上海儿童医学中心",
      "displayLines": [
        "上海儿童",
        "医学中心"
      ],
      "spokenName": "上海儿童医学中心",
      "lines": [
        "6"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1340.8,
      "y": 597.7,
      "label": {
        "dx": 67,
        "dy": -31,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "shanghai_international_resort",
      "name": "上海国际旅游度假区",
      "mapName": "上海国际旅游度假区",
      "displayLines": [
        "上海国际旅",
        "游度假区"
      ],
      "spokenName": "上海国际旅游度假区",
      "lines": [
        "airport"
      ],
      "isTransfer": false,
      "isStarter": true,
      "x": 1905.1,
      "y": 705.7,
      "label": {
        "dx": 0,
        "dy": 62,
        "anchor": "middle"
      },
      "fontSize": 28,
      "stamp": "metro"
    },
    {
      "id": "shanghai_railway_station",
      "name": "上海火车站",
      "mapName": "上海火车站",
      "displayLines": [
        "上海火车站"
      ],
      "spokenName": "上海火车站",
      "lines": [
        "1",
        "3",
        "4"
      ],
      "isTransfer": true,
      "isStarter": true,
      "x": 1045.7,
      "y": 453.8,
      "label": {
        "dx": -54,
        "dy": -77,
        "anchor": "end"
      },
      "fontSize": 28,
      "stamp": "train"
    },
    {
      "id": "shanghai_science_technology_museum",
      "name": "上海科技馆",
      "mapName": "上海科技馆",
      "displayLines": [
        "上海科技馆"
      ],
      "spokenName": "上海科技馆",
      "lines": [
        "2"
      ],
      "isTransfer": false,
      "isStarter": true,
      "x": 1433.1,
      "y": 550.5,
      "label": {
        "dx": 54,
        "dy": 77,
        "anchor": "start"
      },
      "fontSize": 28,
      "stamp": "science"
    },
    {
      "id": "shanghai_circus_world",
      "name": "上海马戏城",
      "mapName": "上海马戏城",
      "displayLines": [
        "上海马戏城"
      ],
      "spokenName": "上海马戏城",
      "lines": [
        "1"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1020.9,
      "y": 366.4,
      "label": {
        "dx": 42,
        "dy": -61,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "shanghai_south_railway_station",
      "name": "上海南站",
      "mapName": "上海南站",
      "displayLines": [
        "上海南站"
      ],
      "spokenName": "上海南站",
      "lines": [
        "1",
        "3",
        "15"
      ],
      "isTransfer": true,
      "isStarter": true,
      "x": 927.1,
      "y": 738.9,
      "label": {
        "dx": -44,
        "dy": 63,
        "anchor": "end"
      },
      "fontSize": 28,
      "stamp": "train"
    },
    {
      "id": "shanghai_automobile_city",
      "name": "上海汽车城",
      "mapName": "上海汽车城",
      "displayLines": [
        "上海汽车城"
      ],
      "spokenName": "上海汽车城",
      "lines": [
        "11"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 144.4,
      "y": 391.3,
      "label": {
        "dx": 11,
        "dy": 16,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "shanghai_circuit",
      "name": "上海赛车场",
      "mapName": "上海赛车场",
      "displayLines": [
        "上海赛车场"
      ],
      "spokenName": "上海赛车场",
      "lines": [
        "11"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 249.5,
      "y": 274,
      "label": {
        "dx": -11,
        "dy": -16,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "shanghai_songjiang_railway_station",
      "name": "上海松江站",
      "mapName": "上海松江站",
      "displayLines": [
        "上海松江站"
      ],
      "spokenName": "上海松江站",
      "lines": [
        "9"
      ],
      "isTransfer": false,
      "isStarter": true,
      "x": 422.2,
      "y": 989.5,
      "label": {
        "dx": 24,
        "dy": -11,
        "anchor": "start"
      },
      "fontSize": 28,
      "stamp": "train"
    },
    {
      "id": "shanghai_stadium",
      "name": "上海体育场",
      "mapName": "上海体育场",
      "displayLines": [
        "上海体育场"
      ],
      "spokenName": "上海体育场",
      "lines": [
        "4"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 984.7,
      "y": 643.4,
      "label": {
        "dx": -44,
        "dy": 20,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "stadium"
    },
    {
      "id": "shanghai_indoor_stadium",
      "name": "上海体育馆",
      "mapName": "上海体育馆",
      "displayLines": [
        "上海体育馆"
      ],
      "spokenName": "上海体育馆",
      "lines": [
        "1",
        "4"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 954.3,
      "y": 654.8,
      "label": {
        "dx": -48,
        "dy": 22,
        "anchor": "end"
      },
      "fontSize": 24,
      "stamp": "stadium"
    },
    {
      "id": "shanghai_library",
      "name": "上海图书馆",
      "mapName": "上海图书馆",
      "displayLines": [
        "上海图书馆"
      ],
      "spokenName": "上海图书馆",
      "lines": [
        "10"
      ],
      "isTransfer": false,
      "isStarter": true,
      "x": 976.7,
      "y": 574.7,
      "label": {
        "dx": -94,
        "dy": 0,
        "anchor": "end"
      },
      "fontSize": 28,
      "stamp": "library"
    },
    {
      "id": "shanghai_west_railway_station",
      "name": "上海西站",
      "mapName": "上海西站",
      "displayLines": [
        "上海西站"
      ],
      "spokenName": "上海西站",
      "lines": [
        "11",
        "15"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 795.9,
      "y": 419.3,
      "label": {
        "dx": -38,
        "dy": -54,
        "anchor": "end"
      },
      "fontSize": 24,
      "stamp": "train"
    },
    {
      "id": "shanghai_swimming_center",
      "name": "上海游泳馆",
      "mapName": "上海游泳馆",
      "displayLines": [
        "上海游泳馆"
      ],
      "spokenName": "上海游泳馆",
      "lines": [
        "11"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 981.7,
      "y": 671.3,
      "label": {
        "dx": 42,
        "dy": 61,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "shangnan_road",
      "name": "上南路",
      "mapName": "上南路",
      "displayLines": [
        "上南路"
      ],
      "spokenName": "上南路",
      "lines": [
        "6"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1260.5,
      "y": 755.5,
      "label": {
        "dx": 42,
        "dy": 61,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "sheshan",
      "name": "佘山",
      "mapName": "佘山",
      "displayLines": [
        "佘山"
      ],
      "spokenName": "佘山",
      "lines": [
        "9"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 281.8,
      "y": 806.4,
      "label": {
        "dx": -11,
        "dy": -16,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "shenjiang_road",
      "name": "申江路",
      "mapName": "申江路",
      "displayLines": [
        "申江路"
      ],
      "spokenName": "申江路",
      "lines": [
        "12"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1752,
      "y": 376.3,
      "label": {
        "dx": 67,
        "dy": 31,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "xinzhuang",
      "name": "莘庄",
      "mapName": "莘庄",
      "displayLines": [
        "莘庄"
      ],
      "spokenName": "莘庄",
      "lines": [
        "1",
        "5"
      ],
      "isTransfer": true,
      "isStarter": true,
      "x": 755.8,
      "y": 845.2,
      "label": {
        "dx": -85,
        "dy": 40,
        "anchor": "end"
      },
      "fontSize": 28,
      "stamp": "metro"
    },
    {
      "id": "shendu_highway",
      "name": "沈杜公路",
      "mapName": "沈杜公路",
      "displayLines": [
        "沈杜公路"
      ],
      "spokenName": "沈杜公路",
      "lines": [
        "8",
        "pujiang"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1270.8,
      "y": 966.9,
      "label": {
        "dx": 24,
        "dy": -34,
        "anchor": "start"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "shenmei_road",
      "name": "沈梅路",
      "mapName": "沈梅路",
      "displayLines": [
        "沈梅路"
      ],
      "spokenName": "沈梅路",
      "lines": [
        "18"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1542.5,
      "y": 887.1,
      "label": {
        "dx": -18,
        "dy": 8,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "shilong_road",
      "name": "石龙路",
      "mapName": "石龙路",
      "displayLines": [
        "石龙路"
      ],
      "spokenName": "石龙路",
      "lines": [
        "3"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 984,
      "y": 730.3,
      "label": {
        "dx": 42,
        "dy": 61,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "shibo_avenue",
      "name": "世博大道",
      "mapName": "世博大道",
      "displayLines": [
        "世博大道"
      ],
      "spokenName": "世博大道",
      "lines": [
        "13"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1165.4,
      "y": 659.5,
      "label": {
        "dx": 35,
        "dy": 50,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "square"
    },
    {
      "id": "world_expo_museum",
      "name": "世博会博物馆",
      "mapName": "世博会博物馆",
      "displayLines": [
        "世博会博物馆"
      ],
      "spokenName": "世博会博物馆",
      "lines": [
        "13"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1153.4,
      "y": 615.6,
      "label": {
        "dx": -28,
        "dy": 39,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "art"
    },
    {
      "id": "century_avenue",
      "name": "世纪大道",
      "mapName": "世纪大道",
      "displayLines": [
        "世纪大道"
      ],
      "spokenName": "世纪大道",
      "lines": [
        "2",
        "4",
        "6",
        "9"
      ],
      "isTransfer": true,
      "isStarter": true,
      "x": 1358,
      "y": 520,
      "label": {
        "dx": 36,
        "dy": 51,
        "anchor": "start"
      },
      "fontSize": 28,
      "stamp": "square"
    },
    {
      "id": "century_park",
      "name": "世纪公园",
      "mapName": "世纪公园",
      "displayLines": [
        "世纪公园"
      ],
      "spokenName": "世纪公园",
      "lines": [
        "2"
      ],
      "isTransfer": false,
      "isStarter": true,
      "x": 1460.1,
      "y": 578.3,
      "label": {
        "dx": 85,
        "dy": 40,
        "anchor": "start"
      },
      "fontSize": 28,
      "stamp": "park"
    },
    {
      "id": "shiguang_road",
      "name": "市光路",
      "mapName": "市光路",
      "displayLines": [
        "市光路"
      ],
      "spokenName": "市光路",
      "lines": [
        "8"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1368.5,
      "y": 240.7,
      "label": {
        "dx": 42,
        "dy": -61,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "shuyuan",
      "name": "书院",
      "mapName": "书院",
      "displayLines": [
        "书院"
      ],
      "spokenName": "书院",
      "lines": [
        "16"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1981.2,
      "y": 939,
      "label": {
        "dx": 20,
        "dy": 0,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "shujian_road",
      "name": "曙建路",
      "mapName": "曙建路",
      "displayLines": [
        "曙建路"
      ],
      "spokenName": "曙建路",
      "lines": [
        "15"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 888.4,
      "y": 901.2,
      "label": {
        "dx": -44,
        "dy": 20,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "shuangbai_road",
      "name": "双柏路",
      "mapName": "双柏路",
      "displayLines": [
        "双柏路"
      ],
      "spokenName": "双柏路",
      "lines": [
        "15"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 911.3,
      "y": 917.2,
      "label": {
        "dx": 34,
        "dy": 16,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "shuangjiang_road",
      "name": "双江路",
      "mapName": "双江路",
      "displayLines": [
        "双江路"
      ],
      "spokenName": "双江路",
      "lines": [
        "10"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1392,
      "y": 169.4,
      "label": {
        "dx": 0,
        "dy": -74,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "shuichan_road",
      "name": "水产路",
      "mapName": "水产路",
      "displayLines": [
        "水产路"
      ],
      "spokenName": "水产路",
      "lines": [
        "3"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1177.7,
      "y": 100.6,
      "label": {
        "dx": -18,
        "dy": 8,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "shuicheng_road",
      "name": "水城路",
      "mapName": "水城路",
      "displayLines": [
        "水城路"
      ],
      "spokenName": "水城路",
      "lines": [
        "10"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 756.3,
      "y": 607.1,
      "label": {
        "dx": 34,
        "dy": -16,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "north_sichuan_road",
      "name": "四川北路",
      "mapName": "四川北路",
      "displayLines": [
        "四川北路"
      ],
      "spokenName": "四川北路",
      "lines": [
        "10"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1166.2,
      "y": 448,
      "label": {
        "dx": -42,
        "dy": -61,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "siping_road",
      "name": "四平路",
      "mapName": "四平路",
      "displayLines": [
        "四平路"
      ],
      "spokenName": "四平路",
      "lines": [
        "8",
        "10"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1242.5,
      "y": 381.3,
      "label": {
        "dx": -46,
        "dy": -66,
        "anchor": "end"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "sijing",
      "name": "泗泾",
      "mapName": "泗泾",
      "displayLines": [
        "泗泾"
      ],
      "spokenName": "泗泾",
      "lines": [
        "9"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 341.4,
      "y": 789.8,
      "label": {
        "dx": 0,
        "dy": -20,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "songjiang_university_town",
      "name": "松江大学城",
      "mapName": "松江大学城",
      "displayLines": [
        "松江大学城"
      ],
      "spokenName": "松江大学城",
      "lines": [
        "9"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 340,
      "y": 898.3,
      "label": {
        "dx": 11,
        "dy": -16,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "university"
    },
    {
      "id": "songjiang_sports_center",
      "name": "松江体育中心",
      "mapName": "松江体育中心",
      "displayLines": [
        "松江体育中心"
      ],
      "spokenName": "松江体育中心",
      "lines": [
        "9"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 381,
      "y": 951.8,
      "label": {
        "dx": 11,
        "dy": -16,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "stadium"
    },
    {
      "id": "songjiang_xincheng",
      "name": "松江新城",
      "mapName": "松江新城",
      "displayLines": [
        "松江新城"
      ],
      "spokenName": "松江新城",
      "lines": [
        "9"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 362.3,
      "y": 931.1,
      "label": {
        "dx": -18,
        "dy": -8,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "songbin_road",
      "name": "淞滨路",
      "mapName": "淞滨路",
      "displayLines": [
        "淞滨路"
      ],
      "spokenName": "淞滨路",
      "lines": [
        "3"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1197.4,
      "y": 123.9,
      "label": {
        "dx": 42,
        "dy": -61,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "songfa_road",
      "name": "淞发路",
      "mapName": "淞发路",
      "displayLines": [
        "淞发路"
      ],
      "spokenName": "淞发路",
      "lines": [
        "3"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1231.8,
      "y": 186.3,
      "label": {
        "dx": 42,
        "dy": -61,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "songhong_road",
      "name": "淞虹路",
      "mapName": "淞虹路",
      "displayLines": [
        "淞虹路"
      ],
      "spokenName": "淞虹路",
      "lines": [
        "2"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 625.1,
      "y": 551,
      "label": {
        "dx": -67,
        "dy": 31,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "songyuan_road",
      "name": "宋园路",
      "mapName": "宋园路",
      "displayLines": [
        "宋园路"
      ],
      "spokenName": "宋园路",
      "lines": [
        "10"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 844.2,
      "y": 617.1,
      "label": {
        "dx": -28,
        "dy": 39,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "taierzhuang_road",
      "name": "台儿庄路",
      "mapName": "台儿庄路",
      "displayLines": [
        "台儿庄路"
      ],
      "spokenName": "台儿庄路",
      "lines": [
        "9"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1649.3,
      "y": 450.6,
      "label": {
        "dx": 28,
        "dy": 39,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "tangzhen",
      "name": "唐镇",
      "mapName": "唐镇",
      "displayLines": [
        "唐镇"
      ],
      "spokenName": "唐镇",
      "lines": [
        "2"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1855.1,
      "y": 559.4,
      "label": {
        "dx": 16,
        "dy": 23,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "tangqiao",
      "name": "塘桥",
      "mapName": "塘桥",
      "displayLines": [
        "塘桥"
      ],
      "spokenName": "塘桥",
      "lines": [
        "4"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1320,
      "y": 578.3,
      "label": {
        "dx": 0,
        "dy": 48,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "bridge"
    },
    {
      "id": "taopu_xincun",
      "name": "桃浦新村",
      "mapName": "桃浦新村",
      "displayLines": [
        "桃浦新村"
      ],
      "spokenName": "桃浦新村",
      "lines": [
        "11"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 592.1,
      "y": 369.1,
      "label": {
        "dx": -67,
        "dy": -31,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "tilanqiao",
      "name": "提篮桥",
      "mapName": "提篮桥",
      "displayLines": [
        "提篮桥"
      ],
      "spokenName": "提篮桥",
      "lines": [
        "12"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1267.2,
      "y": 445.5,
      "label": {
        "dx": 67,
        "dy": 31,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "bridge"
    },
    {
      "id": "tiantong_road",
      "name": "天潼路",
      "mapName": "天潼路",
      "displayLines": [
        "天潼路"
      ],
      "spokenName": "天潼路",
      "lines": [
        "10",
        "12"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1153.7,
      "y": 473.1,
      "label": {
        "dx": -73,
        "dy": -34,
        "anchor": "end"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "tieli_road",
      "name": "铁力路",
      "mapName": "铁力路",
      "displayLines": [
        "铁力路"
      ],
      "spokenName": "铁力路",
      "lines": [
        "3"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1069.5,
      "y": 46,
      "label": {
        "dx": 11,
        "dy": -16,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "tonghe_xincun",
      "name": "通河新村",
      "mapName": "通河新村",
      "displayLines": [
        "通河新村"
      ],
      "spokenName": "通河新村",
      "lines": [
        "1"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 980.1,
      "y": 223.5,
      "label": {
        "dx": -18,
        "dy": 8,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "tongnan_road",
      "name": "通南路",
      "mapName": "通南路",
      "displayLines": [
        "通南路"
      ],
      "spokenName": "通南路",
      "lines": [
        "18"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1143.7,
      "y": 204.7,
      "label": {
        "dx": 11,
        "dy": -16,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "tongji_university",
      "name": "同济大学",
      "mapName": "同济大学",
      "displayLines": [
        "同济大学"
      ],
      "spokenName": "同济大学",
      "lines": [
        "10"
      ],
      "isTransfer": false,
      "isStarter": true,
      "x": 1263.3,
      "y": 361,
      "label": {
        "dx": 54,
        "dy": -77,
        "anchor": "start"
      },
      "fontSize": 28,
      "stamp": "university"
    },
    {
      "id": "tongchuan_road",
      "name": "铜川路",
      "mapName": "铜川路",
      "displayLines": [
        "铜川路"
      ],
      "spokenName": "铜川路",
      "lines": [
        "14",
        "15"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 778.5,
      "y": 452.1,
      "label": {
        "dx": -30,
        "dy": -43,
        "anchor": "end"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "north_waigaoqiao_free_trade_zone",
      "name": "外高桥保税区北",
      "mapName": "外高桥保税区北",
      "displayLines": [
        "外高桥保",
        "税区北"
      ],
      "spokenName": "外高桥保税区北",
      "lines": [
        "6"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1573.4,
      "y": 196.9,
      "label": {
        "dx": 42,
        "dy": -61,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "bridge"
    },
    {
      "id": "south_waigaoqiao_free_trade_zone",
      "name": "外高桥保税区南",
      "mapName": "外高桥保税区南",
      "displayLines": [
        "外高桥保",
        "税区南"
      ],
      "spokenName": "外高桥保税区南",
      "lines": [
        "6"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1647.6,
      "y": 261.8,
      "label": {
        "dx": 74,
        "dy": 0,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "bridge"
    },
    {
      "id": "waihuanlu",
      "name": "外环路",
      "mapName": "外环路",
      "displayLines": [
        "外环路"
      ],
      "spokenName": "外环路",
      "lines": [
        "1"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 782,
      "y": 823,
      "label": {
        "dx": 42,
        "dy": 61,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "wangyuan_road",
      "name": "望园路",
      "mapName": "望园路",
      "displayLines": [
        "望园路"
      ],
      "spokenName": "望园路",
      "lines": [
        "5"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1144.9,
      "y": 1125.8,
      "label": {
        "dx": 0,
        "dy": -28,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "weining_road",
      "name": "威宁路",
      "mapName": "威宁路",
      "displayLines": [
        "威宁路"
      ],
      "spokenName": "威宁路",
      "lines": [
        "2"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 737.3,
      "y": 561.8,
      "label": {
        "dx": -42,
        "dy": -61,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "wenjing_road",
      "name": "文井路",
      "mapName": "文井路",
      "displayLines": [
        "文井路"
      ],
      "spokenName": "文井路",
      "lines": [
        "5"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 798.1,
      "y": 1042.6,
      "label": {
        "dx": -22,
        "dy": 31,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "wenshui_road",
      "name": "汶水路",
      "mapName": "汶水路",
      "displayLines": [
        "汶水路"
      ],
      "spokenName": "汶水路",
      "lines": [
        "1"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1013.7,
      "y": 329.4,
      "label": {
        "dx": 0,
        "dy": -61,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "wuzhong_road",
      "name": "吴中路",
      "mapName": "吴中路",
      "displayLines": [
        "吴中路"
      ],
      "spokenName": "吴中路",
      "lines": [
        "15"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 853.4,
      "y": 653,
      "label": {
        "dx": -42,
        "dy": 61,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "wujiaochang",
      "name": "五角场",
      "mapName": "五角场",
      "displayLines": [
        "五角场"
      ],
      "spokenName": "五角场",
      "lines": [
        "10"
      ],
      "isTransfer": false,
      "isStarter": true,
      "x": 1300.8,
      "y": 319.6,
      "label": {
        "dx": 0,
        "dy": -94,
        "anchor": "middle"
      },
      "fontSize": 28,
      "stamp": "metro"
    },
    {
      "id": "wulian_road",
      "name": "五莲路",
      "mapName": "五莲路",
      "displayLines": [
        "五莲路"
      ],
      "spokenName": "五莲路",
      "lines": [
        "6"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1610,
      "y": 395.1,
      "label": {
        "dx": 16,
        "dy": -23,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "wuzhou_avenue",
      "name": "五洲大道",
      "mapName": "五洲大道",
      "displayLines": [
        "五洲大道"
      ],
      "spokenName": "五洲大道",
      "lines": [
        "6"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1606.9,
      "y": 310.6,
      "label": {
        "dx": -42,
        "dy": -61,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "square"
    },
    {
      "id": "wuding_road",
      "name": "武定路",
      "mapName": "武定路",
      "displayLines": [
        "武定路"
      ],
      "spokenName": "武定路",
      "lines": [
        "14"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 948.6,
      "y": 525.3,
      "label": {
        "dx": 67,
        "dy": 31,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "wuning_road",
      "name": "武宁路",
      "mapName": "武宁路",
      "displayLines": [
        "武宁路"
      ],
      "spokenName": "武宁路",
      "lines": [
        "13",
        "14"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 923.5,
      "y": 503.9,
      "label": {
        "dx": -46,
        "dy": -66,
        "anchor": "end"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "east_wuwei_road",
      "name": "武威东路",
      "mapName": "武威东路",
      "displayLines": [
        "武威东路"
      ],
      "spokenName": "武威东路",
      "lines": [
        "15"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 762.1,
      "y": 381.1,
      "label": {
        "dx": 35,
        "dy": -50,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "wuwei_road",
      "name": "武威路",
      "mapName": "武威路",
      "displayLines": [
        "武威路"
      ],
      "spokenName": "武威路",
      "lines": [
        "11"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 649.2,
      "y": 381.4,
      "label": {
        "dx": -35,
        "dy": -50,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "north_xizang_road",
      "name": "西藏北路",
      "mapName": "西藏北路",
      "displayLines": [
        "西藏北路"
      ],
      "spokenName": "西藏北路",
      "lines": [
        "8"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1095.8,
      "y": 415.2,
      "label": {
        "dx": -42,
        "dy": -61,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "south_xizang_road",
      "name": "西藏南路",
      "mapName": "西藏南路",
      "displayLines": [
        "西藏南路"
      ],
      "spokenName": "西藏南路",
      "lines": [
        "4",
        "8"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1189.3,
      "y": 602.3,
      "label": {
        "dx": 46,
        "dy": 66,
        "anchor": "start"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "xicen",
      "name": "西岑",
      "mapName": "西岑",
      "displayLines": [
        "西岑"
      ],
      "spokenName": "西岑",
      "lines": [
        "17"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 93.5,
      "y": 749.5,
      "label": {
        "dx": -20,
        "dy": 0,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "xidu",
      "name": "西渡",
      "mapName": "西渡",
      "displayLines": [
        "西渡"
      ],
      "spokenName": "西渡",
      "lines": [
        "5"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 977.8,
      "y": 1072.1,
      "label": {
        "dx": 0,
        "dy": 38,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "xia_nan_road",
      "name": "下南路",
      "mapName": "下南路",
      "displayLines": [
        "下南路"
      ],
      "spokenName": "下南路",
      "lines": [
        "13"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1411.1,
      "y": 669.3,
      "label": {
        "dx": 61,
        "dy": 0,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "xiasha",
      "name": "下沙",
      "mapName": "下沙",
      "displayLines": [
        "下沙"
      ],
      "spokenName": "下沙",
      "lines": [
        "18"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1549.6,
      "y": 957.7,
      "label": {
        "dx": -11,
        "dy": -16,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "xiangyin_road",
      "name": "翔殷路",
      "mapName": "翔殷路",
      "displayLines": [
        "翔殷路"
      ],
      "spokenName": "翔殷路",
      "lines": [
        "8"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1371,
      "y": 296.6,
      "label": {
        "dx": 67,
        "dy": -31,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "xiangcheng_road",
      "name": "向城路",
      "mapName": "向城路",
      "displayLines": [
        "向城路"
      ],
      "spokenName": "向城路",
      "lines": [
        "4"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1386.6,
      "y": 536.8,
      "label": {
        "dx": 0,
        "dy": 74,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "xiaotang",
      "name": "萧塘",
      "mapName": "萧塘",
      "displayLines": [
        "萧塘"
      ],
      "spokenName": "萧塘",
      "lines": [
        "5"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1015.4,
      "y": 1097.5,
      "label": {
        "dx": 28,
        "dy": 0,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "xiaonanmen",
      "name": "小南门",
      "mapName": "小南门",
      "displayLines": [
        "小南门"
      ],
      "spokenName": "小南门",
      "lines": [
        "9"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1229.3,
      "y": 556,
      "label": {
        "dx": 67,
        "dy": -31,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "garden"
    },
    {
      "id": "xiepu_road",
      "name": "歇浦路",
      "mapName": "歇浦路",
      "displayLines": [
        "歇浦路"
      ],
      "spokenName": "歇浦路",
      "lines": [
        "14"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1462.9,
      "y": 455,
      "label": {
        "dx": 28,
        "dy": -39,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "xinchang",
      "name": "新场",
      "mapName": "新场",
      "displayLines": [
        "新场"
      ],
      "spokenName": "新场",
      "lines": [
        "16"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1730.1,
      "y": 948.3,
      "label": {
        "dx": 0,
        "dy": -20,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "xincun_road",
      "name": "新村路",
      "mapName": "新村路",
      "displayLines": [
        "新村路"
      ],
      "spokenName": "新村路",
      "lines": [
        "7"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 890.2,
      "y": 412.6,
      "label": {
        "dx": -42,
        "dy": -61,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "xinjiangwancheng",
      "name": "新江湾城",
      "mapName": "新江湾城",
      "displayLines": [
        "新江湾城"
      ],
      "spokenName": "新江湾城",
      "lines": [
        "10"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1262.2,
      "y": 222.1,
      "label": {
        "dx": 42,
        "dy": -61,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "xinzha_road",
      "name": "新闸路",
      "mapName": "新闸路",
      "displayLines": [
        "新闸路"
      ],
      "spokenName": "新闸路",
      "lines": [
        "1"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1094.9,
      "y": 495.3,
      "label": {
        "dx": -55,
        "dy": -26,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "xingzhong_road",
      "name": "星中路",
      "mapName": "星中路",
      "displayLines": [
        "星中路"
      ],
      "spokenName": "星中路",
      "lines": [
        "9"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 673.8,
      "y": 722.1,
      "label": {
        "dx": -67,
        "dy": -31,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "xingzhi_road",
      "name": "行知路",
      "mapName": "行知路",
      "displayLines": [
        "行知路"
      ],
      "spokenName": "行知路",
      "lines": [
        "7"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 887.8,
      "y": 354.1,
      "label": {
        "dx": 22,
        "dy": -31,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "xiuyan_road",
      "name": "秀沿路",
      "mapName": "秀沿路",
      "displayLines": [
        "秀沿路"
      ],
      "spokenName": "秀沿路",
      "lines": [
        "11"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1631.8,
      "y": 771.3,
      "label": {
        "dx": 0,
        "dy": 28,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "xujiahui",
      "name": "徐家汇",
      "mapName": "徐家汇",
      "displayLines": [
        "徐家汇"
      ],
      "spokenName": "徐家汇",
      "lines": [
        "1",
        "9",
        "11"
      ],
      "isTransfer": true,
      "isStarter": true,
      "x": 952.7,
      "y": 624.5,
      "label": {
        "dx": -54,
        "dy": 77,
        "anchor": "end"
      },
      "fontSize": 28,
      "stamp": "metro"
    },
    {
      "id": "xujingbeicheng",
      "name": "徐泾北城",
      "mapName": "徐泾北城",
      "displayLines": [
        "徐泾北城"
      ],
      "spokenName": "徐泾北城",
      "lines": [
        "17"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 259.6,
      "y": 651.6,
      "label": {
        "dx": 0,
        "dy": -74,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "xuying_road",
      "name": "徐盈路",
      "mapName": "徐盈路",
      "displayLines": [
        "徐盈路"
      ],
      "spokenName": "徐盈路",
      "lines": [
        "17"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 288.9,
      "y": 647.8,
      "label": {
        "dx": 0,
        "dy": 48,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "xuelin_road",
      "name": "学林路",
      "mapName": "学林路",
      "displayLines": [
        "学林路"
      ],
      "spokenName": "学林路",
      "lines": [
        "13"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1706.9,
      "y": 647.7,
      "label": {
        "dx": 55,
        "dy": 26,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "west_yan_an_road",
      "name": "延安西路",
      "mapName": "延安西路",
      "displayLines": [
        "延安西路"
      ],
      "spokenName": "延安西路",
      "lines": [
        "3",
        "4"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 865.2,
      "y": 579.5,
      "label": {
        "dx": -46,
        "dy": -66,
        "anchor": "end"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "middle_yanji_road",
      "name": "延吉中路",
      "mapName": "延吉中路",
      "displayLines": [
        "延吉中路"
      ],
      "spokenName": "延吉中路",
      "lines": [
        "8"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1390.5,
      "y": 349,
      "label": {
        "dx": 74,
        "dy": 0,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "yanchang_road",
      "name": "延长路",
      "mapName": "延长路",
      "displayLines": [
        "延长路"
      ],
      "spokenName": "延长路",
      "lines": [
        "1"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1035.3,
      "y": 390.8,
      "label": {
        "dx": -67,
        "dy": -31,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "north_yanggao_road",
      "name": "杨高北路",
      "mapName": "杨高北路",
      "displayLines": [
        "杨高北路"
      ],
      "spokenName": "杨高北路",
      "lines": [
        "12"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1665.4,
      "y": 373.6,
      "label": {
        "dx": 0,
        "dy": -74,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "south_yanggao_road",
      "name": "杨高南路",
      "mapName": "杨高南路",
      "displayLines": [
        "杨高南路"
      ],
      "spokenName": "杨高南路",
      "lines": [
        "7"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1344.3,
      "y": 644.1,
      "label": {
        "dx": 42,
        "dy": 61,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "middle_yanggao_road",
      "name": "杨高中路",
      "mapName": "杨高中路",
      "displayLines": [
        "杨高中路"
      ],
      "spokenName": "杨高中路",
      "lines": [
        "9",
        "18"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1449.9,
      "y": 521.7,
      "label": {
        "dx": 73,
        "dy": 34,
        "anchor": "start"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "yangshupu_road",
      "name": "杨树浦路",
      "mapName": "杨树浦路",
      "displayLines": [
        "杨树浦路"
      ],
      "spokenName": "杨树浦路",
      "lines": [
        "4"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1314.1,
      "y": 451.3,
      "label": {
        "dx": 67,
        "dy": 31,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "yangsi",
      "name": "杨思",
      "mapName": "杨思",
      "displayLines": [
        "杨思"
      ],
      "spokenName": "杨思",
      "lines": [
        "8"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1204.8,
      "y": 722.8,
      "label": {
        "dx": 0,
        "dy": 74,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "yaohong_road",
      "name": "姚虹路",
      "mapName": "姚虹路",
      "displayLines": [
        "姚虹路"
      ],
      "spokenName": "姚虹路",
      "lines": [
        "15"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 821.2,
      "y": 633.8,
      "label": {
        "dx": -42,
        "dy": 61,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "yaohua_road",
      "name": "耀华路",
      "mapName": "耀华路",
      "displayLines": [
        "耀华路"
      ],
      "spokenName": "耀华路",
      "lines": [
        "7",
        "8"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1210.5,
      "y": 673,
      "label": {
        "dx": 0,
        "dy": 53,
        "anchor": "middle"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "wild_animal_park",
      "name": "野生动物园",
      "mapName": "野生动物园",
      "displayLines": [
        "野生动物园"
      ],
      "spokenName": "野生动物园",
      "lines": [
        "16"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1863.8,
      "y": 914.5,
      "label": {
        "dx": 0,
        "dy": -38,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "zoo"
    },
    {
      "id": "site_of_the_first_cpc_national_congress_south_huangpi_road",
      "name": "一大会址·黄陂南路",
      "mapName": "一大会址·黄陂南路",
      "displayLines": [
        "一大会址·",
        "黄陂南路"
      ],
      "spokenName": "一大会址，黄皮南路",
      "lines": [
        "1",
        "14"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1112.3,
      "y": 532.8,
      "label": {
        "dx": 80,
        "dy": 0,
        "anchor": "start"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "site_of_the_first_cpc_national_congress_xintiandi",
      "name": "一大会址·新天地",
      "mapName": "一大会址·新天地",
      "displayLines": [
        "一大会址·",
        "新天地"
      ],
      "spokenName": "一大会址，新天地",
      "lines": [
        "10",
        "13"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1124.2,
      "y": 558.2,
      "label": {
        "dx": 46,
        "dy": 66,
        "anchor": "start"
      },
      "fontSize": 24,
      "stamp": "square"
    },
    {
      "id": "yili_road",
      "name": "伊犁路",
      "mapName": "伊犁路",
      "displayLines": [
        "伊犁路"
      ],
      "spokenName": "伊犁路",
      "lines": [
        "10"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 812.1,
      "y": 607.3,
      "label": {
        "dx": -67,
        "dy": 31,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "yishan_road",
      "name": "宜山路",
      "mapName": "宜山路",
      "displayLines": [
        "宜山路"
      ],
      "spokenName": "宜山路",
      "lines": [
        "3",
        "4",
        "9"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 910.8,
      "y": 646.7,
      "label": {
        "dx": -48,
        "dy": -22,
        "anchor": "end"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "east_yingao_road",
      "name": "殷高东路",
      "mapName": "殷高东路",
      "displayLines": [
        "殷高东路"
      ],
      "spokenName": "殷高东路",
      "lines": [
        "10"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1259.2,
      "y": 249.9,
      "label": {
        "dx": 42,
        "dy": -61,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "yingao_road",
      "name": "殷高路",
      "mapName": "殷高路",
      "displayLines": [
        "殷高路"
      ],
      "spokenName": "殷高路",
      "lines": [
        "18"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1213.2,
      "y": 247.5,
      "label": {
        "dx": 35,
        "dy": -50,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "west_yingao_road",
      "name": "殷高西路",
      "mapName": "殷高西路",
      "displayLines": [
        "殷高西路"
      ],
      "spokenName": "殷高西路",
      "lines": [
        "3"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1166.8,
      "y": 251.8,
      "label": {
        "dx": -42,
        "dy": -61,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "yindu_road",
      "name": "银都路",
      "mapName": "银都路",
      "displayLines": [
        "银都路"
      ],
      "spokenName": "银都路",
      "lines": [
        "5"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 784.3,
      "y": 896,
      "label": {
        "dx": -67,
        "dy": 31,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "yingchun_road",
      "name": "迎春路",
      "mapName": "迎春路",
      "displayLines": [
        "迎春路"
      ],
      "spokenName": "迎春路",
      "lines": [
        "18"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1462.6,
      "y": 546.6,
      "label": {
        "dx": 55,
        "dy": 26,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "yongde_road",
      "name": "永德路",
      "mapName": "永德路",
      "displayLines": [
        "永德路"
      ],
      "spokenName": "永德路",
      "lines": [
        "15"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1003.4,
      "y": 1002.9,
      "label": {
        "dx": -20,
        "dy": 0,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "youdian_xincun",
      "name": "邮电新村",
      "mapName": "邮电新村",
      "displayLines": [
        "邮电新村"
      ],
      "spokenName": "邮电新村",
      "lines": [
        "10"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1210.5,
      "y": 400.4,
      "label": {
        "dx": 0,
        "dy": -48,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "youyi_road",
      "name": "友谊路",
      "mapName": "友谊路",
      "displayLines": [
        "友谊路"
      ],
      "spokenName": "友谊路",
      "lines": [
        "3"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1125.7,
      "y": 51.5,
      "label": {
        "dx": -11,
        "dy": 16,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "west_youyi_road",
      "name": "友谊西路",
      "mapName": "友谊西路",
      "displayLines": [
        "友谊西路"
      ],
      "spokenName": "友谊西路",
      "lines": [
        "1"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 933.7,
      "y": 104.3,
      "label": {
        "dx": -20,
        "dy": 0,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "yuqiao",
      "name": "御桥",
      "mapName": "御桥",
      "displayLines": [
        "御桥"
      ],
      "spokenName": "御桥",
      "lines": [
        "11",
        "18"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1533.7,
      "y": 723.5,
      "label": {
        "dx": 0,
        "dy": 80,
        "anchor": "middle"
      },
      "fontSize": 24,
      "stamp": "bridge"
    },
    {
      "id": "yuyuan_garden",
      "name": "豫园",
      "mapName": "豫园",
      "displayLines": [
        "豫园"
      ],
      "spokenName": "豫园",
      "lines": [
        "10",
        "14"
      ],
      "isTransfer": true,
      "isStarter": true,
      "x": 1180.1,
      "y": 523.1,
      "label": {
        "dx": 85,
        "dy": -40,
        "anchor": "start"
      },
      "fontSize": 28,
      "stamp": "garden"
    },
    {
      "id": "yuanjiang_road",
      "name": "元江路",
      "mapName": "元江路",
      "displayLines": [
        "元江路"
      ],
      "spokenName": "元江路",
      "lines": [
        "15"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 954.5,
      "y": 958.5,
      "label": {
        "dx": 44,
        "dy": 20,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "yuanshen_road",
      "name": "源深路",
      "mapName": "源深路",
      "displayLines": [
        "源深路"
      ],
      "spokenName": "源深路",
      "lines": [
        "14"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1374.8,
      "y": 482.7,
      "label": {
        "dx": 67,
        "dy": -31,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "yuanshen_sports_center",
      "name": "源深体育中心",
      "mapName": "源深体育中心",
      "displayLines": [
        "源深体育中心"
      ],
      "spokenName": "源深体育中心",
      "lines": [
        "6"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1390.6,
      "y": 507.9,
      "label": {
        "dx": 74,
        "dy": 0,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "stadium"
    },
    {
      "id": "yuandong_avenue",
      "name": "远东大道",
      "mapName": "远东大道",
      "displayLines": [
        "远东大道"
      ],
      "spokenName": "远东大道",
      "lines": [
        "2"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 2094.4,
      "y": 586.6,
      "label": {
        "dx": 0,
        "dy": -20,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "square"
    },
    {
      "id": "yunjin_road",
      "name": "云锦路",
      "mapName": "云锦路",
      "displayLines": [
        "云锦路"
      ],
      "spokenName": "云锦路",
      "lines": [
        "11"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1049.6,
      "y": 703,
      "label": {
        "dx": 74,
        "dy": 0,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "yunshan_road",
      "name": "云山路",
      "mapName": "云山路",
      "displayLines": [
        "云山路"
      ],
      "spokenName": "云山路",
      "lines": [
        "6",
        "14"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1544.9,
      "y": 454.9,
      "label": {
        "dx": 53,
        "dy": 0,
        "anchor": "start"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "yunshun_road",
      "name": "云顺路",
      "mapName": "云顺路",
      "displayLines": [
        "云顺路"
      ],
      "spokenName": "云顺路",
      "lines": [
        "14"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1661.3,
      "y": 496.3,
      "label": {
        "dx": 67,
        "dy": 31,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "yuntai_road",
      "name": "云台路",
      "mapName": "云台路",
      "displayLines": [
        "云台路"
      ],
      "spokenName": "云台路",
      "lines": [
        "7"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1237.5,
      "y": 660.9,
      "label": {
        "dx": 74,
        "dy": 0,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "zhanghuabang",
      "name": "张华浜",
      "mapName": "张华浜",
      "displayLines": [
        "张华浜"
      ],
      "spokenName": "张华浜",
      "lines": [
        "3"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1223.1,
      "y": 154.5,
      "label": {
        "dx": 0,
        "dy": -48,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "zhangjiang_high_technology_park",
      "name": "张江高科",
      "mapName": "张江高科",
      "displayLines": [
        "张江高科"
      ],
      "spokenName": "张江高科",
      "lines": [
        "2"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1609.3,
      "y": 598.5,
      "label": {
        "dx": 42,
        "dy": 61,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "zhangjiang_road",
      "name": "张江路",
      "mapName": "张江路",
      "displayLines": [
        "张江路"
      ],
      "spokenName": "张江路",
      "lines": [
        "13"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1761,
      "y": 630.2,
      "label": {
        "dx": 55,
        "dy": 26,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "changfeng_park",
      "name": "长风公园",
      "mapName": "长风公园",
      "displayLines": [
        "长风公园"
      ],
      "spokenName": "长风公园",
      "lines": [
        "15"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 776,
      "y": 534.2,
      "label": {
        "dx": -74,
        "dy": 0,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "park"
    },
    {
      "id": "south_changjiang_road",
      "name": "长江南路",
      "mapName": "长江南路",
      "displayLines": [
        "长江南路"
      ],
      "spokenName": "长江南路",
      "lines": [
        "3",
        "18"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1194.8,
      "y": 219.6,
      "label": {
        "dx": -46,
        "dy": -66,
        "anchor": "end"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "west_changjiang_road",
      "name": "长江西路",
      "mapName": "长江西路",
      "displayLines": [
        "长江西路"
      ],
      "spokenName": "长江西路",
      "lines": [
        "18"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1125,
      "y": 184,
      "label": {
        "dx": -74,
        "dy": 0,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "changqing_road",
      "name": "长清路",
      "mapName": "长清路",
      "displayLines": [
        "长清路"
      ],
      "spokenName": "长清路",
      "lines": [
        "7",
        "13"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1180.6,
      "y": 683.9,
      "label": {
        "dx": -46,
        "dy": 66,
        "anchor": "end"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "changshou_road",
      "name": "长寿路",
      "mapName": "长寿路",
      "displayLines": [
        "长寿路"
      ],
      "spokenName": "长寿路",
      "lines": [
        "7",
        "13"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 958,
      "y": 484,
      "label": {
        "dx": 46,
        "dy": -66,
        "anchor": "start"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "zhaofeng_road",
      "name": "兆丰路",
      "mapName": "兆丰路",
      "displayLines": [
        "兆丰路"
      ],
      "spokenName": "兆丰路",
      "lines": [
        "11"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 99.8,
      "y": 403.2,
      "label": {
        "dx": 0,
        "dy": 38,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "zhaoxiang",
      "name": "赵巷",
      "mapName": "赵巷",
      "displayLines": [
        "赵巷"
      ],
      "spokenName": "赵巷",
      "lines": [
        "17"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 165.8,
      "y": 672.1,
      "label": {
        "dx": 42,
        "dy": 61,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "zhaojiabang_road",
      "name": "肇嘉浜路",
      "mapName": "肇嘉浜路",
      "displayLines": [
        "肇嘉浜路"
      ],
      "spokenName": "肇嘉浜路",
      "lines": [
        "7",
        "9"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 1017.5,
      "y": 612.4,
      "label": {
        "dx": 38,
        "dy": 54,
        "anchor": "start"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "zhenbei_road",
      "name": "真北路",
      "mapName": "真北路",
      "displayLines": [
        "真北路"
      ],
      "spokenName": "真北路",
      "lines": [
        "13"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 714.5,
      "y": 510.3,
      "label": {
        "dx": -35,
        "dy": -50,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "zhenguang_road",
      "name": "真光路",
      "mapName": "真光路",
      "displayLines": [
        "真光路"
      ],
      "spokenName": "真光路",
      "lines": [
        "14"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 724.4,
      "y": 447.8,
      "label": {
        "dx": -67,
        "dy": -31,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "zhenru",
      "name": "真如",
      "mapName": "真如",
      "displayLines": [
        "真如"
      ],
      "spokenName": "真如",
      "lines": [
        "11",
        "14"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 821.9,
      "y": 454.6,
      "label": {
        "dx": -38,
        "dy": -54,
        "anchor": "end"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "zhenxin_xincun",
      "name": "真新新村",
      "mapName": "真新新村",
      "displayLines": [
        "真新新村"
      ],
      "spokenName": "真新新村",
      "lines": [
        "14"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 674.8,
      "y": 441.7,
      "label": {
        "dx": -67,
        "dy": -31,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "zhenping_road",
      "name": "镇坪路",
      "mapName": "镇坪路",
      "displayLines": [
        "镇坪路"
      ],
      "spokenName": "镇坪路",
      "lines": [
        "3",
        "4",
        "7"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 920.2,
      "y": 467.4,
      "label": {
        "dx": -46,
        "dy": -66,
        "anchor": "end"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "zhongchun_road",
      "name": "中春路",
      "mapName": "中春路",
      "displayLines": [
        "中春路"
      ],
      "spokenName": "中春路",
      "lines": [
        "9",
        "airport"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 549.1,
      "y": 737.6,
      "label": {
        "dx": -73,
        "dy": 34,
        "anchor": "end"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "china_art_museum",
      "name": "中华艺术宫",
      "mapName": "中华艺术宫",
      "displayLines": [
        "中华艺术宫"
      ],
      "spokenName": "中华艺术宫",
      "lines": [
        "8"
      ],
      "isTransfer": false,
      "isStarter": true,
      "x": 1206,
      "y": 645.4,
      "label": {
        "dx": 54,
        "dy": 77,
        "anchor": "start"
      },
      "fontSize": 28,
      "stamp": "art"
    },
    {
      "id": "zhongke_road",
      "name": "中科路",
      "mapName": "中科路",
      "displayLines": [
        "中科路"
      ],
      "spokenName": "中科路",
      "lines": [
        "13"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1662,
      "y": 662,
      "label": {
        "dx": 67,
        "dy": -31,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "zhongning_road",
      "name": "中宁路",
      "mapName": "中宁路",
      "displayLines": [
        "中宁路"
      ],
      "spokenName": "中宁路",
      "lines": [
        "14"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 855.9,
      "y": 465.8,
      "label": {
        "dx": 42,
        "dy": -61,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "north_zhongshan_road",
      "name": "中山北路",
      "mapName": "中山北路",
      "displayLines": [
        "中山北路"
      ],
      "spokenName": "中山北路",
      "lines": [
        "1"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1052.9,
      "y": 426.8,
      "label": {
        "dx": 55,
        "dy": -26,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "zhongshan_park",
      "name": "中山公园",
      "mapName": "中山公园",
      "displayLines": [
        "中山公园"
      ],
      "spokenName": "中山公园",
      "lines": [
        "2",
        "3",
        "4"
      ],
      "isTransfer": true,
      "isStarter": true,
      "x": 858.5,
      "y": 552.2,
      "label": {
        "dx": -85,
        "dy": 40,
        "anchor": "end"
      },
      "fontSize": 28,
      "stamp": "park"
    },
    {
      "id": "zhongtan_road",
      "name": "中潭路",
      "mapName": "中潭路",
      "displayLines": [
        "中潭路"
      ],
      "spokenName": "中潭路",
      "lines": [
        "3",
        "4"
      ],
      "isTransfer": true,
      "isStarter": false,
      "x": 970.5,
      "y": 442.3,
      "label": {
        "dx": -46,
        "dy": 66,
        "anchor": "end"
      },
      "fontSize": 24,
      "stamp": "metro"
    },
    {
      "id": "zhongxing_road",
      "name": "中兴路",
      "mapName": "中兴路",
      "displayLines": [
        "中兴路"
      ],
      "spokenName": "中兴路",
      "lines": [
        "8"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1096.7,
      "y": 446.3,
      "label": {
        "dx": -42,
        "dy": -61,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "zhoupu",
      "name": "周浦",
      "mapName": "周浦",
      "displayLines": [
        "周浦"
      ],
      "spokenName": "周浦",
      "lines": [
        "18"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1504.4,
      "y": 837.2,
      "label": {
        "dx": -67,
        "dy": 31,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "east_zhoupu",
      "name": "周浦东",
      "mapName": "周浦东",
      "displayLines": [
        "周浦东"
      ],
      "spokenName": "周浦东",
      "lines": [
        "16"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1647.7,
      "y": 837.2,
      "label": {
        "dx": 20,
        "dy": 0,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "zhouhai_road",
      "name": "洲海路",
      "mapName": "洲海路",
      "displayLines": [
        "洲海路"
      ],
      "spokenName": "洲海路",
      "lines": [
        "6"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1604,
      "y": 282.8,
      "label": {
        "dx": 42,
        "dy": -61,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "zhujiajiao",
      "name": "朱家角",
      "mapName": "朱家角",
      "displayLines": [
        "朱家角"
      ],
      "spokenName": "朱家角",
      "lines": [
        "17"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 76.2,
      "y": 727.5,
      "label": {
        "dx": 28,
        "dy": 39,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "zhumei_road",
      "name": "朱梅路",
      "mapName": "朱梅路",
      "displayLines": [
        "朱梅路"
      ],
      "spokenName": "朱梅路",
      "lines": [
        "15"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 966.7,
      "y": 823.2,
      "label": {
        "dx": 0,
        "dy": 74,
        "anchor": "middle"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "zhuanqiao",
      "name": "颛桥",
      "mapName": "颛桥",
      "displayLines": [
        "颛桥"
      ],
      "spokenName": "颛桥",
      "lines": [
        "5"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 838,
      "y": 945.1,
      "label": {
        "dx": -44,
        "dy": 20,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "bridge"
    },
    {
      "id": "ziteng_road",
      "name": "紫藤路",
      "mapName": "紫藤路",
      "displayLines": [
        "紫藤路"
      ],
      "spokenName": "紫藤路",
      "lines": [
        "10"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 654.4,
      "y": 689.9,
      "label": {
        "dx": -42,
        "dy": 61,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "zizhu_hi_tech_park",
      "name": "紫竹高新区",
      "mapName": "紫竹高新区",
      "displayLines": [
        "紫竹高新区"
      ],
      "spokenName": "紫竹高新区",
      "lines": [
        "15"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1036.2,
      "y": 1029.2,
      "label": {
        "dx": 25,
        "dy": -12,
        "anchor": "start"
      },
      "fontSize": 22,
      "stamp": "metro"
    },
    {
      "id": "shanghai_natural_history_museum",
      "name": "自然博物馆",
      "mapName": "自然博物馆",
      "displayLines": [
        "自然博物馆"
      ],
      "spokenName": "自然博物馆",
      "lines": [
        "13"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 1067.1,
      "y": 498.5,
      "label": {
        "dx": -67,
        "dy": -31,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "art"
    },
    {
      "id": "zuibaichi_park",
      "name": "醉白池",
      "mapName": "醉白池",
      "displayLines": [
        "醉白池"
      ],
      "spokenName": "醉白池",
      "lines": [
        "9"
      ],
      "isTransfer": false,
      "isStarter": false,
      "x": 400.1,
      "y": 972.3,
      "label": {
        "dx": -20,
        "dy": 0,
        "anchor": "end"
      },
      "fontSize": 22,
      "stamp": "metro"
    }
  ],
  "RIVERS": {
    "huangpu": "M 1212 1061.3 L 1184.6 925.8 L 1234 724.9 L 1236.3 608.1 L 1191.7 517 L 1237 486.6 L 1325.9 456.4 L 1456.7 457.1 L 1578.6 399.9 L 1712.6 269.9 L 1902.5 165.3",
    "suzhou": "M 591.1 401.7 L 791.7 427.3 L 921.2 456.4 L 1055.8 486.5 L 1146.5 486.5 L 1236.8 471.3"
  }
};
}));
