# RouteNotes // Türkiye & Dünya Asfalt Atlası

**Canlı Demo:** [https://atakan1910.github.io/routenotes/](https://atakan1910.github.io/routenotes/)

**RouteNotes**, otomobil ve motosiklet sürüş tutkunları için tasarlanmış, **42 doğrulanmış Türkiye ve Dünya sürüş rotasını** kronolojik seyir günlüğü, gece modlu canlı harita ve dinamik irtifa telemetrisiyle bir araya getiren statik web platformudur.

## Özellikler

- **42 Doğrulanmış Rota (17 Ülke, 6 Kıta):**
  - **23 Türkiye Rotası:** Eskişehir – Sakar Geçidi, D400 Kaş–Kalkan–Fethiye, D915 Derebaşı Virajları, Kapadokya Panoramik Ringi, Kemaliye Taş Yolu, Uzungöl–Ayder–Pokut, D010 Amasra–Cide–İnebolu, Munzur Vadisi, Uçmakdere, Nemrut Dağı ve daha fazlası.
  - **19 Dünya Efsanesi:** Stelvio Geçidi (İtalya), Transfăgărășan DN7C (Romanya), Grossglockner (Avusturya), Furka Geçidi (İsviçre), Trollstigen & Atlantik Okyanus Yolu (Norveç), Amalfi SS163 (İtalya), Route des Grandes Alpes & Col de Turini (Fransa), North Coast 500 (İskoçya), Ring Road (İzlanda), Pacific Coast Highway & Tail of the Dragon (ABD), Icefields Parkway (Kanada), Carretera Austral (Şili), Great Ocean Road (Avustralya), Milford Road (Yeni Zelanda), Chapman's Peak Drive (Güney Afrika), Hakone Turnpike (Japonya) ve Karakoram Otoyolu (Pakistan/Çin).
- **Gelişmiş Keşif, Filtreleme ve Sıralama:** Kapsam sekmeleri (`Tümü`, `Dünya Efsaneleri`, `Türkiye`, `Şahsi Sürüşler`, `Topluluk`, `Favoriler`), Türkçe karakter uyumlu canlı arama (`/` kısayolu), asfalt puanı / irtifa / mesafe / beğeni sıralaması ve daraltılabilir hızlı karşılaştırma tablosu.
- **İnteraktif Kronolojik Seyir Günlüğü & Dinamik Telemetri:** Her rota için 4 duraklı kronolojik seyir kaydı, gece filtreli Google Maps odağı, doğrudan Google Maps'te açma bağlantısı ve seçili rotaya göre anlık çizilen dinamik SVG irtifa & durak profili.
- **Topluluk Paylaşımı & Kalıcı Hafıza:** Sürükle-bırak destekli görsel sıkıştırma, kullanıcı rotaları, beğeniler ve "Sürülecekler Listem" favorileri için hafif `localStorage` mimarisi (yerleşik rotaları kopyalamadan yalnızca kullanıcı verilerini saklar).
- **Sıfır Kurulum & Çift Ortam Uyumluluğu:** Herhangi bir derleme adımı gerekmeden doğrudan `index.html` açılarak (`file://`) veya GitHub Pages / statik sunucu üzerinden çalışır.

## Proje Yapısı

```text
routenotes/
├── index.html                  # Semantik HTML5 arayüzü ve modallar
├── css/
│   └── styles.css              # Merkezi tasarım token'ları ve etkileşim stilleri
├── js/
│   ├── data/
│   │   ├── turkey-routes.js    # 23 Türkiye rotası (8 şahsi + 15 topluluk/atlas)
│   │   ├── world-routes.js     # 19 Dünya Efsanesi rotası
│   │   └── timelines.js        # Kronolojik seyir günlükleri ve irtifa profilleri
│   └── app.js                  # Filtreleme, sıralama, XSS koruması, dinamik SVG ve depolama
└── assets/
    └── images/                 # Optimize yerel rota fotoğrafları (Türkiye + assets/images/world/)
```

## Çalıştırma

Proje doğrudan `index.html` dosyasını tarayıcıda açarak veya yerel bir statik sunucuyla çalıştırılabilir:

```bash
npx serve .
```
