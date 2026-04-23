let count=0;
let refElem=document.getElementById("ref");
let quantity=10;
function dec(){
    if(count<2){
        return;
    }
    count--;
    refElem.innerText=count;
}
function inc(){
    if(count>quantity-1){
        return;
    }
    count++;
    refElem.innerText=count;
}
function reset(){
    count=0;
    refElem.innerText=count;
}