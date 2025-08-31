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

  // cari faktor kuadrat

  let bilangan = [];

  let hasilnya = [];

  let maxI = x.sqrt().floor().toNumber();

  let loopLimit = 1000;

  let iter = 0;

  for (let i = new Decimal(1); i.pow(2).lessThanOrEqualTo(x); i = i.plus(1)) {
    if (++iter > loopLimit) {
      console.error("Loop dihentikan: melebihi batas iterasi", loopLimit);
      alert("Besar kali woii", angka);
      break;
    }

    bilangan.push(i.pow(2));
  }

  // cek bagi habis

  for (let dibagi of bilangan) {
    if (x.mod(dibagi).equals(0)) {
      let akarLebih = dibagi.sqrt(); // faktor luar

      let sisaDalam = x.div(dibagi); // faktor dalam

      hasilnya.unshift(akarLebih.toString() + "√" + sisaDalam.toString());
    }
  }

  // tampilkan semua kemungkinan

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
