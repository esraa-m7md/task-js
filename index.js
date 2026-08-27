const products = ['iphone11', 'iphone12', 'iphone17'];
 const prices = [400,500,700];
 const stockQty = [10,15,30];

const showProducts = () => {
    console.clear();
    products.forEach( (el , index) =>{
        console.log(index+1  + "- " + el +" => " + prices[index] +  "$"+" => "  +stockQty [index] + " pieces" )
    });
   
}

const addProduct = () => {
    let phoneName = prompt('Enter product name');
    let phonePrice = +prompt ('Enter phone price');
    let stock = +prompt('Enter qantity of stock');
    products.push(phoneName);
     prices.push(phonePrice);
     stockQty.push(stock);

    showProducts();
}

const editPhoneName = () => {
    let phoneIndex = +prompt('Enter phone index') -1;
    let newName = prompt('Enter new phone name');
    products[phoneIndex] = newName;
    showProducts();
}

const editPhonePrice = () => {
    let phoneIndex = +prompt('Enter phone index') -1;
    let newPrice = prompt('Enter new phone name');
    prices[phoneIndex] = newPrice;
    showProducts();
}

const editQuantity = () =>{
     let phoneIndex = +prompt('Enter phone index') -1;
    let newQuantity = +prompt('Enter new phone quantity');
    stockQty[phoneIndex] = newQuantity;
    showProducts();

}
const deletePhone = () =>{
     let phoneIndex = +prompt('Enter phone index') -1;
    products.splice(phoneIndex ,1)
    showProducts();
}

