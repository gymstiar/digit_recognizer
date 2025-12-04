# 🔢 Digit Recognizer – Flask + TensorFlow (MNIST)

Project **digit_recognizer** ini adalah aplikasi web berbasis **Flask** yang dapat mengenali angka tulisan tangan (0–9) yang digambar dari canvas browser.
Model yang digunakan adalah model **TensorFlow/Keras** (format `.h5`) yang sudah dilatih menggunakan dataset **MNIST**.

---

## 🚀 Fitur Utama

* Menggambar angka secara langsung di browser (canvas HTML)
* Memprediksi **dua digit** sekaligus
* Pengolahan gambar otomatis:

  * Konversi Base64 → Image
  * Resize menjadi 28×28 pixel
  * Konversi grayscale (L mode)
  * Normalisasi nilai piksel (0–1)
* Model deep learning (.h5) langsung di-load menggunakan TensorFlow
* API `/predict` mengembalikan hasil prediksi dalam format JSON
* Web frontend menggunakan `index.html`

---

## 🧰 Library yang Digunakan

Pastikan semua library berikut sudah terinstall:

```txt
flask
numpy
tensorflow
pillow
```

Install semuanya:

```bash
pip install flask numpy tensorflow pillow
```

---

## 📦 Penjelasan Proses Aplikasi

### 1️⃣ User menggambar angka di canvas (2 buah canvas)

Browser mengirimkan:

```
image1 = gambar digit pertama
image2 = gambar digit kedua
```

Format yang dikirim adalah **Base64 string data:image/png;base64,...**

---

### 2️⃣ Server menerima gambar

Flask menerima data melalui route:

```
/predict  (POST)
```

---

### 3️⃣ Server memproses gambar

Setiap gambar:

1. Menghapus header Base64
2. Decode Base64 → file biner
3. Konversi ke gambar menggunakan PIL
4. Resize ke ukuran **28×28**
5. Convert grayscale (L)
6. Konversi ke NumPy array
7. Reshape → `(1, 28, 28, 1)`
8. Normalisasi piksel → /255

---

### 4️⃣ Model melakukan prediksi

Model `.h5` yang kamu punya memprediksi 10 kelas (digit 0–9).
Aplikasi mengambil nilai tertinggi (`np.argmax`) sebagai hasil.

---

### 5️⃣ Server mengirim hasil JSON

Format hasil:

```json
{
  "digit1": "3",
  "digit2": "7",
  "combined": "37"
}
```

---

## 🖥️ Cara Menjalankan

### **1. Pastikan file `model.h5` sudah ada**

Letakkan model yang sudah kamu latih dengan TensorFlow, misalnya:

```
model.h5
```

---

### **2. Install dependency**

Jalankan:

```bash
pip install flask numpy tensorflow pillow
```

---

### **3. Jalankan aplikasi**

Pastikan file utama bernama **app.py**, lalu jalankan:

```bash
python app.py
```

Jika menggunakan virtual environment:

```bash
source venv/bin/activate  # macOS/Linux
venv\Scripts\activate      # Windows
python app.py
```

---

## 🌐 Cara Menggunakan

1. Buka browser dan masuk ke:

```
http://127.0.0.1:5000/
```

2. Gambar digit pertama di canvas 1
3. Gambar digit kedua di canvas 2
4. Tekan tombol **Predict**
5. Hasil prediksi akan muncul otomatis:

* Digit pertama
* Digit kedua
* Kombinasi dua digit (misalnya "47")

---

## ✔️ Tips

* Gunakan warna putih pada background hitam (umumnya model MNIST begitu)
* Gambarlah angka yang tebal agar mudah dikenali
* Jika prediksi salah, perbesar tulisan sedikit
* Model harus memiliki input shape: `(28, 28, 1)`

---

## ❓ Troubleshooting

### 🔸 **Error: “No module named tensorflow”**

Install:

```bash
pip install tensorflow
```

Jika Windows 10/11, gunakan Python 3.10 atau 3.11.

---

### 🔸 **Error: Model not found**

Pastikan nama file benar:

```
model.h5
```

---

### 🔸 **Server tidak muncul di browser**

Pastikan port tidak sedang dipakai:

Jalankan:

```bash
python app.py
```

Jika gagal, coba:

```bash
flask run --host=0.0.0.0
```

---

## 📄 Lisensi

Silakan gunakan bebas untuk eksperimen, proyek kuliah, atau penelitian.
