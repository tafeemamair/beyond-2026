import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {validateArchive,selectMilestones,formatDate,type Milestone} from "../lib/archive.ts";

const raw:unknown=JSON.parse(readFileSync(new URL("../data/milestones.json", import.meta.url),"utf8"));
assert.ok(validateArchive(raw));
const data=raw as Milestone[];

test("initial public records have unique IDs, valid dates and evidence",()=>assert.ok(validateArchive(data)));
test("rejects duplicate and invalid records",()=>{
  assert.equal(validateArchive([data[0],data[0]]),false);
  assert.equal(validateArchive([{...data[0],date:"2026-02-30"}]),false);
  assert.equal(validateArchive([{...data[0],evidence:{label:"X",url:"javascript:alert(1)"}}]),false);
  assert.equal(validateArchive([{...data[0],summary:" "}]),false);
});
test("category filter and search are case-insensitive and composable",()=>{
  assert.equal(selectMilestones(data,"AI applications","  GEMINI ").length,1);
  assert.equal(selectMilestones(data,"AI agents","gemini").length,0);
  assert.equal(selectMilestones(data,"All","nonexistent").length,0);
});
test("chronological and reverse ordering do not mutate input",()=>{
  const ids=data.map(x=>x.id);
  assert.equal(selectMilestones(data,"All","","oldest")[0].date,"2026-08-26");
  assert.equal(selectMilestones(data,"All","","newest")[0].date,"2026-12-27");
  assert.deepEqual(data.map(x=>x.id),ids);
});
test("date display is stable across time zones",()=>assert.equal(formatDate("2026-12-27"),"27 Dec 2026"));
