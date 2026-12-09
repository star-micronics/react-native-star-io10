import { BaseStarXpandCommandBuilder } from "./BaseStarXpandCommandBuilder";
import { StarXpandCommandParameterConverter } from "../util/StarXpandCommandParameterConverter";
import { PrinterBaseBuilder } from "./PrinterBaseBuilder";
import { Buffer } from "buffer";
export class DocumentBuilder extends BaseStarXpandCommandBuilder {
    _parameters;
    topContentsIndex = 0;
    constructor() {
        super();
        this._parameters = new Map([
            ["category", "Document"],
            ["contents", new Array()],
        ]);
    }
    settingTopMargin(height) {
        this._addAction(async () => {
            let contents = this._parameters.get("contents");
            contents.splice(this.topContentsIndex, 0, new Map([
                ["method", "Setting.TopMargin"],
                ["parameter", new Map([["height", height]])],
            ]));
            this.topContentsIndex++;
        });
        return this;
    }
    settingBlackMark(parameter) {
        this._addAction(async () => {
            let contents = this._parameters.get("contents");
            contents.splice(this.topContentsIndex, 0, new Map([
                ["method", "Setting.BlackMark"],
                [
                    "parameter",
                    new Map([
                        ["enable", parameter.enable],
                        [
                            "position",
                            StarXpandCommandParameterConverter.convertBlackMarkPosition(parameter.position),
                        ],
                    ]),
                ],
            ]));
            this.topContentsIndex++;
        });
        return this;
    }
    settingLabel(parameter) {
        this._addAction(async () => {
            let contents = this._parameters.get("contents");
            contents.splice(this.topContentsIndex, 0, new Map([
                ["method", "Setting.Label"],
                ["parameter", new Map([["enable", parameter.enable]])],
            ]));
            this.topContentsIndex++;
        });
        return this;
    }
    settingHoldPrint(parameter) {
        this._addAction(async () => {
            let contents = this._parameters.get("contents");
            contents.splice(this.topContentsIndex, 0, new Map([
                ["method", "Setting.HoldPrint"],
                ["parameter", new Map([["enable", parameter.enable]])],
            ]));
            this.topContentsIndex++;
        });
        return this;
    }
    settingPrintableArea(width) {
        this._addAction(async () => {
            let contents = this._parameters.get("contents");
            contents.splice(this.topContentsIndex, 0, new Map([
                ["method", "Setting.PrintableArea"],
                ["parameter", new Map([["width", width]])],
            ]));
            this.topContentsIndex++;
        });
        return this;
    }
    addPrinter(builder) {
        this._addChild(builder);
        this._addAction(async () => {
            if (builder._parameter !== undefined) {
                PrinterBaseBuilder.addPrinterParameter(builder._parameters, builder._parameter);
            }
            let contents = this._parameters.get("contents");
            contents.push(builder._parameters);
        });
        return this;
    }
    addDrawer(builder) {
        this._addChild(builder);
        this._addAction(async () => {
            let contents = this._parameters.get("contents");
            contents.push(builder._parameters);
        });
        return this;
    }
    addBuzzer(builder) {
        this._addChild(builder);
        this._addAction(async () => {
            let contents = this._parameters.get("contents");
            contents.push(builder._parameters);
        });
        return this;
    }
    addMelodySpeaker(builder) {
        this._addChild(builder);
        this._addAction(async () => {
            let contents = this._parameters.get("contents");
            contents.push(builder._parameters);
        });
        return this;
    }
    addDisplay(builder) {
        this._addChild(builder);
        this._addAction(async () => {
            let contents = this._parameters.get("contents");
            contents.push(builder._parameters);
        });
        return this;
    }
    addRaw(content) {
        this._addAction(async () => {
            let contents = this._parameters.get("contents");
            let numberArray = Uint8Array.from(content);
            let base64String = Buffer.from(numberArray).toString("base64");
            contents.push(new Map([
                ["method", "Raw.Send"],
                ["parameter", new Map([["content", base64String]])],
            ]));
        });
        return this;
    }
}
