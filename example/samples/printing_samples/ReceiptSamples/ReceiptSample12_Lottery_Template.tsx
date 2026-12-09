import { StarXpandCommand } from 'react-native-star-io10';

export class ReceiptSample12_Lottery_Template {
    static async createReceiptTemplate(): Promise<string> {
        var builder = new StarXpandCommand.StarXpandCommandBuilder();

        builder.addDocument(
            new StarXpandCommand.DocumentBuilder()
                .settingPrintableArea(72.0)
                .addPrinter(
                    new StarXpandCommand.PrinterBuilder()
                        .styleAlignment(StarXpandCommand.Printer.Alignment.Center)
                        .styleLineSpace(3.0)
                        .actionPrintImage(new StarXpandCommand.Printer.ImageParameter("logo_01.png", 400))
                        .actionFeedLine(1)
                        .add(
                            new StarXpandCommand.PrinterBuilder(
                                new StarXpandCommand.Printer.PrinterParameter()
                                    .setTemplateExtension(
                                        new StarXpandCommand.TemplateExtensionParameter()
                                            .setEnableArrayFieldData(true)
                                    )
                            )
                                .styleBold(true)
                                .actionPrintText(
                                    "${item_list.header}",
                                    new StarXpandCommand.Printer.TextParameter()
                                        .setWidth(1)
                                )
                                .styleMagnification(new StarXpandCommand.MagnificationParameter(2, 2))
                                .actionPrintText(
                                    " ${item_list.number_1%02d}" +
                                    " ${item_list.number_2%02d}" +
                                    " ${item_list.number_3%02d}" +
                                    " ${item_list.number_4%02d}" +
                                    " ${item_list.number_5%02d}"
                                )
                                .styleMagnification(new StarXpandCommand.MagnificationParameter(1, 1))
                                .actionPrintText(
                                    " OP"
                                )
                                .styleMagnification(new StarXpandCommand.MagnificationParameter(2, 2))
                                .actionPrintText(
                                    " ${item_list.number_6%02d}"
                                )
                                .styleMagnification(new StarXpandCommand.MagnificationParameter(1, 1))
                                .actionPrintText(
                                    " OP\n"
                                )
                        )
                        .actionFeedLine(1)
                        .add(
                            new StarXpandCommand.PrinterBuilder()
                                .styleBold(true)
                                .styleMagnification(new StarXpandCommand.MagnificationParameter(2, 2))
                                .actionPrintText(
                                    "${winning_day}\n" +
                                    "$${price%.2f}\n"
                                )
                        )
                        .actionFeedLine(1)
                        .actionPrintText(
                            "${sales_number}\n" +
                            "${datetime}\n"
                        )
                        .actionFeedLine(1)
                        .actionPrintText(
                            "${note}\n"
                        )
                        .actionPrintBarcode(
                            new StarXpandCommand.Printer.BarcodeParameter("${barcode}", StarXpandCommand.Printer.BarcodeSymbology.Code128)
                                .setHeight(7.0)
                        )
                        .actionCut(StarXpandCommand.Printer.CutType.Partial)
                )
        );
        return await builder.getCommands();
    }
}