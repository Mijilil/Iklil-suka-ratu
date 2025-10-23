const seatContainer = document.getElementById("seatContainer");
const infoKursi = document.getElementById("infoKursi");
const infoJam = document.getElementById("infoJam");
const totalHarga = document.getElementById("totalHarga");
const btnBayar = document.getElementById("btnBayar");

let selectedJam = null;
let selectedSeats = [];
const hargaTiket = 45000;

// Buat kursi 6 baris x 8 kolom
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
function pilihJam(jam) {
  selectedJam = jam;
  infoJam.textContent = `Jam: ${jam}`;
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

// Update ringkasan
function updateSummary() {
  infoKursi.textContent = selectedSeats.length
    ? `Kursi: ${selectedSeats.join(", ")}`
    : "Kursi: -";
  const total = selectedSeats.length * hargaTiket;
  totalHarga.textContent = `Total: Rp${total.toLocaleString("id-ID")}`;
  btnBayar.disabled = !(selectedJam && selectedSeats.length > 0);
}

// Tombol lanjut pembayaran
function lanjutPembayaran() {
  if (!selectedJam || selectedSeats.length === 0) {
    alert("Pilih jam dan minimal 1 kursi terlebih dahulu!");
    return;
  }

  // Simpan data ke localStorage
  const pesanan = {
    film: localStorage.getItem("filmDipilih") || "Film Tidak Diketahui",
    jam: selectedJam,
    kursi: selectedSeats,
    total: selectedSeats.length * hargaTiket,
  };

  localStorage.setItem("pesanan", JSON.stringify(pesanan));

  // Arahkan ke halaman pembayaran
  window.location.href = "pembayaran.html";
}
