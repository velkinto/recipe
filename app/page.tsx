const RecipeDetail = () => {
  const recipe = {
    name: "经典红烧肉",
    image: "🥩",
    description: "肥而不腻，入口即化的经典家常菜",
    ingredients: [
      { name: "五花肉", emoji: "🥩", amount: "500g" },
      { name: "生抽", emoji: "🫗", amount: "3勺" },
      { name: "老抽", emoji: "🫗", amount: "1勺" },
      { name: "冰糖", emoji: "🍬", amount: "30g" },
      { name: "料酒", emoji: "🍶", amount: "2勺" },
      { name: "生姜", emoji: "🫚", amount: "3片" },
      { name: "大葱", emoji: "🧅", amount: "1根" },
      { name: "八角", emoji: "⭐", amount: "2个" },
      { name: "桂皮", emoji: "🪵", amount: "1小块" },
      { name: "香叶", emoji: "🍃", amount: "2片" },
    ],
    tools: [
      { name: "炒锅", emoji: "🍳" },
      { name: "砂锅", emoji: "🥘" },
      { name: "漏勺", emoji: "🥄" },
      { name: "刀", emoji: "🔪" },
      { name: "砧板", emoji: "🪵" },
    ],
    steps: [
      {
        title: "准备食材",
        description:
          "将五花肉洗净，切成3cm见方的块状。生姜切片，大葱切段备用。",
      },
      {
        title: "焯水去腥",
        description:
          "锅中加水，放入五花肉块，加入料酒和几片生姜，大火煮开后撇去浮沫，煮3分钟后捞出沥干。",
      },
      {
        title: "炒糖色",
        description:
          "热锅下少许油，放入冰糖小火炒制，待冰糖完全融化并变成焦糖色时，立即关火。",
      },
      {
        title: "炒制五花肉",
        description:
          "将焯过水的五花肉块放入糖色中，开中火翻炒，让每块肉都裹上糖色。",
      },
      {
        title: "调味炖煮",
        description:
          "加入生抽、老抽、料酒，放入生姜片、葱段、八角、桂皮、香叶，倒入热水没过肉块，大火烧开后转小火炖煮1小时。",
      },
      {
        title: "收汁装盘",
        description:
          "炖煮至肉块软烂后，开大火收汁，待汤汁浓稠时关火，撒上葱花即可装盘。",
      },
    ],
    tips: "💡 小贴士：炖煮过程中要经常翻动，避免粘锅",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* 菜谱标题区域 */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">{recipe.image}</div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            {recipe.name}
          </h1>
          <p className="text-lg text-gray-600">{recipe.description}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* 原材料区域 */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
              <span className="text-3xl mr-2">🥘</span>
              所需食材
            </h2>
            <div className="space-y-3">
              {recipe.ingredients.map((ingredient, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">{ingredient.emoji}</span>
                    <span className="text-gray-700 font-medium">
                      {ingredient.name}
                    </span>
                  </div>
                  <span className="text-gray-500 text-sm">
                    {ingredient.amount}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 厨具区域 */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
              <span className="text-3xl mr-2">🔧</span>
              所需厨具
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {recipe.tools.map((tool, index) => (
                <div
                  key={index}
                  className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <span className="text-2xl mr-3">{tool.emoji}</span>
                  <span className="text-gray-700 font-medium">{tool.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 制作步骤区域 */}
        <div className="mt-8 bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <span className="text-3xl mr-2">👨‍🍳</span>
            制作步骤
          </h2>
          <div className="space-y-6">
            {recipe.steps.map((step, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 底部提示 */}
        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm">{recipe.tips}</p>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;
