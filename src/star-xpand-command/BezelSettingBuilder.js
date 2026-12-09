import { BaseStarXpandCommandBuilder } from "./BaseStarXpandCommandBuilder";
import { StarXpandCommandParameterConverter } from "../util/StarXpandCommandParameterConverter";
export class BezelSettingBuilder extends BaseStarXpandCommandBuilder {
    _parameters;
    constructor() {
        super();
        this._parameters = new Map([
            ["category", "Bezel"],
            ["contents", new Array()],
        ]);
    }
    settingAutomaticPageLength(enable) {
        this._addAction(async () => {
            let contents = this._parameters.get("contents");
            contents.push(new Map([
                ["method", "AutomaticPageLength"],
                ["parameter", new Map([["enable", enable]])],
            ]));
        });
        return this;
    }
    settingLedAutomaticBlink(parameter) {
        this._addAction(async () => {
            let contents = this._parameters.get("contents");
            contents.push(new Map([
                ["method", "Led.AutomaticBlink"],
                [
                    "parameter",
                    new Map([
                        [
                            "type",
                            StarXpandCommandParameterConverter.convertBezelLedType(parameter.type),
                        ],
                        ["on_time", parameter.onTime],
                        ["off_time", parameter.offTime],
                    ]),
                ],
            ]));
        });
        return this;
    }
}
