import type { RawCareerRivalUnderscore } from "../types/tempData/rawCareerRivalUnderscore.js";
import type { RawCareerRivalDash } from "../types/tempData/rawCareerRivalDash.js";
import type { RawCharProfile } from "../types/tempData/rawCharProfile.js";
import type { RawCharacterProfile } from "../types/tempData/rawCharacterProfile.js";
import type { RawCharacterCardSource } from "../types/tempData/rawCharacterCardSource.js";
import type { RawCharacter } from "../types/tempData/rawCharacter.js";
import type { RawCharacterExtended } from "../types/tempData/rawCharacterExtended.js";
import type { RawDbFilesCardTalentLevelUpgradeItem, RawDbFilesCardTalentUpgrade, RawDbFilesSingleModeRank, RawDbFilesSuccessionRelation, RawDbFilesSuccessionRelationMember, RawDbFilesSupportCardLevel, RawDbFilesTrainingChallengeExam, RawDbFilesTrainingChallengeScore } from "../types/tempData/rawDbFiles.js";
import type { RawDictChoiceText, RawDictEventReward, RawDictTrainingEventNames, RawDictTrainingEventNamesById, RawDictTrainingEventPair } from "../types/tempData/rawDict.js";
import type { RawDownloadedFilesList } from "../types/tempData/rawDownloadedFilesList.js";
import type { RawEventChampionsMeeting, RawEventLegendRace, RawEventStoryEvent, RawEventStoryEventsBingo, RawEventStoryEventsReward } from "../types/tempData/rawEvent.js";
import type { RawEvolutionEntry } from "../types/tempData/rawEvolution.js";
import type { RawFactor } from "../types/tempData/rawFactor.js";
import type { RawForesightModel, RawForesightPredictedRelease, RawForesightTimeline } from "../types/tempData/rawForesight.js";
import type { RawGachaCharBanner, RawGachaCharStandard, RawGachaSpecial, RawGachaSupportBanner, RawGachaSupportStandard, RawGachaYearsByServer } from "../types/tempData/rawGacha.js";
import type { RawItem } from "../types/tempData/rawItem.js";
import type { RawLayoutData } from "../types/tempData/rawLayoutData.js";
import type { RawMissionsEvent, RawMissionsEventDated, RawMissionsSpecialTransferEvent, RawMissionsSpecialTransferSchedule, RawMissionsStoryEvent, RawMissionsStoryEvents, RawMissionsStoryEventsAlt } from "../types/tempData/rawMission.js";
import type { RawMobAppearance } from "../types/tempData/rawMobAppearance.js";
import type { RawMobDetailsById, RawMobSkill } from "../types/tempData/rawMobDetail.js";
import type { RawMob } from "../types/tempData/rawMob.js";
import type { RawMobExtended } from "../types/tempData/rawMobExtended.js";
import type { RawNewItem } from "../types/tempData/rawNewItem.js";
import type { RawNickname } from "../types/tempData/rawNickname.js";
import type { RawRaceInstance } from "../types/tempData/rawRaceInstance.js";
import type { RawRaceFan } from "../types/tempData/rawRaceFan.js";
import type { RawRaceReward } from "../types/tempData/rawRaceReward.js";
import type { RawRace } from "../types/tempData/rawRace.js";
import type { RawRaceExtended } from "../types/tempData/rawRaceExtended.js";
import type { RawRacetrack } from "../types/tempData/rawRacetrack.js";
import type { RawRacetrackExtended } from "../types/tempData/rawRacetrackExtended.js";
import type { RawRlRace } from "../types/tempData/rawRlRace.js";
import type { RawScenario } from "../types/tempData/rawScenario.js";
import type { RawKoSkill } from "../types/tempData/rawKoSkill.js";
import type { RawStaticCharacterProfileTranslation, RawStaticCharacterRlDetail, RawStaticCommonCharEvent, RawStaticCommonOtherEvent, RawStaticEvoString, RawStaticScenarioFactor, RawStaticScenario, RawStaticSkillCondition, RawStaticSkillConditionValues, RawStaticSkillEffectValue } from "../types/tempData/rawStatic.js";
import type { RawStatusEffect } from "../types/tempData/rawStatusEffect.js";
import type { RawStoryEvent } from "../types/tempData/rawStoryEvent.js";
import type { RawSupportEffect } from "../types/tempData/rawSupportEffect.js";
import type { RawSupportCardSource } from "../types/tempData/rawSupportCardSource.js";
import type { RawTnewchar } from "../types/tempData/rawTnewchar.js";
import type { RawTrainerTitle } from "../types/tempData/rawTrainerTitle.js";
import type {
    RawTrainingEvent,
    RawSsrTrainingEventEntry,
    RawSrTrainingEventEntry,
    RawSharedTrainingEventEntry,
    RawFriendTrainingEventEntry,
    RawGroupTrainingEventEntry,
    RawCharTrainingEventEntry,
    RawCharCardTrainingEventEntry,
    RawScenarioTrainingEventEntry
} from "../types/tempData/rawTrainingEvent.js";
import type { RawTrophy } from "../types/tempData/rawTrophy.js";
import type { RawUraFan } from "../types/tempData/rawUraFan.js";
import type { RawUraObjective } from "../types/tempData/rawUraObjective.js";
import type { RawUraRaceReward } from "../types/tempData/rawUraRaceReward.js";
import type { RawUraRace } from "../types/tempData/rawUraRace.js";
import type { RawCharacterCard } from "../types/tempData/rawCharacterCard.js";
import type { RawSkill } from "../types/tempData/rawSkill.js";
import type { RawSupportCard } from "../types/tempData/rawSupportCard.js";

