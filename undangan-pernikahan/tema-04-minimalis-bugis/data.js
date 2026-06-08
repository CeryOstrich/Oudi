/* ================================================================
   WEDDING DATA CONFIGURATION
   Edit semua data mempelai, acara, dan konten undangan di sini.
   ================================================================ */

const WEDDING = {

  /* ── Cover ───────────────────────────────────────────────────── */
  cover: {
    title: 'The Wedding of',
    subtitle: 'Kami mengundang Anda untuk berbagi kebahagiaan di hari pernikahan kami',
    date: '18 · 02 · 2026'
  },

  /* ── Foto Couple (Background Cover & Hero) ──────────────────── */
  couplePhoto: 'assets/couple.png',

  /* ── Mempelai ────────────────────────────────────────────────── */
  groom: {
    nickname: 'Justin',
    fullname: 'Tobias Justin',
    childOrder: 'Putra Pertama',
    parents: 'Bpk. Ahmad Fauzi & Ibu Siti Nurhaliza',
    address: 'Jakarta Selatan',
    photo: 'assets/groom.png',
    instagram: '@tobiasjustin'
  },
  bride: {
    nickname: 'Sisca',
    fullname: 'Sisca Chol',
    childOrder: 'Putri Kedua',
    parents: 'Bpk. Muhammad Rizal & Ibu Fatimah Azzahra',
    address: 'Bandung',
    photo: 'assets/bride.png',
    instagram: '@siscachol'
  },

  /* ── Greeting ────────────────────────────────────────────────── */
  greeting: 'Dengan memohon Rahmat dan Ridho Allah SWT, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami. Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu kepada kedua mempelai.',

  /* ── Ayat Suci ───────────────────────────────────────────────── */
  verse: {
    arabic: 'وَمِنْ اٰيٰتِهٖٓ اَنْ خَلَقَ لَكُمْ مِّنْ اَنْفُسِكُمْ اَزْوَاجًا لِّتَسْكُنُوْٓا اِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَّوَدَّةً وَّرَحْمَةً ۗ اِنَّ فِيْ ذٰلِكَ لَاٰيٰتٍ لِّقَوْمٍ يَّتَفَكَّرُوْنَ',
    translation: '"Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang."',
    ref: 'QS. Ar-Rum: 21'
  },

  /* ── Acara ───────────────────────────────────────────────────── */
  events: [
    {
      title: 'Akad Nikah',
      icon: '🕌',
      day: 'Rabu',
      date: 18,
      month: 'Februari',
      year: 2026,
      time: 'Pukul 08:00 — 10:00 WIB',
      venue: 'Masjid Istiqlal, Jl. Taman Wijaya Kusuma, Jakarta Pusat',
      maps: 'https://maps.google.com/maps?q=Masjid+Istiqlal+Jakarta&t=&z=15&ie=UTF8&iwloc=&output=embed',
      mapsLink: 'https://www.google.com/maps/dir/?api=1&destination=Masjid+Istiqlal+Jakarta'
    },
    {
      title: 'Resepsi Pernikahan',
      icon: '🎊',
      day: 'Rabu',
      date: 18,
      month: 'Februari',
      year: 2026,
      time: 'Pukul 11:00 — 15:00 WIB',
      venue: 'Grand Ballroom, Hotel Indonesia Kempinski, Jakarta',
      maps: 'https://maps.google.com/maps?q=Hotel+Indonesia+Kempinski+Jakarta&t=&z=15&ie=UTF8&iwloc=&output=embed',
      mapsLink: 'https://www.google.com/maps/dir/?api=1&destination=Hotel+Indonesia+Kempinski+Jakarta'
    }
  ],

  /* ── Love Story ──────────────────────────────────────────────── */
  story: [
    {
      date: 'Desember 2020',
      icon: '💫',
      title: 'Pertama Bertemu',
      text: 'Pertemuan pertama kami terjadi di sebuah acara komunitas kreatif di Jakarta. Saat itu, Justin sedang menjadi pembicara dan Sisca hadir sebagai peserta. Mata kami bertemu saat sesi tanya jawab, dan sejak saat itu dunia terasa berbeda.'
    },
    {
      date: 'Maret 2021',
      icon: '💬',
      title: 'Mulai Saling Mengenal',
      text: 'Setelah beberapa kali bertemu di acara yang sama, kami mulai sering bertukar pesan. Obrolan ringan tentang hobi, mimpi, dan kehidupan sehari-hari membuat kami semakin dekat satu sama lain.'
    },
    {
      date: 'Juni 2022',
      icon: '💕',
      title: 'Resmi Berpacaran',
      text: 'Di sebuah taman kota yang indah, di bawah langit senja yang merah jingga, Justin akhirnya mengungkapkan perasaannya. Sisca menjawab dengan senyuman yang tak akan pernah terlupakan. Hari itu menjadi awal kisah cinta kami.'
    },
    {
      date: 'Desember 2025',
      icon: '💍',
      title: 'Lamaran',
      text: 'Setelah lebih dari tiga tahun bersama melewati suka dan duka, Justin melamar Sisca di restoran tempat mereka pertama kali makan malam bersama. Air mata bahagia mengalir saat cincin tersemat di jari manis.'
    }
  ],

  /* ── Susunan Acara (Timeline) ────────────────────────────────── */
  timeline: [
    { time: '07:30', title: 'Penyambutan Tamu', desc: 'Registrasi dan penyambutan tamu undangan' },
    { time: '08:00', title: 'Akad Nikah', desc: 'Prosesi akad nikah dilangsungkan' },
    { time: '10:00', title: 'Sesi Foto', desc: 'Sesi foto bersama keluarga & sahabat' },
    { time: '11:00', title: 'Resepsi', desc: 'Sambutan, hiburan, dan makan siang bersama' },
    { time: '15:00', title: 'Selesai', desc: 'Acara resmi ditutup' }
  ],

  /* ── Galeri ──────────────────────────────────────────────────── */
  gallery: [
    { type: 'image', src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=400&fit=crop&q=80', caption: 'Pre-Wedding Moment' },
    { type: 'image', src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600&h=400&fit=crop&q=80', caption: 'Our Happy Day' },
    { type: 'image', src: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=600&h=600&fit=crop&q=80', caption: 'Together Forever' },
    { type: 'image', src: 'https://images.unsplash.com/photo-1529634597503-139d3726fed5?w=600&h=400&fit=crop&q=80', caption: 'Love Journey' },
    { type: 'image', src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=600&h=400&fit=crop&q=80', caption: 'Beautiful Memories' },
    { type: 'image', src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=600&h=600&fit=crop&q=80', caption: 'Celebration of Love' }
  ],

  /* ── Amplop Digital / Gift ───────────────────────────────────── */
  gift: {
    message: 'Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Namun jika Anda ingin memberikan tanda kasih, Anda dapat mengirimkannya melalui:',
    accounts: [
      { bank: 'BCA', number: '1234567890', name: 'Tobias Justin' },
      { bank: 'Mandiri', number: '0987654321', name: 'Sisca Chol' }
    ],
    qris: 'assets/qris-placeholder.png'
    /* Ganti path di atas dengan gambar QRIS asli Anda */
  },

  /* ── Countdown Target ────────────────────────────────────────── */
  countdownTarget: '2026-02-18T08:00:00+07:00',

  /* ── Background Music ────────────────────────────────────────── */
  /* Letakkan file MP3 di assets/music.mp3 */
  music: 'assets/music.mp3',

  /* ── Webhook (Opsional) ──────────────────────────────────────── *
   * Untuk menyimpan ucapan secara permanen.
   *
   * FORMSPREE:
   *   1. Daftar di formspree.io (gratis)
   *   2. Buat form baru, copy endpoint URL
   *   3. Paste di webhookUrl, set webhookEnabled = true
   *
   * GOOGLE SHEETS:
   *   1. Buat Google Sheets baru
   *   2. Extensions > Apps Script
   *   3. Buat doPost(e) function
   *   4. Deploy as Web App, copy URL
   *   5. Paste di webhookUrl, set webhookEnabled = true
   * ─────────────────────────────────────────────────────────────── */
  webhookUrl: 'https://formspree.io/f/YOUR_FORM_ID',
  webhookEnabled: false
};
