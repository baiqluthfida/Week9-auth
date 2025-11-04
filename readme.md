## Nama : Baiq Luthfida Khairunnisa NIM : F1D022037

### Penjelasan Proses Register dan Login pada Sistem JWT

Proyek ini merupakan implementasi sistem autentikasi menggunakan JSON Web Token (JWT)
dengan Express.js dan MySQL. Proses autentikasi mencakup dua bagian utama, yaitu Register
dan Login, yang berperan penting dalam mengelola akses pengguna ke sistem.

### Proses Register (POST /auth/register)

Endpoint ini digunakan untuk mendaftarkan user baru. Setiap pengguna yang melakukan
registrasi akan mengirim data username dan password ke server. Server kemudian akan
melakukan validasi input untuk memastikan tidak ada kolom yang kosong. Jika username
belum ada di database, maka password akan diubah menjadi bentuk hash menggunakan
library bcrypt. Hashing ini penting untuk menjaga keamanan agar password asli tidak
disimpan dalam database.
Setelah password di-hash, server menyimpan data user baru ke tabel users pada MySQL.
Server kemudian mengembalikan response berupa pesan sukses dan data user yang telah
terdaftar, tanpa menampilkan password. Contoh hasil respon sukses:
{
"success": true,
"message": "User registered successfully",
"data": {
"id": 1,
"username": "aditya"
}
}
Artinya, user berhasil diregistrasi dan bisa melanjutkan ke proses login. Jika username
sudah digunakan, maka server akan mengirimkan pesan bahwa username sudah terdaftar.
![alt text](<Screenshot 2025-11-03 235025.png>)

### Proses Login (POST /auth/login)

Endpoint ini digunakan untuk memverifikasi data pengguna. Ketika user mengirimkan
username dan password ke endpoint /auth/login, server akan mencari user tersebut di
database. Jika user ditemukan, server akan memeriksa apakah password yang dimasukkan
cocok dengan password yang telah di-hash menggunakan bcrypt.compareSync(). Jika cocok,
server membuat token JWT menggunakan library jsonwebtoken. Token ini berisi data user
(id dan username) serta waktu kedaluwarsa (biasanya 1 jam).
Token JWT berfungsi sebagai tanda pengenal digital yang dikirimkan oleh client setiap
kali mengakses endpoint yang dilindungi, misalnya /cars. Server akan memverifikasi token
tersebut sebelum memberikan respon. Contoh respon sukses login:
{
"success": true,
"message": "User logged in successfully",
"token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
Jika login gagal (username tidak ditemukan atau password salah), server akan mengirim
respon error seperti:
{
"success": false,
"message": "Invalid username or password"
}
![alt text](<Screenshot 2025-11-05 002306.png>)

### kesimpulan

Melalui dua proses utama ini, sistem dapat memastikan bahwa hanya pengguna yang
terdaftar dan memiliki token valid yang dapat mengakses fitur tertentu. Proses Register
menjamin keamanan data pengguna, sedangkan Login memberikan akses menggunakan token
JWT yang terenkripsi. Dengan demikian, sistem ini efektif dalam menjaga keamanan dan
privasi pengguna dalam aplikasi berbasis web.
