import {readdirSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
for(const root of ['src','tests','scripts','web']){
  for(const entry of readdirSync(root,{recursive:true,withFileTypes:true})){
    if(!entry.isFile()||! /\.(m?js)$/.test(entry.name)) continue;
    const path=entry.parentPath+'/'+entry.name;
    const result=spawnSync(process.execPath,['--check',path],{stdio:'inherit'});
    if(result.status!==0)process.exit(1);
  }
}
