const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
global.window = global;
require('./data.js');
require('./catalog.js');
const dir = path.join(__dirname, 'skills/leona-motion-kit/references');
fs.mkdirSync(dir, {recursive:true});
const rows = Catalog.entries.flatMap(Catalog.variants);
const ids = new Set(rows.map(e=>e.id));
assert.equal(ids.size, EFFECTS.length);
assert.equal(rows.length, EFFECTS.length);
const index = ['# Leona Motion Kit', '', Catalog.entries.length+' 组 · '+rows.length+' 个动效', '',
  '| 编号 | ID | 中文 | English | 分类 |','|---|---|---|---|---|'];
for (const e of rows) {
  const {number,id,zh,en,cat,goalZh,goalEn,specZh,specEn,params,duration,anchor,source,code} = e;
  assert(/^[a-z0-9-]+$/.test(id) && params.length && code && goalZh && goalEn);
  const label = String(number).padStart(2,'0')+(Catalog.variants(e).length>1?'★':'');
  index.push('| '+label+' | ['+id+']('+id+'.json) | '+zh+' | '+en+' | '+cat+' |');
  fs.writeFileSync(path.join(dir,id+'.json'), JSON.stringify({number,id,zh,en,cat,goalZh,goalEn,specZh,specEn,params,duration,anchor,source,code},null,2)+'\n');
}
for(const file of fs.readdirSync(dir)){
  if (/^[a-z0-9-]+\.json$/.test(file) && !ids.has(file.slice(0,-5))) fs.unlinkSync(path.join(dir,file));
}
fs.writeFileSync(path.join(dir,'index.md'),index.join('\n')+'\n');
console.log(index[2]);
