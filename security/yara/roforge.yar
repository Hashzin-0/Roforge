// These rules produce review indicators. A match alone does not establish infection.
rule Roforge_Executable_Embedded_In_Image {
 strings:
  $png = { 89 50 4E 47 0D 0A 1A 0A }
  $jpg = { FF D8 FF }
  $pe = { 4D 5A }
  $elf = { 7F 45 4C 46 }
 condition:
  ($png at 0 or $jpg at 0) and ($pe in (8..filesize) or $elf in (8..filesize))
}

rule Roforge_Luau_Remote_Code_Execution {
 strings:
  $loader = "loadstring" ascii nocase
  $http1 = "HttpGet" ascii nocase
  $http2 = "GetAsync" ascii nocase
  $http3 = "RequestAsync" ascii nocase
 condition:
  $loader and any of ($http*)
}

rule Roforge_Luau_Encoded_Loader {
 strings:
  $loader = "loadstring" ascii nocase
  $chars = "string.char" ascii nocase
  $decode = "base64" ascii nocase
 condition:
  $loader and ($chars or $decode)
}

rule Roforge_Credential_Collection_With_Transport {
 strings:
  $secret1 = "Login Data" ascii nocase
  $secret2 = "AWS_SECRET_ACCESS_KEY" ascii nocase
  $secret3 = "BEGIN PRIVATE KEY" ascii nocase
  $send1 = "webhook" ascii nocase
  $send2 = "HttpPost" ascii nocase
  $send3 = "RequestAsync" ascii nocase
 condition:
  any of ($secret*) and any of ($send*)
}
