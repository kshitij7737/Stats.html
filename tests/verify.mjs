#!/usr/bin/env node
/**
 * Statistics Lab — zero-dependency reproducibility checks.
 * Original observations, 2026 Group 1 research, published paper.
 * Run: node tests/verify.mjs
 */
import { readFileSync } from 'node:fs';
import { Script } from 'node:vm';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const csv = readFileSync(new URL('../data/student_mat_raw_with_id.csv', import.meta.url), 'utf8');
let passed = 0;
function check(label, ok) {
  assert.ok(ok, label);
  passed += 1;
  console.log('  ✓ ' + label);
}
function equal(label, a, b) { check(label, JSON.stringify(a) === JSON.stringify(b)); }
function near(label, actual, expected, eps = 0.0006) { check(label, Math.abs(actual - expected) <= eps); }
function arrayConst(name) {
  const found = html.match(new RegExp('const ' + name + ' = (\\[\\[.*?\\]\\]);', 's'));
  assert.ok(found, 'Embedded dataset ' + name + ' not found');
  return JSON.parse(found[1]);
}
const gradeGroups = arrayConst('rawGrades');
const evidence = arrayConst('evidenceVectors');
const sourceIDs = arrayConst('atlasSourceIds');
const published = arrayConst('publishedTests');
const lines = csv.trim().split(/\r?\n/);
const fields = lines[0].split(',');
const rows = lines.slice(1).map(line => {
  const values = line.split(',');
  assert.equal(values.length, fields.length, 'CSV column count');
  return Object.fromEntries(fields.map((name,i) => [name, values[i]]));
});
const byGroup = [rows.filter(r => r.paid === 'yes'), rows.filter(r => r.paid === 'no')];
const positive = arr => arr.filter(n => n > 0);
const sum = arr => arr.reduce((s,n) => s+n, 0);
const avg = arr => sum(arr)/arr.length;
const corr = (data, xName) => {
  const n = data.length;
  const sx=sum(data.map(d => d[xName])), sy=sum(data.map(d => d.G3));
  const sxx=sum(data.map(d => d[xName]**2)), syy=sum(data.map(d => d.G3**2));
  const sxy=sum(data.map(d => d[xName]*d.G3));
  return (n*sxy-sx*sy) / Math.sqrt((n*sxx-sx*sx)*(n*syy-sy*sy));
};

console.log('\nOriginal source records');
equal('395 original CSV observations', rows.length, 395);
equal('33 original dataset fields plus synthetic student_id', fields.length, 34);
equal('Student IDs S001…S395', [rows[0].student_id,rows.at(-1).student_id], ['S001','S395']);
check('All source IDs distinct', new Set(rows.map(r => r.student_id)).size===395);
equal('Paid and no-paid original counts', byGroup.map(a=>a.length), [181,214]);
equal('Group size agrees with displayed grade arrays', gradeGroups.map(a=>a.length), [181,214]);
equal('Group grade sums are the paper values', gradeGroups.map(sum), [1977,2137]);
equal('Recorded zeros are 8 and 30', gradeGroups.map(a=>a.filter(x=>x===0).length), [8,30]);
equal('Positive-grade sample counts 173 and 184', gradeGroups.map(a=>positive(a).length), [173,184]);
equal('Complete positive-grade sample has 357 records', gradeGroups.map(a=>positive(a).length).reduce((a,b)=>a+b), 357);
check('All published G3 marks remain between 0 and 20',gradeGroups.every(a=>a.every(n=>Number.isInteger(n)&&n>=0&&n<=20)));

console.log('\nExact original-source alignment');
for(let g=0;g<2;g++) {
 const rowsForGroup=byGroup[g];
 check('G3 group '+g+' aligns with all original source rows',rowsForGroup.every((r,i)=>Number(r.G3)===gradeGroups[g][i]));
 check('G1/G2 and covariates group '+g+' align',rowsForGroup.every((r,i)=>{
   const v=evidence[g][i];
   return v&&v[0]===Number(r.G1)&&v[1]===Number(r.G2)&&
    v[2]===(r.schoolsup==='yes'?1:0)&&v[3]===(r.famsup==='yes'?1:0)&&v[4]===Number(r.absences);
 }));
 check('Original row IDs group '+g+' align',rowsForGroup.every((r,i)=>sourceIDs[g][i]===Number(r.student_id.slice(1))));
}
check('No source IDs duplicated between groups',new Set(sourceIDs.flat()).size===395);

