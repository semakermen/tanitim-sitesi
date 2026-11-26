// ===== 1. DEĞİŞKENLER =====
// let: değeri sonradan değişebilen değişken
// const: değeri değişmeyen sabit
const ad = "Sema";
let yas = 17;
yas = 18; // let ile değer değiştirebiliriz
console.log("Merhaba, " + ad + "! Yaş: " + yas);

// ===== 2. KOŞULLAR (if / else) =====
// Bir şart doğruysa bir şey yap, değilse başka şey yap
const not = 75;
if (not >= 85) {
  console.log("Pekiyi");
} else if (not >= 70) {
  console.log("İyi");
} else {
  console.log("Daha çok çalışmalı");
}

// ===== 3. DÖNGÜLER (for) =====
// Aynı işi tekrar tekrar yapar
for (let i = 1; i <= 5; i++) {
  console.log("Sayı: " + i);
}

// Dizi (liste) ve döngü
const meyveler = ["elma", "armut", "muz"];
for (const meyve of meyveler) {
  console.log("Meyve: " + meyve);
}

// ===== 4. FONKSİYONLAR =====
// Tekrar tekrar kullanabileceğin küçük iş parçası
function topla(a, b) {
  return a + b;
}
console.log("3 + 4 = " + topla(3, 4));

// Haftalık su içme alıştırması (bitirme projesine hazırlık)
function toplamSu(bardaklar) {
  let toplam = 0;
  for (const b of bardaklar) {
    toplam += b;
  }
  return toplam;
}
const haftaSu = [6, 8, 7, 5, 8, 9, 6];
console.log("Haftalık toplam: " + toplamSu(haftaSu) + " bardak");