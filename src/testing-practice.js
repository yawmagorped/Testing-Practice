export { Capitalize, ReverseString, Calculator, caesarCipher, analyzeArray};

const Capitalize = (str) => {
    str = str.toLowerCase();
    return str.charAt(0).toUpperCase() + str.slice(1);
}

const ReverseString = (str) => {
    if(str.length == 1)
        return str;
    let tip = str.charAt(0);

    return ReverseString(str.slice(1)) + tip;
}

function Calculator() {
    this.add = function(num1, num2) {
        return num1 + num2;
    }

    this.sub = function(num1, num2) {
        return num1 - num2;
    }

    this.mul = function(num1, num2) {
        return num1 * num2;
    }

    this.div = function(num1, num2) {
        return num1 / num2;
    }
}

const caesarCipher = (str, shiftAmount) => {
    let newStringArray = [];
    let splitString = str.split("");
    for (const char of splitString) {
        let newCharCode = ShiftCharCode(char.charCodeAt(0), shiftAmount);
        newStringArray.push(String.fromCharCode(newCharCode));
    }
    // console.log(newStringArray.join(""));
    return newStringArray.join("");
}
const ShiftCharCode = (code, shiftAmount) => {
    if (code <= 90 && code >= 65) { //upper case letter
        while (code + shiftAmount > 90) {
            code = code - 26;
        }
        return code + shiftAmount;
    } else if (code <= 122 && code >= 97) {//lower case letter
        while (code + shiftAmount > 122) {
            code = code - 26;
        }
        return code + shiftAmount;
    } else
        return code;
}

const analyzeArray = (numArray) => {
    let sum = numArray.reduce((acc, num) => acc + num, 0);
    let length = numArray.length;
    let average = sum / length;
    let min = numArray.reduce((min, num) => {return (min || Number.MAX_SAFE_INTEGER) > num ? num : min}, 0);
    let max = numArray.reduce((max, num) => {return (max || 0) < num ? num : max}, 0);

    // console.log("sum ->" + sum);
    // console.log("average ->" + average);
    // console.log("min ->" + min);
    // console.log("max ->" + max);

    return {length, average, min, max};
}
