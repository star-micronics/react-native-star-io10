export class JsonBuilder {
    static serialize(parameter) {
        return JsonBuilder.convertMap(parameter);
    }
    static convertValue(value) {
        let result = "";
        if (typeof value === "string") {
            result = JsonBuilder.convertString(value);
        }
        else if (typeof value === "number") {
            result = JsonBuilder.convertNumber(value);
        }
        else if (value instanceof Map) {
            result = JsonBuilder.convertMap(value);
        }
        else if (value instanceof Array) {
            result = JsonBuilder.convertArray(value);
        }
        else {
            result = value.toString();
        }
        return result;
    }
    static convertString(value) {
        return '"' + value + '"';
    }
    static convertNumber(value) {
        return value.toString();
    }
    static convertMap(parameter) {
        let result = "{";
        let index = 0;
        parameter.forEach((value, key) => {
            result += '"' + key + '":';
            result += JsonBuilder.convertValue(value);
            if (index != parameter.size - 1) {
                result += ",";
            }
            index++;
        });
        result += "}";
        return result;
    }
    static convertArray(values) {
        let result = "[";
        let index = 0;
        values.forEach((value) => {
            if (value != null) {
                result += JsonBuilder.convertValue(value);
            }
            if (index != values.length - 1) {
                result += ",";
            }
            index++;
        });
        result += "]";
        return result;
    }
}
