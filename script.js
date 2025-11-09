let keranjang = [];

function addToKeranjang(id, nama, harga, gambar) {
    let terisi = false

    for (let i = 0; i < keranjang.length; i++) {
        if (keranjang[i].id == id) {
            keranjang[i].jumlah++;
            terisi = true;
            break;
        }
    }

    if(terisi) {
        Swal.fire({
            icon: "info",
            title: "Menu sudah ada.",
            text: "Menu yang dipilih sudah dimasukkan dalam keranjang!",
            confirmButtonText: "OK",
            confirmButtonColor: "#f28695"
        });
    } else {
        keranjang.push({
            id: id,
            nama: nama,
            harga: harga,
            gambar: gambar,
            jumlah: 1
        });
        Swal.fire({
            icon: "success",
            title: "Berhasil!",
            text: "Menu berhasil ditambahkan ke keranjang",
            timer: 1500,
            showConfirmButton: false
        });
    }

    tampilkanKeranjang();
}

function filterKategori(kategori, clickedButton) {
    const buttons = document.querySelectorAll('.btn-filter');
    const menuItems = document.querySelectorAll('.menu-item')

    buttons.forEach(btn => btn.classList.remove('active'));
    if(clickedButton) {
        clickedButton.classList.add('active');
    }

    menuItems.forEach(produk => {
        const menuKategori = produk.dataset.category;

        if (kategori === 'all') {
            produk.style.display = 'block';
        } else {
            if (menuKategori === kategori) {
                produk.style.display = 'block';
            } else {
                produk.style.display = 'none'
            }
        }
    });
}

function hapusMenu(id) {
    Swal.fire({
        title: "Apakah kamu yakin?",
        text: "Apakah kamu yakin akan menghapus menu ini?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#f28695",
        cancelButtonColor: "#f1cca6",
        confirmButtonText: "Hapus",
        cancelButtonText: "Batal"
    }).then((result) => {
        if (result.isConfirmed) {
            for (let i = 0; i < keranjang.length; i++) {
                if (keranjang[i].id == id) {
                    keranjang.splice(i, 1);
                    break
                }
            }

            tampilkanKeranjang();

            Swal.fire({
                icon: "succes",
                title: "Dihapus!",
                text: "Menu berhasil dihapus dari keranjang",
                timer: 1500,
                showConfirmButton: false
            });
        }
    });
}

function tampilkanKeranjang() {
    const daftarKeranjang = document.getElementById('daftar-keranjang');
    const keranjangKosong = document.getElementById('keranjang-kosong');
    const keranjangTerisi = document.getElementById('keranjang-terisi');
    const badgeKeranjang = document.getElementById('badge-keranjang');

    badgeKeranjang.textContent = keranjang.length;

    if (keranjang.length == 0) {
        keranjangKosong.style.display = 'block';
        keranjangTerisi.style.display = 'none';
        return;
    }

    keranjangKosong.style.display = 'none';
    keranjangTerisi.style.display = 'block';

    let html = '';
    let total = 0;

    for (let i = 0; i < keranjang.length; i++) {
        let produk = keranjang[i];
        let subtotal = produk.harga * produk.jumlah;
        total += subtotal;

        html += `
            <div class="card cart-card mb-3">
                <div class="card-body">
                <div class="row align-items-center">
                    <div class="col-md-3 col-sm-4 mb-3 mb-md-0">
                        <img src="${produk.gambar}" class="img-fluid rounded" alt="${produk.nama}">
                    </div>
                    <div class="col-md-5 col-sm-8 mb-3 mb-md-0">
                        <h5>${produk.nama}</h5>
                        <p class="text-muted mb-0">Rp ${formatRupiah(produk.harga)}</p>
                    </div>
                    <div class="col-md-4 text-md-end">
                        <p class="fw-bold mb-3 fs-5" style="color: #f28695;">Rp ${formatRupiah(subtotal)}</p>
                        <button onclick="hapusMenu(${produk.id})" class="btn btn-danger btn-sm">
                            Batalkan
                        </button>
                    </div>
                </div>
            </div>
        </div>           
    `;
}

    daftarKeranjang.innerHTML = html;

    document.getElementById('subtotal').textContent = 'Rp ' + formatRupiah(total);
    document.getElementById('total').textContent ='Rp ' + formatRupiah(total);
}

function formatRupiah(angka) {
    return angka.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function checkout() {
    if (keranjang.length == 0) {
        Swal.fire({
            icon: "warning",
            title: "Keranjang kosong",
            text: "Silakan tambahkan menu terlebih dahulu",
            confirmButtonColor: "#f28695"
        });
        return;
    }

    Swal.fire({
        icon: "succes",
        title: "Berhasil dipesan!",
        text: "Terima kasih sudah memesan di Rona Senja!",
        confirmButtonText: "OK",
        confirmButtonColor: "#f28695"
    }).then(() => {
        keranjang = [];
        tampilkanKeranjang();
    });
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const addButtons = document.querySelectorAll('.addToKeranjang');
    addButtons.forEach(button => {
        button.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            const nama = this.getAttribute('data-menu');
            const harga = parseInt(this.getAttribute('data-harga'));
            const gambar = this.getAttribute('data-gambar');
            
            addToKeranjang(id, nama, harga, gambar);
        });
    });
    
    filterKategori('all');
});