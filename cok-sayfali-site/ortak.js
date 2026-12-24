// Menüdeki sayfalar: adı ve dosyası
const sayfalar = [
  { ad: "Ana Sayfa", dosya: "index.html" },
  { ad: "Projeler", dosya: "projeler.html" },
  { ad: "İletişim", dosya: "iletisim.html" }
];

// Şu an açık olan sayfanın dosya adını bulur (boşsa index.html sayılır)
const suankiDosya = location.pathname.split("/").pop() || "index.html";

// Menüdeki bağlantıları üretir, açık sayfayı "aktif" işaretler
let baglantilar = "";
for (const sayfa of sayfalar) {
  const aktif = sayfa.dosya === suankiDosya ? ' class="aktif"' : "";
  baglantilar += '<a href="' + sayfa.dosya + '"' + aktif + ">" + sayfa.ad + "</a>";
}

// Üst menüyü sayfanın en başına ekler (sol tarafta tıklanabilir isim)
document.body.insertAdjacentHTML(
  "afterbegin",
  '<header><a class="marka" href="index.html">Hanife Sema Kermen</a><nav>' + baglantilar + "</nav></header>"
);

// Alt bilgiyi sayfanın en sonuna ekler
document.body.insertAdjacentHTML(
  "beforeend",
  "<footer><p>© 2026 Hanife Sema Kermen</p></footer>"
);

// İletişim formu varsa: gönderilince sayfayı yenilemesin, kısa bir teşekkür göstersin
const iletisimFormu = document.getElementById("iletisim-formu");
if (iletisimFormu) {
  iletisimFormu.addEventListener("submit", function (olay) {
    olay.preventDefault();   // sayfanın yenilenmesini engeller
    document.getElementById("form-mesaj").textContent = "Teşekkürler! (Bu form örnek, mesaj bir yere gönderilmiyor.)";
    iletisimFormu.reset();   // kutuları temizler
  });
}