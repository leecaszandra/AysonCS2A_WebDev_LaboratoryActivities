let InventorySystem = {
    inventory: [
        {id:1, name:"Wireless Mouse", price:25, stock:10},
        {id:2, name:"Keyboard", price:45, stock:0},
        {id:3, name:"Galax Monitor", price:50000, stock:20},
        {id:4, name:"RTX 9090", price:100000, stock:1},
        {id:5, name:"Gaming Speakers", price:12345, stock:123}
    ],

    renderTable: function() {
        let tbody = document.getElementById("tableBody");
        tbody.innerHTML = "";
        
        for(let i = 0; i < this.inventory.length; i++) {
            let item = this.inventory[i];
            let stockText = item.stock;
            
            if(item.stock == 0) {
                stockText = "<span class='out'>Out of Stock</span>";
            }
            
            let row = "<tr>" +
                "<td>" + item.id + "</td>" +
                "<td>" + item.name + "</td>" +
                "<td>$" + item.price + "</td>" +
                "<td>" + stockText + "</td>" +
                "</tr>";
            
            tbody.innerHTML += row;
        }
    },

    addProduct: function() {
        let newProduct = {
            id: this.inventory.length + 1,
            name: document.getElementById("name").value,
            price: parseFloat(document.getElementById("price").value),
            stock: parseInt(document.getElementById("stock").value)
        };
        
        this.inventory.push(newProduct);
        this.renderTable();
        
        document.getElementById("name").value = "";
        document.getElementById("price").value = "";
        document.getElementById("stock").value = "";
    }
};

InventorySystem.renderTable();

function addProduct() {
    InventorySystem.addProduct();
}