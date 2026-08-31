const buscarPokemon = async (query) => {
    const displayData = document.getElementById('pokedexDisplay');
    const displayVisual = document.getElementById('pokeVisualContenedor');
    
    displayData.innerHTML = '<p class="placeholder-text" style="color:#00f2fe;">LEYENDO Bio-Chip...</p>';
    displayVisual.innerHTML = '<p class="idle-text">CONECTANDO...</p>';
  
    try {
      const url = `https://pokeapi.co/api/v2/pokemon/${query.toLowerCase().trim()}`;
      const res = await fetch(url);
  
      if (!res.ok) throw new Error('CÓDIGO O NOMBRE INVÁLIDO.');
      const datos = await res.json();
      renderizarPokedex(datos);
    } catch (error) {
      mostrarError(error.message);
    }
  };
  
  const renderizarPokedex = (datos) => {
    const { name, id, sprites, stats, abilities } = datos;
  
    // 1. Imagen en la pantalla CRT
    const imagen = sprites.other['official-artwork'].front_default || sprites.front_default;
    const contenedorVisual = document.getElementById('pokeVisualContenedor');
    contenedorVisual.innerHTML = `<img src="${imagen}" alt="${name}">`;
  
    // 2. Habilidades
    const habilidades = abilities.map(a => a.ability.name).join(', ');
  
    // 3. Barras de Estadísticas
    const statsHtml = stats.slice(0, 4).map(s => {
      const porcentaje = Math.min((s.base_stat / 150) * 100, 100);
      return `
        <div class="stat-item">
          <span class="stat-label">${s.stat.name.replace('-', ' ')}</span>
          <div class="bar-outer">
            <div class="bar-inner" style="width: ${porcentaje}%"></div>
          </div>
          <span class="stat-num">${s.base_stat}</span>
        </div>
      `;
    }).join('');
  
    // 4. Inyección de HTML
    const contenedorData = document.getElementById('pokedexDisplay');
    contenedorData.innerHTML = `
      <div class="poke-title">
        <h2>${name}</h2>
        <span class="poke-id">#${String(id).padStart(3, '0')}</span>
      </div>
      
      <div class="details-block">
        <strong>HABILIDADES DETECTADAS:</strong>
        <span style="text-transform: capitalize;">${habilidades}</span>
      </div>
  
      <div class="stats-grid">
        ${statsHtml}
      </div>
    `;
  };
  
  const mostrarError = (msg) => {
    document.getElementById('pokedexDisplay').innerHTML = `<p style="color: #ff0055; font-weight: bold; text-align: center; margin-top: 40px;">${msg}</p>`;
    document.getElementById('pokeVisualContenedor').innerHTML = '<p class="idle-text" style="color:#ff0055;">ERROR DE ESCANEO</p>';
  };
  
  document.getElementById('btnBuscar').addEventListener('click', () => {
    const query = document.getElementById('pokemonInput').value;
    if (query) buscarPokemon(query);
  });
  
  document.getElementById('pokemonInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      const query = document.getElementById('pokemonInput').value;
      if (query) buscarPokemon(query);
    }
  });
  
  window.addEventListener('load', () => {
    buscarPokemon('lucario');
  });