

//to-do, this it's pretty complicated and I want to finish this fast, it will be for later
export function translateSkillEvoConditions(evoCond: (string | number)[][][]) {

    // Level 1: OR conditions (only one block needs to be met)
    // Level 2: AND conditions (all within the block must be met)
    // Level 3: SAME (the specific condition tuple itself)

    const _orConditions: string[] = [];

    for (const orConditions of evoCond) {
        const text = orConditions[0];

        console.log(text)
        if (!text) return null;
        for (const andConditions of orConditions) {

            const andText = andConditions.join("=");

            text?.concat(andText);
        }

        orConditions?.push(text);
    }

}

