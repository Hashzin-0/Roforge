// Conservative YARA supplements ClamAV. A clean result never authorizes execution.
rule Roforge_Executable_Embedded_In_Image {
 strings:
  $png = { 89 50 4E 47 0D 0A 1A 0A }
  $jpg = { FF D8 FF }
  $pe = { 4D 5A }
  $elf = { 7F 45 4C 46 }
 condition:
  ($png at 0 or $jpg at 0) and ($pe in (8..filesize) or $elf in (8..filesize))
}
