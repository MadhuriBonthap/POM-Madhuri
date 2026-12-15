export class testDataGenerator{

    static generateEmail():string{

const uniqueID=Date.now();
console.log(uniqueID);
return `student${uniqueID}@example.com`;

    }
}