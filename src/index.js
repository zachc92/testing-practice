function capitalize(string){
  let stringArray = string.split("");
  stringArray[0] = stringArray[0].toUpperCase();
  return stringArray.join("");
};

function reverseString(string){
  let stringArray = string.split("");
  let newArray = [];

  stringArray.forEach(element => {
    newArray.unshift(element);
  });

  return newArray.join("");
};

const calculator = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  divide: (a, b) => a / b,
  multiply: (a, b) => a * b
}

function caesarCipher(string, shiftFactor){
  const stringArray = string.split("");
  let outputArray = [];
  stringArray.forEach(char => {
    let charCode = char.charCodeAt(0);
    if(charCode >= 65 && charCode <= 90){
      if(charCode + shiftFactor > 90){
        charCode = charCode - (26 - shiftFactor);
      } else {
        charCode = charCode + shiftFactor;
      }
    }
    if(charCode >= 97 && charCode <= 122){
      if(charCode + shiftFactor > 122){
        charCode = charCode - (26 - shiftFactor);
      } else {
        charCode = charCode + shiftFactor;
      }
    }
    outputArray.push(String.fromCharCode(charCode))
  })

  return outputArray.join("");
}

function analyzeArray(array) {
  let sum = 0;
  array.forEach(num => {
    sum += num;
  });
  let arrayAverage = sum / array.length;

  let sortedArray = array.sort((a,b) => a - b);

  let arrayLength = array.length;

  return { average: arrayAverage, min: sortedArray[0], max: sortedArray[array.length - 1], length: arrayLength }
}

export { capitalize, reverseString, calculator, caesarCipher, analyzeArray }