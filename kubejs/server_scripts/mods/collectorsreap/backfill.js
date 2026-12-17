if (global.hasAllMods(['collectorsreap', 'farmersdelight', 'create'])) {
  ServerEvents.recipes((event) => {
    const { kubejs } = event.recipes;
    // 1.21.1 回补：lucuma_bread（1.20.1 Collectors Reap/recipes.js 原配方）
    kubejs
      .shapeless('collectorsreap:lucuma_bread', ['#c:foods/bread', 'collectorsreap:lucuma'])
      .id('createdelightcore:collectorsreap/shapeless/lucuma_bread');
  });
}
