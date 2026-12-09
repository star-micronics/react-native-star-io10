import * as StarXpandCommand from "../star-xpand-command/index";
import { BlackMarkPosition } from "../star-xpand-command/printer/BlackMarkPosition";
import { Alignment } from "../star-xpand-command/printer/Alignment";
import { FontType } from "../star-xpand-command/printer/FontType";
import { CjkCharacterType } from "../star-xpand-command/printer/CjkCharacterType";
import { AmbiguousCharacterWidthType } from "../star-xpand-command/printer/AmbiguousCharacterWidthType";
import { CutType } from "../star-xpand-command/printer/CutType";
import { BarcodeSymbology } from "../star-xpand-command/printer/BarcodeSymbology";
import { BarcodeBarRatioLevel } from "../star-xpand-command/printer/BarcodeBarRatioLevel";
import { Pdf417Level } from "../star-xpand-command/printer/Pdf417Level";
import { QRCodeModel } from "../star-xpand-command/printer/QRCodeModel";
import { QRCodeLevel } from "../star-xpand-command/printer/QRCodeLevel";
import { TextWidthType } from "../star-xpand-command/printer/TextWidthType";
import { TextAlignment } from "../star-xpand-command/printer/TextAlignment";
import { TextEllipsizeType } from "../star-xpand-command/printer/TextEllipsizeType";
import { TextPrintType } from "../star-xpand-command/printer/TextPrintType";
import { BaseMagnification } from "../star-xpand-command/printer/BaseMagnification";
import { SoundStorageArea } from "../star-xpand-command/melodySpeaker/SoundStorageArea";
import { CursorState } from "../star-xpand-command/display/CursorState";
import { Contrast } from "../star-xpand-command/display/Contrast";
import { FormatConverter } from "./FormatConverter";
export class StarXpandCommandParameterConverter {
    static convertNumber(value) {
        return value.toString();
    }
    static convertString(value) {
        let output = value;
        output = output.replace(/\\/g, "\\\\");
        output = FormatConverter.replaceNewLineCodes(output, "\\n");
        output = output.replace(/"/g, '\\"');
        output = output.replace(/\t/g, "\\t");
        return output;
    }
    static convertBlackMarkPosition(value) {
        let commandMap = new Map([
            [BlackMarkPosition.Front, "Front"],
            [BlackMarkPosition.Back, "Back"],
        ]);
        return commandMap.get(value);
    }
    static convertAlignment(value) {
        let commandMap = new Map([
            [Alignment.Left, "Left"],
            [Alignment.Center, "Center"],
            [Alignment.Right, "Right"],
        ]);
        return commandMap.get(value);
    }
    static convertFontType(value) {
        let commandMap = new Map([
            [FontType.A, "A"],
            [FontType.B, "B"],
        ]);
        return commandMap.get(value);
    }
    static convertPrinterInternationalCharacterType(value) {
        let commandMap = new Map([
            [StarXpandCommand.Printer.InternationalCharacterType.Usa, "Usa"],
            [StarXpandCommand.Printer.InternationalCharacterType.France, "France"],
            [StarXpandCommand.Printer.InternationalCharacterType.Germany, "Germany"],
            [StarXpandCommand.Printer.InternationalCharacterType.UK, "UK"],
            [StarXpandCommand.Printer.InternationalCharacterType.Denmark, "Denmark"],
            [StarXpandCommand.Printer.InternationalCharacterType.Sweden, "Sweden"],
            [StarXpandCommand.Printer.InternationalCharacterType.Italy, "Italy"],
            [StarXpandCommand.Printer.InternationalCharacterType.Spain, "Spain"],
            [StarXpandCommand.Printer.InternationalCharacterType.Japan, "Japan"],
            [StarXpandCommand.Printer.InternationalCharacterType.Norway, "Norway"],
            [
                StarXpandCommand.Printer.InternationalCharacterType.Denmark2,
                "Denmark2",
            ],
            [StarXpandCommand.Printer.InternationalCharacterType.Spain2, "Spain2"],
            [
                StarXpandCommand.Printer.InternationalCharacterType.LatinAmerica,
                "LatinAmerica",
            ],
            [StarXpandCommand.Printer.InternationalCharacterType.Korea, "Korea"],
            [StarXpandCommand.Printer.InternationalCharacterType.Ireland, "Ireland"],
            [
                StarXpandCommand.Printer.InternationalCharacterType.Slovenia,
                "Slovenia",
            ],
            [StarXpandCommand.Printer.InternationalCharacterType.Croatia, "Croatia"],
            [StarXpandCommand.Printer.InternationalCharacterType.China, "China"],
            [StarXpandCommand.Printer.InternationalCharacterType.Vietnam, "Vietnam"],
            [StarXpandCommand.Printer.InternationalCharacterType.Arabic, "Arabic"],
            [StarXpandCommand.Printer.InternationalCharacterType.India, "India"],
            [StarXpandCommand.Printer.InternationalCharacterType.Legal, "Legal"],
        ]);
        return commandMap.get(value);
    }
    static convertCjkCharacterTypeArray(values) {
        let commandMap = new Map([
            [CjkCharacterType.Japanese, "Japanese"],
            [CjkCharacterType.SimplifiedChinese, "SimplifiedChinese"],
            [CjkCharacterType.TraditionalChinese, "TraditionalChinese"],
            [CjkCharacterType.Korean, "Korean"],
        ]);
        return values.map((value) => {
            return commandMap.get(value);
        });
    }
    static convertPrinterCharacterEncodingType(value) {
        let commandMap = new Map([
            [StarXpandCommand.Printer.CharacterEncodingType.Japanese, "Japanese"],
            [
                StarXpandCommand.Printer.CharacterEncodingType.SimplifiedChinese,
                "SimplifiedChinese",
            ],
            [
                StarXpandCommand.Printer.CharacterEncodingType.TraditionalChinese,
                "TraditionalChinese",
            ],
            [StarXpandCommand.Printer.CharacterEncodingType.Korean, "Korean"],
            [StarXpandCommand.Printer.CharacterEncodingType.CodePage, "CodePage"],
        ]);
        return commandMap.get(value);
    }
    static convertAmbiguousCharacterWidthType(value) {
        let commandMap = new Map([
            [AmbiguousCharacterWidthType.Half, "Half"],
            [AmbiguousCharacterWidthType.Full, "Full"],
        ]);
        return commandMap.get(value);
    }
    static convertCutType(value) {
        let commandMap = new Map([
            [CutType.Full, "Full"],
            [CutType.Partial, "Partial"],
            [CutType.FullDirect, "FullDirect"],
            [CutType.PartialDirect, "PartialDirect"],
            [CutType.TearOff, "TearOff"],
        ]);
        return commandMap.get(value);
    }
    static convertBarcodeSymbology(value) {
        let commandMap = new Map([
            [BarcodeSymbology.UpcE, "UpcE"],
            [BarcodeSymbology.UpcA, "UpcA"],
            [BarcodeSymbology.Jan8, "Jan8"],
            [BarcodeSymbology.Ean8, "Ean8"],
            [BarcodeSymbology.Jan13, "Jan13"],
            [BarcodeSymbology.Ean13, "Ean13"],
            [BarcodeSymbology.Code39, "Code39"],
            [BarcodeSymbology.Itf, "Itf"],
            [BarcodeSymbology.Code128, "Code128"],
            [BarcodeSymbology.Code93, "Code93"],
            [BarcodeSymbology.NW7, "NW7"],
        ]);
        return commandMap.get(value);
    }
    static convertBarcodeBarRatioLevel(value) {
        let commandMap = new Map([
            [BarcodeBarRatioLevel.LevelPlus1, "LevelPlus1"],
            [BarcodeBarRatioLevel.Level0, "Level0"],
            [BarcodeBarRatioLevel.LevelMinus1, "LevelMinus1"],
        ]);
        return commandMap.get(value);
    }
    static convertPdf417Level(value) {
        let commandMap = new Map([
            [Pdf417Level.Ecc0, "Ecc0"],
            [Pdf417Level.Ecc1, "Ecc1"],
            [Pdf417Level.Ecc2, "Ecc2"],
            [Pdf417Level.Ecc3, "Ecc3"],
            [Pdf417Level.Ecc4, "Ecc4"],
            [Pdf417Level.Ecc5, "Ecc5"],
            [Pdf417Level.Ecc6, "Ecc6"],
            [Pdf417Level.Ecc7, "Ecc7"],
            [Pdf417Level.Ecc8, "Ecc8"],
        ]);
        return commandMap.get(value);
    }
    static convertQRCodeModel(value) {
        let commandMap = new Map([
            [QRCodeModel.Model1, "Model1"],
            [QRCodeModel.Model2, "Model2"],
        ]);
        return commandMap.get(value);
    }
    static convertQRCodeLevel(value) {
        let commandMap = new Map([
            [QRCodeLevel.L, "L"],
            [QRCodeLevel.M, "M"],
            [QRCodeLevel.Q, "Q"],
            [QRCodeLevel.H, "H"],
        ]);
        return commandMap.get(value);
    }
    static convertTextWidthType(value) {
        let commandMap = new Map([
            [TextWidthType.Half, "Half"],
            [TextWidthType.Full, "Full"],
        ]);
        return commandMap.get(value);
    }
    static convertTextAlignment(value) {
        let commandMap = new Map([
            [TextAlignment.Left, "Left"],
            [TextAlignment.Center, "Center"],
            [TextAlignment.Right, "Right"],
        ]);
        return commandMap.get(value);
    }
    static convertTextEllipsizeType(value) {
        let commandMap = new Map([
            [TextEllipsizeType.None, "None"],
            [TextEllipsizeType.Start, "Start"],
            [TextEllipsizeType.Middle, "Middle"],
            [TextEllipsizeType.End, "End"],
        ]);
        return commandMap.get(value);
    }
    static convertTextPrintType(value) {
        let commandMap = new Map([
            [TextPrintType.GoneWhenEmpty, "GoneWhenEmpty"],
            [TextPrintType.Always, "Always"],
        ]);
        return commandMap.get(value);
    }
    static convertBaseMagnification(value) {
        let commandMap = new Map([
            [BaseMagnification.Standard, "Standard"],
            [BaseMagnification.X1_5, "X1_5"],
            [BaseMagnification.X1_41_Height, "X1_41_Height"],
        ]);
        return commandMap.get(value);
    }
    static convertDrawerChannel(value) {
        let commandMap = new Map([
            [StarXpandCommand.Drawer.Channel.No1, "No.1"],
            [StarXpandCommand.Drawer.Channel.No2, "No.2"],
            [StarXpandCommand.Drawer.Channel.No3, "No.3"],
            [StarXpandCommand.Drawer.Channel.No4, "No.4"],
        ]);
        return commandMap.get(value);
    }
    static convertBuzzerChannel(value) {
        let commandMap = new Map([
            [StarXpandCommand.Buzzer.Channel.No1, "No.1"],
            [StarXpandCommand.Buzzer.Channel.No2, "No.2"],
            [StarXpandCommand.Buzzer.Channel.No3, "No.3"],
            [StarXpandCommand.Buzzer.Channel.No4, "No.4"],
        ]);
        return commandMap.get(value);
    }
    static convertSoundStorageArea(value) {
        let commandMap = new Map([
            [SoundStorageArea.Area1, "Area1"],
            [SoundStorageArea.Area2, "Area2"],
        ]);
        return commandMap.get(value);
    }
    static convertDisplayInternationalCharacterType(value) {
        let commandMap = new Map([
            [StarXpandCommand.Display.InternationalCharacterType.Usa, "Usa"],
            [StarXpandCommand.Display.InternationalCharacterType.France, "France"],
            [StarXpandCommand.Display.InternationalCharacterType.Germany, "Germany"],
            [StarXpandCommand.Display.InternationalCharacterType.UK, "UK"],
            [StarXpandCommand.Display.InternationalCharacterType.Denmark, "Denmark"],
            [StarXpandCommand.Display.InternationalCharacterType.Sweden, "Sweden"],
            [StarXpandCommand.Display.InternationalCharacterType.Italy, "Italy"],
            [StarXpandCommand.Display.InternationalCharacterType.Spain, "Spain"],
            [StarXpandCommand.Display.InternationalCharacterType.Japan, "Japan"],
            [StarXpandCommand.Display.InternationalCharacterType.Norway, "Norway"],
            [
                StarXpandCommand.Display.InternationalCharacterType.Denmark2,
                "Denmark2",
            ],
            [StarXpandCommand.Display.InternationalCharacterType.Spain2, "Spain2"],
            [
                StarXpandCommand.Display.InternationalCharacterType.LatinAmerica,
                "LatinAmerica",
            ],
            [StarXpandCommand.Display.InternationalCharacterType.Korea, "Korea"],
        ]);
        return commandMap.get(value);
    }
    static convertDisplayCharacterEncodingType(value) {
        let commandMap = new Map([
            [StarXpandCommand.Display.CharacterEncodingType.Japanese, "Japanese"],
            [
                StarXpandCommand.Display.CharacterEncodingType.SimplifiedChinese,
                "SimplifiedChinese",
            ],
            [
                StarXpandCommand.Display.CharacterEncodingType.TraditionalChinese,
                "TraditionalChinese",
            ],
            [StarXpandCommand.Display.CharacterEncodingType.Korean, "Korean"],
            [StarXpandCommand.Display.CharacterEncodingType.CodePage, "CodePage"],
        ]);
        return commandMap.get(value);
    }
    static convertCursorState(value) {
        let commandMap = new Map([
            [CursorState.On, "On"],
            [CursorState.Blink, "Blink"],
            [CursorState.Off, "Off"],
        ]);
        return commandMap.get(value);
    }
    static convertContrast(value) {
        let commandMap = new Map([
            [Contrast.Plus3, "Plus3"],
            [Contrast.Plus2, "Plus2"],
            [Contrast.Plus1, "Plus1"],
            [Contrast.Default, "Default"],
            [Contrast.Minus1, "Minus1"],
            [Contrast.Minus2, "Minus2"],
            [Contrast.Minus3, "Minus3"],
        ]);
        return commandMap.get(value);
    }
    static convertPresenterLedType(value) {
        let commandMap = new Map([
            [StarXpandCommand.Presenter.LedType.Holding, "Holding"],
            [StarXpandCommand.Presenter.LedType.Error, "Error"],
            [StarXpandCommand.Presenter.LedType.Idle, "Idle"],
        ]);
        return commandMap.get(value);
    }
    static convertBezelLedType(value) {
        let commandMap = new Map([
            [StarXpandCommand.Bezel.LedType.Holding, "Holding"],
            [StarXpandCommand.Bezel.LedType.Error, "Error"],
            [StarXpandCommand.Bezel.LedType.Idle, "Idle"],
        ]);
        return commandMap.get(value);
    }
    static convertLineStyle(value) {
        let commandMap = new Map([
            [StarXpandCommand.Printer.LineStyle.Single, "Single"],
            [StarXpandCommand.Printer.LineStyle.Double, "Double"],
        ]);
        return commandMap.get(value);
    }
    static convertPageModePrintDirection(value) {
        let commandMap = new Map([
            [
                StarXpandCommand.Printer.PageModePrintDirection.BottomToTop,
                "BottomToTop",
            ],
            [
                StarXpandCommand.Printer.PageModePrintDirection.LeftToRight,
                "LeftToRight",
            ],
            [
                StarXpandCommand.Printer.PageModePrintDirection.RightToLeft,
                "RightToLeft",
            ],
            [
                StarXpandCommand.Printer.PageModePrintDirection.TopToBottom,
                "TopToBottom",
            ],
        ]);
        return commandMap.get(value);
    }
}
