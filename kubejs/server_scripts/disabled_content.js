// F24：Traveloptics 整套放弃使用。jar 已禁用（mods/traveloptics-1.21.1-7.2.0.jar.disabled），
// 此规则兜底：即使 packwiz 把 jar 拉回来，也把该命名空间的物品/方块全禁。
if (global.hasMod('traveloptics')) {
  CreateDelightCoreEvents.disabledItems((event) => {
    event.regex(/traveloptics:.*/);
  });

  CreateDelightCoreEvents.disabledBlocks((event) => {
    event.regex(/traveloptics:.*/).replaceGeneratedWith('minecraft:air');
  });
}