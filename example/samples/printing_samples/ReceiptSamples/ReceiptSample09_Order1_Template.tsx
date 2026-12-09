import { StarXpandCommand } from 'react-native-star-io10';

export class ReceiptSample09_Order1_Template {
    static async createReceiptTemplate(): Promise<string> {
        var builder = new StarXpandCommand.StarXpandCommandBuilder();

        builder.addDocument(
            new StarXpandCommand.DocumentBuilder()
                .settingPrintableArea(72.0)
                .addPrinter(
                    new StarXpandCommand.PrinterBuilder()
                        .add(
                            new StarXpandCommand.PrinterBuilder()
                                .styleAlignment(StarXpandCommand.Printer.Alignment.Center)
                                .styleLineSpace(0.0)
                                .styleMagnification(new StarXpandCommand.MagnificationParameter(2, 2))
                                .actionPrintText(
                                    "${header}\n"
                                )
                                .styleBold(true)
                                .styleInvert(true)
                                .actionPrintText(
                                    "${title}\n",
                                    new StarXpandCommand.Printer.TextParameter()
                                        .setWidth(
                                            24,
                                            new StarXpandCommand.Printer.TextWidthParameter()
                                                .setAlignment(StarXpandCommand.Printer.TextAlignment.Center)
                                        )
                                )
                        )
                        .actionFeed(2.0)
                        .actionPrintText(
                            "#${number}",
                            new StarXpandCommand.Printer.TextParameter()
                                .setWidth(10)
                        )
                        .actionPrintText(
                            "${datetime}\n",
                            new StarXpandCommand.Printer.TextParameter()
                                .setWidth(
                                    38,
                                    new StarXpandCommand.Printer.TextWidthParameter()
                                        .setAlignment(StarXpandCommand.Printer.TextAlignment.Right)
                                )
                        )
                        .styleBold(true)
                        .actionPrintText(
                            "${store_name}",
                            new StarXpandCommand.Printer.TextParameter()
                                .setWidth(20)
                        )
                        .styleBold(false)
                        .actionPrintText(
                            "${order_number}\n",
                            new StarXpandCommand.Printer.TextParameter()
                                .setWidth(
                                    28,
                                    new StarXpandCommand.Printer.TextWidthParameter()
                                        .setAlignment(StarXpandCommand.Printer.TextAlignment.Right)
                                )
                        )
                        .actionPrintText(
                            "${customer_name}\n"
                        )
                        .actionFeedLine(1)
                        .actionPrintRuledLine(
                            new StarXpandCommand.Printer.RuledLineParameter(72.0)
                        )
                        .add(
                            new StarXpandCommand.PrinterBuilder()
                                .styleBold(true)
                                .actionPrintText(
                                    "# Item"
                                )
                                .actionPrintText(
                                    "Cst.#\n",
                                    new StarXpandCommand.Printer.TextParameter()
                                        .setWidth(
                                            42,
                                            new StarXpandCommand.Printer.TextWidthParameter()
                                                .setAlignment(StarXpandCommand.Printer.TextAlignment.Right)
                                        )
                                )
                        )
                        .add(
                            new StarXpandCommand.PrinterBuilder(
                                new StarXpandCommand.Printer.PrinterParameter()
                                    .setTemplateExtension(
                                        new StarXpandCommand.TemplateExtensionParameter()
                                            .setEnableArrayFieldData(true)
                                    )
                            )
                                .actionPrintText(
                                    "${item_list.quantity}",
                                    new StarXpandCommand.Printer.TextParameter()
                                        .setWidth(2)
                                )
                                .actionPrintText(
                                    "${item_list.name}",
                                    new StarXpandCommand.Printer.TextParameter()
                                        .setWidth(41)
                                )
                                .actionPrintText(
                                    "${item_list.cost}\n",
                                    new StarXpandCommand.Printer.TextParameter()
                                        .setWidth(
                                            5,
                                            new StarXpandCommand.Printer.TextWidthParameter()
                                                .setAlignment(StarXpandCommand.Printer.TextAlignment.Right)
                                        )
                                )
                        )
                        .actionPrintRuledLine(
                            new StarXpandCommand.Printer.RuledLineParameter(72.0)
                        )
                        .actionCut(StarXpandCommand.Printer.CutType.Partial)
                )
        );
        return await builder.getCommands();
    }
}