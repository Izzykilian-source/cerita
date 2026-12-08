// Daftar cerita Rumah Cerita (123 cerita lintas 9 genre dengan alur & twist beragam).
// t = judul, k = genre, m = menit baca, q = obrolan ringan, p = paragraf
const S = [
  {
    t: "Bintang yang Takut Gelap",
    k: "Dongeng",
    m: 3,
    q: "Kalau gelap itu bukan musuh, kira-kira benda apa lagi yang kelihatan keren justru saat malam?",
    p: [
      "\"Matiin lampunya, dong! Eh, jangan! Nyalain lagi!\" Kerlip, bintang paling kecil di gugus selatan, menutupi kedua matanya dengan tangan cahaya setiap pukul enam sore.",
      "Bulan sampai geleng-geleng kepala melihat kelakuan tetangganya itu. \"Kerlip, kamu itu bintang. Tugasmu memang kerja shift malam.\"",
      "\"Justru itu masalahnya!\" bisik Kerlip gemetar. \"Siang hari kan ramai, ada awan, ada burung, ada matahari. Begitu malam, langitnya hitam pekat semua! Bagaimana kalau aku sendirian di atas sini dan ada monster ruang angkasa mengintip?\"",
      "Bulan tidak langsung ceramah. Ia cuma menggeser awan tipis ke samping lalu menunjuk ke bawah, tepat ke jalan setapak berkabut di sebuah kampung bumi.",
      "Di sana, seorang anak kecil baru pulang dari rumah nenek sambil memeluk boneka kelinci, langkahnya ragu-ragu menatap jalan yang gelap. Tiba-tiba anak itu mendongak, menunjuk tepat ke arah Kerlip, lalu berseru lega: \"Lihat, Bu! Bintang kecilnya sudah nyala! Sekarang aku berani jalan!\"",
      "Kerlip langsung menegakkan punggungnya sampai cahayanya berkedip dua kali lebih terang—bahkan agak kegedean sampai Bulan harus menyipitkan mata.",
      "\"Oke, gelapnya boleh tetap di sini,\" gumam Kerlip sok gagah. \"Tapi kalau aku berkedip tiga kali, itu artinya aku lagi menyapa anak di bawah sana, bukan gemetar, ya!\""
    ]
  },
  {
    t: "Garpu yang Takut Mi Goreng",
    k: "Cerita Kocak",
    m: 3,
    q: "Menurutmu lebih gampang makan mi goreng pakai garpu, sendok, atau sumpit?",
    p: [
      "Namaku Garpu Perak, empat gigi mengilap, pegangan elegan. Di rak dapur aku paling disegani—kecuali tiap Minggu malam, saat Ibu membuka bungkus mi goreng.",
      "Aku punya rahasia memalukan: aku geli setengah mati setiap melilit mi! Mi itu licin, kenyal, dan suka menggeliat seperti cacing karet yang baru menang lomba senam.",
      "Ronde pertama dimulai. Kiki, pemilikku yang berusia tujuh tahun, menusukkan aku ke tengah piring. Aku mencoba jurus 'Putaran Tornado'. Satu gulungan raksasa seukuran bola tenis berhasil kuangkat... lalu karena terlalu berat, PLOK! Gulungan itu mendarat tepat di atas kepala brokoli dan mencipratkan kecap ke hidung Kiki.",
      "\"Aduh!\" seru Kiki. Sumpit Bambu di sebelah tempat tisu sudah terbahak-bahak sampai hampir terguling dari meja.",
      "Ronde kedua, aku pakai jurus 'Serangan Pelan'. Kali ini berhasil naik sampai dua senti dari mulut Kiki—lalu ujung mi paling panjang melorot, menarik seluruh gulungan ikut meluncur SLUUURP balik ke piring! Kiki cemberut dan mulai meraih sendok.",
      "Aku pasrah. Tamatlah riwayatku sebagai alat makan kebanggaan dapur.",
      "Eh, tunggu! Kiki ternyata tidak menyingkirkanku. Dengan tangan kiri ia mengambil sendok untuk mi, lalu tangan kanannya menggenggamku erat untuk menusuk bakso goreng dan telur mata sapi! Ternyata aku memang bukan prajurit mi—aku spesialis bakso!"
    ]
  },
  {
    t: "Jejak Tepung Misterius di Dapur Pagi",
    k: "Misteri",
    m: 3,
    q: "Kalau kamu jadi Detektif Raka, petunjuk mana yang paling cepat membongkar pelakunya?",
    p: [
      "Pukul enam pagi, Ibu berdiri mematung di depan meja dapur sambil menunjuk lantai ubin. Sekantong tepung terigu terguling, dan dari kaki meja terbentang deretan jejak kaki putih mungil menuju ruang tengah.",
      "\"Jangan ada yang melangkah!\" teriak Raka yang baru muncul memakai celana piyama roket dan langsung mengambil kaca pembesar plastik dari tas sekolahnya.",
      "Petunjuk pertama: jejaknya tidak punya garis sol sandal, melainkan satu bantalan bulat besar dengan empat titik kecil di depan. Petunjuk kedua: di dekat kaki kursi, ada tiga butir remah ikan asin yang ikut tercecer. Petunjuk ketiga: jejaknya tidak berhenti di lantai—tapi memanjat ke atas sofa!",
      "\"Pelakunya pasti pendek, berbulu, suka ikan, dan lupa mengelap kaki!\" simpul Raka mantap.",
      "Ia mengikuti jejak putih itu melingkari meja makan, melewati pot lidah mertua, hingga berhenti tepat di depan keranjang cucian yang bergoyang pelan.",
      "Raka mengendap, lalu menyibak kain handuk di atas keranjang. \"AHA! Kena kamu—\" ucapannya terputus.",
      "Di dalam keranjang bukan cuma ada Moci si kucing putih tetangga yang berkumis tepung. Di sebelahnya ada adik bayi Raka yang tertawa girang sambil menepuk-nepuk kaki Moci... yang ternyata sejak tadi dipakai adik untuk mengecap lantai seperti stempel!"
    ]
  },
  {
    t: "Landak yang Ingin Memeluk Balon",
    k: "Fabel",
    m: 3,
    q: "Kalau kamu diundang ke pesta Koko, permainan apa yang paling aman dimainkan bareng Lilo si Landak?",
    p: [
      "Aturan pesta ulang tahun Koko si Kelinci sebenarnya sederhana: boleh makan wortel sepuasnya, dilarang menginjak ekor musang, dan tolong jangan biarkan Lilo si Landak mendekati tiang balon.",
      "Lilo mengerti aturan itu. Ia duduk manis paling pojok di atas tunggul kayu, memegangi gelas jus apel dengan kedua kaki depannya sambil menatap balon merah besar yang melayang di tengah lapangan.",
      "\"Cuma menyentuh pakai ujung hidung pasti tidak meletus, kan?\" pikir Lilo. Hidungnya kan lunak, bukan duri!",
      "Pelan-pelan Lilo berjalan mendekat saat semua hewan sedang sibuk lomba makan kue wortel. Satu langkah. Dua langkah. Hidungnya sudah berjarak sejengkal dari balon merah yang mengilap.",
      "Tepat saat itu, angin sore iseng bertiup dari balik semak, mendorong balon itu berputar... langsung ke punggung Lilo! DOR!!",
      "Semua tupai melompat naik ke dahan pohon, sementara Koko terdiam menatap serpihan karet merah di rumput. Wajah Lilo langsung memerah seperti tomat.",
      "Namun bukannya marah, Koko malah mengambil karung goni kosong, mengisinya penuh dengan daun kering empuk, lalu menggambar wajah tersenyum di karung itu dengan arang. \"Nih, Lilo! Balon anti-meletus khusus buat dipeluk sepuasnya!\" Sejak sore itu, karung daun Koko jadi mainan paling laris di seluruh pesta."
    ]
  },
  {
    t: "Toples Selai yang Bisa Bersin",
    k: "Fantasi",
    m: 3,
    q: "Kira-kira aturan aneh apa lagi yang ada di dapur rumah Kakek Bima?",
    p: [
      "Di pintu kulkas rumah Kakek Bima tertempel catatan kuning: 'PERINGATAN: JANGAN GOYANGKAN TOPLES SELAI STROBERI DI HARI SELASA!'",
      "Bagi anak usia tujuh tahun seperti Dira, tulisan 'DILARANG' sama artinya dengan 'HARUS DICOBA SEKARANG JUGA'. Begitu Kakek keluar menyiram cabai, Dira menyelinap ke rak dapur, mengulurkan jari telunjuknya, lalu menyentil tutup toples itu sekali. Ting!",
      "Awalnya tidak ada apa-apa. Dira kecewa—lalu menggoyangkan toplesnya agak keras. Klink-klonk!",
      "Dari dalam selai merah muncul gelembung raksasa. Tutup sengnya bergetar hebat, lalu terdengar suara nyaring seperti terompet mini: \"HAT-SYIIII!\"",
      "BLUB! Tutup toples terbang menghantam lampu dapur, dan semburan selai stroberi wangi kayu manis meluncur keluar membentuk awan merah muda tepat ke wajah... Kakek Bima, yang ternyata baru masuk lewat pintu belakang membawa sepiring roti tawar!",
      "Dira memejamkan mata bersiap dimarahi habis-habisan. Namun yang terdengar malah suara Kakek menjilat ujung kumisnya sendiri.",
      "\"Hmm, selai hari Selasa memang paling enak pas baru bersin,\" kata Kakek tenang sambil mengoleskan selai dari pipinya ke roti tawar Dira. \"Lain kali goyangkan di atas piring, ya, biar nggak boros!\""
    ]
  },
  {
    t: "Misi Rahasia Membersihkan Kamar",
    k: "Cerpen",
    m: 3,
    q: "Kalau ada catatan tempel di kamarmu dari kakak atau adik, biasanya isinya soal apa?",
    p: [
      "Berikut adalah laporan resmi lewat catatan tempel warna kuning yang ditempel di pintu kamar Naya pada hari Sabtu pukul sembilan pagi:",
      "Catatan 1 (Kak Rio): 'PERHATIAN! Lantai kamar ini telah dikuasai pasukan balok kayu dan tiga kaus kaki hilang. Jika tidak dibereskan dalam 15 menit, seluruh boneka kelinci akan disita untuk naik pesawat ke luar angkasa!'",
      "Catatan 2 (Naya): 'Tidak bisa! Saya sedang sakit kaki mendadak. Lagipula kaus kaki biru di bawah meja itu punya Kak Rio sendiri yang lupa dicuci sejak Kamis!'",
      "Catatan 3 (Kak Rio): 'Koreksi: kaus kaki itu sedang dalam misi penyamaran. Baiklah, Agen Naya ditawari kerja sama: Kakak bereskan balok kayu, Naya lipat selimut. Hadiah misi: es krim cokelat di kulkas!'",
      "Catatan 4 (Naya): 'Es krim rasa vanila tambah meses boleh?'",
      "Catatan 5 (Kak Rio): 'Disetujui! Waktu dimulai sekarang. Tiga, dua, satu!'",
      "Catatan 6 (Ibu, ditempel pukul 09.12): 'Kamar sudah bersih mengilap! Ngomong-ngomong, es krimnya tadi pagi habis dimakan Ayah. Sebagai gantinya, Ibu buatkan pancake pisang hangat. Cepat turun ke dapur sebelum dimakan Ayah lagi!'"
    ]
  },
  {
    t: "Peta Rahasia di Balik Kertas Kado",
    k: "Misteri",
    m: 4,
    q: "Kalau kamu menyembunyikan kapsul waktu di halaman rumah, barang apa yang bakal kamu masukkan?",
    p: [
      "Sena menemukan peta tua di bagian dalam kertas kado bekas yang tersimpan di gudang. Ada gambar pohon jambu, tiga batu bata miring, dan tanda silang merah besar di dekat pagar bambu belakang rumah.",
      "\"Pasti ini harta karun perompak yang nyasar ke komplek!\" bisik Sena kepada adiknya, Nara. Mereka langsung mengambil sendok semen, senter, dan topi kertas koran.",
      "Sepuluh langkah ke selatan dari pohon jambu. Belok kiri melewati pot lidah mertua. Berhenti tepat di antara tiga batu bata berlumut! Dengan napas tertahan, Sena menggali tanah gembur pelan-pelan.",
      "Krek! Ujung sendok mengenai kaleng biskuit besi yang dibungkus plastik rapat. Saat tutupnya dibuka paksa, tidak ada koin emas atau mahkota raja.",
      "Di dalamnya tersimpan dua kelereng mata kucing, kompas mini berkarat, dan secarik surat bertanggal dua puluh lima tahun lalu: 'Buat siapa pun yang menggali di sini: jangan bilang Ibu kalau kelereng ini kugali pas lagi disuruh tidur siang. — Budi, umur 9 tahun.'",
      "Sena dan Nara melongo. \"Siapa Budi?\" tanya Nara bingung. Saat mereka berlari menunjukkan foto kecil di dalam kaleng itu ke ruang tamu, Ayah yang sedang minum kopi langsung tersedak!",
      "\"Lho?! Ini kan kalengku waktu kecil sebelum pindah kota—kok bisa ketemu lagi di rumah kakek?!\" Ternyata nama panggilan Ayah waktu SD memang Budi—dan ia baru ingat pernah menguburnya pas liburan di rumah Kakek dulu!"
    ]
  },
  {
    t: "Bebek yang Memakai Sepatu Bot Kuning",
    k: "Cerita Kocak",
    m: 3,
    q: "Pernahkah kamu memakai barang yang keren kelihatannya, tapi ternyata malah bikin susah gerak?",
    p: [
      "Semua bermula ketika Kwek si Bebek Putih menemukan sepasang sepatu bot karet kuning seukuran kakinya di dekat pagar kebun. Begitu dipakai: PLOK! Keren sekali!",
      "\"Lihat nih, teman-teman!\" seru Kwek sambil berjalan melintasi genangan lumpur dengan dagu terangkat tinggi. \"Tidak ada lumpur di sela jari! Aku bebek paling rapi sedunia!\"",
      "Bebek-bebek lain melongo kagum. Kwek makin besar kepala. Saat melihat teman-temannya berlari menuju kolam untuk lomba menyelam mencari selada air, Kwek ikut melompat gagah dari atas batu: \"MINGGIR, SEPATU KILAT MAU LEWAT! BYUUUR!\"",
      "Tepat tiga detik setelah mendarat di air, senyum Kwek langsung hilang.",
      "Sepatu bot karetnya penuh terisi air kolam! Bukannya berenang melesat, kedua kaki Kwek terasa seperti diikat dua batu kali. Setiap ia mengayuh ke depan, pantatnya malah terdongak ke atas dan kepalanya berputar ke kiri seperti gasing rusak!",
      "\"Tolong! Sepatuku mau berenang ke dasar kolam!\" teriak Kwek panik sambil mengepakkan sayap heboh.",
      "Akhirnya dua bebek tetangga menarik ekornya ke tepi kolam. Kwek langsung melepas sepatu bot kuningnya dan menendangnya ke dekat pagar—lalu sore harinya ia baru tahu sepatu bot itu kini dipakai Tikus Sawah sebagai kolam renang pribadi!"
    ]
  },
  {
    t: "Katak yang Suka Membaca Peta Bintang",
    k: "Alam & Sains",
    m: 3,
    q: "Rasi bintang bentuk apa yang paling mudah kamu bayangkan saat melihat langit malam?",
    p: [
      "Di Kolam Teratai, katak yang normal harusnya sibuk menyanyi: KUNGKONG, KUNGKONG! Tapi Kiki malah duduk diam di daun teratai paling lebar sambil menggambar titik-titik di lumpur pakai ranting.",
      "\"Kamu gambar nyamuk lagi ya?\" tanya Katak Gemuk sambil menguap.",
      "\"Bukan! Ini Rasi Sendok Sup, dan di sebelahnya ada Rasi Layangan,\" jawab Kiki serius sambil menunjuk langit malam. \"Lihat tiga bintang sejajar itu? Itu penunjuk arah utara. Malam ini mereka tepat di atas pohon beringin tua.\"",
      "Katak Gemuk tertawa terbahak-bahak. \"Memangnya bintang bisa dimakan?\"",
      "Tengah malam, kabut tebal tiba-tiba turun menutup permukaan kolam dan sawah di sekitarnya. Rombongan kunang-kunang yang pulang mencari nektar tersesat dan mendarat bingung di pinggir kolam karena tak melihat pohon sarang mereka.",
      "Kiki meloncat ke batu tertinggi tempat kabut agak menipis, mendongak mencari celah langit. \"Ketemu!\" serunya. Ia menunjuk tiga bintang sejajar yang menembus kabut tipis di utara.",
      "\"Terbang lurus ke arah tiga bintang berbaris itu! Pohon sarang kalian tepat di bawahnya!\" Para kunang-kunang terbang naik dan selamat pulang. Keesokan malamnya, separuh penghuni kolam ikut antre di daun teratai minta diajari membaca kompas langit bersama Kiki."
    ]
  },
  {
    t: "Penjaga Mimpi di Ujung Bantal",
    k: "Pengantar Tidur",
    m: 3,
    q: "Kalau bantalmu punya penjaga kecil, mimpi seru apa yang ingin kamu pesan malam ini?",
    p: [
      "Setiap kali bantal ditepuk-tepuk rapi sebelum tidur, diam-diam duduklah petugas kecil seukuran kancing baju di ujung sarung bantal sebelah kiri. Namanya Lala, memakai jas hujan beludru biru.",
      "Pekerjaan Lala dimulai tepat saat sakelar lampu kamar dimatikan: KLIK!",
      "Pertama, ia mengambil sapu bulu mini dan menyapu sisa-sisa pikiran yang berisik—soal PR yang tadi salah satu nomor, atau suara motor yang lewat di jalan depan. Srek, srek... semuanya ia tiup terbang keluar celah jendela.",
      "Kedua, ia memeriksa suhu bantal. Jika sisi atas terasa hangat, Lala berbisik pelan: \"Coba balik bantalnya ke sisi sejuk!\" Anehnya, orang yang tidur hampir selalu ikut membalik bantalnya tanpa sadar dan langsung tersenyum nyaman.",
      "Ketiga, Lala membuka kantong sutra kecilnya dan melepaskan tiga gelembung mimpi tenang: satu berisi padang rumput empuk, satu berisi perahu kecil di danau kaca, dan satu lagi berisi suara hujan gerimis yang merdu.",
      "Begitu napas di atas kasur berubah teratur—huuu... haaa...—Lala ikut menyandarkan punggungnya di lipatan kain bantal dan menutup mata hingga pagi."
    ]
  },
  {
    t: "Operasi Penyelamatan di Bak Mandi",
    k: "Petualangan",
    m: 3,
    q: "Mainan atau benda apa yang paling sering ikut berpetualang saat kamu mandi?",
    p: [
      "\"Odi, ayo mandi!\" biasanya adalah kalimat paling menyebalkan di sore hari. Tapi hari ini berbeda: di pinggir bak mandi terparkir baskom plastik biru, dua bebek karet, dan kapal selam kuning milik Ayah waktu kecil.",
      "Dalam tiga detik, kamar mandi resmi berubah menjadi Samudra Busa yang penuh badai wangi jeruk!",
      "Kapten Odi berdiri siaga memegang gayung sebagai kemudi. Misi darurat baru saja masuk lewat radio: Bebek Karet Hijau terdampar di Gunung Busa sebelah kanan, dan pusaran air keran mulai berputar kencang!",
      "\"Kapal Selam Kuning, majukan baling-baling!\" seru Odi sambil mendorong kapal selam menembus ombak sabun. Botol sampo kosong ia dirikan di ujung bak sebagai mercusuar Pelabuhan Handuk Kering.",
      "Satu bebek berhasil diselamatkan. Bebek kedua sempat nyaris tersedot arus gayung, namun berhasil ditarik naik ke atas baskom biru tepat waktu!",
      "\"Semua awak selamat, Ibu!\" teriak Odi bangga—dan tanpa sadar, rambutnya sudah bersih keramas dan badannya harum jeruk siap pakai baju tidur!"
    ]
  },
  {
    t: "Sepatu Kiri yang Ingin Berdansa",
    k: "Fantasi",
    m: 3,
    q: "Kalau sepatumu bisa memilih pergi ke satu tempat rahasia malam ini, kira-kira ke mana?",
    p: [
      "Pukul sepuluh malam di rak sepatu teras, sandal jepit sudah mendengkur di pojok, sementara Sepatu Kiri milik Tio malah mengetuk-ngetukkan sol karetnya gelisah.",
      "\"Diam dong, Kiri! Besok pagi kita harus lari kejar angkot lagi,\" gerutu Sepatu Kanan sambil menguap.",
      "\"Aku bosan lari terus!\" bisik Sepatu Kiri. \"Setiap hari cuma ketemu aspal dan keset. Aku mau berdansa di ruang tamu yang ubinnya licin itu!\"",
      "\"Gila kamu! Mana ada sepatu berdansa sendirian—nanti kita nabrak kaki meja!\"",
      "Tapi lagu biola lembut tiba-tiba mengalun dari radio tetangga. Sepatu Kiri tak tahan lagi. Ia melompat turun dari rak: PLUK! Ia berputar sekali, lalu... tergelincir miring menabrak sandal ayah sampai talinya tersangkut sendiri!",
      "Melihat sahabatnya kewalahan sambil kakinya terikat tali sendiri, Sepatu Kanan akhirnya menghela napas dan ikut melompat turun. \"Sini, pegangan lidah sepatuku!\" serunya. Mereka berdua pun meluncur berpasangan, berputar serasi di atas ubin ruang tamu sampai lagu selesai.",
      "Besok paginya Tio heran melihat sepatunya terparkir rapi saling berhadapan di tengah ruang tamu—bukan di rak. Anehnya, saat dipakai ke sekolah, langkahnya terasa ringan seperti habis latihan menari!"
    ]
  },
  {
    t: "Tali Sepatu dan Kekacauan Lomba Lari",
    k: "Cerita Kocak",
    m: 3,
    q: "Pernahkah hal sepele justru bikin kejadian yang berantai dan kocak?",
    p: [
      "Sepuluh detik sebelum peluit lomba lari antar-kelas dibunyikan, Yoga melihat tali sepatu kirinya lepas menjuntai panjang. Ia mau jongkok mengikatnya, tapi Pak Guru sudah berteriak: \"SIAP...\"",
      "\"Ah, nekat saja lari!\" pikir Yoga. Peluit berbunyi: PRIIIIT!",
      "Yoga melesat di jalur paling pinggir—dan disinilah kekacauan domino dimulai. Ujung tali sepatunya menyapu sebutir kerikil -> kerikil terlempar mengenai buntut kucing sekolah yang lagi tidur -> kucing melompat kaget menabrak keranjang bola voli!",
      "Keranjang terguling! Dua belas bola voli memantul berhamburan ke tengah lintasan lari! Pelari di jalur satu sampai empat langsung berhenti mendadak sambil melompat menghindari bola seperti main video game!",
      "Sementara Yoga di jalur paling pinggir yang tidak kena bola terus berlari kencang sendirian sampai melewati garis finis sambil mengangkat kedua tangan tinggi-tinggi: \"YEEEES! JUARA SATU!!\"",
      "Seluruh lapangan hening, lalu Pak Guru berjalan pelan sambil menepuk bahu Yoga sambil menahan tawa.",
      "\"Lari kamu keren banget, Yog. Sayangnya... ini tadi peluit tes napas, lombanya baru dimulai lima menit lagi setelah bola dibereskan.\""
    ]
  },
  {
    t: "Kamus Kata Ajaib Milik Nenek",
    k: "Cerpen",
    m: 3,
    q: "Kata sederhana apa yang paling cepat bikin hatimu adem saat lagi kesal?",
    p: [
      "Di laci meja ruang tamu Nenek ada buku tulis sampul batik yang pojoknya sudah lecek. Judul di depannya ditulis pakai spidol emas pudar: 'Kamus Kata Ajaib'.",
      "Adi langsung membukanya diam-diam karena mengira isinya mantra mengubah sapu jadi naga terbang. Kecewa berat! Tidak ada satu pun mantra Latin atau gambar tongkat sihir.",
      "Isinya cuma kalimat-kalimat pendek yang dicatat Nenek sejak muda: 'Maaf, tadi aku tidak sengaja.' / 'Terima kasih sudah capek-capek bantu.' / 'Hebat ya kamu mau mencoba lagi.' / 'Mau kubuatkan teh hangat?'",
      "\"Apanya yang ajaib, Nek? Ini sih kata-kata biasa,\" tanya Adi sambil menyodorkan buku itu.",
      "Nenek tersenyum sambil menuangkan teh. \"Coba saja pakai satu sebelum makan siang. Lihat berapa detik wajah orang cemberut bisa berubah jadi senyum.\"",
      "Siang itu adik Adi ngamuk dan melempar balok kayunya karena menaranya roboh terus. Sebelum berteriak menyuruh adiknya diam, Adi teringat buku Nenek. Ia berjongkok dan berkata: \"Kesal ya menaranya jatuh terus? Ayo kita bikin pondasi yang lebih lebar bareng-bareng.\"",
      "Dalam empat detik, tangis adiknya berhenti total. Adi melirik laci meja Nenek—ternyata buku itu memang bukan buku mantra biasa."
    ]
  },
  {
    t: "Bunglon yang Tidak Bisa Memilih Warna",
    k: "Fabel",
    m: 3,
    q: "Kalau perasaanmu berubah jadi warna di kulitmu seperti Leon, hari ini warnanya apa?",
    p: [
      "Di kelas keterampilan menyamar Hutan Rimba, Leon si Bunglon Muda mendapat nilai paling jelek dalam sejarah keluarga bunglon.",
      "Bukannya tidak bisa berubah warna—justru ia TERLALU cepat berubah warna sesuai isi pikirannya!",
      "Saat latihan bersembunyi di batang pohon cokelat tua, ia tiba-tiba teringat buah jeruk manis untuk makan siang—PLOP! Seluruh kulitnya langsung menyala oranye terang di tengah batang pohon! Semua elang latihan langsung menunjuknya dalam satu detik.",
      "Saat disuruh menyamar di antara daun hijau, seekor belalang melucu di sebelahnya. Leon menahan tawa—dan kulitnya langsung berubah menjadi merah muda bermotif polkadot kuning!",
      "\"Aku gagal total jadi bunglon,\" keluh Leon sambil duduk murung di batu kelabu (dan kulitnya pun ikut jadi abu-abu sedih).",
      "Malam harinya, kelompok serangga dan katak mengadakan konser musik di pinggir kolam. Lampu kunang-kunang ternyata kurang terang karena baterai ekor mereka agak redup setelah terbang jauh.",
      "Leon naik ke atas batu panggung. Begitu jangkrik mulai menggesek biola, kulit Leon memancarkan warna biru laut, emas, lalu hijau zamrud mengikuti irama musik! Sejak malam itu ia tidak pernah ikut kelas menyamar lagi—ia jadi tata lampu paling terkenal di seluruh rimba."
    ]
  },
  {
    t: "Kucing yang Menjaga Hujan",
    k: "Dongeng",
    m: 3,
    q: "Bagaimana caramu menghibur teman atau keluarga saat sedang menunggu sesuatu yang lama datangnya?",
    p: [
      "Di Desa Kaki Gunung beredar rumor paling aneh se-kecamatan: kalau si Awan, kucing abu-abu gemuk milik Pak Kades, mengeong tiga kali menghadap langit, sepuluh menit kemudian hujan pasti turun!",
      "Awalnya warga cuma tertawa. Tapi setelah tiga kali berturut-turut terbukti benar—setiap Awan mengeong tiga kali, awan hitam datang membawa gerimis—seluruh desa menobatkannya sebagai Kucing Pengatur Hujan.",
      "Masalah muncul saat kemarau panjang melanda dua bulan penuh. Sawah retak-retak, sumur menyusut. Semua warga berkumpul di teras balai desa membawa ikan pindang sebagai sesajen supaya Awan mau mengeong.",
      "Awan mengeong tiga kali dengan gagah. Langit tetap biru menyilaukan.",
      "Ia mengeong lagi lima kali. Tetap kering. Ia mengeong sampai suaranya serak seperti engsel pintu berkarat. Barulah warga dan Awan sama-sama sadar: hujan tidak pernah tunduk pada suara meong. Kebetulan saja dulu ia mengeong pas udara memang sudah lembap!",
      "Malu bercampur sedih, Awan duduk di atas genteng teras setiap sore, hanya menatap langit sambil menggoyangkan ekornya pelan. Anak-anak desa yang kasihan ikut duduk berjajar di bangku teras menemaninya menunggu.",
      "Pada hari ketujuh puluh, tanpa satu pun suara meong, setetes air dingin jatuh tepat di ujung hidung Awan. Seluruh desa bersorak—bukan karena Awan sakti, melainkan karena menunggu bersama membuat dua bulan yang berat terasa jauh lebih ringan."
    ]
  },
  {
    t: "Ketukan Aneh dari Dalam Lemari Tua",
    k: "Misteri",
    m: 3,
    q: "Pernahkah kamu mengira ada sesuatu yang menyeramkan, padahal ternyata cuma hal konyol?",
    p: [
      "Tepat pukul sembilan malam setiap hari, lemari kayu jati tua di kamar tamu rumah Kakek selalu mengeluarkan bunyi: TOK... TOK... TOK! Tiga ketukan pelan, lalu hening.",
      "Adik Mira langsung menarik selimut sampai menutupi jambul rambutnya. \"Kak, di dalam lemari ada kurcaci kayu mau minta keluar!\"",
      "Mira tidak percaya begitu saja, tapi bulu kuduknya tetap meremang sedikit. Malam itu ia menyusun jebakan detektif: sejumput bedak bayi ditaburkan di depan pintu lemari, plus senter di tangan kanan dan penggaris kayu di tangan kiri.",
      "Pukul sembilan lewat dua menit. Angin malam lewat... TOK... TOK... TOK!",
      "Mira menahan napas, lalu menarik pintu lemari sekuat tenaga: KLAK! Cahaya senter menyapu ke dalam. Kosong! Tidak ada kurcaci, tidak ada jejak kaki di bedak bayi!",
      "Tiba-tiba bunyi itu terdengar lagi—TOK... TOK!—kali ini tepat di dekat bahu Mira! Ia menoleh kaget ke dinding belakang lemari. Ternyata papan belakang lemari beradu dengan ranting pohon mangga di luar jendela setiap kali AC kamar tamu meniup tirai!",
      "Mira tertawa lega sambil menepuk dahi. Baru saja ia mau menutup pintu lemari lagi, matanya melihat sesuatu bergerak di dalam sepatu bot Ayah... ternyata hamster adiknya yang kabur sejak sore sedang tidur pulas di dalam kaus kaki wol!"
    ]
  },
  {
    t: "Pabrik Awan Mini di Loteng",
    k: "Fantasi",
    m: 4,
    q: "Kalau kamu boleh memesan satu bentuk awan spesial untuk sore ini, kamu pesan bentuk apa?",
    p: [
      "Setiap pukul dua siang di hari-hari yang panasnya minta ampun, Nara selalu mendengar suara aneh dari atas plafon kamarnya: PSSST... PUFF! PSSST... PUFF!",
      "Berbekal tangga lipat dan senter, Nara memanjat naik ke loteng berdebu. Di sudut dekat jendela bundar, ia melihat pemandangan yang bikin rahangnya hampir jatuh.",
      "Lima tupai memakai kacamata las kecil sedang mengoperasikan ketel tembaga seukuran teko teh! Dari corong teko itu keluar gumpalan uap putih empuk sebesar bantal, lalu melayang keluar jendela menuju langit biru!",
      "\"Tiga sendok embun pagi! Tambah satu cubit uap melati!\" teriak tupai berkumis putih yang menjadi mandor.",
      "\"Kalian bikin awan di loteng rumahku?!\" bisik Nara tak percaya.",
      "Tupai mandor menoleh santai. \"Cuma awan cadangan, Nak. Langit siang ini lagi malas kerja, kasihan anak-anak di taman bermain kepanasan di ayunan. Eh, kebetulan kamu di sini—coba putar tuas merah itu sebentar!\"",
      "Nara memutar tuas merah sesuai arahan. PLUFF! Keluarlah awan putih berbentuk paus gendut bermahkota kecil yang melayang tepat di atas taman kompleks—membuat semua anak di perosotan mendongak tertawa menikmati bayangan sejuk beraroma melati."
    ]
  },
  {
    t: "Sepeda Tua Paman dan Kebun Teh",
    k: "Petualangan",
    m: 4,
    q: "Pemandangan alam apa yang paling bikin kamu betah diam memandanginya?",
    p: [
      "\"Pegangan yang kencang, Kenji! Turunan ini tidak punya rem canggih, cuma punya rem doa dan teriakan!\" seru Paman Ardi sambil tertawa di atas sadel sepeda gunung tuanya.",
      "Kenji yang duduk di boncengan belakang sambil memeluk tas berisi termos teh langsung berteriak campur tawa saat sepeda hijau lumut itu meluncur di jalan tanah merah di tengah kebun teh pegunungan!",
      "Angin pagi dingin sekali sampai napas mereka mengeluarkan asap tipis seperti naga kecil. KRING-KRING! Bel sepeda berbunyi riang setiap kali melewati ibu-ibu pemetik daun teh yang melambaikan tangan ramah.",
      "Lima belas menit kemudian jalanan mulai menanjak tajam. Kali ini bukan Paman yang mengayuh—mereka berdua turun, berjalan bahu-membahu mendorong sepeda di jalan setapak berbatu sampai sepatu mereka berlumpur.",
      "Ketika akhirnya tiba di puncak bukit kecil, napas mereka terengah-engah, tapi pemandangan di depan langsung membayar semuanya lunas: gumpalan awan putih mengapung rendah tepat di bawah pohon cemara, seperti lautan kapas raksasa!",
      "Mereka duduk di atas batu datar sambil membuka roti sobek dan menuang teh hangat dari termos, merasa seperti dua penjelajah pertama yang menemukan puncak gunung itu."
    ]
  },
  {
    t: "Kue Mangkuk Pertama Buatan Tika",
    k: "Cerita Kocak",
    m: 4,
    q: "Pernahkah masakan atau karyamu bentuknya melenceng dari rencana, tapi ternyata tetap disukai?",
    p: [
      "Halo, aku Adonan Kue Mangkuk Cokelat. Hari ini hari pertamaku dibuat oleh Tika yang baru berumur delapan tahun sebagai kejutan ulang tahun Ayahnya.",
      "Sejujurnya aku agak cemas sejak awal. Tika memasukkan tepung sambil bersin, sehingga separuh wajahku tertempel di pipinya, lalu ia kebanyakan menaruh bubuk pengembang di sebelah kiri mangkuk dan hampir tidak mengaduk bagian kanannya.",
      "Ketika aku masuk ke panci kukusan yang panas, keajaiban aneh pun terjadi! Sisi kiriku mengembang tinggi seperti topi penyihir, sementara sisi kananku mekar ke samping mirip telinga gajah!",
      "Begitu tutup panci dibuka oleh Tika, aku sudah pasrah bakal dibuang ke tempat sampah. Wajah Tika langsung murung menatapku yang mirip kodok cokelat sedang cemberut.",
      "\"Yah, jelek banget bentuknya, Bu,\" bisik Tika hampir menangis. \"Ayah pasti menertawakanku.\"",
      "Lima menit kemudian di ruang makan, Ayah mengangkat piringku dengan wajah penuh kejutan. Beliau memotong bagian topi penyihirku, mencicipinya perlahan, lalu matanya membelalak lebar!",
      "\"Lho, Tika! Bagaimana kamu bisa bikin kue cokelat berbentuk dinosaurus duduk yang bagian dalamnya selembut awan begini?! Ini kue paling keren yang pernah Ayah makan!\" Mendengar itu, Tika tersenyum sampai telinganya ikut memerah—dan aku pun bangga menjadi Kue Dinosaurus pertama sedunia."
    ]
  },
  {
    t: "Selimut Rajut dari Awan Sore",
    k: "Pengantar Tidur",
    m: 3,
    q: "Benda atau warna apa yang paling bikin kamu merasa nyaman saat bersiap tidur?",
    p: [
      "Setiap kali matahari turun pelan ke balik bukit dan langit berubah warna menjadi aprikot hangat, Nenek Bulan membuka keranjang benangnya yang terbuat dari kabut sore.",
      "Dengan dua jarum rajut perak, beliau mulai merajut selimut awan paling lembut di dunia. Srek-tik... srek-tik... bunyinya pelan dan teratur, seperti detak jam dinding tua di rumah nenek.",
      "Selimut pertama selalu beliau bentangkan di atas puncak pohon cemara supaya burung-burung kecil yang baru belajar terbang bisa tidur hangat di sarangnya.",
      "Selimut kedua beliau tebarkan di atas atap rumah-rumah di kota dan desa, meredam suara bising siang hari agar kamar anak-anak menjadi tenang dan sejuk.",
      "Ketika angin malam menyentuh tirai jendela kamarmu pelan-pelan, itu tanda Nenek Bulan baru saja merapikan ujung selimut awannya di atas genteng.",
      "Sekarang tarik selimutmu sendiri sampai ke bahu, biarkan bantal menahan kepalamu dengan empuk, dan pejamkan mata pelan sampai pagi datang menyapa."
    ]
  },

  {
    t: "Hilangnya Sendok Perak di Pesta Kebun",
    k: "Misteri",
    m: 4,
    q: "Menurutmu kenapa burung gagak suka sekali mengumpulkan benda mengilap?",
    p: [
      "\"Tiga sendok es krim perak baru saja kutaruh di nampan lima menit lalu!\" seru Bibi Lani sambil menatap nampan kosong di meja taman.",
      "Sepupu-sepupu langsung sibuk mencari di bawah taplak meja, di dalam keranjang kue, bahkan memeriksa kantong jaket Paman Dodi. Nihil! Padahal tidak ada tamu luar yang masuk pagar.",
      "\"Tunggu,\" kata Nadia yang sedang mengunyah semangka di bawah pohon jambu. \"Kenapa bayangan di rumput tadi lewat dari atas ke bawah, bukan lewat gerbang?\"",
      "Semua mendongak. Di cabang pohon mangga sebelah pagar, seekor burung gagak hitam baru saja mendarat di pinggir sarangnya—dan paruhnya menggigit sesuatu yang memantulkan sinar matahari seperti cermin mini!",
      "Paman Dodi mengambil tangga lipat setelah si gagak terbang sebentar. Di pinggir sarang itu tersusun rapi tiga sendok es krim perak, dua tutup botol mengilap, dan satu jepit rambut perak milik Nadia yang hilang bulan lalu!",
      "Ternyata pencurinya adalah kolektor barang berkilau bersayap. Bibi Lani mencuci sendok itu sampai bersih, lalu menaruh beberapa keping kertas timah aman di atas pagar sebagai hadiah tukar untuk sang kolektor."
    ]
  },
  {
    t: "Topi Pesulap yang Kebesaran",
    k: "Cerita Kocak",
    m: 3,
    q: "Kalau kamu punya topi yang mengeluarkan apa pun yang lagi kamu pikirkan, bahaya apa yang paling lucu?",
    p: [
      "\"Jangan dipakai, Nak, itu topi pesanan—\" teriakan Pak Kumis sang pesulap kota kalah cepat oleh kereta api yang sudah keburu meluncur dari stasiun. Dan topi hitam mengilap itu tertinggal di bangku taman bersama Oki.",
      "Oki mencoba memakainya. WUSH! Topinya melorot sampai menutupi hidung dan telinga. Ia menepuk puncak topi sekali supaya naik—dan PLOP! Keluar seikat wortel segar dari dalamnya!",
      "\"Wah, topi tukang sayur!\" seru Oki girang. Lalu ia teringat kue donat cokelat di kantin. Ia menepuk topi itu lagi... PLOP! Dua donat cokelat mendarat di pangkuannya!",
      "Masalahnya, Oki sadar terlalu lambat: topi itu mengeluarkan apa pun yang SEDANG IA PIKIRKAN!",
      "\"Gawat!\" bisik Oki panik. \"Jangan sampai keluar hal aneh! Jangan mikirin bebek!\"—KWEK, KWEK, KWEK! Tiga bebek langsung meloncat keluar! \"Aduh, jangan mikirin balon air!\"—SPLASH! Tiga balon air meledak membasahi kausnya!",
      "\"Oke, Oki, tenang... JANGAN MIKIRIN BUAYA! JANGAN MIKIRIN BUAYA!\" Oki memejamkan mata rapat-rapat. PLOP! Seekor buaya keluar dari topi—untunglah ukurannya cuma sejengkal, terbuat dari karet kuning, dan berbunyi NGIK-NGIK saat dipencet!",
      "Saat Pak Kumis berlari balik ke taman dengan napas terengah, Oki sudah duduk dikelilingi wortel, donat, tiga bebek, dan satu buaya karet yang berkacamata hitam."
    ]
  },
  {
    t: "Perdebatan Biji Mangga dan Kumbang",
    k: "Fabel",
    m: 3,
    q: "Pernahkah kamu dan temanmu melihat benda yang sama, tapi mengiranya sebagai hal yang sangat berbeda?",
    p: [
      "\"Minggir, ini batu meteor!\" teriak Kumbang Badak sambil mendorong benda lonjong berserat di tengah jalan setapak kebun.",
      "\"Meteor apanya?! Itu kasur musim dingin untuk pasukanku!\" balas Semut Merah sambil menarik ujung satunya ke arah berlawanan. Tarik-menarik pun macet di tengah jalan.",
      "\"Lihat serat kerasnya! Tidak ada kasur sekaku ini!\"",
      "\"Lihat aroma manisnya! Tidak ada meteor yang baunya seperti mangga arumanis!\"",
      "Seekor Tupai Tua yang sejak tadi mengunyah kenari di dahan atas akhirnya melemparkan kulit kacang tepat di antara mereka. TAK!",
      "\"Kalian berdua ini ribut terus dari jam sembilan,\" kata Tupai Tua sambil menunjuk ke bawah. \"Coba lihat ujung benda itu.\"",
      "Kedua serangga itu menunduk. Di sela retakan kulit biji mangga yang lembap, sehelai tunas hijau mungil baru saja menyembul keluar! Ternyata itu bukan meteor dan bukan kasur—melainkan calon pohon mangga baru yang sebentar lagi lebih tinggi dari mereka berdua."
    ]
  },
  {
    t: "Naga Mini di Dalam Teko Teh",
    k: "Fantasi",
    m: 3,
    q: "Jika di dapurmu tinggal makhluk kecil ajaib, kira-kira benda apa yang bakal ia jadikan rumah?",
    p: [
      "Tiga hari berturut-turut, Ibu bingung bukan main: kenapa teh melati di teko porselen biru tetap panas mengepul meski sudah ditaruh di meja makan sejak dua jam lalu?",
      "Malam itu Bagas mengendap ke meja makan, mengangkat tutup teko satu senti saja, dan mengintip ke dalam.",
      "Di dalam sana tidak ada pemanas listrik. Yang ada adalah seekor naga mungil seukuran jari kelingking, sisiknya hijau giok, sedang berendam santai di daun teh hangat sambil mengisap sendok teh sebagai bantal!",
      "Begitu suhu air turun sedikit, si naga membuka mulutnya dan meniupkan api biru seukuran korek api: FUUUH! Gelembung-gelembung hangat langsung naik ke permukaan teh!",
      "Mata si naga bertemu dengan mata bulat Bagas. Keduanya sama-sama terdiam tiga detik. Lalu si naga menghela napas kecil: \"Tolong tutup lagi, ya. Angin malamnya dingin.\"",
      "Bagas tidak jadi mengadu ke Ibu. Malah keesokan harinya ia diam-diam menaruh sebiji gula batu di tepi lepek sebagai biaya sewa kamar—dan sejak itu, setiap kali Bagas minum teh pagi, rasanya selalu ada manis madu yang anehnya tidak pernah habis."
    ]
  },
  {
    t: "Kenapa Bukit Membalas Teriakan Kita?",
    k: "Alam & Sains",
    m: 3,
    q: "Suara atau kalimat lucu apa yang ingin kamu teriakkan kalau berdiri di depan tebing bergema?",
    p: [
      "\"HALOOO!\" teriak Tama ke arah tebing batu di seberang sungai saat berkemah bersama keluarganya. Dua detik kemudian terdengar balasan dari kejauhan: \"Halooo... halooo...\"",
      "Tama langsung berbalik memelototi semak di belakangnya. \"Yah! Ada anak nakal ngumpet menirukan suaraku!\"",
      "Ayah menahan tawa, lalu berteriak dengan suara berat: \"SIAPA NAMAMU?\" Tebing membalas dengan suara berat yang sama persis: \"Siapa namamu... namamu...\"",
      "Tama melongo. \"Wah, penirunya bisa ganti suara jadi suara Ayah?!\"",
      "\"Bukan orang, Tam. Itu gema,\" kata Ibu sambil mengambil bola tenis dari tas piknik lalu memantulkannya ke dinding batu di sebelah mereka. TOK—balik lagi ke tangan Ibu!",
      "\"Suara kita terbang di udara seperti bola karet itu. Begitu menabrak tebing batu yang tinggi dan keras di seberang sungai, suaranya memantul balik ke telinga kita!\"",
      "Sepanjang sisa sore itu, Tama sibuk mengetes 'bola suara' ke arah tebing—mulai dari suara bebek kwek-kwek sampai suara tawa ha-ha-ha yang dipantulkan lembah tiga kali berturut-turut!"
    ]
  },
  {
    t: "Toko Payung Nenek Rima",
    k: "Cerpen",
    m: 3,
    q: "Kalau kamu masuk ke toko Nenek Rima saat hujan, kira-kira payung warna apa yang bakal memilihmu?",
    p: [
      "Di sudut gang tua ada toko kecil yang aneh: pintunya hanya dibuka kalau langit mendung atau hujan turun. Pemiliknya Nenek Rima, yang mengaku bukan menjual payung—melainkan mempertemukan payung dengan pemiliknya.",
      "Sore itu Dani masuk dengan sepatu basah kuyup dan wajah lebih kusut dari serbet dapur. Layang-layang buatannya baru saja robek tersangkut antena, padahal besok lomba kampung.",
      "\"Pilih saja satu di pojok kanan,\" kata Nenek Rima tanpa menoleh dari rajutannya.",
      "Dani mengambil payung kuning pudar yang gagangnya agak tergores. \"Kenapa yang ini paling pojok, Nek?\"",
      "\"Karena itu payung yang dari kemarin menunggu seseorang yang hampir menyerah bikin layangan,\" sahut Nenek Rima sambil mengedipkan mata. Saat Dani membukanya di luar toko, ia melihat tulisan kecil dari spidol tahan air di bagian dalam kain kuningnya: 'Bahan cadangan ada di saku dalam gagang!'",
      "Dani meraba gagang kayu berongga yang ternyata bisa diputar terbuka—di dalamnya tergulung rapi dua helai kertas minyak tipis dan segulung benang gelasan baru! Saat ia menoleh hendak berterima kasih, gerimis sudah berhenti dan pintu toko Nenek Rima kembali terkunci tenang."
    ]
  },
  {
    t: "Kura-Kura Penjual Jus Lambat",
    k: "Fabel",
    m: 4,
    q: "Makanan atau minuman apa yang paling layak ditunggu agak lama karena rasanya memang jauh lebih enak?",
    p: [
      "Di Pasar Rimba yang serba cepat—Tupai punya kedai kacang 10 detik, Burung Pipit punya layanan kirim surat 3 detik—warung Kakek Tobi si Kura-Kura tampak seperti patung yang lupa bergerak.",
      "Ia memeras jeruk satu per satu pakai tangan, menyaring biji sampai tak tersisa satu titik pun, lalu mengaduk madu tepat sepuluh putaran. Akibatnya, pelanggan sering menguap lalu pindah ke warung sebelah.",
      "\"Terlalu lama, Kek! Keburu sore!\" gerutu Rusa Pelari suatu siang yang terik saat semua warung cepat sudah kehabisan es batu.",
      "Dengan kaki gelisah mengetuk tanah, Rusa terpaksa menunggu lima menit penuh melihat Kakek Tobi menumbuk es batu sendiri dan memotong mangga harum manis setipis pita.",
      "Ketika gelas bambu itu akhirnya disodorkan dan Rusa meneguknya satu tarikan napas... telinga panjangnya langsung berdiri tegak!",
      "Dinginnya pas tidak bikin ngilu, tidak ada satu pun serabut mangga tersangkut di gigi, dan aroma daun mint-nya bikin kepalanya yang penat langsung sejuk!",
      "\"Maaf aku tadi bawel, Kek,\" ujar Rusa sambil menyodorkan gelas kosongnya lagi. \"Saya antre lima menit lagi untuk gelas kedua—tapi kali ini pakai duduk santai!\""
    ]
  },
  {
    t: "Bunga Kamboja di Kotak Pos Nenek",
    k: "Misteri",
    m: 4,
    q: "Siapa orang di sekitarmu yang paling sering melakukan kebaikan kecil diam-diam?",
    p: [
      "Selama tujuh hari berturut-turut, kotak pos kayu di pagar rumah Nenek selalu kedatangan tamu tanpa nama: setangkai bunga kamboja putih yang diletakkan rapi di atas tutupnya setiap pagi pukul tujuh.",
      "\"Pasti ini kurir rahasia!\" bisik Kayla sambil mengintip dari balik tirai ruang tamu pukul enam lewat empat puluh lima bersama Nenek.",
      "Menit demi menit berlalu. Tukang sayur lewat—tidak berhenti. Kucing belang melintas—cuma mengendus pagar. Tepat pukul enam lima puluh, terdengar langkah sandal kecil yang berlari-lari kecil di trotoar.",
      "Ternyata itu Tio, anak kelas satu SD dari rumah ujung gang yang selalu diantar ibunya jalan kaki ke sekolah!",
      "Setiap lewat di bawah pohon kamboja di tikungan, Tio memilih satu bunga yang jatuh utuh di rumput, lalu menjinjit meletakkannya di kotak pos Nenek supaya Nenek punya teman wangi saat membaca koran pagi!",
      "Kayla dan Nenek saling pandang sambil tersenyum lebar. Keesokan paginya sebelum Tio lewat, di atas kotak pos itu sudah diletakkan dua permen jeruk dan gambar matahari tersenyum: 'Untuk pengantar bunga pagi paling ramah se-gang!'"
    ]
  },
  {
    t: "Pohon yang Mengumpulkan Bisikan",
    k: "Dongeng",
    m: 3,
    q: "Kalau ada pohon pendengar di taman dekat rumahmu, cerita apa yang ingin kamu bisikkan padanya?",
    p: [
      "Di tengah taman kota berdiri pohon trembesi tua dengan lubang kecil seukuran mulut gelas di batangnya. Anak-anak sering mengira itu rumah tupai—padahal itu kotak surat rahasia sang pohon.",
      "Setiap hari ada saja orang yang menempelkan bibirnya ke lubang kayu itu lalu berbisik pelan: ada anak kecil yang berbisik ingin nilai matematika bagus, ada kakek yang berbisik rindu cucunya, ada juga yang sekadar mengeluh sepedanya rusak.",
      "Pohon trembesi tidak punya mulut untuk menjawab. Ia hanya menyimpan semua bisikan itu di antara ribuan daunnya yang bergemerisik halus saat angin lewat: ssshhh...",
      "Suatu sore, seorang anak laki-laki berjongkok di akar pohon sambil menyeka air mata karena rantai sepedanya putus dan takut dimarahi di rumah. Ia membisikkan kesedihannya pelan ke lubang kayu.",
      "Angin sore berhembus pelan, menjatuhkan tiga helai daun tepat ke pangkuan seorang tukang bengkel yang kebetulan sedang duduk istirahat di bangku belakang pohon—membuatnya menoleh dan mendengar isak tangis anak itu.",
      "Sepuluh menit kemudian rantai sepeda itu kembali terpasang rapi, dan di lubang batang pohon terselip selembar daun bertuliskan kapur kecil: 'Terima kasih sudah mendengarkan'."
    ]
  },
  {
    t: "Kapal Selam dan Misteri Pulau Keramik",
    k: "Petualangan",
    m: 3,
    q: "Permainan imajinasi apa di dalam rumah yang paling sering kamu buat bareng saudara atau teman?",
    p: [
      "\"ATURAN RESMI HARI SABTU: Seluruh ubin krem ruang tengah adalah LAUTAN BUAYA! Satu langkah menyentuh ubin, langsung dimakan ikan piranha!\"",
      "Kiki dan kakaknya, Bagas, berdiri tegang di atas sofa sebagai 'Pulau Awal'. Di seberang ruangan, di atas meja makan, Boneka Beruang terdampar sendirian menunggu diselamatkan sebelum jam makan siang.",
      "\"Senjata kita cuma empat bantal kursi dan satu keset biru!\" seru Bagas sambil melempar bantal pertama ke tengah ruangan. PLOK!",
      "Kiki melompat mendarat di bantal pertama dengan keseimbangan ala pemain sirkus. Lalu Bagas mengoper bantal kedua ke depan—tapi terlalu jauh! Kiki harus membungkuk menggeser keset biru menggunakan gagang sapu ijuk!",
      "Tepat saat mereka berdua berdiri goyah di atas satu bantal di tengah 'lautan', Ibu muncul dari dapur membawa dua gelas jus alpukat. \"Permisi, Kapten! Boleh kapal perbekalan lewat di antara buaya?\"",
      "Kiki dan Bagas tertawa terbahak-bahak sampai nyaris jatuh ke ubin, lalu menyelesaikan misi penyelamatan Boneka Beruang tepat dua detik sebelum waktu makan siang tiba!"
    ]
  },
  {
    t: "Kompor Kecil dan Panci yang Suka Bernyanyi",
    k: "Fantasi",
    m: 3,
    q: "Suara masakan apa di dapur yang paling bikin kamu langsung lapar?",
    p: [
      "Setiap pukul enam pagi, sebelum siapa pun sempat menggosok mata, dapur rumah Ibu sudah menggelar konser musik tanpa tiket.",
      "Begitu pemantik Kompor Kecil menyala: KLIK-WUSH! Panci Sup langsung berdeham siap jadi penyanyi utama. Saat air mulai panas, gelembung kecil naik bergantian: blubuk... blubuk...",
      "Wajan Penggorengan di tungku sebelah tidak mau kalah. Begitu bawang putih dan irisan sosis melompat masuk, Wajan langsung menyanyikan bagian rap tercepat di dunia: CESSS-KRESSS-CESSS!",
      "\"Pelan sedikit dong, nanti kuahku lompat ke kompor!\" protes Panci Sup sambil tutup kacanya bergetar ikut irama.",
      "Sendok Sayur mengetuk tepi panci seperti dirigen orkestra—TING, TING!—memberi aba-aba bagi wortel oranye, jagung manis, dan daun seledri melompat masuk panggung.",
      "Di ruang makan, Lilo yang awalnya malas bangun tidur mencium wangi sup hangat dan mendengar konser seru itu. Dalam lima detik ia sudah duduk rapi memegang sendok di depan piringnya!"
    ]
  },
  {
    t: "Sikat Gigi yang Kabur dari Gelas Plastik",
    k: "Cerita Kocak",
    m: 3,
    q: "Apa alasan paling lucu yang pernah kamu pakai supaya tidak disuruh sikat gigi malam?",
    p: [
      "Tiga malam berturut-turut, Sikat Gigi Biru milik Eko nganggur kering kerontang di dalam gelas kamar mandi. Setiap malam setelah makan kue cokelat, Eko selalu langsung melompat ke kasur pura-pura tertidur dalam tiga detik.",
      "Malam keempat, tepat saat Eko baru menarik selimut sampai dagu, terdengar bunyi ketukan tegas dari pintu kamar mandi: TOK-TOK-TOK!",
      "Eko mengintip dari balik guling. Di depan pintu kamar mandi berdiri Sikat Gigi Biru... memakai jubah dari tisu gulung, berdiri gagah di atas sabun batangan seperti kapten bajak laut!",
      "\"Pengumuman darurat!\" seru Sikat Gigi Biru memakai tutup pasta gigi sebagai megafon. \"Karena sudah tiga malam kami diabaikan, seluruh pasukan sikat gigi mogok kerja dan berencana pindah ke gelas kamar mandi Kakak!\"",
      "Eko mengerjap bingung antara kaget dan geli melihat jubah tisu sikat giginya melambai terkena angin kipas.",
      "\"Eh, jangan pindah!\" seru Eko sambil melompat turun dari kasur dan berlari ke wastafel. Malam itu ia menyikat giginya bulat-bulat sampai berbusa wangi stroberi—sementara di sudut kamar mandi, Ibu yang tadi mengintip dari balik pintu diam-diam tersenyum menahan tawa sambil menyembunyikan tali pancing tipis di tangannya."
    ]
  },
  {
    t: "Bulan Sabit yang Menjadi Ayunan",
    k: "Pengantar Tidur",
    m: 3,
    q: "Kalau kamu bisa mengayun sebentar di atas bulan sabit, pemandangan bumi mana yang ingin kamu lihat?",
    p: [
      "Malam ini bulan tidak bulat penuh seperti piring perak. Ia melengkung tipis di tengah langit malam, persis seperti ayunan kayu yang digantung tenang di antara ribuan bintang.",
      "Bintang-bintang kecil yang seharian lelah berkelip bergantian meluncur turun ke lengkungan bulan sabit itu untuk beristirahat sebentar.",
      "Ayunan bulan bergerak ke kiri... lalu ke kanan... pelan sekali tanpa suara berderit. Setiap ayunan mengirimkan embusan udara malam yang sejuk ke seluruh bumi.",
      "Di bawah sana, daun-daun pohon mangga berhenti berbisik, lampu ruang tamu mulai padam satu per satu, dan burung kecil di dahan membenamkan kepalanya ke dalam bulu sayap yang hangat.",
      "Pejamkan matamu pelan sekarang. Bayangkan kasurmu ikut bergoyang sehalus ayunan bulan sabit—tenang, aman, dan hangat sampai pagi datang menjemput."
    ]
  },
  {
    t: "Sandi Rahasia di Sampul Buku Perpustakaan",
    k: "Misteri",
    m: 4,
    q: "Coba terjemahkan pesan angka ini pakai aturan A=1, B=2, C=3: 8-5-2-1-20!",
    p: [
      "Di halaman tengah buku dinosaurus yang dipinjamnya dari perpustakaan sekolah, Daffa menemukan pembatas buku kertas yang mencurigakan. Isinya bukan daftar halaman, melainkan deretan angka aneh: `19-5-12-1-13-1-20 13-5-13-2-1-3-1`.",
      "\"Ini pasti kode agen rahasia!\" bisik Daffa kepada Maya di bangku taman saat istirahat.",
      "Maya menatap angka-angka itu sambil mengetukkan pensil di dagu. \"Tunggu... angka terbesarnya 20. Tidak ada yang lebih dari 26! Jumlah huruf alfabet kan 26!\"",
      "Mata mereka langsung berbinar! Mereka menulis A=1, B=2, C=3 di buku coretan, lalu menerjemahkan setiap angka dengan tegang: 19=S, 5=E, 12=L, 1=A, 13=M, 1=A, 20=T... SELAMAT!",
      "Mereka melanjutkan kelompok angka kedua dengan napas tertahan: 13=M, 5=E, 13=M, 2=B, 1=A, 3=C, 1=A... MEMBACA!",
      "Ternyata bukan peta markas rahasia—melainkan pesan penyemangat dari peminjam buku sebelumnya! Daffa dan Maya tertawa puas, lalu menuliskan kode balasan di sisi belakang kertas sebelum mengembalikan buku itu minggu depan: `11-5-18-5-14!` (KEREN!)."
    ]
  },
  {
    t: "Gurita yang Kebanyakan Kerjaan",
    k: "Cerita Kocak",
    m: 4,
    q: "Mana yang lebih bikin cepat selesai: mengerjakan 3 hal sekaligus dengan terburu-buru, atau satu per satu?",
    p: [
      "Punya delapan lengan lentur membuat Oktavio si Gurita merasa wajib mengambil delapan pekerjaan sekaligus di Festival Karang.",
      "Pagi itu semuanya tampak keren: lengan satu mengaduk sup rumput laut, lengan dua mengecat papan pengumuman, lengan tiga meniup balon kerang, dan lengan empat sampai delapan menyapu pasir halaman!",
      "Masalah muncul tepat pukul sepuluh ketika kepiting memanggilnya dari kanan sementara penyu melambai dari kiri.",
      "Lengan yang memegang kuas cat biru malah mencelup masuk ke panci sup! Lengan yang memegang sapu malah mengipasi adonan kue hingga pasir beterbangan! Dan kedua lengan belakangnya saling mengikat simpul mati seperti tali sepatu yang kusut!",
      "BYUR! Panci sup berubah warna jadi biru laut berbusa, dan Oktavio terguling di pasir dengan delapan lengannya tergulung jadi bola tentakel raksasa!",
      "Kuda Laut Tua berenang mendekat dan membantu menguraikan simpulnya satu per satu sambil tertawa kecil. Sore itu Oktavio mencoba cara baru: kedelapan lengannya kompak mengerjakan SATU hal saja dulu—menggulung dadar gulung rumput laut bersama-sama. Hasilnya sepuluh kali lebih rapi dan tidak ada cat biru di sup!"
    ]
  },
  {
    t: "Surat untuk Diriku Besok",
    k: "Cerpen",
    m: 3,
    q: "Kalimat singkat apa yang ingin kamu tulis untuk menyemangati dirimu sendiri kalau besok lagi malas bangun?",
    p: [
      "Sebelum tidur malam, Laras punya kebiasaan aneh: ia menulis surat singkat di sobekan kertas kecil, melipatnya rapi, lalu menyelipkannya di bawah bantal.",
      "Bukan untuk peri gigi. Surat itu untuk dirinya sendiri di jam enam pagi besok.",
      "Malam itu ia menulis: 'Halo Laras pagi! Pasti matamu masih berat dan selimut rasanya nempel seperti lem. Tidak apa-apa. Ingat, hari ini ada pelajaran olahraga lompat tali dan sarapan roti cokelat hangat. Berdiri tiga detik saja, setelah itu kamu pasti kuat!'",
      "Benar saja. Jam enam pagi ketika alarm berbunyi nyaring, Laras mengerang pelan dan hampir menarik selimutnya kembali sampai menutupi kepala.",
      "Tangannya menyentuh lipatan kertas keras di bawah bantal. Dengan mata masih setengah terpejam, ia membacanya pelan—lalu tersenyum kecil karena merasa seperti disemangati sahabat lama, padahal itu tulisannya sendiri semalam.",
      "Laras menghitung satu, dua, tiga, lalu duduk tegak di pinggir kasur—siap menjemput roti cokelat hangat di meja makan."
    ]
  },
  {
    t: "Desa Rumah Jamur di Balik Pagar",
    k: "Fantasi",
    m: 4,
    q: "Benda apa di halaman rumahmu yang menurutmu paling pas jadi tempat tinggal makhluk mini?",
    p: [
      "Di pojok lembap dekat keran air belakang rumah tumbuh lima jamur kuping warna krem. Awalnya Dika mengira itu jamur biasa—sampai suatu sore ia melihat kepulan asap putih tipis keluar dari puncaknya, beraroma kue jahe!",
      "Dika menelungkup di rumput. Di balik batang jamur terbesar ternyata ada pintu kayu seukuran kuku jempol yang terbuka sedikit. Seekor tupai mini bersyal hijau keluar mendorong gerobak tutup botol penuh biji wijen!",
      "\"Permisi, Penjaga Keran!\" sapa tupai mini itu tanpa takut. \"Kami warga Desa Jamur berterima kasih karena kamu selalu mematikan keran air dengan rapat supaya desa kami tidak kebanjiran!\"",
      "Dika tersenyum lebar. Ia mengambil tutup botol air bersih, mengisinya air jernih, lalu meletakkannya di halaman desa jamur sebagai kolam renang mini.",
      "Esok paginya, di samping tutup botol itu tergeletak tiga buah beri merah mengilap dan papan kayu mungil bertuliskan: 'KOLAM RENANG RESMI DESA JAMUR — BUKA JAM 4 SORE'."
    ]
  },
  {
    t: "Jarum Jahit yang Menunjuk ke Utara",
    k: "Alam & Sains",
    m: 3,
    q: "Ingatkah kamu arah mana matahari terbit dan arah mana matahari terbenam?",
    p: [
      "\"Mustahil! Jarum jahit kan tidak punya mata, masa bisa tahu jalan pulang ke utara?\" bantah Bima sambil menatap mangkuk air di meja makan.",
      "\"Lihat saja sendiri,\" tantang Kakak sambil mengambil magnet kulkas warna merah. Kakak menggosokkan magnet itu ke jarum jahit tumpul sebanyak dua puluh kali dengan satu arah yang sama: sret, sret, sret!",
      "Kemudian Bima meletakkan selembar daun jeruk mengapung di tengah mangkuk air, lalu menaruh jarum itu pelan-pelan di atasnya.",
      "Pelan sekali, daun dan jarum itu mulai berputar sendiri di atas permukaan air yang tenang—hingga akhirnya berhenti menunjuk lurus ke arah pintu depan rumah! Saat Bima iseng memutar mangkuknya ke samping, jarum itu kembali berputar balik ke arah yang sama!",
      "\"Itu bukan sihir,\" jelas Kakak. \"Gosokan tadi bikin jarumnya jadi magnet kecil sementara. Bumi kita sendiri sebenarnya magnet raksasa, jadi ia menarik jarum itu lurus ke kutub utara!\"",
      "Bima langsung membawa mangkuk airnya keliling ruang tamu seperti kapten kapal yang baru menemukan kompas rahasia."
    ]
  },
  {
    t: "Kucing Oren Penjaga Toko Buku",
    k: "Cerpen",
    m: 3,
    q: "Apakah kamu lebih betah membaca di tempat yang ramai atau tempat yang tenang seperti toko buku Om Danu?",
    p: [
      "Toko buku kecil milik Om Danu di ujung jalan selalu wangi kertas baru dan kayu pinus. Tapi alasan utama anak-anak komplek betah duduk berjam-jam di karpet sudutnya adalah karyawan paling malas di sana: seekor kucing oranye gendut bernama Bab.",
      "Bab tidak pernah menata rak buku atau menjaga kasir. Pekerjaan resminya cuma tidur melingkar di atas bantal dekat rak buku anak.",
      "Sore itu Lana yang masih kelas satu kesulitan mengeja kata panjang di sebuah buku bergambar. Alisnya berkerut kesal, dan ia hampir menutup bukunya lalu pulang.",
      "Tiba-tiba Bab membuka satu matanya, berjalan pelan melewati buku, lalu menjatuhkan kepalanya yang berat dan hangat tepat di atas lutut Lana sambil menyalakan suara dengkurannya: PRRR... PRRR...",
      "Lana tersenyum geli sambil mengelus telinga oranye Bab. Entah kenapa rasa kesalnya hilang begitu saja. Ia kembali mengeja kata panjang itu pelan-pelan dari awal—dan kali ini berhasil!",
      "\"Bab memang guru baca terbaik,\" kata Om Danu dari meja kasir. \"Dia tidak pernah memotong ucapanmu, cuma menemani sampai kamu selesai.\""
    ]
  },
  {
    t: "Mencari Jejak Kepiting di Pantai Surut",
    k: "Alam & Sains",
    m: 4,
    q: "Hewan pantai kecil apa yang paling seru diamati saat air laut lagi surut?",
    p: [
      "Pukul enam pagi ketika air laut surut jauh ke tengah, pantai berpasir hitam berubah menjadi taman kolam batu yang penuh kejutan!",
      "Tara dan Kakak berjalan pelan membawa kaca pembesar plastik—dengan satu perjanjian ketat: boleh mengamati, tidak boleh ada hewan yang dibawa pulang.",
      "\"Lihat lubang kecil ini, Tar. Kenapa di pinggirnya ada bola-bola pasir rapi kayak kelereng?\" bisik Kakak sambil berjongkok diam.",
      "Mereka berdua mematung selama satu menit tanpa berkedip. SRET! Muncullah seekor kepiting hantu mungil berwarna krem pucat dengan dua mata menjulang seperti antena! Dengan capit kecilnya yang super cepat, ia menyapu sisa pasir menjadi bola-bola mini lalu melemparnya keluar pintu rumah!",
      "Di kolam batu sebelah, mereka menemukan kelomang yang memakai rumah cangkang keong bergaris biru, dan tiga ikan kecil yang bersembunyi di balik ganggang hijau.",
      "Sebelum air laut mulai naik lagi siang nanti, Tara melambaikan tangan pamit ke kolam batu—meninggalkan seluruh penghuninya tetap aman di rumah laut mereka."
    ]
  },
  {
    t: "Pesan Selamat Malam dari Semua Mainan",
    k: "Pengantar Tidur",
    m: 3,
    q: "Mainan atau benda apa di kamarmu yang paling sering menemanimu di malam hari?",
    p: [
      "Ketika sakelar lampu kamar ditekan dan cahaya berganti temaram lampu tidur kuning, seluruh ruangan perlahan berubah menjadi tempat yang sangat tenang.",
      "Di atas rak buku, Boneka Beruang melambaikan tangan kapasnya pelan: \"Terima kasih sudah mengajakku jalan-jalan hari ini. Sampai jumpa besok pagi.\"",
      "Di dalam kotak kayu, mobil-mobilan merah mematikan lampu depannya yang tak terlihat dan memarkirkan bannya rapi di samping balok kayu: \"Mesin sudah istirahat, besok kita balapan lagi.\"",
      "Buku cerita yang baru saja selesai dibaca menutup sampulnya rapat, menjaga semua tokohnya tidur aman di antara lembaran kertas.",
      "Sekarang tinggal kamu. Letakkan kepalamu di bantal yang dingin, tarik napas hangat sekali lagi, dan biarkan malam menjaga tidurmu sampai pagi tiba."
    ]
  },
  {
    t: "Ekspedisi Rakit Sandal di Selokan Halaman",
    k: "Petualangan",
    m: 3,
    q: "Kalau kamu ikut lomba rakit mini bareng Aldo, bahan apa di rumah yang mau kamu pakai jadi kapal?",
    p: [
      "Hujan deras satu jam baru saja berhenti, mengubah selokan paving depan rumah Aldo menjadi sungai kecil berarus deras yang jernih!",
      "\"Lomba Rakit Nusantara dimulai dalam lima menit!\" seru Aldo sambil membagikan syarat utama kepada Boni dan Tini: kapal harus dibuat dari benda temuan di halaman tanpa merusak satu pun tanaman Ibu!",
      "Aldo merangkai tiga ranting kering diikat rumput panjang dengan layar daun mangga gugur. Boni memakai setengah kulit jeruk bali berbentuk mangkuk lengkap dengan bendera lidi, sementara Tini meluncurkan perahu kertas yang bagian bawahnya sudah digosok lilin krayon supaya tahan air!",
      "\"Satu... dua... tiga... MELUNCUR!\"",
      "Ketiga kapal mini itu meluncur cepat melewati 'Jeram Kerikil', berputar dramatis di 'Pusaran Daun Kering', lalu kapal kulit jeruk Boni tiba-tiba miring nyangkut di tutup botol!",
      "Bukannya membiarkannya tertinggal, perahu ranting Aldo malah menabrak pelan kulit jeruk itu dari belakang hingga keduanya meluncur bersama-sama melewati garis finis di ujung gang—basah di ujung sandal, tapi tertawa paling puas sore itu!"
    ]
  },

  {
    t: "Misteri Bola Merah yang Selalu Kembali",
    k: "Misteri",
    m: 3,
    q: "Kira-kira hewan pintar apa lagi di lingkungan rumah yang suka melakukan hal tak terduga?",
    p: [
      "Senin sore bola karet merah milik Gio raib dari teras. Selasa pagi bola itu tergeletak rapi di atas keset pintu rumah. Rabu sore hilang lagi. Kamis pagi balik lagi ke keset!",
      "\"Bola ini pasti berhantu—atau dia kangen rumah tiap subuh!\" bisik Gio sambil menaruh bolanya di pinggir pot melati sebagai umpan, lalu bersembunyi di balik tirai jendela bersama Kakak.",
      "Lima belas menit berlalu. Jalanan sepi. Tiba-tiba pagar kayu yang sedikit terbuka bergeser dua senti.",
      "Seekor anjing kampung cokelat berkalung biru milik Pak RT melangkah masuk dengan langkah santai! Ia menoleh kiri-kanan, mengendus bola merah, menggigitnya lembut tanpa merusaknya, lalu membawanya lari kecil ke lapangan ujung gang.",
      "Gio melongo. \"Lho, bukannya dia pencuri? Kok tiap pagi dikembalikan?!\"",
      "Kakak menunjuk jam dinding pukul setengah enam sore. \"Tunggu saja jam makannya!\" Benar saja: lima menit sebelum magrib, anjing pintar itu berjalan balik melewati pagar, meletakkan bola merah persis di tengah keset rumah Gio, lalu berlari pulang saat dipanggil Pak RT!",
      "Sore berikutnya Gio tidak lagi mengintip dari balik tirai—ia langsung menunggu di teras membawa bola merah supaya mereka bisa main lempar tangkap resmi."
    ]
  },
  {
    t: "Ayam Jago yang Lupa Bunyi Kokoknya",
    k: "Cerita Kocak",
    m: 3,
    q: "Suara hewan apa yang menurutmu paling lucu kalau tertukar dengan suara hewan lain?",
    p: [
      "Pukul lima pagi di Peternakan Pak Budi, semua hewan tidur pulas menanti alarm resmi harian mereka: Jago Merah!",
      "Masalahnya, kemarin sore Jago Merah kebanyakan nongkrong mendengar Kambing dan Bebek bergosip di dekat bak air. Akibatnya pagi ini saat naik ke pagar kayu dan menarik napas penuh...",
      "\"MBEK-KWEK-RUYUUUK!\" suara itu melengking cempreng sampai Jago Merah sendiri kaget dan nyaris terjungkal dari pagar!",
      "Kambing di kandang sebelah langsung menoleh tersinggung. Bebek Putih di kolam sampai berhenti mengayuh kaki. Jago Merah berdeham malu: ehem-ehem! Ia mencoba sekali lagi lebih keras: \"KUKU-PIPI-PRIIIIT!\" Kali ini persis peluit tukang parkir!",
      "Pintu rumah terbuka. Pak Budi keluar memakai sarung sambil tertawa terbahak-bahak sampai menepuk lutut. \"Wah, alarm edisi terbatas! Besok bunyi terompet tahun baru ya, Go!\"",
      "Setelah minum air hangat dari mangkuk dan sarapan jagung manis, tenggorokan Jago Merah akhirnya pulih—meski sesekali saat lagi iseng, ia sengaja menyelipkan bunyi 'kwek!' pelan di ujung kokoknya hanya untuk melihat Bebek Putih salah tingkah."
    ]
  },
  {
    t: "Cicak yang Lupa Cara Merayap",
    k: "Fabel",
    m: 3,
    q: "Pernahkah kamu terlalu banyak berpikir saat melakukan sesuatu yang sebenarnya sudah kamu bisa?",
    p: [
      "Semua bermula gara-gara Cici si Cicak Teras melamun terlalu lama memandangi awan berbentuk donat gula.",
      "Begitu seekor nyamuk lewat di dekat lampu dinding, Cici bersiap menerkam—lalu tiba-tiba otaknya bertanya satu hal berbahaya: \"Eh, kalau merayap di dinding, kaki kiri depan duluan atau kanan belakang duluan ya?\"",
      "Selesai! Seketika keempat kaki Cici kaku seperti tusuk gigi! Kaki depannya malah bersilang dengan kaki belakang, badannya tergelincir, dan PLUK! Ia mendarat empuk di atas bantal kursi rotan.",
      "Semut Merah yang sedang memanggul remah biskuit berhenti dan tertawa kecil. \"Kamu kebanyakan mikir, Ci! Memangnya kemarin waktu lari dari kucing, kamu sempat menghitung kaki?\"",
      "\"Tentu tidak!\" sahut Cici kesal sambil mencoba merayap lagi ke tiang teras—dan jatuh lagi karena masih sibuk melirik kakinya sendiri.",
      "\"Sudah, tutup matamu dua detik, jangan lihat kakimu. Lihat saja nyamuk di atas lampu itu!\" seru Semut.",
      "Cici menarik napas, menatap seekor laron gendut di dekat lampu dinding—dan tanpa sadar, SRET-SRET-SRET! Keempat kakinya langsung melesat naik ke plafon seperti biasa! Dari atas sana ia hanya mengedipkan mata bangga ke arah Semut di bawah."
    ]
  },
  {
    t: "Tukang Jahit Bayangan",
    k: "Fantasi",
    m: 4,
    q: "Kalau bayanganmu bisa lepas sebentar untuk bermain, kira-kira dia mau pergi ke mana dulu?",
    p: [
      "\"Lari terus sih, ujung topiku sampai nyangkut di pagar bambu!\" keluh sebuah suara pipih dari atas aspal.",
      "Sinta berhenti mendadak dan menunduk. Astaga! Bayangannya sendiri terduduk lemas di pinggir jalan, dan bagian ujung topi di bayangannya sobek sejengkal karena tadi tersangkut paku pagar!",
      "Setiap Sinta melangkah, bayangannya tertinggal setengah meter dan bergoyang seperti kain basah. Kebetulan Kakek Penjaga Taman melihat kejadian itu dan menunjuk sebuah tenda kecil di balik pohon beringin.",
      "Di dalamnya duduk Pak Kelam, penjahit bayangan keliling. Jarumnya terbuat dari seberkas sinar bulan perak, dan benangnya dipintal dari kabut subuh.",
      "\"Duduk tenang ya, Nak,\" kata Pak Kelam ramah sambil menjepit bayangan hitam Sinta dengan jepitan kayu. Srek, srek, srek! Jarum cahaya bergerak lincah menjahit bagian topi yang sobek.",
      "\"Geli, Pak! Rasanya kayak kaki diusap bulu kucing!\" cekikikan Sinta sambil menahan kakinya agar tidak bergoyang.",
      "Lima menit selesai! Bayangan Sinta kembali tegap sempurna—dan sebagai bonus, Pak Kelam diam-diam menjahitkan gambar sayap kecil di punggung bayangan itu, yang hanya muncul kalau Sinta melompat tinggi di bawah matahari sore."
    ]
  },
  {
    t: "Pohon Belimbing yang Jadi Jam Alam",
    k: "Alam & Sains",
    m: 3,
    q: "Tanda alam apa di sekitar rumahmu yang memberi tahu kalau pagi atau sore sudah tiba?",
    p: [
      "\"Kakek! Pohon belimbingnya sakit! Daunnya lemas layu semua!\" teriak Salsa panik sambil menyeret ember air penuh dari sumur belakang.",
      "Saat itu pukul setengah enam sore. Kakek yang sedang duduk di kursi goyang teras cuma tersenyum kalem menyeruput tehnya. \"Dia tidak sakit, Sal. Dia lagi tarik selimut mau tidur.\"",
      "Salsa mengerutkan dahi mengira Kakek bercanda. Benar saja, seluruh daun belimbing yang tadi siang mekar lebar kini melipat ke bawah rapi sekali, berpasangan seperti tangan sedang berdoa!",
      "\"Coba besok jam enam pagi kamu cek lagi, tanpa disiram,\" tantang Kakek.",
      "Esok paginya Salsa bangun pukul enam kurang lima hanya untuk mengintip pohon itu dari teras. Begitu matahari pagi memancarkan cahaya hangat melewati atap kandang ayam, perlahan-lahan satu per satu daun belimbing itu terbuka mekar lagi dengan segar!",
      "Ternyata tanaman belimbing memang 'tidur' saat gelap untuk menjaga kelembapan dan menghemat tenaga di malam hari. Selama liburan di kampung, Salsa tak pernah lagi melirik jam dinding—kalau daun belimbing mulai menguncup, itu tandanya ia harus cepat-cepat mandi sore!"
    ]
  },
  {
    t: "Sepatu Baru untuk Hari Hujan",
    k: "Cerpen",
    m: 3,
    q: "Pernahkah kamu sudah siap banget memakai barang baru, eh rencananya malah tertunda?",
    p: [
      "Jam tujuh pagi, sepatu bot karet biru bergambar roket sudah terpasang rapi di kaki Arka. Celana pendeknya rapi. Bahkan ia sudah menyiapkan payung kuning di depan pintu.",
      "Satu-satunya masalah: di luar sana matahari bersinar terik sekali tanpa satu pun awan di langit! Suara jangkrik siang malah berbunyi nyaring seperti mengejek.",
      "\"Yah, kapan hujannya turun?\" gerutu Arka pukul sepuluh pagi sambil tetap memakai sepatu botnya di teras—kakinya sudah mulai kepanasan.",
      "Ayah yang baru selesai menyapu halaman menatap sepatu roket yang mengilap itu. \"Kalau menunggu langit kelamaan, bagaimana kalau kita bikin hujan buatan sambil bantu Ibu menyiram kebun cabai?\"",
      "Mata Arka langsung menyala! Ayah memasang kepala semprotan halus ke selang air taman. Begitu keran dibuka, semburan titik air halus meluncur ke udara membentuk gerimis buatan yang berkilau kena matahari—lengkap dengan pelangi mini di antara daun melati!",
      "CIPRAT! CIPRAT! Arka berlari-lari kecil melewati genangan air ubin sambil tertawa paling nyaring. Sorenya saat matahari turun, hujan sungguhan baru turun—kali ini Arka menontonnya santai dari sofa sambil makan pisang goreng tanpa sepatu bot."
    ]
  },
  {
    t: "Kereta Malam Menuju Rumah Nenek",
    k: "Petualangan",
    m: 4,
    q: "Suara atau sensasi apa yang paling kamu ingat saat bepergian naik kereta atau kendaraan malam?",
    p: [
      "Pukul delapan malam, peluit peron berbunyi nyaring: PRIIIIT! Untuk pertama kalinya seumur hidup, Lutfi naik kereta api malam jarak jauh menuju kampung Nenek!",
      "Begitu roda besi mulai berputar pelan—jedug... jedug... jedug—Lutfi menempelkan ujung hidungnya di kaca jendela yang dingin.",
      "Kota perlahan tertinggal di belakang. Lampu jalanan berubah menjadi garis cahaya keemasan yang melesat cepat, lalu digantikan hamparan sawah gelap yang di kejauhan tampak seperti lautan tinta dengan bintik-bintik lampu desa.",
      "Di gerbong makan saat menemani Ayah membeli cokelat panas, Lutfi tergelak melihat dirinya sendiri berjalan miring-miring ke kiri dan kanan seperti pelaut di atas kapal yang bergoyang!",
      "\"Pegangan kursi biar nggak nyasar ke meja orang, Kapten,\" canda Ibu sambil menyelimuti bahu Lutfi sekembalinya ke kursi penumpang.",
      "Bunyi rel yang berulang—jek-jek-dug, jek-jek-dug—lama-lama terasa seperti ayunan raksasa yang meninabobokan. Ketika Lutfi membuka mata lagi, cahaya oranye fajar sudah menyinari gunung biru tepat di luar jendela, dan stasiun rumah Nenek tinggal dua belokan lagi."
    ]
  },
  {
    t: "Jam Dinding yang Suka Jalan Mundur",
    k: "Fantasi",
    m: 4,
    q: "Kalau kamu bisa mengulang lima menit terakhir di hari ini, bagian mana yang mau kamu ulang?",
    p: [
      "\"Jangan pernah sentuh tombol di belakang jam ruang tamu!\" pesan Bibi Tuti setiap kali Tala menginap. \"Jam itu agak keras kepala. Tiap Minggu sore dia suka jalan mundur lima menit.\"",
      "Tala pikir jam tua berbingkai kayu itu cuma kehabisan baterai. Sampai hari Minggu sore pukul empat lewat lima puluh, tragedi besar terjadi di ruang tamu.",
      "Tala baru saja mengambil mangkuk es krim stroberi dua scoop penuh—lalu jempol kakinya tersandung karpet! Mangkuk itu miring, dan PLOK! Kedua bola es krim merah muda mendarat telak di lantai keramik!",
      "Bibir Tala bergetar, siap meledakkan tangis. Tepat saat itu, jam dinding di atas bufet berbunyi: TENG!",
      "Jarum menitnya tiba-tiba berputar mundur lima langkah dengan cepat: TIK-TIK-TIK-TIK-TIK! Di depan mata Tala yang melongo, es krim di lantai melesat mundur naik ke udara, kembali utuh ke dalam mangkuk, sementara kakinya sendiri mundur dua langkah menjauhi karpet!",
      "Tala terdiam lima detik memandangi mangkuk es krim yang dingin dan bersih di tangannya. Tanpa pikir panjang, ia langsung duduk rapi di sofa lalu menyendok es krimnya cepat-cepat sebelum jam itu sempat berubah pikiran lagi!"
    ]
  },
  {
    t: "Merpati yang Salah Alamat",
    k: "Cerita Kocak",
    m: 3,
    q: "Pernahkah kamu salah masuk kelas, salah kirim pesan, atau salah panggil orang yang bikin ngakak?",
    p: [
      "Posi adalah merpati pos terbaik di Bukit Timur—kecuali kalau ada tukang gorengan baru buka di jalur terbangnya.",
      "Pagi itu Posi membawa surat bergambar matahari yang dikirim Anak Ayam untuk Nenek Ayam di Puncak Timur. Baru terbang lima menit, wangi pisang goreng hangat melesat naik ke hidungnya! Posi berbelok sebentar hanya untuk mengintip... lalu kehilangan arah karena awan tipis!",
      "Dengan penuh percaya diri Posi menukik turun, menaruh surat di pangkuan penerima, dan berseru gagah: \"Paket gambar matahari tiba, Nenek!\"",
      "Penerimanya ternyata berbadan besar, berbulu cokelat, dan bergigi taring—Kakek Beruang yang lagi duduk cemberut sendirian di Bukit Barat!",
      "Jantung Posi serasa jatuh ke cakar! Ia menutup mata bersiap dimarahi. Namun Kakek Beruang malah tersenyum lebar membaca tulisan besar di gambar itu: 'SEMOGA HARI INI HANGAT!'",
      "\"Wah, pas sekali! Saya lagi sedih karena hujan kemarin,\" kata Kakek Beruang gembira. Posi menghela napas lega lalu buru-buru menjelaskan bahwa itu salah alamat. Kakek Beruang tetap tertawa ramah, memberi Posi gambar kue madu sebagai balasan, dan menunjuk arah matahari terbit agar Posi tidak salah mampir warung gorengan lagi!"
    ]
  },
  {
    t: "Kunang-Kunang Penutup Lampu",
    k: "Pengantar Tidur",
    m: 3,
    q: "Mana yang lebih bikin kamu cepat mengantuk: kamar gelap total atau lampu tidur redup?",
    p: [
      "Di Desa Rimba setiap pukul sembilan malam, petugas kecil bernama Kuku si Kunang-Kunang memulai patroli malamnya dari dahan ke dahan.",
      "Berbeda dengan lampu senter yang menyilaukan, cahaya di ekor Kuku berpendar kuning hangat sekali—sehangat lampu tidur di sudut meja kamar.",
      "Ia berhenti sebentar di depan lubang pohon keluarga tupai. \"Sudah cuci muka dan sikat gigi?\" bisiknya pelan.",
      "\"Sudah, Kak Kuku!\" sahut tiga suara kecil dari balik selimut daun kering yang wangi kayu manis.",
      "Kuku tersenyum, lalu perlahan meredupkan cahaya ekornya: dari kuning hangat, menjadi temaram redup, lalu tinggal titik kecil sebelum padam tenang.",
      "Satu per satu sarang di pohon rimba pun gelap nyaman, dan malam menaburkan udara sejuk supaya semua tidur pulas hingga pagi."
    ]
  },
  {
    t: "Catatan Rahasia di Balik Lukisan Mercusuar",
    k: "Misteri",
    m: 4,
    q: "Jika keluargamu menulis pesan untuk dibaca 10 tahun lagi, pesan apa yang mau kamu tulis?",
    p: [
      "\"Ayah, ada kertas nyelip di belakang lukisan kapal ini!\" seru Sari sambil menahan bingkai kayu berat yang sedang ia lap di hari kerja bakti rumah.",
      "Di antara papan tripleks belakang dan kanvas lukisan mercusuar tua itu, memang terlihat ujung kertas surat yang sudah menguning kecokelatan.",
      "Begitu Ayah membuka kawat pengaitnya perlahan, keluarlah amplop tanpa perangko bertanggal dua puluh tahun lalu! Jantung Sari langsung berdetak seru seperti baru menemukan pesan rahasia bangsawan masa lalu.",
      "Ibu ikut mendekat dari dapur dengan celemek masih terpasang. Mereka berempat membuka lipatan kertas itu bersama-sama di meja ruang tamu.",
      "Ternyata di dalamnya tertulis tulisan tangan rapi milik Ayah dan Ibu sendiri waktu pertama kali membeli rumah itu sebelum Sari lahir: 'Untuk siapa pun yang membersihkan lukisan ini nanti: semoga rumah ini selalu ramai tawa anak-anak dan bau kue panggang di hari Minggu.'",
      "Ibu langsung tertawa malu sambil menutupi wajahnya karena lupa pernah menulis itu. Sore harinya sebelum bingkai ditutup kembali, Sari menambahkan satu baris di bawahnya pakai spidol biru: 'Sudah terbukti! Kue pisangnya enak sekali. — Sari, 8 tahun'."
    ]
  },
  {
    t: "Biji Kacang yang Menari di Atas Kapas",
    k: "Alam & Sains",
    m: 3,
    q: "Menurutmu kenapa tanaman hampir selalu tumbuh membengkok ke arah jendela?",
    p: [
      "Hari Senin, Nara menaruh lima biji kacang hijau keras di atas kapas basah dalam gelas plastik bening. \"Mana mungkin batu kecil begini bisa jadi daun?\" gerutu adiknya sambil mengetuk gelas.",
      "Hari Selasa, masih sunyi. Biji hanya tampak menggendut sedikit seperti habis makan kenyang.",
      "Rabu pagi sebelum sarapan, Nara bersorak kencang sampai memanggil seluruh rumah! Kulit kelima biji hijau itu pecah terbuka, dan ekor putih mungil melengkung turun memeluk kapas basah!",
      "Hari Jumat, batang hijau pucat mulai berdiri tegak mengangkat dua helai daun pertama menghadap jendela dapur. Nah, di sinilah eksperimen iseng Nara dimulai: ia memutar gelas itu 180 derajat sehingga semua daun menghadap ke dinding dapur yang gelap!",
      "Sabtu pagi ketika dicek lagi... seluruh batang kecambah itu membengkok tajam ke belakang seperti sedang senam kayang, memutar daunnya kembali menghadap cahaya jendela!",
      "Ternyata tanaman tidak punya mata, tapi setiap sel batangnya bisa merasakan arah sinar matahari supaya bisa memasak makanan mereka sendiri."
    ]
  },
  {
    t: "Rusa yang Suka Menggantung Lentera",
    k: "Fabel",
    m: 4,
    q: "Hal kecil apa yang bisa kita lakukan agar orang lain merasa lebih aman saat berjalan di dekat kita?",
    p: [
      "Setiap senja menjelang gelap di Hutan Pinus, Raka si Rusa Muda punya kebiasaan yang sering diledek tupai: ia menggantungkan lentera kerang berisi kunang-kunang ramah di ujung tanduk kirinya.",
      "\"Tanduk itu buat gagah-gagahan, bukan buat tiang lampu jalan!\" goda Tupai dari dahan atas.",
      "Raka cuma tersenyum lalu berjalan santai melewati jembatan kayu yang licin—menunggu rombongan tikus ladang menyeberang dengan terang sebelum melanjutkan pulang ke lembah.",
      "Suatu malam hujan gerimis turun mendadak disertai kabut tebal. Air memadamkan lentera kunang-kunang di tanduk Raka hingga ia sendiri tidak bisa melihat akar pohon yang melintang di jalan pulang.",
      "Raka berhenti bingung di tengah kabut. Tiba-tiba dari arah jembatan kayu muncul tujuh titik cahaya kecil yang bergerak beriringan mendekatinya!",
      "Ternyata itu keluarga tikus ladang membawa obor ranting kecil, dan kura-kura tua yang menaruh batu bercahaya di tempurungnya. \"Malam ini giliran kami yang jadi tiang lampu buatmu, Raka!\" seru mereka serempak mengawal Raka sampai pintu lembah."
    ]
  },
  {
    t: "Kaos Kaki Belang di Hari Pentas Seni",
    k: "Cerpen",
    m: 3,
    q: "Pernahkah kejadian 'salah pakai' atau 'lupa sesuatu' justru berakhir jadi cerita paling seru?",
    p: [
      "Tiga menit sebelum tirai panggung pentas seni sekolah dibuka, Danu yang sudah lengkap memakai rompi bajak laut baru melirik sepatunya.",
      "Jantungnya langsung menciut. Karena subuh tadi lampu kamarnya redup dan ia terburu-buru, kaki kanannya memakai kaus kaki merah-putih bergaris, sementara kaki kirinya memakai kaus kaki biru bermotif bintang kuning!",
      "\"Bu Guru! Saya salah pakai kaus kaki! Boleh pinjam gunting buat sembunyi di dalam tong kayu saja?\" bisik Danu panik di belakang panggung.",
      "Bu Guru melirik kedua kaki Danu, lalu malah tertawa puas. \"Justru ini luar biasa! Kamu kan memerankan Kapten Bajak Laut Linglung yang kapalnya sering miring! Bajak laut mana yang kaus kakinya serasi?\"",
      "Danu terdiam sejenak lalu ikut nyengir. Saat giliran beraksi di panggung, setiap kali harus memberi hormat di dialog komedi, Danu sengaja mengangkat kaki kirinya tinggi-tinggi memamerkan kaus kaki bintang kuningnya.",
      "Penonton tertawa paling riuh sepanjang pentas—dan setelah acara selesai, tiga adik kelas malah bertanya di mana mereka bisa membeli kaus kaki belang seperti milik Kapten Danu!"
    ]
  },
  {
    t: "Buku Gambar yang Bisa Mengedipkan Mata",
    k: "Fantasi",
    m: 3,
    q: "Kalau gambarmu di kertas tiba-tiba bisa hidup lima menit, gambar apa yang paling seru kamu ajak ngobrol?",
    p: [
      "Zara bukan anak yang jago menggambar lurus. Rumah buatannya sering miring ke kanan, mataharinya berbentuk persegi, dan kucing gambarannya punya satu kuping lebih panjang.",
      "Malam itu sebelum tidur, ia menggambar seekor dinosaurus ungu bertopi koki—lalu ketiduran sebelum sempat mewarnai bagian ekornya.",
      "Keesokan paginya saat Zara membuka buku gambar di meja makan, dinosaurus ungu itu... MENGEDIPKAN MATA! Lalu melangkah keluar dari halaman kertas dengan bunyi kaki mungil: tap-tap-tap di atas taplak meja!",
      "\"Hei, Pelukis!\" seru dinosaurus ungu itu sambil menunjuk pantatnya dengan tangan pendek. \"Ini bagian ekornya masih putih bening! Dingin tahu kena angin kipas!\"",
      "Zara melongo sampai roti selainya hampir terjatuh, lalu tertawa terbahak-bahak. Ia segera mengambil krayon hijau dan biru, lalu mewarnai ekor si dinosaurus dengan motif polkadot yang meriah.",
      "Dinosaurus bertopi koki itu berputar senang di atas meja makan, memberi hormat sekali, lalu melompat masuk kembali ke halaman buku—meninggalkan noda kecil serbuk krayon hijau di taplak meja!"
    ]
  },
  {
    t: "Penjelajahan Senter di Taman Kunang-Kunang",
    k: "Alam & Sains",
    m: 4,
    q: "Pernahkah kamu melihat cahaya kunang-kunang asli, atau melihat langit penuh bintang jauh dari lampu kota?",
    p: [
      "Malam itu gardu listrik di kampung Kakek padam sebentar selama satu jam. Sementara sepupunya mengeluh karena TV mati, Fira malah diajak Kakek jalan kaki ke tepi pematang sawah dengan satu syarat aneh: \"Senternya matikan dulu, ya.\"",
      "Awalnya Fira agak gugup melangkah dalam gelap. Namun setelah dua menit mata mereka terbiasa, pemandangan di depan sawah bikin napas Fira tertahan!",
      "Di antara batang padi yang bergoyang pelan, ratusan titik cahaya kuning-hijau kecil berkedip naik-turun seperti bintang jatuh yang lupa pulang ke langit! Kunang-kunang!",
      "\"Kenapa mereka nggak muncul pas lampu jalan nyala, Kek?\" bisik Fira.",
      "\"Cahaya mereka itu cara mereka saling mengobrol mencari teman,\" bisik Kakek. \"Kalau senter kita dinyalakan terang-terang, mereka jadi silau dan tidak bisa melihat sinyal temannya sendiri.\"",
      "Seekor kunang-kunang terbang pelan dan hinggap sebentar di ujung lengan kaus Fira, berkedip tiga kali tanpa terasa panas sedikit pun, lalu terbang kembali ke gelapnya sawah—persis saat lampu desa di kejauhan menyala lagi."
    ]
  },
  {
    t: "Warung Es Lilin Bu Sari",
    k: "Cerpen",
    m: 3,
    q: "Rasa es lilin atau jajanan pulang sekolah apa yang paling kamu suka?",
    p: [
      "Pukul satu siang sepulang sekolah di Gang Melati, tidak ada tempat yang lebih ramai daripada kulkas tua di teras rumah Bu Sari.",
      "Di dalamnya tersusun rapi es lilin buatan sendiri: kacang hijau gurih, mangga segar, stroberi susu, dan cokelat kesukaan semua anak.",
      "Hari itu Rara cuma berdiri di pinggir pagar sambil memegang tali tasnya. Dompet uang sakunya tertinggal di laci bangku sekolah, jadi ia hanya menelan ludah mendengar suara plastik es disobek teman-temannya.",
      "Bu Sari yang matanya sangat jeli langsung memanggil dari teras. \"Rara! Tolong bantu Ibu gulung plastik pembungkus di meja ini sebentar, boleh? Tangan Ibu lagi pegang lap basah.\"",
      "Rara mengangguk semangat dan merapikan gulungan plastik kecil itu dalam dua menit hingga rapi sekali. Sebagai gantinya, Bu Sari membuka tutup kulkas dan menyodorkan satu es lilin kacang hijau paling besar.",
      "\"Ini upah asisten ahli teras!\" kata Bu Sari sambil mengedipkan mata. Hari itu es lilinnya terasa dua kali lebih segar karena Rara merasa ikut bekerja mendapatkannya."
    ]
  },
  {
    t: "Lampion Kertas di Desa Lembah",
    k: "Pengantar Tidur",
    m: 3,
    q: "Suasana malam seperti apa yang paling cepat bikin hatimu terasa tenang?",
    p: [
      "Di sebuah desa kecil yang terletak di antara dua bukit hijau, warga punya kebiasaan indah setiap malam tiba.",
      "Pukul tujuh malam, setiap keluarga menggantungkan satu lampion kertas warna kuning madu di teras depan rumah mereka. Dari puncak bukit, desa itu tampak seperti gugusan bintang hangat yang turun beristirahat.",
      "Cahaya lampion itu sangat lembut sehingga burung-burung yang tidur di pohon mangga tidak merasa terganggu.",
      "Saat pukul sembilan tiba, setelah anak-anak selesai menggosok gigi dan masuk ke balik selimut, orang tua mereka melangkah pelan ke teras lalu meniup lilin kecil di dalam lampion satu per satu: fuuuh!",
      "Satu cahaya padam, disusul cahaya di rumah sebelah, lalu rumah di tikungan—hingga seluruh desa tenang diselimuti malam sejuk dan langit berbintang sampai pagi."
    ]
  },
  {
    t: "Penghapus Karet yang Suka Menggambar Ulang",
    k: "Dongeng",
    m: 3,
    q: "Pernahkah kesalahan kecil pas menggambar justru jadi bagian paling keren di gambarmu?",
    p: [
      "Di dalam kotak pensil Nabila, penghapus putih bernama Popo selalu merasa paling tidak keren sedunia.",
      "Pensil warna merah bisa menggambar apel, spidol biru bisa melukis laut, sedangkan pekerjaan Popo cuma berguling-guling menghapus garis yang salah sampai badannya kotor oleh remah karet!",
      "\"Aku cuma tukang menghilangkan karya orang,\" gerutu Popo di pojok kotak pensil.",
      "\"Jangan salah!\" sahut Pensil Kayu di sebelahnya. \"Tunggu saja sampai Nabila menggambar langit malam besok.\"",
      "Keesokan sorenya, Nabila memblok satu halaman penuh kertas gambarnya dengan krayon biru tua dan hitam pekat—lalu ia kebingungan karena tidak punya cat putih untuk menggambar bulan sabit dan bintang!",
      "Tiba-tiba jari Nabila mengambil Popo dari kotak pensil. SRET, SRET! Dengan ujung bersih Popo, Nabila menghapus sebagian krayon biru membentuk bulan sabit putih melengkung dan titik-titik bintang terang! Popo langsung bangga bukan main—ternyata menghapus juga bisa melahirkan cahaya."
    ]
  },
  {
    t: "Peta Kota Rahasia di Kardus Bekas",
    k: "Petualangan",
    m: 3,
    q: "Kalau ada kardus kulkas atau mesin cuci kosong di rumahmu, mau kamu ubah jadi markas apa?",
    p: [
      "Mesin cuci baru di rumah baru saja dikeluarkan dari bungkusnya—dan sementara Ayah serta Ibu sibuk membaca buku petunjuk mesin, Bima dan adiknya Lala langsung menguasai harta karun sesungguhnya: kardus cokelat raksasa!",
      "Dengan bantuan Ayah memotongkan dua jendela bundar dan pintu lipat di samping, ruang keluarga berubah menjadi Samudra Pasifik.",
      "Lala menempelkan piring kertas sebagai setir kapal selam, lalu menggambar ikan pari dan gurita di dinding kardus menggunakan spidol warna-warni. Dua bantal sofa dimasukkan sebagai kursi komandan, lengkap dengan biskuit keju sebagai bekal ekspedisi.",
      "\"Periskop naik! Ada bantal raksasa di arah ruang makan!\" seru Bima sambil mengintip lewat lubang karton gulungan tisu.",
      "Sepanjang sore kapal selam kardus itu sudah menembus Palung Sofa, mampir di Pulau Dapur mengambil air minum, dan berlabuh aman di Pelabuhan Kamar Mandi tepat saat jam mandi tiba."
    ]
  },
  {
    t: "Cermin yang Suka Memuji",
    k: "Dongeng",
    m: 3,
    q: "Pujian tulus apa yang paling ingin kamu dengar saat lagi merasa kurang percaya diri?",
    p: [
      "Di kamar mandi rumah nenek tergantung cermin tua berbingkai kuningan yang bagian pinggirnya agak berbintik. Kata nenek, cermin itu dulu milik seorang penyair yang ramah.",
      "Suatu pagi Mina berdiri di depan cermin itu dengan wajah keruh. Rambutnya mencuat ke segala arah seperti sarang burung, dan kemarin ia grogi saat membaca puisi di depan kelas.",
      "Tiba-tiba muncul tulisan berembun hangat di kaca cermin: 'Rambutmu pagi ini keren sekali, mirip singa kecil yang gagah!'",
      "Mina terperanjat sampai sikat giginya nyaris lepas! Ia mengusap kaca itu, tapi embunnya langsung menghilang. Ketika Mina menyisir rambutnya rapi dan mencoba tersenyum sedikit, muncul lagi tulisan berkilau tipis di sudut kaca: 'Nah, senyum itu jauh lebih cocok untukmu hari ini!'",
      "Anehnya, tidak pernah ada tulisan lagi setelah itu. Namun setiap kali Mina grogi di depan kelas, ia selalu membayangkan cermin kuningan nenek sedang mengedipkan mata memberi semangat."
    ]
  },
  {
    t: "Gigi Susu yang Goyang di Hari Senin",
    k: "Cerita Kocak",
    m: 3,
    q: "Masih ingatkah kamu momen lucu waktu gigi susumu goyang atau copot pertama kali?",
    p: [
      "Sejak pukul tujuh pagi di kelas, Rafi menampakkan ekspresi paling serius sedunia. Ia bicara tanpa membuka mulut lebar, dan setiap kali tertawa ia langsung menutup mulut pakai kedua tangan.",
      "Bukan karena sariawan. Gigi depan bawahnya goyang maju-mundur seperti pagar kayu yang bautnya kendor!",
      "\"Gawat kalau copot pas upacara atau ketelan pas minum es teh,\" bisik Rafi ngeri pada teman sebangkunya, Sani, saat jam istirahat.",
      "Sani yang sedang mengunyah apel potong renyah malah tertawa lebar—memamerkan sebuah lubang kosong tepat di barisan gigi depannya! \"Lihat punyaku! Minggu lalu copot pas aku lagi gigit donat!\"",
      "\"Hah? Donat yang empuk?\" tanya Rafi tak percaya.",
      "\"Iya! Kata dokter gigi itu tandanya gigi dewasamu yang lebih kuat lagi antre mau naik!\" Sorenya di rumah saat Rafi baru saja menggigit jagung rebus hangat, TEK! Gigi susunya lepas mulus di atas jagung tanpa rasa sakit sama sekali—dan Rafi langsung lari ke cermin memamerkan 'jendela angin' barunya!"
    ]
  },
  {
    t: "Penjaga Kebun Sekolah yang Misterius",
    k: "Misteri",
    m: 4,
    q: "Siapa orang di sekolah atau lingkunganmu yang sering berbuat baik tanpa banyak bicara?",
    p: [
      "Ini misteri paling bikin bingung anak-anak kelas tiga: setiap Jumat sore sebelum pulang, tanaman tomat di pot kelas tampak lesu karena sinar matahari. Tapi setiap Senin pagi saat gerbang dibuka, tanah pot itu selalu lembap segar dan bahkan sudah dipasangi tiang penyangga bambu yang rapi!",
      "\"Sekolah kan dikunci Sabtu-Minggu! Apa ada hujan khusus yang cuma menyiram pot kelas tiga?\" tanya Lina sambil memeriksa pot bersama dua temannya.",
      "Mereka mencoba menanyai Pak Ujang petugas kebersihan, tapi beliau cuma tersenyum menunjuk ke arah gerbang luar.",
      "Rahasia itu baru terkuak Kamis sore saat latihan pramuka bubar lebih lambat. Dari balik pagar bambu belakang, Lina melihat seseorang bertopi caping berjalan pelan memikul gembor air menuju deretan pot kelas tiga.",
      "Ternyata itu Nenek Marni, penjual gorengan di depan sekolah! Setiap sore setelah beres berjualan, ia mampir menimba air dari sumur luar untuk menyiram pot anak-anak supaya tanaman mereka tidak layu di akhir pekan.",
      "Senin paginya, seluruh kelas tiga membuat kartu ucapan terima kasih raksasa penuh gambar tomat merah dan menempelkannya di gerobak Nenek Marni."
    ]
  },
  {
    t: "Ombak Kecil yang Mencium Pasir",
    k: "Pengantar Tidur",
    m: 3,
    q: "Suara alam apa yang paling mudah bikin matamu terasa mengantuk?",
    p: [
      "Di pantai yang sepi ketika malam tiba, laut yang luas pun ikut menurunkan tenaganya. Ombak tinggi di siang hari berubah menjadi riak air kecil yang sangat lembut.",
      "Satu riak air meluncur pelan ke tepi pasir: ssshhh... menyapa kerikil dan cangkang kerang yang sudah tertidur, lalu mundur kembali ke laut: haaaah...",
      "Datang... lalu pulang. Datang... lalu pulang. Seperti napas panjang seseorang yang sedang sangat rileks.",
      "Kepiting-kepiting kecil sudah masuk ke lubang pasirnya masing-masing, dan bayangan bintang berkilau tenang di permukaan air yang hampir datar.",
      "Ikuti irama riak ombak itu dengan napasmu malam ini—tarik napas pelan saat ombak menyentuh pasir, dan embuskan pelan saat ombak kembali ke laut."
    ]
  },
  {
    t: "Berang-Berang yang Mengoleksi Suara Sungai",
    k: "Fabel",
    m: 4,
    q: "Jika kamu bisa merekam satu suara alam untuk diputar kapan saja, suara apa yang kamu pilih?",
    p: [
      "Semua berang-berang di Lembah Jernih berlomba menumpuk ranting pohon paling tinggi untuk membendung sungai. Kecuali Bimo—ia justru lebih sering duduk diam di batu sambil menempelkan kulit kerang besar ke dekat air terjun kecil!",
      "\"Kerja dong, Bim! Buat apa mengumpulkan kerang kosong?\" tegur Kakak Berang-Berang sambil menggigit dahan kayu.",
      "\"Aku tidak main-main, Kak. Aku sedang menyimpan suara sungai untuk musim kemarau,\" jawab Bimo serius, lalu menutup rapat kulit kerang itu dengan daun teratai dan getah pinus.",
      "Tiga bulan kemudian kemarau panjang benar-benar datang. Sungai menyusut menjadi benang air yang nyaris sunyi. Malam itu anak-anak berang-berang di lubang tanah susah sekali memejamkan mata karena biasanya mereka tertidur diiringi nyanyian gemericik air.",
      "Saat itulah Bimo mengeluarkan tujuh kulit kerang simpanannya dari lemari lumut. Ia membuka tutup daun teratai satu per satu di pinggir ranjang jerami adik-adiknya.",
      "Ajaib! Dari dalam lengkungan kerang terdengar gema gemericik air terjun, percikan batu kali, dan suara burung air yang menenangkan—hingga seluruh penghuni lubang tanah tertidur nyenyak sampai pagi."
    ]
  },
  {
    t: "Sepuluh Menit di Halte Bus",
    k: "Cerpen",
    m: 3,
    q: "Permainan tebak-tebakan apa yang paling seru dimainkan bareng keluarga saat sedang antre?",
    p: [
      "\"Bu, busnya kok tidak datang-datang sih?\" keluh Nino sambil mengayunkan kakinya gelisah di bangku halte pasar.",
      "Belanjaan sudah beres sejak tadi, kaki mulai pegal, dan melihat mobil lewat satu arah lama-lama bikin mengantuk.",
      "Ibu memasukkan daftar belanjanya ke tas kain, lalu melirik jalan raya dengan senyum jahil. \"Siapa yang paling cepat menemukan tiga kendaraan warna kuning sebelum bus biru kita datang, boleh pilih rasa es krim di rumah!\"",
      "Seketika kantuk Nino menguap! Matanya langsung mengintai jalan raya seperti elang. \"Satu! Taksi kuning di lajur kanan!\"",
      "Ibu ikut menunjuk cepat. \"Dua! Itu ada truk pasir kuning lewat!\"",
      "\"Tiga! Motor jas hujan kuning! Eh—bukan, itu jaket ojek warna hijau!\" Nino tertawa sendiri karena terlalu semangat—hingga saat ia akhirnya menemukan mobil boks kuning yang ketiga, bus biru yang mereka tunggu sudah berhenti tepat di depan halte! Sepuluh menit terasa lewat seperti dua menit."
    ]
  },
  {
    t: "Laba-Laba Penenun Pelangi",
    k: "Alam & Sains",
    m: 3,
    q: "Pernahkah kamu melihat cahaya warna-warni muncul di gelembung sabun atau embun pagi?",
    p: [
      "Setiap hari Lala si Laba-Laba Kecil menenun jaringnya di antara dua ranting bunga melati. Benangnya rapi dan simetris sempurna—sayang warnanya selalu putih pucat.",
      "\"Andai aku bisa menenun benang merah, biru, dan emas seperti sayap kupu-kupu,\" keluh Lala saat menatap jaringnya di sore kelabu.",
      "Malam itu hujan gerimis turun lembut, meninggalkan ratusan butir embun mungil menempel berkilau di setiap simpul benang jaring Lala.",
      "Esok paginya, begitu matahari terbit menembus celah kebun melati, Lala meregangkan kedelapan kakinya lalu terkesiap!",
      "Setiap butir embun di jaringnya berubah menjadi prisma kaca mini yang memecah sinar matahari putih menjadi tujuh warna pelangi! Merah, jingga, kuning, hijau, biru, hingga ungu berpendar di seluruh halaman!",
      "Capung biru yang kebetulan melintas sampai mengerem mendadak di udara untuk bertepuk tangan melihat 'jaring permata' milik Lala."
    ]
  },

  {
    t: "Tupai yang Lupa Tempat Menyimpan Kenari",
    k: "Cerita Kocak",
    m: 3,
    q: "Pernahkah kamu menyembunyikan sesuatu di tempat yang 'terlalu aman' sampai kamu sendiri lupa?",
    p: [
      "Tiko si Tupai punya semboyan hidup: 'Tempat paling aman adalah tempat yang tidak bisa ditebak siapa pun—termasuk diriku sendiri!'",
      "Sayangnya semboyan itu bekerja terlalu baik. Sepanjang musim panas, Tiko menggali tujuh lubang rahasia berbeda di Hutan Jati untuk menyimpan kenari. Begitu musim hujan tiba dan perutnya berbunyi kruyuk-kruyuk...",
      "Lubang pertama di dekat batu lumut: isinya cuma dua kerikil dan kancing baju hilang. Lubang kedua di akar pohon nangka: kosong melompong. Lubang ketiga: cuma ada cacing tanah yang menatap Tiko dengan kesal karena tidurnya diganggu!",
      "\"Gawat! Pencuri profesional pasti menyatroni tabunganku!\" seru Tiko sambil menggaruk-garuk pipinya panik.",
      "Tepat saat ia berjalan lunglai menyusuri jalan setapak, ia melihat sesuatu yang aneh: tujuh tunas pohon hijau mungil tumbuh subur berbaris rapi di titik-titik bekas galiannya!",
      "Tupai Tetangga yang kebetulan lewat sampai tertawa terbahak-bahak. \"Tidak ada pencuri, Tiko! Kenari kamu terlalu kelamaan kamu kubur di tanah lembap sampai semuanya jadi tunas pohon!\" Untunglah tetangganya berbagi keranjang kacang panggang—dan mulai minggu depan Tiko berjanji memberi bendera merah kecil di setiap tabungannya."
    ]
  },
  {
    t: "Perahu Kertas di Sungai Kecil",
    k: "Dongeng",
    m: 3,
    q: "Jika perahu kertasmu bisa mengirim satu foto dari perjalanannya, pemandangan apa yang mau kamu lihat?",
    p: [
      "Halaman buku PR matematika yang penuh coretan merah ia lipat rapi menjadi perahu putih bersayap tajam. Bimo membawanya ke tepi sungai jernih di belakang rumah.",
      "\"Tugasmu sederhana,\" bisik Bimo sebelum mendorong buritannya ke air. \"Sampailah ke laut, dan lihat dunia yang belum pernah kulihat.\"",
      "Perahu kertas itu berputar sebentar di pusaran dekat batu kali, lalu meluncur mantap ke hilir. Di bawah jembatan bambu ia nyaris karam terkena ranting, namun seekor capung hijau hinggap di puncaknya seperti kapten kapal yang menjaga keseimbangan.",
      "Ia melewati sawah tempat bebek berbaris mandi, melewati anak-anak desa yang melambai dari pematang, dan bahkan didorong seekor ikan wader melewati batu licin di dermaga kecil.",
      "Tiga hari kemudian, meski tinta PR matematikanya sudah luntur sepenuhnya menjadi air biru pucat, perahu kertas itu tetap utuh mencapai muara laut yang luas.",
      "Bimo di rumah tidak pernah mendapat kabar atau kartu pos. Namun setiap kali melihat kapal layar di buku gambar, ia selalu yakin di suatu sudut samudra sana ada selembar kertas PR-nya yang pernah ikut berlayar."
    ]
  },
  {
    t: "Misteri Kotak Musik di Lemari Nenek",
    k: "Misteri",
    m: 4,
    q: "Benda tua apa di rumah kakek atau nenek yang paling bikin kamu penasaran ceritanya?",
    p: [
      "Hujan lebat sepanjang sore memaksa Mika mengeksplorasi rak kaca tertinggi di ruang tamu Nenek. Di pojok kiri tersimpan kotak kayu kecil berukir bunga melati yang kunci kuningan di sampingnya tidak mau berputar.",
      "\"Katanya dulu bisa menyanyi ya, Nek?\" tanya Mika sambil meletakkan kotak itu di atas meja makan.",
      "\"Iya, tapi suaranya hilang lima belas tahun lalu,\" jawab Nenek sambil mengambil kaca pembesar dan kuas lukis paling halus.",
      "Mika langsung berubah menjadi dokter bedah jam antik. Dengan penerangan lampu belajar, mereka membuka sekrup kecil penutup dasar kotak. Tidak ada mesin patah—hanya segumpal debu tebal bercampur sehelai benang jahit merah yang melilit roda gigi kuningan mini!",
      "Mika menahan napas menggunakan pinset plastik untuk menarik benang merah itu keluar pelan-pelan, sementara Nenek menyapu debu halus dengan kuas.",
      "Kotak ditutup. Mika memutar kunci kuningan tiga putaran. TING-LING-TING-LING... Tiba-tiba melodi lembut seperti rintik hujan mengalun jernih memenuhi ruang tamu, dan penari kayu mungil di tengah kotak berputar anggun seperti baru keluar dari toko kemarin!"
    ]
  },
  {
    t: "Mencari Batu Berbentuk Hati di Sungai",
    k: "Alam & Sains",
    m: 3,
    q: "Bentuk aneh atau lucu apa yang pernah kamu temukan secara alami pada batu atau awan?",
    p: [
      "Aturan piknik Keluarga Nino di tepi sungai berbatu sangat jelas: sebelum tikar boleh dibuka untuk makan kue lemper, semua harus ikut 'Pameran Batu Unik' berdurasi sepuluh menit!",
      "Nino menggulung celananya sampai lutut, lalu berjalan hati-hati di air dangkal sebening kaca. Dalam tiga menit pertama ia menemukan batu lonjong bergaris putih seperti telur dinosaurus!",
      "Adiknya berteriak dari tepi kiri karena menemukan batu abu-abu pipih yang bentuknya persis seperti sepatu bot mini!",
      "\"Kok batu sungai bisa halus licin semua ya, Yah, padahal batu di jalanan tajam-tajam?\" tanya Nino sambil menggosok batu telurnya.",
      "\"Karena mereka sudah bertahun-tahun saling bergesekan di dorongan arus air sungai,\" jawab Ayah sambil menunjuk aliran air. \"Ujung-ujungnya yang kasar pelan-pelan terkikis halus oleh air dan pasir.\"",
      "Tepat di menit kesepuluh di dekat batu besar tempat capung hinggap, mata Nino menangkap batu kuarsa merah muda yang bulat sempurna menyerupai bentuk hati! Batu-batu itu pun dipamerkan rapi di atas serbet piknik sebelum dibawa pulang satu sebagai pemberat buku."
    ]
  },
  {
    t: "Gajah Kecil yang Suaranya Terlalu Pelan",
    k: "Fabel",
    m: 3,
    q: "Menurutmu kenapa suara yang lembut kadang justru lebih mudah diperhatikan daripada teriakan keras?",
    p: [
      "Di padang rumput sabana, suara trompet belalai seekor gajah normal seharusnya bisa membuat daun pohon akasia bergetar dari jarak dua bukit. Namun Piko si Gajah Kecil hanya punya satu bunyi andalan: PIIIP!",
      "Mirip sekali dengan suara mainan bebek karet yang terinjak sandal. Kakak-kakaknya sering tertawa geli setiap kali Piko berusaha berteriak gagah.",
      "Lama-lama Piko memilih diam saja dan lebih banyak mendengarkan saat rombongan berjalan bersama.",
      "Suatu sore yang berangin, barisan gajah bergegas menuju danau sebelum matahari terbenam. Di baris paling depan, kaki raksasa Kakak Gajah bersiap melangkah melewati semak rumput tinggi—dan hanya Piko yang telinganya dekat tanah mendengar suara mencicit halus di balik rumput itu!",
      "Ada sarang burung puyuh berisi empat telur kecil! Piko ingin berteriak sekeras guntur, tapi yang keluar tetap saja: \"PIIIP! PIIIP!\"",
      "Anehnya, di tengah suara gemuruh langkah sepuluh gajah dewasa, justru bunyi piiip nyaring yang janggal itu yang membuat telinga lebar Ibu Gajah langsung berkedut waspada! Ibu Gajah berhenti dua jengkal sebelum sarang itu dan membelokkan seluruh barisan dengan selamat."
    ]
  },
  {
    t: "Laporan Harian Kucing Rumah untuk Manusia",
    k: "Cerita Kocak",
    m: 3,
    q: "Kalau hewan peliharaan bisa menulis buku harian tentang kamu di rumah, kira-kira dia nulis apa?",
    p: [
      "Berikut catatan rahasia yang ditemukan di bawah sofa ruang tamu, diduga ditulis dengan cakar oleh Mpus si Kucing Belang:",
      "Pukul 05.30: Manusia kecil belum bangun. Saya injak perutnya dua kali agar dia ingat bahwa mangkuk makanan saya sudah kosong hingga terlihat dasarnya (padahal pinggirnya masih penuh, tapi itu tidak dihitung).",
      "Pukul 08.00: Manusia pergi ke sekolah. Rumah tenang. Saya bertugas menjaga sofa agar tidak terbang terbawa angin dengan cara tidur di atasnya selama empat jam.",
      "Pukul 13.30: Manusia pulang sambil membawa kotak kardus bekas proyek sekolah. Kardus itu langsung saya klaim sebagai istana pribadi. Manusia protes—lalu akhirnya menyerah dan membuatkan saya pintu kecil di sampingnya.",
      "Pukul 17.00: Waktu paling krusial! Saya menatap tajam ke arah lemari es sampai manusia sadar dan mengeluarkan potongan ikan kukus.",
      "Pukul 21.00: Saya menggulung badan di ujung kaki manusia yang sudah tidur. Sebenarnya suara napasnya terlalu pelan—tapi demi menjaga keamanan kasur, saya nyalakan mesin dengkuran sebentar sampai pagi."
    ]
  },
  {
    t: "Pulau Kancing di Bawah Sofa",
    k: "Fantasi",
    m: 3,
    q: "Benda-benda kecil apa saja yang paling sering hilang dan akhirnya ditemukan di kolong sofa?",
    p: [
      "Kalau kancing bajumu copot, jepit rambut menghilang, atau tutup pulpen lenyap tanpa jejak—jangan langsung menuduh adikmu. Cobalah mengintip ke kolong sofa ruang tengah rumah Raka.",
      "Saat kelereng birunya menggelinding masuk ke kolong sofa gelap itu, Raka menyalakan senter HP Ibu dan menelungkup di karpet. Sinar senter menyapu ke dalam... dan Raka menahan napas!",
      "Di sudut kolong berdiri kota mungil berkilau! Jalanannya diaspal pakai pita kado bekas, rumah-rumahnya terbuat dari kotak korek api, dan di alun-alun kota berdiri menara dari tumpukan tutup botol!",
      "Sekelompok kumbang kepik berseragam tutup pasta gigi tampak berjaga membawa kancing baju kuning milik Raka sebagai perisai bundar, sementara jepit rambut hitam milik Kakak dijadikan jembatan penyeberangan di atas kabel charger!",
      "Seekor kumbang berkumis panjang maju ke pinggir karpet sambil mendorong kelereng biru Raka kembali ke luar. \"Ini barangmu, Tuan Raksasa. Tapi bolehkah kami tukar dengan satu peniti bengkok yang kemarin jatuh di dekat kaki meja? Kami butuh tiang bendera baru.\"",
      "Raka tersenyum lebar, mengangguk pelan, dan menaruh dua kancing ekstra warna merah mengilap di depan kolong sofa sebelum kembali duduk santai."
    ]
  },
  {
    t: "Surat Balasan untuk Pak Pos",
    k: "Cerpen",
    m: 3,
    q: "Ucapan terima kasih sederhana apa yang bisa kita berikan ke orang yang sering membantu di lingkungan kita?",
    p: [
      "Setiap pukul dua siang, deru motor merah Pak Pos selalu berhenti sejenak di depan pagar rumah Gilang. Meski jaketnya kadang basah gerimis atau berdebu panas siang, Pak Pos selalu mengangkat tangan ramah sebelum jalan lagi.",
      "Suatu siang Gilang memikirkan satu hal aneh: setiap hari Pak Pos mengantar ratusan surat ucapan dan paket hadiah untuk orang lain—tapi kapan Pak Pos dapat surat untuk dirinya sendiri?",
      "Sore itu Gilang mengambil kertas gambar biru, menggambar motor pos lengkap dengan helm mengilap, lalu menulis dengan huruf besar berwarna-warni: 'UNTUK PAK POS — TERIMA KASIH SUDAH ANTAR SURAT SAMPAI SELAMAT!'",
      "Keesokan siangnya saat Pak Pos memasukkan tagihan air ke kotak surat, Gilang berlari keluar pagar dan langsung menyodorkan amplop biru itu ke tangannya.",
      "Pak Pos sempat bingung lalu membukanya di pinggir motor. Begitu melihat gambar motor merah itu, senyumnya langsung merekah lebar sampai matanya hampir menyipit! \"Wah, ini surat paling bagus yang pernah Bapak terima sepanjang tahun ini!\"",
      "Sejak hari itu, setiap kali lewat depan rumah Gilang—bahkan saat tidak ada surat untuk rumah itu—Pak Pos selalu membunyikan klakson pendek: TIN-TIN! Dan Gilang membalasnya dengan lambaian paling tinggi dari teras."
    ]
  },
  {
    t: "Kereta Pengantar Tidur Stasiun Bintang",
    k: "Pengantar Tidur",
    m: 4,
    q: "Jika naik kereta malam menuju alam mimpi, pemandangan apa yang paling ingin kamu lihat dari jendela?",
    p: [
      "Tepat pukul sembilan malam, ketika semua sandal sudah rapi di rak dan kamar sudah tenang, sebuah kereta api mungil tanpa suara meluncur pelan di atas rel cahaya bulan.",
      "Roda-rodanya dilapisi kapas awan yang tebal, sehingga jalannya tidak berbunyi jedug-jedug melainkan hanya berbisik halus: ssst... ssst...",
      "Di dalam gerbongnya berjajar kursi empuk berwarna biru malam dan lampu baca kecil yang hangat seperti kunang-kunang.",
      "Masinisnya adalah seekor koala tua bertopi beludru yang selalu menguap pelan sebelum menarik tuas peluit perak. \"Perjalanan malam ini menuju Lembah Mimpi Manis, melewati Jembatan Pelangi Malam,\" ucapnya lembut.",
      "Penumpang yang sudah menggosok gigi dan menarik selimut duduk bersandar sambil menatap bintang-bintang yang lewat pelan di luar jendela kaca.",
      "Makin lama kereta melaju makin pelan, mengayun tenang seperti buaian angin malam, sampai semua penumpangnya tertidur lelap hingga stasiun pagi."
    ]
  },
  {
    t: "Kompas Kayu dan Misteri Arah Matahari",
    k: "Alam & Sains",
    m: 3,
    q: "Tahukah kamu arah mana bayanganmu menghadap saat pagi hari vs sore hari?",
    p: [
      "\"Gawat! Jarum kompas kita nyangkut ke kiri terus!\" seru anggota regu Pramuka Siaga saat berlatih mencari lima pita warna yang disembunyikan kakak pembina di taman kota.",
      "Tiga pita sudah ditemukan, tapi kompas saku satu-satunya terjatuh di jalan berbatu hingga jarumnya macet. Waktu tersisa cuma empat menit untuk menemukan pita kuning terakhir di arah Timur Laut!",
      "Teman-temannya mulai panik mau menebak-nebak ke semak acak. Rama tiba-tiba berhenti lalu menunjuk ke langit barat yang mulai berubah jingga sore.",
      "\"Lihat posisi matahari jam empat sore! Matahari selalu terbenam di arah BARAT!\"",
      "Rama berdiri tegak menghadap matahari sore. \"Kalau depanku Barat, berarti belakangku Timur, kanan adalah Utara, dan kiri adalah Selatan! Jadi Timur Laut pasti di antara kanan dan belakangku!\"",
      "Mengikuti arah bayangan tubuhnya sendiri yang memanjang ke timur, regu Rama berjalan mantap menuju rumpun bunga kertas di sudut taman—dan tepat di dahan paling bawah tergantung pita kuning yang berkibar pelan!"
    ]
  },
  {
    t: "Operasi Penyelamatan Anak Kucing di Pipa",
    k: "Petualangan",
    m: 4,
    q: "Apa langkah pertama yang aman kalau kita mendengar hewan kecil terjebak di tempat sempit?",
    p: [
      "Sepulang mengaji sore itu, langkah Darel mendadak berhenti di dekat pagar lapangan. Dari dalam pipa saluran air kering di pinggir jalan terdengar suara gemetar pelan: miu... miu...",
      "Darel menelungkup di rumput bersama Vino dan Tari. Ketika disorot dengan lampu kecil jam tangan Vino, tampak dua bola mata bulat berkilau milik anak kucing belang abu-abu yang meringkuk jauh di dalam pipa sedalam satu meter!",
      "\"Tanganku mentok di siku, tidak sampai!\" kata Vino cemas.",
      "Tari langsung punya rencana cepat: \"Jangan dipaksa tarik pakai kayu nanti dia kaget makin masuk ke dalam! Vino jaga mulut pipa, aku panggil Pak Hasan di bengkel sebelah dan bawa ikan kukus dari rumah!\"",
      "Lima menit kemudian Pak Hasan datang membawa tongkat penjepit panjang yang ujungnya sudah dibalut kain kaus lembut, sementara Tari menaruh sedikit ikan rebus hangat di atas daun pisang tepat di bibir pipa.",
      "Darel berbicara pelan menenangkan dari atas sambil menyalakan cahaya redup. Mencium wangi ikan, si anak kucing merangkak maju setengah jalan—dan dengan satu gerakan lembut Pak Hasan, ia berhasil keluar ke pelukan Tari dengan selamat!"
    ]
  },
  {
    t: "Payung Ajaib Penangkap Tawa",
    k: "Dongeng",
    m: 3,
    q: "Suara tawa siapa di rumahmu yang paling menular dan bikin orang lain ikut tertawa?",
    p: [
      "\"Hati-hati bukanya, ini bukan payung anti-hujan,\" pesan Opa Gani sambil menyerahkan payung kuning bergambar bebek sebelum pulang kampung. \"Ini payung penangkap tawa.\"",
      "Milo mengira Opa cuma melawak. Namun siang itu saat ia membuka payung kuning di ruang tengah tepat ketika adik bayinya tertawa terbahak-bahak karena digelitik Ibu... SLUUURP!",
      "Suara tawa adik seakan tersedot naik ke bawah tudung payung, berubah menjadi bola cahaya kuning hangat sebesar jeruk yang melayang tenang di balik kainnya!",
      "Milo langsung menutup payungnya rapat-rapat dengan jantung berdebar takjub.",
      "Tiga malam kemudian, hujan badai membuat seluruh komplek mati lampu total. Ruang keluarga gelap gulita, dan adik bayi Milo mulai menangis kencang karena takut gelap.",
      "Milo segera berlari mengambil payung kuningnya, membukanya di tengah ruangan, lalu memutar gagangnya pelan. Seketika bola cahaya kuning itu berputar melepaskan suara tawa adik bayinya kemarin, memantul hangat ke dinding ruangan seperti kunang-kunang keemasan—dan tangis adiknya langsung berhenti berganti cekikikan!"
    ]
  },
  {
    t: "Kambing Penjaga Perpustakaan Bukit",
    k: "Fabel",
    m: 4,
    q: "Aturan lucu apa yang bakal kamu buat kalau kamu jadi penjaga perpustakaan?",
    p: [
      "Di pintu Perpustakaan Pohon Jati milik Pak Mbek si Kambing Tua tergantung papan pengumuman yang ditulis dengan huruf kapital super besar: 'DILARANG KERAS MENGGIGIT SUDUT HALAMAN BUKU!'",
      "Aturan itu ada sejarahnya. Waktu masih muda, Pak Mbek pernah tidak sengaja mengunyah halaman terakhir sebuah novel detektif karena kertasnya beraroma vanila—dan sampai sekarang ia tidak pernah tahu siapa pencuri mahkota raja di cerita itu!",
      "Karena sangat paham betapa menggodanya kertas buku bagi kambing dan kelinci, Pak Mbek memasang keranjang khusus berisi daun selada renyah dan wortel segar tepat di sebelah pintu masuk.",
      "\"Kalau perut bunyi pas lagi seru membaca, ambil dari keranjang ini sepuasnya—jangan cicipi bab empat!\" pesannya tegas namun ramah.",
      "Suatu siang seekor ulat buku mungil mampir dan menatap terpesona ke arah gambar daun mangga di ensiklopedia tebal. Sebelum ulat itu sempat mendekatkan mulutnya ke kertas, Pak Mbek sigap menyodorkan sehelai daun mangga asli di atas lepek kecil.",
      "Perpustakaan Bukit Hijau pun jadi tempat paling damai se-rimba: semua buku tetap utuh dari sampul depan sampai halaman terakhir, dan semua pembaca pulang dengan perut kenyang."
    ]
  },
  {
    t: "Tetangga Baru yang Membawa Mangga",
    k: "Cerpen",
    m: 3,
    q: "Cara apa yang paling mudah dilakukan untuk memulai obrolan dengan teman baru yang kelihatan pemalu?",
    p: [
      "Tiga hari setelah truk pindahan besar berhenti di rumah sebelah, Dito masih sering melihat anak laki-laki seusianya duduk sendirian di teras sebelah sambil memeluk bola sepak yang agak kempis.",
      "Dito ingin menyapa, tapi setiap kali keluar pagar ia malah pura-pura merapikan sandal lalu masuk lagi karena canggung.",
      "Sore itu Ibu memotong tiga buah mangga harum manis matang pohon di halaman belakang, menaruhnya di piring keramik biru, lalu menyerahkannya pada Dito. \"Tolong antar ke rumah sebelah ya, sekalian sapa.\"",
      "Dengan langkah agak kaku Dito mengetuk pagar sebelah. Anak baru itu membukanya dengan wajah sedikit malu-malu. \"Halo, namaku Dito. Ini mangga dari pohon depan rumah kami!\"",
      "Wajah anak itu langsung cerah. \"Terima kasih! Aku Kenzo. Maaf ya di sini aku belum punya teman main.\" Dito melirik bola sepak kempis di sudut teras Kenzo—dan langsung teringat pompa sepeda di garasi rumahnya!",
      "Sepuluh menit kemudian, bola Kenzo sudah memantul keras kembali, dan gang depan rumah langsung ramai oleh suara tawa dua sahabat baru yang main adu oper bola sampai senja."
    ]
  },
  {
    t: "Kereta Awan Menuju Pulau Permen Kapas",
    k: "Fantasi",
    m: 4,
    q: "Kalau kereta awan berhenti di depan rumahmu, rasa awan apa yang paling ingin kamu cicipi?",
    p: [
      "Orang dewasa selalu bilang pelangi cuma pembiasan cahaya yang tidak bisa disentuh. Tapi di hari ulang tahun Reno yang kedelapan, ujung pelangi sore benar-benar mendarat di atas genteng rumahnya!",
      "Lebih tepatnya, bukan cuma mendarat—melainkan berubah menjadi rel perak yang mengilap! Sebuah lokomotif putih yang terbuat dari uap awan hangat meluncur turun dan berhenti tepat di teras dengan bunyi lembut: TUUUT...",
      "Kondekturnya seekor kelinci putih bertopi masinis emas. \"Satu penumpang bernama Reno! Tujuan Pulau Permen Kapas!\"",
      "Reno melompat naik dengan jantung berdebar. Dari jendela kereta, kompleks perumahan tampak sekecil mainan balok. Tak lama kereta berhenti di sebuah pulau berpasir gula merah muda dengan bukit-bukit empuk beraroma stroberi dan pandan!",
      "Di sana Reno berlari di atas awan lembut seperti trampolin, mencicipi sejumput bukit rasa mangga manis, dan bermain petak umpet bersama kunang-kunang siang.",
      "Saat matahari mulai condong ke barat, kelinci kondektur meniup peluit perak untuk pulang. Kereta menurunkannya tepat di teras lima menit sebelum Ibu memanggil makan malam—dan di saku celana Reno masih tersisa sebutir gula pelangi yang berkilau."
    ]
  },
  {
    t: "Sepotong Kue Pisang untuk Penjaga Malam",
    k: "Cerpen",
    m: 3,
    q: "Pernahkah kamu memperhatikan pekerjaan orang-orang yang berjaga saat kita sudah tertidur?",
    p: [
      "Pukul sembilan malam, saat jalanan komplek sudah sunyi dan lampu kamar anak-anak mulai dimatikan, Pak Slamet si penjaga malam baru memulai putaran pertamanya sambil mengetuk tiang listrik pelan: TING-TING!",
      "Malam itu Ibu baru saja mengeluarkan loyang kue pisang cokelat hangat dari oven. Aromanya langsung mengisi seluruh ruang keluarga.",
      "\"Tari, temani Ibu antar dua potong besar ke pos ronda depan yuk,\" ajak Ibu sambil memasukkan kue itu ke kotak kertas bersih.",
      "Mereka berjalan pelan memakai jaket tipis dan sandal rumah menuju ujung gang. Di pos ronda bercahaya lampu kuning hangat, Pak Slamet sedang menuang teh tawar hangat ke gelas kalengnya.",
      "Begitu melihat Tari menyodorkan kotak hangat bertuliskan 'Selamat Bertugas!', wajah lelah Pak Slamet langsung bersinar ramah. \"Wah, kebetulan sekali! Perut Bapak baru saja minta diisi.\"",
      "Malam itu sebelum tidur, Tari mendengar bunyi ketukan tiang listrik dari jauh: TING-TING! Entah kenapa suara ronda itu malam ini terdengar paling menenangkan sedunia."
    ]
  },
  {
    t: "Batu Kerikil yang Ingin Jadi Permata",
    k: "Dongeng",
    m: 3,
    q: "Benda biasa apa di sekitarmu yang bisa jadi istimewa kalau diberi sedikit sentuhan kreatif?",
    p: [
      "Tergeletak di pinggir jalan berpasir, Batu Abu-Abu selalu iri setiap kali melihat cincin berkilau yang lewat di jari orang-orang. Tubuhnya tumpul, warnanya kusam, dan minggu ini ia sudah tertendang sandal tiga kali.",
      "\"Andai aku seindah berlian di etalase toko,\" keluhnya pada Rumput Liar di sebelahnya.",
      "\"Berlian itu dingin dan dikurung di balik kaca,\" jawab Rumput Liar santai. \"Coba lihat siapa yang datang.\"",
      "Seorang anak perempuan bernama Aya berjalan lewat sambil membawa ember kecil berisi tanaman sukulen mini. Ia berhenti, memungut Batu Abu-Abu, membersihkannya dengan tisu, lalu menatapnya lama dengan mata berbinar.",
      "\"Persis bentuk kura-kura tidur!\" seru Aya riang.",
      "Sampai di rumah, Aya melukis motif tempurung hijau hangat di punggung Batu Abu-Abu memakai cat akrilik, lalu menempatkannya di tengah pot kaca taman mini di ambang jendela—tempat ia disinari matahari pagi dan disapa setiap hari."
    ]
  },
  {
    t: "Berburu Pelangi Setelah Hujan Sore",
    k: "Alam & Sains",
    m: 3,
    q: "Tahu nggak, kenapa pelangi selalu muncul di sisi langit yang berlawanan dengan matahari?",
    p: [
      "\"Ayo keluar! Ada matahari pas hujan belum berhenti!\" teriak Lio sambil menarik lengan kakaknya ke teras depan pukul setengah lima sore.",
      "Hujan gerimis masih turun tipis, sementara sinar matahari barat menembus celah awan kelabu hingga halaman tampak keemasan. Lio menengadah mencari ke arah matahari—kosong!",
      "\"Jangan cari di arah matahari, cari di belakang kita—arah timur!\" ajar Kakak sambil memutar bahu Lio menghadap atap rumah tetangga.",
      "Benar saja! Seperti disapu kuas raksasa tak terlihat, lengkungan cahaya merah, jingga, kuning, hijau, biru, hingga ungu mulai muncul melengkung megah di langit timur—bahkan ada bayangan pelangi kedua yang lebih tipis di atasnya!",
      "Kakak menjelaskan bahwa jutaan titik air hujan di timur itu bekerja seperti cermin kaca mini yang memantulkan sekaligus memecah cahaya matahari dari belakang mereka.",
      "Anak-anak satu gang ikut berlari keluar menghitung ketujuh warnanya bersama-sama selama sepuluh menit sebelum pelangi itu memudar lembut."
    ]
  },
  {
    t: "Petualangan di Perpustakaan Mobil Biru",
    k: "Petualangan",
    m: 3,
    q: "Buku tentang apa yang paling pertama kamu cari kalau masuk ke perpustakaan baru?",
    p: [
      "Setiap hari Kamis pagi di taman kota, sebuah mobil van biru cerah berhenti di bawah pohon flamboyan. Begitu pintu sampingnya diangkat ke atas, seluruh badan mobil itu berubah menjadi rak buku penuh warna!",
      "Bagi Genta, hari Kamis adalah hari ekspedisi resmi keliling dunia tanpa paspor.",
      "Dengan kartu anggota perpustakaan terselip di saku baju, Genta menaiki tangga besi kecil van itu. Di rak atas ia menemukan buku bergambar paus biru seukuran bus kota; di rak tengah ada panduan melipat origami kodok yang bisa melompat sungguhan!",
      "Kak Rina sang petugas perpustakaan menyodorkan satu buku tipis bersampul kuning: \"Coba yang ini, Genta. Cerita tentang tikus museum yang takut lukisan kucing.\"",
      "Genta langsung duduk bersila di tikar biru di bawah pohon flamboyan, membaca tiga bab pertama dengan senyum lebar—sebelum membawanya pulang untuk seminggu penuh."
    ]
  },
  {
    t: "Kotak Simpanan Hari Ini",
    k: "Pengantar Tidur",
    m: 3,
    q: "Satu hal baik apa yang terjadi hari ini yang ingin kamu ingat sebelum tidur?",
    p: [
      "Sebelum memejamkan mata di malam hari, Ruma selalu melakukan satu ritual kecil yang diajarkan Ibunya.",
      "Ia membayangkan ada sebuah kotak kayu kecil yang hangat di atas meja samping kasur. Lalu dengan mata tertutup, ia memasukkan hal-hal menyenangkan hari ini ke dalamnya: suara tawa di halaman, rasa enak makanan sore tadi, dan pelukan hangat sebelum malam.",
      "Bagaimana kalau hari ini tadi ada kejadian yang menyebalkan atau bikin sedih? Ruma tidak memasukkannya ke kotak kayu.",
      "Ia membayangkan rasa kesal itu berubah menjadi gelembung sabun tipis, lalu meniupnya pelan ke luar jendela agar melayang pergi ke udara malam.",
      "Setelah tutup kotak kayu itu dikunci pelan—klik!—kepala terasa lebih ringan, bahu terasa nyaman di kasur, dan Ruma pun tertidur tenang sampai pagi."
    ]
  },
  {
    t: "Ulat Bulu yang Sabar Menunggu",
    k: "Fabel",
    m: 3,
    q: "Hal baik apa yang butuh waktu lama untuk tumbuh, tapi hasilnya sangat memuaskan?",
    p: [
      "Di kebun jeruk, semua serangga tampak punya jadwal super sibuk. Capung melesat seperti jet, lebah berdengung ke sana kemari—hanya Uli si Ulat Hijau yang melangkah satu senti demi satu senti: grep... grep...",
      "\"Kapan sampainya kalau jalanmu segitu, Uli?\" canda Kupu-Kupu Biru yang terbang melintas.",
      "Uli tidak membalas. Bukan karena sombong, melainkan karena matanya tiba-tiba terasa sangat berat seperti mau tidur panjang. Ia memilih ranting kokoh di balik daun jeruk yang teduh, lalu mulai memintal selimut kepompong sutranya.",
      "Minggu demi minggu berlalu. Hujan datang, angin sore menggoyang rantingnya seperti ayunan yang tenang.",
      "Suatu pagi yang cerah, selimut kepompong itu terbuka perlahan. Dari dalamnya keluar sepasang sayap kuning bermotif bintik perak yang mengembang berkilau terkena embun pagi!",
      "Uli mengepakkan sayap barunya sekali—dan melayang ringan menyapa seluruh kebun jeruk dari atas langit biru."
    ]
  },
  {
    t: "Sup Jagung di Hari Demam",
    k: "Cerpen",
    m: 3,
    q: "Siapa yang paling sering merawatmu kalau kamu lagi tidak enak badan, dan apa makanan kesukaanmu?",
    p: [
      "Hari ini Keisha terpaksa beristirahat di kasur karena badannya hangat dan kepalanya terasa berat. Dari luar jendela, suara teman-temannya berangkat sekolah terdengar ramai—membuat Keisha makin sedih karena melewatkan lomba menggambar di kelas.",
      "\"Kenapa harus demamnya pas hari Rabu sih...\" gumamnya sambil menarik selimut sampai dagu.",
      "Sepuluh menit kemudian pintu kamar berderit pelan. Ayah masuk membawa nampan kayu berisi semangkuk sup jagung kuning mengepul harum, sepotong roti panggang dipotong bentuk bintang, dan segelas air hangat.",
      "\"Lomba menggambar bulan depan masih ada lagi, Kei,\" kata Ayah sambil meniup sesendok sup jagung pelan agar tidak kepanasan. \"Hari ini kita fokus mengisi ulang baterai badanmu dulu bersama pasukan jagung manis!\"",
      "Setiap suapan kuah hangat itu membuat tenggorokan Keisha langsung terasa lebih lega. Ayah lalu duduk di tepi kasur membacakan dua cerita lucu sampai Keisha tertawa pelan dan mengantuk.",
      "Sorenya saat demamnya sudah turun, di meja belajarnya sudah ada gambar piala kertas warna emas yang dititipkan sahabatnya lewat pagar depan rumah."
    ]
  },
  {
    t: "Lampu Taman yang Takut Sendirian",
    k: "Dongeng",
    m: 3,
    q: "Tempat tenang mana di rumah atau sekitar rumah yang paling kamu suka?",
    p: [
      "Di taman kompleks berdiri empat tiang lampu besi. Lampu Satu, Dua, dan Tiga berdiri di tengah lapangan tempat orang ramai duduk mengobrol. Hanya Lampu Empat yang dipasang sendirian di pojok jalan setapak dekat rumpun bambu.",
      "Setiap pukul enam sore saat tubuhnya menyala kuning hangat, Lampu Empat selalu murung. \"Tidak ada yang mau duduk di bawah sinarku,\" keluhnya pelan.",
      "Malam itu seekor burung hantu kecil bernama Bubu mendarat tepat di atas topi besi Lampu Empat. \"Akhirnya ketemu tempat yang tenang! Di dekat Lampu Satu terlalu berisik oleh suara motor dan obrolan. Di sini hangat dan damai sekali!\"",
      "Tak lama kemudian, dua ekor ngengat bersayap perak ikut menari di lingkar cahayanya, dan seekor kucing belang datang meringkuk tidur di pangkal tiangnya yang hangat.",
      "Lampu Empat langsung memancarkan cahaya kuning paling lembut dan stabil sepanjang malam—baru sadar bahwa pojok yang sepi justru menjadi tempat istirahat paling nyaman bagi mereka yang butuh ketenangan."
    ]
  },
  {
    t: "Nenek dan Daftar Belanja yang Kabur",
    k: "Cerita Kocak",
    m: 3,
    q: "Pernahkah kamu ke warung atau toko, terus lupa apa yang tadi disuruh beli di rumah?",
    p: [
      "\"Ingat ya, Leo: tempe dua, bawang merah seperempat, dan daun salam! Jangan sampai tertukar!\" pesan Ibu sebelum Leo berangkat ke pasar pagi bersama Kakek.",
      "\"Beres, Bu! Hafal di luar kepala!\" jawab Leo mantap sambil menaruh daftar belanjaan kertas di saku celananya.",
      "Masalahnya, di tengah pasar angin kencang meniup topi Kakek—dan saat Leo mengejar topi itu, secarik kertas daftar belanjaan dari sakunya ikut terbang entah ke mana! Leo baru sadar pas mereka sudah berdiri di depan kios sayur!",
      "\"Aduh, Kek! Tadi Ibu pesan apa saja selain tempe?!\"",
      "Leo dan Kakek saling pandang, lalu nekat menebak berdasarkan bunyi suku kata yang masih samar di ingatan Leo: \"Pokoknya ada yang merah-merah... dan ada yang namanya kayak 'selamat'!\"",
      "Kakek mengangguk yakin dan membeli tomat merah serta daun seledri. Ketika sampai di rumah dan tas dibuka di dapur, Ibu melongo menatap tomat merah dan seledri—lalu tertawa terbahak-bahak sampai terduduk di kursi. \"Wah, tempe gorengnya jadi sup tomat! Hebat juga tim detektif pasar ini!\""
    ]
  },
  {
    t: "Menanam Kota Mini di Dalam Botol Kaca",
    k: "Alam & Sains",
    m: 4,
    q: "Kalau kamu bikin hutan mini di dalam toples kaca, hiasan kecil apa yang mau kamu taruh di dalamnya?",
    p: [
      "Hari Minggu siang, meja teras rumah Sasa berubah menjadi bengkel alam. Di depannya berjajar toples kaca bening bekas kerupuk, batu kerikil putih, arang kayu halus, tanah gembur, dan karpet lumut hijau lembut.",
      "\"Bagaimana caranya tanaman bisa hidup di toples yang ditutup rapat, Yah?\" tanya Sasa heran sambil menyendok kerikil putih ke dasar kaca.",
      "\"Lihat nanti,\" kata Ayah sambil membantu Sasa menanam dua pakis mungil dan meletakkan dua batu pipih sebagai jalan setapak, plus patung bebek keramik mini di tengah karpet lumut.",
      "Setelah disemprot sedikit air bersih, tutup toples dipasang rapat dan ditaruh di ambang jendela yang mendapat cahaya tidak langsung.",
      "Tiga hari kemudian Sasa berseru takjub! Di dinding kaca bagian dalam menempel titik-titik embun halus yang menetes turun membasahi lumut seperti hujan mini!",
      "Ternyata air di dalam toples menguap saat terkena hangat cahaya siang, mengembun di tutup kaca, lalu turun lagi sebagai hujan kecil—berputar terus seperti siklus hujan bumi di dalam sebuah toples!"
    ]
  },
  {
    t: "Bintang Jatuh yang Pulang ke Rumah",
    k: "Pengantar Tidur",
    m: 3,
    q: "Kalau melihat bintang jatuh di langit malam, harapan baik apa yang mau kamu bisikkan?",
    p: [
      "Banyak orang mengira bintang jatuh sedang tersesat di langit gelap. Padahal kata Kakek Langit, bintang jatuh hanyalah bintang kecil yang sedang meluncur cepat pulang ke rumah karena sudah waktunya tidur!",
      "Sepanjang malam ia sudah bekerja keras bersinar terang menemani kapal di laut dan puncak gunung yang sunyi. Kini kedua matanya sudah mengantuk sekali.",
      "WUUUSH! Ia meluncur membentuk garis cahaya perak singkat melintasi langit malam, lalu langsung menyelinap masuk ke balik selimut awan yang paling empuk.",
      "Di balik awan, Ibu Bintang sudah menyiapkan segelas susu cahaya hangat dan bantal kabut yang dingin.",
      "Bintang kecil itu memadamkan sinarnya pelan-pelan, mengucap selamat malam pada bumi yang tenang di bawah sana, lalu tertidur pulas sampai malam berikutnya."
    ]
  },
  {
    t: "Misteri Sandal Hilang di Masjid",
    k: "Misteri",
    m: 3,
    q: "Trik apa yang biasanya kamu pakai biar sandalmu tidak tertukar di tempat ramai?",
    p: [
      "Setiap Jumat siang, sandal jepit biru milik Fajar selalu mengalami nasib aneh: kadang pindah dua meter ke kiri, kadang tinggal sebelah, dan hari ini sandal kanannya hilang sama sekali!",
      "\"Padahal sudah kutaruh paling pojok di bawah rak sepatu,\" keluh Fajar sambil berdiri dengan satu kaki di atas rumput.",
      "Sahabatnya, Iqbal, langsung berjongkok memeriksa TKP seperti detektif. \"Lihat! Di sebelah sini ada sandal biru persis sama ukurannya, tapi talinya agak putus di kiri—dan di pojok sana ada jejak kaki kucing kecil!\"",
      "Mereka mulai menyisir dua petunjuk itu. Petunjuk pertama membawa mereka ke teras samping—ternyata ada seorang anak kelas dua yang sedang kebingungan memakai sandal yang kebesaran sebelah karena salah ambil saat terburu-buru!",
      "Sandal kanan Fajar langsung kembali! Tapi kenapa yang satunya suka pindah ke rumput?",
      "Tiba-tiba seekor anak kucing oranye berlari melewati mereka, langsung menggigit ujung tali sandal biru milik anak lain lalu menyeretnya masuk ke semak bunga untuk dijadikan bantal tidur siang! Fajar dan Iqbal langsung tahu siapa 'tersangka utama' selama ini—dan mulai minggu depan Fajar menaruh sandalnya di dalam rak paling atas."
    ]
  },

  {
    t: "Brokoli yang Ingin Sekali Dicicipi",
    k: "Cerita Kocak",
    m: 3,
    q: "Sayuran apa yang dulu kamu hindari, tapi ternyata enak setelah dimasak dengan cara lain?",
    p: [
      "Namaku Brokoli Hijau, dan aku bosan selalu menjadi figuran yang disisihkan ke pinggir piring makan!",
      "Setiap makan malam di piring Koko, ayam goreng selalu disambut meriah, nasi habis tak bersisa, sementara aku dan teman-temanku hanya didorong pelan pakai sendok membentuk benteng pertahanan di ujung kiri piring.",
      "\"Katanya kita mirip pohon mini, harusnya keren dong?\" bisikku pada Wortel Oranye di sebelahku.",
      "\"Masalahnya kita selalu cuma direbus tawar! Coba lihat besok malam, katanya Ibu mau ganti taktik,\" bisik Wortel sambil mengedipkan mata.",
      "Keesokan sorenya di dapur, terjadi perubahan rencana besar! Aku dicelupkan ke adonan tepung berbumbu bawang putih lalu digoreng renyah sampai bunyinya KRIUK-KRIUK saat diangkat ke piring saji!",
      "Di meja makan, Koko awalnya menatapku curiga—lalu tanpa sadar mencubit satu potongan renyah dan memasukkannya ke mulut. KRIUK! Mata Koko langsung melebar! Dalam dua menit seluruh 'pohon krispi' di piring ludes tak bersisa, membuatku dan Wortel tersenyum bangga di perut Koko."
    ]
  },
  {
    t: "Pengumuman Resmi di Papan Pohon Tupai",
    k: "Fabel",
    m: 3,
    q: "Pengumuman paling lucu apa yang kira-kira sering muncul di papan berita hutan?",
    p: [
      "Di batang pohon ek tengah hutan tergantung papan kayu pengumuman untuk semua warga rimba. Pagi ini ada empat pengumuman baru yang bikin semua berhenti membaca:",
      "Pengumuman 1: 'DICARI: Sepuluh buah kenari yang dikubur hari Selasa. Ciri-ciri: warna cokelat, bulat. Jika menemukan, mohon jangan dimakan. — Tiko Tupai.'",
      "Pengumuman 2: 'DITEMUKAN: Lima tunas pohon baru tumbuh di depan sarang saya. Apakah ada yang lupa menanam kenari di halaman saya? — Kakek Landak.'",
      "Pengumuman 3: 'PERINGATAN CUACA: Angin kencang sore ini diperkirakan menerbangkan daun pisang. Bebek-bebek harap jangan memakai topi daun terlalu lebar supaya tidak terbang ke sungai. — Pos Pengamatan Burung Pipit.'",
      "Pengumuman 4: 'HILANG: Suara merdu saya gara-gara kebanyakan makan serbuk sari bunga. Pengisi acara nyanyi malam ini sementara digantikan konser kodok. — Lebah Madu.'",
      "Di bawah papan pengumuman itu, seluruh hewan tertawa sambil menambahkan catatan balasan pakai arang kayu—karena ternyata papan berita hutan lebih seru daripada gosip burung gagak!"
    ]
  },
  {
    t: "Sendok Kayu yang Bermimpi Jadi Dayung",
    k: "Dongeng",
    m: 3,
    q: "Kalau alat dapur di rumahmu punya impian rahasia, kira-kira panci atau penggorengan bermimpi jadi apa?",
    p: [
      "Di laci dapur Ibu, Sendok Kayu selalu merasa hidupnya terlalu datar. Ketel bisa bersiul saat air mendidih, pemanggang roti bisa melompatkan roti, sedangkan tugasnya cuma memutar kuah sayur bayam ke kiri dan ke kanan.",
      "\"Aku dilahirkan dari kayu pohon jati! Aku seharusnya membelah ombak samudra, bukan mengaduk wortel!\" keluhnya pada Saringan Teh.",
      "Tak disangka, kesempatan itu datang saat hujan lebat membuat selokan taman di samping dapur meluap kecil. Ketika Ibu mencuci peralatan piknik di teras, Sendok Kayu terpeleset jatuh ke arus air taman, lalu meluncur masuk ke genangan luas di halaman belakang!",
      "Di tengah genangan itu terombang-ambing sebuah batok kelapa kosong berisi enam ekor semut hitam yang panik memegang antena masing-masing.",
      "\"Wahai Dayung Raksasa! Tolong dorong kapal kami ke tepi pot melati!\" seru Kapten Semut.",
      "Dengan bantuan dorongan arus angin dan kerja sama keenam semut mendorong gagangnya, Sendok Kayu membelah air genangan—CIPRAT! CIPRAT!—mengantar seluruh awak semut mendarat selamat di pinggir pot. Malamnya setelah dicuci bersih Ibu, Sendok Kayu kembali ke laci dapur dengan senyum puas."
    ]
  },
  {
    t: "Lumba-Lumba yang Takut Air Dingin",
    k: "Cerita Kocak",
    m: 3,
    q: "Pernahkah kamu merasa kedinginan di detik pertama masuk kolam renang, lalu hangat setelah bergerak?",
    p: [
      "Ini rahasia terbesar di Teluk Biru yang sangat memalukan bagi seekor mamalia laut: Pipi si Lumba-Lumba Muda benci air pagi yang dingin!",
      "Setiap jam enam pagi saat keluarganya sudah melompat-lompat akrobatik di ombak: BYUR! SPLASH!—Pipi malah masih mengambang di teluk dangkal yang hangat kena sinar matahari sambil menggigil kecil: brrr!",
      "\"Ayo lompat, Pip! Airnya segar sekali!\" panggil kakaknya dari tengah teluk.",
      "\"Sebentar! Aku lagi menunggu matahari memanaskan satu meter air di depanku!\" sahut Pipi sok tenang sambil mencelupkan ujung ekornya satu senti untuk mengetes suhu.",
      "Tiba-tiba seekor kepiting iseng mencubit ujung sirip belakangnya dengan lembut: KLIK! Pipi kaget bukan main, melesat ke tengah teluk dalam satu detik, dan melompat setinggi dua meter ke udara tanpa sengaja!",
      "Begitu mendarat di air yang lebih dalam dan langsung berenang kencang mengejar teman-temannya, badannya langsung hangat—bahkan ia lupa tadi sempat menggigil!"
    ]
  },
  {
    t: "Mencari Gema di Lorong Sekolah Kosong",
    k: "Misteri",
    m: 3,
    q: "Suara apa yang pernah membuatmu menoleh berkali-kali karena tidak ketemu sumbernya?",
    p: [
      "Sepulang latihan basket pukul lima sore, sekolah sudah sepi sekali. Hanya Reno dan Bagas yang berjalan melewati lorong kelas dua sambil memantulkan bola basket: DUG... DUG...",
      "Tiba-tiba mereka berhenti. Dari ujung lorong yang agak gelap di dekat gudang alat olahraga terdengar balasan pelan: ...dug... dug...",
      "Reno menelan ludah. \"Gas... siapa yang main bola di ujung lorong? Satpam kan di gerbang depan?\"",
      "Mereka berdua mengendap-endap mendekati pintu gudang sambil memegang bola basket seperti perisai. Reno berdeham keras: \"EHEM!\"",
      "Dari ujung lorong membalas: \"...ehem!\"",
      "Bagas langsung tertawa terbahak-bahak sampai terduduk di lantai ubin! \"Bukan hantu, No! Dinding lorong ini baru dicat licin dan pintu kelasnya tutup semua! Suara kita sendiri yang memantul balik dari tembok ujung!\" Mereka pun menguji lorong itu dengan berteriak lucu tiga kali sebelum pulang."
    ]
  },
  {
    t: "Ekspedisi Rumah Pohon di Kebun Kakek",
    k: "Petualangan",
    m: 4,
    q: "Jika kamu punya rumah pohon sendiri, benda apa yang paling pertama mau kamu bawa naik ke atas?",
    p: [
      "Di cabang kokoh pohon nangka di kebun belakang rumah Kakek, berdiri rumah pohon kecil dari papan kayu yang dulu dibuat Kakek waktu Ibu masih SD.",
      "Siang itu Riko, Tasa, dan sepupu mereka Gilang mendapat izin resmi melaksanakan 'Ekspedisi Penjaga Kebun' selama dua jam penuh!",
      "Berbekal teropong dari gulungan karton tisu, buku catatan, senter, dan sepiring pisang rebus hangat, mereka memanjat tangga tali satu per satu.",
      "Dari ketinggian tiga meter, kebun belakang tampak seperti hutan belantara mini! Tasa mencatat dua ekor burung kutilang sedang menyusun sarang di pohon jambu, sementara Gilang memantau kambing Kakek dari atas dengan teropong kartonnya.",
      "Tiba-tiba angin sore bertiup agak kencang menggoyang dahan nangka: SSSHHH! KREK! Gilang sempat berjengit mengira ada makhluk besar memanjat tangga—ternyata dua tupai ekor lebat baru saja melompat dari atap rumah pohon menuju pohon kelapa sebelah!",
      "Saat Kakek memanggil dari bawah untuk mandi sore, mereka menuliskan laporan pertama di dinding papan rumah pohon: 'Hutan kebun aman, tupai lincah, pisang rebus habis tanpa sisa!'"
    ]
  },
  {
    t: "Kertas Origami yang Bosan Jadi Burung",
    k: "Fantasi",
    m: 3,
    q: "Bentuk lipatan kertas apa yang paling kamu suka atau ingin kamu pelajari?",
    p: [
      "Setiap kali ada pelajaran seni melipat kertas, Lembar Biru selalu berharap dilipat menjadi pesawat jet atau katak melompat.",
      "Sayangnya, tangan Caca hanya hafal satu bentuk sejak kelas satu: burung bangau kertas. Lipat segitiga, lipat sayap, tarik paruh—jadi lagi burung bangau!",
      "\"Aku ingin melompat di meja, bukan cuma diam memajang sayap!\" gumam Lembar Biru di dalam map plastik.",
      "Keesokan harinya, Caca membuka buku panduan baru di meja belajar bersama kakaknya. Kali ini jarinya ragu-ragu mengikuti gambar langkah demi langkah: lipat tengah, lipat kaki belakang seperti huruf Z...",
      "Ketika lipatan terakhir ditekan oleh ibu jari Caca, keajaiban kecil terjadi: tubuh Lembar Biru berubah menjadi KATAK HIJAU-BIRU! Begitu ujung punggungnya ditekan ringan lalu dilepas—BOING! Katak kertas itu melompat melewati tempat pensil dan mendarat tepat di sebelah penghapus!",
      "Caca bersorak kegirangan dan langsung melompatkan katak barunya lima kali keliling meja belajar."
    ]
  },
  {
    t: "Terowongan Bambu Menuju Mata Air",
    k: "Petualangan",
    m: 4,
    q: "Pernahkah kamu berjalan di jalan setapak yang teduh dan terasa seperti pintu menuju tempat rahasia?",
    p: [
      "Setiap pulang ke desa kelahiran Ibu di kaki bukit, Bima paling suka diajak Paman Ardi berjalan menyusuri jalan setapak di belakang rumpun bambu hijau.",
      "Batang-batang bambu yang tinggi melengkung bertemu di atas kepala, membentuk terowongan teduh sepanjang ratusan meter. Sinar matahari hanya lolos sebagai bintik emas di atas karpet daun bambu kering yang berderak di bawah sandal: krek, krek, krek.",
      "\"Kita mau ke ujung mana, Paman?\" tanya Bima sambil memegang tongkat kayu kecil seperti pengembara gunung.",
      "\"Ke tempat lahirnya suara gemericik,\" jawab Paman Ardi dengan senyum penuh rahasia.",
      "Setelah melewati jembatan kayu kecil dan dua batu besar berlumut, terowongan bambu tiba-tiba terbuka menuju kolam batu alami sebening kaca—tempat air pegunungan keluar pelan dari sela bebatuan!",
      "Ikan-ikan wader kecil terlihat jelas menari di dasar kolam. Bima mencelupkan kedua tangannya yang hangat ke air jernih itu—rasanya sejuk menyegarkan sampai ke telinga."
    ]
  },
  {
    t: "Pinguin yang Ingin Merasakan Pasir Hangat",
    k: "Fabel",
    m: 4,
    q: "Bagaimana caramu menolong teman yang punya mimpi besar tapi jaraknya jauh sekali?",
    p: [
      "Di pantai es putih yang dinginnya bisa membekukan ujung paruh, Pipi si Pinguin Muda sering mendengarkan dongeng dari burung camar pengembara tentang tempat bernama pantai berpasir hangat.",
      "\"Di sana kalau kamu berbaring di tanah, kakimu tidak membeku—tapi terasa seperti diselimuti handuk baru dijemur!\" cerita si camar.",
      "Pipi bermimpi bisa merasakannya sekali saja. Tentu saja ia tidak mungkin berenang ribuan kilometer ke khatulistiwa sendirian—jadi sahabat-sahabatnya di koloni memutar otak.",
      "Seekor anjing laut pintar berenang ke teluk batu dan mengumpulkan dua puluh batu pipih berwarna hitam legam, lalu menyusunnya rapat di lereng pantai es yang paling menghadap matahari siang!",
      "Karena warna hitam menyerap panas sinar matahari sepanjang pagi, tepat pukul satu siang batu-batu pipih itu menjadi hangat nyaman sekali saat disentuh!",
      "Siang itu Pipi dan anak-anak pinguin lain berbaring melingkar di atas 'pantai batu hitam hangat' sambil memejamkan mata dengan senyum paling lebar di Kutub Selatan."
    ]
  },
  {
    t: "Sepatu Roda Tiga yang Rindu Jalanan",
    k: "Dongeng",
    m: 3,
    q: "Mainan lama apa yang paling penuh kenangan dan sayang sekali kalau dibuang?",
    p: [
      "Di sudut gudang yang sejuk, Sepeda Merah beroda tiga sudah setahun ini menatap sarang laba-laba tipis di setangnya. Pemiliknya, Alif, sudah tumbuh tinggi dan kini mengayuh sepeda gunung roda dua.",
      "\"Apakah tugasku di rumah ini sudah tamat?\" tanya Sepeda Merah pelan saat melihat debu menempel di bel besinya.",
      "Sabtu pagi, pintu gudang berderit terbuka. Alif masuk bersama adik sepupunya yang berusia tiga tahun, namanya Tari. Melihat Sepeda Merah di pojok, mata Tari langsung berbinar bulat!",
      "Alif mengeluarkan Sepeda Merah ke halaman, mengelap joknya sampai merah mengilap lagi, memompa ban karetnya hingga kencang, dan meneteskan minyak di pedal agar berbunyi KRING-KRING nyaring seperti dulu.",
      "\"Ini dulu sepeda jagoanku waktu kecil, Tari. Sekarang giliranmu,\" kata Alif sambil memegang jok belakang untuk mendorong pelan.",
      "Roda-roda Sepeda Merah kembali berputar di atas paving halaman—kali ini mengiringi suara tawa anak kecil yang baru belajar mengayuh pertama kali."
    ]
  },
  {
    t: "Misteri Surat Kaleng di Meja Piket",
    k: "Misteri",
    m: 4,
    q: "Menurutmu kenapa penting memeriksa fakta dulu sebelum menuduh seseorang?",
    p: [
      "Pagi itu meja piket kelas empat mendadak heboh! Di atas buku absensi tergeletak amplop kertas tanpa nama pengirim bertuliskan huruf cetak tebal: 'HATI-HATI! JAM ISTIRAHAT NANTI ADA YANG BAKAL HILANG DARI TAS KALIAN!'",
      "\"Pasti ini ulah anak kelas sebelah yang kemarin kalah futsal!\" tuduh Boni cepat.",
      "\"Jangan asal nuduh dulu,\" sahut Naya sambil mengangkat amplop itu hati-hati dan memeriksanya di dekat jendela kelas. \"Lihat kertasnya! Ini kertas bekas catatan perkalian yang pojoknya ada stempel gambar kucing punya...\"",
      "Semua anak menunduk memperhatikan sudut kertas itu—lalu serempak menoleh ke bangku paling depan tempat Doni duduk sambil menahan cengiran lebar!",
      "\"Aku ketahuan ya?!\" seru Doni sambil tertawa lalu membuka tasnya lebar-lebar. Ternyata di dalam tas Doni tersimpan sekotak kue bolu buatan ibunya untuk merayakan ulang tahunnya hari ini!",
      "\"Maksud suratnya: nanti jam istirahat rasa lapar kalian yang bakal hilang karena makan kue boluku!\" Seluruh kelas langsung bersorak sambil menepuk bahu Doni—dan Boni buru-buru minta maaf karena hampir salah menuduh kelas sebelah."
    ]
  },
  {
    t: "Malam Berkemah di Ruang Tamu",
    k: "Petualangan",
    m: 3,
    q: "Kalau rencana liburan batal gara-gara hujan, kegiatan seru apa di dalam rumah yang bisa menggantikannya?",
    p: [
      "Tas ransel kemah sudah penuh terisi senter, jaket tebal, dan dua bungkus marshmallow. Satu-satunya masalah: sejak pukul tiga sore hujan turun sangat deras disertai angin kencang, memaksa rencana berkemah di bukit pinus dibatalkan.",
      "Zaki duduk cemberut di sofa sambil memeluk bantal kemahnya.",
      "\"Siapa bilang hujan bisa membatalkan ekspedisi?\" tanya Ibu tiba-tiba sambil menggulung lengan bajunya. \"Ayah, geser meja tamu! Kita dirikan tenda di Pegunungan Karpet!\"",
      "Dalam dua puluh menit, tenda biru berdiri gagah di tengah ruang keluarga! Lampu ruang tamu dimatikan, diganti lentera kemah kuning hangat di dalam tenda dan proyektor bintang kecil di langit-langit.",
      "Mereka bertiga merangkak masuk ke kantong tidur, bermain tebak bayangan tangan di dinding tenda pakai senter, lalu menyantap jagung bakar keju yang dibuat di wajan dapur!",
      "Di luar kaca jendela hujan mengguyur lebat, namun di dalam tenda ruang tamu, Zaki merasa sedang berkemah di puncak bukit paling nyaman sedunia."
    ]
  },
  {
    t: "Belajar Naik Sepeda di Lapangan Rumput",
    k: "Cerpen",
    m: 4,
    q: "Keterampilan apa yang awalnya bikin kamu jatuh atau gagal berkali-kali, lalu akhirnya berhasil?",
    p: [
      "Dua roda bantu kecil di belakang sepeda hijau milik Farhan baru saja dilepas oleh Kakak pakai kunci pas. Farhan menatap sadel sepedanya seolah itu punggung banteng liar.",
      "\"Di lapangan rumput saja dulu, biar kalau jatuh tetap empuk,\" kata Kakak sambil memegangi bagian belakang jok.",
      "Kayuhan pertama: goyang kiri... goyang kanan... BRUK! Sepeda miring dan Farhan terguling di rumput tebal. Untung empuk seperti kasur! Farhan menggosok lututnya lalu naik lagi.",
      "\"Jangan menunduk menatap roda depan terus, Far. Lihat lurus ke tiang gawang di ujung lapangan!\" pesan Kakak.",
      "Farhan mencoba lagi. Satu kayuhan, dua kayuhan, tiga kayuhan... tiba-tiba ia merasa sepeda menjadi ringan sekali dan meluncur lurus stabil!",
      "Ia menoleh sedikit ke belakang—ternyata Kakak sudah berdiri jauh di belakang sambil bertepuk tangan sejak lima meter lalu! Saking kaget bercampur senang, Farhan hampir oleng lagi, tapi ia cepat mengayuh lurus ke depan dengan angin sore meniup rambutnya."
    ]
  },
  {
    t: "Kelelawar yang Takut Ruang Sempit",
    k: "Fabel",
    m: 3,
    q: "Cara apa yang biasa kamu lakukan supaya lebih tenang saat menghadapi tempat atau hal yang bikin gugup?",
    p: [
      "Setiap pukul enam sore, ribuan kelelawar terbang keluar serempak melalui celah sempit Gua Batu Besar untuk mencari buah ara matang di lembah.",
      "Hanya Kiko si Kelelawar Muda yang selalu tertinggal sendirian di bibir gua dalam. Setiap melihat lorong batu selebar dua kepalan tangan itu, sayapnya langsung kaku dan napasnya memburu.",
      "\"Bagaimana kalau sayapku nyangkut di dinding batu lalu aku terjepit sampai pagi?\" bisiknya cemas.",
      "Ibu Kelelawar tidak memaksanya ikut berdesakan sore itu. Keesokan paginya saat lorong gua sepi dan seberkas cahaya pagi mengintip dari luar, Ibu mengajak Kiko berlatih pelan-pelan berdua saja.",
      "\"Tarik napas tenang, lipat sayapmu sedikit lebih rapat saat meluncur, lalu ikuti gema suara klik-mu sendiri,\" ajar Ibu sabar.",
      "Sore harinya Kiko mencoba keluar bersama rombongan. Ia menarik napas, melipat ujung sayapnya sedikit lebih rapi, mengeluarkan bunyi klik-klik pelan—dan SWUUUSH! Ia meluncur mulus keluar celah gua tepat saat langit jingga menyala."
    ]
  },
  {
    t: "Awan Kecil yang Alergi Debu Bintang",
    k: "Fantasi",
    m: 3,
    q: "Kalau bersinnya awan bisa mengeluarkan sesuatu yang unik, kira-kira keluar apa?",
    p: [
      "Di langit tingkat tiga, semua awan putih bertugas menurunkan hujan air tawar yang sejuk. Kecuali Pufi, awan kecil seukuran lapangan futsal yang hidungnya sangat sensitif terhadap debu bintang!",
      "Setiap kali angin antariksa meniupkan serbuk bintang lewat hidungnya, badan Pufi langsung berubah warna menjadi merah muda pucat, mengembung dua kali lipat, lalu...",
      "\"HAT-SYIII!\" Pufi bersin kencang di atas taman kota!",
      "Bukannya air hujan biasa, dari perut Pufi malah turun gerimis butiran salju lembut beraroma vanila yang langsung mencair sebelum menyentuh tanah, meninggalkan rasa dingin manis di pipi anak-anak yang sedang main perosotan!",
      "Awalnya Awan Pengawas memarahi Pufi karena tidak sesuai jadwal cuaca. Tapi melihat ratusan anak di taman kota tertawa mendongak sambil menjulurkan lidah menangkap titik embun dingin rasa vanila...",
      "Akhirnya Awan Pengawas memberi Pufi izin resmi bertugas setiap hari Minggu sore tepat di atas taman bermain!"
    ]
  },
  {
    t: "Bantal Bulu yang Mengingat Pelukan",
    k: "Pengantar Tidur",
    m: 3,
    q: "Benda kesayangan apa di tempat tidurmu yang paling bikin kamu merasa betah beristirahat?",
    p: [
      "Di sudut kasur ada bantal tua bersarung katun biru pudar yang meski sudah agak kempes tetap tidak pernah mau diganti Lala. Namanya Bantal Biru.",
      "Sepanjang siang saat kamar kosong dan cahaya matahari masuk lewat jendela, Bantal Biru berjemur tenang di atas kasur, menyimpan kehangatan sinar matahari di dalam kapasnya.",
      "Malam harinya setelah Lala lelah bermain, berlari, dan belajar seharian, Bantal Biru melepaskan seluruh kehangatan yang disimpannya itu pelan-pelan ke pipi dan leher Lala.",
      "Begitu kepala Lala mendarat di bagian tengahnya, Bantal Biru mencekung pas sekali seperti memeluk kepalanya dengan tenang.",
      "Tak perlu cerita panjang lagi—hangatnya Bantal Biru sudah memberi tahu seluruh tubuh bahwa hari ini selesai dengan baik dan waktunya istirahat dengan damai."
    ]
  },
  {
    t: "Payung Berbagi di Depan Gerbang",
    k: "Cerpen",
    m: 3,
    q: "Pernahkah kamu berbagi sesuatu yang sederhana dengan teman dan ternyata terasa sangat berarti?",
    p: [
      "Pukul tujuh pagi tadi langit cerah sekali, tapi saat bel pulang sekolah berbunyi pukul satu siang, hujan deras mengguyur halaman hingga suara air di atap seng terdengar seperti gemuruh drum.",
      "Sinta beruntung karena ibunya selalu menyelipkan payung lipat biru di kantong samping tasnya. Ia bersiap berjalan ke halte angkot dua ratus meter dari gerbang.",
      "Di dekat pos satpam, ia melihat Beni—teman sebangkunya yang sering lupa membawa barang—berdiri memeluk tasnya dengan wajah bingung menatap hujan yang tak kunjung reda. Rumah Beni searah dengan halte.",
      "\"Ben, ayo! Payungku lebar, cukup buat berdua asal jalannya mepet sedikit!\" panggil Sinta sambil membuka payung birunya.",
      "Meski bahu kiri Sinta dan bahu kanan Beni tetap sedikit kena percikan gerimis, mereka berdua berjalan tertawa melompati genangan air sepanjang trotoar seperti dua katak berpayung.",
      "Begitu sampai di bawah atap halte, Beni mengibaskan air dari ujung tasnya lalu berkata jujur: \"Makasih banyak, Sin! Besok kalau kamu lupa bawa penggaris lagi, pakai punyaku seharian!\""
    ]
  },
  {
    t: "Jam Istirahat yang Penuh Kelereng",
    k: "Cerpen",
    m: 3,
    q: "Permainan apa yang paling seru dimainkan bareng teman-teman di halaman saat jam istirahat?",
    p: [
      "TENG-TENG-TENG! Belum selesai bunyi bel istirahat ketiga, tiga anak kelas empat sudah berlari ke tanah lapang di bawah pohon ketapang sekolah sambil mengeluarkan kantong kain berisi kelereng kaca.",
      "Ada kelereng biru bermotif gelombang laut, kelereng hijau bening seperti zamrud, dan satu kelereng susu putih yang mereka juluki 'Si Jagoan'.",
      "Rian membidik lingkaran kapur di tanah dengan satu mata dipicingkan. TAK! Sentilan jarinya tepat mengenai dua kelereng di tengah lingkaran hingga melesat keluar garis batas!",
      "Tiba-tiba datang Bayu, murid pindahan yang baru masuk minggu ini. Ia cuma berdiri diam di dekat akar pohon, tangannya masuk ke saku celana karena tidak punya kelereng.",
      "Melihat itu, Rian mengambil tiga kelereng cadangan paling mengilap dari kantong kainnya dan menyodorkannya ke Bayu. \"Nih, pakai dulu! Nanti kalau menang di ronde ini, boleh kamu simpan.\"",
      "Bayu tersenyum lebar dan langsung ikut berjongkok di pinggir lingkaran tanah—dan entah kenapa, di ronde itu justru tembakan pertama Bayu yang langsung menyapu dua kelereng sekaligus!"
    ]
  },
  {
    t: "Kenapa Langit Sore Berwarna Jingga?",
    k: "Alam & Sains",
    m: 3,
    q: "Warna langit sore apa yang paling indah yang pernah kamu lihat?",
    p: [
      "\"Bu, kenapa matahari pas siang warnanya putih silau, tapi pas mau pulang jam lima sore berubah jadi merah jingga kayak jeruk matang?\" tanya Dinda sambil menatap jendela mobil sepulang dari rumah nenek.",
      "Ibu menoleh sebentar di lampu merah sambil tersenyum. \"Cahaya matahari itu sebenarnya gabungan semua warna pelangi—dari ungu, biru, sampai merah.\"",
      "\"Terus warna birunya kabur ke mana pas sore?\"",
      "\"Saat siang hari, matahari tepat di atas kita jadi jalannya pendek. Warna biru paling mudah menyebar ke udara, makanya langit siang terlihat biru! Tapi pas sore matahari condong rendah di pinggir bumi, cahayanya harus menembus lapisan udara yang jauuuh lebih tebal dan berdebu.\"",
      "Ibu melanjutkan bahwa dalam perjalanan jauh itu, warna biru sudah keburu tersebar duluan sebelum sampai ke mata kita—tinggal warna merah dan jingga yang sanggup menembus sampai ujung mata!",
      "Dinda mengangguk-angguk kagum memandangi awan jingga keemasan di depan kaca mobil, merasa langit sore seperti panggung perpisahan warna yang paling keren."
    ]
  },
  {
    t: "Sepeda Roda Tiga yang Mengejar Layangan",
    k: "Cerpen",
    m: 3,
    q: "Apa kejadian paling heboh waktu kamu atau temanmu mengejar layang-layang putus?",
    p: [
      "\"LAYANGAN PUTUS! WARNA MERAH KE ARAH LAPANGAN!\" teriak Galih dari ujung gang sambil menunjuk langit.",
      "Seketika empat anak di kompleks berlari serempak mengejar layangan kertas merah yang melayang zig-zag terbawa angin sore—termasuk Adik Tio yang baru umur empat tahun, nekat ikut mengejar mengayuh sepeda roda tiganya sekuat tenaga: KRING-KRING!",
      "Anak-anak yang lebih besar melompati parit kecil, berbelok di tiang listrik, lalu berhenti mendadak karena layangan itu ternyata tersangkut di dahan paling atas pohon mangga Pak RT yang tinggi!",
      "Semua mendongak pasrah karena terlalu tinggi. Tiba-tiba angin sore berembus sekali lagi dari arah berlawanan—melepaskan ekor kertas layangan dari dahan dan menerbangkannya turun pelan...",
      "PLUK! Layangan merah itu mendarat mulus tepat di keranjang depan sepeda roda tiga Adik Tio yang baru saja sampai di lapangan dengan napas ngos-ngosan!",
      "Semua kakak yang lebih besar langsung bertepuk tangan dan menobatkan Adik Tio sebagai pemburu layangan paling beruntung hari itu."
    ]
  },
  {
    t: "Ikan Mas yang Ingin Melihat Hujan",
    k: "Fabel",
    m: 3,
    q: "Bagaimana rasanya melihat hujan dari tempat yang aman dan kering?",
    p: [
      "Di dalam kolam batu teras rumah, Milo si Ikan Mas hanya mengenal dua macam air: semprotan selang pagi yang berisik, dan tetesan aneh dari atas yang membuat lingkaran-lingkaran kecil di permukaan kolam setiap sore mendung.",
      "\"Seperti apa bentuk air itu sebelum menyentuh atap kolam kita?\" tanya Milo pada Katak Batu yang sering nongkrong di pinggir pot.",
      "\"Seperti jutaan benang perak tipis yang turun dari langit,\" jawab Katak Batu santai.",
      "Milo ingin sekali melihatnya dengan mata kepalanya sendiri. Sore itu begitu langit berubah gelap dan tetes pertama berbunyi PLUK di permukaan air, Milo berenang naik tepat ke bawah daun teratai paling lebar agar matanya tidak kena percikan.",
      "Pelan-pelan ia menjulurkan kedua matanya sejajar permukaan air dari balik payung daun teratai. Wah!",
      "Ribuan garis air berkilau menari turun dari langit membasahi daun pakis dan membuat bau tanah menjadi segar sekali—membuat Milo berenang berputar riang di bawah payung teratainya sampai hujan reda."
    ]
  },
  {
    t: "Layang-Layang yang Takut Ketinggian",
    k: "Dongeng",
    m: 3,
    q: "Hal apa yang awalnya bikin kamu deg-degan mencobanya, tapi ternyata seru banget setelah dicoba?",
    p: [
      "Di rak toko mainan Pak Jaya, semua layang-layang bermimpi terbang menembus awan—kecuali Si Kuning. Baru tertiup kipas angin warung saja, ekor kertasnya sudah gemetar ketakutan.",
      "\"Kalau di atas anginnya kencang sekali bagaimana? Kalau benangnya putus lalu aku nyangkut di kabel listrik?\" keluh Si Kuning cemas.",
      "Hari Minggu, seorang anak bernama Galih membeli Si Kuning dan membawanya ke lapangan rumput luas. Saat angin sore bertiup sepoi-sepoi dan benang mulai ditarik—WUUUSH!—Si Kuning terangkat dua meter, lima meter, lalu sepuluh meter ke udara!",
      "Awalnya Si Kuning memejamkan kedua mata kertasnya rapat-rapat. Tetapi suara tawa senang Galih dari bawah membuatnya memberanikan diri mengintip sedikit ke bawah.",
      "Oh! Dari atas sana, lapangan tampak seperti permadani hijau lembut, rumah-rumah berjajar rapi seperti mainan balok, dan angin ternyata tidak mendorongnya jatuh—angin justru menopang sayapnya seperti tangan raksasa yang hangat!",
      "Si Kuning langsung merentangkan sayap kertasnya lebar-lebar dan menari gagah di langit sore."
    ]
  },
  {
    t: "Misteri Kue Cokelat Setengah Gigitan",
    k: "Misteri",
    m: 3,
    q: "Menurutmu kenapa di beberapa kasus, pelaku paling jelas belum tentu pelakunya?",
    p: [
      "\"Siapa yang makan separuh kue cokelatku di meja makan?!\" teriak Kakak saat pulang dari les gitar, mengangkat piring yang kini hanya menyisakan setengah potong kue dengan bekas gigitan kecil.",
      "Semua mata langsung menoleh ke Adik Boni yang mulutnya... eh, bersih! Tidak ada remah cokelat sedikit pun di pipinya! Tapi di samping piring memang ada bekas tangan mungil!",
      "\"Bukan aku! Tadi aku lagi main robot di karpet sama Ayah!\" bela Boni hampir menangis karena dituduh.",
      "Ibu datang membantu meluruskan penyelidikan. \"Tunggu... coba lihat bentuk bekas gigitan di kue itu. Kenapa runcing di tengah, dan kenapa tidak ada remah jatuh di lantai, tapi ada jejak cakar kecil di sudut taplak?\"",
      "Mereka berempat melongok ke bawah meja makan. Di sana duduk manis Moci si kucing tetangga yang sedang menjilat kaki depannya dengan rasa bersalah nol persen—dan di kumis putihnya masih menempel sejumput krim cokelat!",
      "Kakak langsung memeluk Adik Boni sambil minta maaf berkali-kali, lalu membelikan Boni es krim pengganti sebagai hadiah 'korban salah tuduh'."
    ]
  },
  {
    t: "Lagu Tidur Tiga Jangkrik Taman",
    k: "Pengantar Tidur",
    m: 3,
    q: "Suara malam apa di dekat rumahmu yang terdengar seperti musik tenang sebelum tidur?",
    p: [
      "Di balik pot pakis di halaman depan, tiga bersaudara jangkrik—Krik, Kruk, dan Krek—baru saja menyetel sayap biola mereka untuk konser malam.",
      "Aturan konser mereka sangat unik: lagunya harus dimainkan makin lama makin pelan, supaya seluruh penghuni rumah bisa tidur nyenyak!",
      "Pukul delapan malam, Krik memulai dengan irama sedang: krik-krik-krik... mengiringi anak kucing yang mulai menggulung badannya di atas keset teras.",
      "Pukul sembilan, Kruk mengambil alih dengan nada lebih rendah dan lembut: kruk... kruk... tepat saat lampu ruang tamu dimatikan satu per satu.",
      "Menjelang pukul sepuluh, si bungsu Krek hanya menggesek sayapnya sesekali dengan sangat halus: krek... diam... krek... hingga akhirnya mereka bertiga pun ikut menguap dan tertidur nyenyak di bawah daun pakis yang sejuk."
    ]
  },
  {
    t: "Kopi Terakhir di Stasiun",
    k: "Cerpen",
    m: 4,
    q: "Siapa orang yang paling sering menunggumu pulang dengan sabar, dan ucapan apa yang ingin kamu sampaikan padanya?",
    p: [
      "Hujan deras membuat kereta terakhir terlambat satu jam. Rani duduk di kedai kopi kecil di peron stasiun, sendirian, memegangi gelas teh hangat yang mulai dingin sambil menatap rel yang basah.",
      "Di bangku sebelah duduk seorang bapak tua berjaket cokelat yang sejak tadi juga menatap papan jadwal kereta. \"Menunggu jemputan atau menunggu berangkat, Nak?\"",
      "\"Pulang, Pak. Tapi rasanya capek sekali hari ini,\" jawab Rani pelan.",
      "Bapak itu tersenyum ramah, lalu bercerita bahwa puluhan tahun lalu ia pernah naik kereta yang sama persis untuk menjemput istrinya saat mereka masih muda. \"Waktu itu kereta saya terlambat tiga jam lebih. Hujannya lebih deras dari ini. Saya pikir dia sudah pulang duluan.\"",
      "\"Ternyata?\" tanya Rani penasaran.",
      "\"Ternyata dia tetap duduk di bangku ujung peron sambil memegangi dua roti hangat di dalam tasnya supaya tidak dingin.\" Rani terdiam sejenak mendengar cerita itu, lalu tiba-tiba teringat Ibunya di rumah yang pasti juga sedang menunggunya pulang malam ini.",
      "Begitu lampu kereta terakhir akhirnya muncul di kejauhan, Rani mengetik pesan singkat untuk Ibu: 'Keretanya sudah datang. Aku pulang sekarang, Bu.' Dan dalam sepuluh detik balasan masuk: 'Hati-hati di jalan, Nak. Sup hangatnya sudah Ibu taruh di meja.'"
    ]
  },
  {
    t: "Menjelajahi Museum Kereta Tua",
    k: "Petualangan",
    m: 4,
    q: "Kendaraan zaman dulu apa yang paling bikin kamu takjub melihat ukuran dan bentuknya?",
    p: [
      "\"Cakra, pegang tiketnya! Hari ini Kakek mau memperkenalkan sahabat-sahabat lama Kakek!\" seru Kakek yang dulu bekerja sebagai masinis kereta api.",
      "Begitu masuk ke halaman museum kereta tua, mata Cakra langsung membelalak! Di depan matanya berdiri lokomotif uap raksasa berwarna hitam mengilap yang roda-roda besinya lebih tinggi daripada tubuh Cakra sendiri!",
      "Kakek mengajak Cakra naik ke ruang kemudi lokomotif nomor satu, menunjukkan tungku tempat memasukkan batu bara dan tuas kuningan besar untuk membunyikan peluit uap.",
      "\"Kalau Kakek menarik tuas ini dulu, suaranya—TUUUUT!—bisa membangunkan burung bangau di sawah tiga desa!\" cerita Kakek sambil tertawa menirukan bunyinya.",
      "Mereka juga duduk di gerbong penumpang kayu tua dengan kursi rotan klasik dan jendela kaca yang bisa didorong ke atas. Cakra memejamkan mata sebentar, membayangkan gerbong itu sedang meluncur melewati jembatan besi tinggi di atas sungai puluhan tahun silam.",
      "Sebelum pulang, Cakra membeli gantungan kunci lokomotif mini dan mencatat semua nomor seri lokomotif yang dilihatnya di buku saku kecil."
    ]
  },
  {
    t: "Foto Keluarga di Depan Pohon Mangga",
    k: "Cerpen",
    m: 3,
    q: "Tradisi kecil apa di keluargamu yang selalu bikin tersenyum setiap kali diulang?",
    p: [
      "Setiap hari pertama liburan sekolah, keluarga Kira punya satu tradisi wajib yang tidak boleh diganggu gugat: berfoto bersama di depan pohon mangga di halaman depan.",
      "Di batang pohon itu ada deretan garis kapur putih yang menandai tinggi badan Kira sejak usia tiga tahun. Sekarang di umur delapan tahun, kepalanya sudah sejajar dengan cabang terbawah!",
      "Bagian paling heboh selalu saat Ayah memasang kamera di tripod dengan penghitung waktu sepuluh detik. Begitu tombol ditekan—BIP, BIP, BIP!—Ayah langsung berlari mundur paling cepat, Ibu masih merapikan kerudung, dan Adik malah mengejar capung yang lewat!",
      "\"Tiga... dua... satu... MANGGA MANIS!\" teriak mereka serempak.",
      "KLIK! Hasil fotonya tidak pernah serapi foto studio—kadang ada yang matanya merem, kadang ada yang mulutnya terbuka separuh tertawa—tapi justru foto-foto kocak itulah yang selalu dicetak dan ditempel berjajar di pintu kulkas.",
      "Kira memandangi lima foto dari tahun ke tahun di pintu kulkas, merasa hangat melihat dirinya, adiknya, dan pohon mangga yang sama-sama tumbuh tinggi."
    ]
  },

  {
    t: "Rubah yang Belajar Membuat Roti",
    k: "Fabel",
    m: 4,
    q: "Makanan apa yang paling butuh kesabaran saat membuatnya?",
    p: [
      "Di Desa Rimba, Rubah Merah terkenal bisa lari lebih cepat dari bayangannya sendiri—tapi di dapur ia selalu kalah oleh musuh bernama Adonan Roti.",
      "Percobaan pertama: ia terlalu malas menunggu adonan mengembang dan langsung memasukkannya ke oven panas. Hasilnya keras seperti batu sungai! Tupai yang mencoba menggigitnya mengira itu piring kayu baru.",
      "Percobaan kedua: ia menyalakan api paling besar supaya matang dalam lima menit. Luarannya gosong hitam seperti arang, dalamnya masih lengket seperti lem kertas!",
      "Rubah duduk lesu di depan toko kue Nenek Badak. \"Kenapa bikin roti lebih susah daripada mengejar angin, Nek?\"",
      "Nenek Badak tertawa sambil menaburkan tepung di meja kayu. \"Karena ragi di dalam adonan itu makhluk hidup kecil, Nak. Mereka butuh waktu tidur tenang di bawah kain hangat supaya bisa meniupkan gelembung udara di dalam roti.\"",
      "Malam itu Rubah mencoba sekali lagi: menguleni adonan lembut, menutup baskom pakai serbet bersih, lalu membaca komik satu jam penuh tanpa sekali pun mengintip. Ketika keluar dari oven, rotinya mengembang tinggi, cokelat keemasan, dan harum mentega sampai ke ujung gang!"
    ]
  },
  {
    t: "Nyamuk yang Mengeluh Soal Kelambu",
    k: "Cerita Kocak",
    m: 3,
    q: "Kalau nyamuk bisa mengobrol, kira-kira apa keluhan paling sering mereka?",
    p: [
      "\"Misi gagal lagi, Bos!\" lapor Ngiung si Nyamuk Muda sambil menempelkan kedua sayapnya yang lelah di atas lampu teras.",
      "\"Kenapa lagi? Kemarin katanya sasaran di kamar belakang sudah tidur pulas?\" tanya Kapten Nyamuk sambil mengasah belalainya.",
      "\"Benar, Bos! Dia sudah mendengkur halus! Tapi begitu saya mau mendarat di pipi kirinya... saya nabrak tembok jaring putih tipis! DENGUNG! Saya muter ke kanan—tembok lagi! Muter ke atas—jaring juga!\"",
      "Kapten Nyamuk menghela napas panjang penuh rasa senasib. \"Ah... musuh paling kejam sepanjang masa: KELAMBU TIDUR!\"",
      "\"Belum lagi pas saya coba mencari celah di bawah kasur, kipas angin dinyalakan nomor tiga! Saya langsung terlempar mundur tiga meter kayak layangan putus!\"",
      "Akhirnya malam itu Kapten Nyamuk memutuskan seluruh pasukannya pensiun dini dari kamar tidur—dan pindah mencari nektar bunga di pot kebun teras yang jauh lebih damai dan bebas badai kipas angin."
    ]
  },
  {
    t: "Kamus Kucing yang Tertinggal di Halaman",
    k: "Fantasi",
    m: 4,
    q: "Kalau kamu bisa mengerti satu bahasa hewan selama sehari, kamu mau ngobrol sama hewan apa?",
    p: [
      "Saat menyapu daun kering di bawah pohon jambu, kaki Zia menyentuh buku saku mungil seukuran kotak korek api bersampul kulit cokelat. Di sampulnya tercetak huruf emas kecil: 'Kamus Bahasa Kucing — Edisi Pemula'.",
      "Zia tertawa mengira itu buku mainan boneka yang jatuh. Ia membukanya asal-asalan di halaman pertama: 'Meong pendek + ekor tegak = Halo, aku lagi senang!' dan halaman tiga: 'Kedip mata pelan-pelan = Aku percaya kamu, Manusia.'",
      "Kebetulan si Momo, kucing belang tetangga yang biasanya galak dan tidak mau didekati, sedang melintas di atas pagar tembok!",
      "\"Coba tes ah!\" gumam Zia. Ia menatap Momo lalu mengedipkan kedua matanya sangat pelan sekali.",
      "Keajaiban terjadi! Momo berhenti melangkah di atas pagar, menatap Zia dengan mata menyipit lembut, lalu membalas dengan kedipan mata pelan yang sama persis!",
      "Zia membuka halaman terakhir: 'Menggosok pipi ke betis = Kamu sekarang teman dekatku'. Begitu Zia berjongkok mengulurkan tangan tanpa berisik, Momo melompat turun dari pagar dan langsung menggosokkan pipinya yang lembut ke lutut Zia sambil mendengkur pelan."
    ]
  },
  {
    t: "Misteri Laci Meja yang Terkunci Sendiri",
    k: "Misteri",
    m: 3,
    q: "Pernahkah kamu mengira sebuah benda rusak, padahal cara membukanya cuma beda sedikit?",
    p: [
      "\"Jangan-jangan ada kutukan di laci meja belajar Kakak!\" seru Tito sambil menarik pegangan laci kayu sekuat tenaga sampai wajahnya memerah—tetap tidak mau bergeser satu milimeter pun!",
      "Padahal di dalam laci itu ada kotak pensil warna barunya! Anehnya, lubang kuncinya tidak dikunci, dan pagi tadi masih bisa dibuka mulus!",
      "Ibu datang memeriksa dari samping meja. \"Coba jangan ditarik lurus ke depan dulu, To. Lihat celah di atas laci ini—ada sesuatu yang nyangkut dari dalam!\"",
      "Tito mengintip lewat celah sempit selebar pensil di atas laci. Terlihat ujung penggaris plastik panjang berdiri miring menyangga bagian dalam bingkai meja, mengganjal laci seperti palang pintu kastel!",
      "Ibu mengambil penggaris besi tipis dari meja kerja, menyelipkannya pelan melalui celah atas, lalu menekan ujung penggaris yang berdiri itu turun ke bawah: KLOK!",
      "Seketika laci meja terbuka mulus tanpa tenaga! Tito langsung tertawa lega sambil berjanji tidak akan lagi menumpuk penggaris berdiri miring di laci meja."
    ]
  },
  {
    t: "Kumbang Kecil yang Takut Suara Petir",
    k: "Fabel",
    m: 3,
    q: "Trik apa yang paling membantumu tenang saat mendengar suara guntur di hari hujan?",
    p: [
      "GLEGAR! Setiap kali langit mendung mengeluarkan suara petir dari jauh, Boni si Kumbang Badak langsung menyembunyikan kepalanya di balik kulit pohon mangga sambil menutup kedua antenanya.",
      "\"Raksasa langit lagi melempar batu ke atap hutan!\" bisik Boni gemetar.",
      "Di dahan sebelah, seekor belalang hijau tua sedang santai minum titik embun. \"Bukan batu, Boni. Itu cuma suara udara yang memuai cepat waktu kilat lewat di awan.\"",
      "Boni masih ragu. Begitu kilat berikutnya menyala sebentar di kejauhan, belalang itu langsung mulai berhitung dengan suara riang seperti lagu baris: \"Satu... dua... tiga... empat...\"",
      "Barulah terdengar suara guntur pelan: duuum... \"Lihat? Empat detik! Kalau hitungan antara kilat dan bunyinya makin lama makin panjang, itu artinya badainya sedang berjalan menjauh dari kita!\"",
      "Boni ikut menghitung pelan di balik kulit pohon pada kilat berikutnya: satu, dua, tiga, empat, lima, enam! Suaranya makin pelan—dan entah kenapa, menghitung membuat suara guntur terdengar tidak menakutkan lagi."
    ]
  },
  {
    t: "Lukisan Kapur di Gang Buntu",
    k: "Cerpen",
    m: 4,
    q: "Kalau seluruh jalanan depan rumahmu boleh digambari kapur warna-warni sore ini, kamu mau gambar apa?",
    p: [
      "Keuntungan tinggal di gang buntu yang bebas kendaraan melintas adalah jalan aspal depan rumah bisa berubah jadi kanvas raksasa setiap sore!",
      "Ibu baru saja membelikan Mei sekotak besar kapur tulis warna pastel. Awalnya Mei cuma menggambar kotak engklek biasa—lalu ia iseng menambah sungai biru berkelok di pinggirnya, lengkap dengan buaya ramah bertopi ulang tahun!",
      "Melihat aspal abu-abu berubah semarak, tiga anak tetangga langsung berlari pulang mengambil kapur sisa sekolah mereka. Dalam lima belas menit, gang buntu itu berubah menjadi kota impian!",
      "Rafi menggambar rel kereta sepanjang lima meter menuju pagar rumah Pak RT, Sani menggambar planet Saturnus bercincin merah muda, dan Mei menulis besar-besar di tengah jalan: 'SELAMAT DATANG DI KOTA KAPUR!'.",
      "Ibu-ibu yang pulang dari warung sayur ikut tertawa ramah dan sengaja melompati kotak engklek Mei supaya tidak menginjak gambar buaya bertopi.",
      "Malamnya hujan gerimis membilas aspal hingga kembali hitam bersih. Mei tidak sedih—justru senang karena besok pagi jalanan itu siap jadi kanvas kosong untuk kota baru lagi!"
    ]
  },
  {
    t: "Rumah Siput yang Hangat Saat Gerimis",
    k: "Pengantar Tidur",
    m: 3,
    q: "Kenapa rasanya kamar tidur terasa makin nyaman kalau di luar terdengar rintik gerimis?",
    p: [
      "Tik... tik... tik... rintik gerimis sore mulai turun menyentuh daun talas di taman belakang rumah.",
      "Siput kecil bernama Lulu baru saja pulang menyusuri batang mawar. Sebelum tetesan air makin rapat, ia menarik badannya masuk ke dalam cangkang spiral cokelatnya yang kering dan hangat.",
      "Di luar, tetes-tetes hujan mengetuk dinding luar cangkangnya dengan irama merdu: tuk-tik-tuk-tik... seperti nyanyian alam yang sangat lembut.",
      "Di dalam cangkang, tidak ada angin dingin yang masuk dan tidak ada cahaya silau yang mengganggu. Udara terasa tenang dan aman sekali.",
      "Sama seperti Lulu di dalam cangkangnya, kamu pun aman dan hangat di dalam selimutmu malam ini. Biarkan gerimis di luar bernyanyi sampai kamu terlelap."
    ]
  },
  {
    t: "Botol Kaca Berisi Kerang Pantai",
    k: "Cerpen",
    m: 3,
    q: "Benda kenangan kecil apa yang paling suka kamu simpan di meja atau rak kamarmu?",
    p: [
      "Sepulang liburan ke pantai selatan tahun lalu, semua sepupunya membawa kaus bergambar ombak dan gantungan kunci—sementara Alma hanya membawa pulang satu botol kaca bekas selai berisi pasir putih dan tujuh kulit kerang mungil.",
      "Botol itu ditaruhnya rapi di rak jendela kamar belajar, tepat di samping lampu meja.",
      "Setiap kali soal matematika terasa rumit dan matanya mulai lelah, Alma meraih botol kaca itu lalu memutarnya pelan di telapak tangan.",
      "Ada kerang putih bergaris cokelat yang ia temukan bersama Ibu saat ombak pagi surut. Ada juga kerang ungu sekecil kuku kelingking yang hampir hilang terbawa arus.",
      "Sambil menatap butiran pasir putih di dalam kaca, Alma seakan bisa mencium lagi udara laut yang segar dan merasakan sejuknya air pantai di ujung jari kakinya—membuat pikirannya kembali segar untuk menyelesaikan soal terakhirnya."
    ]
  },
  {
    t: "Semut Pembuat Jembatan Daun",
    k: "Fabel",
    m: 3,
    q: "Tugas apa di rumah atau sekolah yang terasa jauh lebih gampang kalau dikerjakan bareng-bareng?",
    p: [
      "Setelah hujan reda, sebuah selokan air selebar dua jengkal memotong jalur pasukan semut menuju kebun buah jatuh. Di seberang sana tergeletak potongan kue bolu harum yang bikin semua antena bergetar lapar!",
      "Semut Kuat mencoba melompat sendirian—BYUR! Ia jatuh ke air dan harus berenang balik dengan muka basah. Semut Pintar mencoba mendorong satu ranting kecil, namun ranting itu langsung hanyut terbawa arus.",
      "\"Kita tidak bisa menang lawan air kalau jalan satu-satu!\" seru Semut Kecil bernama Toti. \"Bagaimana kalau kita sambung lima daun mangga kering pakai getah lengket dari pohon nangka?\"",
      "Seluruh pasukan langsung setuju! Sepuluh semut menggotong daun mangga kering, lima semut mengoleskan getah putih lengket di sambungannya, dan dua puluh semut menahan ujung jembatan agar tidak terseret arus.",
      "KREK! Jembatan daun itu tersambung kokoh dari tepi kiri ke tepi kanan! Pasukan semut langsung menyeberang rapi seperti kereta api mini menuju potongan kue bolu.",
      "Sore itu semua semut pulang dengan perut kenyang—dan jembatan daun Toti sengaja dibiarkan terpasang agar kumbang dan belalang lain ikut terbantu menyeberang."
    ]
  },
  {
    t: "Kertas Surat yang Lupa Alamatnya",
    k: "Fantasi",
    m: 3,
    q: "Kalau kamu mendapat sepucuk surat ramah tanpa nama pengirim, kira-kira siapa yang mengirimnya?",
    p: [
      "Di sudut kotak surat kantor pos kota terselip sebuah amplop biru mungil yang alamat tujuannya terhapus tetesan hujan—yang tersisa terbaca hanyalah dua kata di bawah: '...untukmu hari ini'.",
      "\"Mau diapakan surat tanpa alamat ini?\" tanya Pak Pos sambil menggaruk kepala.",
      "Ajaibnya, begitu angin pagi berhembus melewati pintu kantor pos yang terbuka, amplop biru itu melayang ringan keluar seperti kupu-kupu kertas! Ia terbang melewati jalan raya, meluncur di atas taman kota, lalu mendarat tepat di bangku kayu tempat seorang nenek duduk sendirian dengan wajah murung.",
      "Nenek itu mengira surat itu terjatuh dari tas seseorang. Saat membukanya, di dalamnya hanya tertulis satu kalimat gambar tangan: 'Semoga tehmu hari ini hangat, dan jangan lupa tersenyum sedikit!'",
      "Wajah nenek itu langsung cerah! Selesai membacanya, ia memasukkan surat itu lagi ke amplopnya lalu menaruhnya di bangku halte bus saat pulang—dan angin sore kembali menerbangkan amplop biru itu menuju seseorang lain yang sedang membutuhkannya!"
    ]
  },
  {
    t: "Misteri Jam Tangan yang Berhenti di Pukul Empat",
    k: "Misteri",
    m: 3,
    q: "Kalau ada hal aneh yang terjadi berulang-ulang di waktu yang sama, cara apa yang kamu pakai untuk menyelidikinya?",
    p: [
      "\"Aneh sekali, Yah! Jam tangan digitalku sudah ganti baterai baru kemarin, tapi kenapa tiap sore pukul empat tepat layarnya selalu berkedip lalu mati sebentar?!\" tanya Dion bingung.",
      "Ayah melirik jam tangan biru di pergelangan Dion. \"Pukul empat sore? Kamu biasa ada di mana pas jam empat?\"",
      "\"Di meja belajar... oh, tidak! Kadang di teras!\"",
      "Pukul tiga lewat lima puluh lima sore itu, Ayah dan Dion duduk memperhatikan jam tangan tersebut seperti mengawasi kapal luar angkasa. Pukul 15.58—masih normal. Pukul 15.59—masih normal.",
      "Pukul 16.00! Dion baru saja menyandarkan tangannya ke samping speaker musik di meja belajar untuk mengambil penghapus—dan tiba-tiba layar jamnya langsung berkedip aneh!",
      "\"AHA!\" seru Ayah tertawa. \"Di dalam speaker besar itu ada magnet kuat! Setiap kali tanganmu menempel persis di atas speaker jam empat sepulang les, magnetnya mengganggu sirkuit jam digitalmu!\" Dion langsung memindahkan jam tangannya menjauh dari speaker—dan pukul empat berikutnya jamnya tetap menyala sempurna."
    ]
  },
  {
    t: "Burung Hantu yang Belajar Bangun Siang",
    k: "Fabel",
    m: 4,
    q: "Pemandangan pagi atau siang hari apa yang menurutmu paling indah warnanya?",
    p: [
      "Sudah ratusan tahun keluarga burung hantu tidur di siang hari dan bangun di malam hari. Hanya Owi si Burung Hantu Muda yang penasaran bukan main: seperti apa sih rupa bunga matahari yang sering diceritakan kelelawar?",
      "Suatu pagi ketika ayah dan ibunya sudah mendengkur halus di lubang pohon ek, Owi membuka satu matanya sedikit. Sinar matahari pagi ternyata silau sekali sampai ia bersin dua kali: hih-cih!",
      "Owi mengambil sehelai daun jambu kering sebagai topi pelindung mata, lalu melompat pelan ke dahan terbawah.",
      "Mulut paruhnya langsung terbuka lebar! Ternyata dunia di siang hari tidak cuma hitam, putih, dan perak seperti malam! Ada kuning terang bunga dandelion, biru langit yang sangat luas, dan kupu-kupu jingga yang menari di atas rumput!",
      "Seekor tupai ramah bahkan memberinya dua biji kenari panggang dan mengajaknya menonton anak-anak burung pipit belajar terbang pertama kali.",
      "Dua jam kemudian barulah mata Owi terasa berat. Ia kembali ke lubang pohon dan tidur nyenyak—lalu malam harinya bercerita tentang warna-warni siang kepada adik-adiknya yang mendengarkan seperti mendengar dongeng negeri jauh."
    ]
  },
  {
    t: "Peri Penghapus Lelah di Ujung Jari",
    k: "Pengantar Tidur",
    m: 3,
    q: "Bagian tubuh mana yang paling ingin kamu istirahatkan dengan nyaman malam ini?",
    p: [
      "Seharian penuh kakimu sudah berlari ke sana kemari, tanganmu sudah menggambar dan memegang mainan, dan matamu sudah melihat ribuan warna. Sekarang waktunya mengucapkan terima kasih pada tubuhmu sendiri.",
      "Bayangkan ada angin malam yang sangat lembut menyapu ujung jari kakimu. Jari kaki terasa berat, hangat, dan rileks di atas kasur empuk.",
      "Angin lembut itu naik pelan ke betis, lutut, hingga kedua bahu—membawa pergi semua rasa lelah seperti daun kering yang hanyut tenang di sungai.",
      "Kedua tangan beristirahat diam di samping badan, rahang mengendur, dan dahi terasa sejuk.",
      "Seluruh tubuh siap mengisi ulang tenaga agar besok pagi kamu bangun segar dengan semangat baru."
    ]
  },
  {
    t: "Sepeda Tua dan Balapan Siput di Taman",
    k: "Cerita Kocak",
    m: 3,
    q: "Pernahkah kamu ikut lomba atau permainan konyol yang justru paling bikin ngakak?",
    p: [
      "Semua lomba balapan biasanya mencari siapa yang paling cepat—kecuali lomba tahunan hari Minggu di komplek rumah Boni: 'Lomba Sepeda Paling Lambat!'",
      "Aturan mainnya bikin semua tertawa: garis start dan finis cuma berjarak sepuluh meter, tapi kaki tidak boleh menyentuh tanah, dan siapa yang paling BELAKANGAN sampai di garis finis tanpa jatuh, dialah juaranya!",
      "\"Gampang itu! Tinggal mengayuh pelan sekali!\" pikir Boni penuh percaya diri.",
      "Peluit berbunyi: PRIIIIT! Dalam tiga detik pertama, dua anak langsung oleng ke kiri dan menempelkan kakinya ke aspal—diskualifikasi! Boni mencoba berdiri di pedal dan menggerakkan setang ke kiri-kanan pelan sekali seperti siput mabuk!",
      "Saingan terberatnya, Rara, ternyata lebih licik: ia berhenti total selama empat detik menjaga keseimbangan tanpa mengayuh sama sekali!",
      "Melihat Boni hampir sampai di garis finis duluan karena oleng ke depan, tiba-tiba angin sore mendorong Rara maju tiga senti sehingga Rara melewati garis lebih dulu—membuat Boni menang juara satu dengan rekor waktu 48 detik untuk jarak 10 meter!"
    ]
  },
  {
    t: "Kenapa Es Batu Selalu Mengambang?",
    k: "Alam & Sains",
    m: 3,
    q: "Pernahkah kamu memperhatikan hal kecil di gelas minumanmu yang ternyata punya alasan ilmiah keren?",
    p: [
      "\"Yah, batu kerikil tenggelam ke dasar gelas, koin juga tenggelam—tapi kenapa es batu yang kerasnya sama-sama kayak batu malah mengambang di atas air teh?!\" tanya Kiko sambil menekan-nekan es batu di gelas es teh manisnya.",
      "Begitu jarinya dilepas, es batu itu langsung melompat naik lagi ke permukaan: PLOP!",
      "Ayah yang sedang membaca koran tersenyum. \"Itu salah satu keajaiban air yang paling penting buat ikan di negara bersalju!\"",
      "\"Kok buat ikan?\" tanya Kiko heran.",
      "\"Kebanyakan benda kalau membeku malah jadi lebih padat dan berat. Tapi air itu unik! Saat membeku jadi es, partikel-partikel air merenggang membentuk ruang-ruang kecil seperti jaring sarang lebah—sehingga es jadi lebih ringan daripada air cair di bawahnya!\"",
      "Ayah melanjutkan bahwa karena es mengambang di atas, saat musim dingin danau hanya membeku di bagian permukaan saja seperti atap—sedangkan air di bawahnya tetap cair sehingga ikan dan katak bisa tetap berenang aman sampai musim semi!"
    ]
  },
  {
    t: "Malam di Pos Ronda dan Rasi Layang-Layang",
    k: "Petualangan",
    m: 4,
    q: "Kalau kamu boleh begadang sebentar di hari libur melihat langit malam, apa yang paling ingin kamu lihat?",
    p: [
      "Malam Minggu yang cerah tanpa satu pun awan, Ayah mengajak Dimas membawa tikar tipis dan termos teh hangat ke lapangan rumput pinggir kampung yang jauh dari lampu jalan terang.",
      "Begitu mereka berbaring terlentang di atas tikar, langit malam tampak jauh lebih luas dan dalam daripada yang terlihat dari teras rumah!",
      "\"Lihat bintang paling terang di atas pohon kelapa itu, Dim. Itu bintang Sirius! Dan di sebelahnya ada tiga bintang sejajar seperti ikat pinggang raksasa,\" tunjuk Ayah.",
      "Dimas ikut menunjuk ke langit menggunakan ujung senter yang dimatikan. Dalam sepuluh menit, imajinasi mereka mulai menghubungkan titik-titik bintang menjadi gambar layang-layang, sendok nasi, dan naga ekor panjang!",
      "Tiba-tiba sebuah garis cahaya tipis melintas cepat di sudut kanan langit selama satu detik: ZIIING! Dimas melonjak duduk kegirangan—untuk pertama kalinya seumur hidup, ia melihat meteor kecil melintas!",
      "Sambil minum teh hangat dari tutup termos, malam itu Dimas pulang membawa kepala yang penuh bintang."
    ]
  },
  {
    t: "Lampion Kertas di Sungai Pedesaan",
    k: "Pengantar Tidur",
    m: 3,
    q: "Kalau kamu menulis satu doa baik di lentera kertas, doa apa yang mau kamu tulis?",
    p: [
      "Di sebuah kampung tepi sungai yang tenang, setiap malam purnama anak-anak diajak membuat perahu kertas kecil dengan lilin mungil di tengahnya.",
      "Ketika senja berganti malam yang sejuk, seluruh warga berjalan pelan ke dermaga kayu. Satu per satu perahu cahaya itu diletakkan lembut di atas air sungai yang mengalir tenang.",
      "Puluhan cahaya kuning hangat meluncur pelan ke hilir seperti bintang-bintang yang sedang berlayar bersama menuju laut.",
      "Tidak ada suara riuh. Hanya suara gemericik air menyentuh tiang dermaga dan senyum damai di wajah setiap orang yang menonton.",
      "Sambil membayangkan cahaya perahu kecil itu berlayar tenang ke kejauhan, biarlah pikiranmu ikut mengapung pelan menuju tidur yang nyenyak malam ini."
    ]
  },
  {
    t: "Kisah Krayon Putih yang Merasa Tak Berguna",
    k: "Dongeng",
    m: 3,
    q: "Pernahkah sesuatu yang kelihatannya tidak berguna ternyata punya peran paling penting di saat tertentu?",
    p: [
      "Di dalam kotak krayon baru berisi dua belas warna, semua krayon langsung sibuk dipakai Arin: Merah mewarnai atap rumah, Hijau mewarnai rumput, Kuning membuat matahari—kecuali Krayon Putih yang masih utuh sempurna ujungnya!",
      "\"Buat apa aku dibuat kalau di kertas gambar putih aku bahkan tidak kelihatan sama sekali?\" keluh Krayon Putih murung.",
      "Keesokan harinya, Ibu Guru membagikan kertas gambar warna BIRU TUA dan HITAM kepada seluruh kelas untuk tema 'Kota Salju dan Hujan Malam'!",
      "Semua krayon warna lain tiba-tiba kesulitan! Merah tampak gelap redup, Biru Muda hampir hilang, dan Kuning tampak pucat di atas kertas hitam!",
      "Tiba-tiba jari Arin menggenggam Krayon Putih! SRET, SRET! Di atas kertas hitam, Krayon Putih bersinar terang sekali menggambar rumah salju, asap cerobong, bulan sabit, dan ribuan butir salju yang menari!",
      "Seluruh teman sebangku langsung memuji gambar Arin—dan Krayon Putih pun tersenyum bangga melihat ujungnya akhirnya tumpul oleh karya pertamanya."
    ]
  },
  {
    t: "Misteri Garpu Hilang di Laci Guru",
    k: "Misteri",
    m: 3,
    q: "Benda apa yang paling sering 'hilang misterius' padahal sebenarnya ada di dekatmu?",
    p: [
      "Waktu makan siang di ruang kelas, Bu Guru Rina mendadak bingung menatap kotak bekalnya. \"Lho, tadi pagi Ibu sudah memasukkan garpu lipat ke tas—kok di kotak makan cuma ada sendoknya?\"",
      "Tiga anak yang masih di kelas—Rafi, Maya, dan Dito—langsung ikut membantu mencari. Kolong meja Bu Guru bersih. Di dalam tas kerja hanya ada buku nilai dan tempat pensil.",
      "\"Tunggu, Bu!\" kata Maya sambil menunjuk tempat pensil kain bermotif bunga milik Bu Guru yang agak menggembung aneh di bagian ujung.",
      "Bu Guru mengerutkan dahi lalu membuka resleting tempat pensilnya perlahan. Di antara spidol merah, pulpen hitam, dan penggaris... tergeletak rapi sebuah garpu lipat mengilap!",
      "Seluruh kelas langsung tertawa terbahak-bahak! Ternyata pagi tadi saat terburu-buru mengemas barang di meja makan, Bu Guru salah memasukkan garpu ke tempat pensil—dan nyaris saja mengaduk nasi goreng pakai spidol merah kalau tidak dicek dulu!"
    ]
  },
  {
    t: "Misi Rahasia Memberi Makan Kucing Komplek",
    k: "Cerpen",
    m: 3,
    q: "Kalau melihat hewan jalanan di sekitar rumahmu, kebaikan kecil apa yang bisa dilakukan?",
    p: [
      "Setiap pulang sekolah pukul dua siang, Sani dan adiknya punya jadwal rahasia bernama 'Patroli Mangkuk Biru'.",
      "Di saku tas Sani selalu tersimpan kantong plastik kecil berisi dua sendok makanan kucing kering dari uang jajan yang mereka sisihkan seminggu sekali.",
      "Mereka berhenti di sudut tenang dekat pot taman ujung gang—jauh dari jalan raya agar aman—dan menaruh makanan itu di atas tutup wadah plastik bekas yang selalu mereka bersihkan.",
      "Dalam dua menit, seekor kucing belang tiga yang telinganya sedikit sobek selalu muncul pelan dari balik pagar, menyantap makanan itu sampai habis tanpa terburu-buru.",
      "Kucing itu tidak pernah mau dielus karena masih agak pemalu, tapi setiap kali Sani dan adiknya berjalan pulang melewati gang itu besoknya, kucing belang tiga selalu duduk rapi di atas tembok sambil mengedipkan mata pelan menyapa mereka."
    ]
  },
  {
    t: "Perahu Daun di Danau Kabut",
    k: "Pengantar Tidur",
    m: 4,
    q: "Suara paling lembut apa yang pernah kamu dengar di alam?",
    p: [
      "Di tengah hutan pinus yang sunyi, terdapat danau kecil yang airnya sebening cermin. Setiap malam tiba, kabut putih tipis turun menyelimuti permukaan air setinggi lutut.",
      "Seekor tikus air kecil bernama Pip naik ke atas perahu daun teratai yang tepinya melengkung empuk. Tidak perlu dayung—angin malam yang nyaris tak terasa mendorong perahunya mengapung pelan ke tengah danau.",
      "Di sekelilingnya, bunga teratai malam menguncup rapi, dan burung bangau putih berdiri tidur dengan satu kaki di atas batu lumut.",
      "Tidak ada suara teriakan, tidak ada suara terburu-buru. Yang terdengar hanyalah satu tetes embun jatuh dari daun pakis ke permukaan danau: plink...",
      "Perahu daun berputar lembut sekali di tengah danau kabut, lalu menepi sendiri di antara akar pohon hangat tempat Pip tertidur pulas hingga matahari terbit."
    ]
  },
  {
    t: "Sepeda Roda Tiga dan Peta Harta Nenek",
    k: "Petualangan",
    m: 4,
    q: "Kegiatan apa yang paling seru dilakukan bersama kakek atau nenek saat menginap di rumah mereka?",
    p: [
      "\"Bosan ya hujan terus?\" tanya Nenek sambil melihat Cici dan adiknya menempelkan hidung ke kaca jendela teras.",
      "Nenek tiba-tiba berdiri, membuka laci bufet kayu, dan melempar gulungan kertas bertali pita merah ke meja tamu: \"Kalau begitu, siapa yang mau mencari Harta Karun Ruang Tengah dalam sepuluh menit?!\"",
      "Mata Cici langsung menyala! Di kertas itu ada tiga teka-teki tulisan tangan Nenek sendiri. Petunjuk pertama: 'Aku dingin di dalam, berbunyi dengung pelan, dan menyimpan susu cokelat.'",
      "\"KULKAS!\" seru adiknya sambil berlari ke dapur! Di balik magnet kulkas berbentuk pisang, mereka menemukan petunjuk kedua: 'Aku punya empat kaki kayu tapi tidak bisa berjalan, dan di atasku sering ada vas bunga.'",
      "Mereka melesat ke bawah meja ruang tamu—di sana tertempel petunjuk terakhir yang mengarah ke dalam keranjang rajutan Nenek. Begitu dibuka, harta karunnya ternyata sekotak penuh kue nastar hangat yang baru matang dan dua tiket main ular tangga raksasa!"
    ]
  },
  {
    t: "Kenapa Bintang Terlihat Berkedip?",
    k: "Alam & Sains",
    m: 3,
    q: "Pernahkah kamu memperhatikan perbedaan cahaya bintang dan cahaya planet di langit malam?",
    p: [
      "\"Bu, bintang-bintang itu kayaknya lagi kehabisan baterai ya? Kok cahayanya kedap-kedip terus?\" tanya Raka sambil berbaring di tikar halaman.",
      "Ibu menatap langit malam lalu tersenyum. \"Sebenarnya dari ruang angkasa sana, bintang-bintang bersinar lurus dan mantap lho, tidak kedap-kedip sama sekali!\"",
      "\"Lho, terus kenapa di mata kita kelihatan berkedip?\"",
      "\"Bayangkan kamu melihat koin di dasar kolam renang yang airnya bergoyang kena angin. Koinnya diam saja di bawah, tapi karena airnya bergerak-gerak, bayangan koinnya ikut bergoyang!\"",
      "Ibu menjelaskan bahwa cahaya bintang harus menembus lapisan udara Bumi yang penuh angin panas dan dingin yang terus bergerak—jadi cahaya bintang itu ikut dibelokkan sedikit ke kiri dan ke kanan sebelum sampai ke mata kita!",
      "Raka langsung mengangguk paham—dan esok malamnya ia malah bisa membedakan mana bintang yang berkedip dengan mana planet Venus yang bersinar tenang tanpa berkedip!"
    ]
  },
  {
    t: "Jam Pasir Emas yang Melambat",
    k: "Pengantar Tidur",
    m: 3,
    q: "Apa hal terbaik yang membuatmu merasa tenang di penghujung hari?",
    p: [
      "Di siang hari, waktu terasa berlari cepat sekali—baru sarapan, tahu-tahu matahari sudah condong sore. Namun di dalam kamar tidur malam hari, ada Jam Pasir Emas tak terlihat yang bekerja terbalik.",
      "Setiap butir pasir keemasannya jatuh dengan sangat lambat: satu butir... diam sejenak... lalu satu butir lagi...",
      "Suaranya sehalus pasir pantai yang tersentuh angin, mengajak seluruh ruangan melambat mengikuti iramanya.",
      "Detik jam dinding seakan berbisik lebih pelan. Napas menjadi lebih dalam dan teratur. Kelopak mata perlahan turun menutup seperti tirai panggung setelah pertunjukan selesai.",
      "Jam Pasir Emas akan terus menjaga malam dengan sabar hingga butir terakhirnya jatuh tepat saat matahari pagi mengetuk jendela."
    ]
  },
  {
    t: "Pagi yang Menunggu dengan Sabar",
    k: "Pengantar Tidur",
    m: 3,
    q: "Hal seru apa yang paling ingin kamu lakukan saat bangun besok pagi?",
    p: [
      "Di balik garis gunung yang jauh di sebelah timur, Matahari Pagi sedang duduk minum teh bintang sambil membiarkan Malam bertugas menjaga bumi.",
      "\"Jangan terburu-buru terbit,\" pesan Malam pada Matahari Pagi. \"Anak-anak di bawah sana baru saja mulai memejamkan mata. Mereka butuh mimpi yang panjang dan istirahat yang cukup.\"",
      "Matahari Pagi mengangguk ramah. Ia meredupkan sinarnya dan menunggu dengan sangat sabar, memberi banyak waktu bagi semua anak untuk tumbuh sedikit lebih tinggi dan lebih kuat di dalam tidurnya.",
      "Tidak perlu khawatir melewatkan apa pun malam ini—karena hari esok yang cerah tidak akan lari ke mana-mana.",
      "Ia akan menunggumu dengan sabar, sampai kamu bangun besok pagi dengan senyum paling segar."
    ]
  },
  {
    t: "Kotak Rahasia di Bawah Pohon Mangga",
    k: "Petualangan",
    m: 4,
    q: "Kalau kamu menemukan benda unik saat berkebun atau bermain di halaman, hal pertama apa yang kamu lakukan?",
    p: [
      "Saat membantu Ayah menggali lubang untuk menanam bibit pohon belimbing di pojok halaman, sekop kecil milik Danang tiba-tiba berbunyi nyaring: KLING!",
      "\"Jangan-jangan kena pipa air!\" seru Danang panik sambil berhenti menggali.",
      "Ayah berjongkok menyapu tanah gembur pakai tangan. Bukan pipa air—melainkan sebuah kotak kaleng teh tua bergambar bunga yang tutupnya sudah berkarat rapat! Dengan obeng pipih, Ayah mencongkel tutupnya pelan.",
      "Di dalamnya tidak ada koin emas bajak laut. Hanya ada sebuah gasing kayu yang talinya sudah lapuk, tiga buah kelereng tanah liat warna kusam, dan sepotong foto hitam-putih dua anak laki-laki tersenyum di depan teras rumah yang sama!",
      "Ketika ditunjukkan kepada Kakek yang sedang duduk di beranda, Kakek langsung tertawa terharu sambil menunjuk anak yang paling pendek di foto itu. \"Lho! Ini gasing kayu buatanku sama pamanmu waktu kami masih kelas tiga SD!\"",
      "Sore itu Kakek mengikatkan tali nilon baru ke gasing kayu tersebut dan mengajari Danang cara memutarnya di atas ubin teras—menghidupkan kembali mainan berusia lima puluh tahun!"
    ]
  },
];
