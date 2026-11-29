const items = [
  {
    title:"A Hipótese do Amor - Ali Hazelwood",
    image:"A Hipótese do Amor.jfif",
    description:"Esse foi o primeiro livro da Ali Hazelwood que eu comprei e li!! Confesso que já estava querendo ler um livro dela havia meses e ver esse livro na minha estante com certeza foi gratificante. Lembro que eu surtei quando vi esse livro e, quando comecei a ler foi ainda pior. Eu finalmente pude entender o motivo das pessoas falarem que ela é uma ótima escritora! É um dos livro de enemies to lovers mais perfeito que já li! E para aqueles(as) que não gostam de livro que tem cenas hot... Não recomendo! KKKKKKKKKKK Mas é um livro perfeito, eu amo ele! SUPER RECOMENDO para quem vai ler Ali Hazelwood pela primeira vez, assim como eu. \n\n O livro conta a história de Olive Smith, uma estudante de doutorado que não acredita muito no amor. Para convencer sua melhor amiga de que está seguindo em frente, Olive acaba beijando Adam Carlsen, um professor conhecido por ser sério, arrogante e bastante temido na universidade. Os dois começam um relacionamento de mentira, mas, como acontece nos melhores romances, os sentimentos começam a ficar reais."
    
  },
  {
    title:"Uma Princesa em Tóquio - Emiko Jean",
    image:"aprincessintoquio.jfif",
    description:"Confesso que esse eu me identifico levemente... Caso você não tenha lido, um pouco mais pra baixo mostra um pouco sobre mim e eu sou descendente de japonês, nasci lá, mas moro no Brasil desde os 2, fazendo com que eu não saiba nada de japonês e enfim. Eu tinha pego o livro mais pela capa e título na época sem saber que eu iria gostar tanto dele e não foi só por me identificar mas porque o livro em si é ma-ra-vi-lho-so. É um romance perfeito, eu simplesmente não tenho palavras para esse livro. Mas eu recomendo demais, tanto que um amigo meu já leu ele comigo uma vez e amou. É até impressionante porque eu marco e escrevo nos meus livros e o tanto que eu marquei esse, é brincadeira, viu, porque pouco não foi KKKKKKKKKK"
  },
  {
    title:"seu texto aqui",
    image:"",
    description:"Escreva aqui o conteúdo exclusivo desta imagem."
  },
  {
    title:"seu texto aqui",
    image:"",
    description:"Escreva aqui o conteúdo exclusivo desta imagem."
  },
  {
    title:"seu texto aqui",
    image:"",
    description:"Escreva aqui o conteúdo exclusivo desta imagem."
  },
  {
    title:"seu texto aqui",
    image:"",
    description:"Escreva aqui o conteúdo exclusivo desta imagem."
  },
  {
    title:"seu texto aqui",
    image:"",
    description:"Escreva aqui o conteúdo exclusivo desta imagem."
  },
  {
    title:"seu texto aqui",
    image:"",
    description:"Escreva aqui o conteúdo exclusivo desta imagem."
  },
  {
    title:"seu texto aqui",
    image:"",
    description:"Escreva aqui o conteúdo exclusivo desta imagem."
  },
  {
    title:"seu texto aqui",
    image:"",
    description:"Escreva aqui o conteúdo exclusivo desta imagem."
  },
  {
    title:"seu texto aqui",
    image:"",
    description:"Escreva aqui o conteúdo exclusivo desta imagem."
  },
  {
    title:"seu texto aqui",
    image:"",
    description:"Escreva aqui o conteúdo exclusivo desta imagem."
  }
];

// ELEMENTOS DO SITE

const gallery = document.getElementById("gallery");
const searchInput = document.getElementById("searchInput");
const emptyMessage = document.getElementById("emptyMessage");

const searchResultsPanel = document.getElementById("searchResultsPanel");
const bookResults = document.getElementById("bookResults");
const apiMessage = document.getElementById("apiMessage");

const detailPanel = document.getElementById("detailPanel");
const detailTitle = document.getElementById("detailTitle");
const detailImage = document.getElementById("detailImage");
const detailPlaceholder = document.getElementById("detailPlaceholder");
const detailDescription = document.getElementById("detailDescription");
const closeDetail = document.getElementById("closeDetail");

let lastCard = null;
let searchTimeout;
let searchController = null;

// MINHA COLEÇÃO

function renderGallery(query = "") {
  gallery.innerHTML = "";

  const term = query.trim().toLocaleLowerCase("pt-BR");
  let count = 0;

  items.forEach((item, index) => {
    if (!item.title.toLocaleLowerCase("pt-BR").includes(term)) {
      return;
    }

    count++;

    const card = document.createElement("button");
    card.type = "button";
    card.className = "image-card";
    card.setAttribute("aria-label", `Abrir ${item.title}`);

    const frame = document.createElement("span");
    frame.className = "image-frame";

    if (item.image.trim()) {
      const img = document.createElement("img");
      img.src = item.image;
      img.alt = item.title;

      frame.appendChild(img);
      frame.classList.add("has-image");
    }

    const caption = document.createElement("span");
    caption.className = "caption";
    caption.textContent = item.title;

    card.append(frame, caption);

    card.addEventListener("click", () => {
      openDetails(index, card);
    });

    gallery.appendChild(card);
  });

  emptyMessage.style.display = count ? "none" : "block";
}

