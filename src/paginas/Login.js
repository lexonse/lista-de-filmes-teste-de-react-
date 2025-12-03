import { useState } from 'react';

function Login() {
  const [formData, setFormData] = useState({
    nome: '',
    sobrenome: '',
    email: '',
    senha: '',
    data: '',
    genero: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Dados do formulário:', formData);
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '40px 20px' }}>
      <div style={{ border: '1px solid #ccc', padding: '30px', borderRadius: '8px', width: '100%', maxWidth: '400px' }}>
        <h1>Login</h1>
        <form onSubmit={handleSubmit}>
          <label htmlFor="campo_nome">Seu nome:</label>
          <input 
            id="campo_nome" 
            type="text" 
            placeholder="Digite seu nome"
            name="nome"
            value={formData.nome}
            onChange={handleChange}
            required 
            style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
          />

          <label htmlFor="campo_sobrenome">Seu sobrenome:</label>
          <input 
            id="campo_sobrenome" 
            type="text" 
            placeholder="Digite seu sobrenome"
            name="sobrenome"
            value={formData.sobrenome}
            onChange={handleChange}
            required 
            style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
          />

          <label htmlFor="campo_email">Seu email:</label>
          <input 
            id="campo_email" 
            type="email" 
            placeholder="Digite seu email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required 
            style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
          />

          <label htmlFor="campo_senha">Sua senha:</label>
          <input 
            id="campo_senha" 
            type="password" 
            placeholder="Digite sua senha"
            name="senha"
            value={formData.senha}
            onChange={handleChange}
            required 
            style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
          />

          <label htmlFor="campo_data">Sua data de aniversário:</label>
          <input 
            id="campo_data" 
            type="date" 
            min="1900-01-01" 
            max="2025-08-27"
            name="data"
            value={formData.data}
            onChange={handleChange}
            required 
            style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
          />

          <label>Seu gênero:</label><br/>
          <input 
            type="radio" 
            name="genero" 
            id="masculino" 
            value="masculino"
            checked={formData.genero === 'masculino'}
            onChange={handleChange}
          />
          <label htmlFor="masculino" style={{ marginLeft: '5px' }}>Masculino</label><br/>

          <input 
            type="radio" 
            name="genero" 
            id="feminino" 
            value="feminino"
            checked={formData.genero === 'feminino'}
            onChange={handleChange}
          />
          <label htmlFor="feminino" style={{ marginLeft: '5px' }}>Feminino</label><br/>

          <input 
            type="radio" 
            name="genero" 
            id="outro" 
            value="outro"
            checked={formData.genero === 'outro'}
            onChange={handleChange}
          />
          <label htmlFor="outro" style={{ marginLeft: '5px' }}>Outro</label><br/><br/>

          <button type="submit" style={{ width: '100%', padding: '10px', background: '#333', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Enviar</button>
        </form>
      </div>
    </div>
  );
}

export default Login;
