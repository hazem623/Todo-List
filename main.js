let h1 = document.querySelector("#welcome");
let form = document.querySelector("#form");
let inp = document.querySelector(".inp");
let but = document.querySelector(".but");
let div = document.querySelector(".con");
let clearALL = document.querySelector(".clear");
let ul = document.createElement("ul");
let addArray = [];
let user = {
theName: "Hazem"
};
div.appendChild(ul)
h1.textContent = `Welcome ${user.theName} 👋`;
function stopEvent() {
form.addEventListener("submit", function(el){
el.preventDefault()
}) 
}
stopEvent()
if (localStorage.getItem("add")) {
addArray = JSON.parse(localStorage.getItem("add"));
addArray.forEach(function (el) {
let li = document.createElement("li");
let butClear = document.createElement("button");
li.textContent = el;
butClear.className = "butClear";
butClear.textContent = "Clear";
li.appendChild(butClear);
ul.appendChild(li);
});
}
but.addEventListener("click", function(ele){
value = inp.value.trim()
inp.value = ""
if (value.length < 1) return;
let li = document.createElement("li");
let butClear = document.createElement("button");
li.textContent = value;
butClear.classList = "butClear"
butClear.textContent = "Clear"
li.appendChild(butClear)
ul.appendChild(li)
// clear li 
butClear.addEventListener("click", function(clear) {
li.innerHTML = "عمل جيد جدا احسنت "
li.style.color = "#0b0378";
li.style.width = "100%";
li.style.margin = "auto"; 
li.style.textAlign = "center";
li.style.fontSize = "32px";
li.style.animation = "fadeIn 0.6s ease-in";
li.style.textShadow = "2px 2px 4px rgba(0, 0, 0, 0.3)";
li.style.boxShadow = "0 4px 6px rgba(33, 108, 174, 0.2)";
li.style.padding = "20px";
li.style.borderRadius = "8px";
li.style.fontWeight = "bold"; 
})
console.log(li !== true)
// add to array 
addArray.push(value);
// setup localStorage
localStorage.setItem("add", JSON.stringify(addArray));
})

// Clear ALL
clearALL.addEventListener("click", function (re) {
ul.innerHTML = "";
addArray = [];
localStorage.removeItem("add") 
})