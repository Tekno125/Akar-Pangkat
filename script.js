const PrimeStore = {
  primes: [2],
  maxLimit: 2,
  ensureUpTo(limit) {
    limit = Math.max(2, Math.floor(limit));
    if (limit <= this.maxLimit) return;
    for (let n = this.maxLimit + 1; n <= limit; n++) {
      let isPrime = true;
      const batas = Math.floor(Math.sqrt(n));
      for (const p of this.primes) {
        if (p > batas) break;
        if (n % p === 0) { isPrime = false; break; }
      }
      if (isPrime) this.primes.push(n);
    }
    this.maxLimit = limit;
  }
};

function simplifyHybridWithPrimes(n) {
  if (!Number.isFinite(n) || !Number.isInteger(n)) {
    throw new Error("Masukkan bilangan bulat biasa, bukan pecahan atau Infinity.");
  }
  if (n <= 0 || n > Number.MAX_SAFE_INTEGER) {
    throw new Error("Masukkan bilangan bulat positif yang aman (<= Number.MAX_SAFE_INTEGER).");
  }
  let sisa = n;
  let k = 1;
  const langkah = [];
  PrimeStore.ensureUpTo(Math.floor(Math.sqrt(sisa)));
  for (let idx = 0; idx < PrimeStore.primes.length; idx++) {
    const p = PrimeStore.primes[idx];
    if (p * p > sisa) break;
    while (sisa % (p * p) === 0) {
      k *= p;
      sisa = Math.floor(sisa / (p * p));
      langkah.push(`${k}√${sisa}`);
    }
  }
  let batas = Math.floor(Math.sqrt(sisa));
  for (let i = batas; i >= 2; i--) {
    while (sisa % (i * i) === 0) {
      k *= i;
      sisa = Math.floor(sisa / (i * i));
      langkah.push(`${k}√${sisa}`);
      batas = Math.floor(Math.sqrt(sisa));
    }
    if (batas < 2) break;
  }
  const hasil = (sisa === 1) ? `${k}` : (k === 1 ? `√${sisa}` : `${k}√${sisa}`);
  return { n, hasil, langkah };
}

function hitung() {
  let hasil = document.getElementById("output");
  let nilai = document.getElementById("akarnya").value;
  let angka = parseFloat(nilai);

  if (isNaN(angka) || !Number.isInteger(angka) || angka <= 0) {
    hasil.innerText = "Masukkan bilangan bulat positif!";
    return;
  }

  try {
    const { hasil: hasilAkar, langkah } = simplifyHybridWithPrimes(angka);
    let html = `<b>Penyederhanaan √${angka}:</b><br>`;
    if (langkah.length > 0) {
      langkah.forEach((l, i) => {
        html += `Langkah ${i + 1}: ${l}<br>`;
      });
    } else {
      html += "(tidak ada faktor kuadrat kecil yang dikeluarkan)<br>";
    }
    html += `<b>Hasil akhir: ${hasilAkar}</b>`;
    hasil.innerHTML = html;
  } catch (e) {
    hasil.innerText = e.message;
  }
}
