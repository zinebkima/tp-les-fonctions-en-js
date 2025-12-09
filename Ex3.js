const notes = [12, 8, 15, 17, 9, 14, 19];

function moyenne(tab) {
    return tab.reduce(function(somme, n) {
        return somme + n;
    }) / tab.length;
}

const validee = notes.filter(function(n) {
    return n >= 10;
});

validee.forEach(n => console.log( n));
console.log( moyenne(validee));