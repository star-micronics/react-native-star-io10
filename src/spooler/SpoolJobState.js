export var SpoolJobState;
(function (SpoolJobState) {
    SpoolJobState["Unknown"] = "Unknown";
    SpoolJobState["Accepted"] = "Accepted";
    SpoolJobState["PrintFailedByTimeoutBeforePrinting"] = "PrintFailedByTimeoutBeforePrinting";
    SpoolJobState["Printing"] = "Printing";
    SpoolJobState["WaitingPaperTaken"] = "WaitingPaperTaken";
    SpoolJobState["WaitingPrinterReady"] = "WaitingPrinterReady";
    SpoolJobState["PrintSucceeded"] = "PrintSucceeded";
    SpoolJobState["PrintFailedByPrinterError"] = "PrintFailedByPrinterError";
    SpoolJobState["PrintFailedByTimeout"] = "PrintFailedByTimeout";
    SpoolJobState["PrintFailedByPowerOff"] = "PrintFailedByPowerOff";
})(SpoolJobState || (SpoolJobState = {}));