export type GameTemporalData = {
    careerRivals: RawCareerRivalDash[];
    careerRivalsUnderscore: RawCareerRivalUnderscore[];
    charProfiles: RawCharProfile[];
    characterCardSources: RawCharacterCardSource[];
    characterCards: RawCharacterCard[];
    characterProfiles: RawCharacterProfile[];
    characters: RawCharacter[];
    charactersExtended: RawCharacterExtended[];
    downloadedFilesList: RawDownloadedFilesList[];
    events: unknown;
    evolutions: RawEvolutionEntry[];
    factors: RawFactor;
    gametoraFileNames: unknown;
    items: RawItem[];
    layoutData: RawLayoutData;
    mobAppearances: RawMobAppearance[];
    mobs: RawMob[];
    mobsExtended: RawMobExtended;
    newItem: RawNewItem[];
    nicknames: RawNickname[];
    raceFans: RawRaceFan[];
    raceRewards: RawRaceReward[];
    raceInstances: RawRaceInstance[];
    races: RawRace[];
    racesExtended: RawRaceExtended[];
    racetracks: RawRacetrack[];
    racetracksExtended: RawRacetrackExtended[];
    rlRaces: RawRlRace[];
    scenarios: RawScenario[];
    skills: RawSkill[];
    statusEffects: RawStatusEffect[];
    storyEvents: RawStoryEvent[];
    supportCardSources: RawSupportCardSource[];
    supportCards: RawSupportCard[];
    supportEffects: RawSupportEffect[];
    tnewchar: RawTnewchar;
    trainerTitles: RawTrainerTitle[];
    trophies: RawTrophy[];
    uraFans: RawUraFan[];
    uraObjectives: RawUraObjective[];
    uraRaceRewards: RawUraRaceReward[];
    uraRaces: RawUraRace[];
    cardTalentLevelUpgradeItem: RawDbFilesCardTalentLevelUpgradeItem[];
    cardTalentUpgrade: RawDbFilesCardTalentUpgrade[];
    singleModeRank: RawDbFilesSingleModeRank[];
    successionRelation: RawDbFilesSuccessionRelation[];
    successionRelationMember: RawDbFilesSuccessionRelationMember[];
    supportCardLevel: RawDbFilesSupportCardLevel[];
    trainingChallengeExam: RawDbFilesTrainingChallengeExam[];
    trainingChallengeScore: RawDbFilesTrainingChallengeScore[];
    choiceTextsJa: RawDictChoiceText;
    evrew: RawDictEventReward;
    teNamesByIdEn: RawDictTrainingEventNamesById;
    teNamesByIdJa: RawDictTrainingEventNamesById;
    teNamesByIdKo: RawDictTrainingEventNamesById;
    teNamesByIdZhTw: RawDictTrainingEventNamesById;
    teNamesEn: RawDictTrainingEventNames;
    teNamesJa: RawDictTrainingEventNames;
    teNamesKo: RawDictTrainingEventNames;
    teNamesZhTw: RawDictTrainingEventNames;
    tePairsEn: RawDictTrainingEventPair[];
    tePairsJa: RawDictTrainingEventPair[];
    tePairsKo: RawDictTrainingEventPair[];
    tePairsZhTw: RawDictTrainingEventPair[];
    layoutDataEn: RawLayoutData;
    raceFansEn: RawRaceFan[];
    raceRewardsEn: RawRaceReward[];
    storyEventsEn: RawStoryEvent[];
    cardTalentUpgradeEn: RawDbFilesCardTalentUpgrade[];
    singleModeRankEn: RawDbFilesSingleModeRank[];
    successionRelationEn: RawDbFilesSuccessionRelation[];
    successionRelationMemberEn: RawDbFilesSuccessionRelationMember[];
    supportCardLevelEn: RawDbFilesSupportCardLevel[];
    trainingChallengeExamEn: RawDbFilesTrainingChallengeExam[];
    trainingChallengeScoreEn: RawDbFilesTrainingChallengeScore[];
    championsMeetingEn: RawEventChampionsMeeting[];
    legendRaceEn: RawEventLegendRace[];
    foresightModelEn: RawForesightModel;
    foresightPredictedReleasesEn: RawForesightPredictedRelease;
    foresightTimelineEn: RawForesightTimeline;
    charStandardEn: RawGachaCharStandard[];
    specialEn: RawGachaSpecial[];
    supportStandardEn: RawGachaSupportStandard[];
    missionsChampionsMeetingEn: RawMissionsEvent[];
    missionsCircleEn: RawMissionsEvent[];
    missionsDailyEn: RawMissionsEvent[];
    missionsLegendRaceDailyEn: RawMissionsEvent[];
    missionsLegendRaceLimitedEn: RawMissionsEvent[];
    missionsLimitedEn: RawMissionsEventDated[];
    missionsMainEn: RawMissionsEvent[];
    missionsPlayerTitleEn: RawMissionsEvent[];
    missionsRacingCarnivalDailyEn: RawMissionsEvent[];
    missionsRacingCarnivalLimitedEn: RawMissionsEvent[];
    missionsStoryDailyEn: RawMissionsStoryEvent[];
    missionsStoryLimitedEn: RawMissionsStoryEvent[];
    missionsStoryPlayerTitleEn: RawMissionsStoryEvent[];
    missionsTeamScoutDailyEn: RawMissionsEvent[];
    missionsTeamScoutLimitedEn: RawMissionsEvent[];
    missionsTrainerExamDailyEn: RawMissionsEvent[];
    missionsTrainerExamLimitedEn: RawMissionsEvent[];
    missionsSpecialTransferEventEn: RawMissionsSpecialTransferEvent[];
    missionsSpecialTransferScheduleEn: RawMissionsSpecialTransferSchedule[];
    mobDetails0En: RawMobDetailsById;
    mobDetails1En: RawMobDetailsById;
    mobDetails10En: RawMobDetailsById;
    mobDetails11En: RawMobDetailsById;
    mobDetails12En: RawMobDetailsById;
    mobDetails13En: RawMobDetailsById;
    mobDetails14En: RawMobDetailsById;
    mobDetails15En: RawMobDetailsById;
    mobDetails2En: RawMobDetailsById;
    mobDetails3En: RawMobDetailsById;
    mobDetails4En: RawMobDetailsById;
    mobDetails5En: RawMobDetailsById;
    mobDetails6En: RawMobDetailsById;
    mobDetails7En: RawMobDetailsById;
    mobDetails8En: RawMobDetailsById;
    mobDetails9En: RawMobDetailsById;
    championsMeeting: RawEventChampionsMeeting[];
    legendRace: RawEventLegendRace[];
    storyEventsBingo: RawEventStoryEventsBingo[];
    storyEventsRewards: RawEventStoryEventsReward[];
    eventsStoryEvents: RawEventStoryEvent[];
    charStandard: RawGachaCharStandard[];
    charBanners: RawGachaCharBanner[];
    special: RawGachaSpecial[];
    supportStandard: RawGachaSupportStandard[];
    supportBanners: RawGachaSupportBanner[];
    yearsByServer: RawGachaYearsByServer;
    racetracksPre25thAnni: RawRacetrack[];
    racetracksPre2ndAnni: RawRacetrack[];
    racetracksPreBreeders: RawRacetrack[];
    racetracksPreFirstAnni: RawRacetrack[];
    racetracksPreGff: RawRacetrack[];
    racetracksPreHanshinRebalance: RawRacetrack[];
    racetracksPreSantaAnita: RawRacetrack[];
    layoutDataKo: RawLayoutData;
    raceFansKo: RawRaceFan[];
    raceRewardsKo: RawRaceReward[];
    skillsKo: RawKoSkill[];
    cardTalentUpgradeKo: RawDbFilesCardTalentUpgrade[];
    singleModeRankKo: RawDbFilesSingleModeRank[];
    successionRelationKo: RawDbFilesSuccessionRelation[];
    successionRelationMemberKo: RawDbFilesSuccessionRelationMember[];
    supportCardLevelKo: RawDbFilesSupportCardLevel[];
    trainingChallengeExamKo: RawDbFilesTrainingChallengeExam[];
    trainingChallengeScoreKo: RawDbFilesTrainingChallengeScore[];
    championsMeetingKo: RawEventChampionsMeeting[];
    legendRaceKo: RawEventLegendRace[];
    foresightModelKo: RawForesightModel;
    foresightPredictedReleasesKo: RawForesightPredictedRelease;
    foresightTimelineKo: RawForesightTimeline;
    charStandardKo: RawGachaCharStandard[];
    specialKo: RawGachaSpecial[];
    supportStandardKo: RawGachaSupportStandard[];
    mobDetails0Ko: RawMobDetailsById;
    mobDetails1Ko: RawMobDetailsById;
    mobDetails10Ko: RawMobDetailsById;
    mobDetails11Ko: RawMobDetailsById;
    mobDetails12Ko: RawMobDetailsById;
    mobDetails13Ko: RawMobDetailsById;
    mobDetails14Ko: RawMobDetailsById;
    mobDetails15Ko: RawMobDetailsById;
    mobDetails2Ko: RawMobDetailsById;
    mobDetails3Ko: RawMobDetailsById;
    mobDetails4Ko: RawMobDetailsById;
    mobDetails5Ko: RawMobDetailsById;
    mobDetails6Ko: RawMobDetailsById;
    mobDetails7Ko: RawMobDetailsById;
    mobDetails8Ko: RawMobDetailsById;
    mobDetails9Ko: RawMobDetailsById;
    missions18: RawMissionsEventDated[];
    missionsChampionsMeeting: RawMissionsEvent[];
    missionsCircle: RawMissionsEvent[];
    missionsCollectRaidDaily: RawMissionsEvent[];
    missionsCollectRaidLimited: RawMissionsEvent[];
    missionsComeback: RawMissionsEventDated[];
    missionsDaily: RawMissionsEvent[];
    missionsLegendRaceDaily: RawMissionsEvent[];
    missionsLegendRaceLimited: RawMissionsEvent[];
    missionsLimited: RawMissionsEventDated[];
    missionsMain: RawMissionsEvent[];
    missionsPlayerTitle: RawMissionsEvent[];
    missionsRacingCarnivalDaily: RawMissionsEvent[];
    missionsRacingCarnivalLimited: RawMissionsEvent[];
    missionsStoryDaily: RawMissionsStoryEvent[];
    missionsStoryEvents: RawMissionsStoryEvents[];
    missionsStoryLimited: RawMissionsStoryEvent[];
    missionsStoryPlayerTitle: RawMissionsStoryEvent[];
    missionsStoryEventsAlt: RawMissionsStoryEventsAlt[];
    missionsTeamScoutDaily: RawMissionsEvent[];
    missionsTeamScoutLimited: RawMissionsEvent[];
    missionsTrainerExamDaily: RawMissionsEvent[];
    missionsTrainerExamLimited: RawMissionsEvent[];
    missionsSpecialTransferEvent: RawMissionsSpecialTransferEvent[];
    missionsSpecialTransferSchedule: RawMissionsSpecialTransferSchedule[];
    mobSkills: RawMobSkill[];
    mobDetails0: RawMobDetailsById;
    mobDetails1: RawMobDetailsById;
    mobDetails10: RawMobDetailsById;
    mobDetails11: RawMobDetailsById;
    mobDetails12: RawMobDetailsById;
    mobDetails13: RawMobDetailsById;
    mobDetails14: RawMobDetailsById;
    mobDetails15: RawMobDetailsById;
    mobDetails2: RawMobDetailsById;
    mobDetails3: RawMobDetailsById;
    mobDetails4: RawMobDetailsById;
    mobDetails5: RawMobDetailsById;
    mobDetails6: RawMobDetailsById;
    mobDetails7: RawMobDetailsById;
    mobDetails8: RawMobDetailsById;
    mobDetails9: RawMobDetailsById;
    staticCharacterProfileTranslations: RawStaticCharacterProfileTranslation[];
    staticCharacterRlDetails: RawStaticCharacterRlDetail[];
    staticCommonCharEvents: RawStaticCommonCharEvent[];
    staticCommonOtherEvents: RawStaticCommonOtherEvent[];
    staticEvoStrings: RawStaticEvoString[];
    staticScenarioFactors: RawStaticScenarioFactor[];
    staticScenarios: RawStaticScenario[];
    staticSkillConditionValues: RawStaticSkillConditionValues;
    staticSkillConditions: RawStaticSkillCondition[];
    staticSkillEffectValues: RawStaticSkillEffectValue;
    trainingEventsChar: RawCharTrainingEventEntry[];
    trainingEventsCharCard: RawCharCardTrainingEventEntry[];
    trainingEventsFriend: RawFriendTrainingEventEntry[];
    trainingEventsGroup: RawGroupTrainingEventEntry[];
    trainingEventsScenario: RawScenarioTrainingEventEntry[];
    trainingEventsShared: RawSharedTrainingEventEntry[];
    trainingEventsSr: RawSrTrainingEventEntry[];
    trainingEventsSsr: RawSsrTrainingEventEntry[];
    layoutDataZhTw: RawLayoutData;
    raceFansZhTw: RawRaceFan[];
    raceRewardsZhTw: RawRaceReward[];
    cardTalentUpgradeZhTw: RawDbFilesCardTalentUpgrade[];
    singleModeRankZhTw: RawDbFilesSingleModeRank[];
    successionRelationZhTw: RawDbFilesSuccessionRelation[];
    successionRelationMemberZhTw: RawDbFilesSuccessionRelationMember[];
    supportCardLevelZhTw: RawDbFilesSupportCardLevel[];
    trainingChallengeExamZhTw: RawDbFilesTrainingChallengeExam[];
    trainingChallengeScoreZhTw: RawDbFilesTrainingChallengeScore[];
    championsMeetingZhTw: RawEventChampionsMeeting[];
    legendRaceZhTw: RawEventLegendRace[];
    foresightModelZhTw: RawForesightModel;
    foresightPredictedReleasesZhTw: RawForesightPredictedRelease;
    foresightTimelineZhTw: RawForesightTimeline;
    charStandardZhTw: RawGachaCharStandard[];
    specialZhTw: RawGachaSpecial[];
    supportStandardZhTw: RawGachaSupportStandard[];
    mobDetails0ZhTw: RawMobDetailsById;
    mobDetails1ZhTw: RawMobDetailsById;
    mobDetails10ZhTw: RawMobDetailsById;
    mobDetails11ZhTw: RawMobDetailsById;
    mobDetails12ZhTw: RawMobDetailsById;
    mobDetails13ZhTw: RawMobDetailsById;
    mobDetails14ZhTw: RawMobDetailsById;
    mobDetails15ZhTw: RawMobDetailsById;
    mobDetails2ZhTw: RawMobDetailsById;
    mobDetails3ZhTw: RawMobDetailsById;
    mobDetails4ZhTw: RawMobDetailsById;
    mobDetails5ZhTw: RawMobDetailsById;
    mobDetails6ZhTw: RawMobDetailsById;
    mobDetails7ZhTw: RawMobDetailsById;
    mobDetails8ZhTw: RawMobDetailsById;
    mobDetails9ZhTw: RawMobDetailsById;
    [key: string]: unknown;
};

