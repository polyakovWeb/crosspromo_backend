// Этапы агрегации
// Из-за сложной структуры (глубокая вложенность искомого свойства "CrosspromoFiles")
// не удалось вытащить необходимые данные агрегированием
// Используется комбинированный подход формирования данных - агрегирование + форматирование на клиента
export const aggStages = [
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
