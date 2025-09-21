function arrayPangkat(baseMax, pangkat, limit) {
  const arr = [];
  for (let i = 1; i <= baseMax; i++) {
    const hasil = i ** pangkat;
    if (hasil <= limit) {
      arr.push(hasil);
    } else {
      break;
    }
  }
  return arr;
}

// --- Hybrid simplifier dengan pembuatan prima otomatis ---
// Catatan: bekerja untuk bilangan dalam range integer JS biasa (<= Number.MAX_SAFE_INTEGER)

function hitung() {
  let hasil = document.getElementById("output");

  let nilai = document.getElementById("akarnya").value;

  // pastikan isinya angka

  let angka = parseFloat(nilai);

  if (isNaN(angka)) {
    hasil.innerText = "Bukan angka!";

    console.error("Bukan angka:", nilai);

    return;
  }

  let x = new Decimal(angka);

  let akar = x.sqrt();

  let akarFloor = akar.floor();

  let sisa = x.minus(akarFloor.pow(2));

  // perfect square → tampil langsung

  if (sisa.equals(0)) {
    hasil.innerText = akarFloor.toString();

    return;
  }
  let bilangan = [];

  let hasilnya = [];

  let maxI = x.sqrt().floor().toNumber();
  // cari faktor kuadrat

let loopLimit = 1000;
let iter = 0;

for (let i = maxI; i >= 1; i--) {
  if (++iter > loopLimit) {
    console.error("Loop dihentikan: melebihi batas iterasi", loopLimit);
    alert("Besar kali woii", angka);
    break;
  }

  hasil.innerHTML = "Cek i =", i;

  let kuadrat = i * i; // pakai number biasa
  if (x.mod(kuadrat).equals(0)) {
    let faktorLuar = i;
    let faktorDalam = x.div(kuadrat);

    if (faktorDalam.equals(1)) {
      hasilnya.push(faktorLuar.toString()); // perfect square
    } else {
      hasilnya.push(faktorLuar.toString() + "√" + faktorDalam.toString());
    }
    break; // langsung berhenti, karena ini faktor kuadrat terbesar
  }
}

// tampilkan hasil
if (hasilnya.length > 0) {
  hasil.innerHTML = hasilnya.join("<br>");
} else {
  hasil.innerText = "Tidak bisa disederhanakan";
}
  // debug log

  console.log(
    "bilangan:",
    bilangan.map((y) => y.toString())
  );

  console.log("hasilnya:", hasilnya);
}
