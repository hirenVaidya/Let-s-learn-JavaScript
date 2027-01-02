
const myarray =[ {
    name :'Hiren',
    duedate : '02/02/2024'
},
{
    name :'Neha',
    duedate : '02/03/2024'  
}]; 

function rendorTolist(){
    let todolistHTML = '';
    
    for (let i = 0; i< myarray.length; i++){
        const todoobject = myarray[i];
       // const name = todoobject.name;
       // const duedate = todoobject.duedate;
        const {name,duedate} = todoobject; //this called deconstruct  
        const html = `<div>${name} </div>
        <div> ${duedate} </div>
        <button onclick = "
        myarray.splice(${i},1);
        rendorTolist();
        " class = "css-delete-button">Delete</button>
        `; //generating html
        todolistHTML += html;
    }
    document.querySelector('.js-todolist').innerHTML = todolistHTML;
}

function Addingtodolist(){
    const name = document.querySelector('.js-name-input').value;
    const duedate = document.querySelector('.js-due-date-input').value;
    myarray.push({name : name, duedate : duedate});
    document.querySelector('.js-name-input').value  = '';
    document.querySelector('.js-due-date-input').value = '';
    rendorTolist();
}

