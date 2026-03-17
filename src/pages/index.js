import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary')} style={{padding: '4rem 0'}}>
      <div className="container">
        <h1 className="hero__title">{siteConfig.title}</h1>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div>
          <Link
            className="button button--secondary button--lg"
            to="/docs/intro">
            Começar a ler a documentação
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title="Início"
      description={siteConfig.tagline}>
      <HomepageHeader />
      <main style={{padding: '2rem 0'}}>
        <div className="container">
          <div className="row">
            <div className="col col--4" style={{marginBottom: '1rem'}}>
              <h3>🤖 8 Agentes Especializados</h3>
              <p>De pesquisa a criação de conteúdo, de planejamento a QA — cada agente tem papel e ciclo próprios.</p>
            </div>
            <div className="col col--4" style={{marginBottom: '1rem'}}>
              <h3>🖥️ Mission Control</h3>
              <p>Dashboard centralizado para acompanhar toda a operação em tempo real.</p>
            </div>
            <div className="col col--4" style={{marginBottom: '1rem'}}>
              <h3>📋 Playbooks</h3>
              <p>Templates estruturados para cada tipo de conteúdo, garantindo qualidade consistente.</p>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
