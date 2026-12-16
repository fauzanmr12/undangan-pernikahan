/**
 * KONFIGURASI UNDANGAN PERNIKAHAN
 * Edit file ini untuk menyesuaikan nama mempelai, tanggal, lokasi, rekening, dan foto.
 */
window.WEDDING_CONFIG = {
  // Nama panggilan & lengkap mempelai
  couple: {
    shortTitle: "Alim & Rina",
    monogram: "A & R",
    weddingDateISO: "2026-12-28T08:00:00+07:00",
    displayDate: "Senin, 28 Desember 2026",
    city: "Desa Bontomanai",
    hashtag: "#AlimRinaForever",
    bride: {
      nickName: "Alim",
      fullName: "Alim Pranata Kusuma Jaya",
      childOrder: "Putra Pertama dari",
      parents: "Bapak Burhan & Ibu Jumriani ",
      instagram: "@alim_pranata",
      instagramUrl: "https://www.instagram.com/alim__pranata?jplx=cTh5bmo3d3FsODBn"
    },
    groom: {
      nickName: "Rina",
      fullName: "Satrina",
      childOrder: "Putri Ketiga dari",
      parents: "Bapak Sakir & Ibu Nirwana",
      instagram: "@rinn15_",
      instagramUrl: "https://instagram.com/rinn15_"
    }
  },

  // Kutipan pembuka
  quote: {
    arabicOrHeader: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا",
    text: "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.",
    source: "QS. Ar-Rum : 21"
  },

  // Rangkaian acara
  events: [
    {
      title: "Akad Nikah",
      subtitle: "Prosesi Sakral & Ijab Kabul",
      date: "Minggu, 27 Desember 2026",
      time: "11.00 WITA",
      timezone: "Asia/Makassar",
      venue: "Rumah Mempelai Wanita",
      address: "Desa Barakkae Kec Lamuru Kab Bone",
      mapUrl: "https://maps.app.goo.gl/aWmrLp47EmAD4LHr6",
      icsStart: "20261227T110000",
      icsEnd: "20261227T130000"
    },
    {
      title: "Resepsi Pernikahan",
      subtitle: "Ramah Tamah & Jamuan Makan Malam",
      date: "Senin, 28 Desember 2026",
      time: "10.00 – Selesai WITA",
      timezone: "Asia/Makassar",
      address: "Desa Bontomanai Kec Mangarabomban Kab Takalar",
      mapUrl: "https://maps.app.goo.gl/VxpCkJDGqPVtm37Z9",
      icsStart: "20261228T100000",
      icsEnd: "20261228T140000"
    }
  ],


  // Aset visual & audio (lokal di folder assets/)
  media: {
    // Isi dengan path file MP3 (mis. "assets/musik.mp3") atau URL audio.
    // Jika dikosongkan ("") atau file belum ada, otomatis memakai musik ambient bawaan.
    musicUrl: "assets/Westlife - Beautiful in White.mpeg",
    musicVolume: 0.8,
    coverImage: "assets/Sampul1.jpg",
    heroImage: "assets/Ilalang.JPG",
    groomImage: "assets/The Bride.JPG ",
    brideImage: "assets/The Groom.jpeg",
    gallery: [
      {
        src: "assets/Album1.JPG",
        caption: "",
        span: "tall"
      },
      {
        src: "assets/Album2.JPG",
        caption: "",
        span: "square"
      },
      {
        src: "assets/Album3.JPG",
        caption: "",
        span: "wide"
      }
    ]
  },

  // Amplop Digital / Tanda Kasih
  gifts: [
    {
      bank: "Bank Central Asia (BCA)",
      accountNumber: "7685247925",
      accountHolder: "Alim Pranata Kusuma Jaya"
    },
    {
      bank: "i.saku",
      accountNumber: "0851-5993-6130",
      accountHolder: "Alim Pranata Kusuma Jaya"
    }
  ],

  // Pengaturan default Auto-Scroll
  autoScroll: {
    // Kecepatan dalam piksel per detik (normal ~42 px/s nyaman dibaca)
    speeds: {
      slow: 26,
      normal: 44,
      fast: 72
    },
    defaultSpeed: "normal",
    // Berapa lama jeda sebelum auto-scroll lanjut lagi setelah user selesai manual scroll (0 = tetap pause sampai user klik Play)
    autoResumeDelayMs: 0
  },

  // Ucapan awal default
  initialWishes: [
    {
      name: "Raka & Citra",
      attendance: "Hadir",
      guests: 2,
      message: "Selamat menempuh hidup baru Nadia & Keenan! Semoga menjadi keluarga yang sakinah, mawaddah, warahmah dan selalu berbahagia.",
      time: "Baru saja"
    },
    {
      name: "Ibu Sari Hartono",
      attendance: "Hadir",
      guests: 2,
      message: "Turut berbahagia melihat kalian bersatu. Doa terbaik menyertai langkah kalian menuju hari bahagia.",
      time: "2 jam lalu"
    },
    {
      name: "Dimas Pratama",
      attendance: "Tidak Hadir",
      guests: 1,
      message: "Mohon maaf belum bisa hadir langsung karena sedang bertugas di luar kota, namun doa tulus selalu mengiringi kalian berdua!",
      time: "1 hari lalu"
    }
  ]
};
