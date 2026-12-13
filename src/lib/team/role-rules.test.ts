import {describe,it,expect} from "vitest";
import {ROLES,roleRank,isAbove,canManageRole} from "./role-rules";
describe("Roforge staff hierarchy",()=>{
 it("defines total ordering and never allows an equal rank to sanction a sibling",()=>{
  expect(ROLES).toEqual(["reviewer","moderator","admin","owner"]);
  expect(roleRank(null)).toBe(0);
  for(const role of ROLES)expect(isAbove(role,role)).toBe(false);
  expect(isAbove("owner","admin")).toBe(true);
  expect(isAbove("admin","owner")).toBe(false);
  expect(isAbove("moderator","reviewer")).toBe(true);
  expect(isAbove("moderator","moderator")).toBe(false);
  expect(isAbove("reviewer",null)).toBe(true);
 });
 it("only owner can manage admin recruitment; no one can create new owners",()=>{
  expect(canManageRole("owner","admin")).toBe(true);
  expect(canManageRole("admin","admin")).toBe(false);
  expect(canManageRole("admin","reviewer")).toBe(true);
  expect(canManageRole("moderator","reviewer")).toBe(false);
  for(const role of ROLES)expect(canManageRole(role,"owner")).toBe(false);
 });
});
