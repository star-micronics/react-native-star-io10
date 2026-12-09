import { FirmwareUpdateStep } from "./FirmwareUpdateStep";
import { StarIO10UnknownError } from "../../star-io10-error/StarIO10UnknownError";
export class FirmwareUpdateStepFactory {
    static async create(identifier) {
        const lowerIdentifier = identifier.toLowerCase();
        switch (lowerIdentifier) {
            case "downloading":
                return FirmwareUpdateStep.Downloading;
            case "transmitting":
                return FirmwareUpdateStep.Transmitting;
            case "transmitting10percent":
                return FirmwareUpdateStep.Transmitting10Percent;
            case "transmitting20percent":
                return FirmwareUpdateStep.Transmitting20Percent;
            case "transmitting30percent":
                return FirmwareUpdateStep.Transmitting30Percent;
            case "transmitting40percent":
                return FirmwareUpdateStep.Transmitting40Percent;
            case "transmitting50percent":
                return FirmwareUpdateStep.Transmitting50Percent;
            case "transmitting60percent":
                return FirmwareUpdateStep.Transmitting60Percent;
            case "transmitting70percent":
                return FirmwareUpdateStep.Transmitting70Percent;
            case "transmitting80percent":
                return FirmwareUpdateStep.Transmitting80Percent;
            case "transmitting90percent":
                return FirmwareUpdateStep.Transmitting90Percent;
            default:
                throw new StarIO10UnknownError("Failed to create FirmwareUpdateStep.");
        }
    }
}
