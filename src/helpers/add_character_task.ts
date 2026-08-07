import { CHARACTER_TASKS } from "../variables/globals.js";

export default function addCharacterTask(promise: Promise<void>) {

    if(CHARACTER_TASKS.size >= 5){
        return
    }

    CHARACTER_TASKS.add(promise)

    promise.finally(() => CHARACTER_TASKS.delete(promise))
}


export async function processCharacterTasks() {

    while (CHARACTER_TASKS.size > 0) {
        await Promise.race(CHARACTER_TASKS)
    }


}
