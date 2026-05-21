using Microsoft.AspNetCore.Mvc;

using ApiLivros.Models;

namespace ApiLivros.Controllers
{
    [ApiController]

    [Route("api/[controller]")]
    public class LivrosController : ControllerBase
    {
        // Banco fake em memória
        private static List<Livro> livros = new List<Livro>()
        {
            new Livro
            {
                Id = 1,
                Titulo = "Clean Code",
                Autor = "Robert Martin",
                Preco = 120
            },

            new Livro
            {
                Id = 2,
                Titulo = "ASP.NET Core",
                Autor = "Microsoft",
                Preco = 90
            }
        };

        // GET api/livros
        [HttpGet]
        public ActionResult<List<Livro>> Get()
        {
            return Ok(livros);
        }

        // GET api/livros/1
        [HttpGet("{id}")]
        public ActionResult<Livro> GetById(int id)
        {
            var livro = livros.FirstOrDefault(x => x.Id == id);

            if (livro == null)
            {
                return NotFound();
            }

            return Ok(livro);
        }

        // POST api/livros
        [HttpPost]
        public ActionResult Post(Livro livro)
        {
            livros.Add(livro);

            return Ok();
        }

        // PUT api/livros/1
        [HttpPut("{id}")]
        public ActionResult Put(int id, Livro livroAtualizado)
        {
            var livro = livros.FirstOrDefault(x => x.Id == id);

            if (livro == null)
            {
                return NotFound();
            }

            livro.Titulo = livroAtualizado.Titulo;
            livro.Autor = livroAtualizado.Autor;
            livro.Preco = livroAtualizado.Preco;

            return Ok();
        }

        // DELETE api/livros/1
        [HttpDelete("{id}")]
        public ActionResult Delete(int id)
        {
            var livro = livros.FirstOrDefault(x => x.Id == id);

            if (livro == null)
            {
                return NotFound();
            }

            livros.Remove(livro);

            return Ok();
        }
    }
}