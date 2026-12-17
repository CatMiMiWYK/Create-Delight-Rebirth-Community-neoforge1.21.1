ServerEvents.recipes((e) => {
  e.replaceInput(
    { id: 'mynethersdelight:cooking/spicy_noodle_soup' },
    'mynethersdelight:ghasta',
    'createdelightcore:vermicelli'
  );
  // 挂面合成
  e.recipes.ratatouille
    .squeezing('createdelightcore:vermicelli', 'bakeries:whole_wheat_dough')
    .id('createdelightcore:squeezing/vermicelli');
  // 挂面相关
  e.recipes.farmersdelight
    .cooking('meals', [
        'minecraft:carrot',
        'minecraft:brown_mushroom',
        'createdelightcore:vermicelli',
        'farmersdelight:cabbage',
        'minecraft:carrot',
      ],
      'farmersdelight:vegetable_noodles',
      1.0,
      200
    )
    .id('createdelightcore:cooking/vegetable_noodles')
    .container('bowl');
  e.recipes.farmersdelight
    .cooking('meals', [
        'createdelightcore:vermicelli',
        'farmersdelight:fried_egg',
        'minecraft:dried_kelp',
        'minecraft:porkchop',
      ],
      'farmersdelight:noodle_soup',
      1.0,
      200
    )
    .id('createdelightcore:cooking/noodle_soup')
    .container('bowl');
  e.recipes.farmersdelight
    .cooking('meals', [
        'minecraft:beef',
        'minecraft:beef',
        'createdelightcore:board_noodles',
        'minecraft:carrot',
        'farmersdelight:cabbage',
        'farmersdelight:onion',
      ],
      'casualnessdelight:beef_noodles',
      1.0,
      200
    )
    .id('createdelightcore:cooking/beef_noodles')
    .container('bowl');
  // F11: board_noodles 装配线与切割已由 mods/createdelightcore/recipes.js 注册（带 id()），这里不再重复注册
});
