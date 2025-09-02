const input =document.getElementById('input');
const tasks =document.getElementById('tasks');

function addtask(){
    if(input.value==''){
        alert("you must write something");
    }
    else{
    const go=document.createElement('li');
    go.innerHTML=input.value;
    tasks.appendChild(go);
    let span = document.createElement('span')
    span.innerHTML="\u00d7";
    go.appendChild(span);
    
}
    input.value='';
    saveData()
    
}
tasks.addEventListener('click',function(e){
    if(e.target.tagName=="LI"){
        e.target.classList.toggle('checked')
        saveData()
    }
    else if(e.target.tagName=='SPAN'){
        e.target.parentElement.remove();
        saveData()
    }
},false)

function saveData(){
    localStorage.setItem("data",tasks.innerHTML)

}
function showData(){
    tasks.innerHTML=localStorage.getItem("data")
}
showData()