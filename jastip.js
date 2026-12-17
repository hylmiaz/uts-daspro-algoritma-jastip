// CARA MENJALANKAN PROGRAM INI
// - Pastikan NodeJS sudah ter-install.
// - Buka direktori ini di terminal.
// - Jalankan command "node jastip.js".
// - Masukkan data barang sesuai dengan permintaan program.
// - Harga final akan diberikan jika sudah tidak ada barang lain.

// Impor dependensi
import * as readline from "node:readline/promises";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Deklarasi konstanta
const KURS = 110;
const TARIF_BAGASI = 1300;
const TARIF_JASTIP = 0.2;
const TARIF_JASTIP_CARI = 0.3;

// Deklarasi variabel proses
let ada_barang = true,
  urutan_barang = 1,
  total_berat = 0,
  total_biaya_bagasi = 0,
  total_harga = 0;

// Deklarasi variabel output
let harga_final;

// Proses
while (ada_barang) {
  // Input variabel barang
  let harga_barang = await input_numerik_positif(
    `Harga Barang ${urutan_barang} (Yen): `,
  );
  let berat_barang = await input_numerik_positif(
    `Berat Barang ${urutan_barang} (gram): `,
  );
  let jumlah_barang = await input_numerik_positif(
    `Jumlah Barang ${urutan_barang}: `,
  );

  // Mengecek apakah barang bervolume besar
  let barang_bervolume_besar = await input_yes_no(
    `Apakah barang ${urutan_barang} bervolume besar? (y/n) `,
  );
  if (barang_bervolume_besar) {
    berat_barang *= 2;
  }

  // Menambahkan berat barang ke total berat
  total_berat += berat_barang * jumlah_barang;

  // Menentukan biaya jastip pada barang
  let barang_dicarikan = await input_yes_no(
    `Apakah barang ${urutan_barang} dicarikan? (y/n) `,
  );
  let biaya_jastip = barang_dicarikan ? TARIF_JASTIP_CARI : TARIF_JASTIP;

  // Menambahkan harga barang dengan biaya jastip ke total harga
  total_harga += (harga_barang + harga_barang * biaya_jastip) * jumlah_barang;

  // Menanyakan apakah ada barang lain yang mau dimasukkan
  ada_barang = await input_yes_no("Apakah ada barang lain? (y/n) ");

  // Menaikan urutan barang
  urutan_barang++;
}

// Membulatkan total berat jika di bawah 1kg
if (total_berat < 1000) {
  total_berat = 1000;
}

// Menghitung total biaya bagasi
total_biaya_bagasi = (total_berat / 1000) * TARIF_BAGASI;

// Mengembalikan harga final
harga_final = (total_biaya_bagasi + total_harga) * KURS;
console.log(`Harga Final: Rp${harga_final.toLocaleString("id-ID")}`);

rl.close();

// Function bantuan untuk mencegah nilai invalid pada input
async function input_numerik_positif(pesan) {
  const jawaban = Number(await rl.question(pesan));

  if (jawaban > 0) {
    return jawaban;
  } else {
    console.log("Input yang dimasukkan harus berupa angka positif!");
    return await input_numerik_positif(pesan);
  }
}

async function input_yes_no(pesan) {
  const jawaban = (await rl.question(pesan)).toLowerCase();

  switch (jawaban) {
    case "yes":
    case "y":
      return true;
    case "no":
    case "n":
      return false;
    default:
      console.log("Hanya dapat memasukkan input yes/y/no/n");
      return await input_yes_no(pesan);
  }
}
