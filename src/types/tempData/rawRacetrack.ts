export interface RawRacetrack {
    courses: RawCourse[];
    id:      string;
}

export interface RawCourse {
    corners:         RawCorner[];
    distance:        number;
    id:              number;
    inout:           number;
    laps:            RawLap[];
    length:          number;
    noMansLand:      RawNoMansLand[];
    overlaps:        string[];
    phases:          RawPhase[];
    positionKeepEnd: number;
    slopes:          RawSlope[];
    spurtStart:      RawSpurtStart;
    statThresholds:  number[];
    straights:       RawStraight[];
    terrain:         number;
    terrainChanges:  RawTerrainChange[];
    tight_track:     number;
    turn:            number;
}

export interface RawCorner {
    end:    number;
    number: number;
    start:  number;
}

export interface RawLap {
    end:   number;
    lap:   number;
    start: number;
}

export interface RawNoMansLand {
    end:   number;
    start: number;
}

export interface RawPhase {
    end:   number;
    id:    number;
    start: number;
}

export interface RawSlope {
    end:   number;
    slope: number;
    start: number;
}

export interface RawSpurtStart {
    lap:      number;
    location: RawLocation[];
    meters:   number;
}

export type RawLocation = "corner" | "final_corner" | "straight" | "uphill" | "final_straight" | "downhill";

export interface RawStraight {
    end:       number;
    frontType: number;
    start:     number;
}

export interface RawTerrainChange {
    start:   number;
    terrain: number;
}
