import { StarXpandCommand } from 'react-native-star-io10';

export class LabelSample06_For203dpi_BarcodeLabel1_Template {
    static async createLabelTemplate(): Promise<string> {
        var builder = new StarXpandCommand.StarXpandCommandBuilder();

        builder.addDocument(
            new StarXpandCommand.DocumentBuilder()
                .settingPrintableArea(72.0)
                .addPrinter(
                    new StarXpandCommand.PrinterBuilder()
                        .addPageMode(
                            new StarXpandCommand.Printer.PageModeAreaParameter(72.0, 38.0),
                            new StarXpandCommand.PageModeBuilder()
                                .styleHorizontalPositionTo(2.0)
                                .styleVerticalPositionTo(6.0)
                                .add(
                                    new StarXpandCommand.PageModeBuilder()
                                        .styleBold(true)
                                        .styleMagnification(new StarXpandCommand.MagnificationParameter(2, 2))
                                        .actionPrintText(
                                            "${shop_name}\n"
                                        )
                                )
                                .styleHorizontalPositionTo(2.0)
                                .styleVerticalPositionBy(1.0)
                                .actionPrintText(
                                    "${product_name}\n"
                                )
                                .styleHorizontalPositionTo(2.0)
                                .styleVerticalPositionBy(2.0)
                                .actionPrintText(
                                    "${product_number}\n"
                                )
                                .addPageMode(
                                    new StarXpandCommand.Printer.PageModeAreaParameter(72.0, 16.0)
                                        .setX(0.0)
                                        .setY(20.0),
                                    new StarXpandCommand.PageModeBuilder()
                                        .styleHorizontalPositionTo(4.0)
                                        .styleVerticalPositionTo(10.0)
                                        .actionPrintBarcode(new StarXpandCommand.Printer.BarcodeParameter("${sku}", StarXpandCommand.Printer.BarcodeSymbology.UpcA)
                                            .setBarDots(3)
                                            .setHeight(12.0)
                                            .setPrintHri(true)
                                        )
                                        .styleVerticalPositionTo(2.0)
                                        .actionPrintText(
                                            "MSRP \$${msrp%.2f} \n",
                                            new StarXpandCommand.Printer.TextParameter()
                                                .setWidth(
                                                    48,
                                                    new StarXpandCommand.Printer.TextWidthParameter()
                                                        .setAlignment(StarXpandCommand.Printer.TextAlignment.Right)
                                                )
                                        )
                                        .add(
                                            new StarXpandCommand.PageModeBuilder()
                                                .styleBold(true)
                                                .styleHorizontalPositionTo(46.0)
                                                .styleMagnification(new StarXpandCommand.MagnificationParameter(2, 2))
                                                .styleVerticalPositionBy(3.0)
                                                .actionPrintText(
                                                    "\$${selling_price% .2f}\n"
                                                )
                                        )
                                )
                        )
                        .actionCut(StarXpandCommand.Printer.CutType.Partial)
                )
        );
        return await builder.getCommands();
    }
}