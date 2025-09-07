// Этапы агрегации
const agg = [
  {
    $group: {
      _id: {
        localization: "$Cluster.LocalizationCode",
        platform: "$Cluster.Platform",
      },
      AdType: {
        $push: "$AppDynamicData.AdWaterfall",
      },
    },
  },
  {
    $project: {
      localization: "$_id.localization",
      platform: "$_id.platform",
      AdType: 1,
      _id: 0,
    },
  },
  {
    $group: {
      _id: "$localization",
      platforms: {
        $push: {
          name: "$platform",
          AdType: "$AdType",
        },
      },
    },
  },
];

// Структура данных после агрегации
// ? Была идея реализации запроса получение данных через агрегацию, но не удалось вытащить необходимую структуру из-за глубокой вложенности
let obj = {
  _id: "...",
  ru: {
    platforms: [
      {
        name: "IOS",
        AdType: [
          {
            Rewarded: [
              {
                Network: "IronSourceMediation",
                ZoneId: "REDACTED_REWARDED_1",
              },
              {
                Network: "Crosspromo",
                ZoneId: "REDACTED_REWARDED_X",
                CrosspromoData: {
                  CrosspromoFiles: [
                    {
                      data: "...",
                    },
                    {
                      data: "...",
                    },
                  ],
                },
              },
            ],
          },
          {
            Banner: [
              {
                Network: "IronSourceMediation",
                ZoneId: "REDACTED_BANNER_1",
              },
              {
                Network: "Crosspromo",
                ZoneId: "REDACTED_BANNER_X",
                CrosspromoData: {
                  CrosspromoFiles: [
                    {
                      data: "...",
                    },
                  ],
                },
              },
            ],
          },
          {
            Interstitial: [
              {
                Network: "IronSourceMediation",
                ZoneId: "REDACTED_INTER_1",
              },
              {
                Network: "Crosspromo",
                ZoneId: "REDACTED_INTER_X",
                CrosspromoData: {
                  CrosspromoFiles: [
                    {
                      data: "...",
                    },
                  ],
                },
              },
            ],
          },
        ],
      },
      {
        name: "Android",
        AdType: [
          {
            Rewarded: [
              {
                Network: "IronSourceMediation",
                ZoneId: "REDACTED_REWARDED_1",
              },
              {
                Network: "Crosspromo",
                ZoneId: "REDACTED_REWARDED_X",
                CrosspromoData: {
                  CrosspromoFiles: [
                    {
                      AdType: "Rewarded",
                      AdFormat: "Video",
                      FileSize: 0,
                      Url: "https://dms-frames.pixie-creative.ru/resources-cp/Rewarded_ru.mp4",
                    },
                    {
                      AdType: "IconBig",
                      AdFormat: "Image",
                      FileSize: 0,
                      Url: "https://dms-frames.pixie-creative.ru/resources-cp/IconBig.png",
                      TextData: {
                        Title: "Демо-игра",
                        Url: "https://play.google.com/store/apps/details?id=com.example.app",
                      },
                    },
                  ],
                },
              },
            ],
          },
          {
            Banner: [
              {
                Network: "IronSourceMediation",
                ZoneId: "REDACTED_BANNER_1",
              },
              {
                Network: "Crosspromo",
                ZoneId: "REDACTED_BANNER_X",
                CrosspromoData: {
                  CrosspromoFiles: [
                    {
                      AdType: "Banner",
                      AdFormat: "Image",
                      FileSize: 0,
                      Url: "https://dms-frames.pixie-creative.ru/resources-cp/Banner_320x50.png",
                      TextData: {
                        Title: "Баннер демо",
                        Url: "https://play.google.com/store/apps/details?id=com.example.app",
                      },
                    },
                  ],
                },
              },
            ],
          },
          {
            Interstitial: [
              {
                Network: "IronSourceMediation",
                ZoneId: "REDACTED_INTER_1",
              },
              {
                Network: "Crosspromo",
                ZoneId: "REDACTED_INTER_X",
                CrosspromoData: {
                  CrosspromoFiles: [
                    {
                      AdType: "Interstitial",
                      AdFormat: "Image",
                      FileSize: 0,
                      Url: "https://dms-frames.pixie-creative.ru/resources-cp/Interstitial_1080x19.png",
                      TextData: {
                        Title: "Интерстишл демо",
                        Url: "https://play.google.com/store/apps/details?id=com.example.app",
                      },
                    },
                  ],
                },
              },
            ],
          },
        ],
      },
    ],
  },
};
