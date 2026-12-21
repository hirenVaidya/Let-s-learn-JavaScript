const myarray =[];
function Addingtodolist(){
    myarray.push(document.querySelector('.js-name-input').value);
    console.log(myarray);
    document.querySelector('.js-name-input').value  = '';
}