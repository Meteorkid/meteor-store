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
