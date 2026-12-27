import {
  ArrowDownRight, ArrowUpRight, Bot, CalendarCheck2, CheckCircle2,
  Code2, GitBranch, MessageCircle, Network, Sparkles, Workflow, FlaskConical,
} from "lucide-react";
import Image from "next/image";

const pillars = [
  { icon: Code2, title: "Software útil", text: "Ferramentas simples, bem estruturadas e pensadas para resolver problemas reais." },
  { icon: Bot, title: "IA aplicada", text: "Inteligência artificial com propósito: apoiar pessoas, decisões e rotinas de trabalho." },
  { icon: Workflow, title: "Automação de processos", text: "Menos tarefas repetitivas, mais clareza e tempo para o que gera resultado." },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Ir para o início">RL<span>.</span></a>
        <nav aria-label="Navegação principal">
          <a href="#sobre">Sobre</a><a href="#projetos">Projetos</a>
          <a href="https://blog.robsonlopes.tec.br" target="_blank" rel="noreferrer">Blog</a>
          <a href="#contato">Contato</a>
        </nav>
        <a
          className="header-cta"
          href="https://wa.me/5511953424035?text=Ol%C3%A1%2C%20Robson!%20Encontrei%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar."
          target="_blank"
          rel="noreferrer"
        >
          Vamos conversar <ArrowUpRight size={16} />
        </a>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> Tecnologia aplicada · processos · automação</div>
          <h1>Tecnologia para tornar processos mais <em>claros</em> e eficientes.</h1>
          <p className="hero-text">
            Sou Robson Lopes, estudante de Engenharia de Software. Quero conhecer o trabalho de pessoas de várias profissões e desenvolver soluções para os problemas que elas encontram nas empresas.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#projetos">Ver projetos <ArrowDownRight size={18} /></a>
            <a className="button ghost" href="https://blog.robsonlopes.tec.br" target="_blank" rel="noreferrer">Ler o blog</a>
          </div>
          <div className="hero-proof"><span>Sistemas úteis</span><span>Processos claros</span><span>Automação</span></div>
        </div>
        <div className="portrait-wrap">
          <div className="portrait-frame">
            <Image
              src="/images/robson-lopes.webp"
              alt="Robson Lopes"
              fill
              priority
              sizes="(max-width: 900px) 86vw, 440px"
            />
          </div>
          <div className="portrait-card">
            <Sparkles size={17} />
            <div><strong>Começo por problemas reais.</strong><span>Depois, transformo o aprendizado em solução.</span></div>
          </div>
        </div>
      </section>

      <section className="manifesto" id="sobre">
        <div className="section-number">01 / SOBRE</div>
        <div className="manifesto-copy">
          <p className="lead">
            Troquei Ciências Contábeis por Engenharia de Software porque sempre gostei mais do mundo digital.
          </p>
          <div className="two-columns">
            <p>Minha experiência com contabilidade, operações e logística é meu ponto de partida. Foi nessas rotinas que aprendi a perceber quando uma informação se perde ou alguém precisa fazer o mesmo trabalho duas vezes.</p>
            <p>O que mais me atrai na tecnologia é poder aprender com outras profissões. Aqui compartilho o que estou estudando, os projetos que testo e as decisões que tomo pelo caminho.</p>
          </div>
        </div>
      </section>

      <section className="pillars-section">
        <div className="section-intro"><span>Como eu trabalho</span><h2>De um problema real a uma solução que funciona no dia a dia.</h2></div>
        <div className="pillars-grid">
          {pillars.map(({ icon: Icon, title, text }, index) => (
            <article className="pillar" key={title}>
              <div className="pillar-top"><Icon size={23} /><span>0{index + 1}</span></div>
              <h3>{title}</h3><p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="projects" id="projetos">
        <div className="section-number">02 / PROJETOS</div>
        <section className="bench" aria-labelledby="bench-title">
          <h2 id="bench-title">Em laboratório</h2>
          <div>
            <a href="https://blog.robsonlopes.tec.br/artigos/estudio-robson/">
              <small>VÍDEO · EM TESTE</small>
              <h3>Estúdio Robson</h3>
              <p>Um corte pode parecer perfeito na tela e soar estranho no fone. Estou usando meus Reels para testar cortes, legendas e edição com IA.</p>
              <strong>Ver os bastidores <ArrowUpRight size={16} /></strong>
            </a>
            <a href="https://blog.robsonlopes.tec.br/artigos/robson-access/">
              <small>ESP32 · PLANEJAMENTO</small>
              <h3>Robson Access</h3>
              <p>O que um portão deve fazer se a câmera falhar? Estou desenhando o primeiro teste de controle de acesso com uma luz no lugar da fechadura.</p>
              <strong>Ler o plano de testes <ArrowUpRight size={16} /></strong>
            </a>
          </div>
        </section>
        <article className="project-lab">
          <div>
            <div className="project-label"><span>DIÁRIO DE TREINOS</span><span>GUARATUBA · PR</span></div>
            <h3>Ritmo</h3>
            <p>Comecei alternando um minuto de corrida com dois de caminhada. Hoje já consigo correr 15 minutos seguidos. No Ritmo, organizo os registros do relógio e do celular para acompanhar essa evolução ao longo das semanas.</p>
            <div className="tech-row"><span>Arquivos FIT</span><span>Strava</span><span>Visualização de dados</span></div>
          </div>
          <a className="project-link" href="https://ritmo.robsonlopes.tec.br/">Abrir diário <ArrowUpRight size={16} /></a>
        </article>
        <article className="project-lab">
          <div>
            <div className="project-label"><span>PRIMEIRA VERSÃO · EM VALIDAÇÃO</span><span>FERRAMENTA WEB</span></div>
            <h3>Treino em Card</h3>
            <p>Uma ferramenta que nasceu da minha rotina de corrida e caminhada. Personalize os dados e a foto do treino, acompanhe a prévia e gere um card vertical para os Stories. A primeira versão está recebendo ajustes a partir dos testes no celular.</p>
            <div className="tech-row"><span>JavaScript</span><span>Canvas</span><span>Experiência mobile</span></div>
          </div>
          <a className="project-link" href="/treino/">Criar meu card <ArrowUpRight size={16} /></a>
        </article>
        <article className="project-lab">
          <div>
            <div className="project-label"><span>AUTOMAÇÃO DE ATENDIMENTO</span></div>
            <h3>Uma resposta por conversa</h3>
            <p>Minha caixa de suporte enviava a mesma confirmação a cada mensagem. Com Zoho Mail e Make, passei a identificar conversas novas e a preparar rascunhos com IA para revisão.</p>
          </div>
          <a className="project-link" href="mailto:suporte@robsonlopes.tec.br?subject=Automação%20de%20atendimento">Falar sobre o projeto <ArrowUpRight size={16} /></a>
        </article>
        <div className="project-featured">
          <div className="project-copy">
            <div className="project-label"><span>MVP FUNCIONAL · EM VALIDAÇÃO</span><span>PROJETO 01</span></div>
            <h2>Assistente de agenda</h2>
            <p>Uma ferramenta para consultar horários, criar compromissos e organizar a agenda por conversa. O piloto já funciona com Telegram e Google Calendar.</p>
            <ul>
              <li><CheckCircle2 size={17} /> Integração ativa com Telegram</li>
              <li><CheckCircle2 size={17} /> Consulta e criação de eventos no Google Calendar</li>
              <li><CheckCircle2 size={17} /> Uso controlado para validar a experiência</li>
            </ul>
            <div className="tech-row">
              <span>Python</span>
              <span>FastAPI</span>
              <span>Telegram</span>
              <span>Google Calendar API</span>
            </div>

            <a
              className="project-link"
              href="/projetos/assistente-agenda/"
            >
              Ver estudo de caso
              <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="project-visual" aria-label="Representação visual do assistente de agenda">
            <div className="calendar-card">
              <div className="calendar-head"><div><CalendarCheck2 size={19} /><strong>Agenda da equipe</strong></div><span>Hoje</span></div>
              <div className="meeting active"><time>09:00</time><div><strong>Alinhamento diário</strong><span>Equipe</span></div></div>
              <div className="meeting"><time>11:30</time><div><strong>Revisão de processo</strong><span>30 minutos</span></div></div>
              <div className="meeting"><time>15:00</time><div><strong>Horário disponível</strong><span>Livre para agendamento</span></div></div>
            </div>
            <div className="chat-bubble"><MessageCircle size={18} /><p>“Agende uma reunião com o time amanhã às 15h.”</p></div>
          </div>
        </div>
        <article className="project-lab">
          <div>
            <div className="project-label"><span>TELEGRAM + MAKE · DESENVOLVIMENTO PAUSADO</span><span>PROJETO 02</span></div>
            <h3>Assistente do Robson</h3>
            <p>Um bot de atendimento com menu no Telegram e automações na nuvem. Testei menus, botões e respostas para apresentar meus projetos e orientar visitantes.</p>
            <div className="tech-row"><span>Telegram</span><span>Make</span><span>Webhooks</span><span>Automação</span></div>
          </div>
          <a className="project-link" href="/projetos/assistente-do-robson/">Conhecer o projeto <ArrowUpRight size={16}/></a>
        </article>
        <article className="project-lab">
          <div>
            <div className="project-label"><span>OpenCode 2 · PYTHON · TESTES</span><span>PROJETO 03</span></div>
            <h3>Laboratório de LLMs</h3>
            <p>Três modelos gratuitos receberam a mesma tarefa em sessões isoladas. No benchmark de Python, DeepSeek e Nemotron chegaram a 100/100; o GLM marcou 96/100. Registro método, limites e aprendizados.</p>
            <div className="tech-row"><span>OpenCode</span><span>Python</span><span>Testes automatizados</span></div>
          </div>
          <a className="project-link" href="/projetos/laboratorio-llms/">Ver benchmark <FlaskConical size={16}/></a>
        </article>
        <article className="project-lab">
          <div>
            <div className="project-label"><span>LABORATÓRIO DE CONTEÚDO · EM DESENVOLVIMENTO</span><span>PROJETO 04</span></div>
            <h3>Robson Crypto Lab</h3>
            <p>Um espaço para estudar Bitcoin, cripto, trading e tecnologia na prática. Registro testes de estratégias, análises de dados e aprendizados sobre o mercado com transparência, sem promessas de lucro.</p>
          </div>
          <a className="project-link" href="https://www.youtube.com/@RobsonCryptoLab" target="_blank" rel="noopener noreferrer">
            Conhecer o canal <ArrowUpRight size={16} />
          </a>
        </article>
      </section>

      <section className="contact" id="contato">
        <div><span className="section-number">03 / CONTATO</span><h2>Tem um processo que pode ser mais simples?</h2></div>
        <div className="contact-copy">
          <p>Vamos conversar sobre processos, automação, software e soluções que tragam mais clareza para o trabalho.</p>
          <div className="contact-links" aria-label="Canais de contato">
            <a
              className="contact-primary"
              href="https://wa.me/5511953424035?text=Ol%C3%A1%2C%20Robson!%20Encontrei%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar."
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={19} /> Conversar pelo WhatsApp <ArrowUpRight size={16} />
            </a>
            <a href="mailto:suporte@robsonlopes.tec.br">suporte@robsonlopes.tec.br <ArrowUpRight size={14} /></a>
            <a href="https://www.linkedin.com/in/jefferson-robson-a0466b265/" target="_blank" rel="noreferrer">
              <Network size={18} /> LinkedIn <ArrowUpRight size={14} />
            </a>
            <a href="https://www.instagram.com/jefferson.robson/">Instagram <ArrowUpRight size={14} /></a>
            <a href="https://github.com/Jefferson-Robson" target="_blank" rel="noreferrer">
              <GitBranch size={18} /> GitHub <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </section>

      <footer>
        <a className="brand" href="#inicio">RL<span>.</span></a>
        <p>Tecnologia aplicada, processos e automação.</p>
        <span>© 2026 Robson Lopes</span>
      </footer>
    </main>
  );
}
