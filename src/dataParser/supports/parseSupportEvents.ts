import type { Support } from "../../types/supports/support.js";
import { insertToTable } from "../helpers/insertToTable.js";
import { supportTables } from "./supportTables.js";


//DA SUPPER LOOPS NESTS
export function parseSupportEvents(support: Support): void {
    const id = `support-${supportTables.supports.rows.length}`;

    for (const section of support.events) {
        const sectionRow = {
            id: `support_event_section-${supportTables.supportEventSections.rows.length}`,
            supportId: id,
            name: section.name
        };

        const sectionId = insertToTable(supportTables.supportEventSections, sectionRow.id, sectionRow);

        for (const chainEventLevel of section.chainEvents) {
            const levelRow = {
                id: `support_chain_event_level-${supportTables.supportChainEventLevels.rows.length}`,
                eventSectionId: sectionId,
                level: chainEventLevel.level
            };

            const levelId = insertToTable(supportTables.supportChainEventLevels, levelRow.id, levelRow);

            for (const chainEvent of chainEventLevel.events) {
                const eventRow = {
                    id: `support_chain_event-${supportTables.supportChainEvents.rows.length}`,
                    chainEventLevelId: levelId,
                    name: chainEvent.name,
                    level: chainEvent.level,
                    conditions: JSON.stringify(chainEvent.conditions),
                    showsAt: JSON.stringify(chainEvent.showsAt),
                    scenarioLink: chainEvent.scenarioLink
                };

                const eventId = insertToTable(supportTables.supportChainEvents, eventRow.id, eventRow);

                for (const choice of chainEvent.choices) {
                    const choiceRow = {
                        id: `support_event_choice-${supportTables.supportEventChoices.rows.length}`,
                        chainEventId: eventId,
                        position: choice.position
                    };

                    const choiceId = insertToTable(supportTables.supportEventChoices, choiceRow.id, choiceRow);

                    for (const outcome of choice.outcomes) {
                        const outcomeRow = {
                            id: `support_event_outcome-${supportTables.supportEventOutcomes.rows.length}`,
                            eventChoiceId: choiceId,
                            note: outcome.note
                        };

                        const outcomeId = insertToTable(supportTables.supportEventOutcomes, outcomeRow.id, outcomeRow);

                        for (const bonus of outcome.bonuses) {
                            const bonusRow = {
                                id: `support_event_outcome_bonus-${supportTables.supportEventOutcomeBonuses.rows.length}`,
                                outcomeId,
                                name: bonus.name,
                                values: JSON.stringify(bonus.values)
                            };

                            insertToTable(supportTables.supportEventOutcomeBonuses, bonusRow.id, bonusRow);
                        }
                    }
                }
            }
        }
    }
}
