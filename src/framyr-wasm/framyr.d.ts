/* tslint:disable */
/* eslint-disable */

export class RunResult {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    get error(): string | undefined;
    set error(value: string | null | undefined);
    get html(): string | undefined;
    set html(value: string | null | undefined);
    output: string;
}

export function run(source: string): RunResult;

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly __wbg_get_runresult_error: (a: number) => [number, number];
    readonly __wbg_get_runresult_html: (a: number) => [number, number];
    readonly __wbg_get_runresult_output: (a: number) => [number, number];
    readonly __wbg_runresult_free: (a: number, b: number) => void;
    readonly __wbg_set_runresult_error: (a: number, b: number, c: number) => void;
    readonly __wbg_set_runresult_html: (a: number, b: number, c: number) => void;
    readonly __wbg_set_runresult_output: (a: number, b: number, c: number) => void;
    readonly run: (a: number, b: number) => number;
    readonly __wbindgen_externrefs: WebAssembly.Table;
    readonly __wbindgen_free: (a: number, b: number, c: number) => void;
    readonly __wbindgen_malloc: (a: number, b: number) => number;
    readonly __wbindgen_realloc: (a: number, b: number, c: number, d: number) => number;
    readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;

/**
 * Instantiates the given `module`, which can either be bytes or
 * a precompiled `WebAssembly.Module`.
 *
 * @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
 *
 * @returns {InitOutput}
 */
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
 * If `module_or_path` is {RequestInfo} or {URL}, makes a request and
 * for everything else, calls `WebAssembly.instantiate` directly.
 *
 * @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
 *
 * @returns {Promise<InitOutput>}
 */
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;
