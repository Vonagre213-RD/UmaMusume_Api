// many to one(THorse)
export type THorse = {
    id: string;
    name: string;
    country: string;
    sireId: string | null;
    damId: string | null;
};
