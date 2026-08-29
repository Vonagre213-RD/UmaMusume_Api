// many to one(TSongDiscographyEntry)
export type TSong = {
    id: string;
    name: string;
};

// one to one(TMainPage)
export type TSongDiscographyEntry = {
    id: string;
    songId: string;
    type: string;
};

// one to many(TAlbum_SDE)
export type TAlbum = {
    id: string;
    name: string;
};

// many to many(TSong, TAlbum)
export type TAlbum_Song = {
    id: string;
    albumId: string;
    songId: string;
};
