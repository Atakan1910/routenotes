/* RouteNotes — Kronolojik Yol Günlüğü & Dinamik Telemetri Profilleri (Türkiye + Dünya Efsaneleri) */
window.ROUTENOTES_DATA = window.ROUTENOTES_DATA || {};

window.ROUTENOTES_DATA.timelineData = {
    'route-1': {
        routeTitle: 'Eskişehir – Kütahya – Sakar Geçidi – Bodrum/Akyarlar',
        subtitle: 'Sakar Geçidi & Gökova İnişi (490 km)',
        statsBadge: '4 Durak • 6.5 Saat',
        fuel: '~6.2L / 100km',
        score: '9.6 / 10',
        recommendedTime: '06:30 Şafak',
        tactical: {
            maxElevation: '1.180 m (Sakar)',
            curveDensity: 'Yüksek (S-Viraj)',
            gearNote: '2. & 3. Vites Kompresyon',
            surfaceGrip: 'Kuru Sıcak Asfalt',
            profileY: [170, 95, 130, 185]
        },
        stops: [
            {
                time: '06:30',
                shortLabel: 'Eskişehir',
                title: 'Eskişehir çıkış & lastik basınç kontrolü',
                detail: 'Soğuk lastik basınçları 34 PSI olarak eşitlendi, yağ seviyesi kontrol edildi ve sabah serinliğinde Kütahya yönüne marşa basıldı.',
                coords: 'Eskişehir Çıkışı (39.7667° N, 30.5256° E)',
                mapQuery: 'Eskisehir Turkiye'
            },
            {
                time: '09:15',
                shortLabel: 'Kütahya Geçidi',
                title: 'Kütahya dağ geçidi seyir terası ve araç soğutma',
                detail: 'Tırmanış etabı sonrası seyir terasında 15 dakikalık mola. Motor rölantide dinlendirildi, termos kahve eşliğinde vadi sisleri izlendi.',
                coords: 'Kütahya Dağ Geçidi (39.4167° N, 29.9833° E)',
                mapQuery: 'Kutahya Turkiye'
            },
            {
                time: '12:30',
                shortLabel: 'Çine Vadisi',
                title: 'Çine Çayı kenarı yerel esnaf mola noktası',
                detail: 'Aydın-Çine vadisinde asırlık çınarların altında öğle molası. Sıcak Ege asfaltına girmeden önce camlar temizlendi.',
                coords: 'Çine Çayı Vadisi (37.6114° N, 28.0614° E)',
                mapQuery: 'Cine Aydin Turkiye'
            },
            {
                time: '15:00',
                shortLabel: 'Sakar Geçidi',
                title: 'Sakar Geçidi virajları & Gökova körfezi inişi',
                detail: "Sakar Geçidi'nin meşhur S virajlarında 3. vites motor kompresyonuyla Gökova Körfezi'nin turkuaz manzarasına kesintisiz iniş.",
                coords: 'Muğla / Sakar Geçidi (37.0558° N, 28.3486° E)',
                mapQuery: 'Sakar Gecidi Mugla'
            }
        ]
    },
    'route-2': {
        routeTitle: 'Eskişehir – Söğüt – Bilecik Kanyonları',
        subtitle: 'Söğüt Vadisi & Kanyon Geçişi (145 km)',
        statsBadge: '4 Durak • 2.5 Saat',
        fuel: '~5.7L / 100km',
        score: '8.9 / 10',
        recommendedTime: '07:00 Sabah',
        tactical: {
            maxElevation: '860 m (Söğüt Sırtı)',
            curveDensity: 'Orta – Dar Kanyon',
            gearNote: '2. & 3. Vites Teknik',
            surfaceGrip: 'Gölgeli Vadi Asfaltı',
            profileY: [145, 90, 165, 130]
        },
        stops: [
            {
                time: '07:00',
                shortLabel: 'Eskişehir',
                title: 'Eskişehir Batı Çıkışı & Offline Harita Yüklemesi',
                detail: 'Kanyon tabanlarında şebeke kesintilerine karşı bölge haritası çevrimdışı moda alındı, yakıt ikmali tamamlandı.',
                coords: 'Eskişehir Çıkışı (39.7820° N, 30.4800° E)',
                mapQuery: 'Eskisehir Turkiye'
            },
            {
                time: '08:00',
                shortLabel: 'Söğüt',
                title: 'Söğüt Ertuğrul Gazi Durağı & Tarih Molası',
                detail: 'Bozkırdan yeşile geçiş noktasında sabah çayı ve tarihi Söğüt merkezinde kısa yürüyüş.',
                coords: 'Söğüt / Bilecik (40.0186° N, 30.1819° E)',
                mapQuery: 'Sogut Bilecik Turkiye'
            },
            {
                time: '09:10',
                shortLabel: 'Bilecik Kanyonu',
                title: 'Bilecik Kanyonları Dar Vadi Virajları',
                detail: 'Yüksek kayalık duvarlar arasında yankılanan motor sesiyle 2. ve 3. vites kombinasyonlu teknik viraj sürüşü.',
                coords: 'Bilecik Kanyon Hattı (40.1451° N, 29.9799° E)',
                mapQuery: 'Bilecik Turkiye'
            },
            {
                time: '10:00',
                shortLabel: 'Pelitözü Gölpark',
                title: 'Pelitözü Gölpark Dinlenme & Soğutma Noktası',
                detail: 'Kanyon etabı sonunda göl kıyısında fren ve lastik kontrolü, seyir notlarının kaydı.',
                coords: 'Pelitözü / Bilecik (40.1810° N, 29.9600° E)',
                mapQuery: 'Pelitozu Goleti Bilecik'
            }
        ]
    },
    'route-3': {
        routeTitle: 'Eskişehir – Sivrihisar – Ankara Koridoru',
        subtitle: 'Sivrihisar Kayalıkları & Eymir Hattı (235 km)',
        statsBadge: '4 Durak • 2.8 Saat',
        fuel: '~5.9L / 100km',
        score: '9.4 / 10',
        recommendedTime: '16:00 Gün Batımı',
        tactical: {
            maxElevation: '1.070 m (Sivrihisar)',
            curveDensity: 'Düşük – Hızlı Akış',
            gearNote: '5. & 6. Vites Sabit Devir',
            surfaceGrip: 'Geniş Kuru Asfalt',
            profileY: [155, 110, 140, 125]
        },
        stops: [
            {
                time: '16:00',
                shortLabel: 'Eskişehir Doğu',
                title: 'Eskişehir Doğu Çıkışı & Bozkır Düzlüğü',
                detail: 'Akşamüstü güneşini arkamıza alarak geniş asfalt koridorunda sabit devir seyir başlangıcı.',
                coords: 'Eskişehir Doğu Hattı (39.7500° N, 30.6200° E)',
                mapQuery: 'Eskisehir Turkiye'
            },
            {
                time: '17:10',
                shortLabel: 'Sivrihisar',
                title: 'Sivrihisar Kayalıkları & Gün Batımı Fotoğraf Durağı',
                detail: 'Granit kayalıkların kehribar rengine büründüğü noktada tali yola girilerek gün batımı kareleri çekildi.',
                coords: 'Sivrihisar Kayalıkları (39.4500° N, 31.5333° E)',
                mapQuery: 'Sivrihisar Eskisehir'
            },
            {
                time: '18:05',
                shortLabel: 'Gordion Tali',
                title: 'Polatlı – Gordion Tali Hat Geçişi',
                detail: 'Ana otoyol kalabalığından sıyrılıp bozkırın dingin tali asfaltında akıcı sürüş.',
                coords: 'Polatlı Koridoru (39.5842° N, 32.1472° E)',
                mapQuery: 'Polatli Ankara'
            },
            {
                time: '18:50',
                shortLabel: 'Eymir Gölü',
                title: 'Ankara Eymir Gölü Dinlenme Hattı',
                detail: 'Orman içi virajlı inişle Eymir yakınlarında varış ve gece sürüşü telemetri kapanışı.',
                coords: 'Eymir Gölü / Ankara (39.8256° N, 32.8286° E)',
                mapQuery: 'Eymir Golu Ankara'
            }
        ]
    },
    'route-4': {
        routeTitle: 'D400 Sahil Yolu: Fethiye – Kalkan – Kaputaş – Kaş – Finike',
        subtitle: 'D400 Turkuaz Kıyı & Kaputaş Virajları (200 km)',
        statsBadge: '4 Durak • 3.5 Saat',
        fuel: '~6.0L / 100km',
        score: '9.8 / 10',
        recommendedTime: '08:00 Sabah',
        tactical: {
            maxElevation: '420 m (Kalkan Sırtı)',
            curveDensity: 'Çok Yüksek (Kıyı Falez)',
            gearNote: '3. & 4. Vites Akıcı',
            surfaceGrip: 'Yüksek Tutuşlu Sıcak Asfalt',
            profileY: [175, 100, 145, 180]
        },
        stops: [
            {
                time: '08:00',
                shortLabel: 'Fethiye',
                title: 'Fethiye Çıkışı & Seydikemer – Patara Koridoru',
                detail: 'D400 karayolu üzerinden sabah serinliğinde Fethiye’den çıkış; Xanthos ve Patara sapağında ilk kontrol.',
                coords: 'Fethiye / Muğla (36.6217° N, 29.1164° E)',
                mapQuery: 'Fethiye Mugla'
            },
            {
                time: '09:30',
                shortLabel: 'Kalkan',
                title: 'Kalkan Seyir Noktası & Kıyı İnişi Başlangıcı',
                detail: 'Yüksek falezlerden Akdeniz’in turkuaz koylarına inen 27 km’lik efsanevi Kalkan–Kaş kıyı virajlarına giriş.',
                coords: 'Kalkan / Antalya (36.2653° N, 29.4144° E)',
                mapQuery: 'Kalkan Antalya'
            },
            {
                time: '10:05',
                shortLabel: 'Kaputaş',
                title: 'Kaputaş Plajı Kanyon Köprüsü & Fotoğraf Durağı',
                detail: 'Kanyon ağzındaki Kaputaş Plajı seyir cebinde mola; dik kayalıklar ve turkuaz su kontrastının fotoğraflanması.',
                coords: 'Kaputaş Plajı / Kaş (36.2292° N, 29.4486° E)',
                mapQuery: 'Kaputas Plaji Kas'
            },
            {
                time: '11:30',
                shortLabel: 'Kaş – Finike',
                title: 'Kaş Antiphellos – Demre – Finike Sahil Virajları',
                detail: 'Kaş liman molası sonrası Kekova ve Demre üzerinden Finike narenciye bahçelerine uzanan kesintisiz sahil sürüşü.',
                coords: 'Kaş – Finike Hattı (36.2000° N, 29.6333° E)',
                mapQuery: 'Kas Antalya'
            }
        ]
    },
    'route-5': {
        routeTitle: 'D915 Bayburt – Of Yolu (Derebaşı Virajları & Soğanlı Geçidi)',
        subtitle: 'Derebaşı 13 Firkete Virajı & Soğanlı Dağı (106 km)',
        statsBadge: '4 Durak • 3.0 Saat',
        fuel: '~7.1L / 100km',
        score: '8.6 / 10',
        recommendedTime: '07:30 Açık Hava',
        tactical: {
            maxElevation: '2.035 m (Soğanlı)',
            curveDensity: 'Ekstrem (13 Firkete)',
            gearNote: '1. & 2. Vites Tork',
            surfaceGrip: 'Stabilize & Mıcır Zemin',
            profileY: [195, 110, 48, 120]
        },
        stops: [
            {
                time: '07:30',
                shortLabel: 'Çaykara',
                title: 'Of – Çaykara Vadisi Tırmanış Başlangıcı',
                detail: 'Karadeniz kıyısından Solaklı Vadisi boyunca tırmanış; lastik basıncı ve fren hidrolik kontrolü.',
                coords: 'Çaykara / Trabzon (40.6736° N, 40.2317° E)',
                mapQuery: 'Caykara Trabzon'
            },
            {
                time: '08:45',
                shortLabel: 'Derebaşı',
                title: 'Karaçam & Derebaşı Virajları Girişi',
                detail: 'Sarp dağ yamacına oyulmuş 13 keskin U virajının başladığı irtifa kapısı; 1. ve 2. vites tork disiplini.',
                coords: 'Derebaşı Virajları (40.5380° N, 40.2450° E)',
                mapQuery: 'Derebasi Virajlari Trabzon'
            },
            {
                time: '09:40',
                shortLabel: 'Soğanlı 2.035m',
                title: 'Soğanlı Dağı Geçidi Zirvesi (2.035m)',
                detail: 'Bulutların üzerindeki Soğanlı Geçidi zirvesinde motor ve fren soğutma molası; yayla sis manzarası.',
                coords: 'Soğanlı Geçidi (40.4850° N, 40.2680° E)',
                mapQuery: 'Soganli Gecidi Bayburt'
            },
            {
                time: '10:30',
                shortLabel: 'Bayburt',
                title: 'Bayburt Çoruh Vadisi İnişi',
                detail: 'Doğu Karadeniz neminden Doğu Anadolu platosuna geçiş ve Bayburt Kalesi önünde etap kapanışı.',
                coords: 'Bayburt Merkez (40.2552° N, 40.2249° E)',
                mapQuery: 'Bayburt Turkiye'
            }
        ]
    },
    'route-kapadokya': {
        routeTitle: 'Kapadokya Panoramik Rotası (Göreme – Uçhisar – Ürgüp – Avanos)',
        subtitle: 'Volkanik Vadiler & Şafak Balon Hattı (115 km)',
        statsBadge: '4 Durak • 1.8 Saat',
        fuel: '~5.8L / 100km',
        score: '9.5 / 10',
        recommendedTime: '05:30 Şafak',
        tactical: {
            maxElevation: '1.310 m (Uçhisar)',
            curveDensity: 'Orta (Vadi Kıvrımları)',
            gearNote: '3. & 4. Vites Akıcı',
            surfaceGrip: 'Kuru Volkanik Asfalt',
            profileY: [140, 88, 120, 155]
        },
        stops: [
            {
                time: '05:30',
                shortLabel: 'Göreme',
                title: 'Göreme Şafak Çıkışı & Balon Kalkış Seyri',
                detail: 'Gün doğmadan önce Göreme Açık Hava Vadisi’nden çıkış; gökyüzüne yükselen sıcak hava balonları altında serin sabah sürüşü.',
                coords: 'Göreme / Nevşehir (38.6431° N, 34.8289° E)',
                mapQuery: 'Goreme Nevsehir Turkiye'
            },
            {
                time: '06:10',
                shortLabel: 'Uçhisar',
                title: 'Uçhisar Kalesi & Güvercinlik Vadisi Geçişi',
                detail: 'Bölgenin en yüksek noktası Uçhisar sırtlarında panoramik vadi manzarası ve fotoğraf molası.',
                coords: 'Uçhisar / Nevşehir (38.6305° N, 34.8056° E)',
                mapQuery: 'Uchisar Kalesi Nevsehir'
            },
            {
                time: '06:55',
                shortLabel: 'Ürgüp',
                title: 'Ortahisar – Ürgüp – Kızılçukur Virajları',
                detail: 'Tüf kayalıklarının kızıl tonları arasında kıvrılan akıcı virajlar ve Ürgüp taş sokaklarında kahve molası.',
                coords: 'Ürgüp / Nevşehir (38.6317° N, 34.9114° E)',
                mapQuery: 'Urgup Nevsehir Turkiye'
            },
            {
                time: '07:45',
                shortLabel: 'Avanos',
                title: 'Kızılırmak & Avanos Çömlekçiler Kıyısı',
                detail: 'Paşabağ ve Zelve vadilerinden süzülerek Kızılırmak kıyısındaki Avanos’ta ring etabının tamamlanması.',
                coords: 'Avanos / Nevşehir (38.7150° N, 34.8469° E)',
                mapQuery: 'Avanos Nevsehir Turkiye'
            }
        ]
    },
    'route-6': {
        routeTitle: 'Uzungöl – Rize – Çamlıhemşin – Ayder & Pokut Yaylası',
        subtitle: 'Fırtına Vadisi & Pokut Bulut Denizi (210 km)',
        statsBadge: '4 Durak • 4.0 Saat',
        fuel: '~6.7L / 100km',
        score: '9.2 / 10',
        recommendedTime: '07:00 Sabah',
        tactical: {
            maxElevation: '2.032 m (Pokut)',
            curveDensity: 'Yüksek (Yayla Tırmanışı)',
            gearNote: '2. Vites Tork & 4x4/ADV',
            surfaceGrip: 'Nemli Asfalt + Stabilize',
            profileY: [150, 175, 115, 55]
        },
        stops: [
            {
                time: '07:00',
                shortLabel: 'Uzungöl',
                title: 'Uzungöl Sabah Çıkışı & Kıyı Bağlantısı',
                detail: 'Çam ormanları arasındaki Uzungöl’den sabah erken çıkış ve Rize Pazar–Ardeşen yönüne geçiş.',
                coords: 'Uzungöl / Trabzon (40.6190° N, 40.2900° E)',
                mapQuery: 'Uzungol Trabzon'
            },
            {
                time: '08:45',
                shortLabel: 'Fırtına Vadisi',
                title: 'Fırtına Vadisi & Çamlıhemşin Taş Köprüleri',
                detail: 'Coşkun akan Fırtına Deresi boyunca tarihi kemer köprüler eşliğinde virajlı vadi tırmanışı.',
                coords: 'Çamlıhemşin / Rize (41.0450° N, 41.0040° E)',
                mapQuery: 'Camlihemsin Rize'
            },
            {
                time: '09:50',
                shortLabel: 'Ayder 1.350m',
                title: 'Ayder Yaylası (1.350m) & Gelintülü Şelalesi',
                detail: 'Kaçkar Dağları eteklerindeki Ayder Yaylası’nda Rize çayı ve muhlama molası.',
                coords: 'Ayder Yaylası / Rize (40.9530° N, 41.1030° E)',
                mapQuery: 'Ayder Yaylasi Rize'
            },
            {
                time: '11:00',
                shortLabel: 'Pokut 2.032m',
                title: 'Pokut Yaylası Zirvesi (2.032m) Bulut Denizi',
                detail: '20 km’lik dağ yolu tırmanışıyla 2.032 metre rakımdaki Pokut sırtlarında bulut denizi seyri.',
                coords: 'Pokut Yaylası / Rize (40.9710° N, 41.0210° E)',
                mapQuery: 'Pokut Yaylasi Rize'
            }
        ]
    },
    'route-7': {
        routeTitle: 'Kemaliye (Eğin) Karanlık Kanyon Taş Yolu – Divriği & Arapgir',
        subtitle: 'Karanlık Kanyon 38 Kaya Tüneli (350 km)',
        statsBadge: '4 Durak • 5.5 Saat',
        fuel: '~6.8L / 100km',
        score: '9.1 / 10',
        recommendedTime: '08:00 Sabah',
        tactical: {
            maxElevation: '1.480 m (Kanyon Üstü)',
            curveDensity: 'Teknik (38 Kaya Tüneli)',
            gearNote: '1. & 2. Vites Kontrollü',
            surfaceGrip: 'Kaya Zemin & Asfalt',
            profileY: [120, 82, 145, 130]
        },
        stops: [
            {
                time: '08:00',
                shortLabel: 'Divriği',
                title: 'Divriği Ulu Camii & Kanyon Yaklaşımı',
                detail: 'Sivas Divriği’den hareket; Çaltı Çayı ve Fırat kolları boyunca Kemaliye kanyon hattına giriş.',
                coords: 'Divriği / Sivas (39.3710° N, 38.1140° E)',
                mapQuery: 'Divrigi Sivas'
            },
            {
                time: '10:30',
                shortLabel: 'Taş Yolu',
                title: 'Kemaliye Taş Yolu & Karanlık Kanyon Tünelleri',
                detail: 'Fırat Nehri’nden 500 metre yükselen dikey kayalara oyulmuş 9 km’lik Taş Yolu ve 38 doğal kaya tünelinden geçiş.',
                coords: 'Kemaliye Taş Yolu (39.2610° N, 38.4960° E)',
                mapQuery: 'Kemaliye Erzincan'
            },
            {
                time: '12:00',
                shortLabel: 'Apçağa Köyü',
                title: 'Kemaliye (Eğin) Tarihi Konakları & Apçağa Köyü',
                detail: 'Tarihi Eğin sokakları, Apçağa Köyü ve meşhur Lökhane molası.',
                coords: 'Apçağa / Kemaliye (39.2420° N, 38.5120° E)',
                mapQuery: 'Apcaga Kemaliye Erzincan'
            },
            {
                time: '13:45',
                shortLabel: 'Arapgir',
                title: 'Malatya Arapgir Millet Hanı & Kozluk Kanyonu',
                detail: 'Tarihi İpek Yolu durağı Arapgir’de mor reyhan çayı molası ve 350 km’lik kanyon etabının tamamlanması.',
                coords: 'Arapgir / Malatya (39.0430° N, 38.4950° E)',
                mapQuery: 'Arapgir Malatya'
            }
        ]
    },

    /* DÜNYA EFSANELERİ KRONOLOJİK TIMELINE'LARI */
    'world-tl-stelvio': {
        routeTitle: 'Stelvio Geçidi (Passo dello Stelvio) — İtalya',
        subtitle: '48 Numaralı Firkete & Doğu Alpleri Zirvesi (48 km)',
        statsBadge: '4 Durak • 1.8 Saat',
        fuel: '~7.8L / 100km',
        score: '9.9 / 10',
        recommendedTime: '06:15 Şafak',
        tactical: {
            maxElevation: '2.758 m (Stelvio)',
            curveDensity: 'Ekstrem (48 Firkete)',
            gearNote: '1. & 2. Vites Yüksek Tork',
            surfaceGrip: 'Soğuk Yüksek Alp Asfaltı',
            profileY: [195, 115, 42, 165]
        },
        stops: [
            {
                time: '06:15',
                shortLabel: 'Prato (915m)',
                title: 'Prato allo Stelvio — Kuzey Rampası Başlangıcı',
                detail: 'Güney Tirol vadisinde motor yağ sıcaklığı 90°C’ye ulaştığında 48 numaralı firkete tırmanışına trafik açılmadan giriş.',
                coords: 'Prato allo Stelvio (46.6177° N, 10.5916° E)',
                mapQuery: 'Prato allo Stelvio Italy'
            },
            {
                time: '06:50',
                shortLabel: 'Trafoi (1.543m)',
                title: 'Trafoi Orman Etabı & İlk 20 Firkete',
                detail: 'Çam ormanlarının bittiği ve Ortler Buzulu’nun tüm görkemiyle karşınıza çıktığı orta tırmanış bandı.',
                coords: 'Trafoi / Stelvio (46.5517° N, 10.5092° E)',
                mapQuery: 'Trafoi Stelvio Italy'
            },
            {
                time: '07:25',
                shortLabel: 'Zirve 2.758m',
                title: 'Passo dello Stelvio Zirvesi & Tibethütte Terası',
                detail: '2.758 metre irtifada fren soğutma molası, üst üste dizilmiş 48 virajın efsanevi kuş bakışı fotoğrafı.',
                coords: 'Passo dello Stelvio (46.5283° N, 10.4578° E)',
                mapQuery: 'Passo dello Stelvio Italy'
            },
            {
                time: '08:05',
                shortLabel: 'Bormio (1.225m)',
                title: 'Bormio Güney İnişi — Kaya Tünelleri & Hızlı Akış',
                detail: 'İsviçre Umbrail sapağını geçip Bormio’nun geniş, akıcı virajlarından vadiye motor kompresyonuyla süzülüş.',
                coords: 'Bormio / Lombardiya (46.4682° N, 10.3712° E)',
                mapQuery: 'Bormio Italy'
            }
        ]
    },
    'world-tl-transfagarasan': {
        routeTitle: 'Transfăgărășan Otoyolu (DN7C) — Romanya',
        subtitle: 'Karpat Zirvesi, Bâlea Gölü & Vidraru Barajı (90 km)',
        statsBadge: '4 Durak • 2.6 Saat',
        fuel: '~7.4L / 100km',
        score: '9.9 / 10',
        recommendedTime: '07:00 Sabah',
        tactical: {
            maxElevation: '2.042 m (Bâlea)',
            curveDensity: 'Çok Yüksek (Viyadük + S)',
            gearNote: '2. & 3. Vites Dinamik',
            surfaceGrip: 'Dağ Asfaltı & Nemli Tünel',
            profileY: [185, 118, 52, 155]
        },
        stops: [
            {
                time: '07:00',
                shortLabel: 'Cârțișoara',
                title: 'Cârțișoara Kuzey Kapısı & Tırmanış',
                detail: 'Transilvanya düzlüklerinden Karpat duvarına ani yükseliş; asfalt ısınıp viraj ritmi hızla sıkılaşır.',
                coords: 'Cârțișoara / Sibiu (45.7261° N, 24.5736° E)',
                mapQuery: 'Cartisoara Romania'
            },
            {
                time: '07:45',
                shortLabel: 'Bâlea Şelalesi',
                title: 'Bâlea Cascadă & İkonik Viyadük S-Virajları',
                detail: 'Top Gear çekimlerinin yapıldığı açık vadi S-virajları; aşağıda uzanan tüm asfalt şeridi görüş açınızda.',
                coords: 'Bâlea Şelalesi (45.6317° N, 24.6147° E)',
                mapQuery: 'Balea Waterfall Transfagarasan'
            },
            {
                time: '08:25',
                shortLabel: 'Bâlea Gölü 2.042m',
                title: 'Bâlea Buzul Gölü & 884m Zirve Tüneli',
                detail: '2.042 m irtifadaki buzul gölünde kahve molası ve ardından Karpatlar’ın güney yüzüne açılan karanlık zirve tüneli.',
                coords: 'Bâlea Lake (45.6042° N, 24.6144° E)',
                mapQuery: 'Balea Lake Romania'
            },
            {
                time: '09:35',
                shortLabel: 'Vidraru Barajı',
                title: 'Vidraru Baraj Gölü & Poenari Kalesi',
                detail: '166 metre yüksekliğindeki kemer baraj duvarı üzerinden geçip Argeș vadisine iniş.',
                coords: 'Vidraru Dam (45.3663° N, 24.6305° E)',
                mapQuery: 'Vidraru Dam Romania'
            }
        ]
    },
    'world-tl-grossglockner': {
        routeTitle: 'Grossglockner Yüksek Alp Yolu — Avusturya',
        subtitle: '36 Viraj, Edelweißspitze & Pasterze Buzulu (48 km)',
        statsBadge: '4 Durak • 1.5 Saat',
        fuel: '~6.9L / 100km',
        score: '9.8 / 10',
        recommendedTime: '06:45 Şafak',
        tactical: {
            maxElevation: '2.571 m (Edelweiß)',
            curveDensity: 'Yüksek (36 Geniş Viraj)',
            gearNote: '3. Vites Akıcı Ritim',
            surfaceGrip: 'Pist Kalitesi Alp Asfaltı',
            profileY: [180, 48, 68, 150]
        },
        stops: [
            {
                time: '06:45',
                shortLabel: 'Ferleiten',
                title: 'Fusch / Ferleiten Gişesi & Kuzey Tırmanışı',
                detail: 'Mükemmel zemin tutuşuna sahip geniş Alp virajlarıyla ilk 1.200 metrelik irtifa kazanımı.',
                coords: 'Ferleiten (47.1672° N, 12.8136° E)',
                mapQuery: 'Ferleiten Grossglockner Austria'
            },
            {
                time: '07:20',
                shortLabel: 'Edelweiß 2.571m',
                title: 'Edelweißspitze Panoramik Kule (2.571m)',
                detail: 'Arnavut kaldırımlı yan çıkışla yolun en yüksek noktasına ulaşım ve 30’dan fazla Alp zirvesine 360° bakış.',
                coords: 'Edelweißspitze (47.1235° N, 12.8312° E)',
                mapQuery: 'Edelweissspitze Austria'
            },
            {
                time: '07:50',
                shortLabel: 'Hochtor 2.504m',
                title: 'Hochtor Geçidi & Kaiser-Franz-Josefs-Höhe',
                detail: '3.798 m Grossglockner zirvesinin ve Pasterze Buzulu’nun karşısında Alp dağ sıçanlarıyla mola.',
                coords: 'Kaiser-Franz-Josefs-Höhe (47.0744° N, 12.7511° E)',
                mapQuery: 'Kaiser-Franz-Josefs-Hohe Austria'
            },
            {
                time: '08:20',
                shortLabel: 'Heiligenblut',
                title: 'Heiligenblut Güney İnişi',
                detail: 'Karintiya vadisinin yeşil meralarına ve ikonik sivri kuleli Heiligenblut köyüne akıcı iniş.',
                coords: 'Heiligenblut (47.0394° N, 12.8419° E)',
                mapQuery: 'Heiligenblut Austria'
            }
        ]
    },
    'world-tl-trollstigen': {
        routeTitle: 'Trollstigen (Trollerin Merdiveni) & Geiranger — Norveç',
        subtitle: '11 Firkete, Stigfossen Şelalesi & Fiyortlar (106 km)',
        statsBadge: '4 Durak • 2.8 Saat',
        fuel: '~6.5L / 100km',
        score: '9.7 / 10',
        recommendedTime: '08:00 Sabah',
        tactical: {
            maxElevation: '858 m (Trollstigen)',
            curveDensity: 'Ekstrem (%10 Eğim)',
            gearNote: '1. & 2. Vites Kontrollü',
            surfaceGrip: 'Islak / Serpintili Asfalt',
            profileY: [195, 118, 65, 185]
        },
        stops: [
            {
                time: '08:00',
                shortLabel: 'Åndalsnes',
                title: 'Åndalsnes & Isterdalen Vadisi Girişi',
                detail: 'Romsdal fiyordundan dik granit duvarlarla çevrili Isterdalen tabanına giriş.',
                coords: 'Åndalsnes (62.5675° N, 7.6870° E)',
                mapQuery: 'Andalsnes Norway'
            },
            {
                time: '08:40',
                shortLabel: 'Stigfossen',
                title: 'Stigfossen 320m Şelale Köprüsü & 11 Firkete',
                detail: 'Su serpintisi altında %10 eğimli 11 keskin viraj ve dikey kaya duvarı tırmanışı.',
                coords: 'Trollstigen (62.4562° N, 7.6673° E)',
                mapQuery: 'Trollstigen Norway'
            },
            {
                time: '09:15',
                shortLabel: 'Zirve Teras',
                title: 'Trollstigen Cam Seyir Platformu (858m)',
                detail: 'Uçurum üzerine uzanan mimari seyir terasından tüm vadiyi ve tırmanılan virajları izleme.',
                coords: 'Trollstigen Plateau (62.4533° N, 7.6639° E)',
                mapQuery: 'Trollstigen Viewpoint Norway'
            },
            {
                time: '10:45',
                shortLabel: 'Geiranger',
                title: 'Ørnevegen (Kartal Yolu) & Geiranger Fiyordu',
                detail: '11 kartal virajıyla UNESCO mirası Geiranger Fiyordu’nun zümrüt sularına iniş.',
                coords: 'Geiranger (62.1008° N, 7.2059° E)',
                mapQuery: 'Geirangerfjord Norway'
            }
        ]
    },
    'world-tl-amalfi': {
        routeTitle: 'Amalfi Sahil Yolu (SS163 Amalfitana) — İtalya',
        subtitle: 'Tiren Falezleri, Positano & Ravello (55 km)',
        statsBadge: '4 Durak • 2.2 Saat',
        fuel: '~6.2L / 100km',
        score: '9.6 / 10',
        recommendedTime: '07:00 Sabah',
        tactical: {
            maxElevation: '350 m (Ravello)',
            curveDensity: 'Çok Yüksek (Kör Falez)',
            gearNote: '2. & 3. Vites Hassas',
            surfaceGrip: 'Dar Kıyı Asfaltı',
            profileY: [165, 130, 155, 95]
        },
        stops: [
            {
                time: '07:00',
                shortLabel: 'Sorrento',
                title: 'Sorrento Çıkışı & SS163 Falez Girişi',
                detail: 'Tur otobüsleri yola çıkmadan Sorrento yarımadasını aşıp güney falezlerine iniş.',
                coords: 'Sorrento (40.6263° N, 14.3758° E)',
                mapQuery: 'Sorrento Italy'
            },
            {
                time: '07:40',
                shortLabel: 'Positano',
                title: 'Positano Dikey Kasaba Panoraması',
                detail: 'Denize basamak gibi inen pastel evler ve limon kokulu kaya virajları.',
                coords: 'Positano (40.6281° N, 14.4850° E)',
                mapQuery: 'Positano Amalfi Coast Italy'
            },
            {
                time: '08:25',
                shortLabel: 'Amalfi',
                title: 'Fiordo di Furore Köprüsü & Amalfi Limanı',
                detail: 'Kaya yarığı üzerindeki ikonik Furore kemer köprüsü geçişi ve Amalfi’de espresso molası.',
                coords: 'Amalfi (40.6340° N, 14.6027° E)',
                mapQuery: 'Amalfi Italy'
            },
            {
                time: '09:15',
                shortLabel: 'Ravello',
                title: 'Ravello Zirvesi (350m) & Vietri İnişi',
                detail: 'Kıyıdan 350 m yukarıdaki Ravello teraslarına tırmanış ve Salerno Körfezi’ne final.',
                coords: 'Ravello (40.6490° N, 14.6128° E)',
                mapQuery: 'Ravello Italy'
            }
        ]
    },
    'world-tl-pch': {
        routeTitle: 'Pacific Coast Highway (CA-1) — Big Sur, ABD',
        subtitle: 'Monterey, Bixby Köprüsü & Big Sur Kıyısı (750 km)',
        statsBadge: '4 Durak • 3–4 Gün',
        fuel: '~6.7L / 100km',
        score: '9.8 / 10',
        recommendedTime: '09:00 Kıyı Sisi Sonrası',
        tactical: {
            maxElevation: '310 m (Big Sur)',
            curveDensity: 'Orta – Akıcı Falez',
            gearNote: '4. Vites Grand Touring',
            surfaceGrip: 'Geniş Kıyı Asfaltı',
            profileY: [175, 120, 100, 170]
        },
        stops: [
            {
                time: '09:00',
                shortLabel: 'Monterey',
                title: 'Monterey & Carmel-by-the-Sea Çıkışı',
                detail: 'Pasifik kıyısının en görkemli etabı Big Sur öncesi son yakıt ikmali ve 17-Mile Drive bağlantısı.',
                coords: 'Monterey / CA (36.6002° N, 121.8947° W)',
                mapQuery: 'Monterey California'
            },
            {
                time: '10:00',
                shortLabel: 'Bixby Köprüsü',
                title: 'Bixby Creek Köprüsü & Hurricane Point',
                detail: '1932 yapımı 85 metrelik beton kemer köprü önünde fotoğraf molası ve okyanus falezlerine yükseliş.',
                coords: 'Bixby Creek Bridge (36.3714° N, 121.9017° W)',
                mapQuery: 'Bixby Creek Bridge California'
            },
            {
                time: '11:30',
                shortLabel: 'McWay Falls',
                title: 'Big Sur Kızılçam Ormanları & McWay Şelalesi',
                detail: 'Doğrudan Pasifik koyuna dökülen 24 metrelik McWay Şelalesi ve Ragged Point virajları.',
                coords: 'McWay Falls (36.1578° N, 121.6722° W)',
                mapQuery: 'McWay Falls Big Sur California'
            },
            {
                time: '15:00',
                shortLabel: 'Santa Barbara',
                title: 'Morro Bay – Santa Barbara Gün Batımı Finali',
                detail: 'Kıyı sarp kayalıklarından güney Kaliforniya’nın palmiyeli bulvarlarına altın saat inişi.',
                coords: 'Santa Barbara (34.4208° N, 119.6982° W)',
                mapQuery: 'Santa Barbara California'
            }
        ]
    },
    'world-tl-greatocean': {
        routeTitle: 'Great Ocean Road (B100) — Avustralya',
        subtitle: 'Torquay, Otway Ormanı & On İki Havari (243 km)',
        statsBadge: '4 Durak • 2–3 Gün',
        fuel: '~6.1L / 100km',
        score: '9.7 / 10',
        recommendedTime: '08:30 Sabah',
        tactical: {
            maxElevation: '280 m (Otway)',
            curveDensity: 'Orta – Kıyı Virajı',
            gearNote: '3. & 4. Vites Akıcı',
            surfaceGrip: 'Kusursuz Kıyı Asfaltı',
            profileY: [175, 140, 95, 165]
        },
        stops: [
            {
                time: '08:30',
                shortLabel: 'Torquay',
                title: 'Torquay & Memorial Arch Tarihi Kapısı',
                detail: 'Sörf başkenti Torquay’den çıkış ve Great Ocean Road anıt kemerinden kıyı etabına giriş.',
                coords: 'Torquay / VIC (38.3316° S, 144.3257° E)',
                mapQuery: 'Memorial Arch Great Ocean Road Australia'
            },
            {
                time: '10:00',
                shortLabel: 'Lorne – Apollo',
                title: 'Lorne – Kennett River – Apollo Bay Falezleri',
                detail: 'Bir yanda okaliptüs ormanları diğer yanda Güney Okyanusu dalgalarıyla ritmik kıyı virajları.',
                coords: 'Apollo Bay (38.7586° S, 143.6716° E)',
                mapQuery: 'Apollo Bay Great Ocean Road'
            },
            {
                time: '12:15',
                shortLabel: 'Otway Ormanı',
                title: 'Great Otway Milli Parkı Yağmur Ormanı Geçişi',
                detail: 'Dev eğrelti otları ve yüzyıllık okaliptüs tünelleri içinde kıvrılan iç tırmanış etabı.',
                coords: 'Great Otway NP (38.7745° S, 143.5540° E)',
                mapQuery: 'Great Otway National Park Australia'
            },
            {
                time: '16:30',
                shortLabel: '12 Apostles',
                title: 'Twelve Apostles & Loch Ard Gorge Gün Batımı',
                detail: 'Okyanustan yükselen 45 metrelik kalker sütunlarda altın saat finali.',
                coords: 'Twelve Apostles (38.6659° S, 143.1051° E)',
                mapQuery: 'Twelve Apostles Victoria Australia'
            }
        ]
    },
    'world-tl-karakoram': {
        routeTitle: 'Karakoram Otoyolu (N-35) — Pakistan / Çin',
        subtitle: 'Hunza Vadisi, Passu & 4.714 m Khunjerab (1.300 km)',
        statsBadge: '4 Durak • 6–8 Gün',
        fuel: '~7.5L / 100km',
        score: '9.5 / 10',
        recommendedTime: '06:00 Şafak',
        tactical: {
            maxElevation: '4.714 m (Khunjerab)',
            curveDensity: 'Yüksek (Vadi & Geçit)',
            gearNote: '2. & 3. Vites Yüksek İrtifa',
            surfaceGrip: 'Dağ Asfaltı / Kaya Riski',
            profileY: [185, 130, 95, 36]
        },
        stops: [
            {
                time: 'Gün 1',
                shortLabel: 'Gilgit (1.500m)',
                title: 'Gilgit & Üç Dağ Silsilesi Kavşağı',
                detail: 'Himalaya, Karakoram ve Hindukuş silsilelerinin kesiştiği noktada yüksek irtifa öncesi ikmal.',
                coords: 'Gilgit / Pakistan (35.9208° N, 74.3080° E)',
                mapQuery: 'Gilgit Pakistan'
            },
            {
                time: 'Gün 2',
                shortLabel: 'Hunza (2.438m)',
                title: 'Karimabad & Rakaposhi (7.788m) Seyir Noktası',
                detail: 'Hunza Vadisi’nin dik yamaçlarından 7.788 metrelik Rakaposhi duvarını selamlama ve irtifa uyumu.',
                coords: 'Hunza Valley (36.3167° N, 74.6500° E)',
                mapQuery: 'Hunza Valley Pakistan'
            },
            {
                time: 'Gün 3',
                shortLabel: 'Passu (2.500m)',
                title: 'Attabad Turkuaz Gölü & Passu Konileri',
                detail: 'Dağ tünellerinden geçip Attabad Gölü ve testere dişli Passu Katedral zirvelerinin önünden kuzeye tırmanış.',
                coords: 'Passu Cones (36.4639° N, 74.8920° E)',
                mapQuery: 'Passu Cones Pakistan'
            },
            {
                time: 'Gün 4',
                shortLabel: 'Khunjerab 4.714m',
                title: 'Khunjerab Geçidi (4.714m) — Dünyanın Çatısı',
                detail: 'Gezegenin en yüksek asfalt uluslararası sınır geçidinde oksijenin yarıya indiği unutulmaz zirve finali.',
                coords: 'Khunjerab Pass (36.8500° N, 75.4278° E)',
                mapQuery: 'Khunjerab Pass'
            }
        ]
    }
};
