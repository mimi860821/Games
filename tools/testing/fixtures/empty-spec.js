// selftest 用：一項檢查都不做的空 spec，必須被判定為失敗
'use strict';
module.exports = async t => { await t.wait(50); };
