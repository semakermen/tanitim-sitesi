// Sayfadaki öğeleri seçiyoruz
const durum = document.getElementById("durum");
const liste = document.getElementById("liste");

// Verileri çeken fonksiyon (async: içinde beklemeli işler var)
async function yazilariGetir() {
  try {
    // İnternetten veri iste ve cevabı bekle (await)
    const cevap = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=6");

    // Cevap başarısızsa hata fırlat
    if (!cevap.ok) {
      throw new Error("Sunucu hatası: " + cevap.status);
    }

    // Cevabı JSON'dan JavaScript dizisine çevir
    const yazilar = await cevap.json();

    durum.textContent = yazilar.length + " yazı bulundu.";

    // Her yazı için bir kart oluşturup sayfaya ekle
    for (const yazi of yazilar) {
      const kart = document.createElement("article");
      kart.innerHTML = "<h2></h2><p></p>";
      kart.querySelector("h2").textContent = yazi.title;
      kart.querySelector("p").textContent = yazi.body;
      liste.appendChild(kart);
    }
  } catch (hata) {
    // İnternet yoksa ya da bir sorun çıktıysa kullanıcıya göster
    durum.textContent = "Veri alınamadı. Bağlantını kontrol et.";
    console.error(hata);
  }
}

// Sayfa açılınca fonksiyonu çalıştır
yazilariGetir();