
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
        const {name,duedate } = todoobject; //this called deconstruct in 

        const html = `
        <p>
            ${name} ${duedate}
            <button onClick = "
            todolistHTML.splice(${i},1);
        ">Delete</button>
        </p>`; //generating html
        todolistHTML += html;
    }
    document.querySelector('.js-todolist').innerHTML = todolistHTML;
}

function Addingtodolist(){
    myarray.push(document.querySelector('.js-name-input').value);
    console.log(myarray);
    document.querySelector('.js-name-input').value  = '';
    rendorTolist();
}

