# CARA MENJALANKAN PROGRAM INI
# - Pastikan Python sudah ter-install.
# - Buka direktori ini di terminal.
# - Jalankan command "python jastip.py".
# - Masukkan data barang sesuai dengan permintaan program.
# - Harga final akan diberikan jika sudah tidak ada barang lain.

# Deklarasi konstanta
KURS = 110
TARIF_BAGASI = 1300
TARIF_JASTIP = 0.2
TARIF_JASTIP_CARI = 0.3

# Deklarasi variabel proses
ada_barang = True
urutan_barang = 1
total_berat = 0
total_biaya_bagasi = 0
total_harga = 0

# Function bantuan untuk mencegah nilai invalid pada input
def input_numerik_positif(pesan):
  try:
    jawaban = int(input(pesan))
    return jawaban
  except:
    print('Input yang dimasukkan harus berupa angka positif!')
    return input_numerik_positif(pesan)

def input_yes_no(pesan):
  jawaban = input(pesan)

  match jawaban:
    case 'yes' | 'y':
      return True
    case 'no' | 'n':
      return False
    case _:
      print('Hanya dapat memasukkan input yes/y/no/n')
      return input_yes_no(pesan)

# Proses
while ada_barang:
  # Input variabel barang
  harga_barang = input_numerik_positif(f'Harga Barang {urutan_barang} (Yen): ')
  berat_barang = input_numerik_positif(f'Berat Barang {urutan_barang} (gram): ')
  jumlah_barang = input_numerik_positif(f'Jumlah Barang {urutan_barang}: ')

  # Mengecek apakah barang bervolume besar
  barang_bervolume_besar = input_yes_no(f'Apakah barang {urutan_barang} bervolume besar? (y/n) ')
  if barang_bervolume_besar:
    berat_barang *= 2

  # Menambahkan berat barang ke total berat
  total_berat += berat_barang * jumlah_barang

  # Menentukan biaya jastip pada barang
  barang_dicarikan = input_yes_no(f'Apakah barang {urutan_barang} dicarikan? (y/n) ')
  biaya_jastip = TARIF_JASTIP_CARI if barang_dicarikan else TARIF_JASTIP

  # Menambahkan harga barang dengan biaya jastip ke total harga
  total_harga += (harga_barang + harga_barang * biaya_jastip) * jumlah_barang

  # Menanyakan apakah ada barang lain yang mau dimasukkan
  ada_barang = input_yes_no('Apakah ada barang lain? (y/n) ')

  # Menaikan urutan barang
  urutan_barang += 1

# Membulatkan total berat jika di bawah 1kg
if total_berat < 1000:
  total_berat = 1000

# Menghitung total biaya bagasi
total_biaya_bagasi = (total_berat / 1000) * TARIF_BAGASI

# Mengembalikan harga final
harga_final = (total_biaya_bagasi + total_harga) * KURS
print(f'Harga Final: Rp{harga_final:,.0f}'.replace(',','.'))
