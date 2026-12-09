import { StarXpandCommand } from 'react-native-star-io10';

export class LabelSample17_For203dpiAnd300dpi_PharmacyMedication2_Template {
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
                    .styleCjkCharacterPriority([
                        StarXpandCommand.Printer.CjkCharacterType.Japanese
                    ])
                    .actionPrintText(
                        "${patient_name} 様",
                        new StarXpandCommand.Printer.TextParameter()
                            .setWidth(24)
                    )
                    .actionPrintText(
                        "処方日 ${prescription_date}  \n",
                        new StarXpandCommand.Printer.TextParameter()
                            .setWidth(
                                24,
                                new StarXpandCommand.Printer.TextWidthParameter()
                                    .setAlignment(StarXpandCommand.Printer.TextAlignment.Right)
                            )
                    )
                    .actionPrintText(
                        "調剤日 ${dispensing_date}  \n",
                        new StarXpandCommand.Printer.TextParameter()
                            .setWidth(
                                48,
                                new StarXpandCommand.Printer.TextWidthParameter()
                                    .setAlignment(StarXpandCommand.Printer.TextAlignment.Right)
                            )
                    )
                    .actionFeedLine(1)
                    .actionPrintText(
                        "${hospital_name}:\n"
                    )
                    .actionFeedLine(1)
                    .add(
                        new StarXpandCommand.PrinterBuilder(
                            new StarXpandCommand.Printer.PrinterParameter()
                                .setTemplateExtension(
                                    new StarXpandCommand.TemplateExtensionParameter()
                                        .setEnableArrayFieldData(true)
                                )
                        )
                        .actionPrintText(
                            "  ${item_list1.name}",
                            new StarXpandCommand.Printer.TextParameter()
                                .setWidth(
                                    17,
                                    new StarXpandCommand.Printer.TextWidthParameter()
                                        .setWidthType(StarXpandCommand.Printer.TextWidthType.Full)
                                )
                        )
                        .actionPrintText(
                            "${item_list1.take_the_medicine}",
                            new StarXpandCommand.Printer.TextParameter()
                                .setWidth(5)
                        )
                        .actionPrintText(
                            "${item_list1.dosage}\n",
                            new StarXpandCommand.Printer.TextParameter()
                                .setWidth(9)
                        )
                    )
                    .actionPrintText(
                        "  ----------------------------------------------\n"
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
                            "  ${item_list2.name}",
                            new StarXpandCommand.Printer.TextParameter()
                                .setWidth(
                                    17,
                                    new StarXpandCommand.Printer.TextWidthParameter()
                                        .setWidthType(StarXpandCommand.Printer.TextWidthType.Full)
                                )
                        )
                        .actionPrintText(
                            "${item_list2.take_the_medicine}",
                            new StarXpandCommand.Printer.TextParameter()
                                .setWidth(5)
                        )
                        .actionPrintText(
                            "${item_list2.dosage}\n",
                            new StarXpandCommand.Printer.TextParameter()
                                .setWidth(9)
                        )
                        .actionPrintText(
                            "　${item_list2.note}\n"
                        )
                    )
                    .actionPrintText(
                        "  ----------------------------------------------\n"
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
                            "  ${item_list3.name}",
                            new StarXpandCommand.Printer.TextParameter()
                                .setWidth(
                                    17,
                                    new StarXpandCommand.Printer.TextWidthParameter()
                                        .setWidthType(StarXpandCommand.Printer.TextWidthType.Full)
                                )
                        )
                        .actionPrintText(
                            "${item_list3.take_the_medicine}",
                            new StarXpandCommand.Printer.TextParameter()
                                .setWidth(5)
                        )
                        .actionPrintText(
                            "${item_list3.dosage}\n",
                            new StarXpandCommand.Printer.TextParameter()
                                .setWidth(9)
                        )
                        .actionPrintText(
                            "　${item_list3.note}\n"
                        )
                    )
                    .actionPrintText(
                        "  ----------------------------------------------\n"
                    )
                    .actionPrintText(
                        "${store_name}  TEL ${telephone_number}\n"
                    )
                    .actionCut(StarXpandCommand.Printer.CutType.Partial)
                )
        );
        return await builder.getCommands();
    }
}
