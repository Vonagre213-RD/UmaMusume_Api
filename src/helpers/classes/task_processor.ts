import { ReportError } from "../../variables/report.js"

export type TaskFunction = () => Promise<void>
export type TaskOnCompleteCallback = () => void | Promise<void>

export interface TaskProcessor {

    tasks: Promise<void>[]
    maxTasks: number,
    queue: (() => Promise<void>)[]
    resolveDrainPromise(): void
    addTask(task: () => Promise<void>, taskOnCompleteCallback?: TaskOnCompleteCallback): void
    processTasks(): Promise<void>
    runNext(): void
    executeTask(task: () => Promise<void>, taskOnCompleteCallback?: TaskOnCompleteCallback): void
    onTaskComplete(promise: Promise<void>, taskOnCompleteCallback?: TaskOnCompleteCallback): void

}


export class TaskProcessor implements TaskProcessor {

    private drainPromise: Promise<void> | null = null
    private drainPromiseResolve: (() => void) | null = null
    tasks: Promise<void>[] = []
    queue: TaskFunction[] = []
    maxTasks: number = 4
    private activeTasks = 0


    constructor(maxTasks: number) {
        this.maxTasks = maxTasks

    }


    addTask(task: TaskFunction, taskOnCompleteCallback?: TaskOnCompleteCallback): void {

        if (this.activeTasks >= this.maxTasks) {
            this.queue.push(task)
        }
        else {
            this.executeTask(task, taskOnCompleteCallback)

        }


    }


    getActiveTasks(): Readonly<number> {
        return this.activeTasks
    }
    executeTask(task: () => Promise<void>, taskOnCompleteCallback?: TaskOnCompleteCallback): void {

        this.activeTasks++
        const promise = task().finally(() =>  this.onTaskComplete(promise, taskOnCompleteCallback))
        this.tasks.push(promise)
    }

    async onTaskComplete(promise: Promise<void>, taskOnCompleteCallback?: TaskOnCompleteCallback): Promise<void> {

        this.activeTasks--
        this.deleteTask(promise)

        this.runNext()


        if (taskOnCompleteCallback) {
            taskOnCompleteCallback()
        }
        if (this.activeTasks === 0 && this.queue.length === 0) {
            if (this.drainPromiseResolve) {
                this.resolveDrainPromise()
            }
            return
        }

    }

    resolveDrainPromise() {

        if (this.drainPromiseResolve) {
            this.drainPromiseResolve()
            this.drainPromiseResolve = null
            this.drainPromise = null
        }
    }
    deleteTask(promise: Promise<void>) {
        this.tasks = this.tasks.filter(task => task !== promise)

    }

    runNext(): void {


        while (this.queue.length > 0) {

            if (this.queue.length === 0 || this.activeTasks > this.maxTasks) {
                return
            }


            const task = this.queue.shift()
            if (!task) {
                return
            }

            this.executeTask(task)
        }
    }


    async processTasks(): Promise<void> {

        if (this.activeTasks === 0 && this.queue.length === 0) {
            return
        }


        if (!this.drainPromise) {

            this.drainPromise = new Promise(resolve => {

                this.drainPromiseResolve = resolve
            })
        }

        return this.drainPromise
    }




}
