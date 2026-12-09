import { PrintProgressStep } from "./PrintProgressStep";
import { StarIO10UnknownError } from "../star-io10-error/StarIO10UnknownError";
export class PrintProgressStepFactory {
    static async create(identifier) {
        const lowerIdentifier = identifier.toLowerCase();
        switch (lowerIdentifier) {
            case "checkingreadytoprint":
                return PrintProgressStep.CheckingReadyToPrint;
            case "transmitting":
                return PrintProgressStep.Transmitting;
            case "waitingforcompletion":
                return PrintProgressStep.WaitingForCompletion;
            case "completed":
                return PrintProgressStep.Completed;
            default:
                throw new StarIO10UnknownError("Failed to create PrintProgressStep.");
        }
    }
}
