import cliProgres, { type Bar, type MultiBar, type Preset } from "cli-progress";

export interface ICentralizedMultiBar {
    multiBar: MultiBar;
    bars: Set<{
        name: string;
        bar: Bar;
    }>;
    format: string;
    preset: Preset;
    getBar(barName: string): {
        name: string;
        bar: Bar;
    } | null;
    stopBar(barName: string): void;
    addBar(barName: string, total: number, initialValue: number, payload: object): Bar;
    deleteBar(barName: string): void;
    clearBars(): void;
    getBarValue(barName: string): number | null;
    updateBarPayload(barName: string, updateBar: object): void;
    incrementBar(barName: string, value: number): void;
    stopMultibar(): void;
}

export class CentralizedMultiBar implements ICentralizedMultiBar {
    preset: Preset = cliProgres.Presets.shades_classic;
    multiBar: MultiBar = new cliProgres.MultiBar({}, this.preset);
    bars: Set<{ name: string; bar: Bar }> = new Set();
    format: string = "{bar} | {filename} | {value}/{total}";

    constructor(preset: Preset, format: string) {
        this.preset = preset;
        this.format = format;

        this.multiBar = new cliProgres.MultiBar({ format: this.format }, preset);
    }

    public getBar(barName: string): {
        name: string;
        bar: Bar;
    } | null {
        let foundBar: { name: string; bar: Bar } | null = null;

        for (const bar of this.bars) {
            if (bar.name === barName) {
                foundBar = bar;
            }
        }

        if (foundBar) {
            return foundBar;
        }
        return null;
    }

    public stopBar(barName: string): void {
        const bar = this.getBar(barName);

        if (bar) {
            bar.bar.stop();
        }
    }

    public stopMultibar() {
        this.multiBar.stop();
    }

    public addBar(barName: string, total: number, initialValue: number, payload: object): Bar {

        if(this.getBar(barName)){
            return this.getBar(barName)!.bar
        }
        const bar = this.multiBar.create(total, initialValue, payload);
        this.bars.add({ name: barName, bar });

        return bar;
    }

    public deleteBar(barName: string) {
        const bar = this.getBar(barName);
        if (bar) {
            this.stopBar(barName);
            this.bars.delete(bar);
        }
    }
    public clearBars() {
        this.bars.clear();
    }
    public updateBarPayload(barName: string, payload: object): void {
        const bar = this.getBar(barName);
        if (bar) {
            bar?.bar.update(payload);
        }
    }

    public incrementBar(barName: string, value: number): void {
        const bar = this.getBar(barName);
        if (bar) {
            bar?.bar.increment(value);
        }
    }
    public getBarValue(barName: string): number | null {
        const bar = this.getBar(barName);

        if (bar) {
            return Math.trunc(bar.bar.getProgress() * 100);
        }
        return null;
    }
}