export const gameTemporalData: GameTemporalData = {
    careerRivals: [],
    careerRivalsUnderscore: [],
    charProfiles: [],
    characterCardSources: [],
    characterCards: [],
    characterProfiles: [],
    characters: [],
    charactersExtended: [],
    downloadedFilesList: [],
    events: [],
    evolutions: [],
    factors: {} as RawFactor,
    gametoraFileNames: {},
    items: [],
    layoutData: {} as RawLayoutData,
    mobAppearances: [],
    mobs: [],
    mobsExtended: {} as RawMobExtended,
    newItem: [],
    nicknames: [],
    raceFans: [],
    raceRewards: [],
    raceInstances: [],
    races: [],
    racesExtended: [],
    racetracks: [],
    racetracksExtended: [],
    rlRaces: [],
    scenarios: [],
    skills: [],
    statusEffects: [],
    storyEvents: [],
    supportCardSources: [],
    supportCards: [],
    supportEffects: [],
    tnewchar: {} as RawTnewchar,
    trainerTitles: [],
    trophies: [],
    uraFans: [],
    uraObjectives: [],
    uraRaceRewards: [],
    uraRaces: [],
    cardTalentLevelUpgradeItem: [],
    cardTalentUpgrade: [],
    singleModeRank: [],
    successionRelation: [],
    successionRelationMember: [],
    supportCardLevel: [],
    trainingChallengeExam: [],
    trainingChallengeScore: [],
    choiceTextsJa: [],
    evrew: [],
    teNamesByIdEn: {},
    teNamesByIdJa: {},
    teNamesByIdKo: {},
    teNamesByIdZhTw: {},
    teNamesEn: [],
    teNamesJa: [],
    teNamesKo: [],
    teNamesZhTw: [],
    tePairsEn: [],
    tePairsJa: [],
    tePairsKo: [],
    tePairsZhTw: [],
    layoutDataEn: {} as RawLayoutData,
    raceFansEn: [],
    raceRewardsEn: [],
    storyEventsEn: [],
    cardTalentUpgradeEn: [],
    singleModeRankEn: [],
    successionRelationEn: [],
    successionRelationMemberEn: [],
    supportCardLevelEn: [],
    trainingChallengeExamEn: [],
    trainingChallengeScoreEn: [],
    championsMeetingEn: [],
    legendRaceEn: [],
    foresightModelEn: {} as RawForesightModel,
    foresightPredictedReleasesEn: {} as RawForesightPredictedRelease,
    foresightTimelineEn: {} as RawForesightTimeline,
    charStandardEn: [],
    specialEn: [],
    supportStandardEn: [],
    missionsChampionsMeetingEn: [],
    missionsCircleEn: [],
    missionsDailyEn: [],
    missionsLegendRaceDailyEn: [],
    missionsLegendRaceLimitedEn: [],
    missionsLimitedEn: [],
    missionsMainEn: [],
    missionsPlayerTitleEn: [],
    missionsRacingCarnivalDailyEn: [],
    missionsRacingCarnivalLimitedEn: [],
    missionsStoryDailyEn: [],
    missionsStoryLimitedEn: [],
    missionsStoryPlayerTitleEn: [],
    missionsTeamScoutDailyEn: [],
    missionsTeamScoutLimitedEn: [],
    missionsTrainerExamDailyEn: [],
    missionsTrainerExamLimitedEn: [],
    missionsSpecialTransferEventEn: [],
    missionsSpecialTransferScheduleEn: [],
    mobDetails0En: {} as RawMobDetailsById,
    mobDetails1En: {} as RawMobDetailsById,
    mobDetails10En: {} as RawMobDetailsById,
    mobDetails11En: {} as RawMobDetailsById,
    mobDetails12En: {} as RawMobDetailsById,
    mobDetails13En: {} as RawMobDetailsById,
    mobDetails14En: {} as RawMobDetailsById,
    mobDetails15En: {} as RawMobDetailsById,
    mobDetails2En: {} as RawMobDetailsById,
    mobDetails3En: {} as RawMobDetailsById,
    mobDetails4En: {} as RawMobDetailsById,
    mobDetails5En: {} as RawMobDetailsById,
    mobDetails6En: {} as RawMobDetailsById,
    mobDetails7En: {} as RawMobDetailsById,
    mobDetails8En: {} as RawMobDetailsById,
    mobDetails9En: {} as RawMobDetailsById,
    championsMeeting: [],
    legendRace: [],
    storyEventsBingo: [],
    storyEventsRewards: [],
    eventsStoryEvents: [],
    charStandard: [],
    charBanners: [],
    special: [],
    supportStandard: [],
    supportBanners: [],
    yearsByServer: {} as RawGachaYearsByServer,
    racetracksPre25thAnni: [],
    racetracksPre2ndAnni: [],
    racetracksPreBreeders: [],
    racetracksPreFirstAnni: [],
    racetracksPreGff: [],
    racetracksPreHanshinRebalance: [],
    racetracksPreSantaAnita: [],
    layoutDataKo: {} as RawLayoutData,
    raceFansKo: [],
    raceRewardsKo: [],
    skillsKo: [],
    cardTalentUpgradeKo: [],
    singleModeRankKo: [],
    successionRelationKo: [],
    successionRelationMemberKo: [],
    supportCardLevelKo: [],
    trainingChallengeExamKo: [],
    trainingChallengeScoreKo: [],
    championsMeetingKo: [],
    legendRaceKo: [],
    foresightModelKo: {} as RawForesightModel,
    foresightPredictedReleasesKo: {} as RawForesightPredictedRelease,
    foresightTimelineKo: {} as RawForesightTimeline,
    charStandardKo: [],
    specialKo: [],
    supportStandardKo: [],
    mobDetails0Ko: {} as RawMobDetailsById,
    mobDetails1Ko: {} as RawMobDetailsById,
    mobDetails10Ko: {} as RawMobDetailsById,
    mobDetails11Ko: {} as RawMobDetailsById,
    mobDetails12Ko: {} as RawMobDetailsById,
    mobDetails13Ko: {} as RawMobDetailsById,
    mobDetails14Ko: {} as RawMobDetailsById,
    mobDetails15Ko: {} as RawMobDetailsById,
    mobDetails2Ko: {} as RawMobDetailsById,
    mobDetails3Ko: {} as RawMobDetailsById,
    mobDetails4Ko: {} as RawMobDetailsById,
    mobDetails5Ko: {} as RawMobDetailsById,
    mobDetails6Ko: {} as RawMobDetailsById,
    mobDetails7Ko: {} as RawMobDetailsById,
    mobDetails8Ko: {} as RawMobDetailsById,
    mobDetails9Ko: {} as RawMobDetailsById,
    missions18: [],
    missionsChampionsMeeting: [],
    missionsCircle: [],
    missionsCollectRaidDaily: [],
    missionsCollectRaidLimited: [],
    missionsComeback: [],
    missionsDaily: [],
    missionsLegendRaceDaily: [],
    missionsLegendRaceLimited: [],
    missionsLimited: [],
    missionsMain: [],
    missionsPlayerTitle: [],
    missionsRacingCarnivalDaily: [],
    missionsRacingCarnivalLimited: [],
    missionsStoryDaily: [],
    missionsStoryEvents: [],
    missionsStoryLimited: [],
    missionsStoryPlayerTitle: [],
    missionsStoryEventsAlt: [],
    missionsTeamScoutDaily: [],
    missionsTeamScoutLimited: [],
    missionsTrainerExamDaily: [],
    missionsTrainerExamLimited: [],
    missionsSpecialTransferEvent: [],
    missionsSpecialTransferSchedule: [],
    mobSkills: [],
    mobDetails0: {} as RawMobDetailsById,
    mobDetails1: {} as RawMobDetailsById,
    mobDetails10: {} as RawMobDetailsById,
    mobDetails11: {} as RawMobDetailsById,
    mobDetails12: {} as RawMobDetailsById,
    mobDetails13: {} as RawMobDetailsById,
    mobDetails14: {} as RawMobDetailsById,
    mobDetails15: {} as RawMobDetailsById,
    mobDetails2: {} as RawMobDetailsById,
    mobDetails3: {} as RawMobDetailsById,
    mobDetails4: {} as RawMobDetailsById,
    mobDetails5: {} as RawMobDetailsById,
    mobDetails6: {} as RawMobDetailsById,
    mobDetails7: {} as RawMobDetailsById,
    mobDetails8: {} as RawMobDetailsById,
    mobDetails9: {} as RawMobDetailsById,
    staticCharacterProfileTranslations: [],
    staticCharacterRlDetails: [],
    staticCommonCharEvents: [],
    staticCommonOtherEvents: [],
    staticEvoStrings: [],
    staticScenarioFactors: [],
    staticScenarios: [],
    staticSkillConditionValues: {} as RawStaticSkillConditionValues,
    staticSkillConditions: [],
    staticSkillEffectValues: {} as RawStaticSkillEffectValue,
    trainingEventsChar: [],
    trainingEventsCharCard: [],
    trainingEventsFriend: [],
    trainingEventsGroup: [],
    trainingEventsScenario: [],
    trainingEventsShared: [],
    trainingEventsSr: [],
    trainingEventsSsr: [],
    layoutDataZhTw: {} as RawLayoutData,
    raceFansZhTw: [],
    raceRewardsZhTw: [],
    cardTalentUpgradeZhTw: [],
    singleModeRankZhTw: [],
    successionRelationZhTw: [],
    successionRelationMemberZhTw: [],
    supportCardLevelZhTw: [],
    trainingChallengeExamZhTw: [],
    trainingChallengeScoreZhTw: [],
    championsMeetingZhTw: [],
    legendRaceZhTw: [],
    foresightModelZhTw: {} as RawForesightModel,
    foresightPredictedReleasesZhTw: {} as RawForesightPredictedRelease,
    foresightTimelineZhTw: {} as RawForesightTimeline,
    charStandardZhTw: [],
    specialZhTw: [],
    supportStandardZhTw: [],
    mobDetails0ZhTw: {} as RawMobDetailsById,
    mobDetails1ZhTw: {} as RawMobDetailsById,
    mobDetails10ZhTw: {} as RawMobDetailsById,
    mobDetails11ZhTw: {} as RawMobDetailsById,
    mobDetails12ZhTw: {} as RawMobDetailsById,
    mobDetails13ZhTw: {} as RawMobDetailsById,
    mobDetails14ZhTw: {} as RawMobDetailsById,
    mobDetails15ZhTw: {} as RawMobDetailsById,
    mobDetails2ZhTw: {} as RawMobDetailsById,
    mobDetails3ZhTw: {} as RawMobDetailsById,
    mobDetails4ZhTw: {} as RawMobDetailsById,
    mobDetails5ZhTw: {} as RawMobDetailsById,
    mobDetails6ZhTw: {} as RawMobDetailsById,
    mobDetails7ZhTw: {} as RawMobDetailsById,
    mobDetails8ZhTw: {} as RawMobDetailsById,
    mobDetails9ZhTw: {} as RawMobDetailsById
};
