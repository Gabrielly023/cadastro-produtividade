class Restaurante {
    constructor(nome, endereco, tipo, avaliacao) {
        this.nome = nome;
        this.endereco = endereco;
        this.tipo = tipo;
        this.avaliacao = avaliacao;
        this.pratos = [];
    }

    adicionarPrato(prato) {
        this.pratos.push(prato);
    }

    removerPrato(nomePrato) {
        this.pratos = this.pratos.filter(prato => prato.nome !== nomePrato);
    }
}

class Prato {
    constructor(nome, preco, descricao, ingredientes) {
        this.nome = nome;
        this.preco = preco;
        this.descricao = descricao;
        this.ingredientes = ingredientes;
    }

    alterarPreco(novoPreco) {
        this.preco = novoPreco;
    }

    adicionarIngrediente(ingrediente) {
        this.ingredientes.push(ingrediente);
    }
}

class Artista {
    constructor(nome, genero, nacionalidade) {
        this.nome = nome;
        this.genero = genero;
        this.nacionalidade = nacionalidade;
        this.musicas = [];
    }

    adicionarMusica(musica) {
        this.musicas.push(musica);
    }

    removerMusica(tituloMusica) {
        this.musicas = this.musicas.filter(musica => musica.titulo !== tituloMusica);
    }

    listarMusicas() {
        return this.musicas.map(musica => musica.titulo);
    }
}

class Musica {
    constructor(titulo, duracao, anoLancamento, album) {
        this.titulo = titulo;
        this.duracao = duracao;
        this.anoLancamento = anoLancamento;
        this.album = album;
    }

    getDuracaoFormatada() {
        const minutos = Math.floor(this.duracao / 60);
        const segundos = this.duracao % 60;
        return `${minutos}:${segundos.toString().padStart(2, '0')}`;
    }
}