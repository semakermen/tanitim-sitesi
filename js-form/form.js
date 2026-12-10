// Sayfadaki öğeleri seçiyoruz
const form = document.getElementById("kayit");
const sonuc = document.getElementById("sonuc");

// Bir alanın hata mesajını gösterir ya da temizler
function hataGoster(alanId, mesaj) {
  const alan = document.getElementById(alanId);
  const hataKutusu = document.getElementById(alanId + "-hata");
  hataKutusu.textContent = mesaj;
  // Mesaj varsa kutuyu kırmızı çerçeveli yap
  alan.classList.toggle("gecersiz", mesaj !== "");
}

// Her alan için kontrol fonksiyonu: hata varsa mesaj, yoksa boş metin döndürür
function adKontrol(deger) {
  if (deger.trim().length < 2) return "Ad en az 2 harf olmalı.";
  return "";
}

function epostaKontrol(deger) {
  if (!deger.includes("@") || !deger.includes(".")) return "Geçerli bir e-posta yaz.";
  return "";
}

function parolaKontrol(deger) {
  if (deger.length < 8) return "Parola en az 8 karakter olmalı.";
  return "";
}

// Form gönderilmek istendiğinde çalışır
form.addEventListener("submit", function (olay) {
  olay.preventDefault(); // sayfanın yenilenmesini engeller

  const adHata = adKontrol(document.getElementById("ad").value);
  const epostaHata = epostaKontrol(document.getElementById("eposta").value);
  const parolaHata = parolaKontrol(document.getElementById("parola").value);

  hataGoster("ad", adHata);
  hataGoster("eposta", epostaHata);
  hataGoster("parola", parolaHata);

  // Hiç hata yoksa başarı mesajı göster
  if (adHata === "" && epostaHata === "" && parolaHata === "") {
    sonuc.textContent = "Kayıt başarılı!";
  } else {
    sonuc.textContent = "";
  }
});

// Kullanıcı yazarken ad alanını anında kontrol et (input olayı)
document.getElementById("ad").addEventListener("input", function (olay) {
  hataGoster("ad", adKontrol(olay.target.value));
});