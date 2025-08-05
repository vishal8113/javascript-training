import { display } from "./Lib.js";
import { add,square,testTDZ } from "./Utility.js";

// call function display() of lib.js module
display("Hello World from JS Modules");

const num1 = 10;
const num2 = 30

// call func from utility.js
const res = add(num1, num2);

const OutputDiv = document.getElementById('output');
OutputDiv.innerHTML=`Addition : ${res} <br> Square of 200 is :${square(200)}`;

testTDZ();

