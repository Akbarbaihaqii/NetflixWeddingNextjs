'use client'; // WAJIB ADA di paling atas!

import { useEffect, useState } from 'react';
import Head from 'next/head';
import Script from 'next/script';

// Definisikan tipe data untuk sebuah pesan
interface Message {
  name: string;
  message: string;
  timestamp: string;
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  // Fungsi untuk mengambil data pesan dari "otak" backend kita
  async function fetchMessages() {
    try {
        const res = await fetch('/api/messages');
        if (!res.ok) throw new Error("Gagal fetch");
        const data = await res.json();
        setMessages(data);
    } catch (error) {
        console.error("Gagal mengambil pesan:", error);
    }
  }

  // Fungsi yang berjalan saat tombol "Kirim Ucapan" ditekan
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    await fetch('/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, message }),
    });
    
    setName('');
    setMessage('');
    fetchMessages(); // Ambil ulang pesan agar yang baru langsung muncul

    // @ts-ignore // Abaikan error TypeScript untuk Swal karena dari library eksternal
    Swal.fire({
      title: 'Terima Kasih!',
      text: 'Ucapan dan doa Anda telah kami terima.',
      icon: 'success',
      confirmButtonText: 'OK',
      confirmButtonColor: '#E50914',
      background: '#222',
      color: '#fff'
    });
  }

  // Efek ini berjalan sekali saat halaman pertama kali dimuat
  useEffect(() => {
    fetchMessages();

    const splashScreen = document.getElementById('splash-screen');
    const openButton = document.getElementById('open-invitation');
    const mainContent = document.getElementById('main-content');
    const backgroundMusic = document.getElementById('background-music') as HTMLAudioElement;

    const openInvitation = () => {
      splashScreen!.style.opacity = '0';
      backgroundMusic.play().catch(e => console.log("Autoplay dicegah oleh browser."));
      setTimeout(() => {
        splashScreen!.style.display = 'none';
        mainContent!.style.display = 'block';
        
        // Inisialisasi semua library animasi
        // @ts-ignore
        if (typeof AOS !== 'undefined') AOS.init({ duration: 1000, once: true, offset: 50 });
        // @ts-ignore
        if (typeof VanillaTilt !== 'undefined') VanillaTilt.init(document.querySelectorAll("[data-tilt]"), { max: 15, speed: 400, glare: true, "max-glare": 0.2 });
        // @ts-ignore
        if (typeof tsParticles !== 'undefined') {
             // @ts-ignore
             tsParticles.load("tsparticles", {
                fpsLimit: 60, particles: { number: { value: 100, density: { enable: true, value_area: 800 } }, color: { value: "#ffffff" }, shape: { type: "circle" }, opacity: { value: 0.5, random: true, anim: { enable: true, speed: 1, opacity_min: 0.1, sync: false } }, size: { value: 2, random: true, anim: { enable: false } }, line_linked: { enable: false }, move: { enable: true, speed: 0.5, direction: "none", random: true, straight: false, out_mode: "out", bounce: false, attract: { enable: false } } }, interactivity: { detect_on: "canvas", events: { onhover: { enable: false }, onclick: { enable: false }, resize: true } }, retina_detect: true
            });
        }
      }, 500);
    };

    openButton!.addEventListener('click', openInvitation);
  }, []);

  return (
    <>
      <Head>
        <title>Fidella & Farhan Wedding</title>
        <link rel="icon" type="image/jpeg" href="/assets/images/lg.jpg" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
        <link rel="stylesheet" href="https://unpkg.com/aos@2.3.1/dist/aos.css" />
      </Head>

      <div id="splash-screen">
        <h1 className="splash-logo">NIKAHFIX</h1>
        <p>Who's watching?</p>
        <div className="profile">
          <img src="/assets/images/nf1.jpg" alt="Guest Profile" className="profile-icon" />
          <span>Guest</span>
        </div>
        <button id="open-invitation">OPEN INVITATION</button>
      </div>

      <div id="main-content" style={{ display: 'none' }}>
        <section className="hero-poster" style={{ backgroundImage: "url('/assets/images/bg-poster.png')" }}>
          <div id="tsparticles"></div>
          <div className="hero-overlay"></div>
          <div className="hero-content">
            <span className="brand-logo">NIKAHFIX</span>
            <h1>Fidella & Farhan:</h1>
            <h2 className="tagline">Menuju Sah</h2>
            <div className="coming-soon-badge">
              <span>Coming Soon</span>
              <p>12 Desember 2024</p>
            </div>
            <div className="hashtags">
              <span>#getmarried</span>
              <span>#romantic</span>
              <span>#lovestory</span>
            </div>
          </div>
        </section>

        <main className="container">
          <section className="content-section" data-aos="fade-up">
            <h2 className="section-title">Breaking News</h2>
            <div className="news-content">
              <img src="/assets/images/bg-1.png" alt="Couple Photo" data-aos="zoom-in" />
              <p data-aos="fade-up" data-aos-delay="200">Hai semuanya! Akhirnya saat yang ditunggu-tunggu datang juga. Bersamaan dengan undangan ini, kami mau mengabarkan bahwa kami akan segera melabuhkan cinta kami dalam ikatan pernikahan.</p>
              <p data-aos="fade-up" data-aos-delay="300">Kami sangat berharap doa terbaik dari kalian semua. Doakan semoga semua rencana kami dilancarkan ya!</p>
            </div>
          </section>
          
          <section className="content-section" data-aos="fade-up">
            <h2 className="section-title">Bride & Groom</h2>
            <div className="couple-container">
              <div className="person-card" data-aos="fade-right" data-tilt>
                <img src="/assets/images/bg-2.png" alt="Farhan Budi Marwanto" />
                <h3>Farhan Budi Marwanto</h3>
                <p>Putra Kedua dari Bapak Sugiarto dan Ibu Sumiyem</p>
              </div>
              <div className="person-card" data-aos="fade-left" data-tilt>
                <img src="/assets/images/bg-3.png" alt="Fidella Arya Dewi" />
                <h3>Fidella Arya Dewi</h3>
                <p>Putri Pertama dari Bapak Ariyanto dan Ibu Dewi Astutik</p>
              </div>
            </div>
          </section>

          <section className="content-section" data-aos="fade-up">
            <h2 className="section-title">Timeline & Location</h2>
            <div className="timeline-card" data-aos="zoom-in-up">
              <img src="/assets/images/bg-4.png" alt="Akad Nikah" />
              <div className="timeline-details">
                <span className="event-tag">Akad Nikah</span>
                <h4>12 Desember 2024</h4>
                <div className="time-tags">
                  <span>14.00 s.d 15.00</span>
                  <span>#WIB</span>
                </div>
                <p className="address">Bertempat di Griya Mbah Lurah - Jl. Pemuda Utara, Tegal Duwur, Pokak, Kec. Ceper, Kabupaten Klaten, Jawa Tengah 57465</p>
                {/* INI PERBAIKANNYA */}
                <a href="#" className="gmaps-link">Buka Google Maps {'>>'}</a>
              </div>
            </div>
            <div className="timeline-card" data-aos="zoom-in-up" data-aos-delay="200">
              <img src="/assets/images/bg-5.png" alt="Ramah Tamah" />
              <div className="timeline-details">
                <span className="event-tag">Ramah Tamah</span>
                <h4>12 Desember 2024</h4>
                <div className="time-tags">
                  <span>15.00 s.d 17.00</span>
                  <span>#WIB</span>
                </div>
                <p className="address">Bertempat di Griya Mbah Lurah - Jl. Pemuda Utara, Tegal Duwur, Pokak, Kec. Ceper, Kabupaten Klaten, Jawa Tengah 57465</p>
                {/* INI PERBAIKANNYA */}
                <a href="#" className="gmaps-link">Buka Google Maps {'>>'}</a>
              </div>
            </div>
          </section>
          
          <section id="guestbook" className="content-section" data-aos="fade-up">
            <h2 className="section-title">Buku Tamu</h2>
            <div className="guest-form-container">
              <h3>Kirim Ucapan & Doa</h3>
              <form onSubmit={handleSubmit}>
                <input type="text" name="name" placeholder="Nama Kamu" required value={name} onChange={(e) => setName(e.target.value)} />
                <textarea name="message" rows={4} placeholder="Tulis ucapanmu di sini..." required value={message} onChange={(e) => setMessage(e.target.value)}></textarea>
                <button type="submit">Kirim Ucapan</button>
              </form>
            </div>
            <div className="messages-display-container">
              {messages.length > 0 ? (
                messages.map((msg, index) => (
                  <div className="message-card" key={index}>
                    <h4>{msg.name}</h4>
                    <p>"{msg.message}"</p>
                    <span>{msg.timestamp}</span>
                  </div>
                ))
              ) : (
                <p style={{ textAlign: 'center', width: '100%' }}>Jadilah yang pertama mengirim ucapan!</p>
              )}
            </div>
          </section>
        </main>

        <footer className="main-footer" data-aos="fade-in">
          <span className="brand-logo">NIKAHFIX</span>
          <p>We really appreciate and thank full for sharing in our Intimate Wedding Celebration. We are grateful for your presence, warm wishes and your generous gift.</p>
          <p className="closing">See You On Our Big Day</p>
          <h3>FIDELLA & FARHAN</h3>
          <div className="social-icons">
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-tiktok"></i></a>
            <a href="#"><i className="fab fa-whatsapp"></i></a>
          </div>
          <span>Made with Narativa</span>
        </footer>
      </div>

      <audio id="background-music" src="/assets/audio/lg1.mp3" loop></audio>
      
      <Script src="https://cdn.jsdelivr.net/npm/sweetalert2@11" strategy="afterInteractive" />
      <Script src="https://unpkg.com/aos@2.3.1/dist/aos.js" strategy="afterInteractive" />
      <Script src="https://cdn.jsdelivr.net/npm/tsparticles-slim@2.12.0/tsparticles.slim.bundle.min.js" strategy="afterInteractive" />
      <Script src="https://cdnjs.cloudflare.com/ajax/libs/vanilla-tilt/1.8.1/vanilla-tilt.min.js" strategy="afterInteractive" />
    </>
  );
}