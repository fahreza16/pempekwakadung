// ---------- Konfigurasi ----------
const WA_NUMBER = "6285282823532"; // 085282823532 dalam format internasional
const state = { "Kapal Selam": 0, "Lenjer": 0 };
const prices = { "Kapal Selam": 2500, "Lenjer": 2500 };

// ---------- Util ----------
function formatRupiah(n) {
  return "Rp" + n.toLocaleString("id-ID");
}

function getSelectedSajian() {
  const checked = document.querySelector('input[name="sajian"]:checked');
  return checked ? checked.value : "Pedas";
}

function normalizeText(s) {
  return (s ?? "").toString().trim();
}

function getPickupTimeText() {
  const sel = document.getElementById("pickupTime");
  if (!sel) return "";
  const value = sel.value;
  if (value === "custom") {
    const raw = normalizeText(document.getElementById("pickupCustom")?.value);
    return raw ? raw : "";
  }
  return value;
}

// ---------- Render nota & preview ----------
function renderNota() {
  const notaLines = document.getElementById("notaLines");
  const items = Object.keys(state).filter((k) => state[k] > 0);

  notaLines.innerHTML = "";
  if (items.length === 0) {
    const empty = document.createElement("div");
    empty.className = "nota-line empty";
    empty.id = "emptyMsg";
    empty.textContent = "Belum ada pempek dipilih";
    notaLines.appendChild(empty);
  } else {
    items.forEach((item) => {
      const qty = state[item];
      const subtotal = qty * prices[item];
      const row = document.createElement("div");
      row.className = "nota-line";
      row.innerHTML = `<span class="label">Pempek ${item} ×${qty}</span><span>${formatRupiah(subtotal)}</span>`;
      notaLines.appendChild(row);
    });
  }

  const total = items.reduce((sum, item) => sum + state[item] * prices[item], 0);
  const count = items.reduce((sum, item) => sum + state[item], 0);

  document.getElementById("totalAmt").textContent = formatRupiah(total);
  document.getElementById("totalCount").textContent = count + " pcs";

  // Enable/disable CTA
  const orderBtn = document.getElementById("orderBtn");
  if (orderBtn) orderBtn.disabled = items.length === 0;

  // Quick preview
  const quick = document.getElementById("quickSummary");
  if (quick) {
    if (items.length === 0) {
      quick.textContent = "Belum ada pesanan";
    } else {
      const sajian = getSelectedSajian();
      const pickupTime = getPickupTimeText();
      const notes = normalizeText(document.getElementById("notesInput")?.value);

      const notesSnippet = notes
        ? ` • Catatan: ${notes.slice(0, 28)}${notes.length > 28 ? "…" : ""}`
        : "";

      const pickupSnippet = pickupTime ? ` • ${pickupTime}` : "";

      quick.textContent = `${count} pcs • ${formatRupiah(total)} • ${sajian}${pickupSnippet}${notesSnippet}`;
    }
  }
}

// ---------- Stepper (+/-) ----------
document.querySelectorAll(".stepper").forEach((stepper) => {
  const item = stepper.dataset.item;
  const qtyEl = stepper.querySelector(".qty");

  stepper.querySelector(".plus").addEventListener("click", () => {
    state[item]++;
    qtyEl.textContent = state[item];
    renderNota();
  });

  stepper.querySelector(".minus").addEventListener("click", () => {
    if (state[item] > 0) {
      state[item]--;
      qtyEl.textContent = state[item];
      renderNota();
    }
  });
});

// Update preview when preferences change
const sajianRadios = document.querySelectorAll('input[name="sajian"]');
sajianRadios.forEach((r) => r.addEventListener("change", renderNota));
document.getElementById("notesInput")?.addEventListener("input", renderNota);
document.getElementById("pickupTime")?.addEventListener("change", renderNota);
document.getElementById("pickupCustom")?.addEventListener("input", renderNota);

// Toggle custom pickup input
const pickupTimeSel = document.getElementById("pickupTime");
if (pickupTimeSel) {
  const pickupCustomWrap = document.getElementById("pickupCustomWrap");
  const pickupCustom = document.getElementById("pickupCustom");

  const sync = () => {
    const v = pickupTimeSel.value;
    const show = v === "custom";
    if (pickupCustomWrap) pickupCustomWrap.style.display = show ? "flex" : "none";
    if (!show && pickupCustom) pickupCustom.value = "";
    renderNota();
  };

  pickupTimeSel.addEventListener("change", sync);
  sync();
}

// ---------- WhatsApp message builder ----------
function buildWhatsAppMessage() {
  const items = Object.keys(state).filter((k) => state[k] > 0);
  const total = items.reduce((sum, item) => sum + state[item] * prices[item], 0);
  const count = items.reduce((sum, item) => sum + state[item], 0);

  const sajian = getSelectedSajian();
  const notes = normalizeText(document.getElementById("notesInput")?.value);
  const pickupTime = getPickupTimeText();

  let message = "Halo Pempek Wak Adung, saya mau pesan:\n";
  items.forEach((item) => {
    const qty = state[item];
    const subtotal = qty * prices[item];
    message += `- Pempek ${item}: ${qty} pcs = ${formatRupiah(subtotal)}\n`;
  });

  message += `\nTotal: ${count} pcs, ${formatRupiah(total)}\n`;
  message += `Cara penyajian: ${sajian}\n`;
  if (pickupTime) message += `Jam ambil: ${pickupTime}\n`;
  if (notes) message += `Catatan: ${notes}\n`;

  message += "\nMohon info untuk proses selanjutnya. Terima kasih!";
  return message;
}

// ---------- Kirim pesanan ke WhatsApp ----------
document.getElementById("orderBtn").addEventListener("click", () => {
  const items = Object.keys(state).filter((k) => state[k] > 0);
  if (items.length === 0) {
    alert("Pilih dulu jumlah pempeknya, ya, sebelum pesan.");
    return;
  }

  const message = buildWhatsAppMessage();
  const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
});

// ---------- Render awal ----------
renderNota();

