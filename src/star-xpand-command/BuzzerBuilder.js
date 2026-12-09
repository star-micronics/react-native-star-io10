import { BaseStarXpandCommandBuilder } from "./BaseStarXpandCommandBuilder";
import { StarXpandCommandParameterConverter } from "../util/StarXpandCommandParameterConverter";
export class BuzzerBuilder extends BaseStarXpandCommandBuilder {
    _parameters;
    constructor() {
        super();
        this._parameters = new Map([
            ["category", "Buzzer"],
            ["contents", new Array()],
        ]);
    }
    actionDrive(parameter) {
        this._addAction(async () => {
            let contents = this._parameters.get("contents");
            contents.push(new Map([
                ["method", "Action.Drive"],
                [
                    "parameter",
                    new Map([
                        [
                            "channel",
                            StarXpandCommandParameterConverter.convertBuzzerChannel(parameter.channel),
                        ],
                        ["repeat", Math.floor(parameter.repeat)],
                        ["on_time", Math.floor(parameter.onTime)],
                        ["off_time", Math.floor(parameter.offTime)],
                    ]),
                ],
            ]));
        });
        return this;
    }
}
