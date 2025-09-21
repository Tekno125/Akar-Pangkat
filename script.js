let akarnya = document.getElementById("akarnya");

akarnya.addEventListener('input', function() {
  if (this.value.length > this.maxLength) {
    this.value = this.value.slice(0, this.maxLength);
  }
});

function hitung() {
  let hasil = document.getElementById("output");
  let nilai = akarnya.value;
  let angka = parseInt(nilai);
  if (isNaN(angka) || angka <= 0) {
    hasil.innerHTML = `<div class="output-card">Masukkan bilangan bulat positif!</div>`;
    return;
  }
  try {
    const { hasil: hasilAkar, langkah } = simplifyHybridWithPrimes(angka);
    let html = `<div class="output-card">`;
    html += `<div><b>Penyederhanaan √${angka}:</b></div>`;
    if (langkah.length > 0) {
      html += `<ul>`;
      langkah.forEach((l, i) => {
        html += `<li>Langkah ${i+1}: <span style="color:#1656b6">${l}</span></li>`;
      });
      html += `</ul>`;
    } else {
      html += `<div>(tidak ada faktor kuadrat kecil yang dikeluarkan)</div>`;
    }
    html += `<div class="final-result"><span class="icon">✅</span> ${hasilAkar}</div>`;
    html += `</div>`;
    hasil.innerHTML = html;
  } catch (e) {
    hasil.innerHTML = `<div class="output-card">${e.message}</div>`;
  }
}

function resetOutput() {
      document.getElementById("akarnya").value = "";
      document.getElementById("output").innerHTML = "";
}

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
    alert("Masukkan nilai dengan benar");
    throw new Error("Masukkan bilangan bulat biasa dan positif, bukan pecahan atau Infinity.");
  }
  if (n <= 0 || n > Number.MAX_SAFE_INTEGER) {
    alert("Nilai terlalu besar!");
    throw new Error("Input melewati batas!");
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
