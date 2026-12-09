import { BaseStarXpandCommandBuilder } from "./BaseStarXpandCommandBuilder";
import { StarXpandCommandParameterConverter } from "../util/StarXpandCommandParameterConverter";
export class DrawerBuilder extends BaseStarXpandCommandBuilder {
    _parameters;
    constructor() {
        super();
        this._parameters = new Map([
            ["category", "Drawer"],
            ["contents", new Array()],
        ]);
    }
    actionOpen(parameter) {
        this._addAction(async () => {
            let contents = this._parameters.get("contents");
            contents.push(new Map([
                ["method", "Action.Open"],
                [
                    "parameter",
                    new Map([
                        [
                            "channel",
                            StarXpandCommandParameterConverter.convertDrawerChannel(parameter.channel),
                        ],
                        ["on_time", Math.floor(parameter.onTime)],
                    ]),
                ],
            ]));
        });
        return this;
    }
}
