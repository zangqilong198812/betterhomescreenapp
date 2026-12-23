import test from 'node:test';
import assert from 'node:assert/strict';
import {validate,studio} from './wallpapers.mjs';
import worker from './worker.mjs';

const items=Array.from({length:10},(_,i)=>({
  id:'paper'+i, topic:'space', dark:true, premium:false, focalY:0.5,
  names:{en:'Sky','zh-Hans':'天空','zh-Hant':'天空',ja:'空'},
  version:'a'.repeat(20),hashes:{'cover.jpg':'9'.repeat(64)}
}));
const ids=items.map(i=>i.id);
const original={schema:1,items,featured:ids,bundled:[...ids],shelves:{calm:ids}};

test('allow ranking, membership and daily changes',()=>{
  const copy=JSON.parse(JSON.stringify(original));
  copy.items[0].premium=true;
  copy.featured.reverse();
  copy.shelves['today.2026-12-25']=['paper1'];
  validate(copy,original);
});

test('reject invalid curation and changes to pinned resources',()=>{
  for(const change of [
    d=>d.bundled.pop(),
    d=>d.items[2].version='bad',
    d=>d.items[0].hashes={},
    d=>d.featured[0]=d.featured[1],
    d=>d.items[0].premium='yes',
    d=>d.shelves.calm=['absent'],
    d=>d.shelves['today.2026-02-30']=['paper1'],
    d=>d.shelves['today.2026-12-25']=ids
  ]) {
    const copy=JSON.parse(JSON.stringify(original));
    change(copy);
    assert.throws(()=>validate(copy,original));
  }
});

test('management calls require admin credentials before storage access',async()=>{
  for(const path of ['state','save','upload','discard','publish']){
    const req=new Request('https://example.org/admin/api/'+path,{method:path==='state'?'GET':'POST'});
    const res=await worker.fetch(req,{ADMIN_TOKEN:'example',LIMIT:{limit:async()=>({success:true})}});
    assert.equal(res.status,401);
  }
});

test('GET cannot publish',async()=>{
  const req=new Request('https://example.org/admin/api/publish');
  assert.equal(await studio(req,{},status=>status),405);
});
