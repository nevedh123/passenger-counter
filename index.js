// let count = 0;
// function increment() {
//     count++
//     document.getElementById("count-el").innerText = count   : this is true 
//     console.log(count)
// }


let countEl = document.getElementById("count-el")
let saveEl = document.getElementById("save-el")

console.log(countEl)
let count = 0
function increment()
{
    count ++
    countEl.innerText = count
    
}

function save() {
    let countStr = count + " - "
    saveEl.textContent += countStr      //textContent is used here check the notebook for reason. innerText vs textContent
    console.log(count)
    countEl.textContent = 0
    count = 0
}

