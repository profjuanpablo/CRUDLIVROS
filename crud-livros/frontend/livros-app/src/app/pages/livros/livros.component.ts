import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { LivroService } from '../../services/livro.service';

import { Livro } from '../../models/livro';

@Component({
  selector: 'app-livros',

  standalone: true,

  imports: [CommonModule, FormsModule],

  templateUrl: './livros.component.html',

  styleUrl: './livros.component.css'
})

export class LivrosComponent implements OnInit {

  livros: Livro[] = [];

  livro: Livro = {
    id: 0,
    titulo: '',
    autor: '',
    preco: 0
  };

  editando = false;

  constructor(private service: LivroService)
  {

  }

  ngOnInit(): void {

    this.carregarLivros();
  }

  carregarLivros()
  {
    this.service.listar().subscribe({

      next: (dados) =>
      {
        this.livros = dados;
      },

      error: (erro) =>
      {
        console.log(erro);
      }
    });
  }

  salvar()
  {
    // EDITAR
    if(this.editando)
    {
      this.service.atualizar(this.livro.id, this.livro)
      .subscribe({

        next: () =>
        {
          alert('Livro atualizado');

          this.cancelar();

          this.carregarLivros();
        },

        error: (erro) =>
        {
          console.log(erro);
        }
      });
    }

    // CADASTRAR
    else
    {
      this.service.adicionar(this.livro)
      .subscribe({

        next: () =>
        {
          alert('Livro cadastrado');

          this.livro = {
            id: 0,
            titulo: '',
            autor: '',
            preco: 0
          };

          this.carregarLivros();
        },

        error: (erro) =>
        {
          console.log(erro);
        }
      });
    }
  }

  editar(livro: Livro)
  {
    this.editando = true;

    this.livro = {...livro};
  }

  excluir(id: number)
  {
    this.service.remover(id)
    .subscribe({

      next: () =>
      {
        alert('Livro removido');

        this.carregarLivros();
      },

      error: (erro) =>
      {
        console.log(erro);
      }
    });
  }

  cancelar()
  {
    this.editando = false;

    this.livro = {
      id: 0,
      titulo: '',
      autor: '',
      preco: 0
    };
  }
}
