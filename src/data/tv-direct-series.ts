type Label = { zh: string; en: string };

export type DirectSeriesDefinition = {
  id: string;
  title: Label;
  posterUrl: string;
  year?: number | null;
  genres?: readonly Label[];
  tags?: readonly Label[];
  episodes: readonly { number: number; sourceOrigin: string }[];
};

export const directSeriesDefinitions: readonly DirectSeriesDefinition[] = [
  {
    "id": "luoxiaohei-tv-2011",
    "title": {
      "zh": "罗小黑战记",
      "en": "The Legend of Luo Xiaohei"
    },
    "posterUrl": "/tv/posters/direct-luoxiaohei-tv-2011.webp",
    "year": 2011,
    "genres": [
      {
        "zh": "动画",
        "en": "Animation"
      },
      {
        "zh": "奇幻",
        "en": "Fantasy"
      }
    ],
    "episodes": [
      {
        "number": 1,
        "sourceOrigin": "https://c1.ddbbffcdn.com"
      },
      {
        "number": 2,
        "sourceOrigin": "https://vip.ffzy-play2.com"
      },
      {
        "number": 3,
        "sourceOrigin": "https://vip.ffzy-play2.com"
      },
      {
        "number": 4,
        "sourceOrigin": "https://vip.ffzy-play2.com"
      },
      {
        "number": 5,
        "sourceOrigin": "https://vip1.lz-cdn5.com"
      },
      {
        "number": 6,
        "sourceOrigin": "https://vip.ffzy-play2.com"
      },
      {
        "number": 7,
        "sourceOrigin": "https://vip.ffzy-play2.com"
      },
      {
        "number": 8,
        "sourceOrigin": "https://vip.ffzy-play2.com"
      },
      {
        "number": 9,
        "sourceOrigin": "https://vip.ffzy-play2.com"
      },
      {
        "number": 10,
        "sourceOrigin": "https://vip.ffzy-play2.com"
      },
      {
        "number": 11,
        "sourceOrigin": "https://vip.ffzy-play2.com"
      },
      {
        "number": 12,
        "sourceOrigin": "https://vip1.lz-cdn5.com"
      },
      {
        "number": 13,
        "sourceOrigin": "https://c1.ddbbffcdn.com"
      },
      {
        "number": 14,
        "sourceOrigin": "https://c1.ddbbffcdn.com"
      },
      {
        "number": 15,
        "sourceOrigin": "https://vip.ffzy-play2.com"
      },
      {
        "number": 16,
        "sourceOrigin": "https://c1.ddbbffcdn.com"
      },
      {
        "number": 17,
        "sourceOrigin": "https://vip.ffzy-play2.com"
      },
      {
        "number": 18,
        "sourceOrigin": "https://vip.ffzy-play2.com"
      },
      {
        "number": 19,
        "sourceOrigin": "https://vip.ffzy-play2.com"
      },
      {
        "number": 20,
        "sourceOrigin": "https://vip.ffzy-play2.com"
      },
      {
        "number": 21,
        "sourceOrigin": "https://vip.ffzy-play2.com"
      },
      {
        "number": 22,
        "sourceOrigin": "https://vip.ffzy-play2.com"
      },
      {
        "number": 23,
        "sourceOrigin": "https://vip.ffzy-play2.com"
      },
      {
        "number": 24,
        "sourceOrigin": "https://vip1.lz-cdn5.com"
      },
      {
        "number": 25,
        "sourceOrigin": "https://vip.ffzy-play2.com"
      },
      {
        "number": 26,
        "sourceOrigin": "https://c1.ddbbffcdn.com"
      },
      {
        "number": 27,
        "sourceOrigin": "https://vip1.lz-cdn5.com"
      },
      {
        "number": 28,
        "sourceOrigin": "https://vip.ffzy-play2.com"
      },
      {
        "number": 29,
        "sourceOrigin": "https://v.fengbao14.com"
      },
      {
        "number": 30,
        "sourceOrigin": "https://vod.ffzy-plays50.com"
      },
      {
        "number": 31,
        "sourceOrigin": "https://vod.ffzy-plays50.com"
      },
      {
        "number": 32,
        "sourceOrigin": "https://vod.ffzy-plays50.com"
      },
      {
        "number": 33,
        "sourceOrigin": "https://vod.ffzy-plays50.com"
      },
      {
        "number": 34,
        "sourceOrigin": "https://vod.ffzy-plays50.com"
      },
      {
        "number": 35,
        "sourceOrigin": "https://vod.ffzy-plays50.com"
      },
      {
        "number": 36,
        "sourceOrigin": "https://vod.ffzy-plays50.com"
      },
      {
        "number": 37,
        "sourceOrigin": "https://vod.ffzy-plays50.com"
      },
      {
        "number": 38,
        "sourceOrigin": "https://vod.ffzy-plays50.com"
      },
      {
        "number": 39,
        "sourceOrigin": "https://vod.ffzy-plays50.com"
      },
      {
        "number": 40,
        "sourceOrigin": "https://vod.ffzy-plays50.com"
      },
      {
        "number": 41,
        "sourceOrigin": "https://svip.feifei-play.com"
      },
      {
        "number": 42,
        "sourceOrigin": "https://svip.feifei-play.com"
      },
      {
        "number": 43,
        "sourceOrigin": "https://svip.feifei-play.com"
      },
      {
        "number": 44,
        "sourceOrigin": "https://svip.feifei-play.com"
      },
      {
        "number": 45,
        "sourceOrigin": "https://v.fengbao14.com"
      },
      {
        "number": 46,
        "sourceOrigin": "https://svip.feifei-play.com"
      }
    ]
  },
  {
    "id": "97dytt-32532",
    "title": {
      "zh": "黄河英雄",
      "en": "黄河英雄"
    },
    "posterUrl": "/tv/posters/direct-97dytt-32532.webp",
    "year": 2017,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "战争",
        "en": "War"
      }
    ],
    "episodes": [
      {
        "number": 5,
        "sourceOrigin": "https://vip.ffzy-play9.com"
      },
      {
        "number": 6,
        "sourceOrigin": "https://vip.ffzy-play9.com"
      },
      {
        "number": 7,
        "sourceOrigin": "https://vip.ffzy-play9.com"
      },
      {
        "number": 8,
        "sourceOrigin": "https://vip.ffzy-play9.com"
      },
      {
        "number": 9,
        "sourceOrigin": "https://vip.ffzy-play9.com"
      },
      {
        "number": 12,
        "sourceOrigin": "https://vip.ffzy-play9.com"
      },
      {
        "number": 13,
        "sourceOrigin": "https://vip.ffzy-play9.com"
      },
      {
        "number": 14,
        "sourceOrigin": "https://vip.ffzy-play9.com"
      },
      {
        "number": 18,
        "sourceOrigin": "https://vip.ffzy-play9.com"
      },
      {
        "number": 19,
        "sourceOrigin": "https://vip.ffzy-play9.com"
      },
      {
        "number": 21,
        "sourceOrigin": "https://vip.ffzy-play9.com"
      },
      {
        "number": 27,
        "sourceOrigin": "https://vip.ffzy-play9.com"
      },
      {
        "number": 29,
        "sourceOrigin": "https://vip.ffzy-play9.com"
      }
    ]
  },
  {
    "id": "97dytt-84668",
    "title": {
      "zh": "谁说我结不了婚",
      "en": "谁说我结不了婚"
    },
    "posterUrl": "/tv/posters/direct-97dytt-84668.webp",
    "year": 2020,
    "genres": [
      {
        "zh": "爱情",
        "en": "Romance"
      },
      {
        "zh": "家庭",
        "en": "Family"
      },
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "episodes": [
      {
        "number": 20,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      }
    ]
  },
  {
    "id": "97dytt-90586",
    "title": {
      "zh": "永远的战友",
      "en": "永远的战友"
    },
    "posterUrl": "/tv/posters/direct-97dytt-90586.webp",
    "year": 2019,
    "episodes": [
      {
        "number": 3,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 5,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 6,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 9,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 27,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 28,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      }
    ]
  },
  {
    "id": "97dytt-9899",
    "title": {
      "zh": "民国奇探之奇缘侦探",
      "en": "民国奇探之奇缘侦探"
    },
    "posterUrl": "/tv/posters/direct-97dytt-9899.webp",
    "year": 2025,
    "tags": [
      {
        "zh": "中国大陆",
        "en": "Mainland China"
      }
    ],
    "episodes": [
      {
        "number": 1,
        "sourceOrigin": "https://bfikuncdn.com"
      },
      {
        "number": 9,
        "sourceOrigin": "https://bfikuncdn.com"
      },
      {
        "number": 14,
        "sourceOrigin": "https://bfikuncdn.com"
      },
      {
        "number": 17,
        "sourceOrigin": "https://bfikuncdn.com"
      }
    ]
  },
  {
    "id": "97dytt-45078",
    "title": {
      "zh": "我的神使大人",
      "en": "我的神使大人"
    },
    "posterUrl": "/tv/posters/direct-97dytt-45078.webp",
    "year": 2024,
    "episodes": [
      {
        "number": 4,
        "sourceOrigin": "https://bfikuncdn.com"
      },
      {
        "number": 6,
        "sourceOrigin": "https://bfikuncdn.com"
      },
      {
        "number": 9,
        "sourceOrigin": "https://bfikuncdn.com"
      },
      {
        "number": 10,
        "sourceOrigin": "https://bfikuncdn.com"
      },
      {
        "number": 14,
        "sourceOrigin": "https://bfikuncdn.com"
      },
      {
        "number": 15,
        "sourceOrigin": "https://bfikuncdn.com"
      },
      {
        "number": 17,
        "sourceOrigin": "https://bfikuncdn.com"
      },
      {
        "number": 18,
        "sourceOrigin": "https://bfikuncdn.com"
      },
      {
        "number": 19,
        "sourceOrigin": "https://bfikuncdn.com"
      },
      {
        "number": 23,
        "sourceOrigin": "https://bfikuncdn.com"
      }
    ]
  },
  {
    "id": "97dytt-114677",
    "title": {
      "zh": "云中谁寄锦书来",
      "en": "The Letter from the Cloud"
    },
    "posterUrl": "/tv/posters/direct-97dytt-114677.webp",
    "year": 2022,
    "genres": [
      {
        "zh": "古装",
        "en": "Period drama"
      },
      {
        "zh": "爱情",
        "en": "Romance"
      }
    ],
    "tags": [
      {
        "zh": "中国大陆",
        "en": "Mainland China"
      }
    ],
    "episodes": [
      {
        "number": 1,
        "sourceOrigin": "https://bfikuncdn.com"
      },
      {
        "number": 10,
        "sourceOrigin": "https://bfikuncdn.com"
      },
      {
        "number": 11,
        "sourceOrigin": "https://bfikuncdn.com"
      }
    ]
  },
  {
    "id": "handidq-235259",
    "title": {
      "zh": "南部档案",
      "en": "南部档案"
    },
    "posterUrl": "/tv/posters/direct-handidq-235259.webp",
    "year": 2026,
    "tags": [
      {
        "zh": "中国大陆",
        "en": "Mainland China"
      }
    ],
    "episodes": [
      {
        "number": 15,
        "sourceOrigin": "https://v6.wujinwsym3u8.com"
      },
      {
        "number": 18,
        "sourceOrigin": "https://v6.wujinwsym3u8.com"
      }
    ]
  },
  {
    "id": "97dytt-208976",
    "title": {
      "zh": "死有对证粤语",
      "en": "死有对证粤语"
    },
    "posterUrl": "/tv/posters/direct-97dytt-208976.webp",
    "year": 2026,
    "tags": [
      {
        "zh": "中国香港",
        "en": "Hong Kong"
      }
    ],
    "episodes": [
      {
        "number": 4,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 5,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      }
    ]
  },
  {
    "id": "97dytt-207316",
    "title": {
      "zh": "财阀X刑警第二季",
      "en": "Flex X Cop Season 2"
    },
    "posterUrl": "/tv/posters/direct-97dytt-207316.webp",
    "year": 2026,
    "tags": [
      {
        "zh": "韩国",
        "en": "South Korea"
      }
    ],
    "episodes": [
      {
        "number": 1,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 2,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 5,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 7,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 8,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 9,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 10,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 11,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 12,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      }
    ]
  },
  {
    "id": "97dytt-149052",
    "title": {
      "zh": "南少林",
      "en": "南少林"
    },
    "posterUrl": "/tv/posters/direct-97dytt-149052.webp",
    "year": 2003,
    "episodes": [
      {
        "number": 4,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 5,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 6,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 8,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 9,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 17,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 18,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 20,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 22,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 23,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 24,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 25,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 26,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 29,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 31,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      }
    ]
  },
  {
    "id": "97dytt-150019",
    "title": {
      "zh": "爱就爱到底",
      "en": "爱就爱到底"
    },
    "posterUrl": "/tv/posters/direct-97dytt-150019.webp",
    "year": 2010,
    "episodes": [
      {
        "number": 1,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 11,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 12,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 13,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 14,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 18,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 19,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 21,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 22,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 23,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 24,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 25,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 26,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      }
    ]
  },
  {
    "id": "97dytt-195965",
    "title": {
      "zh": "我们愉快的好日子",
      "en": "我们愉快的好日子"
    },
    "posterUrl": "/tv/posters/direct-97dytt-195965.webp",
    "year": 2026,
    "tags": [
      {
        "zh": "韩国",
        "en": "South Korea"
      }
    ],
    "episodes": [
      {
        "number": 2,
        "sourceOrigin": "https://v13.rstu6.com"
      },
      {
        "number": 4,
        "sourceOrigin": "https://v14.rstu6.com"
      },
      {
        "number": 5,
        "sourceOrigin": "https://vip.ffzy-online3.com"
      },
      {
        "number": 10,
        "sourceOrigin": "https://v13.rstu6.com"
      },
      {
        "number": 11,
        "sourceOrigin": "https://v14.rstu6.com"
      },
      {
        "number": 13,
        "sourceOrigin": "https://v14.rstu6.com"
      },
      {
        "number": 14,
        "sourceOrigin": "https://v14.rstu6.com"
      },
      {
        "number": 15,
        "sourceOrigin": "https://v13.rstu6.com"
      },
      {
        "number": 16,
        "sourceOrigin": "https://vip.ffzy-online3.com"
      },
      {
        "number": 17,
        "sourceOrigin": "https://v13.rstu6.com"
      },
      {
        "number": 18,
        "sourceOrigin": "https://vip.ffzy-online3.com"
      },
      {
        "number": 19,
        "sourceOrigin": "https://vip.ffzy-online3.com"
      },
      {
        "number": 20,
        "sourceOrigin": "https://v14.rstu6.com"
      },
      {
        "number": 21,
        "sourceOrigin": "https://v13.rstu6.com"
      },
      {
        "number": 22,
        "sourceOrigin": "https://vip.ffzy-online3.com"
      },
      {
        "number": 23,
        "sourceOrigin": "https://vip.ffzy-online3.com"
      },
      {
        "number": 25,
        "sourceOrigin": "https://vip.ffzy-online3.com"
      },
      {
        "number": 27,
        "sourceOrigin": "https://vip.ffzy-online3.com"
      },
      {
        "number": 28,
        "sourceOrigin": "https://vip.ffzy-online3.com"
      },
      {
        "number": 29,
        "sourceOrigin": "https://vip.ffzy-online3.com"
      },
      {
        "number": 30,
        "sourceOrigin": "https://v14.rstu6.com"
      },
      {
        "number": 31,
        "sourceOrigin": "https://v13.rstu6.com"
      },
      {
        "number": 33,
        "sourceOrigin": "https://vip.ffzy-online3.com"
      },
      {
        "number": 34,
        "sourceOrigin": "https://v13.rstu6.com"
      },
      {
        "number": 35,
        "sourceOrigin": "https://v13.rstu6.com"
      },
      {
        "number": 36,
        "sourceOrigin": "https://v13.rstu6.com"
      },
      {
        "number": 37,
        "sourceOrigin": "https://v14.rstu6.com"
      },
      {
        "number": 38,
        "sourceOrigin": "https://v14.rstu6.com"
      },
      {
        "number": 39,
        "sourceOrigin": "https://v13.rstu6.com"
      },
      {
        "number": 40,
        "sourceOrigin": "https://v14.rstu6.com"
      },
      {
        "number": 41,
        "sourceOrigin": "https://vip.ffzy-online3.com"
      },
      {
        "number": 42,
        "sourceOrigin": "https://vip.ffzy-online3.com"
      },
      {
        "number": 43,
        "sourceOrigin": "https://v13.rstu6.com"
      },
      {
        "number": 44,
        "sourceOrigin": "https://v13.rstu6.com"
      },
      {
        "number": 45,
        "sourceOrigin": "https://v13.rstu6.com"
      },
      {
        "number": 46,
        "sourceOrigin": "https://vip.ffzy-online3.com"
      },
      {
        "number": 47,
        "sourceOrigin": "https://vip.ffzy-online3.com"
      },
      {
        "number": 48,
        "sourceOrigin": "https://vip.ffzy-online3.com"
      },
      {
        "number": 49,
        "sourceOrigin": "https://v14.rstu6.com"
      },
      {
        "number": 50,
        "sourceOrigin": "https://vip.ffzy-online3.com"
      },
      {
        "number": 51,
        "sourceOrigin": "https://vip.ffzy-online3.com"
      },
      {
        "number": 52,
        "sourceOrigin": "https://v13.rstu6.com"
      },
      {
        "number": 53,
        "sourceOrigin": "https://vip.ffzy-online3.com"
      },
      {
        "number": 54,
        "sourceOrigin": "https://v13.rstu6.com"
      },
      {
        "number": 55,
        "sourceOrigin": "https://vip.ffzy-online3.com"
      },
      {
        "number": 56,
        "sourceOrigin": "https://vip.ffzy-online3.com"
      },
      {
        "number": 57,
        "sourceOrigin": "https://vip.ffzy-online3.com"
      },
      {
        "number": 58,
        "sourceOrigin": "https://vip.ffzy-online3.com"
      },
      {
        "number": 59,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 60,
        "sourceOrigin": "https://v14.rstu6.com"
      },
      {
        "number": 61,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 62,
        "sourceOrigin": "https://v14.rstu6.com"
      },
      {
        "number": 63,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 67,
        "sourceOrigin": "https://v13.rstu6.com"
      },
      {
        "number": 68,
        "sourceOrigin": "https://v13.rstu6.com"
      },
      {
        "number": 69,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 70,
        "sourceOrigin": "https://v13.rstu6.com"
      },
      {
        "number": 72,
        "sourceOrigin": "https://v14.rstu6.com"
      },
      {
        "number": 73,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 74,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 75,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 76,
        "sourceOrigin": "https://v13.rstu6.com"
      },
      {
        "number": 77,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 78,
        "sourceOrigin": "https://v14.rstu6.com"
      },
      {
        "number": 79,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 81,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 82,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 84,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 85,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 86,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 87,
        "sourceOrigin": "https://vip.ffzy-plays.com"
      },
      {
        "number": 88,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 89,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 90,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 91,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 92,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 93,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 95,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 96,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 97,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 98,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 99,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 100,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 101,
        "sourceOrigin": "https://v14.rstu6.com"
      },
      {
        "number": 104,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 106,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 107,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 108,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 110,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 111,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 112,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 113,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 114,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 115,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 116,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 117,
        "sourceOrigin": "https://v14.rstu6.com"
      },
      {
        "number": 118,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      }
    ]
  },
  {
    "id": "97dytt-205135",
    "title": {
      "zh": "夫妇与16岁～疯狂的邻居～",
      "en": "夫妇与16岁～疯狂的邻居～"
    },
    "posterUrl": "/tv/posters/direct-97dytt-205135.webp",
    "year": 2026,
    "tags": [
      {
        "zh": "日本",
        "en": "Japan"
      }
    ],
    "episodes": [
      {
        "number": 2,
        "sourceOrigin": "https://super.ffzy-online6.com"
      },
      {
        "number": 3,
        "sourceOrigin": "https://v13.rstu6.com"
      },
      {
        "number": 4,
        "sourceOrigin": "https://v14.rstu6.com"
      },
      {
        "number": 11,
        "sourceOrigin": "https://super.ffzy-online6.com"
      }
    ]
  },
  {
    "id": "97dytt-205275",
    "title": {
      "zh": "一次元的扦插",
      "en": "一次元的扦插"
    },
    "posterUrl": "/tv/posters/direct-97dytt-205275.webp",
    "year": 2026,
    "tags": [
      {
        "zh": "日本",
        "en": "Japan"
      }
    ],
    "episodes": [
      {
        "number": 7,
        "sourceOrigin": "https://super.ffzy-online6.com"
      }
    ]
  },
  {
    "id": "97dytt-206509",
    "title": {
      "zh": "律政节拍：逆转法庭",
      "en": "律政节拍：逆转法庭"
    },
    "posterUrl": "/tv/posters/direct-97dytt-206509.webp",
    "year": 2026,
    "tags": [
      {
        "zh": "日本",
        "en": "Japan"
      }
    ],
    "episodes": [
      {
        "number": 1,
        "sourceOrigin": "https://v13.rstu6.com"
      },
      {
        "number": 2,
        "sourceOrigin": "https://super.ffzy-online6.com"
      },
      {
        "number": 4,
        "sourceOrigin": "https://super.ffzy-online6.com"
      },
      {
        "number": 6,
        "sourceOrigin": "https://super.ffzy-online6.com"
      },
      {
        "number": 7,
        "sourceOrigin": "https://super.ffzy-online6.com"
      }
    ]
  },
  {
    "id": "97dytt-206932",
    "title": {
      "zh": "杀手妈咪",
      "en": "杀手妈咪"
    },
    "posterUrl": "/tv/posters/direct-97dytt-206932.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "tags": [
      {
        "zh": "韩国",
        "en": "South Korea"
      }
    ],
    "episodes": [
      {
        "number": 1,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 2,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 3,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 4,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 5,
        "sourceOrigin": "https://super.ffzy-online6.com"
      },
      {
        "number": 6,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 7,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 8,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 9,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 10,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 11,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      }
    ]
  },
  {
    "id": "97dytt-207377",
    "title": {
      "zh": "林间鸽踪",
      "en": "林间鸽踪"
    },
    "posterUrl": "/tv/posters/direct-97dytt-207377.webp",
    "year": 2026,
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "episodes": [
      {
        "number": 6,
        "sourceOrigin": "https://super.ffzy-online6.com"
      }
    ]
  },
  {
    "id": "97dytt-207386",
    "title": {
      "zh": "指尖浪漫第二季",
      "en": "指尖浪漫第二季"
    },
    "posterUrl": "/tv/posters/direct-97dytt-207386.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "爱情",
        "en": "Romance"
      },
      {
        "zh": "同性",
        "en": "LGBTQ"
      },
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "tags": [
      {
        "zh": "泰国",
        "en": "Thailand"
      }
    ],
    "episodes": [
      {
        "number": 1,
        "sourceOrigin": "https://super.ffzy-online6.com"
      }
    ]
  },
  {
    "id": "97dytt-208253",
    "title": {
      "zh": "驸马小仵作",
      "en": "驸马小仵作"
    },
    "posterUrl": "/tv/posters/direct-97dytt-208253.webp",
    "year": 2026,
    "episodes": [
      {
        "number": 2,
        "sourceOrigin": "https://super.ffzy-online6.com"
      },
      {
        "number": 3,
        "sourceOrigin": "https://super.ffzy-online6.com"
      },
      {
        "number": 5,
        "sourceOrigin": "https://super.ffzy-online6.com"
      },
      {
        "number": 6,
        "sourceOrigin": "https://super.ffzy-online6.com"
      },
      {
        "number": 7,
        "sourceOrigin": "https://super.ffzy-online6.com"
      },
      {
        "number": 8,
        "sourceOrigin": "https://super.ffzy-online6.com"
      },
      {
        "number": 9,
        "sourceOrigin": "https://super.ffzy-online6.com"
      },
      {
        "number": 10,
        "sourceOrigin": "https://super.ffzy-online6.com"
      },
      {
        "number": 11,
        "sourceOrigin": "https://super.ffzy-online6.com"
      },
      {
        "number": 13,
        "sourceOrigin": "https://super.ffzy-online6.com"
      },
      {
        "number": 14,
        "sourceOrigin": "https://super.ffzy-online6.com"
      },
      {
        "number": 15,
        "sourceOrigin": "https://super.ffzy-online6.com"
      },
      {
        "number": 17,
        "sourceOrigin": "https://super.ffzy-online6.com"
      },
      {
        "number": 19,
        "sourceOrigin": "https://super.ffzy-online6.com"
      },
      {
        "number": 20,
        "sourceOrigin": "https://super.ffzy-online6.com"
      },
      {
        "number": 25,
        "sourceOrigin": "https://super.ffzy-online6.com"
      },
      {
        "number": 27,
        "sourceOrigin": "https://super.ffzy-online6.com"
      },
      {
        "number": 29,
        "sourceOrigin": "https://super.ffzy-online6.com"
      },
      {
        "number": 30,
        "sourceOrigin": "https://super.ffzy-online6.com"
      },
      {
        "number": 31,
        "sourceOrigin": "https://super.ffzy-online6.com"
      },
      {
        "number": 32,
        "sourceOrigin": "https://super.ffzy-online6.com"
      },
      {
        "number": 33,
        "sourceOrigin": "https://super.ffzy-online6.com"
      },
      {
        "number": 34,
        "sourceOrigin": "https://super.ffzy-online6.com"
      },
      {
        "number": 36,
        "sourceOrigin": "https://super.ffzy-online6.com"
      },
      {
        "number": 37,
        "sourceOrigin": "https://super.ffzy-online6.com"
      },
      {
        "number": 38,
        "sourceOrigin": "https://super.ffzy-online6.com"
      },
      {
        "number": 39,
        "sourceOrigin": "https://super.ffzy-online6.com"
      },
      {
        "number": 40,
        "sourceOrigin": "https://super.ffzy-online6.com"
      },
      {
        "number": 41,
        "sourceOrigin": "https://super.ffzy-online6.com"
      },
      {
        "number": 42,
        "sourceOrigin": "https://super.ffzy-online6.com"
      },
      {
        "number": 43,
        "sourceOrigin": "https://super.ffzy-online6.com"
      }
    ]
  },
  {
    "id": "97dytt-208793",
    "title": {
      "zh": "思想验证区域第二季",
      "en": "思想验证区域第二季"
    },
    "posterUrl": "/tv/posters/direct-97dytt-208793.webp",
    "year": 2026,
    "tags": [
      {
        "zh": "韩国",
        "en": "South Korea"
      }
    ],
    "episodes": [
      {
        "number": 1,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 2,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 3,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      },
      {
        "number": 4,
        "sourceOrigin": "https://vod.ffzy-bofang.com"
      }
    ]
  },
  {
    "id": "97dytt-209116",
    "title": {
      "zh": "冬城猎凶",
      "en": "冬城猎凶"
    },
    "posterUrl": "/tv/posters/direct-97dytt-209116.webp",
    "year": 2026,
    "episodes": [
      {
        "number": 1,
        "sourceOrigin": "https://vip.ffzy-plays.com"
      },
      {
        "number": 2,
        "sourceOrigin": "https://vip.ffzy-plays.com"
      },
      {
        "number": 3,
        "sourceOrigin": "https://bfikuncdn.com"
      },
      {
        "number": 4,
        "sourceOrigin": "https://vip.ffzy-plays.com"
      },
      {
        "number": 5,
        "sourceOrigin": "https://vip.ffzy-plays.com"
      },
      {
        "number": 6,
        "sourceOrigin": "https://vip.ffzy-plays.com"
      },
      {
        "number": 7,
        "sourceOrigin": "https://bfikuncdn.com"
      },
      {
        "number": 8,
        "sourceOrigin": "https://vip.ffzy-plays.com"
      }
    ]
  },
  {
    "id": "handidq-234407",
    "title": {
      "zh": "莫离",
      "en": "莫离"
    },
    "posterUrl": "/tv/posters/direct-handidq-234407.webp",
    "year": 2026,
    "tags": [
      {
        "zh": "中国大陆",
        "en": "Mainland China"
      }
    ],
    "episodes": [
      {
        "number": 1,
        "sourceOrigin": "https://v1.gghijk.com"
      },
      {
        "number": 2,
        "sourceOrigin": "https://v9.ppqrrs.com"
      },
      {
        "number": 3,
        "sourceOrigin": "https://v5.ppqrrs.com"
      },
      {
        "number": 4,
        "sourceOrigin": "https://v9.ppqrrs.com"
      },
      {
        "number": 5,
        "sourceOrigin": "https://v6.wujinwsym3u8.com"
      },
      {
        "number": 7,
        "sourceOrigin": "https://v9.ppqrrs.com"
      },
      {
        "number": 8,
        "sourceOrigin": "https://v1.wujinwsym3u8.com"
      },
      {
        "number": 10,
        "sourceOrigin": "https://v6.gghijk.com"
      },
      {
        "number": 11,
        "sourceOrigin": "https://v6.ppqrrs.com"
      },
      {
        "number": 12,
        "sourceOrigin": "https://v5.ppqrrs.com"
      },
      {
        "number": 13,
        "sourceOrigin": "https://v2.ppqrrs.com"
      },
      {
        "number": 14,
        "sourceOrigin": "https://v1.gghijk.com"
      },
      {
        "number": 16,
        "sourceOrigin": "https://v7.ppqrrs.com"
      },
      {
        "number": 17,
        "sourceOrigin": "https://v2.ppqrrs.com"
      },
      {
        "number": 18,
        "sourceOrigin": "https://v1.wujinwsym3u8.com"
      },
      {
        "number": 19,
        "sourceOrigin": "https://v3.ppqrrs.com"
      },
      {
        "number": 23,
        "sourceOrigin": "https://v1.gghijk.com"
      },
      {
        "number": 24,
        "sourceOrigin": "https://v7.ppqrrs.com"
      },
      {
        "number": 26,
        "sourceOrigin": "https://v6.wujinwsym3u8.com"
      },
      {
        "number": 27,
        "sourceOrigin": "https://v1.gghijk.com"
      },
      {
        "number": 28,
        "sourceOrigin": "https://v10.ppqrrs.com"
      },
      {
        "number": 29,
        "sourceOrigin": "https://v2.ppqrrs.com"
      },
      {
        "number": 31,
        "sourceOrigin": "https://v5.ppqrrs.com"
      },
      {
        "number": 32,
        "sourceOrigin": "https://v6.wujinwsym3u8.com"
      },
      {
        "number": 34,
        "sourceOrigin": "https://v8.ppqrrs.com"
      },
      {
        "number": 38,
        "sourceOrigin": "https://v6.gghijk.com"
      },
      {
        "number": 40,
        "sourceOrigin": "https://v8.ppqrrs.com"
      }
    ]
  },
  {
    "id": "handidq-235559",
    "title": {
      "zh": "爱情有烟火",
      "en": "爱情有烟火"
    },
    "posterUrl": "/tv/posters/direct-handidq-235559.webp",
    "year": 2026,
    "tags": [
      {
        "zh": "中国大陆",
        "en": "Mainland China"
      }
    ],
    "episodes": [
      {
        "number": 1,
        "sourceOrigin": "https://v12.ppqrrs.com"
      },
      {
        "number": 2,
        "sourceOrigin": "https://v10.ppqrrs.com"
      },
      {
        "number": 3,
        "sourceOrigin": "https://v10.ppqrrs.com"
      },
      {
        "number": 4,
        "sourceOrigin": "https://v1.wujinwsym3u8.com"
      },
      {
        "number": 5,
        "sourceOrigin": "https://v2.ppqrrs.com"
      },
      {
        "number": 6,
        "sourceOrigin": "https://v1.wujinwsym3u8.com"
      },
      {
        "number": 8,
        "sourceOrigin": "https://v6.ppqrrs.com"
      },
      {
        "number": 10,
        "sourceOrigin": "https://v6.wujinwsym3u8.com"
      },
      {
        "number": 11,
        "sourceOrigin": "https://v4.ppqrrs.com"
      },
      {
        "number": 12,
        "sourceOrigin": "https://v9.ppqrrs.com"
      },
      {
        "number": 14,
        "sourceOrigin": "https://v6.ppqrrs.com"
      },
      {
        "number": 15,
        "sourceOrigin": "https://v8.ppqrrs.com"
      },
      {
        "number": 16,
        "sourceOrigin": "https://v1.wujinwsym3u8.com"
      },
      {
        "number": 18,
        "sourceOrigin": "https://v2.ppqrrs.com"
      },
      {
        "number": 20,
        "sourceOrigin": "https://v1.wujinwsym3u8.com"
      },
      {
        "number": 22,
        "sourceOrigin": "https://v2.ppqrrs.com"
      },
      {
        "number": 23,
        "sourceOrigin": "https://v9.ppqrrs.com"
      },
      {
        "number": 24,
        "sourceOrigin": "https://v9.ppqrrs.com"
      },
      {
        "number": 26,
        "sourceOrigin": "https://v6.gghijk.com"
      },
      {
        "number": 27,
        "sourceOrigin": "https://v12.ppqrrs.com"
      },
      {
        "number": 28,
        "sourceOrigin": "https://v7.ppqrrs.com"
      },
      {
        "number": 29,
        "sourceOrigin": "https://v12.ppqrrs.com"
      },
      {
        "number": 30,
        "sourceOrigin": "https://v1.wujinwsym3u8.com"
      },
      {
        "number": 31,
        "sourceOrigin": "https://v1.wujinwsym3u8.com"
      },
      {
        "number": 33,
        "sourceOrigin": "https://v6.wujinwsym3u8.com"
      },
      {
        "number": 34,
        "sourceOrigin": "https://v2.ppqrrs.com"
      },
      {
        "number": 35,
        "sourceOrigin": "https://v8.ppqrrs.com"
      },
      {
        "number": 36,
        "sourceOrigin": "https://v9.ppqrrs.com"
      }
    ]
  },
  {
    "id": "97dytt-135002",
    "title": {
      "zh": "刘海砍樵",
      "en": "The Story of a Woodcutter and His Fox Wife"
    },
    "posterUrl": "/tv/posters/direct-97dytt-135002.webp",
    "year": 2014,
    "genres": [
      {
        "zh": "爱情",
        "en": "Romance"
      },
      {
        "zh": "古装",
        "en": "Period drama"
      },
      {
        "zh": "喜剧",
        "en": "Comedy"
      }
    ],
    "tags": [
      {
        "zh": "民间传说",
        "en": "Folklore"
      },
      {
        "zh": "中国神话",
        "en": "Chinese mythology"
      }
    ],
    "episodes": [
      {
        "number": 1,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 2,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 3,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 4,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 5,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 6,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 7,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 8,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 9,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 10,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 11,
        "sourceOrigin": "https://bfikuncdn.com"
      },
      {
        "number": 12,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 13,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 14,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 15,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 16,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 17,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 18,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 19,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 20,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 21,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 22,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 23,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 24,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 25,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 26,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 27,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 28,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 29,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      },
      {
        "number": 30,
        "sourceOrigin": "https://vip.ffzy-play1.com"
      }
    ]
  }
];
