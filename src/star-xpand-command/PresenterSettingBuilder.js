import { BaseStarXpandCommandBuilder } from "./BaseStarXpandCommandBuilder";
import { StarXpandCommandParameterConverter } from "../util/StarXpandCommandParameterConverter";
export class PresenterSettingBuilder extends BaseStarXpandCommandBuilder {
    _parameters;
    constructor() {
        super();
        this._parameters = new Map([
            ["category", "Presenter"],
            ["contents", new Array()],
        ]);
    }
    settingMode(parameter) {
        this._addAction(async () => {
            let contents = this._parameters.get("contents");
            contents.push(new Map([
                ["method", "Mode"],
                [
                    "parameter",
                    new Map([
                        ["loop", parameter.loop],
                        ["hold", parameter.hold],
                        ["retract", parameter.retract],
                        ["hold_time", parameter.holdTime],
                    ]),
                ],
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
                            StarXpandCommandParameterConverter.convertPresenterLedType(parameter.type),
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
