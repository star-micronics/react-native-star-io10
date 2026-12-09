import { NativeModules } from "react-native";
import { BaseStarXpandCommandBuilder } from "./BaseStarXpandCommandBuilder";
import { StarIO10ErrorFactory } from "../star-io10-error/StarIO10ErrorFactory";
import { PrinterBaseBuilder } from "./PrinterBaseBuilder";
export class PrinterBuilder extends BaseStarXpandCommandBuilder {
    _parameter = undefined;
    _parameters;
    constructor(parameter) {
        super();
        if (parameter !== undefined) {
            this._parameter = parameter;
        }
        this._parameters = new Map([
            ["category", "Printer"],
            ["parameters", []],
            ["contents", new Array()],
        ]);
    }
    styleAlignment(alignment) {
        this._addAction(async () => {
            PrinterBaseBuilder.styleAlignment(this._parameters, alignment);
        });
        return this;
    }
    styleFont(type) {
        this._addAction(async () => {
            PrinterBaseBuilder.styleFont(this._parameters, type);
        });
        return this;
    }
    styleBold(enable) {
        this._addAction(async () => {
            PrinterBaseBuilder.styleBold(this._parameters, enable);
        });
        return this;
    }
    styleInvert(enable) {
        this._addAction(async () => {
            PrinterBaseBuilder.styleInvert(this._parameters, enable);
        });
        return this;
    }
    styleUnderLine(enable) {
        this._addAction(async () => {
            PrinterBaseBuilder.styleUnderLine(this._parameters, enable);
        });
        return this;
    }
    styleMagnification(parameter) {
        this._addAction(async () => {
            PrinterBaseBuilder.styleMagnification(this._parameters, parameter);
        });
        return this;
    }
    styleBaseMagnification(parameter) {
        this._addAction(async () => {
            PrinterBaseBuilder.styleBaseMagnification(this._parameters, parameter);
        });
        return this;
    }
    styleCharacterSpace(width) {
        this._addAction(async () => {
            PrinterBaseBuilder.styleCharacterSpace(this._parameters, width);
        });
        return this;
    }
    styleLineSpace(height) {
        this._addAction(async () => {
            PrinterBaseBuilder.styleLineSpace(this._parameters, height);
        });
        return this;
    }
    styleHorizontalPositionTo(position) {
        this._addAction(async () => {
            PrinterBaseBuilder.styleHorizontalPositionTo(this._parameters, position);
        });
        return this;
    }
    styleHorizontalPositionBy(position) {
        this._addAction(async () => {
            PrinterBaseBuilder.styleHorizontalPositionBy(this._parameters, position);
        });
        return this;
    }
    styleHorizontalTabPositions(positions) {
        this._addAction(async () => {
            PrinterBaseBuilder.styleHorizontalTabPositions(this._parameters, positions);
        });
        return this;
    }
    styleInternationalCharacter(type) {
        this._addAction(async () => {
            PrinterBaseBuilder.styleInternationalCharacter(this._parameters, type);
        });
        return this;
    }
    styleSecondPriorityCharacterEncoding(type) {
        this._addAction(async () => {
            PrinterBaseBuilder.styleSecondPriorityCharacterEncoding(this._parameters, type);
        });
        return this;
    }
    styleCjkCharacterPriority(types) {
        this._addAction(async () => {
            PrinterBaseBuilder.styleCjkCharacterPriority(this._parameters, types);
        });
        return this;
    }
    styleAmbiguousCharacterWidthType(type) {
        this._addAction(async () => {
            PrinterBaseBuilder.styleAmbiguousCharacterWidthType(this._parameters, type);
        });
        return this;
    }
    actionCut(type) {
        this._addAction(async () => {
            PrinterBaseBuilder.actionCut(this._parameters, type);
        });
        return this;
    }
    actionFeed(height) {
        this._addAction(async () => {
            PrinterBaseBuilder.actionFeed(this._parameters, height);
        });
        return this;
    }
    actionFeedLine(lines) {
        this._addAction(async () => {
            PrinterBaseBuilder.actionFeedLine(this._parameters, lines);
        });
        return this;
    }
    actionSeparatorFeed() {
        this._addAction(async () => {
            PrinterBaseBuilder.actionSeparatorFeed(this._parameters);
        });
        return this;
    }
    actionPrintText(content, parameter = undefined) {
        this._addAction(async () => {
            PrinterBaseBuilder.actionPrintText(this._parameters, content, parameter);
        });
        return this;
    }
    actionPrintLogo(parameter) {
        this._addAction(async () => {
            PrinterBaseBuilder.actionPrintLogo(this._parameters, parameter);
        });
        return this;
    }
    actionPrintBarcode(parameter) {
        this._addAction(async () => {
            PrinterBaseBuilder.actionPrintBarcode(this._parameters, parameter);
        });
        return this;
    }
    actionPrintPdf417(parameter) {
        this._addAction(async () => {
            PrinterBaseBuilder.actionPrintPdf417(this._parameters, parameter);
        });
        return this;
    }
    actionPrintQRCode(parameter) {
        this._addAction(async () => {
            PrinterBaseBuilder.actionPrintQRCode(this._parameters, parameter);
        });
        return this;
    }
    actionPrintImage(parameter) {
        this._addAction(async () => {
            let result = await NativeModules.PrinterBuilderWrapper.actionPrintImage(parameter.source, parameter.width, parameter.effectDiffusion, parameter.threshold).catch(async (nativeError) => {
                let error = await StarIO10ErrorFactory.create(nativeError.code);
                throw error;
            });
            PrinterBaseBuilder.actionPrintImage(this._parameters, result);
        });
        return this;
    }
    actionPrintRuledLine(parameter) {
        this._addAction(async () => {
            PrinterBaseBuilder.actionPrintRuledLine(this._parameters, parameter);
        });
        return this;
    }
    add(builder) {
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
    addPageMode(parameters, builder) {
        this._addChild(builder);
        this._addAction(async () => {
            if (builder._parameter !== undefined) {
                PrinterBaseBuilder.addPageModeParameter(builder._parameters, builder._parameter);
            }
            PrinterBaseBuilder.stylePageModeArea(builder._parameters, parameters);
            let contents = this._parameters.get("contents");
            contents.push(builder._parameters);
        });
        return this;
    }
}
