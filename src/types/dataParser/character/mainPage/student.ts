// many to one (TMainPage) — one per region/language
export type TStudentIntroduction = {
	id: string;
	mainPageId: string;
	region: string;
	videoTitle: string;
	videoUrl: string;
	videoPath: string;
	portraitImageId: string; // FK -> TBasicImage
};
