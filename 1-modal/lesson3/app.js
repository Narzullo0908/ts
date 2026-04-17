"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function getName(firstName, lastName) {
    return `${firstName} ${lastName}`;
}
const checkAdult = (age) => {
    if (age >= 18) {
        return true;
    }
    return false;
};
const person1 = getName('jamshid', 'baxtiyorov');
console.log(person1);
const isAdult = checkAdult(20);
console.log(isAdult);
//# sourceMappingURL=app.js.map