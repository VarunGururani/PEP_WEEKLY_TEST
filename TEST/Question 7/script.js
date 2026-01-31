function createCounter() {
    let count = 0;

    return {
        increment: function() {
            count++;
            return count;
        },
        
        getValue: function() {
            return count;
        }
    };
}

const myCounter = createCounter();

console.log(myCounter.increment()); 
console.log(myCounter.count);       