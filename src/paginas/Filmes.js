function Filmes() {
  const filmes = [
    { 
      titulo: 'Matrix', 
      ano: 1999, 
      genero: 'Ficção científica', 
      nota: 9.0,
      imagem: '/imagens/R.jpg'
    },
    { 
      titulo: 'Senhor dos Anéis', 
      ano: 2001, 
      genero: 'Fantasia', 
      nota: 9.5,
      imagem: '/imagens/20194741.webp'
    },
    { 
      titulo: 'Interestelar', 
      ano: 2014, 
      genero: 'Ficção científica', 
      nota: 8.8,
      imagem: '/imagens/OIP.webp'
    },
  ];

  return (
    <div>
      <h2>Lista de Filmes</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {filmes.map((filme, index) => (
          <div key={index} style={{ border: '1px solid #ccc', padding: '10px', borderRadius: '8px' }}>
            <img src={filme.imagem} alt={filme.titulo} style={{ width: '150px', height: '220px', objectFit: 'cover' }} />
            <h3>{filme.titulo}</h3>
            <p><strong>Ano:</strong> {filme.ano}</p>
            <p><strong>Gênero:</strong> {filme.genero}</p>
            <p><strong>Nota:</strong> {filme.nota}/10</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Filmes;
