// ------------------------------------------------------
// INITIAL PRODUCT LIST
// ------------------------------------------------------
let products = [
    { name: "Latte", price: 1500, category: "Coffee" },
    { name: "Croissant", price: 1200, category: "Pastry" },
    { name: "Green Tea", price: 900, category: "Tea" }
];

// ------------------------------------------------------
// RENDER TABLE
// ------------------------------------------------------
function loadTable() {
    const tableBody = $("#tableBody");
    tableBody.empty();

    products.forEach((item, index) => {
        let row = `
            <tr data-index="${index}">
                <td>${item.name}</td>
                <td>${item.price}</td>
                <td>${item.category}</td>
                <td>
                    <button class="btn btn-sm btn-primary edit-btn" data-index="${index}">Edit</button>
                    <button class="btn btn-sm btn-danger delete-btn" data-index="${index}">Delete</button>
                </td>
            </tr>
        `;
        tableBody.append(row);
    });
}

// ------------------------------------------------------
// DOCUMENT READY
// ------------------------------------------------------
$(document).ready(function () {

    loadTable(); // initial load

    // --------------------------------------------------
    // ADD PRODUCT
    // --------------------------------------------------
    $("#saveAdd").on("click", function () {
        let name = $("#addName").val().trim();
        let price = $("#addPrice").val().trim();
        let category = $("#addCategory").val().trim();

        if (name === "" || price === "" || category === "") {
            alert("Please fill out all fields!");
            return;
        }

        products.push({ name, price, category });

        $("#addModal").modal("hide");

        // Clear fields
        $("#addName").val("");
        $("#addPrice").val("");
        $("#addCategory").val("");

        loadTable();

        // Animation
        $("#tableBody tr:last").hide().slideDown();
    });

    // --------------------------------------------------
    // DELETE PRODUCT
    // --------------------------------------------------
    $(document).on("click", ".delete-btn", function () {
        let index = $(this).data("index");

        // Fade out row, then remove
        $(`tr[data-index="${index}"]`).fadeOut(300, function () {
            products.splice(index, 1);
            loadTable();
        });
    });

    // --------------------------------------------------
    // EDIT PRODUCT — OPEN MODAL
    // --------------------------------------------------
    $(document).on("click", ".edit-btn", function () {
        let index = $(this).data("index");
        let product = products[index];

        $("#editName").val(product.name);
        $("#editPrice").val(product.price);
        $("#editCategory").val(product.category);

        $("#editIndex").val(index);

        $("#editModal").modal("show");
    });

    // --------------------------------------------------
    // SAVE EDITED PRODUCT
    // --------------------------------------------------
    $("#saveEdit").on("click", function () {
        let index = $("#editIndex").val();
        let name = $("#editName").val().trim();
        let price = $("#editPrice").val().trim();
        let category = $("#editCategory").val().trim();

        if (name === "" || price === "" || category === "") {
            alert("All fields must be filled!");
            return;
        }

        products[index] = { name, price, category };

        $("#editModal").modal("hide");
        loadTable();
    });

    // --------------------------------------------------
    // SEARCH TABLE
    // --------------------------------------------------
    $("#searchTable").on("input", function () {
        let value = $(this).val().toLowerCase();

        $("#tableBody tr").filter(function () {
            $(this).toggle($(this).text().toLowerCase().includes(value));
        });
    });

});
