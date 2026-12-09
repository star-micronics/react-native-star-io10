import { StarIO10Error } from "../star-io10-error/StarIO10Error";
import { StarPrinterStatus } from "../star-printer-status/StarPrinterStatus";
import { PrintProgressStep } from "./PrintProgressStep";
export declare class PrintProgressDelegate {
    _onEventSet: () => void;
    private _onPrintProgress;
    private _onWaitingForPrinterReady;
    private _onPrintError;
    set onPrintProgress(value: (step: PrintProgressStep, requestId: string | undefined) => void);
    get onPrintProgress(): (step: PrintProgressStep, requestId: string | undefined) => void;
    set onWaitingForPrinterReady(value: (requestId: string | undefined, status: StarPrinterStatus) => void);
    get onWaitingForPrinterReady(): (requestId: string | undefined, status: StarPrinterStatus) => void;
    set onPrintError(value: (step: PrintProgressStep, requestId: string | undefined, error: StarIO10Error) => void);
    get onPrintError(): (step: PrintProgressStep, requestId: string | undefined, error: StarIO10Error) => void;
}
