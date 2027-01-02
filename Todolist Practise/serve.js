const todolist = [{
    todoname : "",
    duedate : ""
}]

function displayarrayvalue(){
    let loophtml = ``;
    for(let i = 1; i < todolist.length; i++){
        const obj1 = todolist[i];
        const name = obj1.todoname;
        const duedate = obj1.duedate;
        const html = `<p>${name} ${duedate} <button onclick ="
        todolist.splice(${i},1);
        displayarrayvalue(); 
        ">Delete</button></p>`
        loophtml = loophtml + html;
    }
    document.querySelector('.js-displayvalue').innerHTML = loophtml;
}
function Addvalueinarray(){
    const todoname = document.querySelector('.js-input-one').value;
    const duedate = document.querySelector('.js-input-two').value;
    todolist.push({todoname : todoname,duedate : duedate});
    document.querySelector('.js-input-one').value = '';    
    document.querySelector('.js-input-two').value = '';
    displayarrayvalue();
}

