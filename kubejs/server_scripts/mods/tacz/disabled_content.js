if (global.hasMod('tacz')) {
  // F21：枪械工作台已放开（原 event.block('tacz:gun_smith_table') 规则已删除），文件保留作后续禁用规则入口
  CreateDelightCoreEvents.disabledBlocks((event) => {
    // 暂无禁用的 TACZ 方块
  });
}
