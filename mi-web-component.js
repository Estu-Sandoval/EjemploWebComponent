class BasicCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  static get observedAttributes() {
    return ["titulo", "src_imagen", "descripcion"];
  }

  attributeChangedCallback(name, oldValue, newValue) {
    this.render();
  }

  connectedCallback() {
    this.render();
  }

  render() {
    const titulo = this.getAttribute("titulo") || "Título por Defecto";
    const srcImagen =
      this.getAttribute("src_imagen") ||
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbMqfClrQzRZXKeeRVbGtP85-yu2RnoEHCgPzzJALxTGPo4Je1ayh7aVTeAFc7W_oK-WA&usqp=CAU";
    const descripcion =
      this.getAttribute("descripcion") ||
      "Descripción por defecto de la tarjeta.";

    this.shadowRoot.innerHTML = `
      <style>
        .card {
          border: 1px solid #ccc;
          border-radius: 8px;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
          overflow: hidden;
          width: 300px;
          font-family: sans-serif;
          background-color: #fff;
        }
        .card-image {
          width: 100%;
          height: 200px;
          object-fit: cover;
        }
        .card-content {
          padding: 16px;
        }
        .card-title {
          margin: 0 0 8px;
          font-size: 1.5em;
          color: #333;
        }
        .card-description {
          margin: 0;
          font-size: 1em;
          color: #666;
        }
      </style>
      <div class="card">
        <img src="${srcImagen}" alt="${titulo}" class="card-image">
        <div class="card-content">
          <h2 class="card-title">${titulo}</h2>
          <p class="card-description">${descripcion}</p>
        </div>
      </div>
    `;
  }
}

customElements.define("basic-card", BasicCard);
