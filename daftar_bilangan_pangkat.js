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

const PrimeStore = {
  primes: [2],
  maxLimit: 2,

  // buat sieve sampai 'limit' (inclusive). Jika sudah pernah dibuat sampai limit >= requested, tidak ulang.
  ensureUpTo(limit) {
    limit = Math.max(2, Math.floor(limit));
    if (limit <= this.maxLimit) return;

    // Sieve of Eratosthenes (sederhana) — buat fresh sampai limit
    const isPrime = new Uint8Array(limit + 1);
    isPrime.fill(1);
    isPrime[0] = isPrime[1] = 0;
    for (let p = 2; p * p <= limit; p++) {
      if (isPrime[p]) {
        for (let q = p * p; q <= limit; q += p) isPrime[q] = 0;
      }
    }

    const newPrimes = [];
    for (let i = 2; i <= limit; i++) if (isPrime[i]) newPrimes.push(i);

    this.primes = newPrimes;
    this.maxLimit = limit;
  }
};

function simplifyHybridWithPrimes(n) {
  if (!Number.isSafeInteger(n) || n <= 0) {
    throw new Error("Masukkan bilangan bulat positif yang aman (<= Number.MAX_SAFE_INTEGER).");
  }

  let sisa = n;
  let k = 1;                // faktor yang sudah keluar
  const langkah = [];       // catat langkah untuk ditampilkan

  // 1) Pastikan kita punya prima sampai sqrt(n)
  PrimeStore.ensureUpTo(Math.floor(Math.sqrt(sisa)));

  // 2) Keluarkan p^2 sebanyak mungkin untuk setiap prima p kecil
  for (let idx = 0; idx < PrimeStore.primes.length; idx++) {
    const p = PrimeStore.primes[idx];
    if (p * p > sisa) break;

    while (sisa % (p * p) === 0) {
      k *= p;
      sisa = Math.floor(sisa / (p * p));
      langkah.push(`${k}√${sisa}`);
      // Setelah membagi, sisa mengecil -> batas akar berubah.
    }
  }

  // 3) Jika masih ada sisa > 1, cek apakah sisa punya kuadrat besar (misalnya sisa = a*b^2)
  //    Kita cek dari floor(sqrt(sisa)) turun ke 2. Karena sisa kini lebih kecil, ini cepat.
  let batas = Math.floor(Math.sqrt(sisa));
  for (let i = batas; i >= 2; i--) {
    while (sisa % (i * i) === 0) {
      k *= i;
      sisa = Math.floor(sisa / (i * i));
      langkah.push(`${k}√${sisa}`);
      // update batas setelah perubahan
      batas = Math.floor(Math.sqrt(sisa));
    }
    if (batas < 2) break;
  }

  const hasil = (sisa === 1) ? `${k}` : (k === 1 ? `√${sisa}` : `${k}√${sisa}`);
  return { n, hasil, langkah };
}

// --- Contoh pemakaian ---

console.log(simplifyHybridWithPrimes(1000000000000000));
