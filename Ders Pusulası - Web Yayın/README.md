# Ders Pusulası

**Beta 1.0 · v1.0.0-beta.1 · Web edition · Türkçe / English**

Ders Pusulası helps students track daily question practice by subject, compare weekly totals, and record TYT/AYT mock exam results.

This project is entirely independent of ALTAI.

## Features

- Add your own subjects and weeks.
- Record daily question counts and review weekly totals and charts.
- Enter TYT and AYT mock exam results; net scores are calculated automatically.
- View TYT/AYT total net progress charts and track missed or incomplete topics in a review notebook.
- Export a weekly PDF using the browser print dialog, or download a CSV report that opens in Excel.
- Switch the interface between Turkish and English.
- Export and import a JSON backup.

## Start the ready web page on Windows

Double-click Baslat.cmd. It starts a small local web server and opens the app in your default browser. It does not require Node.js or an installation. Keep the command window open while using the app. Study data is saved to data.json beside the launcher. Use Export backup and Import backup to move records to another computer.

## Run locally

Install a current Node.js LTS release, then run these commands in this folder:

```powershell
npm.cmd install
npm.cmd run dev
```

Open the local address printed in the terminal. `npm.cmd` works in PowerShell when its script execution policy prevents the `npm.ps1` command from running.

## Build for GitHub Pages

```powershell
npm.cmd install
npm.cmd run build:web
```

The command creates `docs/index.html`. In the GitHub repository settings, enable Pages and publish from the `main` branch using the `/docs` folder.

## Data and privacy

When started with `Baslat.cmd`, study data is saved to the local `data.json` file. The file is ignored by Git so personal records are not accidentally included in a repository. `data-save.json` is only an empty starter template used when `data.json` does not exist yet.

Importing an older Ders Pusulası JSON backup keeps its weeks, subjects, and exam records; new topic notes start empty when the old file has no topic-notes field. GitHub Pages is static hosting and cannot write changes back to a repository file. When opened from the published site, the app therefore saves data in that browser's local storage. It does not upload study records. Use **Export backup** and **Import backup** to move records between computers or browsers.

The published web edition contains the Ders Pusulası web app and its starter data files.

---

## Türkçe

Ders Pusulası; ders branşlarına göre günlük soru takibini, haftalık toplamları ve TYT/AYT deneme sonuçlarını kaydetmek için hazırlanmış web tabanlı bir uygulamadır. Bu proje ALTAI'den tamamen bağımsızdır.

### Özellikler

- Kendi branşlarını ve haftalarını ekle.
- Günlük soru sayılarını gir; haftalık toplamları ve grafikleri takip et.
- TYT ve AYT denemelerini kaydet; netler otomatik hesaplansın. TYT sosyal ve fen branşları ayrı girilir.
- TYT/AYT toplam net gelişim grafiğini görüntüle; yanlış ve eksik konuları tekrar defterinde takip et.
- Haftalık raporu PDF olarak yazdır veya Excel'de açılabilen CSV olarak indir.
- Uygulama dilini Türkçe veya İngilizce seç.
- JSON yedeği al ve yedekten geri yükle.

### Yerel olarak çalıştırma

Hazır web sürümünü Windows'ta açmak için Baslat.cmd dosyasına çift tıkla. Küçük yerel sunucuyu başlatıp uygulamayı tarayıcıda açar; Node.js veya kurulum gerekmez. Kullanırken CMD penceresini kapatma. Yerel çalıştırmada veriler aynı klasördeki data.json dosyasına yazılır. Başka bilgisayara aktarım için Yedek al ve Yedekten yükle seçeneklerini kullan.

Kaynak koduyla geliştirme sunucusunu çalıştırmak için güncel bir Node.js LTS sürümünü kurduktan sonra bu klasörde PowerShell açıp çalıştır:

```powershell
npm.cmd install
npm.cmd run dev
```

Terminalde yazan yerel adresi tarayıcıda aç. PowerShell, `npm.ps1` komutunu çalıştırma ilkesini engelliyorsa `npm.cmd` kullanılabilir.

### GitHub Pages için hazırlama

```powershell
npm.cmd install
npm.cmd run build:web
```

Komut, `docs/index.html` dosyasını oluşturur. GitHub depo ayarlarından Pages özelliğini açıp `main` dalındaki `/docs` klasörünü yayın kaynağı olarak seç.

### Veri ve gizlilik

`Baslat.cmd` ile yerel çalıştırmada çalışma verileri `data.json` dosyasına kaydedilir. Kişisel kayıtların depoya yanlışlıkla eklenmemesi için bu dosya Git tarafından yok sayılır; `data-save.json`, `data.json` henüz yoksa kullanılan boş başlangıç şablonudur.

Önceki Ders Pusulası sürümünden alınmış JSON yedeği içe aktarıldığında hafta, branş ve deneme kayıtları korunur; eski dosyada konu defteri alanı yoksa boş başlatılır. GitHub Pages yalnızca statik dosya yayınlar ve depodaki JSON dosyasını değiştiremez. Yayınlanan web adresi açıldığında veriler o tarayıcının yerel depolamasında tutulur ve sunucuya yüklenmez. Bilgisayar veya tarayıcı değiştirmek için **Yedek al** ve **Yedekten yükle** seçeneklerini kullan.

Yayınlanacak web sürümünde Ders Pusulası web uygulaması ve başlangıç veri dosyaları bulunur.
