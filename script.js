function pesanTiket(film) {
  // Simulasi navigasi ke halaman pemilihan kursi
  alert(`Kamu memilih ${film}. Sekarang menuju halaman pemilihan kursi...`);
  window.location.href = "kursi.html"; // arahkan ke halaman pemilihan kursi
}

// Dipanggil ketika user memilih kursi
function pilihKursi(kursi) {
  // simpan pilihan kursi sementara
  localStorage.setItem('pilihan_kursi', kursi);
  alert(`Kursi ${kursi} dipilih. Lanjut ke pembayaran.`);
  // arahkan ke halaman pembayaran
  window.location.href = 'pembayaran.html';
}

// Dipanggil di halaman pembayaran untuk menampilkan ringkasan
function lanjutBayar() {
  const kursi = localStorage.getItem('pilihan_kursi') || '(belum memilih)';
  // tampilkan ringkasan sederhana ke pengguna (bisa di-render ke DOM juga)
  const pesan = `Ringkasan pembayaran:\nKursi: ${kursi}\nSilakan pilih metode pembayaran.`;
  alert(pesan);
}

// Simulasi proses pembayaran — method bisa "transfer", "kartu", dll.
function prosesPembayaran(method) {
  // Simulasi delay lalu lanjut ke halaman selesai
  alert(`Memproses pembayaran lewat ${method}...`);
  // Anda bisa tampilkan loader di halaman; di sini kita simulasikan dengan timeout
  setTimeout(() => {
    // tandai pembayaran berhasil
    localStorage.setItem('pembayaran_status', 'sukses');
    // arahkan ke halaman selesai
    window.location.href = 'selesai.html';
  }, 900);
}

// Dipanggil di halaman selesai untuk membersihkan state dan ucapkan terima kasih
function selesaiPembayaran() {
  const kursi = localStorage.getItem('pilihan_kursi') || '(tidak diketahui)';
  const status = localStorage.getItem('pembayaran_status') || 'gagal';
  if (status === 'sukses') {
    alert(`Pembayaran berhasil. Terima kasih!\nKursi: ${kursi}`);
  } else {
    alert('Pembayaran tidak berhasil. Silakan coba lagi.');
  }
  // bersihkan state
  localStorage.removeItem('pilihan_kursi');
  localStorage.removeItem('pembayaran_status');
}
