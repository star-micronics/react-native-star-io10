import { StarXpandCommand } from 'react-native-star-io10';

export class LabelSample04_For203dpiAnd300dpi_DrinkLabel3_Template {
    static async createLabelTemplate(): Promise<string> {
        var builder = new StarXpandCommand.StarXpandCommandBuilder();

        builder.addDocument(
            new StarXpandCommand.DocumentBuilder()
                // Change the printable area setting for this layout according to the printer resolution.
                // 72.0 for 203dpi, 48.7 for 300dpi
                .settingPrintableArea(72.0)
                //.settingPrintableArea(48.7)
                .addPrinter(
                    new StarXpandCommand.PrinterBuilder()
                        .styleCjkCharacterPriority([StarXpandCommand.Printer.CjkCharacterType.Japanese])
                        .actionPrintRuledLine(
                            new StarXpandCommand.Printer.RuledLineParameter(72.0)
                                .setThickness(0.1)
                        )
                        .actionPrintText(
                            "No.${order_number}(${item_number}/${number_of_items}) ${datetime}\n"
                        )
                        .actionPrintRuledLine(
                            new StarXpandCommand.Printer.RuledLineParameter(72.0)
                                .setThickness(0.1)
                        )
                        .add(
                            new StarXpandCommand.PrinterBuilder()
                                .styleBold(true)
                                .styleMagnification(new StarXpandCommand.MagnificationParameter(2, 2))
                                .actionPrintText(
                                    "${product_name}\n"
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
                                .styleHorizontalPositionTo(2.0)
                                .actionPrintText(
                                    "${item_list.detail}\n"
                                )
                        )
                        .actionPrintRuledLine(
                            new StarXpandCommand.Printer.RuledLineParameter(72.0)
                                .setThickness(0.1)
                        )
                        .actionPrintText(
                            "${note}\n"
                        )
                        .styleAlignment(StarXpandCommand.Printer.Alignment.Right)
                        .actionPrintText(
                            "No:${number}\n"
                        )
                        .actionCut(StarXpandCommand.Printer.CutType.Partial)
                )
        );
        return await builder.getCommands();
    }
}