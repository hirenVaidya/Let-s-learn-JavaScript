
const myarray =[];

function rendorTolist(){
    let todolistHTML = '';
    
    for (let i = 0; i< myarray.length; i++){
        const todo = myarray[i];
        const html = `<p>${todo}</p>`; //generating html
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

