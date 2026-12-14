--!strict
local Config = {
    OpenDistance = 6, CloseDistance = 9, SessionTimeout = 90,
    TickInterval = 0.25, TalkInterval = 4,
    NPCs = table.freeze({
        ["NPC-001"] = table.freeze({ModelName = "VillageInformant", DisplayName = "Habitante da Vila"}),
        ["NPC-002"] = table.freeze({ModelName = "VillageResident", DisplayName = "Habitante da Vila"}),
    }),
    States = table.freeze({
        Idle = "AMBIENT_IDLE", Talking = "AMBIENT_TALKING", Listening = "AMBIENT_LISTENING",
        Greeting = "PLAYER_GREETING", Dialogue = "PLAYER_DIALOGUE", Returning = "RETURNING_TO_IDLE", Disabled = "DISABLED",
    }),
}
return table.freeze(Config)
