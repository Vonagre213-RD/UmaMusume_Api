export type BasicImageType = {
    name: string,
    url: string,
    path: string,
}

export type StatRanks =
    | "G"
    | "G+"
    | "F"
    | "F+"
    | "E"
    | "E+"
    | "D"
    | "D+"
    | "C"
    | "C+"
    | "B"
    | "B+"
    | "A"
    | "A+"
    | "S"
    | "S+"
    | "SS"
    | "SS+"

export type UmaStat =
    | "Speed"
    | "Stamina"
    | "Power"
    | "Guts"
    | "Wit"
