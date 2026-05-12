import { createClient }
from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

const supabaseUrl = 'https://pewgacuyalpkxnyidjeh.supabase.co'

const supabaseKey = 'sb_publishable_WgQohB9Lj0MuFF5RngaMFA_ZKj-etjj'

const supabase = createClient(
  supabaseUrl,
  supabaseKey
)

const form = document.getElementById('formPaciente')

const mensagem = document.getElementById('mensagem')

form.addEventListener('submit', async (event) => {

  event.preventDefault()

  const nome =
    document.getElementById('nome').value

  const celular =
    document.getElementById('celular').value

  const email =
    document.getElementById('email').value

  const { error } = await supabase
    .from('pacientes')
    .insert([
      {
        nome: nome,
        celular: celular,
        email: email
      }
    ])

  if(error){

    mensagem.innerHTML =
      'Erro ao cadastrar.'

    mensagem.style.color = 'red'

    console.log(error)

  } else {

    mensagem.innerHTML =
      'Paciente cadastrado com sucesso!'

    mensagem.style.color = 'green'

    form.reset()
  }

})