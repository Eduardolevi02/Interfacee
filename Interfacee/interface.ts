interface ILivro{
   titulo: String;
   ano: String;
   isbn: String;
   preco: number;
   autor: String;
   editora: String;
   estoque: number;


   exibirdetalhes(): void;
   aumentarestoque(quant: number): void;
   diminuirestoque(quant: number): void;


}


class Livro implements ILivro{
   titulo: String;
   ano: String;
   isbn: String;
   preco: number;
   autor: String;
   editora: String;
   estoque: number;


   exibirdetalhes(): void {
       console.log(`Detalhes do livro: ${this.titulo}`);
       console.log(`Ano: ${this.ano}`);
       console.log(`Isbn: ${this.isbn}`);
       console.log(`Preço: ${this.preco}`);
       console.log(`Autor: ${this.autor}`);
       console.log(`Editora: ${this.editora}`);
       console.log(`Estoque: ${this.estoque}`);
   }


   aumentarestoque(quant: number): void{
       this.estoque += quant;
   }


   diminuirestoque(quant: number): void {
       this.estoque -= quant;
   }


   constructor(titulo: String, ano: String, isbn: String, preco: number, autor: String, editora: String, estoque: number){
       this.titulo = titulo;
       this.ano = ano;
       this.isbn = isbn;
       this.preco = preco;
       this.autor = autor;
       this.editora = editora;
       this.estoque = estoque;
   }


}


class Ebook implements ILivro{
   titulo: String;
   ano: String;
   isbn: String;
   preco: number;
   autor: String;
   editora: String;
   estoque: number;
   tamanhoArq: number;


   exibirdetalhes(): void {
       console.log(`Detalhes do livro: ${this.titulo}`);
       console.log(`Ano: ${this.ano}`);
       console.log(`Isbn: ${this.isbn}`);
       console.log(`Preço: ${this.preco}`);
       console.log(`Autor: ${this.autor}`);
       console.log(`Editora: ${this.editora}`);
       console.log(`Estoque: ${this.estoque}`);
       console.log(`Tamanho do arquivo: ${this.tamanhoArq}`);
   }


   aumentarestoque(quant: number): void{
       this.estoque += quant;
   }


   diminuirestoque(quant: number): void {
       this.estoque -= quant;
   }


   constructor(titulo: String, ano: String, isbn: String, preco: number, autor: String, editora: String, estoque: number, tamanhoArq: number){
       this.titulo = titulo;
       this.ano = ano;
       this.isbn = isbn;
       this.preco = preco;
       this.autor = autor;
       this.editora = editora;
       this.estoque = estoque;
       this.tamanhoArq = tamanhoArq;
   }
}


class Gerenciar{
   private Livros: ILivro[] = [];

   adicionar(livro: ILivro): void {
        this.Livros.push(livro);
        console.log(`Livro "${livro.titulo}" adicionado ao acervo.`);
    }

    excluir(isbn: string): void {
        this.Livros = this.Livros.filter(l => l.isbn !== isbn);
        console.log(`Livro com ISBN ${isbn} removido do acervo.`);
    }

    vender(isbn: string, quantidade: number): void{
        const livro = this.Livros.find(l => l.isbn === isbn);
        if(livro){
            if(livro.estoque >= quantidade){
                livro.diminuirestoque(quantidade)
                console.log(`Venda realizada`)
            }else{
                console.log(`Estoque insuficiente`)
            }
        }else{
            console.log(`isbn não encontrado`)
        }
    }

    aumentarEstoque(isbn: string, quantidade: number): void {
        const livro = this.Livros.find(l => l.isbn === isbn);
        if (livro) {
            livro.aumentarestoque(quantidade);
            console.log(`Estoque de "${livro.titulo}" aumentado em ${quantidade}. Novo estoque: ${livro.estoque}`);
        } else {
            console.log(`ISBN ${isbn} não encontrado`);
        }
    }

    listarLivros(): void {
        console.log("\nCatálogo da Livraria: ");
        this.Livros.forEach(l => l.exibirdetalhes());
    }
}

const livraria = new Gerenciar();

const livro1 = new Livro("Dinossauro", "2008", "12345", 120.0, "Roberto", "dinos", 10);
const ebook1 = new Ebook("manga", "2015", "67890", 60.0, "louro", "redonda", 50, 5);
const ebook2 = new Ebook("Palmeiras", "1914", "22222", 800, "Abel Ferreira", "Crefisa", 50, 5);
const livro2 = new Ebook("Brasil", "1500", "55555", 9, "Lula", "PT", 13, 5);

livraria.adicionar(livro1);
livraria.adicionar(ebook1);
livraria.adicionar(ebook2);
livraria.adicionar(livro2);

livraria.listarLivros();

livraria.vender("12345", 2);
livraria.vender("67890", 5);
livraria.vender("22222", 5);
livraria.vender("55555", 10);

livraria.listarLivros();

livraria.excluir("12345");
livraria.aumentarEstoque("22222", 10);
livraria.listarLivros();
