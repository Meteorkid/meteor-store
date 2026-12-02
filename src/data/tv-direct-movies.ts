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
    "id": "nunu-202614572",
    "title": {
      "zh": "我看见两朵一样的云",
      "en": "The Boy Who Counted Cars"
    },
    "posterUrl": "/tv/posters/direct-nunu-202614572.webp",
    "sourceOrigin": "https://play.modujx17.com",
    "year": 2026,
    "genres": [ {"zh": "爱情", "en": "Romance"}, {"zh": "科幻", "en": "Sci-Fi"} ],
    "tags": [ {"zh": "虚拟世界", "en": "Simulated reality"}, {"zh": "孤独", "en": "Loneliness"}, {"zh": "青春", "en": "Youth"} ]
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
    "genres": [ {"zh": "剧情", "en": "Drama"} ],
    "tags": [ {"zh": "交通事故", "en": "Traffic accident"}, {"zh": "宽恕", "en": "Forgiveness"}, {"zh": "悲伤", "en": "Grief"} ]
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
    "genres": [ {"zh": "剧情", "en": "Drama"}, {"zh": "运动", "en": "Sports"} ],
    "tags": [ {"zh": "魔方竞技", "en": "Speedcubing"}, {"zh": "老年成长", "en": "Later-life growth"}, {"zh": "忘年之交", "en": "Intergenerational friendship"} ]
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
    "genres": [ {"zh": "剧情", "en": "Drama"}, {"zh": "喜剧", "en": "Comedy"}, {"zh": "奇幻", "en": "Fantasy"} ],
    "tags": [ {"zh": "时空穿越", "en": "Time travel"}, {"zh": "父子亲情", "en": "Father-son relationship"}, {"zh": "返乡", "en": "Homecoming"} ]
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
    "genres": [ {"zh": "传记", "en": "Biography"}, {"zh": "喜剧", "en": "Comedy"}, {"zh": "剧情", "en": "Drama"} ],
    "tags": [ {"zh": "特技驾驶", "en": "Stunt driving"}, {"zh": "火箭车", "en": "Rocket cars"}, {"zh": "真实故事", "en": "True story"} ]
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
    "genres": [ {"zh": "动作", "en": "Action"}, {"zh": "犯罪", "en": "Crime"} ],
    "tags": [ {"zh": "警校", "en": "Police academy"}, {"zh": "射击训练", "en": "Marksmanship training"}, {"zh": "团队协作", "en": "Teamwork"} ]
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
    "genres": [ {"zh": "剧情", "en": "Drama"} ],
    "tags": [ {"zh": "校园欺凌", "en": "School bullying"}, {"zh": "少年成长", "en": "Coming of age"}, {"zh": "海豹突击队", "en": "Navy SEALs"} ]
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
    "genres": [ {"zh": "动作", "en": "Action"}, {"zh": "喜剧", "en": "Comedy"}, {"zh": "奇幻", "en": "Fantasy"} ],
    "tags": [ {"zh": "古装", "en": "Period costume"}, {"zh": "仙侠", "en": "Xianxia"}, {"zh": "小说改编", "en": "Based on a novel"} ]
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
    "genres": [ {"zh": "剧情", "en": "Drama"} ],
    "tags": [ {"zh": "大学校园", "en": "University campus"}, {"zh": "死亡调查", "en": "Death investigation"}, {"zh": "小说改编", "en": "Based on a novel"} ]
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
    "genres": [ {"zh": "剧情", "en": "Drama"}, {"zh": "儿童", "en": "Children"}, {"zh": "运动", "en": "Sports"} ],
    "tags": [ {"zh": "赛马", "en": "Horse racing"}, {"zh": "藏族文化", "en": "Tibetan culture"}, {"zh": "少女成长", "en": "Coming of age"} ]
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
    "genres": [ {"zh": "剧情", "en": "Drama"}, {"zh": "历史", "en": "History"}, {"zh": "战争", "en": "War"} ],
    "tags": [ {"zh": "第二次世界大战", "en": "World War II"}, {"zh": "诺曼底登陆", "en": "D-Day"}, {"zh": "气象预报", "en": "Weather forecasting"} ]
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
    "genres": [ {"zh": "剧情", "en": "Drama"}, {"zh": "历史", "en": "History"} ],
    "tags": [ {"zh": "反特", "en": "Counterespionage"}, {"zh": "北京胡同", "en": "Beijing hutongs"}, {"zh": "小说改编", "en": "Based on a novel"} ]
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
    "genres": [ {"zh": "喜剧", "en": "Comedy"} ],
    "tags": [ {"zh": "生日聚会", "en": "Birthday party"}, {"zh": "黑色幽默", "en": "Dark comedy"}, {"zh": "老友重聚", "en": "Friends reunited"} ]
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
    "genres": [ {"zh": "动作", "en": "Action"}, {"zh": "科幻", "en": "Sci-Fi"}, {"zh": "恐怖", "en": "Horror"} ],
    "tags": [ {"zh": "丧尸", "en": "Zombies"}, {"zh": "末日求生", "en": "Post-apocalyptic survival"}, {"zh": "游戏改编", "en": "Based on a video game"} ]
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
    "genres": [ {"zh": "剧情", "en": "Drama"}, {"zh": "喜剧", "en": "Comedy"}, {"zh": "家庭", "en": "Family"} ],
    "tags": [ {"zh": "返乡", "en": "Homecoming"}, {"zh": "家庭关系", "en": "Family relationships"}, {"zh": "拍电影", "en": "Filmmaking"} ]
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
    "genres": [ {"zh": "动作", "en": "Action"}, {"zh": "恐怖", "en": "Horror"} ],
    "tags": [ {"zh": "丧尸", "en": "Zombies"}, {"zh": "生化泄漏", "en": "Biological outbreak"}, {"zh": "磨坊电影", "en": "Grindhouse"} ]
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
    "genres": [ {"zh": "动作", "en": "Action"}, {"zh": "犯罪", "en": "Crime"}, {"zh": "惊悚", "en": "Thriller"} ],
    "tags": [ {"zh": "职业杀手", "en": "Hitmen"}, {"zh": "复仇", "en": "Revenge"}, {"zh": "跨境追踪", "en": "Cross-border pursuit"} ]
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
    "genres": [ {"zh": "动作", "en": "Action"}, {"zh": "科幻", "en": "Sci-Fi"}, {"zh": "恐怖", "en": "Horror"} ],
    "tags": [ {"zh": "丧尸", "en": "Zombies"}, {"zh": "末日求生", "en": "Post-apocalyptic survival"}, {"zh": "游戏改编", "en": "Based on a video game"} ]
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
    "genres": [ {"zh": "动作", "en": "Action"}, {"zh": "犯罪", "en": "Crime"} ],
    "tags": [ {"zh": "九龙城寨", "en": "Kowloon Walled City"}, {"zh": "香港黑帮", "en": "Hong Kong triads"}, {"zh": "武打", "en": "Martial arts"} ]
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
    "genres": [ {"zh": "剧情", "en": "Drama"} ],
    "tags": [ {"zh": "山村", "en": "Mountain village"}, {"zh": "生态保护", "en": "Conservation"}, {"zh": "露营地开发", "en": "Glamping development"} ]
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
    "genres": [ {"zh": "动作", "en": "Action"}, {"zh": "惊悚", "en": "Thriller"}, {"zh": "恐怖", "en": "Horror"} ],
    "tags": [ {"zh": "丧尸", "en": "Zombies"}, {"zh": "列车求生", "en": "Train survival"}, {"zh": "父女关系", "en": "Father-daughter relationship"} ]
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
    "genres": [ {"zh": "动作", "en": "Action"}, {"zh": "惊悚", "en": "Thriller"} ],
    "tags": [ {"zh": "使馆", "en": "Embassy"}, {"zh": "反恐", "en": "Counterterrorism"}, {"zh": "逃亡", "en": "Fugitive"} ]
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
    "genres": [ {"zh": "动画", "en": "Animation"}, {"zh": "奇幻", "en": "Fantasy"}, {"zh": "喜剧", "en": "Comedy"} ],
    "tags": [ {"zh": "中国神话", "en": "Chinese mythology"}, {"zh": "哪吒", "en": "Nezha"}, {"zh": "命运", "en": "Fate"} ]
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
    "genres": [ {"zh": "动作", "en": "Action"}, {"zh": "犯罪", "en": "Crime"}, {"zh": "惊悚", "en": "Thriller"} ],
    "tags": [ {"zh": "职业杀手", "en": "Hitmen"}, {"zh": "公司", "en": "Corporate life"}, {"zh": "追杀", "en": "Manhunt"} ]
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
    "genres": [ {"zh": "动作", "en": "Action"}, {"zh": "科幻", "en": "Sci-Fi"}, {"zh": "恐怖", "en": "Horror"} ],
    "tags": [ {"zh": "丧尸", "en": "Zombies"}, {"zh": "末日求生", "en": "Post-apocalyptic survival"}, {"zh": "游戏改编", "en": "Based on a video game"} ]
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
    "genres": [ {"zh": "动作", "en": "Action"}, {"zh": "历史", "en": "History"}, {"zh": "战争", "en": "War"} ],
    "tags": [ {"zh": "明朝", "en": "Ming dynasty"}, {"zh": "戚继光", "en": "Qi Jiguang"}, {"zh": "抗倭", "en": "Coastal defense"} ]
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
    "genres": [ {"zh": "动作", "en": "Action"}, {"zh": "惊悚", "en": "Thriller"}, {"zh": "犯罪", "en": "Crime"} ],
    "tags": [ {"zh": "职业杀手", "en": "Hitmen"}, {"zh": "复仇", "en": "Revenge"}, {"zh": "黑帮", "en": "Organized crime"} ]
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
    "genres": [ {"zh": "剧情", "en": "Drama"}, {"zh": "爱情", "en": "Romance"} ],
    "tags": [ {"zh": "伴侣关系", "en": "Couples"}, {"zh": "疾病", "en": "Illness"}, {"zh": "非线性叙事", "en": "Nonlinear narrative"} ]
  }
];

