// //ANUJ
// let ol = document.querySelector("ol");
// let inp = document.querySelector("input");
// let btn = document.querySelector("button");


// btn.addEventListener("click", function(){
//     let item = document.createElement("li");
//     item.innerText = inp.value;

//     let delBtn = document.createElement("button");
//     delBtn.innerText = "Delete";
//     // delBtn, this.classList.add("delete");
//     delBtn.classList.add("delete");

//     ol.appendChild(item);
//     item.appendChild(delBtn);

//     inp.value = " ";

    
// });


// ol.addEventListener("click",function(event){
//     if(event.target.nodeName == "BUTTON"){
//         let listItem = event.target.parentElement;
//         listItem.remove();
//     }
// });


let inp = document.querySelector("input");
let btn = document.querySelector("button");
let ol = document.querySelector("ol");

// Add Task
btn.addEventListener("click", function(){

    if(inp.value.trim() === ""){
        alert("Please Enter Task");
        return;
    }

    let item = document.createElement("li");
    item.innerText = inp.value;

    let delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    delBtn.classList.add("delete");

    ol.appendChild(item);
    item.appendChild(delBtn);

    inp.value = "";
});

// Enter Key Support
inp.addEventListener("keydown", function(event){

    if(event.key === "Enter"){
        btn.click();
    }

});

// Delete Task
ol.addEventListener("click", function(event){

    if(event.target.nodeName == "BUTTON"){
        let listItem = event.target.parentElement;
        listItem.remove();
    }

});