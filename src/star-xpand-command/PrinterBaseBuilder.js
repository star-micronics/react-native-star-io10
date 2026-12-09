import * as StarXpandCommand from "./index";
import { StarXpandCommandParameterConverter } from "../util/StarXpandCommandParameterConverter";
export class PrinterBaseBuilder {
    static MEMORY_ALLOCATION_FAILURE_METHOD = "__StarIO10.MemoryAllocationFailed";
    // The native library leaves this marker when it cannot allocate an image.
    // Keep it as is, so that print() can find it and report the failure.
    static appendMemoryAllocationFailureIfNeeded(parameters, contentObject) {
        if (contentObject.method !==
            PrinterBaseBuilder.MEMORY_ALLOCATION_FAILURE_METHOD) {
            return false;
        }
        let contents = parameters.get("contents");
        contents.push(new Map([
            ["method", PrinterBaseBuilder.MEMORY_ALLOCATION_FAILURE_METHOD],
        ]));
        return true;
    }
    static addPrinterParameter(parameters, printerParameter) {
        let parameter = parameters.get("parameters");
        if (printerParameter.templateExtension !== undefined) {
            parameter.push(new Map([
                ["method", "Setting.TemplateExtension"],
                [
                    "parameter",
                    new Map([
                        [
                            "enableArrayFieldData",
                            printerParameter.templateExtension.enableArrayFieldData,
                        ],
                    ]),
                ],
            ]));
        }
    }
    static addPageModeParameter(parameters, pageModeParameter) {
        let parameter = parameters.get("parameters");
        if (pageModeParameter.templateExtension !== undefined) {
            parameter.push(new Map([
                ["method", "Setting.TemplateExtension"],
                [
                    "parameter",
                    new Map([
                        [
                            "enableArrayFieldData",
                            pageModeParameter.templateExtension.enableArrayFieldData,
                        ],
                    ]),
                ],
            ]));
        }
    }
    static styleAlignment(parameters, position) {
        let contents = parameters.get("contents");
        contents.push(new Map([
            ["method", "Style.Alignment"],
            [
                "parameter",
                new Map([
                    [
                        "position",
                        StarXpandCommandParameterConverter.convertAlignment(position),
                    ],
                ]),
            ],
        ]));
    }
    static styleFont(parameters, type) {
        let contents = parameters.get("contents");
        contents.push(new Map([
            ["method", "Style.Font"],
            [
                "parameter",
                new Map([
                    ["type", StarXpandCommandParameterConverter.convertFontType(type)],
                ]),
            ],
        ]));
    }
    static styleBold(parameters, enable) {
        let contents = parameters.get("contents");
        contents.push(new Map([
            ["method", "Style.Bold"],
            ["parameter", new Map([["enable", enable]])],
        ]));
    }
    static styleInvert(parameters, enable) {
        let contents = parameters.get("contents");
        contents.push(new Map([
            ["method", "Style.Invert"],
            ["parameter", new Map([["enable", enable]])],
        ]));
    }
    static styleUnderLine(parameters, enable) {
        let contents = parameters.get("contents");
        contents.push(new Map([
            ["method", "Style.UnderLine"],
            ["parameter", new Map([["enable", enable]])],
        ]));
    }
    static styleMagnification(parameters, parameter) {
        let contents = parameters.get("contents");
        contents.push(new Map([
            ["method", "Style.Magnification"],
            [
                "parameter",
                new Map([
                    ["width", Math.floor(parameter.width)],
                    ["height", Math.floor(parameter.height)],
                ]),
            ],
        ]));
    }
    static styleBaseMagnification(parameters, parameter) {
        let contents = parameters.get("contents");
        contents.push(new Map([
            ["method", "Style.BaseMagnification"],
            [
                "parameter",
                new Map([
                    [
                        "text",
                        StarXpandCommandParameterConverter.convertBaseMagnification(parameter.text),
                    ],
                ]),
            ],
        ]));
    }
    static styleCharacterSpace(parameters, width) {
        let contents = parameters.get("contents");
        contents.push(new Map([
            ["method", "Style.CharacterSpace"],
            ["parameter", new Map([["width", width]])],
        ]));
    }
    static styleLineSpace(parameters, height) {
        let contents = parameters.get("contents");
        contents.push(new Map([
            ["method", "Style.LineSpace"],
            ["parameter", new Map([["height", height]])],
        ]));
    }
    static styleHorizontalPositionTo(parameters, position) {
        let contents = parameters.get("contents");
        contents.push(new Map([
            ["method", "Style.HorizontalPositionTo"],
            ["parameter", new Map([["position", position]])],
        ]));
    }
    static styleHorizontalPositionBy(parameters, position) {
        let contents = parameters.get("contents");
        contents.push(new Map([
            ["method", "Style.HorizontalPositionBy"],
            ["parameter", new Map([["position", position]])],
        ]));
    }
    static styleHorizontalTabPositions(parameters, positions) {
        let contents = parameters.get("contents");
        contents.push(new Map([
            ["method", "Style.HorizontalTabPositions"],
            ["parameter", new Map([["positions", positions]])],
        ]));
    }
    static styleVerticalPositionTo(parameters, position) {
        let contents = parameters.get("contents");
        contents.push(new Map([
            ["method", "Style.VerticalPositionTo"],
            ["parameter", new Map([["position", position]])],
        ]));
    }
    static styleVerticalPositionBy(parameters, position) {
        let contents = parameters.get("contents");
        contents.push(new Map([
            ["method", "Style.VerticalPositionBy"],
            ["parameter", new Map([["position", position]])],
        ]));
    }
    static styleInternationalCharacter(parameters, type) {
        let contents = parameters.get("contents");
        contents.push(new Map([
            ["method", "Style.InternationalCharacter"],
            [
                "parameter",
                new Map([
                    [
                        "type",
                        StarXpandCommandParameterConverter.convertPrinterInternationalCharacterType(type),
                    ],
                ]),
            ],
        ]));
    }
    static styleSecondPriorityCharacterEncoding(parameters, type) {
        let contents = parameters.get("contents");
        contents.push(new Map([
            ["method", "Style.SecondPriorityCharacterEncoding"],
            [
                "parameter",
                new Map([
                    [
                        "type",
                        StarXpandCommandParameterConverter.convertPrinterCharacterEncodingType(type),
                    ],
                ]),
            ],
        ]));
    }
    static styleCjkCharacterPriority(parameters, types) {
        let contents = parameters.get("contents");
        contents.push(new Map([
            ["method", "Style.CjkCharacterPriority"],
            [
                "parameter",
                new Map([
                    [
                        "types",
                        StarXpandCommandParameterConverter.convertCjkCharacterTypeArray(types),
                    ],
                ]),
            ],
        ]));
    }
    static stylePrintDirection(parameters, PageModePrintDirection) {
        let contents = parameters.get("contents");
        contents.push(new Map([
            ["method", "Style.PrintDirection"],
            [
                "parameter",
                new Map([
                    [
                        "direction",
                        StarXpandCommandParameterConverter.convertPageModePrintDirection(PageModePrintDirection),
                    ],
                ]),
            ],
        ]));
    }
    static styleAmbiguousCharacterWidthType(parameters, type) {
        let contents = parameters.get("contents");
        contents.push(new Map([
            ["method", "Style.AmbiguousCharacterWidthType"],
            [
                "parameter",
                new Map([
                    [
                        "type",
                        StarXpandCommandParameterConverter.convertAmbiguousCharacterWidthType(type),
                    ],
                ]),
            ],
        ]));
    }
    static actionCut(parameters, type) {
        let contents = parameters.get("contents");
        contents.push(new Map([
            ["method", "Action.Cut"],
            [
                "parameter",
                new Map([
                    ["type", StarXpandCommandParameterConverter.convertCutType(type)],
                ]),
            ],
        ]));
    }
    static actionFeed(parameters, height) {
        let contents = parameters.get("contents");
        contents.push(new Map([
            ["method", "Action.Feed.Unit"],
            ["parameter", new Map([["height", height]])],
        ]));
    }
    static actionFeedLine(parameters, lines) {
        let contents = parameters.get("contents");
        contents.push(new Map([
            ["method", "Action.Feed.Line"],
            ["parameter", new Map([["lines", Math.floor(lines)]])],
        ]));
    }
    static actionSeparatorFeed(parameters) {
        let contents = parameters.get("contents");
        contents.push(new Map([
            ["method", "Action.Feed.Separator"],
            ["parameter", new Map()],
        ]));
    }
    static actionPrintText(parameters, content, parameter) {
        let contents = parameters.get("contents");
        let parameterMap = new Map([
            ["content", StarXpandCommandParameterConverter.convertString(content)],
        ]);
        if (parameter?.width !== undefined) {
            parameterMap.set("width", parameter?.width);
            let widthParameter = parameter.widthParameter ??
                new StarXpandCommand.Printer.TextWidthParameter();
            parameterMap.set("widthType", StarXpandCommandParameterConverter.convertTextWidthType(widthParameter.widthType));
            parameterMap.set("alignment", StarXpandCommandParameterConverter.convertTextAlignment(widthParameter.alignment));
            parameterMap.set("ellipsizeType", StarXpandCommandParameterConverter.convertTextEllipsizeType(widthParameter.ellipsizeType));
            parameterMap.set("printType", StarXpandCommandParameterConverter.convertTextPrintType(widthParameter.printType));
        }
        contents.push(new Map([
            ["method", "Action.Print.Text"],
            ["parameter", parameterMap],
        ]));
    }
    static actionPrintLogo(parameters, parameter) {
        let contents = parameters.get("contents");
        contents.push(new Map([
            ["method", "Action.Print.Logo"],
            [
                "parameter",
                new Map([
                    [
                        "key_code",
                        StarXpandCommandParameterConverter.convertString(parameter.keyCode),
                    ],
                ]),
            ],
        ]));
    }
    static actionPrintBarcode(parameters, parameter) {
        let contents = parameters.get("contents");
        contents.push(new Map([
            ["method", "Action.Print.Barcode"],
            [
                "parameter",
                new Map([
                    [
                        "content",
                        StarXpandCommandParameterConverter.convertString(parameter.content),
                    ],
                    [
                        "symbology",
                        StarXpandCommandParameterConverter.convertBarcodeSymbology(parameter.symbology),
                    ],
                    ["bar_dots", Math.floor(parameter.barDots)],
                    [
                        "bar_ratio_level",
                        StarXpandCommandParameterConverter.convertBarcodeBarRatioLevel(parameter.barRatioLevel),
                    ],
                    ["height", parameter.height],
                    ["print_hri", parameter.printHri],
                ]),
            ],
        ]));
    }
    static actionPrintPdf417(parameters, parameter) {
        let contents = parameters.get("contents");
        contents.push(new Map([
            ["method", "Action.Print.Pdf417"],
            [
                "parameter",
                new Map([
                    [
                        "content",
                        StarXpandCommandParameterConverter.convertString(parameter.content),
                    ],
                    ["column", Math.floor(parameter.column)],
                    ["line", Math.floor(parameter.line)],
                    ["module", Math.floor(parameter.module)],
                    ["aspect", Math.floor(parameter.aspect)],
                    [
                        "level",
                        StarXpandCommandParameterConverter.convertPdf417Level(parameter.level),
                    ],
                ]),
            ],
        ]));
    }
    static actionPrintQRCode(parameters, parameter) {
        let contents = parameters.get("contents");
        contents.push(new Map([
            ["method", "Action.Print.QRCode"],
            [
                "parameter",
                new Map([
                    [
                        "content",
                        StarXpandCommandParameterConverter.convertString(parameter.content),
                    ],
                    [
                        "model",
                        StarXpandCommandParameterConverter.convertQRCodeModel(parameter.model),
                    ],
                    [
                        "level",
                        StarXpandCommandParameterConverter.convertQRCodeLevel(parameter.level),
                    ],
                    ["cell_size", Math.floor(parameter.cellSize)],
                ]),
            ],
        ]));
    }
    static actionPrintRuledLine(parameters, RuledLineParameter) {
        let contents = parameters.get("contents");
        contents.push(new Map([
            ["method", "Action.Print.RuledLine"],
            [
                "parameter",
                new Map([
                    ["x", RuledLineParameter.x],
                    ["width", RuledLineParameter.width],
                    ["thickness", RuledLineParameter.thickness],
                    [
                        "lineStyle",
                        StarXpandCommandParameterConverter.convertLineStyle(RuledLineParameter.lineStyle),
                    ],
                ]),
            ],
        ]));
    }
    static stylePageModeArea(parameters, PageModeRectangleParameter) {
        let pageModeContents = parameters.get("parameters");
        pageModeContents.unshift(new Map([
            ["method", "Style.PageMode.Area"],
            [
                "parameter",
                new Map([
                    ["x", PageModeRectangleParameter.x],
                    ["y", PageModeRectangleParameter.y],
                    ["width", PageModeRectangleParameter.width],
                    ["height", PageModeRectangleParameter.height],
                ]),
            ],
        ]));
    }
    static actionPrintPageModeRuledLine(parameters, PageModeRuledLineParameter) {
        let contents = parameters.get("contents");
        contents.push(new Map([
            ["method", "Action.Print.PageModeRuledLine"],
            [
                "parameter",
                new Map([
                    ["xStart", PageModeRuledLineParameter.xStart],
                    ["yStart", PageModeRuledLineParameter.yStart],
                    ["xEnd", PageModeRuledLineParameter.xEnd],
                    ["yEnd", PageModeRuledLineParameter.yEnd],
                    ["thickness", PageModeRuledLineParameter.thickness],
                    [
                        "lineStyle",
                        StarXpandCommandParameterConverter.convertLineStyle(PageModeRuledLineParameter.lineStyle),
                    ],
                ]),
            ],
        ]));
    }
    static actionPrintRectangle(parameters, PageModeRectangleParameter) {
        let contents = parameters.get("contents");
        contents.push(new Map([
            ["method", "Action.Print.PageModeRectangle"],
            [
                "parameter",
                new Map([
                    ["x", PageModeRectangleParameter.x],
                    ["y", PageModeRectangleParameter.y],
                    ["width", PageModeRectangleParameter.width],
                    ["height", PageModeRectangleParameter.height],
                    ["thickness", PageModeRectangleParameter.thickness],
                    [
                        "lineStyle",
                        StarXpandCommandParameterConverter.convertLineStyle(PageModeRectangleParameter.lineStyle),
                    ],
                    ["roundCorner", PageModeRectangleParameter.roundCorner],
                    ["cornerRadius", PageModeRectangleParameter.cornerRadius],
                ]),
            ],
        ]));
    }
    static actionPrintImage(parameters, source) {
        let printImageObject = JSON.parse(source);
        if (PrinterBaseBuilder.appendMemoryAllocationFailureIfNeeded(parameters, printImageObject)) {
            return;
        }
        if (!Object.prototype.hasOwnProperty.call(printImageObject, "parameter")) {
            return;
        }
        let parameter = printImageObject.parameter;
        if (!Object.prototype.hasOwnProperty.call(parameter, "source") ||
            !Object.prototype.hasOwnProperty.call(parameter, "width") ||
            !Object.prototype.hasOwnProperty.call(parameter, "height")) {
            return;
        }
        let contents = parameters.get("contents");
        contents.push(new Map([
            ["method", "Action.Print.Image"],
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
    }
    static actionPrintPageModeImage(parameters, source, x, y) {
        let printImageObject = JSON.parse(source);
        if (PrinterBaseBuilder.appendMemoryAllocationFailureIfNeeded(parameters, printImageObject)) {
            return;
        }
        if (!Object.prototype.hasOwnProperty.call(printImageObject, "parameter")) {
            return;
        }
        let parameter = printImageObject.parameter;
        if (!Object.prototype.hasOwnProperty.call(parameter, "source") ||
            !Object.prototype.hasOwnProperty.call(parameter, "width") ||
            !Object.prototype.hasOwnProperty.call(parameter, "height")) {
            return;
        }
        let contents = parameters.get("contents");
        contents.push(new Map([
            ["method", "Action.Print.PageModeImage"],
            [
                "parameter",
                new Map([
                    [
                        "source",
                        StarXpandCommandParameterConverter.convertString(parameter.source),
                    ],
                    ["x", x],
                    ["y", y],
                    ["width", parameter.width],
                    ["height", parameter.height],
                ]),
            ],
        ]));
    }
}
