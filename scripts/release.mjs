// Create one immutable release. Only advance its pointer after verifying the remote bytes.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { locales, stem } from './languages.mjs';
import './build.mjs';

const [locale,version,notes] = process.argv.slice(2);
assert(locales.includes(locale) && /^2\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(version), 'Expected <locale> 2.x.y <notes.md>');
const repo='workhold/doca-templates';
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim();
const gh=(...args)=>execFileSync('gh',['release', ...args,'--repo',repo],{stdio:'inherit'});
const tag=locale+'-v'+version;
const path='releases/'+locale+'.json';
assert(!git('status','--porcelain','--','templates','scripts'), 'Commit and push sources first');
const head=git('rev-parse','HEAD');
assert.equal(git('ls-remote','origin','refs/heads/main').split(/\s/)[0],head,'Use published main');
if(existsSync(path)){
  const prev=JSON.parse(readFileSync(path));
  const [,minor,patch]=prev.tag.split('-v').at(-1).split('.').map(Number);
  const [,nextMinor,nextPatch]=version.split('.').map(Number);
  assert(nextMinor>minor || nextMinor===minor && nextPatch>patch, 'Release version must increase');
}
const dir='artifacts/'+locale+'/';
const name=stem(locale);
const files=['.json','.json.sha256','.manifest.json'].map(s=>dir+name+s);
const out='artifacts/verification/'+tag;
if(notes==='--verify'){
  assert.equal(git('rev-parse',tag+'^{commit}'),head);
}else{
  assert(notes && readFileSync(notes,'utf8').trim());
  gh('create',tag,'--target',head,'--title',tag+' · Doca templates','--latest='+String(locale==='zh'),'--notes-file',notes,...files);
}
mkdirSync(out,{recursive:true});
gh('download',tag,'-D',out,'--clobber');
for(const file of files)assert(readFileSync(file).equals(readFileSync(out+'/'+file.slice(dir.length))),file);
const manifest=JSON.parse(readFileSync(files[2]));
mkdirSync('releases',{recursive:true});
writeFileSync(path,JSON.stringify({locale,tag,...manifest},null,2)+'\n');
console.log('Verified',tag,'Commit and push',path);
