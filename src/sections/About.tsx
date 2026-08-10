import { site, highlights } from '@/data/site';
import { Section } from '@/components/Section';
import { SectionTitle } from '@/components/SectionTitle';

export function About() {
  return (
    <Section id="sobre" labelledBy="sobre-titulo">
      <SectionTitle
        id="sobre-titulo"
        eyebrow="Sobre"
        title="Quem trabalha com máquina aprende a procurar a causa"
        description="Trabalho com manutenção elétrica industrial e estudo Engenharia de Software. Uso as duas rotinas na mesma direção: entender o processo, encontrar a origem do problema e resolver."
      />

      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-5 text-[0.98rem] leading-relaxed text-muted">
          <p>
            Sou estudante de Engenharia de Software na FIAP e técnico em eletroeletrônica pelo SENAI.
            No dia a dia atuo como eletricista industrial, em manutenção de equipamentos, painéis e
            sistemas de automação — ambiente em que uma falha mal diagnosticada para uma linha inteira.
          </p>
          <p>
            Estou direcionando essa base para o desenvolvimento back-end. Estudo Java e Spring Boot,
            construo automações em Node.js e trabalho com bancos de dados relacionais. O que me
            interessa é a camada onde o software encontra o processo: APIs, integração entre sistemas,
            coleta de dados de equipamento e IIoT.
          </p>
          <p>
            Ainda estou em formação e trato isso com clareza: entrego o que sei fazer, estudo o que
            falta e documento o caminho. A experiência industrial me deu método de diagnóstico,
            leitura de documentação técnica e responsabilidade em ambiente crítico — três coisas que
            uso todo dia escrevendo código.
          </p>
          <p className="border-l-2 border-accent pl-4 font-display text-[1.02rem] text-ink">
            {site.differentiator}
          </p>
        </div>

        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {highlights.map((item) => (
            <li key={item.label} className="panel flex items-baseline justify-between gap-4 px-4 py-3.5">
              <span className="font-mono text-[0.7rem] uppercase tracking-widest text-muted">
                {item.label}
              </span>
              <span className="text-right text-[0.9rem] text-ink">{item.value}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
