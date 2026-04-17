const person = {
    firstName: 'jamshid',
    lastName: 'baxtiyorov',
    city : 'buxara',
    skills: {
        programming : ['javascript', 'next.js', 'TS'],
        design : ['figma']
    }
};

function getName(data: {firstName: string, lastName: string}): string {
    return `${data.firstName} ${data.lastName}`;
}

const person1 = getName (person)
    console.log(person1);
    