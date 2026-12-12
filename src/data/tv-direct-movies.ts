type LocalizedMovieLabel = { zh: string; en: string };

export type DirectMovie = {
  id: string;
  title: LocalizedMovieLabel;
  posterUrl: string;
  sourceOrigin: string;
  year?: number | null;
  genres?: LocalizedMovieLabel[];
  tags?: LocalizedMovieLabel[];
};

export const directMovies: readonly DirectMovie[] = [
  {
    "id": "tvnew-719e7cd48ed3891a",
    "title": {
      "zh": "男左女右",
      "en": "男左女右"
    },
    "posterUrl": "/tv/posters/direct-tvnew-719e7cd48ed3891a.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      }
    ],
    "sourceOrigin": "https://cdn.yzzy31-play.com"
  },
  {
    "id": "tvnew-807e737e0f388f64",
    "title": {
      "zh": "女人心计",
      "en": "女人心计"
    },
    "posterUrl": "/tv/posters/direct-tvnew-807e737e0f388f64.webp",
    "year": 2026,
    "sourceOrigin": "https://player.yzzy37-play.vip"
  },
  {
    "id": "tvnew-5b4d0bcae43f639c",
    "title": {
      "zh": "盛唐无邪",
      "en": "盛唐无邪"
    },
    "posterUrl": "/tv/posters/direct-tvnew-5b4d0bcae43f639c.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      }
    ],
    "sourceOrigin": "https://player.yzzyvip-35.com"
  },
  {
    "id": "tvnew-40bd2cf096306c63",
    "title": {
      "zh": "案发现场",
      "en": "案发现场"
    },
    "posterUrl": "/tv/posters/direct-tvnew-40bd2cf096306c63.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "犯罪",
        "en": "Crime"
      }
    ],
    "sourceOrigin": "https://player.yzzyvip-35.com"
  },
  {
    "id": "tvnew-a90cdf2bd8f7cccb",
    "title": {
      "zh": "画廊主",
      "en": "画廊主"
    },
    "posterUrl": "/tv/posters/direct-tvnew-a90cdf2bd8f7cccb.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "悬疑",
        "en": "Mystery"
      }
    ],
    "sourceOrigin": "https://svip.feifei-play.com"
  },
  {
    "id": "tvnew-4bda4c09b98830b9",
    "title": {
      "zh": "侦战",
      "en": "侦战"
    },
    "posterUrl": "/tv/posters/direct-tvnew-4bda4c09b98830b9.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "悬疑",
        "en": "Mystery"
      },
      {
        "zh": "犯罪",
        "en": "Crime"
      }
    ],
    "sourceOrigin": "https://player.yzzy37-play.vip"
  },
  {
    "id": "tvnew-5d48b0e931bd138d",
    "title": {
      "zh": "时空渡",
      "en": "时空渡"
    },
    "posterUrl": "/tv/posters/direct-tvnew-5d48b0e931bd138d.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "悬疑",
        "en": "Mystery"
      },
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "sourceOrigin": "https://player.yzzyvip-35.com"
  },
  {
    "id": "tvnew-b910ee9cffbf0b9f",
    "title": {
      "zh": "乌尔扎纳",
      "en": "乌尔扎纳"
    },
    "posterUrl": "/tv/posters/direct-tvnew-b910ee9cffbf0b9f.webp",
    "year": 1974,
    "sourceOrigin": "https://cdn.yzzy30-play.com"
  },
  {
    "id": "tvnew-cfbeca6657a2a603",
    "title": {
      "zh": "热带情蛊",
      "en": "热带情蛊"
    },
    "posterUrl": "/tv/posters/direct-tvnew-cfbeca6657a2a603.webp",
    "year": 2026,
    "sourceOrigin": "https://cdn.yzzy30-play.com"
  },
  {
    "id": "nunu-202347424",
    "title": {
      "zh": "再无可失",
      "en": "Rien à Perdre"
    },
    "posterUrl": "/tv/posters/direct-nunu-202347424.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "sourceOrigin": "https://v11.ppqrrs.com"
  },
  {
    "id": "nunu-202321366",
    "title": {
      "zh": "科南",
      "en": "Conann"
    },
    "posterUrl": "/tv/posters/direct-nunu-202321366.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "奇幻",
        "en": "Fantasy"
      }
    ],
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "nunu-202378601",
    "title": {
      "zh": "法式火锅",
      "en": "La Passion de Dodin Bouffant"
    },
    "posterUrl": "/tv/posters/direct-nunu-202378601.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "爱情",
        "en": "Romance"
      },
      {
        "zh": "历史",
        "en": "History"
      }
    ],
    "sourceOrigin": "https://svip.feifei-play.com"
  },
  {
    "id": "nunu-202374686",
    "title": {
      "zh": "野蛮特工",
      "en": "Agent"
    },
    "posterUrl": "/tv/posters/direct-nunu-202374686.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "悬疑",
        "en": "Mystery"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      }
    ],
    "sourceOrigin": "https://v6.ppqrrs.com"
  },
  {
    "id": "nunu-202342867",
    "title": {
      "zh": "煽动者",
      "en": "Firebrand"
    },
    "posterUrl": "/tv/posters/direct-nunu-202342867.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "历史",
        "en": "History"
      }
    ],
    "sourceOrigin": "https://v11.ppqrrs.com"
  },
  {
    "id": "nunu-202374045",
    "title": {
      "zh": "再见，朱莉娅",
      "en": "وداعا جوليا"
    },
    "posterUrl": "/tv/posters/direct-nunu-202374045.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "sourceOrigin": "https://svip.feifei-play.com"
  },
  {
    "id": "nunu-20237406",
    "title": {
      "zh": "海豚",
      "en": "돌핀"
    },
    "posterUrl": "/tv/posters/direct-nunu-20237406.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "sourceOrigin": "https://v10.ppqrrs.com"
  },
  {
    "id": "nunu-202391488",
    "title": {
      "zh": "尤里卡",
      "en": "Eureka"
    },
    "posterUrl": "/tv/posters/direct-nunu-202391488.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "sourceOrigin": "https://v12.ppqrrs.com"
  },
  {
    "id": "nunu-202367665",
    "title": {
      "zh": "寂静计划",
      "en": "탈출: 프로젝트 사일런스"
    },
    "posterUrl": "/tv/posters/direct-nunu-202367665.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "灾难",
        "en": "Disaster"
      }
    ],
    "sourceOrigin": "https://svip.feifei-play.com"
  },
  {
    "id": "nunu-202357581",
    "title": {
      "zh": "文森特必须死",
      "en": "Vincent doit mourir"
    },
    "posterUrl": "/tv/posters/direct-nunu-202357581.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "奇幻",
        "en": "Fantasy"
      }
    ],
    "sourceOrigin": "https://v12.ppqrrs.com"
  },
  {
    "id": "nunu-202352566",
    "title": {
      "zh": "大桥小乔",
      "en": "大桥小乔"
    },
    "posterUrl": "/tv/posters/direct-nunu-202352566.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "sourceOrigin": "https://v6.ppqrrs.com"
  },
  {
    "id": "nunu-202331609",
    "title": {
      "zh": "暴雪",
      "en": "폭설"
    },
    "posterUrl": "/tv/posters/direct-nunu-202331609.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "爱情",
        "en": "Romance"
      }
    ],
    "sourceOrigin": "https://svip.feifei-play.com"
  },
  {
    "id": "nunu-202383639",
    "title": {
      "zh": "他朝那边走了",
      "en": "He Went That Way"
    },
    "posterUrl": "/tv/posters/direct-nunu-202383639.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "犯罪",
        "en": "Crime"
      }
    ],
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "nunu-202384220",
    "title": {
      "zh": "綠金龜模仿犯",
      "en": "綠金龜模仿犯"
    },
    "posterUrl": "/tv/posters/direct-nunu-202384220.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "sourceOrigin": "https://v.lzcdn27.com"
  },
  {
    "id": "nunu-202386107",
    "title": {
      "zh": "蛇气",
      "en": "Hadí plyn"
    },
    "posterUrl": "/tv/posters/direct-nunu-202386107.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "sourceOrigin": "https://v3.ppqrrs.com"
  },
  {
    "id": "nunu-202329313",
    "title": {
      "zh": "夹缝中活着，小春",
      "en": "夹缝中活着，小春"
    },
    "posterUrl": "/tv/posters/direct-nunu-202329313.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "爱情",
        "en": "Romance"
      }
    ],
    "sourceOrigin": "https://vod.feifei-kan.com"
  },
  {
    "id": "nunu-202384708",
    "title": {
      "zh": "658公里、阳子的旅途",
      "en": "658公里、阳子的旅途"
    },
    "posterUrl": "/tv/posters/direct-nunu-202384708.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "sourceOrigin": "https://v3.ppqrrs.com"
  },
  {
    "id": "nunu-202370265",
    "title": {
      "zh": "金色茧房",
      "en": "Bên Trong Vỏ Kén Vàng"
    },
    "posterUrl": "/tv/posters/direct-nunu-202370265.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "sourceOrigin": "https://vip.ffzy-online1.com"
  },
  {
    "id": "nunu-20234100",
    "title": {
      "zh": "狮女",
      "en": "Lion-Girl"
    },
    "posterUrl": "/tv/posters/direct-nunu-20234100.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "科幻",
        "en": "Sci-Fi"
      }
    ],
    "sourceOrigin": "https://v10.ppqrrs.com"
  },
  {
    "id": "nunu-202337724",
    "title": {
      "zh": "黑鸟黑鸟黑莓",
      "en": "შაშვი შაშვი მაყვალი"
    },
    "posterUrl": "/tv/posters/direct-nunu-202337724.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "sourceOrigin": "https://v5.ppqrrs.com"
  },
  {
    "id": "nunu-202361783",
    "title": {
      "zh": "骑警",
      "en": "One Ranger"
    },
    "posterUrl": "/tv/posters/direct-nunu-202361783.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      }
    ],
    "sourceOrigin": "https://vip.ffzy-online1.com"
  },
  {
    "id": "nunu-202392318",
    "title": {
      "zh": "魔女の香水",
      "en": "魔女の香水"
    },
    "posterUrl": "/tv/posters/direct-nunu-202392318.webp",
    "year": 2023,
    "sourceOrigin": "https://v6.ppqrrs.com"
  },
  {
    "id": "nunu-202322035",
    "title": {
      "zh": "春风物语",
      "en": "春风物语"
    },
    "posterUrl": "/tv/posters/direct-nunu-202322035.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "sourceOrigin": "https://vod.feifei-kan.com"
  },
  {
    "id": "nunu-202375192",
    "title": {
      "zh": "谋杀学教授",
      "en": "My Professor’s Guide To Murder"
    },
    "posterUrl": "/tv/posters/direct-nunu-202375192.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "惊悚",
        "en": "Thriller"
      }
    ],
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "nunu-202337753",
    "title": {
      "zh": "野兽们的战争",
      "en": "더 와일드: 야수들의 전쟁"
    },
    "posterUrl": "/tv/posters/direct-nunu-202337753.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "犯罪",
        "en": "Crime"
      }
    ],
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "nunu-202113556",
    "title": {
      "zh": "12日",
      "en": "12日"
    },
    "posterUrl": "/tv/posters/direct-nunu-202113556.webp",
    "year": 2021,
    "genres": [
      {
        "zh": "爱情",
        "en": "Romance"
      }
    ],
    "sourceOrigin": "https://vip.ffzy-online1.com"
  },
  {
    "id": "nunu-202373229",
    "title": {
      "zh": "家庭合影",
      "en": "Family Portrait"
    },
    "posterUrl": "/tv/posters/direct-nunu-202373229.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "nunu-202359338",
    "title": {
      "zh": "曼谷风云",
      "en": "曼谷风云"
    },
    "posterUrl": "/tv/posters/direct-nunu-202359338.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "动作",
        "en": "Action"
      }
    ],
    "sourceOrigin": "https://v3.ppqrrs.com"
  },
  {
    "id": "nunu-20236449",
    "title": {
      "zh": "老师！是裂口女！",
      "en": "老师！是裂口女！"
    },
    "posterUrl": "/tv/posters/direct-nunu-20236449.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "sourceOrigin": "https://vod.feifei-kan.com"
  },
  {
    "id": "nunu-202369415",
    "title": {
      "zh": "暗网：谋杀案",
      "en": "The Deep Web: Murdershow"
    },
    "posterUrl": "/tv/posters/direct-nunu-202369415.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "sourceOrigin": "https://v.lzcdn31.com"
  },
  {
    "id": "nunu-202393493",
    "title": {
      "zh": "邪恶不存在",
      "en": "邪恶不存在"
    },
    "posterUrl": "/tv/posters/direct-nunu-202393493.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "sourceOrigin": "https://vod.feifei-kan.com"
  },
  {
    "id": "nunu-202310083",
    "title": {
      "zh": "集体追杀",
      "en": "The Collective"
    },
    "posterUrl": "/tv/posters/direct-nunu-202310083.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      }
    ],
    "sourceOrigin": "https://v6.ppqrrs.com"
  },
  {
    "id": "nunu-202369334",
    "title": {
      "zh": "混凝土乌托邦",
      "en": "콘크리트 유토피아"
    },
    "posterUrl": "/tv/posters/direct-nunu-202369334.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "科幻",
        "en": "Sci-Fi"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      }
    ],
    "sourceOrigin": "https://v4.ppqrrs.com"
  },
  {
    "id": "nunu-202345606",
    "title": {
      "zh": "金砖香",
      "en": "CASH"
    },
    "posterUrl": "/tv/posters/direct-nunu-202345606.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "喜剧",
        "en": "Comedy"
      }
    ],
    "sourceOrigin": "https://lzcdnv35.com"
  },
  {
    "id": "nunu-202371123",
    "title": {
      "zh": "溟溟",
      "en": "溟溟"
    },
    "posterUrl": "/tv/posters/direct-nunu-202371123.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "奇幻",
        "en": "Fantasy"
      }
    ],
    "sourceOrigin": "https://v2.ppqrrs.com"
  },
  {
    "id": "nunu-202391839",
    "title": {
      "zh": "我本少年",
      "en": "我本少年"
    },
    "posterUrl": "/tv/posters/direct-nunu-202391839.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "sourceOrigin": "https://v5.ppqrrs.com"
  },
  {
    "id": "nunu-20235410",
    "title": {
      "zh": "永生人",
      "en": "영생인"
    },
    "posterUrl": "/tv/posters/direct-nunu-20235410.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "sourceOrigin": "https://v.lfthirtytwo.com"
  },
  {
    "id": "nunu-202378808",
    "title": {
      "zh": "柔板",
      "en": "Adagio"
    },
    "posterUrl": "/tv/posters/direct-nunu-202378808.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "犯罪",
        "en": "Crime"
      }
    ],
    "sourceOrigin": "https://vod.feifei-kan.com"
  },
  {
    "id": "nunu-202370349",
    "title": {
      "zh": "孤注一掷",
      "en": "孤注一掷"
    },
    "posterUrl": "/tv/posters/direct-nunu-202370349.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "犯罪",
        "en": "Crime"
      }
    ],
    "sourceOrigin": "https://vip.ffzy-online1.com"
  },
  {
    "id": "nunu-202353091",
    "title": {
      "zh": "猫头鹰市中心",
      "en": "Downtown Owl"
    },
    "posterUrl": "/tv/posters/direct-nunu-202353091.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "sourceOrigin": "https://v4.ppqrrs.com"
  },
  {
    "id": "nunu-202374899",
    "title": {
      "zh": "奶油色的梦",
      "en": "イエローマーガリン"
    },
    "posterUrl": "/tv/posters/direct-nunu-202374899.webp",
    "year": 2023,
    "sourceOrigin": "https://v.lfthirtytwo.com"
  },
  {
    "id": "nunu-202362138",
    "title": {
      "zh": "大烟山之恋：国家公园浪漫史",
      "en": "Love in the Great Smoky Mountains: A National Park Romance"
    },
    "posterUrl": "/tv/posters/direct-nunu-202362138.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "爱情",
        "en": "Romance"
      }
    ],
    "sourceOrigin": "https://v5.ppqrrs.com"
  },
  {
    "id": "nunu-202384271",
    "title": {
      "zh": "中国女孩",
      "en": "Chinas"
    },
    "posterUrl": "/tv/posters/direct-nunu-202384271.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "sourceOrigin": "https://v5.ppqrrs.com"
  },
  {
    "id": "nunu-202331471",
    "title": {
      "zh": "魔鬼名校",
      "en": "หม่อม"
    },
    "posterUrl": "/tv/posters/direct-nunu-202331471.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "sourceOrigin": "https://v4.ppqrrs.com"
  },
  {
    "id": "nunu-202340201",
    "title": {
      "zh": "夏日无限综合症",
      "en": "Le syndrome de l'été sans fin"
    },
    "posterUrl": "/tv/posters/direct-nunu-202340201.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      }
    ],
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "nunu-202439941",
    "title": {
      "zh": "温泉鲨",
      "en": "温泉鲨"
    },
    "posterUrl": "/tv/posters/direct-nunu-202439941.webp",
    "year": 2024,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "动作",
        "en": "Action"
      }
    ],
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "nunu-202421742",
    "title": {
      "zh": "马特和玛拉",
      "en": "Matt and Mara"
    },
    "posterUrl": "/tv/posters/direct-nunu-202421742.webp",
    "year": 2024,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "nunu-202470061",
    "title": {
      "zh": "日落之前",
      "en": "Before Dawn"
    },
    "posterUrl": "/tv/posters/direct-nunu-202470061.webp",
    "year": 2024,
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
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "nunu-202482016",
    "title": {
      "zh": "战魂终回",
      "en": "Sunray: Fallen Soldier"
    },
    "posterUrl": "/tv/posters/direct-nunu-202482016.webp",
    "year": 2024,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      }
    ],
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "nunu-202597028",
    "title": {
      "zh": "田园诗",
      "en": "De idylle"
    },
    "posterUrl": "/tv/posters/direct-nunu-202597028.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "喜剧",
        "en": "Comedy"
      }
    ],
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "nunu-202590411",
    "title": {
      "zh": "蝉",
      "en": "Zikaden"
    },
    "posterUrl": "/tv/posters/direct-nunu-202590411.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "nunu-202587394",
    "title": {
      "zh": "3670",
      "en": "3670"
    },
    "posterUrl": "/tv/posters/direct-nunu-202587394.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "nunu-202529877",
    "title": {
      "zh": "血路姐弟",
      "en": "Ikatan Darah"
    },
    "posterUrl": "/tv/posters/direct-nunu-202529877.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "犯罪",
        "en": "Crime"
      }
    ],
    "sourceOrigin": "https://v.fengbao10.com"
  },
  {
    "id": "nunu-202526799",
    "title": {
      "zh": "时装",
      "en": "Couture"
    },
    "posterUrl": "/tv/posters/direct-nunu-202526799.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "sourceOrigin": "https://v.fengbao10.com"
  },
  {
    "id": "nunu-202515048",
    "title": {
      "zh": "失明",
      "en": "失明"
    },
    "posterUrl": "/tv/posters/direct-nunu-202515048.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "爱情",
        "en": "Romance"
      }
    ],
    "sourceOrigin": "https://v.fengbao10.com"
  },
  {
    "id": "nunu-202596581",
    "title": {
      "zh": "家有二爸",
      "en": "Stella gemella"
    },
    "posterUrl": "/tv/posters/direct-nunu-202596581.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      }
    ],
    "sourceOrigin": "https://v.lfthirtytwo.com"
  },
  {
    "id": "nunu-202514421",
    "title": {
      "zh": "以鹰之名",
      "en": "H Is For Hawk"
    },
    "posterUrl": "/tv/posters/direct-nunu-202514421.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "sourceOrigin": "https://v.fengbao10.com"
  },
  {
    "id": "nunu-202564111",
    "title": {
      "zh": "\"湾区升明月\"2025大湾区电影音乐晚会",
      "en": "\"湾区升明月\"2025大湾区电影音乐晚会"
    },
    "posterUrl": "/tv/posters/direct-nunu-202564111.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "音乐",
        "en": "Music"
      }
    ],
    "sourceOrigin": "https://vip.ffzy-online1.com"
  },
  {
    "id": "nunu-202442846",
    "title": {
      "zh": "伊甸",
      "en": "Eden"
    },
    "posterUrl": "/tv/posters/direct-nunu-202442846.webp",
    "year": 2024,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "历史",
        "en": "History"
      },
      {
        "zh": "冒险",
        "en": "Adventure"
      }
    ],
    "sourceOrigin": "https://v.fengbao10.com"
  },
  {
    "id": "nunu-202500497",
    "title": {
      "zh": "绅士之风",
      "en": "The Gentleman"
    },
    "posterUrl": "/tv/posters/direct-nunu-202500497.webp",
    "year": 2025,
    "sourceOrigin": "https://lzcdnv35.com"
  },
  {
    "id": "nunu-202657429",
    "title": {
      "zh": "不能错过的只有你2",
      "en": "不能错过的只有你2"
    },
    "posterUrl": "/tv/posters/direct-nunu-202657429.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "爱情",
        "en": "Romance"
      }
    ],
    "sourceOrigin": "https://vip.ffzy-play9.com"
  },
  {
    "id": "nunu-202620959",
    "title": {
      "zh": "错过了，遗憾吗？",
      "en": "错过了，遗憾吗？"
    },
    "posterUrl": "/tv/posters/direct-nunu-202620959.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "爱情",
        "en": "Romance"
      }
    ],
    "sourceOrigin": "https://vip.ffzy-play9.com"
  },
  {
    "id": "nunu-202536866",
    "title": {
      "zh": "混凝土市场",
      "en": "콘크리트 마켓"
    },
    "posterUrl": "/tv/posters/direct-nunu-202536866.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      }
    ],
    "sourceOrigin": "https://vip.ffzy-play9.com"
  },
  {
    "id": "nunu-202676132",
    "title": {
      "zh": "尼娜与萝扎",
      "en": "Nina Roza"
    },
    "posterUrl": "/tv/posters/direct-nunu-202676132.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "sourceOrigin": "https://fengbao13.com"
  },
  {
    "id": "nunu-202672814",
    "title": {
      "zh": "岛外来客",
      "en": "The Incomer"
    },
    "posterUrl": "/tv/posters/direct-nunu-202672814.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "奇幻",
        "en": "Fantasy"
      }
    ],
    "sourceOrigin": "https://fengbao13.com"
  },
  {
    "id": "nunu-20257994",
    "title": {
      "zh": "惊天魔盗团3",
      "en": "Now You See Me: Now You Don't"
    },
    "posterUrl": "/tv/posters/direct-nunu-20257994.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "犯罪",
        "en": "Crime"
      }
    ],
    "sourceOrigin": "https://vip.ffzy-online1.com"
  },
  {
    "id": "nunu-202599678",
    "title": {
      "zh": "团圆必胜",
      "en": "团圆必胜"
    },
    "posterUrl": "/tv/posters/direct-nunu-202599678.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      }
    ],
    "sourceOrigin": "https://fengbao13.com"
  },
  {
    "id": "nunu-202567272",
    "title": {
      "zh": "日掛中天",
      "en": "日掛中天"
    },
    "posterUrl": "/tv/posters/direct-nunu-202567272.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "sourceOrigin": "https://vip.ffzy-online1.com"
  },
  {
    "id": "nunu-202566601",
    "title": {
      "zh": "厄运占卜",
      "en": "Harbinger"
    },
    "posterUrl": "/tv/posters/direct-nunu-202566601.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "sourceOrigin": "https://fengbao13.com"
  },
  {
    "id": "nunu-202490252",
    "title": {
      "zh": "好孩子",
      "en": "Good One"
    },
    "posterUrl": "/tv/posters/direct-nunu-202490252.webp",
    "year": 2024,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "nunu-202494414",
    "title": {
      "zh": "空气",
      "en": "Aire, Just Breathe"
    },
    "posterUrl": "/tv/posters/direct-nunu-202494414.webp",
    "year": 2024,
    "genres": [
      {
        "zh": "爱情",
        "en": "Romance"
      },
      {
        "zh": "科幻",
        "en": "Sci-Fi"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      }
    ],
    "tags": [
      {
        "zh": "西班牙",
        "en": "Spain"
      }
    ],
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "nunu-202492882",
    "title": {
      "zh": "博莱罗",
      "en": "Boléro"
    },
    "posterUrl": "/tv/posters/direct-nunu-202492882.webp",
    "year": 2024,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "音乐",
        "en": "Music"
      },
      {
        "zh": "传记",
        "en": "Biography"
      }
    ],
    "tags": [
      {
        "zh": "法国",
        "en": "France"
      },
      {
        "zh": "比利时",
        "en": "Belgium"
      }
    ],
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "nunu-202593197",
    "title": {
      "zh": "把哥哥变成可以携带的尺寸",
      "en": "把哥哥变成可以携带的尺寸"
    },
    "posterUrl": "/tv/posters/direct-nunu-202593197.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "喜剧",
        "en": "Comedy"
      }
    ],
    "tags": [
      {
        "zh": "日本",
        "en": "Japan"
      }
    ],
    "sourceOrigin": "https://bfikuncdn.com"
  },
  {
    "id": "nunu-202589729",
    "title": {
      "zh": "影星杰·凯利",
      "en": "Jay Kelly"
    },
    "posterUrl": "/tv/posters/direct-nunu-202589729.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "喜剧",
        "en": "Comedy"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      },
      {
        "zh": "英国",
        "en": "United Kingdom"
      },
      {
        "zh": "意大利",
        "en": "Italy"
      }
    ],
    "sourceOrigin": "https://bfikuncdn.com"
  },
  {
    "id": "nunu-202500020",
    "title": {
      "zh": "生还",
      "en": "生还"
    },
    "posterUrl": "/tv/posters/direct-nunu-202500020.webp",
    "year": 2025,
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
    "sourceOrigin": "https://bfikuncdn.com"
  },
  {
    "id": "nunu-202483920",
    "title": {
      "zh": "赎梦",
      "en": "赎梦"
    },
    "posterUrl": "/tv/posters/direct-nunu-202483920.webp",
    "year": 2024,
    "genres": [
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "恐怖",
        "en": "Horror"
      },
      {
        "zh": "犯罪",
        "en": "Crime"
      }
    ],
    "sourceOrigin": "https://bfikuncdn.com"
  },
  {
    "id": "nunu-202652260",
    "title": {
      "zh": "碟仙怪谈",
      "en": "碟仙怪谈"
    },
    "posterUrl": "/tv/posters/direct-nunu-202652260.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "悬疑",
        "en": "Mystery"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      }
    ],
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "nunu-202672488",
    "title": {
      "zh": "哀牢山",
      "en": "哀牢山"
    },
    "posterUrl": "/tv/posters/direct-nunu-202672488.webp",
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "nunu-202651430",
    "title": {
      "zh": "救赎",
      "en": "Kurtuluş"
    },
    "posterUrl": "/tv/posters/direct-nunu-202651430.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "tags": [
      {
        "zh": "土耳其",
        "en": "Türkiye"
      },
      {
        "zh": "法国",
        "en": "France"
      },
      {
        "zh": "荷兰",
        "en": "Netherlands"
      },
      {
        "zh": "瑞典",
        "en": "Sweden"
      }
    ],
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "nunu-202651366",
    "title": {
      "zh": "懦夫",
      "en": "Coward"
    },
    "posterUrl": "/tv/posters/direct-nunu-202651366.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "同性",
        "en": "LGBTQ"
      },
      {
        "zh": "战争",
        "en": "War"
      }
    ],
    "tags": [
      {
        "zh": "比利时",
        "en": "Belgium"
      },
      {
        "zh": "法国",
        "en": "France"
      },
      {
        "zh": "荷兰",
        "en": "Netherlands"
      }
    ],
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "nunu-202671693",
    "title": {
      "zh": "我当你兄弟",
      "en": "Mike & Nick & Nick & Alice"
    },
    "posterUrl": "/tv/posters/direct-nunu-202671693.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "犯罪",
        "en": "Crime"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "nunu-202649422",
    "title": {
      "zh": "逃出布迪秀",
      "en": "Buddy"
    },
    "posterUrl": "/tv/posters/direct-nunu-202649422.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "恐怖",
        "en": "Horror"
      },
      {
        "zh": "奇幻",
        "en": "Fantasy"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "nunu-202649239",
    "title": {
      "zh": "牢笼鬼魂",
      "en": "Ghost in the Cell"
    },
    "posterUrl": "/tv/posters/direct-nunu-202649239.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "tags": [
      {
        "zh": "印度尼西亚",
        "en": "Indonesia"
      },
      {
        "zh": "韩国",
        "en": "South Korea"
      }
    ],
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "nunu-202668214",
    "title": {
      "zh": "重返寂静岭",
      "en": "Return to Silent Hill"
    },
    "posterUrl": "/tv/posters/direct-nunu-202668214.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "悬疑",
        "en": "Mystery"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "tags": [
      {
        "zh": "法国",
        "en": "France"
      },
      {
        "zh": "美国",
        "en": "United States"
      },
      {
        "zh": "英国",
        "en": "United Kingdom"
      },
      {
        "zh": "德国",
        "en": "Germany"
      },
      {
        "zh": "日本",
        "en": "Japan"
      }
    ],
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "nunu-202648761",
    "title": {
      "zh": "菲律宾女孩",
      "en": "Filipiñana"
    },
    "posterUrl": "/tv/posters/direct-nunu-202648761.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "tags": [
      {
        "zh": "菲律宾",
        "en": "Philippines"
      },
      {
        "zh": "新加坡",
        "en": "Singapore"
      },
      {
        "zh": "英国",
        "en": "United Kingdom"
      },
      {
        "zh": "荷兰",
        "en": "Netherlands"
      },
      {
        "zh": "法国",
        "en": "France"
      }
    ],
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "nunu-202646350",
    "title": {
      "zh": "开棺2：恶魔附身",
      "en": "Quỷ Nhập Tràng 2"
    },
    "posterUrl": "/tv/posters/direct-nunu-202646350.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "tags": [
      {
        "zh": "越南",
        "en": "Vietnam"
      }
    ],
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "nunu-202645877",
    "title": {
      "zh": "苍蝇",
      "en": "苍蝇"
    },
    "posterUrl": "/tv/posters/direct-nunu-202645877.webp",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "nunu-202645820",
    "title": {
      "zh": "战邮1942",
      "en": "战邮1942"
    },
    "posterUrl": "/tv/posters/direct-nunu-202645820.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "战争",
        "en": "War"
      }
    ],
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "nunu-202666132",
    "title": {
      "zh": "猎局反转",
      "en": "Misdirection"
    },
    "posterUrl": "/tv/posters/direct-nunu-202666132.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "惊悚",
        "en": "Thriller"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "nunu-20264521",
    "title": {
      "zh": "致命潮汐",
      "en": "致命潮汐"
    },
    "posterUrl": "/tv/posters/direct-nunu-20264521.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "犯罪",
        "en": "Crime"
      }
    ],
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "nunu-20266540",
    "title": {
      "zh": "再一英里",
      "en": "再一英里"
    },
    "posterUrl": "/tv/posters/direct-nunu-20266540.webp",
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "nunu-202644240",
    "title": {
      "zh": "未来",
      "en": "未来"
    },
    "posterUrl": "/tv/posters/direct-nunu-202644240.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "tags": [
      {
        "zh": "日本",
        "en": "Japan"
      }
    ],
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "nunu-20266532",
    "title": {
      "zh": "一英里",
      "en": "One Mile: Chapter One"
    },
    "posterUrl": "/tv/posters/direct-nunu-20266532.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "nunu-20264251",
    "title": {
      "zh": "激情邀约",
      "en": "The Invite"
    },
    "posterUrl": "/tv/posters/direct-nunu-20264251.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "爱情",
        "en": "Romance"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "nunu-202663484",
    "title": {
      "zh": "杰夫·罗斯：带蕉上路",
      "en": "Jeff Ross: Take A Banana For The Ride"
    },
    "posterUrl": "/tv/posters/direct-nunu-202663484.webp",
    "year": 2026,
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "nunu-202639841",
    "title": {
      "zh": "野兽赛跑",
      "en": "野兽赛跑"
    },
    "posterUrl": "/tv/posters/direct-nunu-202639841.webp",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "nunu-202662283",
    "title": {
      "zh": "村民总动员",
      "en": "Podlasie"
    },
    "posterUrl": "/tv/posters/direct-nunu-202662283.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "tags": [
      {
        "zh": "波兰",
        "en": "Poland"
      }
    ],
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "nunu-202637785",
    "title": {
      "zh": "门牙",
      "en": "门牙"
    },
    "posterUrl": "/tv/posters/direct-nunu-202637785.webp",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "nunu-202636900",
    "title": {
      "zh": "炎上",
      "en": "炎上"
    },
    "posterUrl": "/tv/posters/direct-nunu-202636900.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "tags": [
      {
        "zh": "日本",
        "en": "Japan"
      }
    ],
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "nunu-202636750",
    "title": {
      "zh": "坂本日常 真人版",
      "en": "坂本日常 真人版"
    },
    "posterUrl": "/tv/posters/direct-nunu-202636750.webp",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "nunu-202659678",
    "title": {
      "zh": "国家韦恩：念旧",
      "en": "Kountry Wayne: Nostalgia"
    },
    "posterUrl": "/tv/posters/direct-nunu-202659678.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "nunu-202630670",
    "title": {
      "zh": "欲海暗涌",
      "en": "Deseo"
    },
    "posterUrl": "/tv/posters/direct-nunu-202630670.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      }
    ],
    "tags": [
      {
        "zh": "墨西哥",
        "en": "Mexico"
      },
      {
        "zh": "西班牙",
        "en": "Spain"
      }
    ],
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "nunu-202629838",
    "title": {
      "zh": "小春，屁股摇起来！",
      "en": "Ha-Chan, Shake Your Booty!"
    },
    "posterUrl": "/tv/posters/direct-nunu-202629838.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "爱情",
        "en": "Romance"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "nunu-202629295",
    "title": {
      "zh": "90米",
      "en": "90メートル"
    },
    "posterUrl": "/tv/posters/direct-nunu-202629295.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "家庭",
        "en": "Family"
      }
    ],
    "tags": [
      {
        "zh": "日本",
        "en": "Japan"
      }
    ],
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "nunu-202626612",
    "title": {
      "zh": "道格拉斯爵士的陨落",
      "en": "The Fall of Sir Douglas Weatherford"
    },
    "posterUrl": "/tv/posters/direct-nunu-202626612.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "tags": [
      {
        "zh": "英国",
        "en": "United Kingdom"
      }
    ],
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "nunu-202635909",
    "title": {
      "zh": "我，许可",
      "en": "我，许可"
    },
    "posterUrl": "/tv/posters/direct-nunu-202635909.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "喜剧",
        "en": "Comedy"
      }
    ],
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "nunu-202619817",
    "title": {
      "zh": "眨眼之间",
      "en": "In the Blink of an Eye"
    },
    "posterUrl": "/tv/posters/direct-nunu-202619817.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "科幻",
        "en": "Sci-Fi"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "nunu-202616671",
    "title": {
      "zh": "歌手们",
      "en": "The Singers"
    },
    "posterUrl": "/tv/posters/direct-nunu-202616671.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "短片",
        "en": "Short"
      },
      {
        "zh": "音乐",
        "en": "Music"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "nunu-202615262",
    "title": {
      "zh": "擂台兄弟",
      "en": "Chatha Pacha: The Ring of Rowdies"
    },
    "posterUrl": "/tv/posters/direct-nunu-202615262.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "运动",
        "en": "Sports"
      }
    ],
    "tags": [
      {
        "zh": "印度",
        "en": "India"
      }
    ],
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "nunu-202551214",
    "title": {
      "zh": "阿凡达：火与烬",
      "en": "Avatar: Fire and Ash"
    },
    "posterUrl": "/tv/posters/direct-nunu-202551214.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "科幻",
        "en": "Sci-Fi"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "奇幻",
        "en": "Fantasy"
      },
      {
        "zh": "冒险",
        "en": "Adventure"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "nunu-202599648",
    "title": {
      "zh": "临时决斗",
      "en": "临时决斗"
    },
    "posterUrl": "/tv/posters/direct-nunu-202599648.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "动作",
        "en": "Action"
      }
    ],
    "sourceOrigin": "https://bfikuncdn.com"
  },
  {
    "id": "nunu-202599187",
    "title": {
      "zh": "隐武者：大破青龙会",
      "en": "隐武者：大破青龙会"
    },
    "posterUrl": "/tv/posters/direct-nunu-202599187.webp",
    "sourceOrigin": "https://bfikuncdn.com"
  },
  {
    "id": "nunu-202598091",
    "title": {
      "zh": "决战机关城",
      "en": "决战机关城"
    },
    "posterUrl": "/tv/posters/direct-nunu-202598091.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "奇幻",
        "en": "Fantasy"
      },
      {
        "zh": "冒险",
        "en": "Adventure"
      }
    ],
    "sourceOrigin": "https://bfikuncdn.com"
  },
  {
    "id": "nunu-202594280",
    "title": {
      "zh": "星外来客",
      "en": "Xeno"
    },
    "posterUrl": "/tv/posters/direct-nunu-202594280.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "科幻",
        "en": "Sci-Fi"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://bfikuncdn.com"
  },
  {
    "id": "nunu-202593195",
    "title": {
      "zh": "明明不是我！",
      "en": "明明不是我！"
    },
    "posterUrl": "/tv/posters/direct-nunu-202593195.webp",
    "sourceOrigin": "https://bfikuncdn.com"
  },
  {
    "id": "nunu-202592864",
    "title": {
      "zh": "春",
      "en": "春"
    },
    "posterUrl": "/tv/posters/direct-nunu-202592864.webp",
    "sourceOrigin": "https://bfikuncdn.com"
  },
  {
    "id": "nunu-202592684",
    "title": {
      "zh": "微笑的山谷",
      "en": "La valle dei sorrisi"
    },
    "posterUrl": "/tv/posters/direct-nunu-202592684.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "tags": [
      {
        "zh": "意大利",
        "en": "Italy"
      }
    ],
    "sourceOrigin": "https://bfikuncdn.com"
  },
  {
    "id": "nunu-202592360",
    "title": {
      "zh": "游向我心",
      "en": "Limpia"
    },
    "posterUrl": "/tv/posters/direct-nunu-202592360.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "tags": [
      {
        "zh": "智利",
        "en": "Chile"
      }
    ],
    "sourceOrigin": "https://bfikuncdn.com"
  },
  {
    "id": "nunu-202592139",
    "title": {
      "zh": "急转直下",
      "en": "Stolen Girl"
    },
    "posterUrl": "/tv/posters/direct-nunu-202592139.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "冒险",
        "en": "Adventure"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      },
      {
        "zh": "意大利",
        "en": "Italy"
      }
    ],
    "sourceOrigin": "https://bfikuncdn.com"
  },
  {
    "id": "nunu-202591880",
    "title": {
      "zh": "他",
      "en": "Him"
    },
    "posterUrl": "/tv/posters/direct-nunu-202591880.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "恐怖",
        "en": "Horror"
      },
      {
        "zh": "运动",
        "en": "Sports"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://bfikuncdn.com"
  },
  {
    "id": "nunu-202589878",
    "title": {
      "zh": "幽灵学校",
      "en": "Ghost School"
    },
    "posterUrl": "/tv/posters/direct-nunu-202589878.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "tags": [
      {
        "zh": "德国",
        "en": "Germany"
      }
    ],
    "sourceOrigin": "https://bfikuncdn.com"
  },
  {
    "id": "nunu-202599744",
    "title": {
      "zh": "志愿军：浴血和平",
      "en": "志愿军：浴血和平"
    },
    "posterUrl": "/tv/posters/direct-nunu-202599744.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "历史",
        "en": "History"
      },
      {
        "zh": "战争",
        "en": "War"
      }
    ],
    "sourceOrigin": "https://v14.rstu6.com"
  },
  {
    "id": "nunu-202595906",
    "title": {
      "zh": "无可奈何",
      "en": "어쩔수가없다"
    },
    "posterUrl": "/tv/posters/direct-nunu-202595906.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "犯罪",
        "en": "Crime"
      }
    ],
    "tags": [
      {
        "zh": "韩国",
        "en": "South Korea"
      }
    ],
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "nunu-202577077",
    "title": {
      "zh": "瞭望塔惊魂",
      "en": "Lookout"
    },
    "posterUrl": "/tv/posters/direct-nunu-202577077.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "科幻",
        "en": "Sci-Fi"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://v14.rstu6.com"
  },
  {
    "id": "nunu-202593024",
    "title": {
      "zh": "新世界1：赞德拉",
      "en": "Lokah Chapter One: Chandra"
    },
    "posterUrl": "/tv/posters/direct-nunu-202593024.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "奇幻",
        "en": "Fantasy"
      }
    ],
    "tags": [
      {
        "zh": "印度",
        "en": "India"
      }
    ],
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "nunu-202589459",
    "title": {
      "zh": "克里斯蒂",
      "en": "Christy"
    },
    "posterUrl": "/tv/posters/direct-nunu-202589459.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "传记",
        "en": "Biography"
      },
      {
        "zh": "运动",
        "en": "Sports"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "nunu-202588731",
    "title": {
      "zh": "好孩子",
      "en": "好孩子"
    },
    "posterUrl": "/tv/posters/direct-nunu-202588731.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "同性",
        "en": "LGBTQ"
      }
    ],
    "tags": [
      {
        "zh": "新加坡",
        "en": "Singapore"
      }
    ],
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "nunu-202597638",
    "title": {
      "zh": "卡内洛· 阿尔瓦雷斯 vs 特伦斯·克劳福德",
      "en": "Canelo vs Crawford"
    },
    "posterUrl": "/tv/posters/direct-nunu-202597638.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "运动",
        "en": "Sports"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://v.lzcdn27.com"
  },
  {
    "id": "nunu-202596714",
    "title": {
      "zh": "法式恋人",
      "en": "French Lover"
    },
    "posterUrl": "/tv/posters/direct-nunu-202596714.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "爱情",
        "en": "Romance"
      }
    ],
    "tags": [
      {
        "zh": "法国",
        "en": "France"
      }
    ],
    "sourceOrigin": "https://v.lzcdn27.com"
  },
  {
    "id": "nunu-202592306",
    "title": {
      "zh": "地震：搞笑这一行",
      "en": "Earthquake: Joke Telling Business"
    },
    "posterUrl": "/tv/posters/direct-nunu-202592306.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://v.lzcdn27.com"
  },
  {
    "id": "nunu-202590265",
    "title": {
      "zh": "克里斯黛拉·阿朗索：上层阶级",
      "en": "Cristela Alonzo: Upper Classy"
    },
    "posterUrl": "/tv/posters/direct-nunu-202590265.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://v.lzcdn27.com"
  },
  {
    "id": "nunu-20258778",
    "title": {
      "zh": "克里斯托弗·尼森：真实美丽人生颂",
      "en": "Christopher - A Beautiful Real Life"
    },
    "posterUrl": "/tv/posters/direct-nunu-20258778.webp",
    "year": 2025,
    "tags": [
      {
        "zh": "丹麦",
        "en": "Denmark"
      }
    ],
    "sourceOrigin": "https://v.lzcdn27.com"
  },
  {
    "id": "nunu-202585716",
    "title": {
      "zh": "L2:裸",
      "en": "L: Lakad"
    },
    "posterUrl": "/tv/posters/direct-nunu-202585716.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "tags": [
      {
        "zh": "菲律宾",
        "en": "Philippines"
      }
    ],
    "sourceOrigin": "https://v.lzcdn27.com"
  },
  {
    "id": "nunu-20258487",
    "title": {
      "zh": "香巴拉故事",
      "en": "シャンバラストーリー"
    },
    "posterUrl": "/tv/posters/direct-nunu-20258487.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "tags": [
      {
        "zh": "日本",
        "en": "Japan"
      }
    ],
    "sourceOrigin": "https://v.lzcdn27.com"
  },
  {
    "id": "nunu-202574093",
    "title": {
      "zh": "寒鸦之冬",
      "en": "Winter of The Crow"
    },
    "posterUrl": "/tv/posters/direct-nunu-202574093.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      }
    ],
    "tags": [
      {
        "zh": "英国",
        "en": "United Kingdom"
      },
      {
        "zh": "波兰",
        "en": "Poland"
      }
    ],
    "sourceOrigin": "https://svip.feifei-play.com"
  },
  {
    "id": "nunu-202580418",
    "title": {
      "zh": "危墙",
      "en": "Kirot"
    },
    "posterUrl": "/tv/posters/direct-nunu-202580418.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "tags": [
      {
        "zh": "菲律宾",
        "en": "Philippines"
      }
    ],
    "sourceOrigin": "https://v.lzcdn27.com"
  },
  {
    "id": "nunu-202528753",
    "title": {
      "zh": "哈姆雷特",
      "en": "Hamlet"
    },
    "posterUrl": "/tv/posters/direct-nunu-202528753.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "tags": [
      {
        "zh": "英国",
        "en": "United Kingdom"
      }
    ],
    "sourceOrigin": "https://v.fengbao10.com"
  },
  {
    "id": "nunu-202557278",
    "title": {
      "zh": "契约新娘",
      "en": "Khế Ước Bán Dâu"
    },
    "posterUrl": "/tv/posters/direct-nunu-202557278.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "tags": [
      {
        "zh": "越南",
        "en": "Vietnam"
      }
    ],
    "sourceOrigin": "https://svip.feifei-play.com"
  },
  {
    "id": "nunu-202556765",
    "title": {
      "zh": "危情火山",
      "en": "Eldarnir"
    },
    "posterUrl": "/tv/posters/direct-nunu-202556765.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "惊悚",
        "en": "Thriller"
      }
    ],
    "tags": [
      {
        "zh": "冰岛",
        "en": "Iceland"
      }
    ],
    "sourceOrigin": "https://svip.feifei-play.com"
  },
  {
    "id": "nunu-202586488",
    "title": {
      "zh": "亲密关系",
      "en": "Affinity"
    },
    "posterUrl": "/tv/posters/direct-nunu-202586488.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "科幻",
        "en": "Sci-Fi"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://v.lzcdn31.com"
  },
  {
    "id": "nunu-20258784",
    "title": {
      "zh": "731",
      "en": "731"
    },
    "posterUrl": "/tv/posters/direct-nunu-20258784.webp",
    "year": 2025,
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
    "sourceOrigin": "https://v8.ppqrrs.com"
  },
  {
    "id": "nunu-20258646",
    "title": {
      "zh": "最后的死亡",
      "en": "Last to Die"
    },
    "posterUrl": "/tv/posters/direct-nunu-20258646.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://v8.ppqrrs.com"
  },
  {
    "id": "nunu-202593750",
    "title": {
      "zh": "血脉",
      "en": "Paradha"
    },
    "posterUrl": "/tv/posters/direct-nunu-202593750.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "tags": [
      {
        "zh": "印度",
        "en": "India"
      }
    ],
    "sourceOrigin": "https://v10.ppqrrs.com"
  },
  {
    "id": "nunu-202592851",
    "title": {
      "zh": "塞班",
      "en": "Saipan"
    },
    "posterUrl": "/tv/posters/direct-nunu-202592851.webp",
    "year": 2025,
    "tags": [
      {
        "zh": "爱尔兰",
        "en": "Ireland"
      },
      {
        "zh": "英国",
        "en": "United Kingdom"
      }
    ],
    "sourceOrigin": "https://v10.ppqrrs.com"
  },
  {
    "id": "nunu-202563067",
    "title": {
      "zh": "律界新手3",
      "en": "Jolly LLB 3"
    },
    "posterUrl": "/tv/posters/direct-nunu-202563067.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "动作",
        "en": "Action"
      }
    ],
    "tags": [
      {
        "zh": "印度",
        "en": "India"
      }
    ],
    "sourceOrigin": "https://v.lzcdn31.com"
  },
  {
    "id": "nunu-202562153",
    "title": {
      "zh": "疯狂的酒局",
      "en": "疯狂的酒局"
    },
    "posterUrl": "/tv/posters/direct-nunu-202562153.webp",
    "sourceOrigin": "https://v.lzcdn31.com"
  },
  {
    "id": "nunu-202555385",
    "title": {
      "zh": "克里斯托弗系列",
      "en": "The Christophers"
    },
    "posterUrl": "/tv/posters/direct-nunu-202555385.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "喜剧",
        "en": "Comedy"
      }
    ],
    "tags": [
      {
        "zh": "英国",
        "en": "United Kingdom"
      },
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://v.lzcdn31.com"
  },
  {
    "id": "nunu-202531858",
    "title": {
      "zh": "香草",
      "en": "Vainilla"
    },
    "posterUrl": "/tv/posters/direct-nunu-202531858.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "tags": [
      {
        "zh": "墨西哥",
        "en": "Mexico"
      }
    ],
    "sourceOrigin": "https://v.lzcdn27.com"
  },
  {
    "id": "nunu-202589352",
    "title": {
      "zh": "伦敦呼叫",
      "en": "London Calling"
    },
    "posterUrl": "/tv/posters/direct-nunu-202589352.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "动作",
        "en": "Action"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      },
      {
        "zh": "南非",
        "en": "South Africa"
      }
    ],
    "sourceOrigin": "https://v12.ppqrrs.com"
  },
  {
    "id": "nunu-202532141",
    "title": {
      "zh": "膝上时光",
      "en": "Pangku"
    },
    "posterUrl": "/tv/posters/direct-nunu-202532141.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "爱情",
        "en": "Romance"
      },
      {
        "zh": "家庭",
        "en": "Family"
      }
    ],
    "tags": [
      {
        "zh": "印度尼西亚",
        "en": "Indonesia"
      }
    ],
    "sourceOrigin": "https://svip.feifei-play.com"
  },
  {
    "id": "nunu-202569920",
    "title": {
      "zh": "狂暴对峙",
      "en": "Motor City"
    },
    "posterUrl": "/tv/posters/direct-nunu-202569920.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "悬疑",
        "en": "Mystery"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://vip.ffzy-plays.com"
  },
  {
    "id": "nunu-202587039",
    "title": {
      "zh": "奥莉佛是狗，（天哪！！）这家伙 电影版",
      "en": "奥莉佛是狗，（天哪！！）这家伙 电影版"
    },
    "posterUrl": "/tv/posters/direct-nunu-202587039.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "爱情",
        "en": "Romance"
      },
      {
        "zh": "奇幻",
        "en": "Fantasy"
      }
    ],
    "tags": [
      {
        "zh": "日本",
        "en": "Japan"
      }
    ],
    "sourceOrigin": "https://v.lfthirtytwo.com"
  },
  {
    "id": "nunu-202526788",
    "title": {
      "zh": "害群之马",
      "en": "Bad Apples"
    },
    "posterUrl": "/tv/posters/direct-nunu-202526788.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "悬疑",
        "en": "Mystery"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "犯罪",
        "en": "Crime"
      }
    ],
    "tags": [
      {
        "zh": "英国",
        "en": "United Kingdom"
      }
    ],
    "sourceOrigin": "https://v.lzcdn27.com"
  },
  {
    "id": "nunu-202520525",
    "title": {
      "zh": "等待",
      "en": "𝐓𝐚́𝐧-𝐭𝐡𝐚̄𝐢"
    },
    "posterUrl": "/tv/posters/direct-nunu-202520525.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "爱情",
        "en": "Romance"
      },
      {
        "zh": "历史",
        "en": "History"
      }
    ],
    "sourceOrigin": "https://v.lzcdn27.com"
  },
  {
    "id": "nunu-202570300",
    "title": {
      "zh": "好运",
      "en": "好运"
    },
    "posterUrl": "/tv/posters/direct-nunu-202570300.webp",
    "sourceOrigin": "https://v12.ppqrrs.com"
  },
  {
    "id": "nunu-202520284",
    "title": {
      "zh": "象州风云",
      "en": "象州风云"
    },
    "posterUrl": "/tv/posters/direct-nunu-202520284.webp",
    "year": 2025,
    "sourceOrigin": "https://v.lzcdn27.com"
  },
  {
    "id": "nunu-202587363",
    "title": {
      "zh": "贪种滋生",
      "en": "Breed of Greed"
    },
    "posterUrl": "/tv/posters/direct-nunu-202587363.webp",
    "year": 2025,
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://v2.ppqrrs.com"
  },
  {
    "id": "nunu-202520221",
    "title": {
      "zh": "终极护卫",
      "en": "终极护卫"
    },
    "posterUrl": "/tv/posters/direct-nunu-202520221.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "犯罪",
        "en": "Crime"
      }
    ],
    "sourceOrigin": "https://v.lzcdn27.com"
  },
  {
    "id": "nunu-202526613",
    "title": {
      "zh": "小鹿斑比：清算",
      "en": "Bambi: The Reckoning"
    },
    "posterUrl": "/tv/posters/direct-nunu-202526613.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "tags": [
      {
        "zh": "英国",
        "en": "United Kingdom"
      },
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://svip.feifei-play.com"
  },
  {
    "id": "nunu-20254121",
    "title": {
      "zh": "神探与鬼外婆",
      "en": "Kang Solah From Kang Mak X Nenek Gayung"
    },
    "posterUrl": "/tv/posters/direct-nunu-20254121.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "tags": [
      {
        "zh": "印度尼西亚",
        "en": "Indonesia"
      }
    ],
    "sourceOrigin": "https://v1.ppqrrs.com"
  },
  {
    "id": "nunu-202574050",
    "title": {
      "zh": "影子孩子",
      "en": "그림자 아이"
    },
    "posterUrl": "/tv/posters/direct-nunu-202574050.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "悬疑",
        "en": "Mystery"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "奇幻",
        "en": "Fantasy"
      }
    ],
    "tags": [
      {
        "zh": "韩国",
        "en": "South Korea"
      }
    ],
    "sourceOrigin": "https://v.lfthirtytwo.com"
  },
  {
    "id": "nunu-202551013",
    "title": {
      "zh": "强迫",
      "en": "Compulsion"
    },
    "posterUrl": "/tv/posters/direct-nunu-202551013.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      }
    ],
    "tags": [
      {
        "zh": "英国",
        "en": "United Kingdom"
      }
    ],
    "sourceOrigin": "https://v12.ppqrrs.com"
  },
  {
    "id": "nunu-202537982",
    "title": {
      "zh": "无界之环",
      "en": "Straight Circle"
    },
    "posterUrl": "/tv/posters/direct-nunu-202537982.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      }
    ],
    "tags": [
      {
        "zh": "英国",
        "en": "United Kingdom"
      }
    ],
    "sourceOrigin": "https://vip.ffzy-plays.com"
  },
  {
    "id": "nunu-202589663",
    "title": {
      "zh": "黑兔白兔",
      "en": "Харгӯши сиёҳ, харгӯши сафед"
    },
    "posterUrl": "/tv/posters/direct-nunu-202589663.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "悬疑",
        "en": "Mystery"
      }
    ],
    "sourceOrigin": "https://v6.ppqrrs.com"
  },
  {
    "id": "nunu-202546341",
    "title": {
      "zh": "恩典",
      "en": "La grazia"
    },
    "posterUrl": "/tv/posters/direct-nunu-202546341.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "tags": [
      {
        "zh": "意大利",
        "en": "Italy"
      }
    ],
    "sourceOrigin": "https://v2.ppqrrs.com"
  },
  {
    "id": "nunu-202521891",
    "title": {
      "zh": "袋鼠之家",
      "en": "Kangaroo"
    },
    "posterUrl": "/tv/posters/direct-nunu-202521891.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "家庭",
        "en": "Family"
      },
      {
        "zh": "传记",
        "en": "Biography"
      }
    ],
    "tags": [
      {
        "zh": "澳大利亚",
        "en": "Australia"
      }
    ],
    "sourceOrigin": "https://v7.ppqrrs.com"
  },
  {
    "id": "nunu-202517207",
    "title": {
      "zh": "停火",
      "en": "Madharasi"
    },
    "posterUrl": "/tv/posters/direct-nunu-202517207.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      }
    ],
    "tags": [
      {
        "zh": "印度",
        "en": "India"
      }
    ],
    "sourceOrigin": "https://v10.ppqrrs.com"
  },
  {
    "id": "nunu-202500503",
    "title": {
      "zh": "深潜双虎",
      "en": "Los Tigres"
    },
    "posterUrl": "/tv/posters/direct-nunu-202500503.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "犯罪",
        "en": "Crime"
      }
    ],
    "tags": [
      {
        "zh": "西班牙",
        "en": "Spain"
      },
      {
        "zh": "法国",
        "en": "France"
      }
    ],
    "sourceOrigin": "https://v8.ppqrrs.com"
  },
  {
    "id": "nunu-202512168",
    "title": {
      "zh": "谁死了",
      "en": "Say Who Die"
    },
    "posterUrl": "/tv/posters/direct-nunu-202512168.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "犯罪",
        "en": "Crime"
      }
    ],
    "sourceOrigin": "https://v10.ppqrrs.com"
  },
  {
    "id": "handidq-227941",
    "title": {
      "zh": "夺命剑",
      "en": "夺命剑"
    },
    "posterUrl": "/tv/posters/direct-handidq-227941.webp",
    "year": 2013,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "sourceOrigin": "https://v1.zuidazym3u8.com"
  },
  {
    "id": "handidq-246936",
    "title": {
      "zh": "博士还乡",
      "en": "博士还乡"
    },
    "posterUrl": "/tv/posters/direct-handidq-246936.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "sourceOrigin": "https://v6.ppqrrs.com"
  },
  {
    "id": "nunu-202555651",
    "title": {
      "zh": "恶魔侦探",
      "en": "恶魔侦探"
    },
    "posterUrl": "/tv/posters/direct-nunu-202555651.webp",
    "sourceOrigin": "https://v4.ppqrrs.com"
  },
  {
    "id": "handidq-227405",
    "title": {
      "zh": "北漂明星梦之血泪史",
      "en": "北漂明星梦之血泪史"
    },
    "posterUrl": "/tv/posters/direct-handidq-227405.webp",
    "year": 2015,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "sourceOrigin": "https://v1.zuidazym3u8.com"
  },
  {
    "id": "nunu-202552203",
    "title": {
      "zh": "夜间杀戮",
      "en": "He Kills at Night"
    },
    "posterUrl": "/tv/posters/direct-nunu-202552203.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "惊悚",
        "en": "Thriller"
      }
    ],
    "tags": [
      {
        "zh": "英国",
        "en": "United Kingdom"
      }
    ],
    "sourceOrigin": "https://v4.ppqrrs.com"
  },
  {
    "id": "handidq-247130",
    "title": {
      "zh": "六月的雪之战犬",
      "en": "六月的雪之战犬"
    },
    "posterUrl": "/tv/posters/direct-handidq-247130.webp",
    "year": 2021,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "sourceOrigin": "https://v8.ppqrrs.com"
  },
  {
    "id": "handidq-163238",
    "title": {
      "zh": "爱马的女孩",
      "en": "爱马的女孩"
    },
    "posterUrl": "/tv/posters/direct-handidq-163238.webp",
    "year": 2020,
    "sourceOrigin": "https://v1.gghijk.com"
  },
  {
    "id": "nunu-202549425",
    "title": {
      "zh": "以太天堂",
      "en": "Ether's Paradise"
    },
    "posterUrl": "/tv/posters/direct-nunu-202549425.webp",
    "year": 2025,
    "genres": [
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
    "sourceOrigin": "https://v3.ppqrrs.com"
  },
  {
    "id": "handidq-163237",
    "title": {
      "zh": "家怨",
      "en": "家怨"
    },
    "posterUrl": "/tv/posters/direct-handidq-163237.webp",
    "year": 2020,
    "sourceOrigin": "https://v1.gghijk.com"
  },
  {
    "id": "nunu-202520649",
    "title": {
      "zh": "‌校正单元‌",
      "en": "The Correction Unit"
    },
    "posterUrl": "/tv/posters/direct-nunu-202520649.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "科幻",
        "en": "Sci-Fi"
      },
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "tags": [
      {
        "zh": "英国",
        "en": "United Kingdom"
      }
    ],
    "sourceOrigin": "https://v.fengbao8.com"
  },
  {
    "id": "handidq-237602",
    "title": {
      "zh": "惊涛梦魇：豪华邮轮沉没事件",
      "en": "惊涛梦魇：豪华邮轮沉没事件"
    },
    "posterUrl": "/tv/posters/direct-handidq-237602.webp",
    "year": 2026,
    "sourceOrigin": "https://v1.wujinwsym3u8.com"
  },
  {
    "id": "handidq-163235",
    "title": {
      "zh": "亲吻亭3",
      "en": "亲吻亭3"
    },
    "posterUrl": "/tv/posters/direct-handidq-163235.webp",
    "sourceOrigin": "https://v1.gghijk.com"
  },
  {
    "id": "handidq-163216",
    "title": {
      "zh": "负重前行2023",
      "en": "负重前行2023"
    },
    "posterUrl": "/tv/posters/direct-handidq-163216.webp",
    "year": 2023,
    "sourceOrigin": "https://v1.gghijk.com"
  },
  {
    "id": "handidq-163215",
    "title": {
      "zh": "爱有来世",
      "en": "爱有来世"
    },
    "posterUrl": "/tv/posters/direct-handidq-163215.webp",
    "year": 2017,
    "sourceOrigin": "https://v1.zuidazym3u8.com"
  },
  {
    "id": "nunu-202520651",
    "title": {
      "zh": "无形杀机",
      "en": "Unseen Enemy"
    },
    "posterUrl": "/tv/posters/direct-nunu-202520651.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      }
    ],
    "tags": [
      {
        "zh": "澳大利亚",
        "en": "Australia"
      }
    ],
    "sourceOrigin": "https://lzcdnv35.com"
  },
  {
    "id": "handidq-163211",
    "title": {
      "zh": "黑镜：潘达斯奈基",
      "en": "黑镜：潘达斯奈基"
    },
    "posterUrl": "/tv/posters/direct-handidq-163211.webp",
    "sourceOrigin": "https://v1.gghijk.com"
  },
  {
    "id": "handidq-237600",
    "title": {
      "zh": "改变西班牙的48小时：恐怖组织人质事件",
      "en": "改变西班牙的48小时：恐怖组织人质事件"
    },
    "posterUrl": "/tv/posters/direct-handidq-237600.webp",
    "year": 2026,
    "sourceOrigin": "https://ukzyvod3.ukubf5.com"
  },
  {
    "id": "handidq-206288",
    "title": {
      "zh": "莱尼·威尔逊：酷炫乡村乐",
      "en": "莱尼·威尔逊：酷炫乡村乐"
    },
    "posterUrl": "/tv/posters/direct-handidq-206288.webp",
    "year": 2026,
    "sourceOrigin": "https://v7.ppqrrs.com"
  },
  {
    "id": "nunu-202521596",
    "title": {
      "zh": "哈姆奈特",
      "en": "Hamnet"
    },
    "posterUrl": "/tv/posters/direct-nunu-202521596.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "爱情",
        "en": "Romance"
      },
      {
        "zh": "传记",
        "en": "Biography"
      },
      {
        "zh": "历史",
        "en": "History"
      }
    ],
    "tags": [
      {
        "zh": "英国",
        "en": "United Kingdom"
      },
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://vip.ffzy-online1.com"
  },
  {
    "id": "handidq-218826",
    "title": {
      "zh": "玉女嬉春",
      "en": "玉女嬉春"
    },
    "posterUrl": "/tv/posters/direct-handidq-218826.webp",
    "year": 1971,
    "sourceOrigin": "https://v12.gghijk.com"
  },
  {
    "id": "handidq-202699",
    "title": {
      "zh": "侵略机器",
      "en": "侵略机器"
    },
    "posterUrl": "/tv/posters/direct-handidq-202699.webp",
    "year": 2026,
    "sourceOrigin": "https://v6.wujinwsym3u8.com"
  },
  {
    "id": "handidq-163170",
    "title": {
      "zh": "派对女孩升天记",
      "en": "派对女孩升天记"
    },
    "posterUrl": "/tv/posters/direct-handidq-163170.webp",
    "year": 2021,
    "sourceOrigin": "https://v1.zuidazym3u8.com"
  },
  {
    "id": "handidq-209112",
    "title": {
      "zh": "体坛秘史：英国篇：英超传奇杰米·瓦尔迪",
      "en": "体坛秘史：英国篇：英超传奇杰米·瓦尔迪"
    },
    "posterUrl": "/tv/posters/direct-handidq-209112.webp",
    "year": 2026,
    "sourceOrigin": "https://v3.ppqrrs.com"
  },
  {
    "id": "handidq-163155",
    "title": {
      "zh": "为爱乘风破浪",
      "en": "为爱乘风破浪"
    },
    "posterUrl": "/tv/posters/direct-handidq-163155.webp",
    "year": 2021,
    "sourceOrigin": "https://v8.ppqrrs.com"
  },
  {
    "id": "handidq-205927",
    "title": {
      "zh": "大卫·艾登堡：大猩猩的故事",
      "en": "大卫·艾登堡：大猩猩的故事"
    },
    "posterUrl": "/tv/posters/direct-handidq-205927.webp",
    "sourceOrigin": "https://v7.ppqrrs.com"
  },
  {
    "id": "handidq-237923",
    "title": {
      "zh": "欲海暗涌",
      "en": "欲海暗涌"
    },
    "posterUrl": "/tv/posters/direct-handidq-237923.webp",
    "year": 2026,
    "sourceOrigin": "https://ukzyvod3.ukubf5.com"
  },
  {
    "id": "handidq-242826",
    "title": {
      "zh": "忘却之岛",
      "en": "忘却之岛"
    },
    "posterUrl": "/tv/posters/direct-handidq-242826.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      }
    ],
    "sourceOrigin": "https://v8.ppqrrs.com"
  },
  {
    "id": "handidq-245259",
    "title": {
      "zh": "追梦吧！青春",
      "en": "追梦吧！青春"
    },
    "posterUrl": "/tv/posters/direct-handidq-245259.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      }
    ],
    "sourceOrigin": "https://ukzyvod3.ukubf5.com"
  },
  {
    "id": "handidq-245519",
    "title": {
      "zh": "矛山九叔",
      "en": "矛山九叔"
    },
    "posterUrl": "/tv/posters/direct-handidq-245519.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      }
    ],
    "sourceOrigin": "https://v5.ppqrrs.com"
  },
  {
    "id": "handidq-247202",
    "title": {
      "zh": "古宅老友记：巴顿庄园鬼上身",
      "en": "古宅老友记：巴顿庄园鬼上身"
    },
    "posterUrl": "/tv/posters/direct-handidq-247202.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      }
    ],
    "sourceOrigin": "https://v1.ppqrrs.com"
  },
  {
    "id": "handidq-8969",
    "title": {
      "zh": "我是传奇",
      "en": "我是传奇"
    },
    "posterUrl": "/tv/posters/direct-handidq-8969.webp",
    "year": 2007,
    "genres": [
      {
        "zh": "科幻",
        "en": "Sci-Fi"
      }
    ],
    "sourceOrigin": "https://ukzyvod3.ukubf5.com"
  },
  {
    "id": "handidq-247062",
    "title": {
      "zh": "天鹅湖之恋2021",
      "en": "天鹅湖之恋2021"
    },
    "posterUrl": "/tv/posters/direct-handidq-247062.webp",
    "year": 2021,
    "genres": [
      {
        "zh": "爱情",
        "en": "Romance"
      }
    ],
    "sourceOrigin": "https://v1.ppqrrs.com"
  },
  {
    "id": "handidq-247366",
    "title": {
      "zh": "以明天为眼",
      "en": "以明天为眼"
    },
    "posterUrl": "/tv/posters/direct-handidq-247366.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "科幻",
        "en": "Sci-Fi"
      }
    ],
    "sourceOrigin": "https://ukzyvod3.ukubf5.com"
  },
  {
    "id": "handidq-244338",
    "title": {
      "zh": "社交清算",
      "en": "社交清算"
    },
    "posterUrl": "/tv/posters/direct-handidq-244338.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "sourceOrigin": "https://v7.ppqrrs.com"
  },
  {
    "id": "handidq-245826",
    "title": {
      "zh": "余命一年买男人",
      "en": "余命一年买男人"
    },
    "posterUrl": "/tv/posters/direct-handidq-245826.webp",
    "sourceOrigin": "https://ukzyvod3.ukubf5.com"
  },
  {
    "id": "handidq-245712",
    "title": {
      "zh": "半山腰的索玛花",
      "en": "半山腰的索玛花"
    },
    "posterUrl": "/tv/posters/direct-handidq-245712.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "爱情",
        "en": "Romance"
      }
    ],
    "sourceOrigin": "https://ukzyvod3.ukubf5.com"
  },
  {
    "id": "handidq-247132",
    "title": {
      "zh": "幸福的她们",
      "en": "幸福的她们"
    },
    "posterUrl": "/tv/posters/direct-handidq-247132.webp",
    "year": 2021,
    "genres": [
      {
        "zh": "爱情",
        "en": "Romance"
      }
    ],
    "sourceOrigin": "https://v3.ppqrrs.com"
  },
  {
    "id": "handidq-243376",
    "title": {
      "zh": "缘财天降",
      "en": "缘财天降"
    },
    "posterUrl": "/tv/posters/direct-handidq-243376.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "爱情",
        "en": "Romance"
      }
    ],
    "sourceOrigin": "https://ukzyvod3.ukubf5.com"
  },
  {
    "id": "handidq-243343",
    "title": {
      "zh": "灵魂摆渡·公主之梦",
      "en": "灵魂摆渡·公主之梦"
    },
    "posterUrl": "/tv/posters/direct-handidq-243343.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "爱情",
        "en": "Romance"
      }
    ],
    "sourceOrigin": "https://ukzyvod3.ukubf5.com"
  },
  {
    "id": "handidq-242612",
    "title": {
      "zh": "四重心影",
      "en": "四重心影"
    },
    "posterUrl": "/tv/posters/direct-handidq-242612.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "爱情",
        "en": "Romance"
      }
    ],
    "sourceOrigin": "https://ukzyvod3.ukubf5.com"
  },
  {
    "id": "97dytt-209078",
    "title": {
      "zh": "保镖恋人",
      "en": "保镖恋人"
    },
    "posterUrl": "/tv/posters/direct-97dytt-209078.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "爱情",
        "en": "Romance"
      }
    ],
    "sourceOrigin": "https://super.ffzy-online6.com"
  },
  {
    "id": "handidq-240917",
    "title": {
      "zh": "爱是愤怒",
      "en": "爱是愤怒"
    },
    "posterUrl": "/tv/posters/direct-handidq-240917.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "爱情",
        "en": "Romance"
      }
    ],
    "sourceOrigin": "https://ukzyvod3.ukubf5.com"
  },
  {
    "id": "handidq-196942",
    "title": {
      "zh": "合唱团",
      "en": "合唱团"
    },
    "posterUrl": "/tv/posters/direct-handidq-196942.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "爱情",
        "en": "Romance"
      }
    ],
    "sourceOrigin": "https://ukzyvod3.ukubf5.com"
  },
  {
    "id": "handidq-195924",
    "title": {
      "zh": "乌龙绑架党",
      "en": "乌龙绑架党"
    },
    "posterUrl": "/tv/posters/direct-handidq-195924.webp",
    "year": 2025,
    "sourceOrigin": "https://v6.ppqrrs.com"
  },
  {
    "id": "handidq-55077",
    "title": {
      "zh": "请叫我英雄",
      "en": "请叫我英雄"
    },
    "posterUrl": "/tv/posters/direct-handidq-55077.webp",
    "sourceOrigin": "https://v1.zuidazym3u8.com"
  },
  {
    "id": "handidq-61221",
    "title": {
      "zh": "幸福是什么",
      "en": "幸福是什么"
    },
    "posterUrl": "/tv/posters/direct-handidq-61221.webp",
    "year": 2019,
    "genres": [
      {
        "zh": "爱情",
        "en": "Romance"
      }
    ],
    "sourceOrigin": "https://v5.ppqrrs.com"
  },
  {
    "id": "handidq-231660",
    "title": {
      "zh": "不要让我抓到你！",
      "en": "不要让我抓到你！"
    },
    "posterUrl": "/tv/posters/direct-handidq-231660.webp",
    "year": 2012,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      }
    ],
    "sourceOrigin": "https://v1.zuidazym3u8.com"
  },
  {
    "id": "handidq-240947",
    "title": {
      "zh": "深空法则",
      "en": "深空法则"
    },
    "posterUrl": "/tv/posters/direct-handidq-240947.webp",
    "year": 2020,
    "genres": [
      {
        "zh": "科幻",
        "en": "Sci-Fi"
      }
    ],
    "sourceOrigin": "https://v9.ppqrrs.com"
  },
  {
    "id": "handidq-231631",
    "title": {
      "zh": "13号囚犯",
      "en": "13号囚犯"
    },
    "posterUrl": "/tv/posters/direct-handidq-231631.webp",
    "year": 1920,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      }
    ],
    "sourceOrigin": "https://v1.zuidazym3u8.com"
  },
  {
    "id": "handidq-245906",
    "title": {
      "zh": "超凡战队2026",
      "en": "超凡战队2026"
    },
    "posterUrl": "/tv/posters/direct-handidq-245906.webp",
    "sourceOrigin": "https://v7.ppqrrs.com"
  },
  {
    "id": "handidq-244457",
    "title": {
      "zh": "空门迷影",
      "en": "空门迷影"
    },
    "posterUrl": "/tv/posters/direct-handidq-244457.webp",
    "sourceOrigin": "https://v5.ppqrrs.com"
  },
  {
    "id": "handidq-245043",
    "title": {
      "zh": "异变：辐射",
      "en": "异变：辐射"
    },
    "posterUrl": "/tv/posters/direct-handidq-245043.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      }
    ],
    "sourceOrigin": "https://ukzyvod3.ukubf5.com"
  },
  {
    "id": "handidq-240876",
    "title": {
      "zh": "美丽的执念",
      "en": "美丽的执念"
    },
    "posterUrl": "/tv/posters/direct-handidq-240876.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "科幻",
        "en": "Sci-Fi"
      }
    ],
    "sourceOrigin": "https://v7.ppqrrs.com"
  },
  {
    "id": "handidq-228550",
    "title": {
      "zh": "情定日落桥",
      "en": "情定日落桥"
    },
    "posterUrl": "/tv/posters/direct-handidq-228550.webp",
    "sourceOrigin": "https://v1.zuidazym3u8.com"
  },
  {
    "id": "handidq-230853",
    "title": {
      "zh": "陷阱，陷阱，小陷阱",
      "en": "陷阱，陷阱，小陷阱"
    },
    "posterUrl": "/tv/posters/direct-handidq-230853.webp",
    "year": 1998,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      }
    ],
    "sourceOrigin": "https://v1.gghijk.com"
  },
  {
    "id": "handidq-241357",
    "title": {
      "zh": "假如明天来临2021",
      "en": "假如明天来临2021"
    },
    "posterUrl": "/tv/posters/direct-handidq-241357.webp",
    "year": 2021,
    "genres": [
      {
        "zh": "爱情",
        "en": "Romance"
      }
    ],
    "sourceOrigin": "https://v10.ppqrrs.com"
  },
  {
    "id": "handidq-244967",
    "title": {
      "zh": "泥面人",
      "en": "泥面人"
    },
    "posterUrl": "/tv/posters/direct-handidq-244967.webp",
    "sourceOrigin": "https://ukzyvod3.ukubf5.com"
  },
  {
    "id": "handidq-230846",
    "title": {
      "zh": "降魔十兄妹",
      "en": "降魔十兄妹"
    },
    "posterUrl": "/tv/posters/direct-handidq-230846.webp",
    "year": 2017,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      }
    ],
    "sourceOrigin": "https://v1.gghijk.com"
  },
  {
    "id": "handidq-6691",
    "title": {
      "zh": "保罗",
      "en": "保罗"
    },
    "posterUrl": "/tv/posters/direct-handidq-6691.webp",
    "year": 2011,
    "genres": [
      {
        "zh": "科幻",
        "en": "Sci-Fi"
      }
    ],
    "sourceOrigin": "https://v1.gghijk.com"
  },
  {
    "id": "handidq-244855",
    "title": {
      "zh": "毒战囚笼",
      "en": "毒战囚笼"
    },
    "posterUrl": "/tv/posters/direct-handidq-244855.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      }
    ],
    "sourceOrigin": "https://v1.ppqrrs.com"
  },
  {
    "id": "handidq-244539",
    "title": {
      "zh": "丛林野人",
      "en": "丛林野人"
    },
    "posterUrl": "/tv/posters/direct-handidq-244539.webp",
    "year": 2026,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      }
    ],
    "sourceOrigin": "https://v4.ppqrrs.com"
  },
  {
    "id": "nunu-202524821",
    "title": {
      "zh": "黑色电话2",
      "en": "Black Phone 2"
    },
    "posterUrl": "/tv/posters/direct-nunu-202524821.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      },
      {
        "zh": "加拿大",
        "en": "Canada"
      }
    ],
    "sourceOrigin": "https://v14.rstu6.com"
  },
  {
    "id": "nunu-202561517",
    "title": {
      "zh": "战犬帮",
      "en": "War Dawgz"
    },
    "posterUrl": "/tv/posters/direct-nunu-202561517.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://svip.feifei-play.com"
  },
  {
    "id": "nunu-202595547",
    "title": {
      "zh": "炼狱之地",
      "en": "A Town Called Purgatory"
    },
    "posterUrl": "/tv/posters/direct-nunu-202595547.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "恐怖",
        "en": "Horror"
      },
      {
        "zh": "西部",
        "en": "Western"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://svip.feifei-play.com"
  },
  {
    "id": "nunu-202317563",
    "title": {
      "zh": "不亲密朋友",
      "en": "เพื่อน (ไม่) สนิท"
    },
    "posterUrl": "/tv/posters/direct-nunu-202317563.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "喜剧",
        "en": "Comedy"
      }
    ],
    "tags": [
      {
        "zh": "泰国",
        "en": "Thailand"
      }
    ],
    "sourceOrigin": "https://v.lz15uu.com"
  },
  {
    "id": "nunu-20233614",
    "title": {
      "zh": "寻她",
      "en": "寻她"
    },
    "posterUrl": "/tv/posters/direct-nunu-20233614.webp",
    "year": 2023,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "sourceOrigin": "https://v.lzcdn31.com"
  },
  {
    "id": "nunu-202457323",
    "title": {
      "zh": "阳光俱乐部",
      "en": "阳光俱乐部"
    },
    "posterUrl": "/tv/posters/direct-nunu-202457323.webp",
    "year": 2024,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "喜剧",
        "en": "Comedy"
      }
    ],
    "sourceOrigin": "https://v14.rstu6.com"
  },
  {
    "id": "nunu-202500037",
    "title": {
      "zh": "即兴谋杀",
      "en": "即兴谋杀"
    },
    "posterUrl": "/tv/posters/direct-nunu-202500037.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "悬疑",
        "en": "Mystery"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "犯罪",
        "en": "Crime"
      }
    ],
    "sourceOrigin": "https://v.lz15uu.com"
  },
  {
    "id": "nunu-202502751",
    "title": {
      "zh": "蛇溪",
      "en": "Snake Creek"
    },
    "posterUrl": "/tv/posters/direct-nunu-202502751.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://v11.ppqrrs.com"
  },
  {
    "id": "nunu-202502922",
    "title": {
      "zh": "为你遗憾",
      "en": "Regretting You"
    },
    "posterUrl": "/tv/posters/direct-nunu-202502922.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "tags": [
      {
        "zh": "德国",
        "en": "Germany"
      },
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://svip.feifei-play.com"
  },
  {
    "id": "nunu-202510188",
    "title": {
      "zh": "震耳欲聋",
      "en": "震耳欲聋"
    },
    "posterUrl": "/tv/posters/direct-nunu-202510188.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "犯罪",
        "en": "Crime"
      }
    ],
    "sourceOrigin": "https://svip.feifei-play.com"
  },
  {
    "id": "nunu-202510457",
    "title": {
      "zh": "左撇子女孩",
      "en": "左撇子女孩"
    },
    "posterUrl": "/tv/posters/direct-nunu-202510457.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      },
      {
        "zh": "英国",
        "en": "United Kingdom"
      },
      {
        "zh": "法国",
        "en": "France"
      }
    ],
    "sourceOrigin": "https://v.fengbao8.com"
  },
  {
    "id": "nunu-202510459",
    "title": {
      "zh": "爱情咖啡师",
      "en": "드림즈 오브 유"
    },
    "posterUrl": "/tv/posters/direct-nunu-202510459.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "爱情",
        "en": "Romance"
      }
    ],
    "tags": [
      {
        "zh": "韩国",
        "en": "South Korea"
      },
      {
        "zh": "越南",
        "en": "Vietnam"
      }
    ],
    "sourceOrigin": "https://vip.ffzy-online3.com"
  },
  {
    "id": "nunu-202510604",
    "title": {
      "zh": "摸金玦之天星陵",
      "en": "摸金玦之天星陵"
    },
    "posterUrl": "/tv/posters/direct-nunu-202510604.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "冒险",
        "en": "Adventure"
      }
    ],
    "sourceOrigin": "https://svip.feifei-play.com"
  },
  {
    "id": "nunu-202512077",
    "title": {
      "zh": "空航疑案",
      "en": "Tukar Takdir"
    },
    "posterUrl": "/tv/posters/direct-nunu-202512077.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      }
    ],
    "tags": [
      {
        "zh": "印度尼西亚",
        "en": "Indonesia"
      }
    ],
    "sourceOrigin": "https://svip.feifei-play.com"
  },
  {
    "id": "nunu-202513871",
    "title": {
      "zh": "河鳗",
      "en": "河鳗"
    },
    "posterUrl": "/tv/posters/direct-nunu-202513871.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "sourceOrigin": "https://vip.ffzy-plays.com"
  },
  {
    "id": "nunu-202514844",
    "title": {
      "zh": "周年纪念日",
      "en": "Anniversary"
    },
    "posterUrl": "/tv/posters/direct-nunu-202514844.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "惊悚",
        "en": "Thriller"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://v.lzcdn31.com"
  },
  {
    "id": "nunu-202515607",
    "title": {
      "zh": "爱上平行时空的你",
      "en": "Сводишь с ума"
    },
    "posterUrl": "/tv/posters/direct-nunu-202515607.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "爱情",
        "en": "Romance"
      },
      {
        "zh": "奇幻",
        "en": "Fantasy"
      }
    ],
    "tags": [
      {
        "zh": "俄罗斯",
        "en": "Russia"
      }
    ],
    "sourceOrigin": "https://v.lzcdn31.com"
  },
  {
    "id": "nunu-202516229",
    "title": {
      "zh": "东京出租车",
      "en": "TOKYOタクシー"
    },
    "posterUrl": "/tv/posters/direct-nunu-202516229.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "tags": [
      {
        "zh": "日本",
        "en": "Japan"
      }
    ],
    "sourceOrigin": "https://svip.feifei-play.com"
  },
  {
    "id": "nunu-202516329",
    "title": {
      "zh": "濒死体验",
      "en": "Near Death"
    },
    "posterUrl": "/tv/posters/direct-nunu-202516329.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "tags": [
      {
        "zh": "菲律宾",
        "en": "Philippines"
      }
    ],
    "sourceOrigin": "https://v12.ppqrrs.com"
  },
  {
    "id": "nunu-202516809",
    "title": {
      "zh": "猎魔人：老鼠盗贼团",
      "en": "The Rats: A Witcher Tale"
    },
    "posterUrl": "/tv/posters/direct-nunu-202516809.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "奇幻",
        "en": "Fantasy"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://v.lzcdn27.com"
  },
  {
    "id": "nunu-202518138",
    "title": {
      "zh": "极度吞噬",
      "en": "Devour"
    },
    "posterUrl": "/tv/posters/direct-nunu-202518138.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://vod.ffzy-bofang.com"
  },
  {
    "id": "nunu-202518178",
    "title": {
      "zh": "可拉米洛",
      "en": "Caramelo"
    },
    "posterUrl": "/tv/posters/direct-nunu-202518178.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "家庭",
        "en": "Family"
      }
    ],
    "tags": [
      {
        "zh": "巴西",
        "en": "Brazil"
      }
    ],
    "sourceOrigin": "https://v14.rstu6.com"
  },
  {
    "id": "nunu-202522200",
    "title": {
      "zh": "蒙特利尔，我的美人",
      "en": "Montréal, ma belle"
    },
    "posterUrl": "/tv/posters/direct-nunu-202522200.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "同性",
        "en": "LGBTQ"
      }
    ],
    "tags": [
      {
        "zh": "加拿大",
        "en": "Canada"
      }
    ],
    "sourceOrigin": "https://v.lzcdn31.com"
  },
  {
    "id": "nunu-202522833",
    "title": {
      "zh": "世界毁灭者",
      "en": "Worldbreaker"
    },
    "posterUrl": "/tv/posters/direct-nunu-202522833.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "科幻",
        "en": "Sci-Fi"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://v11.ppqrrs.com"
  },
  {
    "id": "nunu-202523979",
    "title": {
      "zh": "似火",
      "en": "Soul On Fire"
    },
    "posterUrl": "/tv/posters/direct-nunu-202523979.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "传记",
        "en": "Biography"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://v.lzcdn27.com"
  },
  {
    "id": "nunu-202524658",
    "title": {
      "zh": "性爱之旅",
      "en": "Sex Trip"
    },
    "posterUrl": "/tv/posters/direct-nunu-202524658.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "tags": [
      {
        "zh": "菲律宾",
        "en": "Philippines"
      }
    ],
    "sourceOrigin": "https://v.lfthirtytwo.com"
  },
  {
    "id": "nunu-202525297",
    "title": {
      "zh": "丹墨向阳",
      "en": "丹墨向阳"
    },
    "posterUrl": "/tv/posters/direct-nunu-202525297.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "sourceOrigin": "https://svip.feifei-play.com"
  },
  {
    "id": "nunu-202525440",
    "title": {
      "zh": "家有万圣喜",
      "en": "Haul Out the Halloween"
    },
    "posterUrl": "/tv/posters/direct-nunu-202525440.webp",
    "year": 2025,
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://v12.ppqrrs.com"
  },
  {
    "id": "nunu-202525735",
    "title": {
      "zh": "半个老爸",
      "en": "半个老爸"
    },
    "posterUrl": "/tv/posters/direct-nunu-202525735.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "音乐",
        "en": "Music"
      }
    ],
    "sourceOrigin": "https://v14.rstu6.com"
  },
  {
    "id": "nunu-202526094",
    "title": {
      "zh": "追凶",
      "en": "追凶"
    },
    "posterUrl": "/tv/posters/direct-nunu-202526094.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "动作",
        "en": "Action"
      }
    ],
    "sourceOrigin": "https://v14.rstu6.com"
  },
  {
    "id": "nunu-202526373",
    "title": {
      "zh": "平妖传之使命召唤",
      "en": "平妖传之使命召唤"
    },
    "posterUrl": "/tv/posters/direct-nunu-202526373.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "悬疑",
        "en": "Mystery"
      },
      {
        "zh": "冒险",
        "en": "Adventure"
      }
    ],
    "sourceOrigin": "https://svip.feifei-play.com"
  },
  {
    "id": "nunu-202529661",
    "title": {
      "zh": "埋罪",
      "en": "Qifarah"
    },
    "posterUrl": "/tv/posters/direct-nunu-202529661.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "tags": [
      {
        "zh": "马来西亚",
        "en": "Malaysia"
      }
    ],
    "sourceOrigin": "https://v6.ppqrrs.com"
  },
  {
    "id": "nunu-202530534",
    "title": {
      "zh": "这不是演习",
      "en": "This Is Not a Test"
    },
    "posterUrl": "/tv/posters/direct-nunu-202530534.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "tags": [
      {
        "zh": "加拿大",
        "en": "Canada"
      }
    ],
    "sourceOrigin": "https://v7.ppqrrs.com"
  },
  {
    "id": "nunu-202530908",
    "title": {
      "zh": "长生血战",
      "en": "Abadi Nan Jaya"
    },
    "posterUrl": "/tv/posters/direct-nunu-202530908.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "tags": [
      {
        "zh": "印度尼西亚",
        "en": "Indonesia"
      }
    ],
    "sourceOrigin": "https://v13.rstu6.com"
  },
  {
    "id": "nunu-202531125",
    "title": {
      "zh": "虎克船长：诅咒潮汐",
      "en": "Captain Hook: The Cursed Tides"
    },
    "posterUrl": "/tv/posters/direct-nunu-202531125.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "冒险",
        "en": "Adventure"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://v.fengbao10.com"
  },
  {
    "id": "nunu-202531487",
    "title": {
      "zh": "交换男友",
      "en": "Sunny Sanskari Ki Tulsi Kumari"
    },
    "posterUrl": "/tv/posters/direct-nunu-202531487.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "爱情",
        "en": "Romance"
      },
      {
        "zh": "家庭",
        "en": "Family"
      }
    ],
    "tags": [
      {
        "zh": "印度",
        "en": "India"
      }
    ],
    "sourceOrigin": "https://bfikuncdn.com"
  },
  {
    "id": "nunu-202532451",
    "title": {
      "zh": "莫斯与弗洛伊德",
      "en": "Moss & Freud"
    },
    "posterUrl": "/tv/posters/direct-nunu-202532451.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "传记",
        "en": "Biography"
      }
    ],
    "tags": [
      {
        "zh": "英国",
        "en": "United Kingdom"
      },
      {
        "zh": "新西兰",
        "en": "New Zealand"
      }
    ],
    "sourceOrigin": "https://v4.ppqrrs.com"
  },
  {
    "id": "nunu-202533937",
    "title": {
      "zh": "荣耀嘻哈",
      "en": "Badak"
    },
    "posterUrl": "/tv/posters/direct-nunu-202533937.webp",
    "year": 2025,
    "tags": [
      {
        "zh": "新加坡",
        "en": "Singapore"
      },
      {
        "zh": "马来西亚",
        "en": "Malaysia"
      },
      {
        "zh": "印度尼西亚",
        "en": "Indonesia"
      }
    ],
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "nunu-202533986",
    "title": {
      "zh": "恐惧夜话",
      "en": "Gaua"
    },
    "posterUrl": "/tv/posters/direct-nunu-202533986.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "恐怖",
        "en": "Horror"
      },
      {
        "zh": "奇幻",
        "en": "Fantasy"
      }
    ],
    "tags": [
      {
        "zh": "西班牙",
        "en": "Spain"
      }
    ],
    "sourceOrigin": "https://svip.feifei-play.com"
  },
  {
    "id": "nunu-202534262",
    "title": {
      "zh": "门禁",
      "en": "Stay"
    },
    "posterUrl": "/tv/posters/direct-nunu-202534262.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://v12.ppqrrs.com"
  },
  {
    "id": "nunu-20253430",
    "title": {
      "zh": "卡美洛特：第二章",
      "en": "Kaamelott 2"
    },
    "posterUrl": "/tv/posters/direct-nunu-20253430.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "奇幻",
        "en": "Fantasy"
      }
    ],
    "tags": [
      {
        "zh": "法国",
        "en": "France"
      }
    ],
    "sourceOrigin": "https://v.fengbao10.com"
  },
  {
    "id": "nunu-202537557",
    "title": {
      "zh": "巫咒",
      "en": "巫咒"
    },
    "posterUrl": "/tv/posters/direct-nunu-202537557.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "sourceOrigin": "https://v.lzcdn31.com"
  },
  {
    "id": "nunu-20253880",
    "title": {
      "zh": "恶枭霸主",
      "en": "Dehşet Bey"
    },
    "posterUrl": "/tv/posters/direct-nunu-20253880.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "动作",
        "en": "Action"
      }
    ],
    "tags": [
      {
        "zh": "土耳其",
        "en": "Türkiye"
      }
    ],
    "sourceOrigin": "https://v8.ppqrrs.com"
  },
  {
    "id": "nunu-202538849",
    "title": {
      "zh": "爱情保险公司",
      "en": "LIK: Love Insurance Kompany"
    },
    "posterUrl": "/tv/posters/direct-nunu-202538849.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "爱情",
        "en": "Romance"
      },
      {
        "zh": "科幻",
        "en": "Sci-Fi"
      }
    ],
    "tags": [
      {
        "zh": "印度",
        "en": "India"
      }
    ],
    "sourceOrigin": "https://v.lz15uu.com"
  },
  {
    "id": "nunu-202540119",
    "title": {
      "zh": "旷野",
      "en": "The Wilderness"
    },
    "posterUrl": "/tv/posters/direct-nunu-202540119.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://v3.ppqrrs.com"
  },
  {
    "id": "nunu-202540244",
    "title": {
      "zh": "坏人必须流血",
      "en": "Bad Men Must Bleed"
    },
    "posterUrl": "/tv/posters/direct-nunu-202540244.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "西部",
        "en": "Western"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://v.fengbao10.com"
  },
  {
    "id": "nunu-202544135",
    "title": {
      "zh": "危信猎杀",
      "en": "Pursued"
    },
    "posterUrl": "/tv/posters/direct-nunu-202544135.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "惊悚",
        "en": "Thriller"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://v14.rstu6.com"
  },
  {
    "id": "nunu-202544362",
    "title": {
      "zh": "理想之魂",
      "en": "L’Ame Idéale"
    },
    "posterUrl": "/tv/posters/direct-nunu-202544362.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "爱情",
        "en": "Romance"
      },
      {
        "zh": "奇幻",
        "en": "Fantasy"
      }
    ],
    "tags": [
      {
        "zh": "法国",
        "en": "France"
      }
    ],
    "sourceOrigin": "https://v.fengbao10.com"
  },
  {
    "id": "nunu-202546010",
    "title": {
      "zh": "再度竞选",
      "en": "Re-Election"
    },
    "posterUrl": "/tv/posters/direct-nunu-202546010.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://svip.feifei-play.com"
  },
  {
    "id": "nunu-202546866",
    "title": {
      "zh": "暑假",
      "en": "Sem Break"
    },
    "posterUrl": "/tv/posters/direct-nunu-202546866.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "tags": [
      {
        "zh": "菲律宾",
        "en": "Philippines"
      }
    ],
    "sourceOrigin": "https://v.lzcdn27.com"
  },
  {
    "id": "nunu-202549239",
    "title": {
      "zh": "开麦了吗？",
      "en": "Is This Thing On?"
    },
    "posterUrl": "/tv/posters/direct-nunu-202549239.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "喜剧",
        "en": "Comedy"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://v7.ppqrrs.com"
  },
  {
    "id": "nunu-202549316",
    "title": {
      "zh": "巨人",
      "en": "Giant"
    },
    "posterUrl": "/tv/posters/direct-nunu-202549316.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "运动",
        "en": "Sports"
      }
    ],
    "tags": [
      {
        "zh": "英国",
        "en": "United Kingdom"
      }
    ],
    "sourceOrigin": "https://v.lfthirtytwo.com"
  },
  {
    "id": "nunu-202550385",
    "title": {
      "zh": "盗亦有道",
      "en": "Play Dirty"
    },
    "posterUrl": "/tv/posters/direct-nunu-202550385.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "犯罪",
        "en": "Crime"
      }
    ],
    "tags": [
      {
        "zh": "澳大利亚",
        "en": "Australia"
      },
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://v14.rstu6.com"
  },
  {
    "id": "nunu-202550618",
    "title": {
      "zh": "火柴人",
      "en": "Match"
    },
    "posterUrl": "/tv/posters/direct-nunu-202550618.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "tags": [
      {
        "zh": "南非",
        "en": "South Africa"
      }
    ],
    "sourceOrigin": "https://v12.ppqrrs.com"
  },
  {
    "id": "nunu-202550789",
    "title": {
      "zh": "醉刀客",
      "en": "醉刀客"
    },
    "posterUrl": "/tv/posters/direct-nunu-202550789.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "古装",
        "en": "Period drama"
      }
    ],
    "sourceOrigin": "https://v.lz15uu.com"
  },
  {
    "id": "nunu-202551175",
    "title": {
      "zh": "庆州纪行",
      "en": "경주기행"
    },
    "posterUrl": "/tv/posters/direct-nunu-202551175.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "悬疑",
        "en": "Mystery"
      }
    ],
    "tags": [
      {
        "zh": "韩国",
        "en": "South Korea"
      }
    ],
    "sourceOrigin": "https://fengbao13.com"
  },
  {
    "id": "nunu-20255142",
    "title": {
      "zh": "毕正明的证明",
      "en": "毕正明的证明"
    },
    "posterUrl": "/tv/posters/direct-nunu-20255142.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "犯罪",
        "en": "Crime"
      }
    ],
    "sourceOrigin": "https://v.lzcdn27.com"
  },
  {
    "id": "nunu-202552219",
    "title": {
      "zh": "红色瘟疫",
      "en": "Red Plague"
    },
    "posterUrl": "/tv/posters/direct-nunu-202552219.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://v2.ppqrrs.com"
  },
  {
    "id": "nunu-202552303",
    "title": {
      "zh": "朤月东方滴水邀月夜",
      "en": "朤月东方滴水邀月夜"
    },
    "posterUrl": "/tv/posters/direct-nunu-202552303.webp",
    "year": 2025,
    "sourceOrigin": "https://vip.ffzy-online1.com"
  },
  {
    "id": "nunu-202553904",
    "title": {
      "zh": "一线希望",
      "en": "Not Without Hope"
    },
    "posterUrl": "/tv/posters/direct-nunu-202553904.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://svip.feifei-play.com"
  },
  {
    "id": "nunu-202554289",
    "title": {
      "zh": "人体模型",
      "en": "The Mannequin"
    },
    "posterUrl": "/tv/posters/direct-nunu-202554289.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "悬疑",
        "en": "Mystery"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "恐怖",
        "en": "Horror"
      },
      {
        "zh": "犯罪",
        "en": "Crime"
      },
      {
        "zh": "奇幻",
        "en": "Fantasy"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://v12.ppqrrs.com"
  },
  {
    "id": "nunu-202554989",
    "title": {
      "zh": "风林火山",
      "en": "风林火山"
    },
    "posterUrl": "/tv/posters/direct-nunu-202554989.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "犯罪",
        "en": "Crime"
      }
    ],
    "sourceOrigin": "https://v.lzcdn31.com"
  },
  {
    "id": "nunu-202555386",
    "title": {
      "zh": "教堂实录",
      "en": "The Hem"
    },
    "posterUrl": "/tv/posters/direct-nunu-202555386.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://v14.rstu6.com"
  },
  {
    "id": "nunu-202555491",
    "title": {
      "zh": "冥界桥",
      "en": "Jembatan Shiratal Mustaqim"
    },
    "posterUrl": "/tv/posters/direct-nunu-202555491.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "tags": [
      {
        "zh": "印度尼西亚",
        "en": "Indonesia"
      }
    ],
    "sourceOrigin": "https://v1.ppqrrs.com"
  },
  {
    "id": "nunu-202556110",
    "title": {
      "zh": "下一个台风",
      "en": "下一个台风"
    },
    "posterUrl": "/tv/posters/direct-nunu-202556110.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "sourceOrigin": "https://v.lz15uu.com"
  },
  {
    "id": "nunu-202557685",
    "title": {
      "zh": "突击忍者2：入侵美国",
      "en": "Commando Ninja 2: Invasion America"
    },
    "posterUrl": "/tv/posters/direct-nunu-202557685.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      }
    ],
    "tags": [
      {
        "zh": "法国",
        "en": "France"
      }
    ],
    "sourceOrigin": "https://v.lfthirtytwo.com"
  },
  {
    "id": "nunu-202558021",
    "title": {
      "zh": "小山河",
      "en": "小山河"
    },
    "posterUrl": "/tv/posters/direct-nunu-202558021.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "sourceOrigin": "https://v.lz15uu.com"
  },
  {
    "id": "nunu-202558792",
    "title": {
      "zh": "推动摇篮的手",
      "en": "The Hand That Rocks the Cradle"
    },
    "posterUrl": "/tv/posters/direct-nunu-202558792.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://svip.feifei-play.com"
  },
  {
    "id": "nunu-202559418",
    "title": {
      "zh": "需要维护的爱",
      "en": "Maintenance Required"
    },
    "posterUrl": "/tv/posters/direct-nunu-202559418.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "爱情",
        "en": "Romance"
      }
    ],
    "tags": [
      {
        "zh": "英国",
        "en": "United Kingdom"
      }
    ],
    "sourceOrigin": "https://v.lzcdn27.com"
  },
  {
    "id": "nunu-202559548",
    "title": {
      "zh": "三首神秘曲",
      "en": "3つのグノシエンヌ"
    },
    "posterUrl": "/tv/posters/direct-nunu-202559548.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "tags": [
      {
        "zh": "日本",
        "en": "Japan"
      }
    ],
    "sourceOrigin": "https://v.lzcdn31.com"
  },
  {
    "id": "nunu-202560040",
    "title": {
      "zh": "向光花盛开",
      "en": "向光花盛开"
    },
    "posterUrl": "/tv/posters/direct-nunu-202560040.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "sourceOrigin": "https://svip.feifei-play.com"
  },
  {
    "id": "nunu-202560662",
    "title": {
      "zh": "宿主",
      "en": "แม่ซื้อ"
    },
    "posterUrl": "/tv/posters/direct-nunu-202560662.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "tags": [
      {
        "zh": "泰国",
        "en": "Thailand"
      }
    ],
    "sourceOrigin": "https://v.lz15uu.com"
  },
  {
    "id": "nunu-202560809",
    "title": {
      "zh": "人间除恶",
      "en": "人间除恶"
    },
    "posterUrl": "/tv/posters/direct-nunu-202560809.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "犯罪",
        "en": "Crime"
      }
    ],
    "sourceOrigin": "https://v.lzcdn27.com"
  },
  {
    "id": "nunu-202560929",
    "title": {
      "zh": "后浪·热血兄弟",
      "en": "后浪·热血兄弟"
    },
    "posterUrl": "/tv/posters/direct-nunu-202560929.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "喜剧",
        "en": "Comedy"
      }
    ],
    "sourceOrigin": "https://v.lzcdn27.com"
  },
  {
    "id": "nunu-202561379",
    "title": {
      "zh": "南瓜头怪",
      "en": "R.L. Stine’s Pumpkinhead"
    },
    "posterUrl": "/tv/posters/direct-nunu-202561379.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://v.lzcdn27.com"
  },
  {
    "id": "nunu-202562469",
    "title": {
      "zh": "死后人人爱",
      "en": "ลักกันวันตาย"
    },
    "posterUrl": "/tv/posters/direct-nunu-202562469.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "犯罪",
        "en": "Crime"
      }
    ],
    "tags": [
      {
        "zh": "泰国",
        "en": "Thailand"
      }
    ],
    "sourceOrigin": "https://v14.rstu6.com"
  },
  {
    "id": "nunu-202562554",
    "title": {
      "zh": "季风与海洋之声",
      "en": "季风与海洋之声"
    },
    "posterUrl": "/tv/posters/direct-nunu-202562554.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "sourceOrigin": "https://v.lzcdn27.com"
  },
  {
    "id": "nunu-202563275",
    "title": {
      "zh": "鬼影",
      "en": "Shutter"
    },
    "posterUrl": "/tv/posters/direct-nunu-202563275.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "悬疑",
        "en": "Mystery"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "tags": [
      {
        "zh": "印度尼西亚",
        "en": "Indonesia"
      }
    ],
    "sourceOrigin": "https://v11.ppqrrs.com"
  },
  {
    "id": "nunu-202563557",
    "title": {
      "zh": "荒土战境",
      "en": "荒土战境"
    },
    "posterUrl": "/tv/posters/direct-nunu-202563557.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "科幻",
        "en": "Sci-Fi"
      }
    ],
    "sourceOrigin": "https://v.lzcdn27.com"
  },
  {
    "id": "nunu-202563662",
    "title": {
      "zh": "黑蛇",
      "en": "검은뱀"
    },
    "posterUrl": "/tv/posters/direct-nunu-202563662.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "动作",
        "en": "Action"
      }
    ],
    "tags": [
      {
        "zh": "韩国",
        "en": "South Korea"
      }
    ],
    "sourceOrigin": "https://svip.feifei-play.com"
  },
  {
    "id": "nunu-202564293",
    "title": {
      "zh": "余光珍爱",
      "en": "The Time that Remains"
    },
    "posterUrl": "/tv/posters/direct-nunu-202564293.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "爱情",
        "en": "Romance"
      },
      {
        "zh": "奇幻",
        "en": "Fantasy"
      }
    ],
    "tags": [
      {
        "zh": "菲律宾",
        "en": "Philippines"
      }
    ],
    "sourceOrigin": "https://v.lzcdn27.com"
  },
  {
    "id": "nunu-202565023",
    "title": {
      "zh": "最后的啤金酒",
      "en": "The Last Beergin"
    },
    "posterUrl": "/tv/posters/direct-nunu-202565023.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "喜剧",
        "en": "Comedy"
      }
    ],
    "tags": [
      {
        "zh": "菲律宾",
        "en": "Philippines"
      }
    ],
    "sourceOrigin": "https://v4.ppqrrs.com"
  },
  {
    "id": "nunu-202565411",
    "title": {
      "zh": "黑金村传说",
      "en": "黑金村传说"
    },
    "posterUrl": "/tv/posters/direct-nunu-202565411.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "恐怖",
        "en": "Horror"
      },
      {
        "zh": "冒险",
        "en": "Adventure"
      }
    ],
    "sourceOrigin": "https://v.lz15uu.com"
  },
  {
    "id": "nunu-202565718",
    "title": {
      "zh": "奥斯卡：猛犸象归来",
      "en": "Oscar: The Return of the Mammoth"
    },
    "posterUrl": "/tv/posters/direct-nunu-202565718.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "科幻",
        "en": "Sci-Fi"
      },
      {
        "zh": "冒险",
        "en": "Adventure"
      }
    ],
    "sourceOrigin": "https://svip.feifei-play.com"
  },
  {
    "id": "nunu-202565723",
    "title": {
      "zh": "旅人",
      "en": "The Travellers"
    },
    "posterUrl": "/tv/posters/direct-nunu-202565723.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "tags": [
      {
        "zh": "澳大利亚",
        "en": "Australia"
      }
    ],
    "sourceOrigin": "https://v.lzcdn31.com"
  },
  {
    "id": "nunu-202565793",
    "title": {
      "zh": "麦克马伦一家",
      "en": "The Family McMullen"
    },
    "posterUrl": "/tv/posters/direct-nunu-202565793.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "爱情",
        "en": "Romance"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://vip.ffzy-online3.com"
  },
  {
    "id": "nunu-202565989",
    "title": {
      "zh": "正在缩小的男人",
      "en": "L’homme qui rétrécit"
    },
    "posterUrl": "/tv/posters/direct-nunu-202565989.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "科幻",
        "en": "Sci-Fi"
      },
      {
        "zh": "冒险",
        "en": "Adventure"
      }
    ],
    "tags": [
      {
        "zh": "法国",
        "en": "France"
      },
      {
        "zh": "比利时",
        "en": "Belgium"
      }
    ],
    "sourceOrigin": "https://svip.feifei-play.com"
  },
  {
    "id": "nunu-202566207",
    "title": {
      "zh": "暗杠",
      "en": "暗杠"
    },
    "posterUrl": "/tv/posters/direct-nunu-202566207.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "悬疑",
        "en": "Mystery"
      }
    ],
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "nunu-202567308",
    "title": {
      "zh": "虫",
      "en": "虫"
    },
    "posterUrl": "/tv/posters/direct-nunu-202567308.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "tags": [
      {
        "zh": "日本",
        "en": "Japan"
      }
    ],
    "sourceOrigin": "https://v.lzcdn31.com"
  },
  {
    "id": "nunu-20256814",
    "title": {
      "zh": "血浓于水",
      "en": "After All"
    },
    "posterUrl": "/tv/posters/direct-nunu-20256814.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "家庭",
        "en": "Family"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://v10.ppqrrs.com"
  },
  {
    "id": "nunu-20256873",
    "title": {
      "zh": "金银决",
      "en": "金银决"
    },
    "posterUrl": "/tv/posters/direct-nunu-20256873.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "悬疑",
        "en": "Mystery"
      },
      {
        "zh": "武侠",
        "en": "Wuxia"
      },
      {
        "zh": "古装",
        "en": "Period drama"
      }
    ],
    "sourceOrigin": "https://svip.feifei-play.com"
  },
  {
    "id": "nunu-202569636",
    "title": {
      "zh": "织夜列车",
      "en": "Le train"
    },
    "posterUrl": "/tv/posters/direct-nunu-202569636.webp",
    "year": 2025,
    "tags": [
      {
        "zh": "加拿大",
        "en": "Canada"
      }
    ],
    "sourceOrigin": "https://svip.feifei-play.com"
  },
  {
    "id": "nunu-202569847",
    "title": {
      "zh": "幽冥花开",
      "en": "幽冥花开"
    },
    "posterUrl": "/tv/posters/direct-nunu-202569847.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "悬疑",
        "en": "Mystery"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      }
    ],
    "sourceOrigin": "https://svip.feifei-play.com"
  },
  {
    "id": "nunu-202569855",
    "title": {
      "zh": "命运中转栈",
      "en": "命运中转栈"
    },
    "posterUrl": "/tv/posters/direct-nunu-202569855.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "爱情",
        "en": "Romance"
      }
    ],
    "sourceOrigin": "https://svip.feifei-play.com"
  },
  {
    "id": "nunu-202571155",
    "title": {
      "zh": "我们的错误",
      "en": "Culpa Nuestra"
    },
    "posterUrl": "/tv/posters/direct-nunu-202571155.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "爱情",
        "en": "Romance"
      }
    ],
    "tags": [
      {
        "zh": "西班牙",
        "en": "Spain"
      }
    ],
    "sourceOrigin": "https://v14.rstu6.com"
  },
  {
    "id": "nunu-202571376",
    "title": {
      "zh": "苦涩之味",
      "en": "The Bitter Taste"
    },
    "posterUrl": "/tv/posters/direct-nunu-202571376.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "tags": [
      {
        "zh": "德国",
        "en": "Germany"
      }
    ],
    "sourceOrigin": "https://v11.ppqrrs.com"
  },
  {
    "id": "nunu-202573547",
    "title": {
      "zh": "吃了食火鸡",
      "en": "吃了食火鸡"
    },
    "posterUrl": "/tv/posters/direct-nunu-202573547.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "悬疑",
        "en": "Mystery"
      },
      {
        "zh": "奇幻",
        "en": "Fantasy"
      }
    ],
    "tags": [
      {
        "zh": "日本",
        "en": "Japan"
      }
    ],
    "sourceOrigin": "https://v.lzcdn27.com"
  },
  {
    "id": "nunu-202574711",
    "title": {
      "zh": "谁想当老大",
      "en": "보스"
    },
    "posterUrl": "/tv/posters/direct-nunu-202574711.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "动作",
        "en": "Action"
      }
    ],
    "tags": [
      {
        "zh": "韩国",
        "en": "South Korea"
      }
    ],
    "sourceOrigin": "https://v.lzcdn27.com"
  },
  {
    "id": "nunu-202575432",
    "title": {
      "zh": "冰湖行动",
      "en": "Ice Fall"
    },
    "posterUrl": "/tv/posters/direct-nunu-202575432.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "犯罪",
        "en": "Crime"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://svip.feifei-play.com"
  },
  {
    "id": "nunu-202577143",
    "title": {
      "zh": "泥娃娃",
      "en": "泥娃娃"
    },
    "posterUrl": "/tv/posters/direct-nunu-202577143.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "sourceOrigin": "https://svip.feifei-play.com"
  },
  {
    "id": "nunu-202578090",
    "title": {
      "zh": "梦想之地",
      "en": "梦想之地"
    },
    "posterUrl": "/tv/posters/direct-nunu-202578090.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      }
    ],
    "sourceOrigin": "https://v10.ppqrrs.com"
  },
  {
    "id": "nunu-202582296",
    "title": {
      "zh": "偷天盗日",
      "en": "Caught Stealing"
    },
    "posterUrl": "/tv/posters/direct-nunu-202582296.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "犯罪",
        "en": "Crime"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://v.lzcdn27.com"
  },
  {
    "id": "nunu-202582833",
    "title": {
      "zh": "千万不要跟着我",
      "en": "No me sigas"
    },
    "posterUrl": "/tv/posters/direct-nunu-202582833.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "tags": [
      {
        "zh": "墨西哥",
        "en": "Mexico"
      },
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://v.lzcdn31.com"
  },
  {
    "id": "nunu-202583975",
    "title": {
      "zh": "中间界",
      "en": "중간계"
    },
    "posterUrl": "/tv/posters/direct-nunu-202583975.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "动作",
        "en": "Action"
      }
    ],
    "tags": [
      {
        "zh": "韩国",
        "en": "South Korea"
      }
    ],
    "sourceOrigin": "https://svip.feifei-play.com"
  },
  {
    "id": "nunu-202585506",
    "title": {
      "zh": "刺杀小说家2",
      "en": "刺杀小说家2"
    },
    "posterUrl": "/tv/posters/direct-nunu-202585506.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "奇幻",
        "en": "Fantasy"
      }
    ],
    "sourceOrigin": "https://svip.feifei-play.com"
  },
  {
    "id": "nunu-202585625",
    "title": {
      "zh": "狂女弗兰基",
      "en": "Frankie Maniac Woman"
    },
    "posterUrl": "/tv/posters/direct-nunu-202585625.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://vip.ffzy-plays.com"
  },
  {
    "id": "nunu-202586183",
    "title": {
      "zh": "木匠之子",
      "en": "The Carpenter’s Son"
    },
    "posterUrl": "/tv/posters/direct-nunu-202586183.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "tags": [
      {
        "zh": "英国",
        "en": "United Kingdom"
      },
      {
        "zh": "法国",
        "en": "France"
      }
    ],
    "sourceOrigin": "https://vip.ffzy-plays.com"
  },
  {
    "id": "nunu-202587700",
    "title": {
      "zh": "重返虎穴2",
      "en": "Druga Furioza"
    },
    "posterUrl": "/tv/posters/direct-nunu-202587700.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "动作",
        "en": "Action"
      }
    ],
    "tags": [
      {
        "zh": "波兰",
        "en": "Poland"
      }
    ],
    "sourceOrigin": "https://v14.rstu6.com"
  },
  {
    "id": "nunu-20258786",
    "title": {
      "zh": "记忆奇旅2：最后上传",
      "en": "记忆奇旅2：最后上传"
    },
    "posterUrl": "/tv/posters/direct-nunu-20258786.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "科幻",
        "en": "Sci-Fi"
      },
      {
        "zh": "短片",
        "en": "Short"
      }
    ],
    "sourceOrigin": "https://v10.ppqrrs.com"
  },
  {
    "id": "nunu-202590403",
    "title": {
      "zh": "派克河之殇",
      "en": "Pike River"
    },
    "posterUrl": "/tv/posters/direct-nunu-202590403.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "传记",
        "en": "Biography"
      }
    ],
    "tags": [
      {
        "zh": "新西兰",
        "en": "New Zealand"
      }
    ],
    "sourceOrigin": "https://v8.ppqrrs.com"
  },
  {
    "id": "nunu-202592389",
    "title": {
      "zh": "他人之眼",
      "en": "Gli occhi degli altri"
    },
    "posterUrl": "/tv/posters/direct-nunu-202592389.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "悬疑",
        "en": "Mystery"
      },
      {
        "zh": "犯罪",
        "en": "Crime"
      }
    ],
    "tags": [
      {
        "zh": "意大利",
        "en": "Italy"
      },
      {
        "zh": "比利时",
        "en": "Belgium"
      }
    ],
    "sourceOrigin": "https://v10.ppqrrs.com"
  },
  {
    "id": "nunu-202592772",
    "title": {
      "zh": "遇见世界",
      "en": "ミーツ・ザ・ワールド"
    },
    "posterUrl": "/tv/posters/direct-nunu-202592772.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "tags": [
      {
        "zh": "日本",
        "en": "Japan"
      }
    ],
    "sourceOrigin": "https://v.lz15uu.com"
  },
  {
    "id": "nunu-202593097",
    "title": {
      "zh": "致命录像带：万圣节",
      "en": "V/H/S/Halloween"
    },
    "posterUrl": "/tv/posters/direct-nunu-202593097.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://v11.ppqrrs.com"
  },
  {
    "id": "nunu-202593871",
    "title": {
      "zh": "神秘森林传说: 第一章",
      "en": "Kantara A Legend: Chapter 1"
    },
    "posterUrl": "/tv/posters/direct-nunu-202593871.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      }
    ],
    "tags": [
      {
        "zh": "印度",
        "en": "India"
      }
    ],
    "sourceOrigin": "https://v.lzcdn31.com"
  },
  {
    "id": "nunu-202597893",
    "title": {
      "zh": "桑拿夜",
      "en": "Spa Night"
    },
    "posterUrl": "/tv/posters/direct-nunu-202597893.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "短片",
        "en": "Short"
      },
      {
        "zh": "同性",
        "en": "LGBTQ"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://vip.ffzy-plays.com"
  },
  {
    "id": "nunu-202598012",
    "title": {
      "zh": "10号舱房的女人",
      "en": "The Woman in Cabin 10"
    },
    "posterUrl": "/tv/posters/direct-nunu-202598012.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "悬疑",
        "en": "Mystery"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      },
      {
        "zh": "英国",
        "en": "United Kingdom"
      }
    ],
    "sourceOrigin": "https://v14.rstu6.com"
  },
  {
    "id": "nunu-202598284",
    "title": {
      "zh": "画骨女仵作",
      "en": "画骨女仵作"
    },
    "posterUrl": "/tv/posters/direct-nunu-202598284.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "悬疑",
        "en": "Mystery"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      }
    ],
    "sourceOrigin": "https://svip.feifei-play.com"
  },
  {
    "id": "nunu-20259891",
    "title": {
      "zh": "家中怪物：史黛西·可拿南的故事",
      "en": "Monster in the Family: The Stacey Kananen Story"
    },
    "posterUrl": "/tv/posters/direct-nunu-20259891.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "tags": [
      {
        "zh": "美国",
        "en": "United States"
      }
    ],
    "sourceOrigin": "https://v8.ppqrrs.com"
  },
  {
    "id": "nunu-202599442",
    "title": {
      "zh": "喂，应为",
      "en": "喂，应为"
    },
    "posterUrl": "/tv/posters/direct-nunu-202599442.webp",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "传记",
        "en": "Biography"
      }
    ],
    "tags": [
      {
        "zh": "日本",
        "en": "Japan"
      }
    ],
    "sourceOrigin": "https://v.lzcdn31.com"
  },
  {
    "id": "nunu-202614572",
    "title": {
      "zh": "我看见两朵一样的云",
      "en": "The Boy Who Counted Cars"
    },
    "posterUrl": "/tv/posters/direct-nunu-202614572.webp",
    "sourceOrigin": "https://play.modujx17.com",
    "year": 2026,
    "genres": [
      {
        "zh": "爱情",
        "en": "Romance"
      },
      {
        "zh": "科幻",
        "en": "Sci-Fi"
      }
    ],
    "tags": [
      {
        "zh": "虚拟世界",
        "en": "Simulated reality"
      },
      {
        "zh": "孤独",
        "en": "Loneliness"
      },
      {
        "zh": "青春",
        "en": "Youth"
      }
    ]
  },
  {
    "id": "nunu-202618233",
    "title": {
      "zh": "替子道歉",
      "en": "Vicentina Pede Desculpas"
    },
    "posterUrl": "/tv/posters/direct-nunu-202618233.webp",
    "sourceOrigin": "https://play.modujx17.com",
    "year": 2026,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "tags": [
      {
        "zh": "交通事故",
        "en": "Traffic accident"
      },
      {
        "zh": "宽恕",
        "en": "Forgiveness"
      },
      {
        "zh": "悲伤",
        "en": "Grief"
      }
    ]
  },
  {
    "id": "nunu-202611645",
    "title": {
      "zh": "魔方小姐",
      "en": "It's My Time"
    },
    "posterUrl": "/tv/posters/direct-nunu-202611645.webp",
    "sourceOrigin": "https://bfikuncdn.com",
    "year": 2026,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "运动",
        "en": "Sports"
      }
    ],
    "tags": [
      {
        "zh": "魔方竞技",
        "en": "Speedcubing"
      },
      {
        "zh": "老年成长",
        "en": "Later-life growth"
      },
      {
        "zh": "忘年之交",
        "en": "Intergenerational friendship"
      }
    ]
  },
  {
    "id": "nunu-202527014",
    "title": {
      "zh": "不成功穿越指南",
      "en": "Once Upon a Time"
    },
    "posterUrl": "/tv/posters/direct-nunu-202527014.webp",
    "sourceOrigin": "https://play.modujx17.com",
    "year": 2025,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "奇幻",
        "en": "Fantasy"
      }
    ],
    "tags": [
      {
        "zh": "时空穿越",
        "en": "Time travel"
      },
      {
        "zh": "父子亲情",
        "en": "Father-son relationship"
      },
      {
        "zh": "返乡",
        "en": "Homecoming"
      }
    ]
  },
  {
    "id": "nunu-202619132",
    "title": {
      "zh": "特技车手",
      "en": "The Stunt Driver"
    },
    "posterUrl": "/tv/posters/direct-nunu-202619132.webp",
    "sourceOrigin": "https://vip.ffzy-play9.com",
    "year": 2026,
    "genres": [
      {
        "zh": "传记",
        "en": "Biography"
      },
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "tags": [
      {
        "zh": "特技驾驶",
        "en": "Stunt driving"
      },
      {
        "zh": "火箭车",
        "en": "Rocket cars"
      },
      {
        "zh": "真实故事",
        "en": "True story"
      }
    ]
  },
  {
    "id": "nunu-202613196",
    "title": {
      "zh": "学警出击",
      "en": "学警出击"
    },
    "posterUrl": "/tv/posters/direct-nunu-202613196.webp",
    "sourceOrigin": "https://play.modujx17.com",
    "year": 2026,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "犯罪",
        "en": "Crime"
      }
    ],
    "tags": [
      {
        "zh": "警校",
        "en": "Police academy"
      },
      {
        "zh": "射击训练",
        "en": "Marksmanship training"
      },
      {
        "zh": "团队协作",
        "en": "Teamwork"
      }
    ]
  },
  {
    "id": "nunu-202680215",
    "title": {
      "zh": "海豹小子",
      "en": "Way of the Warrior Kid"
    },
    "posterUrl": "/tv/posters/direct-nunu-202680215.webp",
    "sourceOrigin": "https://bfikuncdn.com",
    "year": 2026,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "tags": [
      {
        "zh": "校园欺凌",
        "en": "School bullying"
      },
      {
        "zh": "少年成长",
        "en": "Coming of age"
      },
      {
        "zh": "海豹突击队",
        "en": "Navy SEALs"
      }
    ]
  },
  {
    "id": "nunu-202615328",
    "title": {
      "zh": "尘缘",
      "en": "尘缘"
    },
    "posterUrl": "/tv/posters/direct-nunu-202615328.webp",
    "sourceOrigin": "https://play.modujx17.com",
    "year": 2026,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "奇幻",
        "en": "Fantasy"
      }
    ],
    "tags": [
      {
        "zh": "古装",
        "en": "Period costume"
      },
      {
        "zh": "仙侠",
        "en": "Xianxia"
      },
      {
        "zh": "小说改编",
        "en": "Based on a novel"
      }
    ]
  },
  {
    "id": "nunu-202615378",
    "title": {
      "zh": "完美说谎者",
      "en": "Perfectos mentirosos"
    },
    "posterUrl": "/tv/posters/direct-nunu-202615378.webp",
    "sourceOrigin": "https://play.modujx17.com",
    "year": 2026,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "tags": [
      {
        "zh": "大学校园",
        "en": "University campus"
      },
      {
        "zh": "死亡调查",
        "en": "Death investigation"
      },
      {
        "zh": "小说改编",
        "en": "Based on a novel"
      }
    ]
  },
  {
    "id": "nunu-202600417",
    "title": {
      "zh": "女骑手",
      "en": "女骑手"
    },
    "posterUrl": "/tv/posters/direct-nunu-202600417.webp",
    "sourceOrigin": "https://bfikuncdn.com",
    "year": 2026,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "儿童",
        "en": "Children"
      },
      {
        "zh": "运动",
        "en": "Sports"
      }
    ],
    "tags": [
      {
        "zh": "赛马",
        "en": "Horse racing"
      },
      {
        "zh": "藏族文化",
        "en": "Tibetan culture"
      },
      {
        "zh": "少女成长",
        "en": "Coming of age"
      }
    ]
  },
  {
    "id": "nunu-202619125",
    "title": {
      "zh": "诺曼底72小时",
      "en": "Pressure"
    },
    "posterUrl": "/tv/posters/direct-nunu-202619125.webp",
    "sourceOrigin": "https://bfikuncdn.com",
    "year": 2026,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "历史",
        "en": "History"
      },
      {
        "zh": "战争",
        "en": "War"
      }
    ],
    "tags": [
      {
        "zh": "第二次世界大战",
        "en": "World War II"
      },
      {
        "zh": "诺曼底登陆",
        "en": "D-Day"
      },
      {
        "zh": "气象预报",
        "en": "Weather forecasting"
      }
    ]
  },
  {
    "id": "nunu-202616004",
    "title": {
      "zh": "抓特务",
      "en": "I Know Who You Are"
    },
    "posterUrl": "/tv/posters/direct-nunu-202616004.webp",
    "sourceOrigin": "https://bfikuncdn.com",
    "year": 2026,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "历史",
        "en": "History"
      }
    ],
    "tags": [
      {
        "zh": "反特",
        "en": "Counterespionage"
      },
      {
        "zh": "北京胡同",
        "en": "Beijing hutongs"
      },
      {
        "zh": "小说改编",
        "en": "Based on a novel"
      }
    ]
  },
  {
    "id": "nunu-202617987",
    "title": {
      "zh": "风暴生日宴",
      "en": "Stormen"
    },
    "posterUrl": "/tv/posters/direct-nunu-202617987.webp",
    "sourceOrigin": "https://bfikuncdn.com",
    "year": 2026,
    "genres": [
      {
        "zh": "喜剧",
        "en": "Comedy"
      }
    ],
    "tags": [
      {
        "zh": "生日聚会",
        "en": "Birthday party"
      },
      {
        "zh": "黑色幽默",
        "en": "Dark comedy"
      },
      {
        "zh": "老友重聚",
        "en": "Friends reunited"
      }
    ]
  },
  {
    "id": "handidq-115844",
    "title": {
      "zh": "生化危机：终章",
      "en": "Resident Evil: The Final Chapter"
    },
    "posterUrl": "/tv/posters/direct-handidq-115844.webp",
    "sourceOrigin": "https://v1.gghijk.com",
    "year": 2016,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "科幻",
        "en": "Sci-Fi"
      },
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "tags": [
      {
        "zh": "丧尸",
        "en": "Zombies"
      },
      {
        "zh": "末日求生",
        "en": "Post-apocalyptic survival"
      },
      {
        "zh": "游戏改编",
        "en": "Based on a video game"
      }
    ]
  },
  {
    "id": "handidq-140619",
    "title": {
      "zh": "走走停停",
      "en": "Gold or Shit"
    },
    "posterUrl": "/tv/posters/direct-handidq-140619.webp",
    "sourceOrigin": "https://v12.gghijk.com",
    "year": 2024,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "喜剧",
        "en": "Comedy"
      },
      {
        "zh": "家庭",
        "en": "Family"
      }
    ],
    "tags": [
      {
        "zh": "返乡",
        "en": "Homecoming"
      },
      {
        "zh": "家庭关系",
        "en": "Family relationships"
      },
      {
        "zh": "拍电影",
        "en": "Filmmaking"
      }
    ]
  },
  {
    "id": "handidq-74695",
    "title": {
      "zh": "恐怖星球",
      "en": "Planet Terror"
    },
    "posterUrl": "/tv/posters/direct-handidq-74695.webp",
    "sourceOrigin": "https://v8.gghijk.com",
    "year": 2007,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "tags": [
      {
        "zh": "丧尸",
        "en": "Zombies"
      },
      {
        "zh": "生化泄漏",
        "en": "Biological outbreak"
      },
      {
        "zh": "磨坊电影",
        "en": "Grindhouse"
      }
    ]
  },
  {
    "id": "handidq-31272",
    "title": {
      "zh": "从邪恶中拯救我",
      "en": "Deliver Us from Evil"
    },
    "posterUrl": "/tv/posters/direct-handidq-31272.webp",
    "sourceOrigin": "https://v1.gghijk.com",
    "year": 2020,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "犯罪",
        "en": "Crime"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      }
    ],
    "tags": [
      {
        "zh": "职业杀手",
        "en": "Hitmen"
      },
      {
        "zh": "复仇",
        "en": "Revenge"
      },
      {
        "zh": "跨境追踪",
        "en": "Cross-border pursuit"
      }
    ]
  },
  {
    "id": "handidq-8764",
    "title": {
      "zh": "生化危机4：战神再生",
      "en": "Resident Evil: Afterlife"
    },
    "posterUrl": "/tv/posters/direct-handidq-8764.webp",
    "sourceOrigin": "https://v1.gghijk.com",
    "year": 2010,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "科幻",
        "en": "Sci-Fi"
      },
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "tags": [
      {
        "zh": "丧尸",
        "en": "Zombies"
      },
      {
        "zh": "末日求生",
        "en": "Post-apocalyptic survival"
      },
      {
        "zh": "游戏改编",
        "en": "Based on a video game"
      }
    ]
  },
  {
    "id": "handidq-139255",
    "title": {
      "zh": "九龙城寨之围城",
      "en": "Twilight of the Warriors: Walled In"
    },
    "posterUrl": "/tv/posters/direct-handidq-139255.webp",
    "sourceOrigin": "https://v9.ppqrrs.com",
    "year": 2024,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "犯罪",
        "en": "Crime"
      }
    ],
    "tags": [
      {
        "zh": "九龙城寨",
        "en": "Kowloon Walled City"
      },
      {
        "zh": "香港黑帮",
        "en": "Hong Kong triads"
      },
      {
        "zh": "武打",
        "en": "Martial arts"
      }
    ]
  },
  {
    "id": "handidq-138810",
    "title": {
      "zh": "邪恶不存在",
      "en": "Evil Does Not Exist"
    },
    "posterUrl": "/tv/posters/direct-handidq-138810.webp",
    "sourceOrigin": "https://v1.ppqrrs.com",
    "year": 2023,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      }
    ],
    "tags": [
      {
        "zh": "山村",
        "en": "Mountain village"
      },
      {
        "zh": "生态保护",
        "en": "Conservation"
      },
      {
        "zh": "露营地开发",
        "en": "Glamping development"
      }
    ]
  },
  {
    "id": "handidq-582",
    "title": {
      "zh": "釜山行",
      "en": "Train to Busan"
    },
    "posterUrl": "/tv/posters/direct-handidq-582.webp",
    "sourceOrigin": "https://v12.zuidazym3u8.com",
    "year": 2016,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "tags": [
      {
        "zh": "丧尸",
        "en": "Zombies"
      },
      {
        "zh": "列车求生",
        "en": "Train survival"
      },
      {
        "zh": "父女关系",
        "en": "Father-daughter relationship"
      }
    ]
  },
  {
    "id": "handidq-96578",
    "title": {
      "zh": "幸存者",
      "en": "Survivor"
    },
    "posterUrl": "/tv/posters/direct-handidq-96578.webp",
    "sourceOrigin": "https://v1.gghijk.com",
    "year": 2015,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      }
    ],
    "tags": [
      {
        "zh": "使馆",
        "en": "Embassy"
      },
      {
        "zh": "反恐",
        "en": "Counterterrorism"
      },
      {
        "zh": "逃亡",
        "en": "Fugitive"
      }
    ]
  },
  {
    "id": "handidq-13436",
    "title": {
      "zh": "哪吒之魔童降世",
      "en": "Ne Zha"
    },
    "posterUrl": "/tv/posters/direct-handidq-13436.webp",
    "sourceOrigin": "https://v1.gghijk.com",
    "year": 2019,
    "genres": [
      {
        "zh": "动画",
        "en": "Animation"
      },
      {
        "zh": "奇幻",
        "en": "Fantasy"
      },
      {
        "zh": "喜剧",
        "en": "Comedy"
      }
    ],
    "tags": [
      {
        "zh": "中国神话",
        "en": "Chinese mythology"
      },
      {
        "zh": "哪吒",
        "en": "Nezha"
      },
      {
        "zh": "命运",
        "en": "Fate"
      }
    ]
  },
  {
    "id": "handidq-98671",
    "title": {
      "zh": "公司职员",
      "en": "A Company Man"
    },
    "posterUrl": "/tv/posters/direct-handidq-98671.webp",
    "sourceOrigin": "https://v1.gghijk.com",
    "year": 2012,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "犯罪",
        "en": "Crime"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      }
    ],
    "tags": [
      {
        "zh": "职业杀手",
        "en": "Hitmen"
      },
      {
        "zh": "公司",
        "en": "Corporate life"
      },
      {
        "zh": "追杀",
        "en": "Manhunt"
      }
    ]
  },
  {
    "id": "handidq-9036",
    "title": {
      "zh": "生化危机5：惩罚",
      "en": "Resident Evil: Retribution"
    },
    "posterUrl": "/tv/posters/direct-handidq-9036.webp",
    "sourceOrigin": "https://v1.gghijk.com",
    "year": 2012,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "科幻",
        "en": "Sci-Fi"
      },
      {
        "zh": "恐怖",
        "en": "Horror"
      }
    ],
    "tags": [
      {
        "zh": "丧尸",
        "en": "Zombies"
      },
      {
        "zh": "末日求生",
        "en": "Post-apocalyptic survival"
      },
      {
        "zh": "游戏改编",
        "en": "Based on a video game"
      }
    ]
  },
  {
    "id": "handidq-30847",
    "title": {
      "zh": "荡寇风云",
      "en": "God of War"
    },
    "posterUrl": "/tv/posters/direct-handidq-30847.webp",
    "sourceOrigin": "https://v6.gghijk.com",
    "year": 2017,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "历史",
        "en": "History"
      },
      {
        "zh": "战争",
        "en": "War"
      }
    ],
    "tags": [
      {
        "zh": "明朝",
        "en": "Ming dynasty"
      },
      {
        "zh": "戚继光",
        "en": "Qi Jiguang"
      },
      {
        "zh": "抗倭",
        "en": "Coastal defense"
      }
    ]
  },
  {
    "id": "nunu-201401256",
    "title": {
      "zh": "疾速追杀",
      "en": "John Wick"
    },
    "posterUrl": "/tv/posters/direct-nunu-201401256.webp",
    "sourceOrigin": "https://play.modujx16.com",
    "year": 2014,
    "genres": [
      {
        "zh": "动作",
        "en": "Action"
      },
      {
        "zh": "惊悚",
        "en": "Thriller"
      },
      {
        "zh": "犯罪",
        "en": "Crime"
      }
    ],
    "tags": [
      {
        "zh": "职业杀手",
        "en": "Hitmen"
      },
      {
        "zh": "复仇",
        "en": "Revenge"
      },
      {
        "zh": "黑帮",
        "en": "Organized crime"
      }
    ]
  },
  {
    "id": "nunu-202416804",
    "title": {
      "zh": "时间里的爱人",
      "en": "We Live in Time"
    },
    "posterUrl": "/tv/posters/direct-nunu-202416804.webp",
    "sourceOrigin": "https://v.lzcdn24.com",
    "year": 2024,
    "genres": [
      {
        "zh": "剧情",
        "en": "Drama"
      },
      {
        "zh": "爱情",
        "en": "Romance"
      }
    ],
    "tags": [
      {
        "zh": "伴侣关系",
        "en": "Couples"
      },
      {
        "zh": "疾病",
        "en": "Illness"
      },
      {
        "zh": "非线性叙事",
        "en": "Nonlinear narrative"
      }
    ]
  },
  {
    "id": "rank-movie-37487816",
    "title": {
      "zh": "故土",
      "en": "故土"
    },
    "posterUrl": "/tv/rankings/douban-37487816.jpg",
    "year": 2026,
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "rank-movie-37168181",
    "title": {
      "zh": "峡湾",
      "en": "峡湾"
    },
    "posterUrl": "/tv/rankings/douban-37168181.jpg",
    "year": 2026,
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "rank-movie-37383586",
    "title": {
      "zh": "童话继姐妹",
      "en": "童话继姐妹"
    },
    "posterUrl": "/tv/rankings/douban-37383586.jpg",
    "year": 2026,
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "rank-movie-38586131",
    "title": {
      "zh": "多萝西",
      "en": "多萝西"
    },
    "posterUrl": "/tv/rankings/douban-38586131.jpg",
    "year": 2026,
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "rank-movie-37305697",
    "title": {
      "zh": "蚊子杯：最后一役",
      "en": "蚊子杯：最后一役"
    },
    "posterUrl": "/tv/rankings/douban-37305697.jpg",
    "year": 2026,
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "rank-movie-37811556",
    "title": {
      "zh": "狗狗的完美圣诞节",
      "en": "狗狗的完美圣诞节"
    },
    "posterUrl": "/tv/rankings/douban-37811556.jpg",
    "year": 2026,
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "rank-movie-35811064",
    "title": {
      "zh": "欢迎来龙餐馆",
      "en": "欢迎来龙餐馆"
    },
    "posterUrl": "/tv/rankings/douban-35811064.jpg",
    "year": 2026,
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "rank-movie-36847425",
    "title": {
      "zh": "可能的爱",
      "en": "可能的爱"
    },
    "posterUrl": "/tv/rankings/douban-36847425.jpg",
    "year": 2026,
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "rank-movie-1292063",
    "title": {
      "zh": "美丽人生",
      "en": "La vita è bella"
    },
    "posterUrl": "/tv/rankings/douban-1292063.jpg",
    "year": 1997,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-1889243",
    "title": {
      "zh": "星际穿越",
      "en": "Interstellar"
    },
    "posterUrl": "/tv/rankings/douban-1889243.jpg",
    "year": 2014,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-3011091",
    "title": {
      "zh": "忠犬八公的故事",
      "en": "Hachi: A Dog's Tale"
    },
    "posterUrl": "/tv/rankings/douban-3011091.jpg",
    "year": 2009,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-1295124",
    "title": {
      "zh": "辛德勒的名单",
      "en": "Schindler's List"
    },
    "posterUrl": "/tv/rankings/douban-1295124.jpg",
    "year": 1993,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-1292722",
    "title": {
      "zh": "泰坦尼克号",
      "en": "Titanic"
    },
    "posterUrl": "/tv/rankings/douban-1292722.jpg",
    "year": 1997,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1292720",
    "title": {
      "zh": "阿甘正传",
      "en": "Forrest Gump"
    },
    "posterUrl": "/tv/rankings/douban-1292720.jpg",
    "year": 1994,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-3793023",
    "title": {
      "zh": "三傻大闹宝莱坞",
      "en": "3 Idiots"
    },
    "posterUrl": "/tv/rankings/douban-3793023.jpg",
    "year": 2009,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1291841",
    "title": {
      "zh": "教父",
      "en": "The Godfather"
    },
    "posterUrl": "/tv/rankings/douban-1291841.jpg",
    "year": 1972,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1292365",
    "title": {
      "zh": "活着",
      "en": "活着"
    },
    "posterUrl": "/tv/rankings/douban-1292365.jpg",
    "year": 1994,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-26387939",
    "title": {
      "zh": "摔跤吧！爸爸",
      "en": "Dangal"
    },
    "posterUrl": "/tv/rankings/douban-26387939.jpg",
    "year": 2016,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-1293172",
    "title": {
      "zh": "末代皇帝",
      "en": "The Last Emperor"
    },
    "posterUrl": "/tv/rankings/douban-1293172.jpg",
    "year": 1987,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1293350",
    "title": {
      "zh": "两杆大烟枪",
      "en": "Lock, Stock and Two Smoking Barrels"
    },
    "posterUrl": "/tv/rankings/douban-1293350.jpg",
    "year": 1998,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-1485260",
    "title": {
      "zh": "本杰明·巴顿奇事",
      "en": "The Curious Case of Benjamin Button"
    },
    "posterUrl": "/tv/rankings/douban-1485260.jpg",
    "year": 2008,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-1849031",
    "title": {
      "zh": "当幸福来敲门",
      "en": "The Pursuit of Happyness"
    },
    "posterUrl": "/tv/rankings/douban-1849031.jpg",
    "year": 2006,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1294408",
    "title": {
      "zh": "音乐之声",
      "en": "The Sound of Music"
    },
    "posterUrl": "/tv/rankings/douban-1294408.jpg",
    "year": 1965,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-1300299",
    "title": {
      "zh": "杀人回忆",
      "en": "살인의 추억"
    },
    "posterUrl": "/tv/rankings/douban-1300299.jpg",
    "year": 2003,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-30170448",
    "title": {
      "zh": "何以为家",
      "en": "كفرناحوم"
    },
    "posterUrl": "/tv/rankings/douban-30170448.jpg",
    "year": 2018,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1787291",
    "title": {
      "zh": "被嫌弃的松子的一生",
      "en": "嫌われ松子の一生"
    },
    "posterUrl": "/tv/rankings/douban-1787291.jpg",
    "year": 2006,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-1292223",
    "title": {
      "zh": "七宗罪",
      "en": "Se7en"
    },
    "posterUrl": "/tv/rankings/douban-1292223.jpg",
    "year": 1995,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-1300267",
    "title": {
      "zh": "乱世佳人",
      "en": "Gone with the Wind"
    },
    "posterUrl": "/tv/rankings/douban-1300267.jpg",
    "year": 1939,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1299131",
    "title": {
      "zh": "教父2",
      "en": "The Godfather: Part II"
    },
    "posterUrl": "/tv/rankings/douban-1299131.jpg",
    "year": 1974,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1291557",
    "title": {
      "zh": "花样年华",
      "en": "花樣年華"
    },
    "posterUrl": "/tv/rankings/douban-1291557.jpg",
    "year": 2000,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-1293839",
    "title": {
      "zh": "罗马假日",
      "en": "Roman Holiday"
    },
    "posterUrl": "/tv/rankings/douban-1293839.jpg",
    "year": 1953,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-21318488",
    "title": {
      "zh": "消失的爱人",
      "en": "Gone Girl"
    },
    "posterUrl": "/tv/rankings/douban-21318488.jpg",
    "year": 2014,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-1291818",
    "title": {
      "zh": "饮食男女",
      "en": "飲食男女"
    },
    "posterUrl": "/tv/rankings/douban-1291818.jpg",
    "year": 1994,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-21937445",
    "title": {
      "zh": "辩护人",
      "en": "변호인"
    },
    "posterUrl": "/tv/rankings/douban-21937445.jpg",
    "year": 2013,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-26799731",
    "title": {
      "zh": "请以你的名字呼唤我",
      "en": "Call Me by Your Name"
    },
    "posterUrl": "/tv/rankings/douban-26799731.jpg",
    "year": 2017,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-1291875",
    "title": {
      "zh": "阳光灿烂的日子",
      "en": "阳光灿烂的日子"
    },
    "posterUrl": "/tv/rankings/douban-1291875.jpg",
    "year": 1994,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-1900841",
    "title": {
      "zh": "窃听风暴",
      "en": "Das Leben der Anderen"
    },
    "posterUrl": "/tv/rankings/douban-1900841.jpg",
    "year": 2006,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1292402",
    "title": {
      "zh": "西西里的美丽传说",
      "en": "Malèna"
    },
    "posterUrl": "/tv/rankings/douban-1292402.jpg",
    "year": 2000,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1307106",
    "title": {
      "zh": "无间道2",
      "en": "無間道II"
    },
    "posterUrl": "/tv/rankings/douban-1307106.jpg",
    "year": 2003,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-26611804",
    "title": {
      "zh": "三块广告牌",
      "en": "Three Billboards Outside Ebbing, Missouri"
    },
    "posterUrl": "/tv/rankings/douban-26611804.jpg",
    "year": 2017,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-1293544",
    "title": {
      "zh": "沉默的羔羊",
      "en": "The Silence of the Lambs"
    },
    "posterUrl": "/tv/rankings/douban-1293544.jpg",
    "year": 1991,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-36445098",
    "title": {
      "zh": "还有明天",
      "en": "C'è ancora domani"
    },
    "posterUrl": "/tv/rankings/douban-36445098.jpg",
    "year": 2023,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1292224",
    "title": {
      "zh": "飞越疯人院",
      "en": "One Flew Over the Cuckoo's Nest"
    },
    "posterUrl": "/tv/rankings/douban-1292224.jpg",
    "year": 1975,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-2133323",
    "title": {
      "zh": "白日梦想家",
      "en": "The Secret Life of Walter Mitty"
    },
    "posterUrl": "/tv/rankings/douban-2133323.jpg",
    "year": 2013,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-25934014",
    "title": {
      "zh": "爱乐之城",
      "en": "La La Land"
    },
    "posterUrl": "/tv/rankings/douban-25934014.jpg",
    "year": 2016,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-27059130",
    "title": {
      "zh": "大佛普拉斯",
      "en": "大佛普拉斯"
    },
    "posterUrl": "/tv/rankings/douban-27059130.jpg",
    "year": 2017,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-1293323",
    "title": {
      "zh": "大红灯笼高高挂",
      "en": "Raise the Red Lantern"
    },
    "posterUrl": "/tv/rankings/douban-1293323.jpg",
    "year": 1991,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-1780330",
    "title": {
      "zh": "致命魔术",
      "en": "The Prestige"
    },
    "posterUrl": "/tv/rankings/douban-1780330.jpg",
    "year": 2006,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-5322596",
    "title": {
      "zh": "超脱",
      "en": "Detachment"
    },
    "posterUrl": "/tv/rankings/douban-5322596.jpg",
    "year": 2011,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-2222996",
    "title": {
      "zh": "步履不停",
      "en": "歩いても 歩いても"
    },
    "posterUrl": "/tv/rankings/douban-2222996.jpg",
    "year": 2008,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-26787574",
    "title": {
      "zh": "奇迹男孩",
      "en": "Wonder"
    },
    "posterUrl": "/tv/rankings/douban-26787574.jpg",
    "year": 2017,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-1292262",
    "title": {
      "zh": "美国往事",
      "en": "Once Upon a Time in America"
    },
    "posterUrl": "/tv/rankings/douban-1292262.jpg",
    "year": 1984,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-6985810",
    "title": {
      "zh": "狩猎",
      "en": "Jagten"
    },
    "posterUrl": "/tv/rankings/douban-6985810.jpg",
    "year": 2012,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1305164",
    "title": {
      "zh": "甜蜜蜜",
      "en": "甜蜜蜜"
    },
    "posterUrl": "/tv/rankings/douban-1305164.jpg",
    "year": 1996,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1297630",
    "title": {
      "zh": "第六感",
      "en": "The Sixth Sense"
    },
    "posterUrl": "/tv/rankings/douban-1297630.jpg",
    "year": 1999,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1291990",
    "title": {
      "zh": "爱在日落黄昏时",
      "en": "Before Sunset"
    },
    "posterUrl": "/tv/rankings/douban-1291990.jpg",
    "year": 2004,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1296339",
    "title": {
      "zh": "爱在黎明破晓前",
      "en": "Before Sunrise"
    },
    "posterUrl": "/tv/rankings/douban-1296339.jpg",
    "year": 1995,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-10577869",
    "title": {
      "zh": "时空恋旅人",
      "en": "About Time"
    },
    "posterUrl": "/tv/rankings/douban-10577869.jpg",
    "year": 2013,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1292370",
    "title": {
      "zh": "剪刀手爱德华",
      "en": "Edward Scissorhands"
    },
    "posterUrl": "/tv/rankings/douban-1292370.jpg",
    "year": 1990,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1300992",
    "title": {
      "zh": "完美的世界",
      "en": "A Perfect World"
    },
    "posterUrl": "/tv/rankings/douban-1300992.jpg",
    "year": 1993,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1294639",
    "title": {
      "zh": "勇敢的心",
      "en": "Braveheart"
    },
    "posterUrl": "/tv/rankings/douban-1294639.jpg",
    "year": 1995,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1303037",
    "title": {
      "zh": "喜宴",
      "en": "囍宴"
    },
    "posterUrl": "/tv/rankings/douban-1303037.jpg",
    "year": 1993,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-4268598",
    "title": {
      "zh": "告白",
      "en": "告白"
    },
    "posterUrl": "/tv/rankings/douban-4268598.jpg",
    "year": 2010,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-10463953",
    "title": {
      "zh": "模仿游戏",
      "en": "The Imitation Game"
    },
    "posterUrl": "/tv/rankings/douban-10463953.jpg",
    "year": 2014,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1295399",
    "title": {
      "zh": "七武士",
      "en": "七人の侍"
    },
    "posterUrl": "/tv/rankings/douban-1295399.jpg",
    "year": 1954,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1291992",
    "title": {
      "zh": "末路狂花",
      "en": "Thelma & Louise"
    },
    "posterUrl": "/tv/rankings/douban-1291992.jpg",
    "year": 1991,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-4917726",
    "title": {
      "zh": "阳光姐妹淘",
      "en": "써니"
    },
    "posterUrl": "/tv/rankings/douban-4917726.jpg",
    "year": 2011,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-27119724",
    "title": {
      "zh": "小丑",
      "en": "Joker"
    },
    "posterUrl": "/tv/rankings/douban-27119724.jpg",
    "year": 2019,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1417598",
    "title": {
      "zh": "电锯惊魂",
      "en": "Saw"
    },
    "posterUrl": "/tv/rankings/douban-1417598.jpg",
    "year": 2004,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1862151",
    "title": {
      "zh": "疯狂的石头",
      "en": "疯狂的石头"
    },
    "posterUrl": "/tv/rankings/douban-1862151.jpg",
    "year": 2006,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-25917973",
    "title": {
      "zh": "心迷宫",
      "en": "心迷宫"
    },
    "posterUrl": "/tv/rankings/douban-25917973.jpg",
    "year": 2014,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1304447",
    "title": {
      "zh": "记忆碎片",
      "en": "Memento"
    },
    "posterUrl": "/tv/rankings/douban-1304447.jpg",
    "year": 2000,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1308857",
    "title": {
      "zh": "可可西里",
      "en": "可可西里"
    },
    "posterUrl": "/tv/rankings/douban-1308857.jpg",
    "year": 2004,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-25980443",
    "title": {
      "zh": "海边的曼彻斯特",
      "en": "Manchester by the Sea"
    },
    "posterUrl": "/tv/rankings/douban-25980443.jpg",
    "year": 2016,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-27113517",
    "title": {
      "zh": "血观音",
      "en": "血觀音"
    },
    "posterUrl": "/tv/rankings/douban-27113517.jpg",
    "year": 2017,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-25864085",
    "title": {
      "zh": "火星救援",
      "en": "The Martian"
    },
    "posterUrl": "/tv/rankings/douban-25864085.jpg",
    "year": 2015,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-26615208",
    "title": {
      "zh": "隐藏人物",
      "en": "Hidden Figures"
    },
    "posterUrl": "/tv/rankings/douban-26615208.jpg",
    "year": 2016,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1293964",
    "title": {
      "zh": "魂断蓝桥",
      "en": "Waterloo Bridge"
    },
    "posterUrl": "/tv/rankings/douban-1293964.jpg",
    "year": 1940,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1293155",
    "title": {
      "zh": "愤怒的公牛",
      "en": "Raging Bull"
    },
    "posterUrl": "/tv/rankings/douban-1293155.jpg",
    "year": 1980,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-1292574",
    "title": {
      "zh": "热情如火",
      "en": "Some Like It Hot"
    },
    "posterUrl": "/tv/rankings/douban-1292574.jpg",
    "year": 1959,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-36950814",
    "title": {
      "zh": "我的妻子哭了",
      "en": "我的妻子哭了"
    },
    "posterUrl": "/tv/rankings/douban-36950814.jpg",
    "year": 2026,
    "sourceOrigin": "https://player.yzzyvip-35.com"
  },
  {
    "id": "rank-movie-21937452",
    "title": {
      "zh": "素媛",
      "en": "소원"
    },
    "posterUrl": "/tv/rankings/douban-21937452.jpg",
    "year": 2013,
    "sourceOrigin": "https://vip.ffzy-play2.com"
  },
  {
    "id": "rank-movie-1293182",
    "title": {
      "zh": "十二怒汉",
      "en": "12 Angry Men"
    },
    "posterUrl": "/tv/rankings/douban-1293182.jpg",
    "year": 1957,
    "sourceOrigin": "https://cdn.vvvip-plays33.cc"
  },
  {
    "id": "rank-movie-1929463",
    "title": {
      "zh": "少年派的奇幻漂流",
      "en": "Life of Pi"
    },
    "posterUrl": "/tv/rankings/douban-1929463.jpg",
    "year": 2012,
    "sourceOrigin": "https://yzzy.play-cdn7.com"
  },
  {
    "id": "rank-movie-36963105",
    "title": {
      "zh": "目击者约瑟芬",
      "en": "目击者约瑟芬"
    },
    "posterUrl": "/tv/rankings/douban-36963105.jpg",
    "year": 2026,
    "sourceOrigin": "https://svip.feifei-play.com"
  },
  {
    "id": "rank-movie-11525673",
    "title": {
      "zh": "布达佩斯大饭店",
      "en": "The Grand Budapest Hotel"
    },
    "posterUrl": "/tv/rankings/douban-11525673.jpg",
    "year": 2014,
    "sourceOrigin": "https://v2.yzzy5-play.com"
  },
  {
    "id": "rank-movie-1292434",
    "title": {
      "zh": "一一",
      "en": "Yi Yi"
    },
    "posterUrl": "/tv/rankings/douban-1292434.jpg",
    "year": 2000,
    "sourceOrigin": "https://vip.ffzy-play2.com"
  },
  {
    "id": "rank-movie-1302425",
    "title": {
      "zh": "喜剧之王",
      "en": "喜劇之王"
    },
    "posterUrl": "/tv/rankings/douban-1302425.jpg",
    "year": 1999,
    "sourceOrigin": "https://yzzy.play-cdn4.com"
  },
  {
    "id": "rank-movie-11026735",
    "title": {
      "zh": "超能陆战队",
      "en": "Big Hero 6"
    },
    "posterUrl": "/tv/rankings/douban-11026735.jpg",
    "year": 2014,
    "sourceOrigin": "https://play.modujx10.com"
  },
  {
    "id": "rank-movie-1291545",
    "title": {
      "zh": "大鱼",
      "en": "Big Fish"
    },
    "posterUrl": "/tv/rankings/douban-1291545.jpg",
    "year": 2003,
    "sourceOrigin": "https://yzzy.play-cdn7.com"
  },
  {
    "id": "rank-movie-1291999",
    "title": {
      "zh": "重庆森林",
      "en": "重慶森林"
    },
    "posterUrl": "/tv/rankings/douban-1291999.jpg",
    "year": 1994,
    "sourceOrigin": "https://vip.ffzy-online1.com"
  },
  {
    "id": "rank-movie-4739952",
    "title": {
      "zh": "初恋这件小事",
      "en": "สิ่งเล็กเล็กที่เรียกว่า...รัก"
    },
    "posterUrl": "/tv/rankings/douban-4739952.jpg",
    "year": 2010,
    "sourceOrigin": "https://v2.yzzy5-play.com"
  },
  {
    "id": "rank-movie-1292208",
    "title": {
      "zh": "上帝之城",
      "en": "Cidade de Deus"
    },
    "posterUrl": "/tv/rankings/douban-1292208.jpg",
    "year": 2002,
    "sourceOrigin": "https://vip.ffzy-online1.com"
  },
  {
    "id": "rank-movie-1292260",
    "title": {
      "zh": "现代启示录",
      "en": "Apocalypse Now"
    },
    "posterUrl": "/tv/rankings/douban-1292260.jpg",
    "year": 1979,
    "sourceOrigin": "https://yzzy.play-cdn7.com"
  },
  {
    "id": "rank-movie-1959195",
    "title": {
      "zh": "忠犬八公物语",
      "en": "ハチ公物語"
    },
    "posterUrl": "/tv/rankings/douban-1959195.jpg",
    "year": 1987,
    "sourceOrigin": "https://vip.ffzy-online1.com"
  },
  {
    "id": "rank-movie-1293394",
    "title": {
      "zh": "西部往事",
      "en": "C'era una volta il West"
    },
    "posterUrl": "/tv/rankings/douban-1293394.jpg",
    "year": 1968,
    "sourceOrigin": "https://svip.yzzy33-play.vip"
  },
  {
    "id": "rank-movie-38643086",
    "title": {
      "zh": "一切如你所见",
      "en": "一切如你所见"
    },
    "posterUrl": "/tv/rankings/douban-38643086.jpg",
    "year": 2026,
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "rank-movie-1296141",
    "title": {
      "zh": "控方证人",
      "en": "Witness for the Prosecution"
    },
    "posterUrl": "/tv/rankings/douban-1296141.jpg",
    "year": 1957,
    "sourceOrigin": "https://cdn.yzzy31-play.com"
  },
  {
    "id": "rank-movie-10533913",
    "title": {
      "zh": "头脑特工队",
      "en": "Inside Out"
    },
    "posterUrl": "/tv/rankings/douban-10533913.jpg",
    "year": 2015,
    "sourceOrigin": "https://v6.ppqrrs.com"
  },
  {
    "id": "rank-movie-1291543",
    "title": {
      "zh": "功夫",
      "en": "功夫"
    },
    "posterUrl": "/tv/rankings/douban-1291543.jpg",
    "year": 2004,
    "sourceOrigin": "https://v3.ppqrrs.com"
  },
  {
    "id": "rank-movie-1291571",
    "title": {
      "zh": "指环王1：护戒使者",
      "en": "The Lord of the Rings: The Fellowship of the Ring"
    },
    "posterUrl": "/tv/rankings/douban-1291571.jpg",
    "year": 2001,
    "sourceOrigin": "https://v3.ppqrrs.com"
  },
  {
    "id": "rank-movie-1291548",
    "title": {
      "zh": "死亡诗社",
      "en": "Dead Poets Society"
    },
    "posterUrl": "/tv/rankings/douban-1291548.jpg",
    "year": 1989,
    "sourceOrigin": "https://v6.ppqrrs.com"
  },
  {
    "id": "rank-movie-1291578",
    "title": {
      "zh": "冰川时代",
      "en": "Ice Age"
    },
    "posterUrl": "/tv/rankings/douban-1291578.jpg",
    "year": 2002,
    "sourceOrigin": "https://v6.ppqrrs.com"
  },
  {
    "id": "rank-movie-1291561",
    "title": {
      "zh": "千与千寻",
      "en": "千と千尋の神隠し"
    },
    "posterUrl": "/tv/rankings/douban-1291561.jpg",
    "year": 2001,
    "sourceOrigin": "https://v10.ppqrrs.com"
  },
  {
    "id": "rank-movie-10808442",
    "title": {
      "zh": "爱在午夜降临前",
      "en": "Before Midnight"
    },
    "posterUrl": "/tv/rankings/douban-10808442.jpg",
    "year": 2013,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1292064",
    "title": {
      "zh": "楚门的世界",
      "en": "The Truman Show"
    },
    "posterUrl": "/tv/rankings/douban-1292064.jpg",
    "year": 1998,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-1291585",
    "title": {
      "zh": "风之谷",
      "en": "風の谷のナウシカ"
    },
    "posterUrl": "/tv/rankings/douban-1291585.jpg",
    "year": 1984,
    "sourceOrigin": "https://v6.ppqrrs.com"
  },
  {
    "id": "rank-movie-1292213",
    "title": {
      "zh": "大话西游之大圣娶亲",
      "en": "西遊記大結局之仙履奇緣"
    },
    "posterUrl": "/tv/rankings/douban-1292213.jpg",
    "year": 1995,
    "sourceOrigin": "https://v6.ppqrrs.com"
  },
  {
    "id": "rank-movie-1291870",
    "title": {
      "zh": "雨人",
      "en": "Rain Man"
    },
    "posterUrl": "/tv/rankings/douban-1291870.jpg",
    "year": 1988,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-1296909",
    "title": {
      "zh": "虎口脱险",
      "en": "La grande vadrouille"
    },
    "posterUrl": "/tv/rankings/douban-1296909.jpg",
    "year": 1966,
    "sourceOrigin": "https://v6.ppqrrs.com"
  },
  {
    "id": "rank-movie-1292656",
    "title": {
      "zh": "心灵捕手",
      "en": "Good Will Hunting"
    },
    "posterUrl": "/tv/rankings/douban-1292656.jpg",
    "year": 1997,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-1306249",
    "title": {
      "zh": "唐伯虎点秋香",
      "en": "唐伯虎點秋香"
    },
    "posterUrl": "/tv/rankings/douban-1306249.jpg",
    "year": 1993,
    "sourceOrigin": "https://v3.ppqrrs.com"
  },
  {
    "id": "rank-movie-1307394",
    "title": {
      "zh": "千年女优",
      "en": "千年女優"
    },
    "posterUrl": "/tv/rankings/douban-1307394.jpg",
    "year": 2001,
    "sourceOrigin": "https://v6.ppqrrs.com"
  },
  {
    "id": "rank-movie-1307811",
    "title": {
      "zh": "魔女宅急便",
      "en": "魔女の宅急便"
    },
    "posterUrl": "/tv/rankings/douban-1307811.jpg",
    "year": 1989,
    "sourceOrigin": "https://v6.ppqrrs.com"
  },
  {
    "id": "rank-movie-1297052",
    "title": {
      "zh": "侧耳倾听",
      "en": "耳をすませば"
    },
    "posterUrl": "/tv/rankings/douban-1297052.jpg",
    "year": 1995,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-1308807",
    "title": {
      "zh": "哈尔的移动城堡",
      "en": "ハウルの動く城"
    },
    "posterUrl": "/tv/rankings/douban-1308807.jpg",
    "year": 2004,
    "sourceOrigin": "https://v6.ppqrrs.com"
  },
  {
    "id": "rank-movie-1297880",
    "title": {
      "zh": "芙蓉镇",
      "en": "芙蓉镇"
    },
    "posterUrl": "/tv/rankings/douban-1297880.jpg",
    "year": 1987,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-1395091",
    "title": {
      "zh": "未麻的部屋",
      "en": "Perfect Blue"
    },
    "posterUrl": "/tv/rankings/douban-1395091.jpg",
    "year": 1997,
    "sourceOrigin": "https://v6.ppqrrs.com"
  },
  {
    "id": "rank-movie-1300117",
    "title": {
      "zh": "千钧一发",
      "en": "Gattaca"
    },
    "posterUrl": "/tv/rankings/douban-1300117.jpg",
    "year": 1997,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-26683290",
    "title": {
      "zh": "你的名字。",
      "en": "君の名は。"
    },
    "posterUrl": "/tv/rankings/douban-26683290.jpg",
    "year": 2016,
    "sourceOrigin": "https://v8.ppqrrs.com"
  },
  {
    "id": "rank-movie-1428581",
    "title": {
      "zh": "天书奇谭",
      "en": "天书奇谭"
    },
    "posterUrl": "/tv/rankings/douban-1428581.jpg",
    "year": 1983,
    "sourceOrigin": "https://v6.ppqrrs.com"
  },
  {
    "id": "rank-movie-1303394",
    "title": {
      "zh": "青蛇",
      "en": "青蛇"
    },
    "posterUrl": "/tv/rankings/douban-1303394.jpg",
    "year": 1993,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-1291560",
    "title": {
      "zh": "龙猫",
      "en": "となりのトトロ"
    },
    "posterUrl": "/tv/rankings/douban-1291560.jpg",
    "year": 1988,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-2129039",
    "title": {
      "zh": "飞屋环游记",
      "en": "Up"
    },
    "posterUrl": "/tv/rankings/douban-2129039.jpg",
    "year": 2009,
    "sourceOrigin": "https://v6.ppqrrs.com"
  },
  {
    "id": "rank-movie-1307856",
    "title": {
      "zh": "背靠背，脸对脸",
      "en": "背靠背，脸对脸"
    },
    "posterUrl": "/tv/rankings/douban-1307856.jpg",
    "year": 1994,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-20495023",
    "title": {
      "zh": "寻梦环游记",
      "en": "Coco"
    },
    "posterUrl": "/tv/rankings/douban-20495023.jpg",
    "year": 2017,
    "sourceOrigin": "https://v6.ppqrrs.com"
  },
  {
    "id": "rank-movie-1307914",
    "title": {
      "zh": "无间道",
      "en": "無間道"
    },
    "posterUrl": "/tv/rankings/douban-1307914.jpg",
    "year": 2002,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-24733428",
    "title": {
      "zh": "心灵奇旅",
      "en": "Soul"
    },
    "posterUrl": "/tv/rankings/douban-24733428.jpg",
    "year": 2020,
    "sourceOrigin": "https://v6.ppqrrs.com"
  },
  {
    "id": "rank-movie-2353023",
    "title": {
      "zh": "驯龙高手",
      "en": "How to Train Your Dragon"
    },
    "posterUrl": "/tv/rankings/douban-2353023.jpg",
    "year": 2010,
    "sourceOrigin": "https://v6.ppqrrs.com"
  },
  {
    "id": "rank-movie-3792799",
    "title": {
      "zh": "岁月神偷",
      "en": "歲月神偷"
    },
    "posterUrl": "/tv/rankings/douban-3792799.jpg",
    "year": 2010,
    "sourceOrigin": "https://v3.ppqrrs.com"
  },
  {
    "id": "rank-movie-1316510",
    "title": {
      "zh": "射雕英雄传之东成西就",
      "en": "射鵰英雄傳之東成西就"
    },
    "posterUrl": "/tv/rankings/douban-1316510.jpg",
    "year": 1993,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-1291572",
    "title": {
      "zh": "指环王2：双塔奇兵",
      "en": "The Lord of the Rings: The Two Towers"
    },
    "posterUrl": "/tv/rankings/douban-1291572.jpg",
    "year": 2002,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1291579",
    "title": {
      "zh": "怪兽电力公司",
      "en": "Monsters, Inc."
    },
    "posterUrl": "/tv/rankings/douban-1291579.jpg",
    "year": 2001,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1428175",
    "title": {
      "zh": "血钻",
      "en": "Blood Diamond"
    },
    "posterUrl": "/tv/rankings/douban-1428175.jpg",
    "year": 2006,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-3287562",
    "title": {
      "zh": "神偷奶爸",
      "en": "Despicable Me"
    },
    "posterUrl": "/tv/rankings/douban-3287562.jpg",
    "year": 2010,
    "sourceOrigin": "https://v6.ppqrrs.com"
  },
  {
    "id": "rank-movie-4202302",
    "title": {
      "zh": "借东西的小人阿莉埃蒂",
      "en": "借りぐらしのアリエッティ"
    },
    "posterUrl": "/tv/rankings/douban-4202302.jpg",
    "year": 2010,
    "sourceOrigin": "https://v6.ppqrrs.com"
  },
  {
    "id": "rank-movie-4848115",
    "title": {
      "zh": "你看起来好像很好吃",
      "en": "おまえうまそうだな"
    },
    "posterUrl": "/tv/rankings/douban-4848115.jpg",
    "year": 2010,
    "sourceOrigin": "https://v6.ppqrrs.com"
  },
  {
    "id": "rank-movie-4202982",
    "title": {
      "zh": "冰雪奇缘",
      "en": "Frozen"
    },
    "posterUrl": "/tv/rankings/douban-4202982.jpg",
    "year": 2013,
    "sourceOrigin": "https://v6.ppqrrs.com"
  },
  {
    "id": "rank-movie-1461403",
    "title": {
      "zh": "茶馆",
      "en": "茶馆"
    },
    "posterUrl": "/tv/rankings/douban-1461403.jpg",
    "year": 1982,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-1851857",
    "title": {
      "zh": "蝙蝠侠：黑暗骑士",
      "en": "The Dark Knight"
    },
    "posterUrl": "/tv/rankings/douban-1851857.jpg",
    "year": 2008,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-1291822",
    "title": {
      "zh": "卢旺达饭店",
      "en": "Hotel Rwanda"
    },
    "posterUrl": "/tv/rankings/douban-1291822.jpg",
    "year": 2004,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1858711",
    "title": {
      "zh": "玩具总动员3",
      "en": "Toy Story 3"
    },
    "posterUrl": "/tv/rankings/douban-1858711.jpg",
    "year": 2010,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-6534248",
    "title": {
      "zh": "无敌破坏王",
      "en": "Wreck-It Ralph"
    },
    "posterUrl": "/tv/rankings/douban-6534248.jpg",
    "year": 2012,
    "sourceOrigin": "https://v6.ppqrrs.com"
  },
  {
    "id": "rank-movie-1865703",
    "title": {
      "zh": "红辣椒",
      "en": "パプリカ"
    },
    "posterUrl": "/tv/rankings/douban-1865703.jpg",
    "year": 2006,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-1292000",
    "title": {
      "zh": "搏击俱乐部",
      "en": "Fight Club"
    },
    "posterUrl": "/tv/rankings/douban-1292000.jpg",
    "year": 1999,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1291858",
    "title": {
      "zh": "鬼子来了",
      "en": "鬼子来了"
    },
    "posterUrl": "/tv/rankings/douban-1291858.jpg",
    "year": 2000,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-3008247",
    "title": {
      "zh": "穿条纹睡衣的男孩",
      "en": "The Boy in the Striped Pajamas"
    },
    "posterUrl": "/tv/rankings/douban-3008247.jpg",
    "year": 2008,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-1292215",
    "title": {
      "zh": "天使爱美丽",
      "en": "Le Fabuleux destin d'Amélie Poulain"
    },
    "posterUrl": "/tv/rankings/douban-1292215.jpg",
    "year": 2001,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1292226",
    "title": {
      "zh": "2001太空漫游",
      "en": "2001: A Space Odyssey"
    },
    "posterUrl": "/tv/rankings/douban-1292226.jpg",
    "year": 1968,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-3075287",
    "title": {
      "zh": "源代码",
      "en": "Source Code"
    },
    "posterUrl": "/tv/rankings/douban-3075287.jpg",
    "year": 2011,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-1292287",
    "title": {
      "zh": "新龙门客栈",
      "en": "新龍門客棧"
    },
    "posterUrl": "/tv/rankings/douban-1292287.jpg",
    "year": 1992,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-4920389",
    "title": {
      "zh": "头号玩家",
      "en": "Ready Player One"
    },
    "posterUrl": "/tv/rankings/douban-4920389.jpg",
    "year": 2018,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-6307447",
    "title": {
      "zh": "被解救的姜戈",
      "en": "Django Unchained"
    },
    "posterUrl": "/tv/rankings/douban-6307447.jpg",
    "year": 2012,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-1292343",
    "title": {
      "zh": "蝴蝶效应",
      "en": "The Butterfly Effect"
    },
    "posterUrl": "/tv/rankings/douban-1292343.jpg",
    "year": 2004,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1293460",
    "title": {
      "zh": "雨中曲",
      "en": "Singin' in the Rain"
    },
    "posterUrl": "/tv/rankings/douban-1293460.jpg",
    "year": 1952,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1295644",
    "title": {
      "zh": "这个杀手不太冷",
      "en": "Léon"
    },
    "posterUrl": "/tv/rankings/douban-1295644.jpg",
    "year": 1994,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1296736",
    "title": {
      "zh": "钢琴家",
      "en": "The Pianist"
    },
    "posterUrl": "/tv/rankings/douban-1296736.jpg",
    "year": 2002,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1297192",
    "title": {
      "zh": "致命ID",
      "en": "Identity"
    },
    "posterUrl": "/tv/rankings/douban-1297192.jpg",
    "year": 2003,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1297518",
    "title": {
      "zh": "九品芝麻官",
      "en": "九品芝麻官"
    },
    "posterUrl": "/tv/rankings/douban-1297518.jpg",
    "year": 1994,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1298624",
    "title": {
      "zh": "闻香识女人",
      "en": "Scent of a Woman"
    },
    "posterUrl": "/tv/rankings/douban-1298624.jpg",
    "year": 1992,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1300374",
    "title": {
      "zh": "绿里奇迹",
      "en": "The Green Mile"
    },
    "posterUrl": "/tv/rankings/douban-1300374.jpg",
    "year": 1999,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1302467",
    "title": {
      "zh": "黑客帝国3：矩阵革命",
      "en": "The Matrix Revolutions"
    },
    "posterUrl": "/tv/rankings/douban-1302467.jpg",
    "year": 2003,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1304102",
    "title": {
      "zh": "谍影重重",
      "en": "The Bourne Identity"
    },
    "posterUrl": "/tv/rankings/douban-1304102.jpg",
    "year": 2002,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1304141",
    "title": {
      "zh": "黑客帝国2：重装上阵",
      "en": "The Matrix Reloaded"
    },
    "posterUrl": "/tv/rankings/douban-1304141.jpg",
    "year": 2003,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1306029",
    "title": {
      "zh": "美丽心灵",
      "en": "A Beautiful Mind"
    },
    "posterUrl": "/tv/rankings/douban-1306029.jpg",
    "year": 2001,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1308767",
    "title": {
      "zh": "谍影重重2",
      "en": "The Bourne Supremacy"
    },
    "posterUrl": "/tv/rankings/douban-1308767.jpg",
    "year": 2004,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1418200",
    "title": {
      "zh": "傲慢与偏见",
      "en": "Pride & Prejudice"
    },
    "posterUrl": "/tv/rankings/douban-1418200.jpg",
    "year": 2005,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1578507",
    "title": {
      "zh": "谍影重重3",
      "en": "The Bourne Ultimatum"
    },
    "posterUrl": "/tv/rankings/douban-1578507.jpg",
    "year": 2007,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1652587",
    "title": {
      "zh": "阿凡达",
      "en": "Avatar"
    },
    "posterUrl": "/tv/rankings/douban-1652587.jpg",
    "year": 2009,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1793929",
    "title": {
      "zh": "达拉斯买家俱乐部",
      "en": "Dallas Buyers Club"
    },
    "posterUrl": "/tv/rankings/douban-1793929.jpg",
    "year": 2013,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1867345",
    "title": {
      "zh": "遗愿清单",
      "en": "The Bucket List"
    },
    "posterUrl": "/tv/rankings/douban-1867345.jpg",
    "year": 2007,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1959877",
    "title": {
      "zh": "崖上的波妞",
      "en": "崖の上のポニョ"
    },
    "posterUrl": "/tv/rankings/douban-1959877.jpg",
    "year": 2008,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-2131459",
    "title": {
      "zh": "机器人总动员",
      "en": "WALL·E"
    },
    "posterUrl": "/tv/rankings/douban-2131459.jpg",
    "year": 2008,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-2149806",
    "title": {
      "zh": "入殓师",
      "en": "おくりびと"
    },
    "posterUrl": "/tv/rankings/douban-2149806.jpg",
    "year": 2008,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-2209573",
    "title": {
      "zh": "贫民窟的百万富翁",
      "en": "Slumdog Millionaire"
    },
    "posterUrl": "/tv/rankings/douban-2209573.jpg",
    "year": 2008,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-25895901",
    "title": {
      "zh": "海街日记",
      "en": "海街diary"
    },
    "posterUrl": "/tv/rankings/douban-25895901.jpg",
    "year": 2015,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-25958717",
    "title": {
      "zh": "海蒂和爷爷",
      "en": "Heidi"
    },
    "posterUrl": "/tv/rankings/douban-25958717.jpg",
    "year": 2015,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-26628357",
    "title": {
      "zh": "一个叫欧维的男人决定去死",
      "en": "En man som heter Ove"
    },
    "posterUrl": "/tv/rankings/douban-26628357.jpg",
    "year": 2015,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-26752088",
    "title": {
      "zh": "我不是药神",
      "en": "我不是药神"
    },
    "posterUrl": "/tv/rankings/douban-26752088.jpg",
    "year": 2018,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-27060077",
    "title": {
      "zh": "绿皮书",
      "en": "Green Book"
    },
    "posterUrl": "/tv/rankings/douban-27060077.jpg",
    "year": 2018,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-27622447",
    "title": {
      "zh": "小偷家族",
      "en": "万引き家族"
    },
    "posterUrl": "/tv/rankings/douban-27622447.jpg",
    "year": 2018,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-3319755",
    "title": {
      "zh": "怦然心动",
      "en": "Flipped"
    },
    "posterUrl": "/tv/rankings/douban-3319755.jpg",
    "year": 2010,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-35426925",
    "title": {
      "zh": "机器人之梦",
      "en": "Robot Dreams"
    },
    "posterUrl": "/tv/rankings/douban-35426925.jpg",
    "year": 2023,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-6786002",
    "title": {
      "zh": "触不可及",
      "en": "Intouchables"
    },
    "posterUrl": "/tv/rankings/douban-6786002.jpg",
    "year": 2011,
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "rank-movie-1293582",
    "title": {
      "zh": "猎人之夜",
      "en": "The Night of the Hunter"
    },
    "posterUrl": "/tv/rankings/douban-1293582.jpg",
    "year": 1955,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-1292668",
    "title": {
      "zh": "搜索者",
      "en": "The Searchers"
    },
    "posterUrl": "/tv/rankings/douban-1292668.jpg",
    "year": 1956,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-1297294",
    "title": {
      "zh": "迷魂记",
      "en": "Vertigo"
    },
    "posterUrl": "/tv/rankings/douban-1297294.jpg",
    "year": 1958,
    "sourceOrigin": "https://v3.ppqrrs.com"
  },
  {
    "id": "rank-movie-1298733",
    "title": {
      "zh": "日落大道",
      "en": "Sunset Blvd."
    },
    "posterUrl": "/tv/rankings/douban-1298733.jpg",
    "year": 1950,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-1361276",
    "title": {
      "zh": "八部半",
      "en": "8½"
    },
    "posterUrl": "/tv/rankings/douban-1361276.jpg",
    "year": 1963,
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "rank-movie-37824195",
    "title": {
      "zh": "疯了！我女友是女性主义者",
      "en": "疯了！我女友是女性主义者"
    },
    "posterUrl": "/tv/posters/rank-movie-37824195.jpg",
    "year": 2026,
    "sourceOrigin": "https://player.yzzy37-play.vip"
  },
  {
    "id": "rank-movie-35524329",
    "title": {
      "zh": "戴高乐之战：淬炼时代",
      "en": "戴高乐之战：淬炼时代"
    },
    "posterUrl": "/tv/posters/rank-movie-35524329.jpg",
    "year": 2026,
    "sourceOrigin": "https://cdn.vvvip-plays33.cc"
  },
  {
    "id": "rank-movie-37667015",
    "title": {
      "zh": "什么意思夫妇",
      "en": "什么意思夫妇"
    },
    "posterUrl": "/tv/posters/rank-movie-37667015.jpg",
    "year": 2026,
    "sourceOrigin": "https://cdn.yzzy30-play.com"
  },
  {
    "id": "rank-movie-25977027",
    "title": {
      "zh": "小姐",
      "en": "아가씨"
    },
    "posterUrl": "/tv/rankings/douban-25977027.jpg",
    "year": 2016,
    "sourceOrigin": "https://vip.ffzy-online1.com"
  },
  {
    "id": "rank-movie-26580232",
    "title": {
      "zh": "看不见的客人",
      "en": "Contratiempo"
    },
    "posterUrl": "/tv/rankings/douban-26580232.jpg",
    "year": 2016,
    "sourceOrigin": "https://v1.ppqrrs.com"
  },
  {
    "id": "rank-movie-5300054",
    "title": {
      "zh": "波西米亚狂想曲",
      "en": "Bohemian Rhapsody"
    },
    "posterUrl": "/tv/rankings/douban-5300054.jpg",
    "year": 2018,
    "sourceOrigin": "https://v1.ppqrrs.com"
  },
  {
    "id": "rank-movie-1291844",
    "title": {
      "zh": "终结者2：审判日",
      "en": "Terminator 2: Judgment Day"
    },
    "year": 1991,
    "posterUrl": "/tv/rankings/douban-1291844.jpg",
    "sourceOrigin": "https://yzzy.play-cdn13.com"
  },
  {
    "id": "rank-movie-1292052",
    "title": {
      "zh": "肖申克的救赎",
      "en": "The Shawshank Redemption"
    },
    "year": 1994,
    "posterUrl": "/tv/rankings/douban-1292052.jpg",
    "sourceOrigin": "https://vip.ffzy-play7.com"
  },
  {
    "id": "rank-movie-1292679",
    "title": {
      "zh": "春光乍泄",
      "en": "春光乍洩"
    },
    "year": 1997,
    "posterUrl": "/tv/rankings/douban-1292679.jpg",
    "sourceOrigin": "https://vip.ffzy-play7.com"
  },
  {
    "id": "rank-movie-1292401",
    "title": {
      "zh": "真爱至上",
      "en": "Love Actually"
    },
    "year": 2003,
    "posterUrl": "/tv/rankings/douban-1292401.jpg",
    "sourceOrigin": "https://yzzy.play-cdn2.com"
  },
  {
    "id": "rank-movie-1294371",
    "title": {
      "zh": "摩登时代",
      "en": "Modern Times"
    },
    "year": 1936,
    "posterUrl": "/tv/rankings/douban-1294371.jpg",
    "sourceOrigin": "https://yzzy.play-cdn2.com"
  },
  {
    "id": "rank-movie-1291879",
    "title": {
      "zh": "罗生门",
      "en": "羅生門"
    },
    "year": 1950,
    "posterUrl": "/tv/rankings/douban-1291879.jpg",
    "sourceOrigin": "https://yzzy.play-cdn3.com"
  },
  {
    "id": "rank-movie-1292220",
    "title": {
      "zh": "情书",
      "en": "Love Letter"
    },
    "year": 1995,
    "posterUrl": "/tv/rankings/douban-1292220.jpg",
    "sourceOrigin": "https://yzzy.play-cdn3.com"
  },
  {
    "id": "rank-movie-1292274",
    "title": {
      "zh": "幸福终点站",
      "en": "The Terminal"
    },
    "year": 2004,
    "posterUrl": "/tv/rankings/douban-1292274.jpg",
    "sourceOrigin": "https://yzzy.play-cdn3.com"
  },
  {
    "id": "rank-movie-1294240",
    "title": {
      "zh": "教父3",
      "en": "The Godfather: Part III"
    },
    "year": 1990,
    "posterUrl": "/tv/rankings/douban-1294240.jpg",
    "sourceOrigin": "https://vip.ffzy-play6.com"
  },
  {
    "id": "rank-movie-1309055",
    "title": {
      "zh": "哈利·波特与火焰杯",
      "en": "Harry Potter and the Goblet of Fire"
    },
    "year": 2005,
    "posterUrl": "/tv/rankings/douban-1309055.jpg",
    "sourceOrigin": "https://vip.ffzy-play6.com"
  },
  {
    "id": "rank-movie-2051007",
    "title": {
      "zh": "哈利·波特与死亡圣器(上)",
      "en": "Harry Potter and the Deathly Hallows: Part 1"
    },
    "year": 2010,
    "posterUrl": "/tv/rankings/douban-2051007.jpg",
    "sourceOrigin": "https://vip.ffzy-play6.com"
  },
  {
    "id": "rank-movie-3011235",
    "title": {
      "zh": "哈利·波特与死亡圣器(下)",
      "en": "Harry Potter and the Deathly Hallows: Part 2"
    },
    "year": 2011,
    "posterUrl": "/tv/rankings/douban-3011235.jpg",
    "sourceOrigin": "https://vip.ffzy-play6.com"
  },
  {
    "id": "rank-movie-1828115",
    "title": {
      "zh": "色，戒",
      "en": "色，戒"
    },
    "year": 2007,
    "posterUrl": "/tv/rankings/douban-1828115.jpg",
    "sourceOrigin": "https://yzzy.play-cdn17.com"
  },
  {
    "id": "rank-movie-1295409",
    "title": {
      "zh": "纵横四海",
      "en": "縱橫四海"
    },
    "year": 1991,
    "posterUrl": "/tv/rankings/douban-1295409.jpg",
    "sourceOrigin": "https://yzzy.play-cdn17.com"
  },
  {
    "id": "rank-movie-3742360",
    "title": {
      "zh": "让子弹飞",
      "en": "让子弹飞"
    },
    "year": 2010,
    "posterUrl": "/tv/rankings/douban-3742360.jpg",
    "sourceOrigin": "https://yzzy.play-cdn17.com"
  },
  {
    "id": "rank-movie-25807345",
    "title": {
      "zh": "彗星来的那一夜",
      "en": "Coherence"
    },
    "year": 2013,
    "posterUrl": "/tv/rankings/douban-25807345.jpg",
    "sourceOrigin": "https://yzzy21.playback-speed.com"
  },
  {
    "id": "rank-movie-21360417",
    "title": {
      "zh": "恐怖直播",
      "en": "더 테러 라이브"
    },
    "year": 2013,
    "posterUrl": "/tv/rankings/douban-21360417.jpg",
    "sourceOrigin": "https://vip.ffzy-online2.com"
  },
  {
    "id": "rank-movie-1292268",
    "title": {
      "zh": "好家伙",
      "en": "GoodFellas"
    },
    "year": 1990,
    "posterUrl": "/tv/rankings/douban-1292268.jpg",
    "sourceOrigin": "https://yzzy.play-cdn17.com"
  },
  {
    "id": "rank-movie-1292337",
    "title": {
      "zh": "无人知晓",
      "en": "誰も知らない"
    },
    "year": 2004,
    "posterUrl": "/tv/rankings/douban-1292337.jpg",
    "sourceOrigin": "https://vip.ffzy-play6.com"
  },
  {
    "id": "rank-movie-1302827",
    "title": {
      "zh": "人工智能",
      "en": "A.I. Artificial Intelligence"
    },
    "year": 2001,
    "posterUrl": "/tv/rankings/douban-1302827.jpg",
    "sourceOrigin": "https://vip.ffzy-play6.com"
  },
  {
    "id": "rank-movie-1305487",
    "title": {
      "zh": "猫鼠游戏",
      "en": "Catch Me If You Can"
    },
    "year": 2002,
    "posterUrl": "/tv/rankings/douban-1305487.jpg",
    "sourceOrigin": "https://vip.ffzy-play6.com"
  },
  {
    "id": "rank-movie-1306861",
    "title": {
      "zh": "我是山姆",
      "en": "I Am Sam"
    },
    "year": 2001,
    "posterUrl": "/tv/rankings/douban-1306861.jpg",
    "sourceOrigin": "https://vip.ffzy-play6.com"
  },
  {
    "id": "rank-movie-1309163",
    "title": {
      "zh": "恋恋笔记本",
      "en": "The Notebook"
    },
    "year": 2004,
    "posterUrl": "/tv/rankings/douban-1309163.jpg",
    "sourceOrigin": "https://vip.ffzy-play6.com"
  },
  {
    "id": "tvmovie-b0fda11b4edaece3",
    "title": {
      "zh": "尸变",
      "en": "尸变"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-b0fda11b4edaece3-source.webp",
    "sourceOrigin": "https://cdn.vvvip-plays33.cc"
  },
  {
    "id": "tvmovie-d756ab3c8ea9116d",
    "title": {
      "zh": "寒战1994",
      "en": "寒战1994"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-d756ab3c8ea9116d-source.webp",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-9a858253e816f0e5",
    "title": {
      "zh": "你行！你上！",
      "en": "你行！你上！"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-9a858253e816f0e5-source.jpg",
    "sourceOrigin": "https://play.modujx11.com"
  },
  {
    "id": "tvmovie-a742b6aad05808bd",
    "title": {
      "zh": "猎毒风暴2",
      "en": "猎毒风暴2"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-a742b6aad05808bd-source.jpg",
    "sourceOrigin": "https://cdn.yzzy30-play.com"
  },
  {
    "id": "tvmovie-ed8b41d00deabceb",
    "title": {
      "zh": "辗转漂泊，打算一直单身吗？",
      "en": "辗转漂泊，打算一直单身吗？"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-ed8b41d00deabceb-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-371322ee083ccf0b",
    "title": {
      "zh": "补天",
      "en": "补天"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-371322ee083ccf0b-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-789b803b72d5dda5",
    "title": {
      "zh": "老千4：别西卜之歌",
      "en": "老千4：别西卜之歌"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-789b803b72d5dda5-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-7e9d4604e3f33f91",
    "title": {
      "zh": "血夜行",
      "en": "血夜行"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-7e9d4604e3f33f91-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-beb932b5854d43d5",
    "title": {
      "zh": "随便呐！我们赶快开始",
      "en": "随便呐！我们赶快开始"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-beb932b5854d43d5-source.jpg",
    "sourceOrigin": "https://player.yzzy37-play.vip"
  },
  {
    "id": "tvmovie-c1ac47889c1e0bb3",
    "title": {
      "zh": "索命鬼妈",
      "en": "索命鬼妈"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-c1ac47889c1e0bb3-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-d233a2d475d9e0b3",
    "title": {
      "zh": "开往悬崖的火车",
      "en": "开往悬崖的火车"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-d233a2d475d9e0b3-source.webp",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-3a0b5aa2978f4f68",
    "title": {
      "zh": "狄仁杰之不死军",
      "en": "狄仁杰之不死军"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-3a0b5aa2978f4f68-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-9aae90f9806db9a1",
    "title": {
      "zh": "忍者战争 黑狐 VS 将军乃忍者",
      "en": "忍者战争 黑狐 VS 将军乃忍者"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-9aae90f9806db9a1-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-77cab8e22f5891be",
    "title": {
      "zh": "揭秘日",
      "en": "揭秘日"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-77cab8e22f5891be-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-6c8eb38b1addc638",
    "title": {
      "zh": "后室",
      "en": "后室"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-6c8eb38b1addc638-source.webp",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-4188913acc9d1470",
    "title": {
      "zh": "绵羊侦探团",
      "en": "绵羊侦探团"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-4188913acc9d1470-source.webp",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-598cc769fb374cd4",
    "title": {
      "zh": "星球大战：曼达洛人与古古",
      "en": "星球大战：曼达洛人与古古"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-598cc769fb374cd4-source.webp",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-d07c25b0cfc983d2",
    "title": {
      "zh": "10间敢死队",
      "en": "10间敢死队"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-d07c25b0cfc983d2-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-036bb60b7f4785b6",
    "title": {
      "zh": "调音师",
      "en": "调音师"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-036bb60b7f4785b6-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-b01ef52a992f8b97",
    "title": {
      "zh": "NO.1",
      "en": "NO.1"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-b01ef52a992f8b97-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-9c7a5e97dcc378bb",
    "title": {
      "zh": "寂静的朋友",
      "en": "寂静的朋友"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-9c7a5e97dcc378bb-source.webp",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-85f13395eed3f176",
    "title": {
      "zh": "生日礼物",
      "en": "生日礼物"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-85f13395eed3f176-source.webp",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-747f6964260897de",
    "title": {
      "zh": "爱上透明的你",
      "en": "爱上透明的你"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-747f6964260897de-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-0f47c77d9f9c4f44",
    "title": {
      "zh": "美味的制作方法",
      "en": "美味的制作方法"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-0f47c77d9f9c4f44-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-b649e358dc54baeb",
    "title": {
      "zh": "火遮眼",
      "en": "火遮眼"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-b649e358dc54baeb-source.webp",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-c90ef1cc865f40f7",
    "title": {
      "zh": "德瓦克先生，你相信天使吗？",
      "en": "德瓦克先生，你相信天使吗？"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-c90ef1cc865f40f7-source.webp",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-d5aaa245795ca92e",
    "title": {
      "zh": "给阿嬷的情书",
      "en": "给阿嬷的情书"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-d5aaa245795ca92e-source.jpg",
    "sourceOrigin": "https://fengbao13.com"
  },
  {
    "id": "tvmovie-cc2baf38d4840389",
    "title": {
      "zh": "夜行司机",
      "en": "夜行司机"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-cc2baf38d4840389-source.jpg",
    "sourceOrigin": "https://cdn.yzzy30-play.com"
  },
  {
    "id": "tvmovie-72e70e7f924003d2",
    "title": {
      "zh": "幸福圣诞在迪士尼：愿望成真之旅",
      "en": "幸福圣诞在迪士尼：愿望成真之旅"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-72e70e7f924003d2-source.jpg",
    "sourceOrigin": "https://fengbao13.com"
  },
  {
    "id": "tvmovie-cf3b260f3ab65114",
    "title": {
      "zh": "枕边秘密",
      "en": "枕边秘密"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-cf3b260f3ab65114-source.webp",
    "sourceOrigin": "https://player.yzzy37-play.vip"
  },
  {
    "id": "tvmovie-0c817abf5043df92",
    "title": {
      "zh": "圣诞邪邻",
      "en": "圣诞邪邻"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-0c817abf5043df92-source.jpg",
    "sourceOrigin": "https://player.yzzyvip-35.com"
  },
  {
    "id": "tvmovie-0ecd53d5eb23daa8",
    "title": {
      "zh": "鬼裙",
      "en": "鬼裙"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-0ecd53d5eb23daa8-source.jpg",
    "sourceOrigin": "https://player.yzzy37-play.vip"
  },
  {
    "id": "tvmovie-408263f2aff61705",
    "title": {
      "zh": "手中鸟",
      "en": "手中鸟"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-408263f2aff61705-source.jpg",
    "sourceOrigin": "https://cdn.yzzy30-play.com"
  },
  {
    "id": "tvmovie-582832be010e18d8",
    "title": {
      "zh": "烽烟未尽",
      "en": "烽烟未尽"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-582832be010e18d8-source.jpg",
    "sourceOrigin": "https://cdn.yzzy30-play.com"
  },
  {
    "id": "tvmovie-c0d8a7a61c5ff424",
    "title": {
      "zh": "晚安，晚安",
      "en": "晚安，晚安"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-c0d8a7a61c5ff424-source.jpg",
    "sourceOrigin": "https://cdn.yzzy30-play.com"
  },
  {
    "id": "tvmovie-a95054477c01e3bb",
    "title": {
      "zh": "冥目",
      "en": "冥目"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-a95054477c01e3bb-source.jpg",
    "sourceOrigin": "https://player.yzzy37-play.vip"
  },
  {
    "id": "tvmovie-9b059ba5c13ecb4e",
    "title": {
      "zh": "风雪同舟",
      "en": "风雪同舟"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-9b059ba5c13ecb4e-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-c294f179ae8bc5f9",
    "title": {
      "zh": "南洋秘术2",
      "en": "南洋秘术2"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-c294f179ae8bc5f9-source.webp",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-6b6309b5a899f72e",
    "title": {
      "zh": "人格",
      "en": "人格"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-6b6309b5a899f72e-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-42af4fb217ed7423",
    "title": {
      "zh": "疯狂魔幻墨西哥",
      "en": "疯狂魔幻墨西哥"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-42af4fb217ed7423-source.jpg",
    "sourceOrigin": "https://vod.ffzy-bofang.com"
  },
  {
    "id": "tvmovie-02206955cb53aa52",
    "title": {
      "zh": "陌生人：第三章",
      "en": "陌生人：第三章"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-02206955cb53aa52-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-a687868f9bf0a6a4",
    "title": {
      "zh": "洗净",
      "en": "洗净"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-a687868f9bf0a6a4-source.jpg",
    "sourceOrigin": "https://vod.ffzy-bofang.com"
  },
  {
    "id": "tvmovie-64d30c730e76c94c",
    "title": {
      "zh": "士业武士～重振专家～",
      "en": "士业武士～重振专家～"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-64d30c730e76c94c-source.jpg",
    "sourceOrigin": "https://vod.ffzy-bofang.com"
  },
  {
    "id": "tvmovie-be1feeac4e461a0b",
    "title": {
      "zh": "地下城的怪物先生",
      "en": "地下城的怪物先生"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-be1feeac4e461a0b-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-a7816ac89c2c46f8",
    "title": {
      "zh": "消失的一方",
      "en": "消失的一方"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-a7816ac89c2c46f8-source.jpg",
    "sourceOrigin": "https://vod.ffzy-bofang.com"
  },
  {
    "id": "tvmovie-6e10f312d459ec75",
    "title": {
      "zh": "棕熊！！",
      "en": "棕熊！！"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-6e10f312d459ec75-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-c75fec3c9c080985",
    "title": {
      "zh": "蛇窝",
      "en": "蛇窝"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-c75fec3c9c080985-source.png",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-d655cae23d56e644",
    "title": {
      "zh": "杀我兄弟之人",
      "en": "杀我兄弟之人"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-d655cae23d56e644-source.jpg",
    "sourceOrigin": "https://v.fengbao14.com"
  },
  {
    "id": "tvmovie-b14fdc4366b3bebe",
    "title": {
      "zh": "不洁之夜",
      "en": "不洁之夜"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-b14fdc4366b3bebe-source.jpg",
    "sourceOrigin": "https://v.fengbao14.com"
  },
  {
    "id": "tvmovie-30c00cd5a7749cfb",
    "title": {
      "zh": "设计师",
      "en": "设计师"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-30c00cd5a7749cfb-source.jpg",
    "sourceOrigin": "https://v.fengbao14.com"
  },
  {
    "id": "tvmovie-98be15b1dda287ce",
    "title": {
      "zh": "疍家风云",
      "en": "疍家风云"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-98be15b1dda287ce-source.jpg",
    "sourceOrigin": "https://svip.yzzy33-play.vip"
  },
  {
    "id": "tvmovie-ab8a368cbe5bf5d2",
    "title": {
      "zh": "布偶奇遇记：棒棒礼物过佳节",
      "en": "布偶奇遇记：棒棒礼物过佳节"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-ab8a368cbe5bf5d2-source.jpg",
    "sourceOrigin": "https://cdn.yzzy31-play.com"
  },
  {
    "id": "tvmovie-32c960957653e93b",
    "title": {
      "zh": "私家侦探",
      "en": "私家侦探"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-32c960957653e93b-source.jpg",
    "sourceOrigin": "https://cdn7.ryplay7.com"
  },
  {
    "id": "tvmovie-a86f1a2dd00181c5",
    "title": {
      "zh": "浪逃鲨",
      "en": "浪逃鲨"
    },
    "year": 2021,
    "posterUrl": "/tv/posters/direct-tvmovie-a86f1a2dd00181c5-source.jpg",
    "sourceOrigin": "https://cdn1.ryplay1.com"
  },
  {
    "id": "tvmovie-6449972999495610",
    "title": {
      "zh": "盲山",
      "en": "盲山"
    },
    "year": 2007,
    "posterUrl": "/tv/posters/direct-tvmovie-6449972999495610-source.jpg",
    "sourceOrigin": "https://cdn7.ryplay7.com"
  },
  {
    "id": "tvmovie-ad4b6bbaefc40736",
    "title": {
      "zh": "十四和四十",
      "en": "十四和四十"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-ad4b6bbaefc40736-source.webp",
    "sourceOrigin": "https://cdn7.ryplay7.com"
  },
  {
    "id": "tvmovie-6e735179ca5e756c",
    "title": {
      "zh": "歪打正好",
      "en": "歪打正好"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-6e735179ca5e756c-source.webp",
    "sourceOrigin": "https://cdn7.ryplay7.com"
  },
  {
    "id": "tvmovie-0eae2889a1034c8f",
    "title": {
      "zh": "扫黑·决战",
      "en": "扫黑·决战"
    },
    "year": 2021,
    "posterUrl": "/tv/posters/direct-tvmovie-0eae2889a1034c8f-source.jpg",
    "sourceOrigin": "https://cdn7.ryplay7.com"
  },
  {
    "id": "tvmovie-bd973d03797693b3",
    "title": {
      "zh": "超新约全书",
      "en": "超新约全书"
    },
    "year": 2015,
    "posterUrl": "/tv/posters/direct-tvmovie-bd973d03797693b3-source.jpg",
    "sourceOrigin": "https://cdn7.ryplay7.com"
  },
  {
    "id": "tvmovie-674f67199968c532",
    "title": {
      "zh": "长大成人",
      "en": "长大成人"
    },
    "year": 1997,
    "posterUrl": "/tv/posters/direct-tvmovie-674f67199968c532-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-b07b6fe708e98fac",
    "title": {
      "zh": "黄河见证",
      "en": "黄河见证"
    },
    "year": 2016,
    "posterUrl": "/tv/posters/direct-tvmovie-b07b6fe708e98fac-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-ebf3f2a4d039eee1",
    "title": {
      "zh": "设计未来",
      "en": "设计未来"
    },
    "year": 2014,
    "posterUrl": "/tv/posters/direct-tvmovie-ebf3f2a4d039eee1-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-59a81a10be6cf218",
    "title": {
      "zh": "恋恋有声",
      "en": "恋恋有声"
    },
    "year": 2017,
    "posterUrl": "/tv/posters/direct-tvmovie-59a81a10be6cf218-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-558fe542a30c997b",
    "title": {
      "zh": "胭脂杀手",
      "en": "胭脂杀手"
    },
    "year": 1983,
    "posterUrl": "/tv/posters/direct-tvmovie-558fe542a30c997b-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-be5951adc6dc4b3d",
    "title": {
      "zh": "城市战士",
      "en": "城市战士"
    },
    "year": 2012,
    "posterUrl": "/tv/posters/direct-tvmovie-be5951adc6dc4b3d-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-84fe8e2ef143a08a",
    "title": {
      "zh": "六月与弓箭",
      "en": "六月与弓箭"
    },
    "year": 2017,
    "posterUrl": "/tv/posters/direct-tvmovie-84fe8e2ef143a08a-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "rank-movie-36618556",
    "title": {
      "zh": "编个丈夫",
      "en": "编个丈夫"
    },
    "year": 2026,
    "posterUrl": "/tv/rankings/douban-36618556.jpg",
    "sourceOrigin": "https://ukzyvod3.ukubf5.com"
  },
  {
    "id": "rank-movie-24750126",
    "title": {
      "zh": "荒蛮故事",
      "en": "Relatos salvajes"
    },
    "year": 2014,
    "posterUrl": "/tv/rankings/douban-24750126.jpg",
    "sourceOrigin": "https://vip.ffzy-play7.com"
  },
  {
    "id": "rank-movie-25773932",
    "title": {
      "zh": "爆裂鼓手",
      "en": "Whiplash"
    },
    "year": 2014,
    "posterUrl": "/tv/rankings/douban-25773932.jpg",
    "sourceOrigin": "https://vip.ffzy-play7.com"
  },
  {
    "id": "rank-movie-1294438",
    "title": {
      "zh": "假面",
      "en": "Persona"
    },
    "year": 1966,
    "posterUrl": "/tv/rankings/douban-1294438.jpg",
    "sourceOrigin": "https://vip.ffzy-play7.com"
  },
  {
    "id": "tvmovie-21637bc20bb25a23",
    "title": {
      "zh": "借脸",
      "en": "借脸"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-21637bc20bb25a23-source.png",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-ef1b281722446bed",
    "title": {
      "zh": "家1",
      "en": "家1"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-ef1b281722446bed-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-37c83fa4d2f5facd",
    "title": {
      "zh": "中国兵王·绝密任务",
      "en": "中国兵王·绝密任务"
    },
    "year": 2022,
    "posterUrl": "/tv/posters/direct-tvmovie-37c83fa4d2f5facd-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-3a8b569ecb385ff8",
    "title": {
      "zh": "港城大劫案",
      "en": "港城大劫案"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-3a8b569ecb385ff8-source.png",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-87cfdc9f45dfadf2",
    "title": {
      "zh": "废用身",
      "en": "废用身"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-87cfdc9f45dfadf2-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-4f2a88cb7f6e1653",
    "title": {
      "zh": "公主坡之人生无憾",
      "en": "公主坡之人生无憾"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-4f2a88cb7f6e1653-source.png",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-8a32bb0f178a102e",
    "title": {
      "zh": "盛夏的告别",
      "en": "盛夏的告别"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-8a32bb0f178a102e-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-ffecabf9626f4a2c",
    "title": {
      "zh": "生化危机：爆发夜",
      "en": "生化危机：爆发夜"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-ffecabf9626f4a2c-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-f49a7e65f5e405ba",
    "title": {
      "zh": "杀人鲸22026",
      "en": "杀人鲸22026"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-f49a7e65f5e405ba-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-f1d5ff7bbab7d4cf",
    "title": {
      "zh": "摇滚老男孩",
      "en": "摇滚老男孩"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-f1d5ff7bbab7d4cf-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-83bd2c4524367434",
    "title": {
      "zh": "你的错误：伦敦版",
      "en": "你的错误：伦敦版"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-83bd2c4524367434-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-f692e1686a30f4fb",
    "title": {
      "zh": "疯狂喜剧人",
      "en": "疯狂喜剧人"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-f692e1686a30f4fb-source.webp",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-4746b35835184c4b",
    "title": {
      "zh": "基卡",
      "en": "基卡"
    },
    "year": 1993,
    "posterUrl": "/tv/posters/direct-tvmovie-4746b35835184c4b-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-66781055e62c7e02",
    "title": {
      "zh": "奥德赛",
      "en": "奥德赛"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-66781055e62c7e02-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-30a463755193533d",
    "title": {
      "zh": "罗斯",
      "en": "罗斯"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-30a463755193533d-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-7d3e933f2f4dbb13",
    "title": {
      "zh": "仲冬假期",
      "en": "仲冬假期"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-7d3e933f2f4dbb13-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-e239c3451ebe5298",
    "title": {
      "zh": "奔跑吧紫溪",
      "en": "奔跑吧紫溪"
    },
    "year": 2021,
    "posterUrl": "/tv/posters/direct-tvmovie-e239c3451ebe5298-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-dc81037c64c02643",
    "title": {
      "zh": "吝啬鬼",
      "en": "吝啬鬼"
    },
    "year": 2016,
    "posterUrl": "/tv/posters/direct-tvmovie-dc81037c64c02643-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-cd44791df89e1f4e",
    "title": {
      "zh": "灵魂摆渡·天女之梦",
      "en": "灵魂摆渡·天女之梦"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-cd44791df89e1f4e-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-06b401ea1c7addf8",
    "title": {
      "zh": "隐秘的局中局",
      "en": "隐秘的局中局"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-06b401ea1c7addf8-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-35d1434a8923b25a",
    "title": {
      "zh": "无微不至",
      "en": "无微不至"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-35d1434a8923b25a-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-e6d919f56d6c1fca",
    "title": {
      "zh": "斩毒行动",
      "en": "斩毒行动"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-e6d919f56d6c1fca-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-6f7fe155aa5f6772",
    "title": {
      "zh": "消失的人",
      "en": "消失的人"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-6f7fe155aa5f6772-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-85cdeb2375b76339",
    "title": {
      "zh": "毒战行动",
      "en": "毒战行动"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-85cdeb2375b76339-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-07bc1fe2a8263410",
    "title": {
      "zh": "蜘蛛侠：崭新之日",
      "en": "蜘蛛侠：崭新之日"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-07bc1fe2a8263410-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-0373959a1ed4f2d8",
    "title": {
      "zh": "血亲兄弟",
      "en": "血亲兄弟"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-0373959a1ed4f2d8-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-3d2edf27391bb48c",
    "title": {
      "zh": "限时营救",
      "en": "限时营救"
    },
    "year": 2021,
    "posterUrl": "/tv/posters/direct-tvmovie-3d2edf27391bb48c-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-123e5f70b5367189",
    "title": {
      "zh": "谎岛美人鱼",
      "en": "谎岛美人鱼"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-123e5f70b5367189-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-e8d84438292c06b3",
    "title": {
      "zh": "蓝调之歌",
      "en": "蓝调之歌"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-e8d84438292c06b3-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-4c833c7db63cef56",
    "title": {
      "zh": "甜蜜逆转",
      "en": "甜蜜逆转"
    },
    "year": 2023,
    "posterUrl": "/tv/posters/direct-tvmovie-4c833c7db63cef56-source.webp",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-e21bf67363f8ec13",
    "title": {
      "zh": "金鸡一朵云",
      "en": "金鸡一朵云"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-e21bf67363f8ec13-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-3a28873ce3c12688",
    "title": {
      "zh": "苍雪麒麟",
      "en": "苍雪麒麟"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-3a28873ce3c12688-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-32336f79a5333fda",
    "title": {
      "zh": "不死真相",
      "en": "不死真相"
    },
    "year": 2022,
    "posterUrl": "/tv/posters/direct-tvmovie-32336f79a5333fda-source.webp",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-18d1b5e87047e98a",
    "title": {
      "zh": "求药",
      "en": "求药"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-18d1b5e87047e98a-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-9c3d36491349c793",
    "title": {
      "zh": "短兵少年",
      "en": "短兵少年"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-9c3d36491349c793-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-bdf02d8c3f62c435",
    "title": {
      "zh": "头号粉丝",
      "en": "头号粉丝"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-bdf02d8c3f62c435-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-6809d663a478f2f6",
    "title": {
      "zh": "山竹刀",
      "en": "山竹刀"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-6809d663a478f2f6-source.webp",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-4f6eaddc41f7a98d",
    "title": {
      "zh": "失控的关系",
      "en": "失控的关系"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-4f6eaddc41f7a98d-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-99795985a8d69ca4",
    "title": {
      "zh": "求救信号",
      "en": "求救信号"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-99795985a8d69ca4-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-521f86a7f6299029",
    "title": {
      "zh": "城南老街新戏",
      "en": "城南老街新戏"
    },
    "year": 2022,
    "posterUrl": "/tv/posters/direct-tvmovie-521f86a7f6299029-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-8332cf2bc03a62cc",
    "title": {
      "zh": "浴血忠魂",
      "en": "浴血忠魂"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-8332cf2bc03a62cc-source.webp",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-eeff68f854f86293",
    "title": {
      "zh": "黑球",
      "en": "黑球"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-eeff68f854f86293-source.webp",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-28e33ab4247ab711",
    "title": {
      "zh": "蝴蝶楼·惊魂",
      "en": "蝴蝶楼·惊魂"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-28e33ab4247ab711-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-03236f17b1bcaa1d",
    "title": {
      "zh": "风险社会",
      "en": "风险社会"
    },
    "year": 2023,
    "posterUrl": "/tv/posters/direct-tvmovie-03236f17b1bcaa1d-source.webp",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-f235740e8fa00ad3",
    "title": {
      "zh": "天使航班电影版",
      "en": "天使航班电影版"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-f235740e8fa00ad3-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-7606566ff9310f25",
    "title": {
      "zh": "欧盟制造",
      "en": "欧盟制造"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-7606566ff9310f25-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-fc58428145b439f8",
    "title": {
      "zh": "热血篮球之永不放弃",
      "en": "热血篮球之永不放弃"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-fc58428145b439f8-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-7ee97efe5cb13f64",
    "title": {
      "zh": "灵猪降妖",
      "en": "灵猪降妖"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-7ee97efe5cb13f64-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-0477d77a42a00990",
    "title": {
      "zh": "逃出夺命镇",
      "en": "逃出夺命镇"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-0477d77a42a00990-source.webp",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-a82cb14822fb987e",
    "title": {
      "zh": "雪子",
      "en": "雪子"
    },
    "year": 2024,
    "posterUrl": "/tv/posters/direct-tvmovie-a82cb14822fb987e-source.webp",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-28df4c3fa74cb78e",
    "title": {
      "zh": "黄金神威",
      "en": "黄金神威"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-28df4c3fa74cb78e-source.webp",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-2c81a876dc1c64fe",
    "title": {
      "zh": "纽伦堡",
      "en": "纽伦堡"
    },
    "year": 2023,
    "posterUrl": "/tv/posters/direct-tvmovie-2c81a876dc1c64fe-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-4aa832b03baef5ba",
    "title": {
      "zh": "永不改变！",
      "en": "永不改变！"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-4aa832b03baef5ba-source.webp",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-2f9f002f4252fd48",
    "title": {
      "zh": "江湖格斗家",
      "en": "江湖格斗家"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-2f9f002f4252fd48-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-3d5f8063b7b20964",
    "title": {
      "zh": "导火线",
      "en": "导火线"
    },
    "year": 2007,
    "posterUrl": "/tv/posters/direct-tvmovie-3d5f8063b7b20964-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-77403ecee7653168",
    "title": {
      "zh": "征服者",
      "en": "征服者"
    },
    "year": 1995,
    "posterUrl": "/tv/posters/direct-tvmovie-77403ecee7653168-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-56c2cd2198c2ce44",
    "title": {
      "zh": "不过是上班",
      "en": "不过是上班"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-56c2cd2198c2ce44-source.webp",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-ecc864656c531e53",
    "title": {
      "zh": "恶战",
      "en": "恶战"
    },
    "year": 2014,
    "posterUrl": "/tv/posters/direct-tvmovie-ecc864656c531e53-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-ec27a65c9d298afc",
    "title": {
      "zh": "捆绑上天堂",
      "en": "捆绑上天堂"
    },
    "year": 2024,
    "posterUrl": "/tv/posters/direct-tvmovie-ec27a65c9d298afc-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-0dc631e8add590b4",
    "title": {
      "zh": "我不好惹3",
      "en": "我不好惹3"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-0dc631e8add590b4-source.jpg",
    "sourceOrigin": "https://vod.ffzy-bofang.com"
  },
  {
    "id": "tvmovie-112282f70c11e9bd",
    "title": {
      "zh": "荒山野店",
      "en": "荒山野店"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-112282f70c11e9bd-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-946cac94342a0a2b",
    "title": {
      "zh": "盗梦特工：直播网红中邪事件",
      "en": "盗梦特工：直播网红中邪事件"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-946cac94342a0a2b-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-b0e4bedf6497bca9",
    "title": {
      "zh": "野兽之心",
      "en": "野兽之心"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-b0e4bedf6497bca9-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-3d204a7af7a92e02",
    "title": {
      "zh": "平安夜，杀人夜",
      "en": "平安夜，杀人夜"
    },
    "year": 1984,
    "posterUrl": "/tv/posters/direct-tvmovie-3d204a7af7a92e02-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-59d886435cc0124d",
    "title": {
      "zh": "逆风草",
      "en": "逆风草"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-59d886435cc0124d-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-38fd2a827d561ae3",
    "title": {
      "zh": "白色花果",
      "en": "白色花果"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-38fd2a827d561ae3-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-643e8a61e235ec45",
    "title": {
      "zh": "疯癫和尚之幻境传说",
      "en": "疯癫和尚之幻境传说"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-643e8a61e235ec45-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-e4e9ae27e78fef72",
    "title": {
      "zh": "挫败的人生劫案",
      "en": "挫败的人生劫案"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-e4e9ae27e78fef72-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-d9c51b93449828c1",
    "title": {
      "zh": "铁笼斗士",
      "en": "铁笼斗士"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-d9c51b93449828c1-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-d9b4143b26a8c350",
    "title": {
      "zh": "南瓜赛舟会之恋",
      "en": "南瓜赛舟会之恋"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-d9b4143b26a8c350-source.jpg",
    "sourceOrigin": "https://player.yzzy37-play.vip"
  },
  {
    "id": "tvmovie-ba08e5b71d6b24d9",
    "title": {
      "zh": "大伯：殤胎祭",
      "en": "大伯：殤胎祭"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-ba08e5b71d6b24d9-source.webp",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-83dad0b0836edf34",
    "title": {
      "zh": "客房服务",
      "en": "客房服务"
    },
    "year": 2024,
    "posterUrl": "/tv/posters/direct-tvmovie-83dad0b0836edf34-source.webp",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-24df3b463df31b3c",
    "title": {
      "zh": "水与茴香",
      "en": "水与茴香"
    },
    "year": 2022,
    "posterUrl": "/tv/posters/direct-tvmovie-24df3b463df31b3c-source.webp",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-fb7cc5f53b2907bf",
    "title": {
      "zh": "做个有钱人",
      "en": "做个有钱人"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-fb7cc5f53b2907bf-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-6e3392b0106b52d2",
    "title": {
      "zh": "青春格式塔崩坏",
      "en": "青春格式塔崩坏"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-6e3392b0106b52d2-source.jpg",
    "sourceOrigin": "https://vod.ffzy-bofang.com"
  },
  {
    "id": "tvmovie-97baf09d9cc25711",
    "title": {
      "zh": "敢死队4：最终章",
      "en": "敢死队4：最终章"
    },
    "year": 2023,
    "posterUrl": "/tv/posters/direct-tvmovie-97baf09d9cc25711-source.jpg",
    "sourceOrigin": "https://play.modujx12.com"
  },
  {
    "id": "tvmovie-eaf0190b78672a9d",
    "title": {
      "zh": "诡岭迷窟",
      "en": "诡岭迷窟"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-eaf0190b78672a9d-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-13f57e458af499e9",
    "title": {
      "zh": "敦煌英雄",
      "en": "敦煌英雄"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-13f57e458af499e9-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-eb2ad65a6808a18d",
    "title": {
      "zh": "促织",
      "en": "促织"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-eb2ad65a6808a18d-source.png",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-fd3d5e92f873e8ec",
    "title": {
      "zh": "一般人物",
      "en": "一般人物"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-fd3d5e92f873e8ec-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-d949eb8d16ab382d",
    "title": {
      "zh": "破暗",
      "en": "破暗"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-d949eb8d16ab382d-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-3f90e3a8a20606d7",
    "title": {
      "zh": "浴血困牛山",
      "en": "浴血困牛山"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-3f90e3a8a20606d7-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-dfa3a40e6d9635e1",
    "title": {
      "zh": "埃德蒙·肯珀",
      "en": "埃德蒙·肯珀"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-dfa3a40e6d9635e1-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-82f69284c1ad988e",
    "title": {
      "zh": "金与野狗",
      "en": "金与野狗"
    },
    "year": 2024,
    "posterUrl": "/tv/posters/direct-tvmovie-82f69284c1ad988e-source.webp",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-307c18cb9caee289",
    "title": {
      "zh": "献给邪恶",
      "en": "献给邪恶"
    },
    "year": 2022,
    "posterUrl": "/tv/posters/direct-tvmovie-307c18cb9caee289-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-9cee372b77001e93",
    "title": {
      "zh": "血屋之谜",
      "en": "血屋之谜"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-9cee372b77001e93-source.webp",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-84477c5be2e432fa",
    "title": {
      "zh": "保护者",
      "en": "保护者"
    },
    "year": 2022,
    "posterUrl": "/tv/posters/direct-tvmovie-84477c5be2e432fa-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-c1c86629717b42fc",
    "title": {
      "zh": "托尼·欣奇克利夫：亲民一哥",
      "en": "托尼·欣奇克利夫：亲民一哥"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-c1c86629717b42fc-source.webp",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-5fd43e496c8232bb",
    "title": {
      "zh": "墙头记之少儿篇",
      "en": "墙头记之少儿篇"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-5fd43e496c8232bb-source.webp",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-bb2726570ea6cf48",
    "title": {
      "zh": "青铜天门之楼兰星骸",
      "en": "青铜天门之楼兰星骸"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-bb2726570ea6cf48-source.png",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-8f9efb9210955688",
    "title": {
      "zh": "东北警察故事3",
      "en": "东北警察故事3"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-8f9efb9210955688-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-fcf6d62d3979a09d",
    "title": {
      "zh": "丛林猎凶",
      "en": "丛林猎凶"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-fcf6d62d3979a09d-source.webp",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-6116d6f28e968989",
    "title": {
      "zh": "他年她日",
      "en": "他年她日"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-6116d6f28e968989-source.webp",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-0007f5a2cd19138a",
    "title": {
      "zh": "撞大运",
      "en": "撞大运"
    },
    "year": 2024,
    "posterUrl": "/tv/posters/direct-tvmovie-0007f5a2cd19138a-source.png",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-1585847f1dbfea53",
    "title": {
      "zh": "禁忌的欢愉",
      "en": "禁忌的欢愉"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-1585847f1dbfea53-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-794633fda2018429",
    "title": {
      "zh": "凯莉·米洛：Tension巡回演唱会",
      "en": "凯莉·米洛：Tension巡回演唱会"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-794633fda2018429-source.webp",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-3343c3bf49a30d1a",
    "title": {
      "zh": "白天是阿波罗，晚上是雅典娜",
      "en": "白天是阿波罗，晚上是雅典娜"
    },
    "year": 2024,
    "posterUrl": "/tv/posters/direct-tvmovie-3343c3bf49a30d1a-source.webp",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-ac551f9157bf2c88",
    "title": {
      "zh": "祥赌必赢",
      "en": "祥赌必赢"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-ac551f9157bf2c88-source.webp",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-2ed3bf5e433a122c",
    "title": {
      "zh": "阳光女子合唱团",
      "en": "阳光女子合唱团"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-2ed3bf5e433a122c-source.webp",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-4cffc5c72a229fb1",
    "title": {
      "zh": "夜王",
      "en": "夜王"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-4cffc5c72a229fb1-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-0c4f9e33b7c1225c",
    "title": {
      "zh": "热血江湖",
      "en": "热血江湖"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-0c4f9e33b7c1225c-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-78ab4b631504b133",
    "title": {
      "zh": "怒杀",
      "en": "怒杀"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-78ab4b631504b133-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-72c0f7b28663b9f5",
    "title": {
      "zh": "阿颖",
      "en": "阿颖"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-72c0f7b28663b9f5-source.png",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-dc47d0e771bfd6db",
    "title": {
      "zh": "挽救计划",
      "en": "挽救计划"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-dc47d0e771bfd6db-source.webp",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-bc7cd219c287ca76",
    "title": {
      "zh": "白发魔女传之玉罗刹",
      "en": "白发魔女传之玉罗刹"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-bc7cd219c287ca76-source.webp",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-5f3ee1c7f58273c1",
    "title": {
      "zh": "神笔奇奇",
      "en": "神笔奇奇"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-5f3ee1c7f58273c1-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-28aa1743f33c91f3",
    "title": {
      "zh": "湖海迷情",
      "en": "湖海迷情"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-28aa1743f33c91f3-source.webp",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-b5acabfc57863c60",
    "title": {
      "zh": "四渡",
      "en": "四渡"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-b5acabfc57863c60-source.webp",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-20fa84b32a0f6892",
    "title": {
      "zh": "她的山间夏日",
      "en": "她的山间夏日"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-20fa84b32a0f6892-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-89cad2b30c7a9ae3",
    "title": {
      "zh": "八面埋伏",
      "en": "八面埋伏"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-89cad2b30c7a9ae3-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-02605487fd2e1fa1",
    "title": {
      "zh": "我的心愿",
      "en": "我的心愿"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-02605487fd2e1fa1-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-759bc925750629a0",
    "title": {
      "zh": "双枪红娘子",
      "en": "双枪红娘子"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-759bc925750629a0-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-540076d06a5ce48e",
    "title": {
      "zh": "绝地密令",
      "en": "绝地密令"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-540076d06a5ce48e-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-51b7cc2470384d7e",
    "title": {
      "zh": "OPTI",
      "en": "OPTI"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-51b7cc2470384d7e-source.webp",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-0e69dd7db3ece378",
    "title": {
      "zh": "勇者无疆",
      "en": "勇者无疆"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-0e69dd7db3ece378-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-d67e89c6638d2704",
    "title": {
      "zh": "时间戳",
      "en": "时间戳"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-d67e89c6638d2704-source.webp",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-8df6b89a203ce132",
    "title": {
      "zh": "飙速劫案",
      "en": "飙速劫案"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-8df6b89a203ce132-source.webp",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-ad9a52048ab9a826",
    "title": {
      "zh": "嘉陵江上",
      "en": "嘉陵江上"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-ad9a52048ab9a826-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-e66f1202a1f32829",
    "title": {
      "zh": "珀拉",
      "en": "珀拉"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-e66f1202a1f32829-source.webp",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-6cf372e77c1aaad2",
    "title": {
      "zh": "镖人：风起大漠",
      "en": "镖人：风起大漠"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-6cf372e77c1aaad2-source.webp",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-d6a5f3bfa6a75c99",
    "title": {
      "zh": "奇异世界历险记",
      "en": "奇异世界历险记"
    },
    "year": 2021,
    "posterUrl": "/tv/posters/direct-tvmovie-d6a5f3bfa6a75c99-source.webp",
    "sourceOrigin": "https://play.modujx10.com"
  },
  {
    "id": "tvmovie-c90dcfd2947813ae",
    "title": {
      "zh": "梦想",
      "en": "梦想"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-c90dcfd2947813ae-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-8e06b341a3d845b2",
    "title": {
      "zh": "戴高乐之战：我写下你的名字",
      "en": "戴高乐之战：我写下你的名字"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-8e06b341a3d845b2-source.webp",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-56a67d8d7328db1a",
    "title": {
      "zh": "艾伦",
      "en": "艾伦"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-56a67d8d7328db1a-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-bf81b324dd86536e",
    "title": {
      "zh": "冬旅人",
      "en": "冬旅人"
    },
    "year": 2024,
    "posterUrl": "/tv/posters/direct-tvmovie-bf81b324dd86536e-source.webp",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-251794e6cc12a78a",
    "title": {
      "zh": "珠事吉祥",
      "en": "珠事吉祥"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-251794e6cc12a78a-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-e906838d556c9ee5",
    "title": {
      "zh": "吃饱睡足等幸福～早春养生篇～",
      "en": "吃饱睡足等幸福～早春养生篇～"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-e906838d556c9ee5-source.webp",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-bc376d49582bb1df",
    "title": {
      "zh": "速战速决",
      "en": "速战速决"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-bc376d49582bb1df-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-9fe114c2fc22292d",
    "title": {
      "zh": "你是我的英雄",
      "en": "你是我的英雄"
    },
    "year": 2024,
    "posterUrl": "/tv/posters/direct-tvmovie-9fe114c2fc22292d-source.webp",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-bc6957c4dc96cc60",
    "title": {
      "zh": "罗宾汉之死",
      "en": "罗宾汉之死"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-bc6957c4dc96cc60-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-068f6e6a0fdbc286",
    "title": {
      "zh": "爱神与死神",
      "en": "爱神与死神"
    },
    "year": 1969,
    "posterUrl": "/tv/posters/direct-tvmovie-068f6e6a0fdbc286-source.webp",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-cf677b8f5012cb6b",
    "title": {
      "zh": "危城兄弟",
      "en": "危城兄弟"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-cf677b8f5012cb6b-source.webp",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-f2a8a8913d9a07d6",
    "title": {
      "zh": "奇谭：纸刃渡荒墟",
      "en": "奇谭：纸刃渡荒墟"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-f2a8a8913d9a07d6-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-edbffb726b148cda",
    "title": {
      "zh": "庄蹻演义",
      "en": "庄蹻演义"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-edbffb726b148cda-source.webp",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-72708206d46014d5",
    "title": {
      "zh": "枫",
      "en": "枫"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-72708206d46014d5-source.webp",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-262b666ad42cf408",
    "title": {
      "zh": "与你同程",
      "en": "与你同程"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-262b666ad42cf408-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-0f84a7dfb8f356f1",
    "title": {
      "zh": "惊夜有囍",
      "en": "惊夜有囍"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-0f84a7dfb8f356f1-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-33ea2ebb8b12ed74",
    "title": {
      "zh": "超凡战队",
      "en": "超凡战队"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-33ea2ebb8b12ed74-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-d439039dfb198166",
    "title": {
      "zh": "出入平安",
      "en": "出入平安"
    },
    "year": 2024,
    "posterUrl": "/tv/posters/direct-tvmovie-d439039dfb198166-source.webp",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-8e423bd206d3df4d",
    "title": {
      "zh": "那年我们18岁",
      "en": "那年我们18岁"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-8e423bd206d3df4d-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-e584817519fa76b0",
    "title": {
      "zh": "校歌英雄",
      "en": "校歌英雄"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-e584817519fa76b0-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-fa98ee8ac9015c4f",
    "title": {
      "zh": "疑婴夜生",
      "en": "疑婴夜生"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-fa98ee8ac9015c4f-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-b0d0704075ac2239",
    "title": {
      "zh": "烈焰狂沙",
      "en": "烈焰狂沙"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-b0d0704075ac2239-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-7ae8c908921aba04",
    "title": {
      "zh": "我的学姐是青蛇",
      "en": "我的学姐是青蛇"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-7ae8c908921aba04-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-e161ffe5e0acd0de",
    "title": {
      "zh": "铁锤的春天",
      "en": "铁锤的春天"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-e161ffe5e0acd0de-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-6b636f3139bcbc93",
    "title": {
      "zh": "郊区男孩3",
      "en": "郊区男孩3"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-6b636f3139bcbc93-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-5849cf5ee1546d49",
    "title": {
      "zh": "沉默不该有的样子",
      "en": "沉默不该有的样子"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-5849cf5ee1546d49-source.webp",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-4dec074c5e637acc",
    "title": {
      "zh": "指挥的提线",
      "en": "指挥的提线"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-4dec074c5e637acc-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-5e0f2df3a462a91d",
    "title": {
      "zh": "幕末传新解",
      "en": "幕末传新解"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-5e0f2df3a462a91d-source.webp",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-693a5660296f6fd3",
    "title": {
      "zh": "爱的恋习生",
      "en": "爱的恋习生"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-693a5660296f6fd3-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-8efe9f69a944b763",
    "title": {
      "zh": "芭蕾囚局",
      "en": "芭蕾囚局"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-8efe9f69a944b763-source.webp",
    "sourceOrigin": "https://vod.ffzy-bofang.com"
  },
  {
    "id": "tvmovie-9f25abe05ee27ab1",
    "title": {
      "zh": "战神戚继光之不让江山",
      "en": "战神戚继光之不让江山"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-9f25abe05ee27ab1-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-17c728e2d0f1e4e9",
    "title": {
      "zh": "年会不能停！2",
      "en": "年会不能停！2"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-17c728e2d0f1e4e9-source.jpg",
    "sourceOrigin": "https://play.modujx17.com"
  },
  {
    "id": "tvmovie-c7e8c7152c88f9e8",
    "title": {
      "zh": "老婆，我爱你！",
      "en": "老婆，我爱你！"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-c7e8c7152c88f9e8-source.webp",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-98b0b48398df33de",
    "title": {
      "zh": "狄仁杰之血谜棺",
      "en": "狄仁杰之血谜棺"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-98b0b48398df33de-source.jpg",
    "sourceOrigin": "https://svip.ryiplay18.com"
  },
  {
    "id": "tvmovie-081c1507cf061242",
    "title": {
      "zh": "天机俑士",
      "en": "天机俑士"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-081c1507cf061242-source.jpg",
    "sourceOrigin": "https://v.fengbao14.com"
  },
  {
    "id": "tvmovie-cfefb68a5525848d",
    "title": {
      "zh": "尸踪拼图",
      "en": "尸踪拼图"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-cfefb68a5525848d-source.jpg",
    "sourceOrigin": "https://player.yzzy37-play.vip"
  },
  {
    "id": "tvmovie-7f158ff1e060b639",
    "title": {
      "zh": "交换身份过圣诞",
      "en": "交换身份过圣诞"
    },
    "year": 2026,
    "posterUrl": "/tv/posters/direct-tvmovie-7f158ff1e060b639-source.webp",
    "sourceOrigin": "https://cdn.yzzy31-play.com"
  },
  {
    "id": "tvmovie-b48dbe29a19bcec8",
    "title": {
      "zh": "老五的奥斯卡",
      "en": "老五的奥斯卡"
    },
    "year": 2009,
    "posterUrl": "/tv/posters/direct-tvmovie-b48dbe29a19bcec8-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-c1670d7377962ef0",
    "title": {
      "zh": "阿爸的刀",
      "en": "阿爸的刀"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-c1670d7377962ef0-source.webp",
    "sourceOrigin": "https://cdn7.ryplay7.com"
  },
  {
    "id": "tvmovie-2a6e9ac49d4ac7c5",
    "title": {
      "zh": "女王神剑",
      "en": "女王神剑"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-2a6e9ac49d4ac7c5-source.jpg",
    "sourceOrigin": "https://cdn7.ryplay7.com"
  },
  {
    "id": "tvmovie-e33f0b7c9de1efef",
    "title": {
      "zh": "赴汤蹈火",
      "en": "赴汤蹈火"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-e33f0b7c9de1efef-source.jpg",
    "sourceOrigin": "https://cdn7.ryplay7.com"
  },
  {
    "id": "tvmovie-5e3d2b7f96c6b794",
    "title": {
      "zh": "爱笑种梦室之白蛇传说",
      "en": "爱笑种梦室之白蛇传说"
    },
    "year": 2019,
    "posterUrl": "/tv/posters/direct-tvmovie-5e3d2b7f96c6b794-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-754f6fedda0181f2",
    "title": {
      "zh": "温暖的寒冬",
      "en": "温暖的寒冬"
    },
    "year": 2019,
    "posterUrl": "/tv/posters/direct-tvmovie-754f6fedda0181f2-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-d347be87133d9720",
    "title": {
      "zh": "堡藏",
      "en": "堡藏"
    },
    "year": 2018,
    "posterUrl": "/tv/posters/direct-tvmovie-d347be87133d9720-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-e9320c111d72ebc0",
    "title": {
      "zh": "少年梦2",
      "en": "少年梦2"
    },
    "year": 2021,
    "posterUrl": "/tv/posters/direct-tvmovie-e9320c111d72ebc0-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-8f8805ad30250f94",
    "title": {
      "zh": "最可爱的人",
      "en": "最可爱的人"
    },
    "year": 2020,
    "posterUrl": "/tv/posters/direct-tvmovie-8f8805ad30250f94-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-45e7a24955f343cd",
    "title": {
      "zh": "会痛的十七岁",
      "en": "会痛的十七岁"
    },
    "year": 2017,
    "posterUrl": "/tv/posters/direct-tvmovie-45e7a24955f343cd-source.webp",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-ca68d2d318c17765",
    "title": {
      "zh": "超级兵王混农村2古墓传说",
      "en": "超级兵王混农村2古墓传说"
    },
    "year": 2016,
    "posterUrl": "/tv/posters/direct-tvmovie-ca68d2d318c17765-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-89464a26afbb367d",
    "title": {
      "zh": "我所有的爱",
      "en": "我所有的爱"
    },
    "year": 2009,
    "posterUrl": "/tv/posters/direct-tvmovie-89464a26afbb367d-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-c7305b98b1b6003a",
    "title": {
      "zh": "简爱之约",
      "en": "简爱之约"
    },
    "year": 2019,
    "posterUrl": "/tv/posters/direct-tvmovie-c7305b98b1b6003a-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-a20bc5882e1792f2",
    "title": {
      "zh": "穿越时空之灵格格",
      "en": "穿越时空之灵格格"
    },
    "year": 2010,
    "posterUrl": "/tv/posters/direct-tvmovie-a20bc5882e1792f2-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-6ed097047e39e776",
    "title": {
      "zh": "鬼三惊",
      "en": "鬼三惊"
    },
    "year": 2012,
    "posterUrl": "/tv/posters/direct-tvmovie-6ed097047e39e776-source.webp",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-1789da1e8c3f7764",
    "title": {
      "zh": "房间里的大象",
      "en": "房间里的大象"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-1789da1e8c3f7764-source.jpg",
    "sourceOrigin": "https://cdn7.ryplay7.com"
  },
  {
    "id": "tvmovie-5b55cc8f3caba46d",
    "title": {
      "zh": "午夜怪谈2",
      "en": "午夜怪谈2"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-5b55cc8f3caba46d-source.jpg",
    "sourceOrigin": "https://cdn7.ryplay7.com"
  },
  {
    "id": "tvmovie-398f79dbaf51f33d",
    "title": {
      "zh": "家有恶梁",
      "en": "家有恶梁"
    },
    "year": 2024,
    "posterUrl": "/tv/posters/direct-tvmovie-398f79dbaf51f33d-source.webp",
    "sourceOrigin": "https://cdn7.ryplay7.com"
  },
  {
    "id": "tvmovie-ff2fc2c80bd90ac7",
    "title": {
      "zh": "远方的山",
      "en": "远方的山"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-ff2fc2c80bd90ac7-source.webp",
    "sourceOrigin": "https://cdn7.ryplay7.com"
  },
  {
    "id": "tvmovie-7cb04d4476a94ebf",
    "title": {
      "zh": "往日情怀",
      "en": "往日情怀"
    },
    "year": 2017,
    "posterUrl": "/tv/posters/direct-tvmovie-7cb04d4476a94ebf-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-05d4b3f40f737d28",
    "title": {
      "zh": "风从塬上来",
      "en": "风从塬上来"
    },
    "year": 2019,
    "posterUrl": "/tv/posters/direct-tvmovie-05d4b3f40f737d28-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-6983ccc7bfa3e9b4",
    "title": {
      "zh": "黑暗深处之惊魂夜",
      "en": "黑暗深处之惊魂夜"
    },
    "year": 2018,
    "posterUrl": "/tv/posters/direct-tvmovie-6983ccc7bfa3e9b4-source.webp",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-3d9fe0bdab8ef747",
    "title": {
      "zh": "无限",
      "en": "无限"
    },
    "year": 2021,
    "posterUrl": "/tv/posters/direct-tvmovie-3d9fe0bdab8ef747-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-bed3613eb9f41017",
    "title": {
      "zh": "人民英雄",
      "en": "人民英雄"
    },
    "year": 1987,
    "posterUrl": "/tv/posters/direct-tvmovie-bed3613eb9f41017-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-d215482fce8aaf05",
    "title": {
      "zh": "人间蒸发",
      "en": "人间蒸发"
    },
    "year": 2013,
    "posterUrl": "/tv/posters/direct-tvmovie-d215482fce8aaf05-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-cece54e7ebd42f36",
    "title": {
      "zh": "勾魂黑蔷薇",
      "en": "勾魂黑蔷薇"
    },
    "year": 1988,
    "posterUrl": "/tv/posters/direct-tvmovie-cece54e7ebd42f36-source.webp",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-367508c35c775a2e",
    "title": {
      "zh": "翡翠狐狸",
      "en": "翡翠狐狸"
    },
    "year": 1980,
    "posterUrl": "/tv/posters/direct-tvmovie-367508c35c775a2e-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-0f96a7e81e5dee27",
    "title": {
      "zh": "虎神",
      "en": "虎神"
    },
    "year": 2014,
    "posterUrl": "/tv/posters/direct-tvmovie-0f96a7e81e5dee27-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-7ed4c8b8c815a81a",
    "title": {
      "zh": "宝贝当家",
      "en": "宝贝当家"
    },
    "year": 2016,
    "posterUrl": "/tv/posters/direct-tvmovie-7ed4c8b8c815a81a-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-27906229075baf6a",
    "title": {
      "zh": "监禁外太空",
      "en": "监禁外太空"
    },
    "year": 2020,
    "posterUrl": "/tv/posters/direct-tvmovie-27906229075baf6a-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-2dc8d09b6dc7a2b0",
    "title": {
      "zh": "龙无目",
      "en": "龙无目"
    },
    "year": 2020,
    "posterUrl": "/tv/posters/direct-tvmovie-2dc8d09b6dc7a2b0-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-8a3095128c518d76",
    "title": {
      "zh": "小精灵",
      "en": "小精灵"
    },
    "year": 1984,
    "posterUrl": "/tv/posters/direct-tvmovie-8a3095128c518d76-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-bd43926404611071",
    "title": {
      "zh": "始发站",
      "en": "始发站"
    },
    "year": 2021,
    "posterUrl": "/tv/posters/direct-tvmovie-bd43926404611071-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-501f880229e5ac78",
    "title": {
      "zh": "因为爱情",
      "en": "因为爱情"
    },
    "year": 2017,
    "posterUrl": "/tv/posters/direct-tvmovie-501f880229e5ac78-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-1161b3f93aa73010",
    "title": {
      "zh": "西安杀戮",
      "en": "西安杀戮"
    },
    "year": 1987,
    "posterUrl": "/tv/posters/direct-tvmovie-1161b3f93aa73010-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-e6fc72a4fddcb0c1",
    "title": {
      "zh": "踏雪寻梅",
      "en": "踏雪寻梅"
    },
    "year": 2015,
    "posterUrl": "/tv/posters/direct-tvmovie-e6fc72a4fddcb0c1-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-b1e268cf89748004",
    "title": {
      "zh": "斯亚码勇士",
      "en": "斯亚码勇士"
    },
    "year": 2008,
    "posterUrl": "/tv/posters/direct-tvmovie-b1e268cf89748004-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-115129ffbc9a8342",
    "title": {
      "zh": "笨贼别跑",
      "en": "笨贼别跑"
    },
    "year": 2016,
    "posterUrl": "/tv/posters/direct-tvmovie-115129ffbc9a8342-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-21f9cb06bd62afac",
    "title": {
      "zh": "三笑之才子佳人",
      "en": "三笑之才子佳人"
    },
    "year": 2010,
    "posterUrl": "/tv/posters/direct-tvmovie-21f9cb06bd62afac-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-940e296b78abd434",
    "title": {
      "zh": "永福，幸子",
      "en": "永福，幸子"
    },
    "year": 2024,
    "posterUrl": "/tv/posters/direct-tvmovie-940e296b78abd434-source.webp",
    "sourceOrigin": "https://cdn7.ryplay7.com"
  },
  {
    "id": "tvmovie-b5b21ffdd22ba8d0",
    "title": {
      "zh": "雪中血刀行",
      "en": "雪中血刀行"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-b5b21ffdd22ba8d0-source.jpg",
    "sourceOrigin": "https://cdn7.ryplay7.com"
  },
  {
    "id": "tvmovie-676bd2e3bcc24c21",
    "title": {
      "zh": "人生路不熟",
      "en": "人生路不熟"
    },
    "year": 2023,
    "posterUrl": "/tv/posters/direct-tvmovie-676bd2e3bcc24c21-source.jpg",
    "sourceOrigin": "https://cdn7.ryplay7.com"
  },
  {
    "id": "tvmovie-2b0bd3ddf1b1a5e1",
    "title": {
      "zh": "蓝色的卡布奇诺",
      "en": "蓝色的卡布奇诺"
    },
    "year": 2021,
    "posterUrl": "/tv/posters/direct-tvmovie-2b0bd3ddf1b1a5e1-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-2f20ebc2c69b4479",
    "title": {
      "zh": "12回合3：致命禁闭",
      "en": "12回合3：致命禁闭"
    },
    "year": 2015,
    "posterUrl": "/tv/posters/direct-tvmovie-2f20ebc2c69b4479-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-858690c4c6607333",
    "title": {
      "zh": "喋血江湖",
      "en": "喋血江湖"
    },
    "year": 1990,
    "posterUrl": "/tv/posters/direct-tvmovie-858690c4c6607333-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-1ea77bc40cecc3a8",
    "title": {
      "zh": "树中男孩",
      "en": "树中男孩"
    },
    "year": 2016,
    "posterUrl": "/tv/posters/direct-tvmovie-1ea77bc40cecc3a8-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-062de5cb91288c95",
    "title": {
      "zh": "长发鬼",
      "en": "长发鬼"
    },
    "year": 2023,
    "posterUrl": "/tv/posters/direct-tvmovie-062de5cb91288c95-source.jpg",
    "sourceOrigin": "https://cdn7.ryplay7.com"
  },
  {
    "id": "tvmovie-3f13a3e67d73ac98",
    "title": {
      "zh": "祝你好运",
      "en": "祝你好运"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-3f13a3e67d73ac98-source.jpg",
    "sourceOrigin": "https://cdn7.ryplay7.com"
  },
  {
    "id": "tvmovie-3ac0a8ac652f52a8",
    "title": {
      "zh": "刺龟纪",
      "en": "刺龟纪"
    },
    "year": 2019,
    "posterUrl": "/tv/posters/direct-tvmovie-3ac0a8ac652f52a8-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-c322d1d6fa38a91b",
    "title": {
      "zh": "诡井",
      "en": "诡井"
    },
    "year": 2017,
    "posterUrl": "/tv/posters/direct-tvmovie-c322d1d6fa38a91b-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-3a0458fbe9d8b4de",
    "title": {
      "zh": "看见我和你",
      "en": "看见我和你"
    },
    "year": 2016,
    "posterUrl": "/tv/posters/direct-tvmovie-3a0458fbe9d8b4de-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-b152b30c7c8c3934",
    "title": {
      "zh": "十英寸的英雄",
      "en": "十英寸的英雄"
    },
    "year": 2007,
    "posterUrl": "/tv/posters/direct-tvmovie-b152b30c7c8c3934-source.webp",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-5a5f497d6330276a",
    "title": {
      "zh": "铁三角",
      "en": "铁三角"
    },
    "year": 1972,
    "posterUrl": "/tv/posters/direct-tvmovie-5a5f497d6330276a-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-c4991d0954d4f536",
    "title": {
      "zh": "偷窥者",
      "en": "偷窥者"
    },
    "year": 2012,
    "posterUrl": "/tv/posters/direct-tvmovie-c4991d0954d4f536-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-c6a302330927a548",
    "title": {
      "zh": "凶草奇谈",
      "en": "凶草奇谈"
    },
    "year": 2009,
    "posterUrl": "/tv/posters/direct-tvmovie-c6a302330927a548-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-09c0c36db34be287",
    "title": {
      "zh": "儿女传奇之鬼胎",
      "en": "儿女传奇之鬼胎"
    },
    "year": 2011,
    "posterUrl": "/tv/posters/direct-tvmovie-09c0c36db34be287-source.webp",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-4315de07a8529fc9",
    "title": {
      "zh": "你要幸福",
      "en": "你要幸福"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-4315de07a8529fc9-source.jpg",
    "sourceOrigin": "https://cdn7.ryplay7.com"
  },
  {
    "id": "tvmovie-aa5f6fbba231d430",
    "title": {
      "zh": "夜半凶宅",
      "en": "夜半凶宅"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-aa5f6fbba231d430-source.jpg",
    "sourceOrigin": "https://cdn7.ryplay7.com"
  },
  {
    "id": "tvmovie-6192dcee77df9802",
    "title": {
      "zh": "爱笑种梦室之东北佳人",
      "en": "爱笑种梦室之东北佳人"
    },
    "year": 2019,
    "posterUrl": "/tv/posters/direct-tvmovie-6192dcee77df9802-source.webp",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-46cc982a263782cb",
    "title": {
      "zh": "血案疑踪",
      "en": "血案疑踪"
    },
    "year": 1986,
    "posterUrl": "/tv/posters/direct-tvmovie-46cc982a263782cb-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-a87637cdf5ea756c",
    "title": {
      "zh": "真相",
      "en": "真相"
    },
    "year": 2015,
    "posterUrl": "/tv/posters/direct-tvmovie-a87637cdf5ea756c-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-51e50ea1a01f2729",
    "title": {
      "zh": "再见，你好",
      "en": "再见，你好"
    },
    "year": 2015,
    "posterUrl": "/tv/posters/direct-tvmovie-51e50ea1a01f2729-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-4c06aa17654374bc",
    "title": {
      "zh": "当玛丽遇上玛丽",
      "en": "当玛丽遇上玛丽"
    },
    "year": 1997,
    "posterUrl": "/tv/posters/direct-tvmovie-4c06aa17654374bc-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-4e4cc88b2a962bb3",
    "title": {
      "zh": "致命梦魇",
      "en": "致命梦魇"
    },
    "year": 2019,
    "posterUrl": "/tv/posters/direct-tvmovie-4e4cc88b2a962bb3-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-9a83e5d2d7d8eebd",
    "title": {
      "zh": "二月泉",
      "en": "二月泉"
    },
    "year": 2019,
    "posterUrl": "/tv/posters/direct-tvmovie-9a83e5d2d7d8eebd-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-92053a7d30eb03f5",
    "title": {
      "zh": "包公三勘蝴蝶梦",
      "en": "包公三勘蝴蝶梦"
    },
    "year": 2021,
    "posterUrl": "/tv/posters/direct-tvmovie-92053a7d30eb03f5-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-25e7c3cf3955eb2b",
    "title": {
      "zh": "血溅忠义门",
      "en": "血溅忠义门"
    },
    "year": 2001,
    "posterUrl": "/tv/posters/direct-tvmovie-25e7c3cf3955eb2b-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-049df6f790ecae6b",
    "title": {
      "zh": "大漠悍刀行",
      "en": "大漠悍刀行"
    },
    "year": 2019,
    "posterUrl": "/tv/posters/direct-tvmovie-049df6f790ecae6b-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-c58f6b73504d3f9c",
    "title": {
      "zh": "第二次人生",
      "en": "第二次人生"
    },
    "year": 2021,
    "posterUrl": "/tv/posters/direct-tvmovie-c58f6b73504d3f9c-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-5bb6d78039a78b5e",
    "title": {
      "zh": "那件疯狂的小事叫爱情",
      "en": "那件疯狂的小事叫爱情"
    },
    "year": 2016,
    "posterUrl": "/tv/posters/direct-tvmovie-5bb6d78039a78b5e-source.webp",
    "sourceOrigin": "https://cdn7.ryplay7.com"
  },
  {
    "id": "tvmovie-60fce383cdbad5be",
    "title": {
      "zh": "我的错误：伦敦版",
      "en": "我的错误：伦敦版"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-60fce383cdbad5be-source.jpg",
    "sourceOrigin": "https://cdn7.ryplay7.com"
  },
  {
    "id": "tvmovie-2a66445ebc929b91",
    "title": {
      "zh": "狄仁杰之通天谜案",
      "en": "狄仁杰之通天谜案"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-2a66445ebc929b91-source.webp",
    "sourceOrigin": "https://cdn7.ryplay7.com"
  },
  {
    "id": "tvmovie-c0dddd023289f23d",
    "title": {
      "zh": "爱情万岁",
      "en": "爱情万岁"
    },
    "year": 1994,
    "posterUrl": "/tv/posters/direct-tvmovie-c0dddd023289f23d-source.jpg",
    "sourceOrigin": "https://cdn7.ryplay7.com"
  },
  {
    "id": "tvmovie-ac17c0e561bae161",
    "title": {
      "zh": "八子",
      "en": "八子"
    },
    "year": 2019,
    "posterUrl": "/tv/posters/direct-tvmovie-ac17c0e561bae161-source.webp",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-c1984973765373d5",
    "title": {
      "zh": "血溅梦京城",
      "en": "血溅梦京城"
    },
    "year": 1993,
    "posterUrl": "/tv/posters/direct-tvmovie-c1984973765373d5-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-c1d9d7f2de97a8cb",
    "title": {
      "zh": "宝藏寻踪",
      "en": "宝藏寻踪"
    },
    "year": 2010,
    "posterUrl": "/tv/posters/direct-tvmovie-c1d9d7f2de97a8cb-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-c56064411bebd32c",
    "title": {
      "zh": "我的钱我做主",
      "en": "我的钱我做主"
    },
    "year": 2010,
    "posterUrl": "/tv/posters/direct-tvmovie-c56064411bebd32c-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-dc8ae958ff4a0c10",
    "title": {
      "zh": "校歌",
      "en": "校歌"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-dc8ae958ff4a0c10-source.jpg",
    "sourceOrigin": "https://cdn7.ryplay7.com"
  },
  {
    "id": "tvmovie-b47c81183ab971c1",
    "title": {
      "zh": "壳",
      "en": "壳"
    },
    "year": 2024,
    "posterUrl": "/tv/posters/direct-tvmovie-b47c81183ab971c1-source.jpg",
    "sourceOrigin": "https://cdn7.ryplay7.com"
  },
  {
    "id": "tvmovie-c35b2db2827b079a",
    "title": {
      "zh": "弃子",
      "en": "弃子"
    },
    "year": 2024,
    "posterUrl": "/tv/posters/direct-tvmovie-c35b2db2827b079a-source.webp",
    "sourceOrigin": "https://cdn7.ryplay7.com"
  },
  {
    "id": "tvmovie-895988de6814e8d4",
    "title": {
      "zh": "飘香剑雨",
      "en": "飘香剑雨"
    },
    "year": 1978,
    "posterUrl": "/tv/posters/direct-tvmovie-895988de6814e8d4-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-2921eba1559020f3",
    "title": {
      "zh": "午夜废墟",
      "en": "午夜废墟"
    },
    "year": 2019,
    "posterUrl": "/tv/posters/direct-tvmovie-2921eba1559020f3-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-1a829b04c2929886",
    "title": {
      "zh": "极斗6之飘移都市",
      "en": "极斗6之飘移都市"
    },
    "year": 2019,
    "posterUrl": "/tv/posters/direct-tvmovie-1a829b04c2929886-source.webp",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-d50350aac98eacae",
    "title": {
      "zh": "金陵之夜",
      "en": "金陵之夜"
    },
    "year": 1985,
    "posterUrl": "/tv/posters/direct-tvmovie-d50350aac98eacae-source.webp",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-28d54d936dac352c",
    "title": {
      "zh": "威风锣鼓",
      "en": "威风锣鼓"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-28d54d936dac352c-source.webp",
    "sourceOrigin": "https://cdn7.ryplay7.com"
  },
  {
    "id": "tvmovie-0544d7ca1b1cfe25",
    "title": {
      "zh": "绑架者",
      "en": "绑架者"
    },
    "year": 2017,
    "posterUrl": "/tv/posters/direct-tvmovie-0544d7ca1b1cfe25-source.jpg",
    "sourceOrigin": "https://cdn7.ryplay7.com"
  },
  {
    "id": "tvmovie-5c40440d295621e8",
    "title": {
      "zh": "节日欢歌",
      "en": "节日欢歌"
    },
    "year": 2003,
    "posterUrl": "/tv/posters/direct-tvmovie-5c40440d295621e8-source.webp",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-2e0d5d7c512ff45d",
    "title": {
      "zh": "潜伏者",
      "en": "潜伏者"
    },
    "year": 2016,
    "posterUrl": "/tv/posters/direct-tvmovie-2e0d5d7c512ff45d-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-366c3e10f4f741bb",
    "title": {
      "zh": "伊克巴尔之超级芯片",
      "en": "伊克巴尔之超级芯片"
    },
    "year": 2016,
    "posterUrl": "/tv/posters/direct-tvmovie-366c3e10f4f741bb-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-4ace737fc87c5b8a",
    "title": {
      "zh": "缘来是游戏",
      "en": "缘来是游戏"
    },
    "year": 2014,
    "posterUrl": "/tv/posters/direct-tvmovie-4ace737fc87c5b8a-source.webp",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-80db700d8cdd96ab",
    "title": {
      "zh": "放下手机",
      "en": "放下手机"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-80db700d8cdd96ab-source.jpg",
    "sourceOrigin": "https://cdn7.ryplay7.com"
  },
  {
    "id": "tvmovie-120d22dee9ea48c5",
    "title": {
      "zh": "冒牌上流",
      "en": "冒牌上流"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-120d22dee9ea48c5-source.jpg",
    "sourceOrigin": "https://cdn7.ryplay7.com"
  },
  {
    "id": "tvmovie-72f6c4cd91c2eff5",
    "title": {
      "zh": "我俩的时代",
      "en": "我俩的时代"
    },
    "year": 2025,
    "posterUrl": "/tv/posters/direct-tvmovie-72f6c4cd91c2eff5-source.jpg",
    "sourceOrigin": "https://cdn7.ryplay7.com"
  },
  {
    "id": "tvmovie-160572a718507814",
    "title": {
      "zh": "怪癖英雄",
      "en": "怪癖英雄"
    },
    "year": 2020,
    "posterUrl": "/tv/posters/direct-tvmovie-160572a718507814-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-af5147985a424a97",
    "title": {
      "zh": "半熟少女",
      "en": "半熟少女"
    },
    "year": 2016,
    "posterUrl": "/tv/posters/direct-tvmovie-af5147985a424a97-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-91b657703d4c21b1",
    "title": {
      "zh": "泡沫之夏",
      "en": "泡沫之夏"
    },
    "year": 2016,
    "posterUrl": "/tv/posters/direct-tvmovie-91b657703d4c21b1-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-fa5731695a1a0099",
    "title": {
      "zh": "武士",
      "en": "武士"
    },
    "year": 2001,
    "posterUrl": "/tv/posters/direct-tvmovie-fa5731695a1a0099-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-f90259f1198862de",
    "title": {
      "zh": "孩子不坏",
      "en": "孩子不坏"
    },
    "year": 2012,
    "posterUrl": "/tv/posters/direct-tvmovie-f90259f1198862de-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-cfbca869f9b8b2c0",
    "title": {
      "zh": "爱神",
      "en": "爱神"
    },
    "year": 2013,
    "posterUrl": "/tv/posters/direct-tvmovie-cfbca869f9b8b2c0-source.jpg",
    "sourceOrigin": "https://svip.ryplay15.com"
  },
  {
    "id": "tvmovie-a56e68abea59fb0e",
    "title": {
      "zh": "罪人",
      "en": "罪人"
    },
    "year": 2021,
    "posterUrl": "/tv/posters/direct-tvmovie-a56e68abea59fb0e-source.jpg",
    "sourceOrigin": "https://cdn7.ryplay7.com"
  },
  {
    "id": "tvmovie-7e74d662802b614c",
    "title": {
      "zh": "你OK，我OK！",
      "en": "你OK，我OK！"
    },
    "year": 1987,
    "posterUrl": "/tv/posters/direct-tvmovie-7e74d662802b614c-source.webp",
    "sourceOrigin": "https://svip.ryplay15.com"
  }
];

// 仅允许已验证的 HTTPS 播放清单与分片来源。
export const directMovieOrigins: readonly string[] = [
  "https://bf.modujx11.com",
  "https://bf.modujx15.com",
  "https://bf.modujx17.com",
  "https://bfikuncdn.com",
  "https://c1.ddbbffcdn.com",
  "https://c1.rrcdnbf2.com",
  "https://c1.rrcdnbf6.com",
  "https://cdn.ryplay10.com",
  "https://cdn.ryplay11.com",
  "https://cdn.ryplay12.com",
  "https://cdn.vvvip-plays33.cc",
  "https://cdn.yzzy28-play.com",
  "https://cdn.yzzy30-play.com",
  "https://cdn.yzzy31-play.com",
  "https://cdn.yzzy32-play.com",
  "https://cdn.yzzyvip-29.com",
  "https://cdn4.ryplay4.com",
  "https://fengbao13.com",
  "https://hey11.cjkypo.com",
  "https://kkzycdn.com:65",
  "https://lzcdnv35.com",
  "https://p.bvvvvvvvvv1f.com",
  "https://play.modujx10.com",
  "https://play.modujx11.com",
  "https://play.modujx12.com",
  "https://play.modujx16.com",
  "https://play.modujx17.com",
  "https://player.yzzy37-play.vip",
  "https://player.yzzyvip-35.com",
  "https://sd2.taopianplay1.com:43333",
  "https://snv1.tscjzy.com",
  "https://snv13.tscjzy.com",
  "https://snv14.tscjzy.com",
  "https://snv2.tscjzy.com",
  "https://snv6.tscjzy.com",
  "https://sod12.xmyysw.com",
  "https://super.ffzy-online6.com",
  "https://svip.feifei-play.com",
  "https://svip.ryiplay18.com",
  "https://svip.ryplay14.com",
  "https://svip.yzzy33-play.vip",
  "https://ts1.yhzybf.com",
  "https://ukzyvod3.ukubf5.com",
  "https://v.baofeng11.com",
  "https://v.fengbao10.com",
  "https://v.fengbao14.com",
  "https://v.fengbao8.com",
  "https://v.lfthirtytwo.com",
  "https://v.lz15uu.com",
  "https://v.lzcdn24.com",
  "https://v.lzcdn27.com",
  "https://v.lzcdn31.com",
  "https://v.lzv40.com",
  "https://v1.adfg8.vip",
  "https://v1.gghijk.com",
  "https://v1.ppqrrs.com",
  "https://v1.rstu6.com",
  "https://v1.wujinwsym3u8.com",
  "https://v1.wujinwsyts.com",
  "https://v1.zuidazym3u8.com",
  "https://v10.adfg8.vip",
  "https://v10.gghijk.com",
  "https://v10.ppqrrs.com",
  "https://v11.adfg8.vip",
  "https://v11.ppqrrs.com",
  "https://v12.adfg8.vip",
  "https://v12.gghijk.com",
  "https://v12.ppqrrs.com",
  "https://v12.zuidazym3u8.com",
  "https://v13.rstu6.com",
  "https://v14.rstu6.com",
  "https://v2.adfg8.vip",
  "https://v2.ppqrrs.com",
  "https://v2.yzzy5-play.com",
  "https://v3.adfg8.vip",
  "https://v3.ppqrrs.com",
  "https://v4.adfg8.vip",
  "https://v4.ppqrrs.com",
  "https://v5.adfg8.vip",
  "https://v5.ppqrrs.com",
  "https://v6.adfg8.vip",
  "https://v6.gghijk.com",
  "https://v6.ppqrrs.com",
  "https://v6.wujinwsym3u8.com",
  "https://v6.wujinwsyts.com",
  "https://v7.adfg8.vip",
  "https://v7.ppqrrs.com",
  "https://v8.adfg8.vip",
  "https://v8.gghijk.com",
  "https://v8.ppqrrs.com",
  "https://v9.adfg8.vip",
  "https://v9.ppqrrs.com",
  "https://vip.ffzy-online1.com",
  "https://vip.ffzy-online3.com",
  "https://vip.ffzy-play1.com",
  "https://vip.ffzy-play2.com",
  "https://vip.ffzy-play9.com",
  "https://vip.ffzy-plays.com",
  "https://vip1.lz-cdn5.com",
  "https://vod.feifei-kan.com",
  "https://vod.feifei-video.com",
  "https://vod.ffzy-bofang.com",
  "https://vod.ffzy-plays50.com",
  "https://vod1.maowushi.com",
  "https://vod12.wgslsw.com",
  "https://wjtsv1.wsyzyts.vip",
  "https://wjtsv10.wsyzyts.vip",
  "https://wjtsv2.wsyzyts.vip",
  "https://wjtsv3.wsyzyts.vip",
  "https://wjtsv4.wsyzyts.vip",
  "https://wjtsv5.wsyzyts.vip",
  "https://wjtsv6.wsyzyts.vip",
  "https://wjtsv8.wsyzyts.vip",
  "https://yyv1.qwe132456.cc",
  "https://yyv2.qwe132456.cc",
  "https://yyv4.qwe132456.cc",
  "https://yyv6.qwe132456.cc",
  "https://yzzy.play-cdn18.com",
  "https://yzzy.play-cdn4.com",
  "https://yzzy.play-cdn7.com",
  "https://2.zhuihuidian.icu",
  "https://bf.modujx13.com",
  "https://bf.modujx14.com",
  "https://bfeng10.com",
  "https://bfeng11.com",
  "https://cdn.power34play.vip",
  "https://cdn.yzzy27-play.com",
  "https://cdn.yzzy29-play.com",
  "https://cdn1.ryplay1.com",
  "https://cdn3.ryplay3.com",
  "https://cdn7.ryplay7.com",
  "https://cdn9.ryplay9.com",
  "https://ckzy3.com",
  "https://jimaoys84.com",
  "https://jimaoys88.com",
  "https://jimaoys90.com",
  "https://jimaoys92.com",
  "https://jimaoys94.com",
  "https://mujizybf00.com",
  "https://mujizybf02.com",
  "https://mujizybf04.com",
  "https://mujizybf08.com",
  "https://p.bvvvvvvv7f.com",
  "https://play.dyttzyv.com",
  "https://play.maoyanplay.top",
  "https://play.modujx13.com",
  "https://play.modujx14.com",
  "https://play.modujx15.com",
  "https://play.phimgood.com",
  "https://s3.bfllvip.com",
  "https://setup.ffzy-ting.com",
  "https://snv15.tscjzy.com",
  "https://snv3.tscjzy.com",
  "https://snv4.tscjzy.com",
  "https://snv5.tscjzy.com",
  "https://svip.dyttplay1.com",
  "https://svip.jijiplay.com",
  "https://svip.jijiplay14.com",
  "https://svip.jijiplay16.com",
  "https://svip.jijiplay18.com",
  "https://svip.jijiplay19.com",
  "https://svip.jijiplay2.com",
  "https://svip.jijiplay6.com",
  "https://svip.jijiplay8.com",
  "https://svip.jijiplay9.com",
  "https://svip.ryplay13.com",
  "https://svip.ryplay15.com",
  "https://svip.ryplay16.com",
  "https://svip.xgplay12.com",
  "https://svip.xgplay13.com",
  "https://svip.xgplay14.com",
  "https://svip.xgplay15.com",
  "https://svip.xgplay16.com",
  "https://svip.xgplay17.com",
  "https://svip.xgplay18.com",
  "https://svip.xgplay19.com",
  "https://svip.xgplay20.com",
  "https://svip.xgplay21.com",
  "https://svip.xgplay4.com",
  "https://svip.xgplay7.com",
  "https://svip17.dibgrt.com",
  "https://svip20.dibgrt.com",
  "https://ukzy.ukubf3.com",
  "https://v.baofeng9.com",
  "https://v.cdnlz14.com",
  "https://v.cdnlz21.com",
  "https://v.cdnlz28.com",
  "https://v.fengbao11.com",
  "https://v.lzv22.com",
  "https://v1.qqqrst.com",
  "https://v1.wsyzym3u8.com",
  "https://v1.wsyzyts.vip",
  "https://v10.qqqrst.com",
  "https://v10.wujinwsyts.com",
  "https://v11.qqqrst.com",
  "https://v11.wsyzym3u8.com",
  "https://v11.wujinwsyts.com",
  "https://v12.qqqrst.com",
  "https://v12.wsyzym3u8.com",
  "https://v12.wujinwsyts.com",
  "https://v13.qqqrst.com",
  "https://v13.wsyzym3u8.com",
  "https://v13.wsyzyts.vip",
  "https://v13.zuidazym3u8.com",
  "https://v14.qqqrst.com",
  "https://v14.wsyzym3u8.com",
  "https://v14.wsyzyts.vip",
  "https://v14.zuidazym3u8.com",
  "https://v15.qqqrst.com",
  "https://v15.wsyzym3u8.com",
  "https://v15.wsyzyts.vip",
  "https://v2.qqqrst.com",
  "https://v2.wsyzym3u8.com",
  "https://v2.wsyzyts.vip",
  "https://v2.wujinwsyts.com",
  "https://v2.zuidazym3u8.com",
  "https://v3.qqqrst.com",
  "https://v3.wsyzym3u8.com",
  "https://v3.wsyzyts.vip",
  "https://v3.zuidazym3u8.com",
  "https://v4.qqqrst.com",
  "https://v4.wsyzym3u8.com",
  "https://v4.wsyzyts.vip",
  "https://v4.zuidazym3u8.com",
  "https://v5.qqqrst.com",
  "https://v5.wsyzym3u8.com",
  "https://v5.wsyzyts.vip",
  "https://v5.zuidazym3u8.com",
  "https://v6.qqqrst.com",
  "https://v6.wsyzym3u8.com",
  "https://v6.wsyzyts.vip",
  "https://v6.zuidazym3u8.com",
  "https://v7.zuidazym3u8.com",
  "https://v8.qqqrst.com",
  "https://v8.wsyzym3u8.com",
  "https://v8.wujinwsyts.com",
  "https://v8.zuidazym3u8.com",
  "https://v9.qqqrst.com",
  "https://v9.wsyzym3u8.com",
  "https://v9.wujinwsyts.com",
  "https://vip.dytt-broadcast.com",
  "https://vip.dytt-cine.com",
  "https://vip.dytt-cinema.com",
  "https://vip.dytt-hot.com",
  "https://vip.dytt-kan.com",
  "https://vip.dytt-look.com",
  "https://vip.dytt-luck.com",
  "https://vip.dytt-network.com",
  "https://vip.dytt-play.com",
  "https://vip.dytt-see.com",
  "https://vip.dytt-tv.com",
  "https://vip.dytt-tvs.com",
  "https://vip.ffzy-online2.com",
  "https://vip.ffzy-play6.com",
  "https://vip.ffzy-play7.com",
  "https://vip.ffzy-play8.com",
  "https://vip.lz-cdn9.com",
  "https://vod.360zyx.vip",
  "https://vod.feifei-online.com",
  "https://vod2.maowushi.com",
  "https://vvip.high26-playback.com",
  "https://wjtsv11.wsyzyts.vip",
  "https://wjtsv12.wsyzyts.vip",
  "https://wjtsv7.wsyzyts.vip",
  "https://wjtsv9.wsyzyts.vip",
  "https://xgplay12.dibgrt.com",
  "https://xgplay13.dibgrt.com",
  "https://xgplay14.dibgrt.com",
  "https://xgplay15.dibgrt.com",
  "https://xgplay16.dibgrt.com",
  "https://xgplay17.dibgrt.com",
  "https://xgplay18.dibgrt.com",
  "https://xgplay19.dibgrt.com",
  "https://xgplay21.dibgrt.com",
  "https://xgplay4.dibgrt.com",
  "https://xgplay7.dibgrt.com",
  "https://yzzy.play-cdn11.com",
  "https://yzzy.play-cdn13.com",
  "https://yzzy.play-cdn17.com",
  "https://yzzy.play-cdn2.com",
  "https://yzzy.play-cdn3.com",
  "https://yzzy21.playback-speed.com"
];
