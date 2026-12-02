export type DirectMovie = {
  id: string;
  title: { zh: string; en: string };
  posterUrl: string;
  sourceOrigin: string;
};

export const directMovies: readonly DirectMovie[] = [
  {
    "id": "handidq-139255",
    "title": {
      "zh": "九龙城寨之围城",
      "en": "Twilight of the Warriors: Walled In"
    },
    "posterUrl": "/tv/posters/direct-handidq-139255.webp",
    "sourceOrigin": "https://v9.ppqrrs.com"
  },
  {
    "id": "handidq-138810",
    "title": {
      "zh": "邪恶不存在",
      "en": "Evil Does Not Exist"
    },
    "posterUrl": "/tv/posters/direct-handidq-138810.webp",
    "sourceOrigin": "https://v1.ppqrrs.com"
  },
  {
    "id": "handidq-582",
    "title": {
      "zh": "釜山行",
      "en": "Train to Busan"
    },
    "posterUrl": "/tv/posters/direct-handidq-582.webp",
    "sourceOrigin": "https://v12.zuidazym3u8.com"
  },
  {
    "id": "handidq-96578",
    "title": {
      "zh": "幸存者",
      "en": "Survivor"
    },
    "posterUrl": "/tv/posters/direct-handidq-96578.webp",
    "sourceOrigin": "https://v1.gghijk.com"
  },
  {
    "id": "handidq-13436",
    "title": {
      "zh": "哪吒之魔童降世",
      "en": "Ne Zha"
    },
    "posterUrl": "/tv/posters/direct-handidq-13436.webp",
    "sourceOrigin": "https://v1.gghijk.com"
  },
  {
    "id": "handidq-98671",
    "title": {
      "zh": "公司职员",
      "en": "A Company Man"
    },
    "posterUrl": "/tv/posters/direct-handidq-98671.webp",
    "sourceOrigin": "https://v1.gghijk.com"
  },
  {
    "id": "handidq-9036",
    "title": {
      "zh": "生化危机5：惩罚",
      "en": "Resident Evil: Retribution"
    },
    "posterUrl": "/tv/posters/direct-handidq-9036.webp",
    "sourceOrigin": "https://v1.gghijk.com"
  },
  {
    "id": "handidq-30847",
    "title": {
      "zh": "荡寇风云",
      "en": "God of War"
    },
    "posterUrl": "/tv/posters/direct-handidq-30847.webp",
    "sourceOrigin": "https://v6.gghijk.com"
  },
  {
    "id": "nunu-201401256",
    "title": {
      "zh": "疾速追杀",
      "en": "John Wick"
    },
    "posterUrl": "/tv/posters/direct-nunu-201401256.webp",
    "sourceOrigin": "https://play.modujx16.com"
  },
  {
    "id": "nunu-202416804",
    "title": {
      "zh": "时间里的爱人",
      "en": "We Live in Time"
    },
    "posterUrl": "/tv/posters/direct-nunu-202416804.webp",
    "sourceOrigin": "https://v.lzcdn24.com"
  }
];

// 仅允许已验证的 HTTPS 播放清单与分片来源。
export const directMovieOrigins: readonly string[] = [
  "https://play.modujx16.com",
  "https://snv1.tscjzy.com",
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
  "https://v9.adfg8.vip",
  "https://v9.ppqrrs.com",
  "https://vip.ffzy-play1.com",
  "https://yyv1.qwe132456.cc",
  "https://yyv4.qwe132456.cc",
  "https://yyv6.qwe132456.cc"
];
