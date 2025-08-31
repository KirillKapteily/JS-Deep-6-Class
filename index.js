// const greeteng = require('./something');
// import {helloMessagee, name} from './something.js';
// console.log(helloMessagee());
// console.log(name());
import hero from 'bundle-text:/sechtml.html'
function insertHtmlFragment(targetId, htmlContent) {
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
        targetElement.innerHTML = htmlContent;
    } else {
        console.warn(`Елемент з ID "${targetId}" не знайдено.`);
    }
}


document.addEventListener('DOMContentLoaded', () => {
    insertHtmlFragment('main', hero);
   
});