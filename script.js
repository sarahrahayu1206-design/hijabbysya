// ================================
// DATA PRODUK
// ================================

const products = [
    {
        id: 1,
        name: "Hijab Viscose",
        price: 35000,
        image: "img/produk1.jpeg"
    },
    {
        id: 2,
        name: "Hijab Segitiga Instan Rayon",
        price: 40000,
        image: "img/produk2.jpeg"
    },
    {
        id: 3,
        name: "Hijab Segitiga Ceruty Baby Doll",
        price: 45000,
        image: "img/produk3.jpeg"
    }
];


// ================================
// TAMBAH KE KERANJANG
// ================================

function addToCart(id) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const product = products.find(item => item.id === id);

    if (!product) return;

    cart.push({
        ...product,
        quantity: 1
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(product.name + " berhasil ditambahkan ke keranjang!");

    updateCartCount();
}


// ================================
// JUMLAH KERANJANG
// ================================

function updateCartCount() {

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const cartCount = document.getElementById("cart-count");

    if (cartCount) {

        const totalQuantity = cart.reduce(
            (total, product) => total + (product.quantity || 1),
            0
        );

        cartCount.textContent = totalQuantity;
    }
}


// ================================
// TAMPILKAN KERANJANG
// ================================

function displayCart() {

    const cartList = document.getElementById("cart-list");
    const cartTotal = document.getElementById("cart-total");

    if (!cartList || !cartTotal) return;

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    cartList.innerHTML = "";

    if (cart.length === 0) {

        cartList.innerHTML = `
            <p class="empty-cart">
                Keranjang kamu masih kosong 🛒
            </p>
        `;

        cartTotal.textContent = "Rp0";
        return;
    }

    let total = 0;

    cart.forEach((product, index) => {

        const quantity = product.quantity || 1;

        const subtotal = product.price * quantity;

        total += subtotal;

        cartList.innerHTML += `
            <div class="cart-item">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                >

                <div class="cart-item-info">

                    <h3>${product.name}</h3>

                    <p>
                        Rp ${product.price.toLocaleString("id-ID")}
                    </p>

                    <div class="quantity-control">

                        <button onclick="decreaseQuantity(${index})">
                            −
                        </button>

                        <span>${quantity}</span>

                        <button onclick="increaseQuantity(${index})">
                            +
                        </button>

                    </div>

                    <p>
                        Subtotal:
                        <strong>
                            Rp ${subtotal.toLocaleString("id-ID")}
                        </strong>
                    </p>

                    <button onclick="removeFromCart(${index})">
                        Hapus
                    </button>

                </div>

            </div>
        `;
    });

    cartTotal.textContent =
        "Rp " + total.toLocaleString("id-ID");
}


// ================================
// TAMBAH JUMLAH
// ================================

function increaseQuantity(index) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart[index].quantity =
        (cart[index].quantity || 1) + 1;

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
    updateCartCount();
}


// ================================
// KURANGI JUMLAH
// ================================

function decreaseQuantity(index) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart[index].quantity =
        cart[index].quantity || 1;

    if (cart[index].quantity > 1) {

        cart[index].quantity--;

    } else {

        cart.splice(index, 1);
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
    updateCartCount();
}


// ================================
// HAPUS PRODUK
// ================================

function removeFromCart(index) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
    updateCartCount();
}


// ================================
// BUKA CHECKOUT
// ================================

function openCheckout() {

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {

        alert("Keranjang masih kosong!");

        return;
    }

    const total = cart.reduce((sum, product) => {

        return sum +
            (product.price * (product.quantity || 1));

    }, 0);

    localStorage.setItem(
        "checkoutData",
        JSON.stringify({
            total: total
        })
    );

    window.location.href = "checkout.html";
}


// ================================
// TAMPILKAN TOTAL CHECKOUT
// ================================

function displayCheckoutTotal() {

    const checkoutTotal =
        document.getElementById("checkout-total");

    if (!checkoutTotal) return;

    const cart =
        JSON.parse(localStorage.getItem("cart")) || [];

    const total = cart.reduce((sum, product) => {

        return sum +
            (product.price * (product.quantity || 1));

    }, 0);

    checkoutTotal.textContent =
        "Rp " + total.toLocaleString("id-ID");
}


// ================================
// PROSES PESANAN KE WHATSAPP
// ================================

function setupCheckoutForm() {

    const checkoutForm =
        document.getElementById("checkout-form");

    if (!checkoutForm) return;

    checkoutForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const nama =
            document.getElementById("nama").value;

        const whatsapp =
            document.getElementById("whatsapp").value;

        const alamat =
            document.getElementById("alamat").value;

        const pembayaran =
            document.getElementById("pembayaran").value;

        const cart =
            JSON.parse(localStorage.getItem("cart")) || [];

        if (cart.length === 0) {

            alert("Keranjang kamu masih kosong!");

            return;
        }

        let total = 0;
        let daftarProduk = "";

        cart.forEach((product, index) => {

            const quantity = product.quantity || 1;

            const subtotal =
                product.price * quantity;

            total += subtotal;

            daftarProduk +=
                (index + 1) + ". " +
                product.name +
                " x" + quantity +
                " = Rp" +
                subtotal.toLocaleString("id-ID") +
                "\n";
        });


        // =================================
        // GANTI NOMOR INI DENGAN NOMOR TOKO
        // =================================

        const nomorToko = "6285861894961";


        const pesan =
            "Halo Hijab by Sya 👋🤎\n\n" +

            "Saya ingin melakukan pemesanan:\n\n" +

            "Nama: " + nama + "\n" +
            "No. WhatsApp: " + whatsapp + "\n" +
            "Alamat: " + alamat + "\n" +
            "Pembayaran: " + pembayaran + "\n\n" +

            "DAFTAR PESANAN:\n" +
            daftarProduk + "\n" +

            "TOTAL: Rp" +
            total.toLocaleString("id-ID") +

            "\n\nTerima kasih 🤎";


        const url =
            "https://wa.me/" +
            nomorToko +
            "?text=" +
            encodeURIComponent(pesan);


        window.open(url, "_blank");


        // Kosongkan keranjang
        localStorage.removeItem("cart");

    });
}

// ================================
// TAMPILKAN PRODUK DI HOME
// ================================

function displayProducts() {

    const productList =
        document.getElementById("product-list");

    if (!productList) return;

    productList.innerHTML = "";

    products.forEach(product => {

        productList.innerHTML += `
            <div class="product-card">

                <div class="product-image">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                    >

                </div>

                <div class="product-info">

                    <p class="category">
                        Hijab
                    </p>

                    <h3>
                        ${product.name}
                    </h3>

                    <strong>
                        Rp ${product.price.toLocaleString("id-ID")}
                    </strong>

                    <button
                        onclick="addToCart(${product.id})">
                        + Keranjang
                    </button>

                </div>

            </div>
        `;

    });
}
// ================================
// JALANKAN SAAT HALAMAN DIBUKA
// ================================

document.addEventListener("DOMContentLoaded", function () {

    updateCartCount();

    displayCart();

    displayCheckoutTotal();

    setupCheckoutForm();

    displayProducts();

});