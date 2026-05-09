import React from 'react';
import './nossahistoria.css';

function NossaHistoria() {
  return (
    <div className="historia-page">
      <header className="historia-header">
        <h1>Nossa História</h1>
        <p>Conheça a trajetória do Souza Bueno Supermercados</p>
      </header>

      <section className="historia-timeline">
        <div className="timeline-item">
          <div className="timeline-year">1985</div>
          <div className="timeline-content">
            <h3>Fundação</h3>
            <p>O Souza Bueno Supermercados foi fundado em 1985 por visionários empreendedores que acreditavam no poder do comércio local para transformar comunidades.</p>
          </div>
        </div>

        <div className="timeline-item">
          <div className="timeline-year">1995</div>
          <div className="timeline-content">
            <h3>Primeira Expansão</h3>
            <p>Inauguração da segunda loja, consolidando nossa presença na região e ampliando nossa gama de produtos essenciais.</p>
          </div>
        </div>

        <div className="timeline-item">
          <div className="timeline-year">2005</div>
          <div className="timeline-content">
            <h3>Modernização</h3>
            <p>Investimento em tecnologia e infraestrutura, trazendo inovação para o varejo local com sistemas modernos de gestão.</p>
          </div>
        </div>

        <div className="timeline-item">
          <div className="timeline-year">2015</div>
          <div className="timeline-content">
            <h3>Loja Online</h3>
            <p>Lançamento do e-commerce, conectando nossa tradição com a conveniência da era digital.</p>
          </div>
        </div>

        <div className="timeline-item">
          <div className="timeline-year">2024</div>
          <div className="timeline-content">
            <h3>Presente</h3>
            <p>Hoje somos referência em qualidade, preço justo e atendimento humanizado, sempre ao lado da comunidade.</p>
          </div>
        </div>
      </section>

      <section className="historia-valores">
        <h2>Nossos Valores</h2>
        <div className="valores-grid">
          <div className="valor-item">
            <div className="valor-icon">👨‍👩‍👧‍👦</div>
            <h3>Comunidade</h3>
            <p>Estamos aqui para servir nossa comunidade com dedicação e carinho.</p>
          </div>
          <div className="valor-item">
            <div className="valor-icon">🥗</div>
            <h3>Qualidade</h3>
            <p>Selecionamos os melhores produtos para sua mesa e sua família.</p>
          </div>
          <div className="valor-item">
            <div className="valor-icon">💰</div>
            <h3>Preço Justo</h3>
            <p>Qualidade que cabe no bolso, sempre com as melhores ofertas.</p>
          </div>
          <div className="valor-item">
            <div className="valor-icon">😊</div>
            <h3>Atendimento</h3>
            <p>Sorriso e proximidade em cada atendimento.</p>
          </div>
        </div>
      </section>

      <section className="historia-missao">
        <div className="missao-content">
          <h2>Nossa Missão</h2>
          <p>"Levar qualidade, conveniência e preço justo para todas as famílias da nossa comunidade, com o carinho de quem faz parte dela."</p>
        </div>
      </section>
    </div>
  );
}

export default NossaHistoria;

