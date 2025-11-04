import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap'
import { contatoSchema, ContatoFormData } from '../validations/contatoSchema'
import { contatoService } from '../services/contatoService'
import { COMPANY_INFO } from '../constants'
import { useState } from 'react'
import './Contato.css'

function Contato() {
  const [submitStatus, setSubmitStatus] = useState<{
    success: boolean
    message: string
  } | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<ContatoFormData>({
    resolver: yupResolver(contatoSchema)
  })

  const onSubmit = async (data: ContatoFormData) => {
    try {
      const result = await contatoService.enviarMensagem(data)
      setSubmitStatus(result)
      
      if (result.success) {
        reset()
        setTimeout(() => {
          setSubmitStatus(null)
        }, 5000)
      }
    } catch (error) {
      setSubmitStatus({
        success: false,
        message: 'Erro ao enviar mensagem. Por favor, tente novamente.'
      })
    }
  }

  return (
    <Container className="page contato-page">
      <Row className="justify-content-center">
        <Col md={10} lg={8}>
          <div className="contato-header">
            <h1>Entre em Contato</h1>
            <p className="contato-intro">
              Estamos aqui para ajudar! Preencha o formulário abaixo e entraremos em contato o mais breve possível.
            </p>
          </div>

          {submitStatus && (
            <Alert
              variant={submitStatus.success ? 'success' : 'danger'}
              className="mb-4"
              dismissible
              onClose={() => setSubmitStatus(null)}
            >
              {submitStatus.message}
            </Alert>
          )}

          <Form onSubmit={handleSubmit(onSubmit)} className="contato-form">
            <Row>
              <Col md={12}>
                <Form.Group className="mb-3">
                  <Form.Label>Nome Completo *</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Seu nome completo"
                    {...register('nome')}
                    isInvalid={!!errors.nome}
                    disabled={isSubmitting}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.nome?.message}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>E-mail *</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="seu@email.com"
                    {...register('email')}
                    isInvalid={!!errors.email}
                    disabled={isSubmitting}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.email?.message}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Telefone</Form.Label>
                  <Form.Control
                    type="tel"
                    placeholder="(00) 00000-0000"
                    {...register('telefone')}
                    isInvalid={!!errors.telefone}
                    disabled={isSubmitting}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.telefone?.message}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={12}>
                <Form.Group className="mb-3">
                  <Form.Label>Assunto *</Form.Label>
                  <Form.Select
                    {...register('assunto')}
                    isInvalid={!!errors.assunto}
                    disabled={isSubmitting}
                  >
                    <option value="">Selecione um assunto</option>
                    <option value="orcamento">Orçamento</option>
                    <option value="suporte">Suporte Técnico</option>
                    <option value="parceria">Parceria</option>
                    <option value="outro">Outro</option>
                  </Form.Select>
                  <Form.Control.Feedback type="invalid">
                    {errors.assunto?.message}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={12}>
                <Form.Group className="mb-3">
                  <Form.Label>Mensagem *</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={6}
                    placeholder="Escreva sua mensagem aqui..."
                    {...register('mensagem')}
                    isInvalid={!!errors.mensagem}
                    disabled={isSubmitting}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.mensagem?.message}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>
            </Row>

            <div className="text-center">
              <Button
                variant="primary"
                type="submit"
                size="lg"
                className="submit-button"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
              </Button>
            </div>
          </Form>

          <div className="contato-info">
            <h2>Outras Formas de Contato</h2>
            <Row>
              <Col md={4}>
                <div className="info-item text-center">
                  <h3>E-mail</h3>
                  <p>{COMPANY_INFO.email}</p>
                </div>
              </Col>
              <Col md={4}>
                <div className="info-item text-center">
                  <h3>Telefone</h3>
                  <p>{COMPANY_INFO.phone}</p>
                </div>
              </Col>
              <Col md={4}>
                <div className="info-item text-center">
                  <h3>Endereço</h3>
                  <p>{COMPANY_INFO.address}</p>
                </div>
              </Col>
            </Row>
          </div>
        </Col>
      </Row>
    </Container>
  )
}

export default Contato
