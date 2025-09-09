// Этапы агрегации
// Из-за сложной структуры (глубокая вложенность искомого свойства "CrosspromoFiles")
// не удалось вытащить необходимые данные агрегированием
// Используется комбинированный подход формирования данных - агрегирование + форматирование на клиента
export const aggStages = [
  {
    $project: {
      localizationCode: "$Cluster.LocalizationCode",
      platforms: {
        $map: {
          input: ["$Cluster.Platform"],
          as: "platform",
          in: {
            name: "$$platform",
            AdType: {
              Rewarded: {
                $let: {
                  vars: {
                    crosspromo: {
                      $arrayElemAt: [
                        {
                          $filter: {
                            input: "$AppDynamicData.AdWaterfall.Rewarded",
                            as: "item",
                            cond: {
                              $eq: ["$$item.Network", "Crosspromo"],
                            },
                          },
                        },
                        0,
                      ],
                    },
                  },
                  in: {
                    title: "$$crosspromo.CrosspromoData.TextData.Title",
                    data: "$$crosspromo.CrosspromoData.CrosspromoFiles",
                  },
                },
              },
              Banner: {
                $let: {
                  vars: {
                    crosspromo: {
                      $arrayElemAt: [
                        {
                          $filter: {
                            input: "$AppDynamicData.AdWaterfall.Banner",
                            as: "item",
                            cond: {
                              $eq: ["$$item.Network", "Crosspromo"],
                            },
                          },
                        },
                        0,
                      ],
                    },
                  },
                  in: {
                    title: "$$crosspromo.CrosspromoData.TextData.Title",
                    data: "$$crosspromo.CrosspromoData.CrosspromoFiles",
                  },
                },
              },
              Interstitial: {
                $let: {
                  vars: {
                    crosspromo: {
                      $arrayElemAt: [
                        {
                          $filter: {
                            input: "$AppDynamicData.AdWaterfall.Interstitial",
                            as: "item",
                            cond: {
                              $eq: ["$$item.Network", "Crosspromo"],
                            },
                          },
                        },
                        0,
                      ],
                    },
                  },
                  in: {
                    title: "$$crosspromo.CrosspromoData.TextData.Title",
                    data: "$$crosspromo.CrosspromoData.CrosspromoFiles",
                  },
                },
              },
            },
          },
        },
      },
    },
  },
  {
    $unwind: "$platforms",
  },
  {
    $group: {
      _id: "$localizationCode",
      platforms: {
        $push: "$platforms",
      },
    },
  },
  {
    $project: {
      localizationCode: "$_id",
      platforms: 1,
      _id: 0,
    },
  },
];
