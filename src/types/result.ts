
export type Result<T, E = Error> =
    | { success: true, value: T }
    | { success: false, error: E }


export function ok<T>(value: T): Result<T, never> {
    return { success: true, value }
}

export function error<E>(error: E): Result<never, E> {
    return { success: false, error}
}

export function isOk<T, E>(result: Result<T, E>): result is {success: true, value: T} {
    return result.success
}

export function parseError(err: unknown): Error{

    return Error(String(err))

}
