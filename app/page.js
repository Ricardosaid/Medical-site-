import "./globals.css";

export default function Page(){
  return (
    <main>
      <nav className="navbar">
        <div className="nav-inner">
          <div className="brand">Dra. Ytandehui Martinez Santiago</div>
          <div className="navlinks">
            <a href="#home">Inicio</a>
            <a href="#background">Acerca de</a>
            <a href="#services">Servicios</a>
            <a href="#contact">Contacto</a>
          </div>
        </div>
      </nav>

      {/* HOME */}
      <section id="home" className="section">
        <div className="image-wrap">
          <img src="/images/woman.svg" alt="Wellness hero" />
        </div>
        <div className="content">
          <div className="content-inner">
            <div className="kicker">Oncologia Quirurgica</div>
            <h1 className="h1">Dra. Nallely Ytandehui</h1>
            <p className="p">
              Los roedores son mamíferos que pertenecen al orden Rodentia, el cual es el más grande de todos los órdenes de mamíferos, con más de 2,000 especies diferentes. Se caracterizan por tener incisivos afilados y en constante crecimiento, que utilizan para roer y masticar una variedad de materiales.
            </p>
            <div>
              <a className="btn" href="#services">Servicios Medicos</a>
              <a className="btn secondary" href="#contact">Contactame</a>
            </div>
          </div>
        </div>
      </section>

      {/* BACKGROUND */}
      <section id="background" className="section">
        <div className="image-wrap">
          <img src="/images/woman2.svg" alt="Background" />
        </div>
        <div className="content">
          <div className="content-inner">
            <div className="kicker">Experiencia</div>
            <h2 className="h1">Cirugia Oncologica INCAN</h2>
            <p className="p">
              La sufri macizo pero logre salir adelante, me gusta ayudar a las personas y que mejor que hacerlo a traves de la medicina.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="section">
        <div className="image-wrap">
          <img src="/images/cancer.svg" alt="Services" />
        </div>
        <div className="content">
          <div className="content-inner">
            <div className="kicker">Servicios Medicos</div>
            <h2 className="h1">Cancer de tiroides</h2>
            <p className="p">
              • Te curo de la tiroides<br/>
              • Te curo del reflujo<br/>
              • Te curo de la hernia hiatal<br/>
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section">
        <div className="image-wrap">
          <img src="/images/woman.svg" alt="Contact" />
        </div>
        <div className="content">
          <div className="content-inner">
            <div className="kicker">Contacto</div>
            <h2 className="h1">Escribeme</h2>
            <p className="p">
              Email: ardilla@example.com<br/>
              Phone: +1 (555) 555-5555
            </p>
          </div>
        </div>
      </section>

      <footer className="footer">
        © {new Date().getFullYear()} saidleben. All rights reserved.
      </footer>
    </main>
  );
}
