import * as yup from 'yup'

export interface ContatoFormData {
  nome: string
  email: string
  telefone: string
  assunto: string
  mensagem: string
}

export const contatoSchema = yup.object().shape({
  nome: yup
    .string()
    .required('Nome é obrigatório')
    .min(3, 'Nome deve ter pelo menos 3 caracteres')
    .max(100, 'Nome deve ter no máximo 100 caracteres'),
  
  email: yup
    .string()
    .required('E-mail é obrigatório')
    .email('E-mail inválido'),
  
  telefone: yup
    .string()
    .matches(
      /^[\d\s\(\)\-\+]+$/,
      'Telefone inválido'
    ),
  
  assunto: yup
    .string()
    .required('Assunto é obrigatório')
    .oneOf(['orcamento', 'suporte', 'parceria', 'outro'], 'Assunto inválido'),
  
  mensagem: yup
    .string()
    .required('Mensagem é obrigatória')
    .min(10, 'Mensagem deve ter pelo menos 10 caracteres')
    .max(500, 'Mensagem deve ter no máximo 500 caracteres')
})

