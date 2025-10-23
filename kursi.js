// kursi.js - robust initialization
document.addEventListener('DOMContentLoaded', () => {
  const seatContainer = document.getElementById("seatContainer");
  const infoKursi = document.getElementById("infoKursi");
  const infoJam = document.getElementById("infoJam");
  const totalHarga = document.getElementById("totalHarga");
  const btnBayar = document.getElementById("btnBayar");

  let selectedJam = null;
  let selectedSeats = [];
  const hargaTiket = 45000;

  if (!seatContainer || !infoKursi || !infoJam || !totalHarga || !btnBayar) {
    console.error('kursi.js: Elemen halaman tidak ditemukan. Pastikan file ini hanya dimuat di kursi.html');
    return;
  }

  console.log('kursi.js initialized');

  // Membuat kursi 6x8
  for (let row = 0; row < 6; row++) {
    const rowDiv = document.createElement("div");
    rowDiv.classList.add("seat-row");

    for (let col = 0; col < 8; col++) {
      const seat = document.createElement("div");
      seat.classList.add("seat", "available");
      seat.dataset.id = `${String.fromCharCode(65 + row)}${col + 1}`;
      seat.addEventListener("click", () => toggleSeat(seat));
      rowDiv.appendChild(seat);
    }

    seatContainer.appendChild(rowDiv);
  }

  // Pilih jam
  const showtimeButtons = Array.from(document.querySelectorAll('.jam'));

  function markActiveJam(jam) {
    showtimeButtons.forEach(b => {
      if (b.textContent.trim() === jam) b.classList.add('jam-active');
      else b.classList.remove('jam-active');
    });
  }

  function pilihJam(jam) {
    selectedJam = jam;
    infoJam.textContent = `Jam: ${jam}`;
    markActiveJam(jam);
    updateSummary();
  }

  // Klik kursi
  function toggleSeat(seat) {
    if (seat.classList.contains("occupied")) return;

    seat.classList.toggle("selected");
    const seatId = seat.dataset.id;

    if (selectedSeats.includes(seatId)) {
      selectedSeats = selectedSeats.filter((s) => s !== seatId);
    } else {
      selectedSeats.push(seatId);
    }

    updateSummary();
  }

  // Update ringkasan pesanan
  function updateSummary() {
    infoKursi.textContent = selectedSeats.length
      ? `Kursi: ${selectedSeats.join(", ")}`
      : "Kursi: -";
    const total = selectedSeats.length * hargaTiket;
    totalHarga.textContent = `Total: Rp${total.toLocaleString("id-ID")}`;

    // If seats are selected but user hasn't chosen a jam yet, auto-select the first available showtime as a fallback
    if (!selectedJam && selectedSeats.length > 0 && showtimeButtons.length > 0) {
      const firstJam = showtimeButtons[0].textContent.trim();
      selectedJam = firstJam;
      infoJam.textContent = `Jam: ${firstJam}`;
      markActiveJam(firstJam);
    }

    const shouldEnable = selectedJam && selectedSeats.length > 0;
    btnBayar.disabled = !shouldEnable;
    if (shouldEnable) {
      btnBayar.classList.add('btn-enabled');
    } else {
      btnBayar.classList.remove('btn-enabled');
    }
    console.log('updateSummary:', { selectedJam, selectedSeats, disabled: btnBayar.disabled });
  }

  // Expose pilihJam so showtime buttons in HTML can call it
  window.pilihJam = pilihJam;

  // Fungsi lanjut pembayaran
  function lanjutPembayaran() {
    if (!selectedJam || selectedSeats.length === 0) {
      alert("Pilih jam dan minimal 1 kursi terlebih dahulu!");
      return;
    }

    // Simpan data ke localStorage untuk dibaca di halaman pembayaran
    const pesanan = {
      jam: selectedJam,
      kursi: selectedSeats,
      total: selectedSeats.length * hargaTiket,
    };
    localStorage.setItem("pesanan", JSON.stringify(pesanan));

    // Arahkan ke halaman pembayaran
    window.location.href = "pembayaran.html";
  }

  // Expose function so the button's onclick can find it reliably
  window.lanjutPembayaran = lanjutPembayaran;

});