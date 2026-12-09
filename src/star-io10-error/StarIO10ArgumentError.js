import { StarIO10Error } from "./StarIO10Error";
export class StarIO10ArgumentError extends StarIO10Error {
    get typeName() {
        return "StarIO10ArgumentError";
    }
}
