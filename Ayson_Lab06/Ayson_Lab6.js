let inventory = [
    {id:1, name:"Wireless Mouse", price:25, stock:10},
    {id:2, name:"Keyboard", price:45, stock:0},
    {id:3, name:"Galax Monitor", price:50000, stock:20},
    {id:4, name:"RTX 9090", price:100000, stock:1},
    {id:5, name:"Gaming Speakers", price:12345, stock:123}
];

function renderTable(){
    let tbody = document.getElementById("tableBody");

    tbody.innerHTML="";

    for(let i=0;i < inventory.length; i++){
        let item = inventory[i];
        let stockText;

        if(item.stock == 0){
            stockText = "<span class='out'>Out of Stock</span>";
        } 
        else {
            stockText = item.stock;
        }

        let row = "<tr>" +
        "<td>"+item.id+"</td>" +
        "<td>"+item.name+"</td>" +
        "<td>$"+item.price+"</td>" +
        "<td>"+stockText+"</td>" +
        "</tr>";

        tbody.innerHTML += row;
    }
}

function addProduct(){

    let name = document.getElementById("name").value;
    let price = document.getElementById("price").value;
    let stock = document.getElementById("stock").value;

    let newProduct = {
        id: inventory.length + 1,
        name: name,
        price: price,
        stock: stock
    };

    inventory.push(newProduct);
    renderTable();

    document.getElementById("name").value = "";
    document.getElementById("price").value = "";
    document.getElementById("stock").value = "";
}

renderTable();