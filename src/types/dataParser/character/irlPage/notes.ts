// many to one (TIrlPage) — a structured note with optional nested facts
export type TNote = {
	id: string;
	irlPageId: string;
	description: string;
};

// many to one (TNote) — sub-facts of a note entry
export type TNoteFact = {
	id: string;
	noteId: string;
	content: string;
};