// PESQUISA EXTERNA: GOOGLE BOOKS API

async function searchBooks(query) {
  if (!query.trim()) {
    searchResultsPanel.hidden = true;
    return;
  }

  searchResultsPanel.hidden = false;
  bookResults.innerHTML = "";
  apiMessage.textContent = "Procurando livros... ♡";

  if (searchController) {
    searchController.abort();
  }

  searchController = new AbortController();

  try {
    const url =
      `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&maxResults=12&langRestrict=pt`;

    const response = await fetch(url, {
      signal: searchController.signal
    });

    if (!response.ok) {
      throw new Error("Erro na pesquisa");
    }

    const data = await response.json();

    bookResults.innerHTML = "";

    if (!data.items || data.items.length === 0) {
      apiMessage.textContent =
        "Nenhum livro encontrado. Tente outra pesquisa ♡";
      return;
    }

    apiMessage.textContent = "";

    data.items.forEach(book => {
      const info = book.volumeInfo;

      const card = document.createElement("button");
      card.className = "book-result";
      card.type = "button";

      const cover = document.createElement("img");

      const imageUrl = info.imageLinks?.thumbnail;

      if (imageUrl) {
        cover.src = imageUrl.replace("http:", "https:");
        cover.alt = `Capa de ${info.title || "livro"}`;
      } else {
        cover.alt = "Capa não disponível";
        cover.style.display = "none";
      }

      const title = document.createElement("strong");
      title.textContent = info.title || "Sem título";

      const author = document.createElement("small");

      author.textContent = info.authors
        ? info.authors.join(", ")
        : "Autor desconhecido";

      card.append(cover, title, author);

      card.addEventListener("click", () => {
        openExternalBook(info);
      });

      bookResults.appendChild(card);
    });

  } catch (error) {
    if (error.name === "AbortError") return;

    apiMessage.textContent =
      "Não foi possível pesquisar agora. Tente novamente mais tarde.";
  }
}

// ABRIR LIVRO ENCONTRADO

function openExternalBook(info) {
  lastCard = null;

  detailTitle.textContent = info.title || "Sem título";

  const author = info.authors
    ? "Autor(es): " + info.authors.join(", ") + "\n\n"
    : "";

  const description = info.description ||
    "Sinopse não disponível.";

  const published = info.publishedDate
    ? "\n\nPublicado em: " + info.publishedDate
    : "";

  detailDescription.textContent =
    author + description + published;

  const imageUrl = info.imageLinks?.thumbnail;

  if (imageUrl) {
    detailImage.src = imageUrl.replace("http:", "https:");
    detailImage.alt = info.title || "Capa do livro";
    detailImage.classList.add("visible");
    detailPlaceholder.hidden = true;
  } else {
    detailImage.removeAttribute("src");
    detailImage.classList.remove("visible");
    detailPlaceholder.hidden = false;
  }

  detailPanel.hidden = false;
}

// ABRIR LIVRO DA SUA COLEÇÃO

function openDetails(index, card) {
  const item = items[index];

  lastCard = card;

  detailTitle.textContent = item.title;
  detailDescription.textContent = item.description;

  if (item.image.trim()) {
    detailImage.src = item.image;
    detailImage.alt = item.title;
    detailImage.classList.add("visible");
    detailPlaceholder.hidden = true;
  } else {
    detailImage.removeAttribute("src");
    detailImage.classList.remove("visible");
    detailPlaceholder.hidden = false;
  }

  detailPanel.hidden = false;
}

// FECHAR DETALHES

function hideDetails() {
  detailPanel.hidden = true;

  if (lastCard && lastCard.isConnected) {
    lastCard.focus({preventScroll:true});
  }
}

// PESQUISA COM ESPERA DE 600MS

searchInput.addEventListener("input", event => {
  const query = event.target.value;

  renderGallery(query);

  clearTimeout(searchTimeout);

  if (!query.trim()) {
    if (searchController) {
      searchController.abort();
    }

    searchResultsPanel.hidden = true;
    bookResults.innerHTML = "";
    apiMessage.textContent = "";
    return;
  }

  searchTimeout = setTimeout(() => {
    searchBooks(query);
  }, 600);
});

// BOTÃO FECHAR

closeDetail.addEventListener("click", hideDetails);

// AJUSTAR ALTURA DO BLOCO AZUL

function matchBluePanelToGallery() {
  if (window.matchMedia("(max-width:760px)").matches) return;

  const galleryHeight =
    document.getElementById("galleryPanel").offsetHeight;

  const searchHeight =
    document.querySelector(".search-box").offsetHeight;

  const sidebarGap = 14;

  const blueHeight =
    galleryHeight - searchHeight - sidebarGap;

  document.querySelector(".sidebar-space").style.height =
    Math.max(0, blueHeight) + "px";
}

// INICIALIZAÇÃO

renderGallery();
matchBluePanelToGallery();

window.addEventListener("resize", matchBluePanelToGallery);

if ("ResizeObserver" in window) {
  new ResizeObserver(matchBluePanelToGallery).observe(
    document.getElementById("galleryPanel")
  );
}