// 仅允许已验证的 HTTPS 播放清单与分片来源。
export const directMovieOrigins: readonly string[] = [
  "https://bf.modujx17.com",
  "https://bfikuncdn.com",
  "https://kkzycdn.com:65",
  "https://play.modujx16.com",
  "https://play.modujx17.com",
  "https://snv1.tscjzy.com",
  "https://snv2.tscjzy.com",
  "https://snv6.tscjzy.com",
  "https://ukzyvod3.ukubf5.com",
  "https://v.lzcdn24.com",
  "https://v.lzcdn27.com",
  "https://v1.adfg8.vip",
  "https://v1.gghijk.com",
  "https://v1.ppqrrs.com",
  "https://v1.wujinwsym3u8.com",
  "https://v1.wujinwsyts.com",
  "https://v1.zuidazym3u8.com",
  "https://v10.gghijk.com",
  "https://v12.adfg8.vip",
  "https://v12.gghijk.com",
  "https://v12.ppqrrs.com",
  "https://v12.zuidazym3u8.com",
  "https://v5.adfg8.vip",
  "https://v5.ppqrrs.com",
  "https://v6.gghijk.com",
  "https://v6.wujinwsym3u8.com",
  "https://v6.wujinwsyts.com",
  "https://v8.gghijk.com",
  "https://v9.adfg8.vip",
  "https://v9.ppqrrs.com",
  "https://vip.ffzy-play1.com",
  "https://vip.ffzy-play9.com",
  "https://yyv1.qwe132456.cc",
  "https://yyv2.qwe132456.cc",
  "https://yyv4.qwe132456.cc",
  "https://yyv6.qwe132456.cc"
];
