console.log("задание 'ЧИСЛА', 1");
function sumThree(a, b, c) {
    console.log(`сложение чисел ${a}, ${b}, ${c} и вывод их суммы`);
    return a+b+c;
}
console.log(sumThree(1, 2, 3));

console.log("задание 'ЧИСЛА', 2");
function isNegative(num){
 console.log(`если число отрицательное, вернется true, если положительное - false. число: ${num}`);  
  if (num <0){
        return true;
    } else {
return false;
    }
}
console.log(isNegative(-2));
console.log(isNegative(2));

console.log("задание 'ЧИСЛА', 3");
function multiply (a, b){
 console.log(`функция возвращает произведение ${a} и ${b}`);      
 return a*b;
}
console.log(multiply(10, 10));

console.log("задание 'ЧИСЛА', 4");

function isInteger(num){
console.log(`функция проверяет, является ли число ${num} целым`);
if (num % 1 === 0){
        console.log (`число ${num} целое`) ;
    } else {
        console.log(`число ${num} не целое`);
    }
}
isInteger(5);    
isInteger(5.5);  

console.log("задание 'ЧИСЛА', 5");
function percentage(total, percent){
console.log(`выбранные числа: число1: ${total}, процент: ${percent}`);
let result = total * (percent / 100);
    console.log(`${percent}% от числа ${total} составляет ${result}`);
    return result;
 }
 console.log(percentage(200,10));

 console.log("задание 'СТРОКИ', 1");
 function lastChar(str) {
console.log(`строка для вывода последнего символа: ${str}`);
return str[str.length - 1];
 }
console.log(lastChar("добрый день"));

console.log("задание 'СТРОКИ', 2");
function toLower(str){
    console.log(`строка для вывода в нижнем регистре: ${str}`);
let result = str.toLowerCase();
return result;
}
console.log(toLower("ДОБРЫЙ ДЕНЬ!"));

console.log("задание 'СТРОКИ', 3");
function contains(str, subStr){
 console.log(`проверка, содержит ли строка "${str}" подстроку "${subStr}"`);   
 return str.includes(subStr); 
}
console.log(contains("добрый день!", "день"));


console.log("задание 'СТРОКИ', 4");
function repeatTwice(str){
 console.log(`строка для вывода 2 раза подряд: ${str}`);
 return str.repeat(2);   
}
console.log(repeatTwice(`доброе утро! `));

console.log("задание 'СТРОКИ', 5");
function trimSpaces(str){
    console.log(`строка для удаления пробелов в начале и в конце строки: " ${str} "`);
    return str.trim();
}
console.log(trimSpaces(` доброе утро! `));

console.log("задание 'БУЛЕВЫ ЗНАЧЕНИЯ', 1");
function andNot(a, b){
    console.log(`вызов функции ${a} И НЕ ${b}`);
 return a &&! b;   
}
console.log(andNot(1, 0));

console.log("задание 'БУЛЕВЫ ЗНАЧЕНИЯ', 2");
function isTrue(value){
    console.log(`вызов функции, которая возвращает true (если в функцию передан true) или false в противном случае: ${value}`);
    if (value === true) {
        return true;
    } else{
        return false;
    }
}
console.log(isTrue(true));

console.log("задание 'БУЛЕВЫ ЗНАЧЕНИЯ', 3");
function isSame(a, b)
{  
    console.log(`вызов функции, которая возвращает true (если а и b одинаковы) или false в противном случае: a = ${a}, b = ${b}`);
if(a===b){
    return true;
} else{
    return false;
}
}
console.log(isSame(1, 1));

console.log("задание 'БУЛЕВЫ ЗНАЧЕНИЯ', 4");
function  xor(a, b){
    console.log(`вызов функции, которая возвращает true (если истинно либо а, либо b) или false в противном случае: a = ${a}, b = ${b}`);
    if ((a||b) && !(a&&b)){
        return true;
    } else{
        return false;
    }
}
console.log(xor(1,1));

