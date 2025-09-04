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
          <img src="/images/Nay1.jpg" alt="Wellness hero" />
        </div>
        <div className="content">
          <div className="content-inner">
            <div className="kicker">Oncología Quirúrgica</div>
            <h1 className="text">Dra. Nallely Ytandehui</h1>
            <p className="p">
              ¡Hola! Soy la Dra. Nallely Ytandehui Martínez Santiago Cirujana Oncóloga certificada por el Consejo Nacional Mexicano de Oncología. El objetivo de mi especialidad es diagnosticar, tratar y dar seguimiento personalizado a pacientes con el cáncer. A través de procedimientos quirúrgicos de alta precisión, con técnicas de mínima invasión y con tecnología avanzada, logrando menor dolor, menos sangrado y una recuperación más rápida.
              Mi entrenamiento en cirugía Robótica ofrece un tratamiento de vanguardia, sin dejar de lado la seguridad oncológica.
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
          <img src="/images/Nay4.jpeg" alt="Background" />
        </div>
        <div className="content">
          <div className="content-inner">
            <div className="kicker">Experiencia</div>
            <h2 className="h1">Fellowship en China Medical University Hospital Taiwan</h2>
            <p className="p">
              Cirugía robótica colorrectal Da Vinci, cirugía rectal mínimamente invasiva laparoscópica, mucrocirugía endoscópica transanal y enfermedades rectales generales en la cirugía colorrectal.
            </p>
            <h2 className="h1">Cirugía Oncológica en Instituto Nacional de Cancerología</h2>
            <p className="p">
              Cirugía Oncológica de mama, gastrointestinal, cabeza y cuello, ginecológica, urológica y sarcomas.
            </p>
            <h2 className="h1">Cirugía General en Hospital General del Sur de Puebla "Dr. Eduardo Vázquez Navarro"</h2>
            <p className="p">
              Cirugía de mínima invasión, laparoscopía avanzada, cirugía de urgencias y trauma.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="section">
        <div className="image-wrap">
          <img src="/images/Nay3.jpeg" alt="Services" />
        </div>
        <div className="services-grid">
          <div className="service-frame">
            <div className="kicker">Servicios Medicos</div>
            <h2 className="h1">Cáncer de tiroides</h2>
            <p className="p">• Te curo de la tiroides</p>
          </div>
          <div className="service-frame">
            <div className="kicker">Servicios Medicos</div>
            <h2 className="h1">Reflujo</h2>
            <p className="p">• Te curo del reflujo</p>
          </div>
          <div className="service-frame">
            <div className="kicker">Servicios Medicos</div>
            <h2 className="h1">Hernia hiatal</h2>
            <p className="p">• Te curo de la hernia hiatal</p>
          </div>
          <div className="service-frame">
            <div className="kicker">Servicios Medicos</div>
            <h2 className="h1">Cirugía de mama</h2>
            <p className="p">• Cirugía oncológica de mama</p>
          </div>
          <div className="service-frame">
            <div className="kicker">Servicios Medicos</div>
            <h2 className="h1">Colorrectal</h2>
            <p className="p">• Cirugía colorrectal mínimamente invasiva</p>
          </div>
          <div className="service-frame">
            <div className="kicker">Servicios Medicos</div>
            <h2 className="h1">Ginecológica</h2>
            <p className="p">• Cirugía ginecológica oncológica</p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section">
        <div className="image-wrap">
          <img src="/images/Nay5.jpeg" alt="Contact" />
        </div>
        <div className="content">
          <div className="content-inner">
            <div className="kicker">Contacto</div>
            <h2 className="text">Escribeme</h2>
            <p className="p">
              Correo: nallelyzytandehui@gmail.com<br/>
              Teléfono: +52 221 265 9760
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
