import styles from './Home.module.css';

function Home() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Bem-vindo à Lista de Filmes</h1>
      <div className={styles.cards}>
        <div className={styles.card}>
          <h3>📽️ Filmes</h3>
          <p>Navegue pela nossa coleção de filmes.</p>
        </div>
        <div className={styles.card}>
          <h3>👤 Sobre</h3>
          <p>Saiba mais sobre nosso projeto.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
