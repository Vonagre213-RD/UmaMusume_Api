export interface RawTnewchar {
    card_specific:    RawCardSpecific[];
    char:             string;
    character_events: Array<string[] | RawCardSpecific>;
    dance:            string[];
    eat:              string;
    fs:               string;
    hundreds:         RawCardSpecific[];
    instructions:     string[];
    lazy:             string;
    mei:              string;
    ny:               string;
    outings:          RawCardSpecific[];
    races:            RawCardSpecific[];
    sh:               string;
    url:              string;
}

export interface RawCardSpecific {
    c: RawC[];
    i: string;
    n: string;
}

export interface RawC {
    o: string;
    r: unknown[];
}
