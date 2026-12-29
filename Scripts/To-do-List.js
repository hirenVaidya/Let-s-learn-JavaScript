
const myarray =[ {
    name :'',
    duedate : ''
}]; 

function rendorTolist(){
    let todolistHTML = '';
    
    for (let i = 0; i< myarray.length; i++){
        const todoobject = myarray[i];
       // const name = todoobject.name;
       // const duedate = todoobject.duedate;
        const {name,duedate} = todoobject; //this called deconstruct  
        const html = `
        <p>
            ${name} ${duedate}
            <button onClick = "
            todolistHTML.splice(${i},1);
            rendorTolist();
        ">Delete</button>
        </p>`; //generating html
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

