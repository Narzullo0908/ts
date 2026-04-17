"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const person = {
    firstName: 'jamshid',
    lastName: 'baxtiyorov',
    city: 'buxara',
    skills: {
        programming: ['javascript', 'next.js', 'TS'],
        design: ['figma']
    }
};
function getName(data) {
    return `${data.firstName} ${data.lastName}`;
}
const person1 = getName(person);
console.log(person1);
//# sourceMappingURL=app.js.map