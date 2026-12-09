import { StarXpandCommand } from 'react-native-star-io10';

export class ReceiptSample06_PharmacyStore2_Template {
    static async createReceiptTemplate(): Promise<string> {
        var builder = new StarXpandCommand.StarXpandCommandBuilder();

        builder.addDocument(
            new StarXpandCommand.DocumentBuilder()
                .settingPrintableArea(72.0)
                .addPrinter(
                    new StarXpandCommand.PrinterBuilder()
                        .styleAlignment(StarXpandCommand.Printer.Alignment.Center)
                        .styleLineSpace(3.0)
                        .actionPrintImage(
                            new StarXpandCommand.Printer.ImageParameter("logo_01.png", 300)
                        )
                        .actionPrintText(
                            "${address}\n" +
                            "${telephone_number}"
                        )
                        .styleAlignment(StarXpandCommand.Printer.Alignment.Left)
                        .actionFeedLine(1)
                        .actionPrintText(
                            "208            7820   0021"
                        )
                        .styleHorizontalPositionTo(0.0)
                        .actionPrintText(
                            "${datetime}\n",
                            new StarXpandCommand.Printer.TextParameter()
                                .setWidth(
                                    48,
                                    new StarXpandCommand.Printer.TextWidthParameter()
                                        .setAlignment(StarXpandCommand.Printer.TextAlignment.Right)
                                )
                        )
                        .actionFeedLine(1)
                        .styleAlignment(StarXpandCommand.Printer.Alignment.Center)
                        .styleBold(true)
                        .actionPrintText(
                            "<< BUY 1 GET 1 EQUAL/LESS VALUE 50% OFF >>\n"
                        )
                        .styleAlignment(StarXpandCommand.Printer.Alignment.Left)
                        .styleBold(false)
                        .add(
                            new StarXpandCommand.PrinterBuilder(
                                new StarXpandCommand.Printer.PrinterParameter()
                                    .setTemplateExtension(
                                        new StarXpandCommand.TemplateExtensionParameter()
                                            .setEnableArrayFieldData(true)
                                    )
                            )
                                .actionPrintText(
                                    "${item_list1.name}\n",
                                    new StarXpandCommand.Printer.TextParameter()
                                        .setWidth(48)
                                )
                                .actionPrintText(
                                    "    ${item_list1.product_number}",
                                    new StarXpandCommand.Printer.TextParameter()
                                        .setWidth(30)
                                )
                                .actionPrintText(
                                    " "
                                )
                                .actionPrintText(
                                    "${item_list1.tax_mark}",
                                    new StarXpandCommand.Printer.TextParameter()
                                        .setWidth(1)
                                )
                                .actionPrintText(
                                    "${item_list1.price%.2f}",
                                    new StarXpandCommand.Printer.TextParameter()
                                        .setWidth(
                                            10,
                                            new StarXpandCommand.Printer.TextWidthParameter()
                                                .setAlignment(StarXpandCommand.Printer.TextAlignment.Right)
                                        )
                                )
                                .actionPrintText(
                                    " ${item_list1.remarks}\n",
                                    new StarXpandCommand.Printer.TextParameter()
                                        .setWidth(6)
                                )
                                .actionPrintText(
                                    "${item_list1.detail1}" +
                                    "${item_list1.detail2}" +
                                    "${item_list1.detail3}"
                                )
                        )
                        .actionPrintText(
                            "************************************************\n"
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
                                    "${item_list2.name}\n",
                                    new StarXpandCommand.Printer.TextParameter()
                                        .setWidth(48)
                                )
                                .actionPrintText(
                                    "    ${item_list2.product_number}",
                                    new StarXpandCommand.Printer.TextParameter()
                                        .setWidth(30)
                                )
                                .actionPrintText(
                                    " "
                                )
                                .actionPrintText(
                                    "${item_list2.tax_mark}",
                                    new StarXpandCommand.Printer.TextParameter()
                                        .setWidth(1)
                                )
                                .actionPrintText(
                                    "${item_list2.price%.2f}",
                                    new StarXpandCommand.Printer.TextParameter()
                                        .setWidth(
                                            10,
                                            new StarXpandCommand.Printer.TextWidthParameter()
                                                .setAlignment(StarXpandCommand.Printer.TextAlignment.Right)
                                        )
                                )
                                .actionPrintText(
                                    " ${item_list2.remarks}\n",
                                    new StarXpandCommand.Printer.TextParameter()
                                        .setWidth(6)
                                )
                                .actionPrintText(
                                    "${item_list2.detail1}" +
                                    "${item_list2.detail2}" +
                                    "${item_list2.detail3}" +
                                    "${item_list2.detail4}"
                                )
                        )
                        .actionFeedLine(1)
                        .actionPrintText(
                            "    SUBTOTAL"
                        )
                        .actionPrintText(
                            "${subtotal%.2f}\n",
                            new StarXpandCommand.Printer.TextParameter()
                                .setWidth(
                                    30,
                                    new StarXpandCommand.Printer.TextWidthParameter()
                                        .setAlignment(StarXpandCommand.Printer.TextAlignment.Right)
                                )
                        )
                        .actionPrintText(
                            "    SALES TAX A=6.75%"
                        )
                        .actionPrintText(
                            "${sales_tax%.2f}\n",
                            new StarXpandCommand.Printer.TextParameter()
                                .setWidth(
                                    21,
                                    new StarXpandCommand.Printer.TextWidthParameter()
                                        .setAlignment(StarXpandCommand.Printer.TextAlignment.Right)
                                )
                        )
                        .actionFeedLine(1)
                        .actionPrintText(
                            "    TOTAL"
                        )
                        .actionPrintText(
                            "${total_price%.2f}\n",
                            new StarXpandCommand.Printer.TextParameter()
                                .setWidth(
                                    33,
                                    new StarXpandCommand.Printer.TextWidthParameter()
                                        .setAlignment(StarXpandCommand.Printer.TextAlignment.Right)
                                )
                        )
                        .actionPrintText(
                            "    ${payment_method}",
                            new StarXpandCommand.Printer.TextParameter()
                                .setWidth(24)
                        )
                        .actionPrintText(
                            "${payment_amount%.2f}\n",
                            new StarXpandCommand.Printer.TextParameter()
                                .setWidth(
                                    18,
                                    new StarXpandCommand.Printer.TextWidthParameter()
                                        .setAlignment(StarXpandCommand.Printer.TextAlignment.Right)
                                )
                        )
                        .actionPrintText(
                            "    CHANGE"
                        )
                        .actionPrintText(
                            "${change%.2f}\n",
                            new StarXpandCommand.Printer.TextParameter()
                                .setWidth(
                                    32,
                                    new StarXpandCommand.Printer.TextWidthParameter()
                                        .setAlignment(StarXpandCommand.Printer.TextAlignment.Right)
                                )
                        )
                        .actionFeedLine(3)
                        .actionPrintText(
                            "MYSTAR SAVINGS"
                        )
                        .actionPrintText(
                            "${my_serving%.2f}\n",
                            new StarXpandCommand.Printer.TextParameter()
                                .setWidth(
                                    28,
                                    new StarXpandCommand.Printer.TextWidthParameter()
                                        .setAlignment(StarXpandCommand.Printer.TextAlignment.Right)
                                )
                        )
                        .actionPrintText(
                            "MFG COUPON SAVINGS"
                        )
                        .actionPrintText(
                            "${mfg_serving%.2f}\n",
                            new StarXpandCommand.Printer.TextParameter()
                                .setWidth(
                                    24,
                                    new StarXpandCommand.Printer.TextWidthParameter()
                                        .setAlignment(StarXpandCommand.Printer.TextAlignment.Right)
                                )
                        )
                        .actionFeedLine(1)
                        .actionPrintText(
                            "THANK YOU FOR SHOPPING AT STAR SHOP\n"
                        )
                        .actionFeedLine(1)
                        .actionPrintText(
                            "${note}\n"
                        )
                        .actionFeedLine(1)
                        .styleAlignment(StarXpandCommand.Printer.Alignment.Center)
                        .actionPrintText(
                            "RFN# ${rfn}\n"
                        )
                        .actionPrintBarcode(
                            new StarXpandCommand.Printer.BarcodeParameter("${barcode}", StarXpandCommand.Printer.BarcodeSymbology.Code128)
                                .setBarDots(1)
                        )
                        .actionFeedLine(1)
                        .actionPrintText(
                            "************************************************\n"
                        )
                        .actionCut(StarXpandCommand.Printer.CutType.Partial)
                )
        );
        return await builder.getCommands();
    }
}