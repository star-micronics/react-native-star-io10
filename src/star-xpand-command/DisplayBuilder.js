import { NativeModules } from "react-native";
import { BaseStarXpandCommandBuilder } from "./BaseStarXpandCommandBuilder";
import { StarIO10ErrorFactory } from "../star-io10-error/StarIO10ErrorFactory";
import { StarXpandCommandParameterConverter } from "../util/StarXpandCommandParameterConverter";
import { PrinterBaseBuilder } from "./PrinterBaseBuilder";
export class DisplayBuilder extends BaseStarXpandCommandBuilder {
    _parameters;
    constructor() {
        super();
        this._parameters = new Map([
            ["category", "Display"],
            ["contents", new Array()],
        ]);
    }
    styleInternationalCharacter(type) {
        this._addAction(async () => {
            let contents = this._parameters.get("contents");
            contents.push(new Map([
                ["method", "Style.InternationalCharacter"],
                [
                    "parameter",
                    new Map([
                        [
                            "type",
                            StarXpandCommandParameterConverter.convertDisplayInternationalCharacterType(type),
                        ],
                    ]),
                ],
            ]));
        });
        return this;
    }
    styleCharacterEncoding(type) {
        this._addAction(async () => {
            let contents = this._parameters.get("contents");
            contents.push(new Map([
                ["method", "Style.CharacterEncoding"],
                [
                    "parameter",
                    new Map([
                        [
                            "type",
                            StarXpandCommandParameterConverter.convertDisplayCharacterEncodingType(type),
                        ],
                    ]),
                ],
            ]));
        });
        return this;
    }
    styleCursorPositionTo(parameter) {
        this._addAction(async () => {
            let contents = this._parameters.get("contents");
            contents.push(new Map([
                ["method", "Style.CursorPositionTo"],
                [
                    "parameter",
                    new Map([
                        ["x", Math.floor(parameter.x)],
                        ["y", Math.floor(parameter.y)],
                    ]),
                ],
            ]));
        });
        return this;
    }
    actionClearLine() {
        this._addAction(async () => {
            let contents = this._parameters.get("contents");
            contents.push(new Map([
                ["method", "Action.Clear.Line"],
                ["parameter", new Map()],
            ]));
        });
        return this;
    }
    actionClearAll() {
        this._addAction(async () => {
            let contents = this._parameters.get("contents");
            contents.push(new Map([
                ["method", "Action.Clear.All"],
                ["parameter", new Map()],
            ]));
        });
        return this;
    }
    actionSetBackLightState(on) {
        this._addAction(async () => {
            let contents = this._parameters.get("contents");
            contents.push(new Map([
                ["method", "Action.Set.BackLightState"],
                ["parameter", new Map([["on", on]])],
            ]));
        });
        return this;
    }
    actionSetCursorState(state) {
        this._addAction(async () => {
            let contents = this._parameters.get("contents");
            contents.push(new Map([
                ["method", "Action.Set.CursorState"],
                [
                    "parameter",
                    new Map([
                        [
                            "value",
                            StarXpandCommandParameterConverter.convertCursorState(state),
                        ],
                    ]),
                ],
            ]));
        });
        return this;
    }
    actionSetContrast(value) {
        this._addAction(async () => {
            let contents = this._parameters.get("contents");
            contents.push(new Map([
                ["method", "Action.Set.Contrast"],
                [
                    "parameter",
                    new Map([
                        [
                            "value",
                            StarXpandCommandParameterConverter.convertContrast(value),
                        ],
                    ]),
                ],
            ]));
        });
        return this;
    }
    actionShowText(content) {
        this._addAction(async () => {
            let contents = this._parameters.get("contents");
            contents.push(new Map([
                ["method", "Action.Show.Text"],
                [
                    "parameter",
                    new Map([
                        [
                            "content",
                            StarXpandCommandParameterConverter.convertString(content),
                        ],
                    ]),
                ],
            ]));
        });
        return this;
    }
    actionShowImage(imageParameter) {
        this._addAction(async () => {
            let result = await NativeModules.DisplayBuilderWrapper.actionShowImage(imageParameter.source, imageParameter.effectDiffusion, imageParameter.threshold).catch(async (nativeError) => {
                let error = await StarIO10ErrorFactory.create(nativeError.code);
                throw error;
            });
            let displayImageObject = JSON.parse(result);
            if (PrinterBaseBuilder.appendMemoryAllocationFailureIfNeeded(this._parameters, displayImageObject)) {
                return;
            }
            if (!Object.prototype.hasOwnProperty.call(displayImageObject, "parameter")) {
                return;
            }
            let parameter = displayImageObject.parameter;
            if (!Object.prototype.hasOwnProperty.call(parameter, "source") ||
                !Object.prototype.hasOwnProperty.call(parameter, "width") ||
                !Object.prototype.hasOwnProperty.call(parameter, "height")) {
                return;
            }
            let contents = this._parameters.get("contents");
            contents.push(new Map([
                ["method", "Action.Show.Image"],
                [
                    "parameter",
                    new Map([
                        [
                            "source",
                            StarXpandCommandParameterConverter.convertString(parameter.source),
                        ],
                        ["width", parameter.width],
                        ["height", parameter.height],
                    ]),
                ],
            ]));
        });
        return this;
    }
}
