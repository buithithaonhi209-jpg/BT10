animals = [
    { ten: "én", anh: "img/en/en_2.jpg", thuvien: ["img/en/en_1.webp", "img/en/en_2.jpg", "img/en/en_3.webp"
    ] },
    { ten: "Gà con", anh: "img/gacon/gacon_2.webp", thuvien: ["img/gacon/gacon_1.jpg", "img/gacon/gacon_2.webp", "img/gacon/gacon_3.jpg"
    ] },
    { ten: "Gấu trúc", anh: "img/gautruc/gautruc_2.jpg", thuvien: ["img/gautruc/gautruc_1.webp", "img/gautruc/gautruc_2.jpg", "img/gautruc/gautruc_3.jpg",
        "img/gautruc/gautruc_4.webp"
    ] },
    { ten: "Hải cẩu", anh: "img/haicau/haicau_2.jpg", thuvien: ["img/haicau/haicau_1.jpg", "img/haicau/haicau_2.jpg", "img/gautruc/gautruc_3.jpg",
        "img/haicau/haicau_4.jpg"
    ] },
    { ten: "Kolala", anh: "img/kolala/kolala_2.jpg", thuvien: ["img/kolala/kolala_1.jpg", "img/kolala/kolala_2.jpg", "img/kolala/kolala_3.jpg"
    ] }
];

const danhSachDiv = document.getElementById('danhsach');
const thuVienDiv = document.getElementById('thuvienanh');

function hienThiDanhSach() {
    animals.forEach(animal => {
        const card = document.createElement('div');
        card.className = 'animal-card';
        card.innerHTML = `
            <img src="${animal.anh}" alt="${animal.ten}">
            <h3>${animal.ten}</h3>
        `;
        
        card.onclick = () => hienThiThuVien(animal.thuvien);
        
        danhSachDiv.appendChild(card);
    });
}
function hienThiThuVien(danhSachAnh) {
    thuVienDiv.innerHTML = "";
    
    danhSachAnh.forEach(duongDan => {
        const img = document.createElement('img');
        img.src = duongDan;
        img.className = 'gallery-item';
        thuVienDiv.appendChild(img);
    });
}

hienThiDanhSach();