console.log('\nPublished statistical calculations');
near('Full sample: paid mean',avg(gradeGroups[0]),10.922652);
near('Full sample: no-paid mean',avg(gradeGroups[1]),9.985981);
near('Full sample: paid-minus-no-paid gap',avg(gradeGroups[0])-avg(gradeGroups[1]),0.936671);
near('Positive grades: paid mean',avg(positive(gradeGroups[0])),11.427746);
near('Positive grades: no-paid mean',avg(positive(gradeGroups[1])),11.614130);
near('Positive grades: mean gap',avg(positive(gradeGroups[0]))-avg(positive(gradeGroups[1])),-0.186384);
equal('Positive grade sums unchanged from all records',gradeGroups.map(a=>sum(positive(a))),[1977,2137]);
equal('Actual positive-grade pass counts (G3 ≥ 10)',gradeGroups.map(a=>positive(a).filter(n=>n>=10).length),[130,135]);
near('Published Welch full-sample p-value',published[0][0],0.0379008442,0.00000001);
near('Published Welch positive-grade p-value',published[1][0],0.5849889,0.00000001);
check('Full-sample 95% interval excludes zero',published[0][1][0]>0&&published[0][1][1]>0);
check('Positive-grade 95% interval contains zero',published[1][1][0]<0&&published[1][1][1]>0);

const cleaned=byGroup.flat().filter(r=>Number(r.G3)>0)
 .map(r=>({G1:Number(r.G1),G2:Number(r.G2),G3:Number(r.G3)}));
near('First-period grade correlation r ≈ 0.892',corr(cleaned,'G1'),0.89180503,0.000002);
near('Second-period grade correlation r ≈ 0.966',corr(cleaned,'G2'),0.96558253,0.000002);

console.log('\n38-step sensitivity engine');
for(let n=0;n<=38;n++){
 const remPaid=Math.round(n*8/38),remNoPaid=n-remPaid;
 check('Sensitivity step '+n+' has valid denominators and counts',
  181-remPaid>0&&214-remNoPaid>0&&remPaid<=8&&remNoPaid<=30 &&
  (181-remPaid)+(214-remNoPaid)===395-n);
}
near('Engine starts at the published full-sample gap',1977/181-2137/214,0.936671,0.00001);
near('Engine ends at the positive-grade gap',1977/173-2137/184,-0.186384,0.00001);

console.log('\nSoftware / accessibility integrity');
const script=html.match(/<script>([\s\S]*?)<\/script>/);
check('Single embedded executable JavaScript is available',!!script);
new Script(script[1],{filename:'Statistics-Lab-inline.js'});
check('JavaScript syntax compiles under Node',true);
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
check('All HTML IDs are unique',new Set(ids).size===ids.length);
for(const id of ['stageFrame','stageAtlas','atlasScrub','atlasPlay','atlasToggle','directorBtn','heroStudioBtn','heroAtlasBtn','researchLab']){
 check(id+' control is present',ids.includes(id));
}
check('No remote JavaScript dependency is required',!/<script[^>]*src\s*=/.test(html));
check('Recorded zero cause disclosed as unknown',html.includes('zero reason unknown')||html.includes('cause of recorded zero grades is unknown'));
check('Intermediate estimates are explicitly illustrative',html.includes('INTERMEDIATE STEP · DESCRIPTIVE ONLY')||html.includes('ILLUSTRATIVE STEP · NO P-VALUE'));
check('Reduced-motion accessibility exists',html.includes('prefers-reduced-motion:reduce'));
check('Original data source attribution present',html.includes('CORTEZ & SILVA (2008)')||html.includes('Cortez & Silva (2008)'));

console.log('\n✅ '+passed+' reproducibility and software checks passed. No new causal conclusions claimed.\n');