console.log("задание 'БУЛЕВЫ ЗНАЧЕНИЯ', 5");
function toggle(value){
    console.log(`вызов функции, которая возвращает true (если в функцию передан false) или false (если в функцию передан true): ${value}`);
    if (value === false){
        return true;
    } else{
        return false;
    }
}
console.log(toggle(false));


console.log("задание 'ОБЪЕКТЫ', 1");
function hasKey(obj, key){
     console.log("вызов функции, которая возвращает true (если в функцию передано существующее свойство) или false (если в функцию передано незнакомое свойство), ищем свойство:", obj[key]);
    for (const CurrentKey in obj) {
    if (CurrentKey ===key){
        return true;
    }
} 
return false;
}
let person = {name:"Маша", age: 20};
console.log("объект, над которым работаем:", person);
console.log(hasKey(person,"name"));
console.log(hasKey(person,"city"));

console.log("задание 'ОБЪЕКТЫ', 2");
function getKeys(obj){
    let result = "";
    for(const key in obj){
    if (result === ""){
        result = key;
    } else{
        result = result +", "+key;
    }
    }
    return result;
}
let user ={
    username:"маша",
    usercity:"минск",
};
console.log("объект, ключи которого надо вывести:", user);
console.log(getKeys(user));

console.log("задание 'ОБЪЕКТЫ', 3");
function isEqual(obj1, obj2){
    let result = true;
    for (const key in obj1){
        if(obj1[key] !== obj2[key]){
            result = false;
        }
    }
    for (const key in obj2){
        if(obj1[key] !== obj2[key]){
            result = false;
        } 
    }
    return result;
}
let o1={
street:"Moskovskaya",
name:"Akademy",
};
let o2={
street:"Moskovskaya",
name:"Akademy",
};
console.log("объекты, которые надо сравнить:", o1, o2);
console.log(isEqual(o1, o2));

console.log("задание 'ОБЪЕКТЫ', 4");
function removeKey(obj, key){
    console.log("объект, ключ которого надо удалить:", obj, obj[key]);
    if (key in obj){
        delete obj[key];
    }
    return obj;
}
let o={
street:"Moskovskaya",
name:"Akademy",
};
console.log(removeKey(o, "street"));

console.log("задание 'ОБЪЕКТЫ', 5");
function isValueEqual(obj, key, value){
   console.log(`проверка: равно ли значение свойства ${key} значению ${value}:`, obj);
        if (obj[key] === value ){
            return true;
        } else{
            return false;
        }
}
let ob={
street:"Moskovskaya",
name:"Akademy",
};
console.log(isValueEqual(ob, "name", "Akademy"));
console.log(isValueEqual(ob, "name", "Other"));

console.log("задание 'ЗАДАЧИ НА МАССИВЫ', 1");
function createArray(start, end){
    console.log(`задача, принимающая  два числа: ${start}, ${end} и возвращает массив от первого до второго включительно`);
    let massive = [];
    let i = start;
while (i<=end){
massive.push(i);
i++;
}
return massive;
}
console.log(createArray(-1, 5));

console.log("задание 'ЗАДАЧИ НА МАССИВЫ', 2");
function containsInArray(array, element){
    console.log(`задача, на поиск элемента "${element}" в массиве:`, array);
   if(array.includes(element)) {
    return true;
} else{
    return false;
}
}
console.log(containsInArray([1, 4, 5, 3, 10, 1.8], 4));

console.log("задание 'ЗАДАЧИ НА МАССИВЫ', 3");
function getLength(array){
    console.log("функция, которая возвращает количество элементов массива", array);
    return array.length;
}
console.log(getLength([1, 2, 3, 5, "akademy"]));

