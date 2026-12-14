import {describe,it,expect} from "vitest";
import {AssetError,validateAssetFile,PublishSchema,BindingSchema} from "./studio-assets";
const input={asset_type:"Image",mime_type:"image/png",filename:"inventory.png",name:"Inventory",description:"Asset pessoal",bindings:[]};
describe("Roforge Studio Asset Resolver",()=>{
  it("aceita PNG com assinatura esperada",()=>{
    expect(()=>validateAssetFile(PublishSchema.parse(input),Buffer.from("89504e470d0a1a0a00000000","hex"))).not.toThrow();
  });
  it("bloqueia falsificação de formato, extensão e tamanho",()=>{
    expect(()=>validateAssetFile(PublishSchema.parse(input),Buffer.from("<script>evil</script>"))).toThrow(AssetError);
    expect(()=>validateAssetFile(PublishSchema.parse({...input,filename:"inventory.mp3"}),Buffer.from("89504e470d0a1a0a","hex"))).toThrow();
    expect(()=>validateAssetFile(PublishSchema.parse(input),Buffer.alloc(20_000_001))).toThrow();
  });
  it("não aceita path traversal nem propriedades fora da lista",()=>{
    expect(PublishSchema.safeParse({...input,filename:"../evil.png"}).success).toBe(false);
    const ids={session_id:"11111111-1111-4111-8111-111111111111",documentId:"22222222-2222-4222-8222-222222222222",nodeId:"animation"};
    expect(BindingSchema.safeParse({...ids,property:"AnimationId"}).success).toBe(true);
    expect(BindingSchema.safeParse({...ids,property:"Source"}).success).toBe(false);
  });
  it("rejeita bind para sessão não identificada",()=>{
    expect(BindingSchema.safeParse({session_id:"fake",documentId:"fake",nodeId:"a",property:"Image"}).success).toBe(false);
  });
});
