import {describe,expect,it} from "vitest";
import {getCatalogIndex} from "@/lib/catalog";
import {loadApiContract} from "@/components/catalog/api-contract";

describe("catalogued Roforge API contracts",()=>{
 it("resolves every versioned endpoint to its documented OpenAPI operation and responses",async()=>{
  const items=await getCatalogIndex("api");
  const endpoints=items.filter(item=>item.origin==="own"&&item.category.startsWith("Roforge API v")&&item.endpoint?.startsWith("/api/v")&&!!item.method&&!!item.endpoint);
  expect(endpoints.length).toBeGreaterThan(0);
  for(const item of endpoints){
   const contract=await loadApiContract(item);
   expect(contract, item.method+" "+item.endpoint).not.toBeNull();
   expect(Object.keys(contract?.operation.responses??{}).length, item.method+" "+item.endpoint+" responses").toBeGreaterThan(0);
  }
 });
});
