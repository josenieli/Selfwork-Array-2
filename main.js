let arr1 = [3, 5, 10, 2, 8];

let media = arr1.reduce((acc, n)=> acc + n, 0 ) / arr1.length;

console.log(media);


let valoriMinori = arr1.filter(number => number < media);
console.log("Valori minori della media:", valoriMinori);