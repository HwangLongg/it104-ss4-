"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function union(input) {
    if (typeof input == "string") {
        console.log(`${input.length} ký tự`);
    }
    else if (typeof input == "number") {
        if (input % 2 == 0) {
            console.log("day la so chan");
        }
        else {
            console.log("day la so le");
        }
    }
}
union("demo124");
union(10);
union(5);
//# sourceMappingURL=ptit-cnttt1-it104-ss4-04.js.map