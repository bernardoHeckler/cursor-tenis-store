import { useEffect, useState } from 'react'
import { COMPANY_YEAR, CURRENT_YEAR } from '../constants'
import './Sobre.css'

interface SobreSection {
  title: string
  content: string | string[]
}

function Sobre() {
  const [sections, setSections] = useState<SobreSection[]>([])

  useEffect(() => {
    const sobreSections: SobreSection[] = [
      {
        title: 'Nossa História',
        content: `Fundada em ${COMPANY_YEAR}, nossa empresa nasceu com a missão de transformar o mercado através de soluções inovadoras. Ao longo dos anos, crescemos e evoluímos, sempre mantendo nosso compromisso com a excelência e a satisfação dos clientes. Com ${CURRENT_YEAR - COMPANY_YEAR} anos de experiência, consolidamos nossa posição como referência em qualidade e inovação.`
      },
      {
        title: 'Nossa Missão',
        content: 'Oferecer produtos e serviços de alta qualidade que superem as expectativas dos nossos clientes, contribuindo para o crescimento e sucesso dos nossos parceiros. Buscamos constantemente a excelência em tudo que fazemos.'
      },
      {
        title: 'Nossa Visão',
        content: 'Ser reconhecida como a empresa líder em soluções inovadoras, mantendo sempre o foco na qualidade, sustentabilidade e satisfação dos clientes.'
      },
      {
        title: 'Nossos Valores',
        content: [
          'Integridade em todas as nossas ações',
          'Inovação constante',
          'Compromisso com a qualidade',
          'Respeito e transparência',
          'Sustentabilidade',
          'Trabalho em equipe',
          'Foco no cliente'
        ]
      },
      {
        title: 'Nossa Equipe',
        content: 'Contamos com profissionais altamente qualificados e apaixonados pelo que fazem. Nossa equipe multidisciplinar trabalha em conjunto para entregar os melhores resultados, sempre com foco na excelência e na satisfação dos clientes.'
      }
    ]
    setSections(sobreSections)
  }, [])

  return (
    <div className="page sobre-page">
      <div className="sobre-header">
        <h1>Sobre a Empresa</h1>
        <p className="sobre-subtitle">
          Conheça mais sobre nossa história, missão e valores
        </p>
      </div>

      <div className="sobre-content">
        {sections.map((section, index) => (
          <section
            key={section.title}
            className="sobre-section"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <h2>{section.title}</h2>
            {Array.isArray(section.content) ? (
              <ul className="valores-list">
                {section.content.map((item, itemIndex) => (
                  <li key={itemIndex}>{item}</li>
                ))}
              </ul>
            ) : (
              <p>{section.content}</p>
            )}
          </section>
        ))}
      </div>

      <div className="stats-section">
        <div className="stat-item">
          <div className="stat-number">{CURRENT_YEAR - COMPANY_YEAR}+</div>
          <div className="stat-label">Anos de Experiência</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">1000+</div>
          <div className="stat-label">Clientes Satisfeitos</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">50+</div>
          <div className="stat-label">Projetos Entregues</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">24/7</div>
          <div className="stat-label">Suporte Disponível</div>
        </div>
      </div>
    </div>
  )
}

export default Sobre
