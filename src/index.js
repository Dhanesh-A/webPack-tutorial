import ExampleButton from "./Components/ExampleButton.js";
import Heading from "./Components/Heading.js";
import displayHelloWorld from "./helloWorld.js";
import addImage from "./image.js";

displayHelloWorld();
addImage();

const exampleButton = new ExampleButton();
exampleButton.render()

const heading = new Heading();
heading.render();

//ES6 to Es5
const multiple  = (a,b) =>{
    let c = a*b;
    console.log(`Multiplication of ${a} and ${b} is equal to : ${c}`)
}

multiple(3,2)

const ten = 10