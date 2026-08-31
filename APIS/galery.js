// Arreglo de 10 imágenes con descripciones únicas y variadas
const datosImagenes = [
    {
      url: "https://tse2.mm.bing.net/th/id/OIP.WdsacEhtHTvLaXtxi6GBqAHaFj?r=0&pid=Api&P=0&h=180",
      titulo: "Atardecer en la Montaña",
      descripcion: "Cimas rocosas bañadas por destellos púrpuras y anaranjados. La silueta de los pinos contrasta intensamente contra el horizonte al caer la tarde."
    },
    {
      url: "https://media.admagazine.com/photos/618a679faf428eae6e0b5b56/1:1/w_3024,h_3024,c_limit/64214.jpg",
      titulo: "Sendero Verde y Frondoso",
      descripcion: "Un pintoresco camino rodeado por un túnel natural de follaje fresco. La luz del mediodía se filtra entre las ramas creando matices de esmeralda."
    },
    {
      url: "https://i.pinimg.com/originals/8c/96/ef/8c96ef31867d5fb6f202fb497f6f1dfa.jpg",
      titulo: "Bosque Místico al Ocaso",
      descripcion: "Penumbra serena en el corazón del bosque. Los últimos rayos de luz atraviesan los altos troncos dejando destellos dorados sobre el musgo."
    },
    {
      url: "https://perderelrumbo.com/wp-content/uploads/2023/04/Atardeceres-del-Mundo-5.webp",
      titulo: "Atardecer Sobre el Horizonte",
      descripcion: "Panorama infinito donde el sol descendiente fusiona capas de amarillo cálido y carmesí, reflejándose suavemente en finas nubes altas."
    },
    {
      url: "https://3.bp.blogspot.com/-QomG9SOmzCM/Vw3sjF86u7I/AAAAAAAC_UI/vYVrZk46CD4xElCLtgE_r1CcUIpEN1NjACLcB/s1600/atardeceres%2Bde%2Bensue%25C3%25B1o%2Bfotos%2Bdel%2Batardecer%2Ben%2Bpaisajes%2Bcon%2Bmonta%25C3%25B1as.jpg",
      titulo: "Valles de Ensueño",
      descripcion: "Relieves montañosos envueltos en una atmósfera dorada. El contraste entre la sombra de los valles y los picos iluminados evoca paz absoluta."
    },
    {
      url: "https://es.bcdn.biz/Images/2016/8/31/3e4d62b2-221e-4d6c-8d23-7a05d936268a.jpg",
      titulo: "Cielo Dorado y Árboles",
      descripcion: "Un estallido de luz solar directa que abraza la copa de los árboles, llenando el ambiente con tonos miel, mística y un calor reconfortante."
    },
    {
      url: "https://i.pinimg.com/originals/93/20/a0/9320a01dbaa764c20c15447e7e03590c.jpg?nii=t",
      titulo: "Horizonte Púrpura",
      descripcion: "Gama cromática violeta y lavanda sobre una campiña tranquila. Una ligera bruma matutina cubre el suelo mientras despierta el día."
    },
    {
      url: "https://tse3.mm.bing.net/th/id/OIP.KySOzfwcev-jOXc5FQgungHaEo?r=0&pid=Api&P=0&h=180",
      titulo: "Lago y Montañas",
      descripcion: "Un espejo de agua cristalina que duplica con perfección geométrica la serenidad del cielo turquesa y la cordillera lejana."
    },
    {
      url: "https://i.pinimg.com/originals/d1/75/d9/d175d9512ea84276cbeffb208abf8c81.jpg",
      titulo: "Crepúsculo Estrellado",
      descripcion: "El momento exacto donde finaliza el crepúsculo. Los tonos azul noche se imponen en el firmamento dejando ver las primeras constelaciones."
    },
    {
      url: "https://3.bp.blogspot.com/-QomG9SOmzCM/Vw3sjF86u7I/AAAAAAAC_UI/vYVrZk46CD4xElCLtgE_r1CcUIpEN1NjACLcB/s1600/atardeceres%2Bde%2Bensue%25C3%25B1o%2Bfotos%2Bdel%2Batardecer%2Ben%2Bpaisajes%2Bcon%2Bmonta%25C3%25B1as.jpg",
      titulo: "Cordillera Crepuscular",
      descripcion: "Vista majestuosa de crestas rocosas bañadas por un tenue fulgor anaranjado, donde el relieve natural destaca con imponente presencia."
    }
  ];
  
  const obtenerImagenes = async () => {
    try {
      const respuesta = await fetch('https://jsonplaceholder.typicode.com/photos?_limit=10');
      
      if (!respuesta.ok) {
        throw new Error(`Error HTTP: ${respuesta.status}`);
      }
  
      const fotos = await respuesta.json();
      renderizarGaleria(fotos);
    } catch (error) {
      console.error('Error al cargar la galería:', error);
    }
  };
  
  const renderizarGaleria = (fotos) => {
    const contenedor = document.getElementById('galeria');
    contenedor.innerHTML = '';
  
    fotos.forEach((foto, index) => {
      const fila = document.createElement('div');
      fila.classList.add('fila-tarjeta');
      fila.dataset.index = index;
  
      const info = datosImagenes[index] || {
        url: foto.thumbnailUrl,
        titulo: `Fotografía #${index + 1}`,
        descripcion: foto.title
      };
  
      fila.innerHTML = `
        <div class="recuadro-imagen">
          <img src="${info.url}" alt="${info.titulo}">
        </div>
        <div class="recuadro-texto">
          <h3>${info.titulo}</h3>
          <p>${info.descripcion}</p>
        </div>
      `;
  
      fila.querySelector('.recuadro-imagen').addEventListener('click', () => {
        const todasLasFilas = document.querySelectorAll('.fila-tarjeta');
        
        todasLasFilas.forEach(f => f.classList.remove('seleccionada', 'pequena'));
  
        fila.classList.add('seleccionada');
  
        if (todasLasFilas[index - 1]) {
          todasLasFilas[index - 1].classList.add('pequena');
        }
        if (todasLasFilas[index + 1]) {
          todasLasFilas[index + 1].classList.add('pequena');
        }
      });
  
      contenedor.appendChild(fila);
    });
  };
  
  window.addEventListener('scroll', () => {
    const carita = document.getElementById('caritaFlotante');
    const scrollY = window.scrollY;
    carita.style.transform = `translateY(${scrollY * 0.15}px) rotate(${scrollY * 0.05}deg)`;
  });
  
  obtenerImagenes();