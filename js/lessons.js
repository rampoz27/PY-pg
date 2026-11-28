/* Data materi. Semua contoh bisa dijalankan langsung di editor. */
const LESSONS = [
  /* ---------- DASAR ---------- */
  {
    id: "halo", cat: "Dasar", title: "Halo, Dunia!",
    desc: "<p><code>print()</code> menampilkan teks ke output. Ini fungsi pertama yang dipakai hampir semua orang.</p><p>Klik <b>Coba di editor</b>, lalu tekan <b>Jalankan</b>.</p>",
    code: `print("Halo, dunia!")
print("Python berjalan di browser-mu.")`
  },
  {
    id: "komentar", cat: "Dasar", title: "Komentar & Docstring",
    desc: "<p>Komentar diawali <code>#</code> dan diabaikan interpreter. Tiga kutip di awal fungsi/berkas disebut <i>docstring</i> dan bisa dibaca lewat <code>help()</code>.</p>",
    code: `# Ini komentar, tidak dijalankan
def luas_persegi(s):
    """Hitung luas persegi dari sisi s."""
    return s * s

print(luas_persegi(4))
print(luas_persegi.__doc__)`
  },
  {
    id: "variabel", cat: "Dasar", title: "Variabel & Assignment",
    desc: "<p>Variabel dibuat saat diberi nilai. Nama memakai <code>snake_case</code>. Assignment ganda dan penukaran nilai didukung.</p>",
    code: `nama = "Budi"
umur = 27
a, b = 1, 2
a, b = b, a          # tukar nilai
print(nama, umur, a, b)`
  },
  {
    id: "tipe", cat: "Dasar", title: "Tipe Data & type()",
    desc: "<p>Python punya <code>int</code>, <code>float</code>, <code>str</code>, <code>bool</code>, <code>list</code>, <code>dict</code>, dan lainnya. <code>type()</code> menunjukkan tipe sebuah nilai.</p>",
    code: `nilai = [42, 3.14, "teks", True, None]
for v in nilai:
    print(repr(v), "->", type(v).__name__)`
  },
  {
    id: "casting", cat: "Dasar", title: "Konversi Tipe",
    desc: "<p><code>int()</code>, <code>float()</code>, <code>str()</code>, <code>bool()</code> mengubah tipe. Konversi yang tidak valid melempar <code>ValueError</code>.</p>",
    code: `print(int("12") + 8)
print(float("2.5") * 2)
print(str(99) + " poin")
print(bool(0), bool(""), bool("x"))

try:
    int("abc")
except ValueError as e:
    print("gagal:", e)`
  },
  {
    id: "input", cat: "Dasar", title: "input() dari Pengguna",
    desc: "<p><code>input()</code> membaca satu baris. Isi kotak <b>Input</b> di bawah editor — tiap baris dipakai untuk satu panggilan <code>input()</code>.</p>",
    code: `nama = input("Nama: ")
umur = int(input("Umur: "))
print(f"Halo {nama}, tahun depan umurmu {umur + 1}.")`
  },
  {
    id: "aritmatika", cat: "Dasar", title: "Operator Aritmatika",
    desc: "<p><code>+ - * / // % **</code>. <code>//</code> pembagian bulat, <code>%</code> sisa bagi, <code>**</code> pangkat.</p>",
    code: `a, b = 17, 5
print("tambah :", a + b)
print("kurang :", a - b)
print("kali   :", a * b)
print("bagi   :", a / b)
print("bulat  :", a // b)
print("sisa   :", a % b)
print("pangkat:", a ** b)`
  },
  {
    id: "banding", cat: "Dasar", title: "Perbandingan & Logika",
    desc: "<p><code>== != &lt; &gt; &lt;= &gt;=</code> menghasilkan <code>bool</code>. Gabungkan dengan <code>and</code>, <code>or</code>, <code>not</code>.</p>",
    code: `umur = 20
punya_ktp = True
print(umur >= 17)
print(umur >= 17 and punya_ktp)
print(not punya_ktp)
print(1 < umur < 30)      # chaining`
  },

  /* ---------- STRING ---------- */
  {
    id: "string", cat: "String", title: "String & Method-nya",
    desc: "<p>String immutable, punya banyak method: <code>upper</code>, <code>lower</code>, <code>strip</code>, <code>replace</code>, <code>split</code>, <code>join</code>.</p>",
    code: `teks = "  Python itu menyenangkan  "
print(teks.strip().upper())
print(teks.replace("menyenangkan", "hebat").strip())
print("a,b,c".split(","))
print("-".join(["2026", "11", "28"]))
print("hitung".count("t"))`
  },
  {
    id: "fstring", cat: "String", title: "f-string & Format",
    desc: "<p>f-string menyisipkan ekspresi ke dalam teks. Format angka dengan <code>:,.2f</code>, rata kanan <code>:&gt;8</code>.</p>",
    code: `nama, skor = "Sari", 0.8734
print(f"{nama} mendapat {skor:.1%}")
print(f"{1234567:,}")
print(f"{'kiri':<10}|{'kanan':>10}")
print(f"{42:08.3f}")`
  },
  {
    id: "slicing", cat: "String", title: "Slicing",
    desc: "<p>Sintaks <code>[awal:akhir:langkah]</code>. Indeks negatif dihitung dari belakang.</p>",
    code: `s = "abcdefghij"
print(s[0], s[-1])
print(s[2:5])
print(s[:4], s[6:])
print(s[::2])
print(s[::-1])`
  },

  /* ---------- STRUKTUR DATA ---------- */
  {
    id: "list", cat: "Struktur Data", title: "List",
    desc: "<p>List adalah urutan yang bisa diubah. Indeks mulai 0. Mendukung <code>append</code>, <code>insert</code>, <code>pop</code>, <code>sort</code>.</p>",
    code: `buah = ["apel", "jeruk"]
buah.append("mangga")
buah.insert(0, "pisang")
print(buah, len(buah))
print(buah.pop(), "diambil")
buah.sort()
print(buah)`
  },
  {
    id: "listmethod", cat: "Struktur Data", title: "Method List Lainnya",
    desc: "<p><code>extend</code>, <code>remove</code>, <code>index</code>, <code>count</code>, <code>reverse</code>, <code>copy</code>. Hati-hati: <code>a = b</code> hanya membuat alias.</p>",
    code: `angka = [3, 1, 4, 1, 5, 9, 1]
print("jumlah 1:", angka.count(1))
angka.remove(4)
angka.reverse()
print(angka)
salinan = angka.copy()
salinan.append(99)
print(angka, salinan)`
  },
  {
    id: "tuple", cat: "Struktur Data", title: "Tuple",
    desc: "<p>Tuple immutable — cocok untuk data tetap. Bisa di-unpack.</p>",
    code: `titik = (10, 20)
x, y = titik
print(x, y)
koordinat = [(0, 0), (1, 5), (9, 3)]
for px, py in koordinat:
    print("x =", px, "y =", py)`
  },
  {
    id: "dict", cat: "Struktur Data", title: "Dictionary",
    desc: "<p>Pasangan kunci-nilai. Akses lewat <code>d[k]</code>, aman lewat <code>get()</code>. Iterasi dengan <code>items()</code>.</p>",
    code: `siswa = {"nama": "Rina", "kelas": "XI"}
siswa["nilai"] = 88
print(siswa.get("nama"), siswa.get("alamat", "-"))
for k, v in siswa.items():
    print(f"{k}: {v}")
print(list(siswa.keys()))`
  },
  {
    id: "set", cat: "Struktur Data", title: "Set",
    desc: "<p>Kumpulan unik tanpa urutan. Berguna untuk operasi himpunan: <code>|</code>, <code>&amp;</code>, <code>-</code>.</p>",
    code: `a = {1, 2, 3, 3, 3}
b = {3, 4, 5}
print(a)
print("gabung :", a | b)
print("irisan :", a & b)
print("selisih:", a - b)`
  },

  /* ---------- KONTROL ALUR ---------- */
  {
    id: "if", cat: "Kontrol Alur", title: "if / elif / else",
    desc: "<p>Percabangan memakai indentasi 4 spasi. Urutan diperiksa dari atas.</p>",
    code: `nilai = 82
if nilai >= 90:
    print("A")
elif nilai >= 80:
    print("B")
elif nilai >= 70:
    print("C")
else:
    print("D")`
  },
  {
    id: "for", cat: "Kontrol Alur", title: "for & range()",
    desc: "<p><code>for</code> mengulang elemen iterable. <code>range(start, stop, step)</code> membuat deret angka.</p>",
    code: `for i in range(5):
    print("i =", i)

for i in range(10, 0, -3):
    print(i, end=" ")
print()`
  },
  {
    id: "while", cat: "Kontrol Alur", title: "while",
    desc: "<p>Selama kondisi benar, blok diulang. Pastikan kondisi bisa berubah jadi <code>False</code>.</p>",
    code: `hitung = 3
while hitung > 0:
    print("mundur", hitung)
    hitung -= 1
print("selesai")`
  },
  {
    id: "break", cat: "Kontrol Alur", title: "break, continue, else",
    desc: "<p><code>break</code> keluar dari loop, <code>continue</code> lompat ke iterasi berikutnya. <code>else</code> pada loop jalan bila tidak di-<code>break</code>.</p>",
    code: `for n in range(2, 12):
    if n % 2:
        continue
    if n > 8:
        break
    print(n)

for n in range(2, 5):
    if n == 9:
        break
else:
    print("tidak ada break")`
  },

  /* ---------- FUNGSI ---------- */
  {
    id: "fungsi", cat: "Fungsi", title: "Fungsi Dasar",
    desc: "<p><code>def</code> mendefinisikan fungsi. <code>return</code> mengembalikan nilai (default <code>None</code>).</p>",
    code: `def rata_rata(angka):
    if not angka:
        return 0
    return sum(angka) / len(angka)

print(rata_rata([80, 90, 70]))
print(rata_rata([]))`
  },
  {
    id: "paramdefault", cat: "Fungsi", title: "Parameter Default & Keyword",
    desc: "<p>Parameter bisa punya nilai default dan dipanggil dengan nama. Parameter tanpa default harus di depan.</p>",
    code: `def sapaan(nama, gelar="Kak", tanda="!"):
    return f"Halo {gelar} {nama}{tanda}"

print(sapaan("Dewi"))
print(sapaan("Dewi", gelar="Bu", tanda="?"))
print(sapaan(nama="Dewi", tanda="."))`
  },
  {
    id: "argskwargs", cat: "Fungsi", title: "*args & **kwargs",
    desc: "<p><code>*args</code> menampung argumen posisional sisa sebagai tuple, <code>**kwargs</code> sebagai dict.</p>",
    code: `def total(*angka, **label):
    print("label:", label)
    return sum(angka)

print(total(1, 2, 3))
print(total(5, 10, satuan="poin"))`
  },
  {
    id: "lambda", cat: "Fungsi", title: "lambda, map, filter",
    desc: "<p><code>lambda</code> adalah fungsi anonim satu ekspresi. Dipakai bersama <code>map</code>, <code>filter</code>, <code>sorted</code>.</p>",
    code: `kali_dua = lambda x: x * 2
print(kali_dua(7))

angka = [1, 2, 3, 4, 5, 6]
print(list(map(kali_dua, angka)))
print(list(filter(lambda x: x % 2 == 0, angka)))
print(sorted(["bbb", "a", "cc"], key=len))`
  },
  {
    id: "scope", cat: "Fungsi", title: "Scope & global",
    desc: "<p>Variabel di fungsi bersifat lokal. <code>global</code> membuat fungsi mengubah variabel modul.</p>",
    code: `counter = 0

def tambah():
    global counter
    counter += 1

tambah(); tambah()
print("counter:", counter)

def lokal():
    x = "hanya di sini"
    return x

print(lokal())
try:
    print(x)
except NameError as e:
    print("NameError:", e)`
  },
  {
    id: "comprehension", cat: "Fungsi", title: "List Comprehension",
    desc: "<p>Membuat list dalam satu baris: <code>[ekspresi for item in iterable if syarat]</code>.</p>",
    code: `kuadrat = [n * n for n in range(1, 11)]
print(kuadrat)

genap = [n for n in range(20) if n % 2 == 0]
print(genap)

panjang = {kata: len(kata) for kata in ["apel", "kiwi"]}
print(panjang)`
  },

  /* ---------- OOP ---------- */
  {
    id: "class", cat: "OOP", title: "Class & Objek",
    desc: "<p><code>class</code> membuat cetakan objek. <code>__init__</code> dijalankan saat instansiasi. <code>self</code> merujuk objek itu sendiri.</p>",
    code: `class Rekening:
    def __init__(self, pemilik, saldo=0):
        self.pemilik = pemilik
        self.saldo = saldo

    def setor(self, jumlah):
        self.saldo += jumlah
        return self.saldo

    def __str__(self):
        return f"Rekening {self.pemilik}: {self.saldo}"

r = Rekening("Andi", 50000)
print(r.setor(25000))
print(r)`
  },
  {
    id: "inheritance", cat: "OOP", title: "Inheritance",
    desc: "<p>Subclass mewarisi atribut dan method induk, bisa menambah atau menimpa perilaku.</p>",
    code: `class Hewan:
    def __init__(self, nama):
        self.nama = nama
    def suara(self):
        return "..."
    def perkenalan(self):
        return f"{self.nama} bersuara {self.suara()}"

class Kucing(Hewan):
    def suara(self):
        return "meong"

class Anjing(Hewan):
    def suara(self):
        return "guk"

for h in (Kucing("Kitty"), Anjing("Rex")):
    print(h.perkenalan())`
  },

  /* ---------- ERROR HANDLING ---------- */
  {
    id: "try", cat: "Error Handling", title: "try / except / finally",
    desc: "<p>Tangkap error agar program tidak berhenti. <code>finally</code> selalu dijalankan.</p>",
    code: `def bagi(a, b):
    try:
        hasil = a / b
    except ZeroDivisionError:
        print("tidak bisa bagi nol")
        return None
    except TypeError as e:
        print("tipe salah:", e)
        return None
    finally:
        print("selesai memproses", a, b)
    return hasil

print(bagi(10, 2))
print(bagi(10, 0))
print(bagi(10, "x"))`
  },
  {
    id: "raise", cat: "Error Handling", title: "raise & Exception Kustom",
    desc: "<p><code>raise</code> melempar error sendiri. Exception kustom dibuat dengan mewarisi <code>Exception</code>.</p>",
    code: `class SaldoKurang(Exception):
    pass

def tarik(saldo, jumlah):
    if jumlah > saldo:
        raise SaldoKurang(f"saldo {saldo} < {jumlah}")
    return saldo - jumlah

print(tarik(100000, 40000))
try:
    tarik(10000, 50000)
except SaldoKurang as e:
    print("gagal:", e)`
  },
  {
    id: "traceback", cat: "Error Handling", title: "Membaca Traceback",
    desc: "<p>Contoh di bawah sengaja error. Perhatikan: baris terakhir = jenis & pesan error, baris di atasnya = lokasi. Nomor baris juga ditandai merah di gutter.</p>",
    code: `def ambil_indeks(data, i):
    return data[i]

angka = [10, 20, 30]
print(ambil_indeks(angka, 1))
print(ambil_indeks(angka, 5))`
  },

  /* ---------- MODUL & FILE ---------- */
  {
    id: "file", cat: "Modul & File", title: "Baca & Tulis File",
    desc: "<p>Pyodide punya filesystem virtual di memori. Gunakan <code>with open(...)</code> agar file otomatis ditutup.</p>",
    code: `with open("catatan.txt", "w", encoding="utf-8") as f:
    f.write("baris satu\\nbaris dua\\n")

with open("catatan.txt", encoding="utf-8") as f:
    for nomor, baris in enumerate(f, 1):
        print(nomor, baris.rstrip())`
  },
  {
    id: "modul", cat: "Modul & File", title: "Modul Standar",
    desc: "<p><code>import</code> memuat modul. <code>math</code>, <code>random</code>, <code>datetime</code>, <code>json</code> sudah tersedia.</p>",
    code: `import math, random, json, datetime

print(math.sqrt(144), math.floor(3.9))
random.seed(1)
print(random.randint(1, 6), random.choice(["a", "b", "c"]))
print(json.dumps({"ok": True, "n": 3}))
print(datetime.date(2026, 11, 28).strftime("%d %B %Y"))`
  },

  /* ---------- ALGORITMA ---------- */
  {
    id: "bubble", cat: "Algoritma", title: "Bubble Sort",
    desc: "<p>Urutkan dengan membandingkan pasangan bersebelahan. Sederhana, tapi O(n²).</p>",
    code: `def bubble_sort(data):
    d = data[:]
    for i in range(len(d) - 1):
        for j in range(len(d) - 1 - i):
            if d[j] > d[j + 1]:
                d[j], d[j + 1] = d[j + 1], d[j]
    return d

print(bubble_sort([5, 2, 9, 1, 7]))`
  },
  {
    id: "fibonacci", cat: "Algoritma", title: "Fibonacci Rekursif",
    desc: "<p>Fungsi memanggil dirinya sendiri. Tambahkan <i>base case</i> agar berhenti.</p>",
    code: `def fib(n, memo=None):
    memo = memo or {}
    if n < 2:
        return n
    if n in memo:
        return memo[n]
    memo[n] = fib(n - 1, memo) + fib(n - 2, memo)
    return memo[n]

print([fib(n) for n in range(12)])`
  }
];