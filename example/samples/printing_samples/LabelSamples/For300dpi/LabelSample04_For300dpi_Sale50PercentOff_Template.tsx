import { StarXpandCommand } from 'react-native-star-io10';

export class LabelSample04_For300dpi_Sale50PercentOff_Template {
    static async createLabelTemplate(): Promise<string> {
        var builder = new StarXpandCommand.StarXpandCommandBuilder();

        builder.addDocument(
            new StarXpandCommand.DocumentBuilder()
                .settingPrintableArea(48.7)
                .addPrinter(
                    new StarXpandCommand.PrinterBuilder()
                        .styleAlignment(StarXpandCommand.Printer.Alignment.Center)
                        .addPageMode(
                            new StarXpandCommand.Printer.PageModeAreaParameter(48.7, 46.0),
                            new StarXpandCommand.PageModeBuilder()
                                .actionPrintImage(new StarXpandCommand.Printer.PageModeImageParameter("sale_50off_background.png", 0.0, 0.0, 576))
                                .styleHorizontalPositionTo(4.0)
                                .styleMagnification(new StarXpandCommand.MagnificationParameter(4, 4))
                                .styleVerticalPositionTo(27.0)
                                .actionPrintText(
                                    "${note}\n",
                                    new StarXpandCommand.Printer.TextParameter()
                                        .setWidth(
                                            10,
                                            new StarXpandCommand.Printer.TextWidthParameter()
                                                .setAlignment(StarXpandCommand.Printer.TextAlignment.Center)
                                        )
                                )
                        )
                        .actionCut(StarXpandCommand.Printer.CutType.Partial)
                )
        );
        return await builder.getCommands();
    }
}