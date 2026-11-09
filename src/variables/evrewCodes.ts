//I may use this in a future 


export const EVREW_CODES = new Map<string, string>([
    ["sp", "Speed"],
    ["st", "Stamina"],
    ["pw", "Power"],
    ["gu", "Guts"],
    ["in", "Wit"],
    ["sk", "Hint"],
    ["bo", "Bond"],
    ["en", "Energy"],
    ["mo", "Mood"],
    ["pt", "Skill Points"],
    ["ee", "Chain Ended"],
    ["di", "Random Different Outcome"]
]);

export const SHOWS_AT_CODES = new Map<string, string>([
    ["ft", "After first training"],
    ["at", "Randomly after training (repeatable)"],
    ["ny", "Dating before the first New Year's"],
    ["fs", "After Finals (bond maxed)"],
    ["ff", "After Finals (bond not maxed)"],
    ["tf", "Training together failed"],
    ["pd", "Dating starts"]
]);

export const CONDITION_CODES = new Map<string, string>([
    ["win", "Win the {race}"],
    ["lose", "Lose the {race}"],
    ["do_not_win", "Do not win the {race}"],
    ["participate", "Participate in the {race}"],
    ["do_not_participate", "Do NOT participate in the {race}"],
    ["race_w2", "Win the {race} twice"],
    ["race_pn", "Place {position} or better in the {race}"],
    ["pick_and_win", "Pick the {race} as an objective and win"],
    ["dont_pick_and_win", "Enter the {race} as an optional race and win"],
    ["win_on_streak", "After the win streak, also win the {race}"],
    ["pop", "Be the #{n} favorite for the current race"],
    ["use_strategy", "Use the {strategy} strategy"],
    ["clear_objective", "Clear objective #{n}"],

    ["win_or", "Win {race A} or {race B}"],
    ["win_all", "Win the following races: {list}"],
    ["win_n_of", "Win at least {n} of the following races"],
    ["win_all_g1_rival", "Win all G1 races against {char}"],

    ["win_g1", "Win any G1 / Win {n} G1 races"],
    ["never_won_g1_before", "No previous G1 wins"],
    ["won_g1_before", "At least one previous G1 win"],
    ["win_g1_track", "Win a G1 on the {track} racetrack ({n}×)"],
    ["win_g1_length", "Win a {distance} G1 ({n}×)"],
    ["win_g1_strat", "Win a G1 as {strategy} ({n}×)"],
    ["win_g1_year", "Win at least one/{n} G1 during year {y}"],
    ["win_g1_cnt_class_distance", "In the {class}, win at least {n} {distance} G1 races"],
    ["win_streak_graded", "Win streak of {n}+ graded races (G3, G2, G1)"],
    ["gn_race_w", "Win any {grade} race ({n}×)"],
    ["gn_race_no_w", "Win any non-objective {grade} race ({n}×)"],
    ["y_gn_race_w", "Win {n} {grade} races in year {y}"],
    ["dt_race_w", "Win at least {n} {dist/terrain} races"],
    ["dt_gn_race_w", "Win any {grade} {dist/terrain} race ({n}×)"],
    ["y_dt_gn_race_no_w", "Win any non-objective {grade} {dist/terrain} race in year {y} ({n}×)"],
    ["rt_race_w", "Win a race on the {track} racetrack ({n}×)"],

    ["beat_rival", "Participate in {race} and beat {char}"],
    ["lose_to_rival", "Participate in {race} and lose to {char}"],
    ["rival_draw", "Both you and {char} lose the {race}"],
    ["rn_race_w", "Win against any of these characters: {chars}, {n} times"],
    ["win_as_strat", "Win the {race} as {strategy}"],
    ["win_as_not_strat", "Win the {race} with any strategy other than {strategy}"],

    ["date", "Triggers in {class}, {date}"],
    ["fan", "Have at least {n} fans"],
    ["fans_before_finals", "Have at least {n} fans before the finals"],
    ["dist_wins_branch", "Rewards depend on the number of {distance} wins"],
    ["racetrack_wins_branch", "Rewards depend on the number of {track} racetrack wins"],

    ["ev", "Trigger the 「{event}」 training event"],
    ["ev_cn_on", "In the 「{event}」 event, get the outcome after selecting choice #{n}"],
    ["obj", "Objective-related; event varies by your result"],
    ["scen_gl_songs", "{n} songs learned (excluding GIRLS' LEGEND U)"],
    ["larc_trust", "Pick the respective character's choice in the \"With\" event"],
    ["brian_five", "Or win at least 5 G1 races before the third year"],
    ["gold_city_race", "From Senior Year Early May, rewards for non-objective races change"],
    ["win_connect_live", "Finish your Fan Promise from the previous event"],
    ["third_any_non_objective", "Place 3rd in any non-objective race"],

    ["triple_crown", "Win the Triple Crown"],
    ["triple_tiara", "Win the Triple Tiara"],
    ["spring_triple_crown", "Win the Spring Triple Crown"],
    ["autumn_triple_crown_senior", "Win the senior Autumn Triple Crown"],
    ["autumn_triple_crown_same_year", "Win the Autumn Triple Crown in either year"],
    ["3_crown_route", "Select the Triple Crown route"],
    ["mile_route", "Select the Mile route"]
]);