let p=[1, 4, 2, 3, 5, 10];
console.log("задание 'ЗАДАЧИ НА МАССИВЫ', 4");
function addToEnd(array, element){
    console.log(`функция, которая добавляет в конец массива элемент "${element}" и возвращает обновленный. массив до обновления:`, array);
    array.push(element);
    return array;
}
console.log(addToEnd(p, 9));

console.log("задание 'ЗАДАЧИ НА МАССИВЫ', 5");
function getLastElement(array){
console.log(`функция, которая выводит последний элемент массива`, array);   
let a=array.length-1;
    return array[a];
}
console.log(getLastElement([1, 2, 3, 4, 55]));

let array = [1, 2, 5, 10, -10];

console.log("задание 'ЗАДАЧИ НА ОБРАБОТКУ МАССИВОВ С ПОМОЩЬЮ ForEach ', 1");
console.log("задача на вывод элементов массива:", array);
function logElements(array){
    array.forEach(function(item){
console.log(item);
    });
}
logElements(array);

console.log("задание 'ЗАДАЧИ НА ОБРАБОТКУ МАССИВОВ С ПОМОЩЬЮ ForEach ', 2");
function sumArray(array){
    console.log("задача на вывод суммы всех чисел в массиве:", array);
    let sum =0;
    array.forEach(function(item){
        sum = sum+item;
    });
return sum;
}
console.log(sumArray(array));

let a=["Academy", "uir"];
console.log("задание 'ЗАДАЧИ НА ОБРАБОТКУ МАССИВОВ С ПОМОЩЬЮ ForEach ', 3");
console.log("задача на вывод всех элементов массива в верхнем регистре:", a);
function toUpperCase(array){
    array.forEach(function (item){
 console.log(item.toUpperCase());
    });
}
toUpperCase(a);

console.log("задание 'ЗАДАЧИ НА ОБРАБОТКУ МАССИВОВ С ПОМОЩЬЮ ForEach ', 4");
function countNegatives(array){
    console.log("задача на подсчет всех отрицательных чисел в массиве:", array);
   let otr = 0;
    array.forEach(function(item){
if (item <0){
    otr++;
}
    });
return otr;
}
console.log(countNegatives(array));

console.log("задание 'ЗАДАЧИ НА ОБРАБОТКУ МАССИВОВ С ПОМОЩЬЮ ForEach ', 5");
function logEven(array){
     console.log("задача на вывод только четных чисел из массива:", array);
    array.forEach(function (item){
if (item%2===0) {
console.log(item);
} 
    });
}
logEven (array);

console.log("задание 'ЗАДАЧИ НА map', 1");
function squareNumbers(array){
    console.log("вывод нового массива из квадратов чисел исходного:", array);
let array1 = array.map(num=>num*num);
return array1;
}
console.log(squareNumbers(array));

console.log("задание 'ЗАДАЧИ НА map', 2");
function doubleElements(array){
    console.log("задание на вывод массива, элементы которого взяты из исходного и умножены на 2:", array);
    let array1=array.map(num=>num*2);
    return array1;
}
console.log(doubleElements(array));

let masstr = ["груша", "яблоко" ,"персик"];
console.log("задание 'ЗАДАЧИ НА map', 3");
function getFirstLetters(array){
     console.log("задание на вывод первой буквы каждого элемента массива:", array);
     let array1=array.map(num=>num[0]);
     return array1;
    }
    console.log(getFirstLetters(masstr));

    console.log("задание 'ЗАДАЧИ НА map', 4");
    function addPrefix(array, prefix){
    console.log("задание на добавление префикса к каждому элементу массива и вывод его:", array);
    let array1=array.map(num =>prefix + num);
    return array1;
    }
    console.log(addPrefix(masstr, "вкусные "));

    console.log("задание 'ЗАДАЧИ НА map', 5");
    function numbersToStrings(array){
    console.log("задание на преобразование каждого числа массива в строки и вывод его:", array);
    let array1=array.map(num =>num.toString());
    return array1;
    }
    console.log(numbersToStrings(array));