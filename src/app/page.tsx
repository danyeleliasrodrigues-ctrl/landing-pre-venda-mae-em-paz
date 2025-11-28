import { Moon, Heart, Clock, AlertTriangle, CheckCircle, Star, Users, Shield, HelpCircle } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white text-gray-800">
      {/* Hero Section */}
      <section className="py-16 px-4 text-center bg-pink-100">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900">
            Você não está errando. Você só está exausta e sem um manual.
          </h1>
          <p className="text-lg md:text-xl mb-8 text-gray-700">
            O Mãe em Paz é o primeiro app brasileiro que te ajuda a entender seu bebê, sair do caos e voltar a ter controle no pós-parto — mesmo dormindo pouco.
          </p>
          <button className="bg-pink-600 hover:bg-pink-700 text-white font-semibold py-3 px-8 rounded-full text-lg transition-colors">
            Quero ser Mãe Fundadora
          </button>
          {/* Testemunho */}
          <div className="mt-8 bg-white p-4 rounded-lg shadow-md max-w-md mx-auto">
            <p className="italic">"Finalmente entendi meu bebê e recuperei minha paz. Obrigada, Mãe em Paz!"</p>
            <p className="text-sm mt-2 text-gray-600">- Maria, mãe de João (3 meses)</p>
          </div>
        </div>
      </section>

      {/* Identificação com a Dor */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">Você se sente assim?</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <li className="flex items-center"><CheckCircle className="text-red-500 mr-2" /> Bebê não dorme</li>
            <li className="flex items-center"><CheckCircle className="text-red-500 mr-2" /> Sensação constante de estar perdida</li>
            <li className="flex items-center"><CheckCircle className="text-red-500 mr-2" /> Culpa materna</li>
            <li className="flex items-center"><CheckCircle className="text-red-500 mr-2" /> Ansiedade</li>
            <li className="flex items-center"><CheckCircle className="text-red-500 mr-2" /> Exaustão extrema</li>
            <li className="flex items-center"><CheckCircle className="text-red-500 mr-2" /> Falta de rotina</li>
            <li className="flex items-center"><CheckCircle className="text-red-500 mr-2" /> Choro frequente</li>
            <li className="flex items-center"><CheckCircle className="text-red-500 mr-2" /> Sensação de que está fazendo tudo errado</li>
          </ul>
          <p className="text-lg text-center">
            Isso é mais comum do que você imagina no pós-parto. Você não está sozinha, e existe uma maneira de recuperar o controle e a paz emocional.
          </p>
        </div>
      </section>

      {/* O que é o Mãe em Paz */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">O que é o Mãe em Paz?</h2>
          <p className="text-lg mb-4">
            É um app brasileiro criado especialmente para mães no pós-parto. Ele te ajuda a entender os sinais do seu bebê, ter mais previsibilidade no dia a dia, reduzir a ansiedade, parar de se culpar e recuperar o controle emocional.
          </p>
          <p className="text-lg">
            Com ferramentas simples e acolhedoras, você volta a sentir paz mesmo nos momentos mais difíceis.
          </p>
        </div>
      </section>

      {/* O que o App Tem (MVP) */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">O que o app tem</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-start">
              <Moon className="text-blue-500 mr-4 mt-1" size={32} />
              <div>
                <h3 className="font-semibold mb-2">Registro de sono</h3>
                <p>Acompanhe o sono do seu bebê de forma simples.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Heart className="text-pink-500 mr-4 mt-1" size={32} />
              <div>
                <h3 className="font-semibold mb-2">Registro de mamadas</h3>
                <p>Registre as mamadas e mantenha o controle.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Clock className="text-green-500 mr-4 mt-1" size={32} />
              <div>
                <h3 className="font-semibold mb-2">Previsão da próxima janela de sono</h3>
                <p>Saiba quando seu bebê pode dormir novamente.</p>
              </div>
            </div>
            <div className="flex items-start">
              <AlertTriangle className="text-orange-500 mr-4 mt-1" size={32} />
              <div>
                <h3 className="font-semibold mb-2">Botão "O que pode estar acontecendo agora?"</h3>
                <p>Entenda possíveis razões para o choro ou comportamento.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Star className="text-yellow-500 mr-4 mt-1" size={32} />
              <div>
                <h3 className="font-semibold mb-2">Modo SOS emocional</h3>
                <p>Exercícios rápidos de 2 a 3 minutos para acalmar a mente.</p>
              </div>
            </div>
            <div className="flex items-start">
              <CheckCircle className="text-purple-500 mr-4 mt-1" size={32} />
              <div>
                <h3 className="font-semibold mb-2">Validação emocional diária</h3>
                <p>Mensagens diárias de apoio e validação.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Para Quem É */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">Para quem é o Mãe em Paz?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold mb-4 text-green-600">É para:</h3>
              <ul className="space-y-2">
                <li className="flex items-center"><Users className="text-green-500 mr-2" /> Mães de bebês de 0 a 12 meses</li>
                <li className="flex items-center"><Users className="text-green-500 mr-2" /> Mães de primeira viagem</li>
                <li className="flex items-center"><Users className="text-green-500 mr-2" /> Mães sem rede de apoio</li>
                <li className="flex items-center"><Users className="text-green-500 mr-2" /> Mães emocionalmente sobrecarregadas</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-red-600">Não é para:</h3>
              <ul className="space-y-2">
                <li className="flex items-center"><Shield className="text-red-500 mr-2" /> Quem busca o bebê perfeito</li>
                <li className="flex items-center"><Shield className="text-red-500 mr-2" /> Quem não quer registrar a rotina</li>
                <li className="flex items-center"><Shield className="text-red-500 mr-2" /> Quem não está no pós-parto</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Oferta de Fundação */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">Seja uma Mãe Fundadora</h2>
          <p className="text-lg mb-6">
            Esta é a primeira turma de fundadoras do Mãe em Paz. Ao se juntar agora, você garante acesso antecipado e benefícios exclusivos.
          </p>
          <div className="bg-pink-100 p-6 rounded-lg mb-8">
            <h3 className="font-semibold text-xl mb-4">Plano Fundadora inclui:</h3>
            <ul className="text-left space-y-2 mb-4">
              <li>• Acesso antecipado ao app</li>
              <li>• Todas as funções liberadas</li>
              <li>• Todas as atualizações futuras incluídas</li>
              <li>• Acesso vitalício ao plano base</li>
            </ul>
            <p className="text-2xl font-bold text-pink-600">R$39/mês vitalício</p>
            <p className="text-red-600 font-semibold mt-2">Vagas limitadas a 50 mães!</p>
          </div>
          <button className="bg-pink-600 hover:bg-pink-700 text-white font-semibold py-3 px-8 rounded-full text-lg transition-colors">
            Quero garantir minha vaga de fundadora
          </button>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">Perguntas Frequentes</h2>
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold flex items-center"><HelpCircle className="mr-2" /> O app já está pronto?</h3>
              <p>Estamos finalizando o desenvolvimento. As fundadoras terão acesso antecipado assim que estiver pronto.</p>
            </div>
            <div>
              <h3 className="font-semibold flex items-center"><HelpCircle className="mr-2" /> Isso substitui médico?</h3>
              <p>Não, o app não substitui acompanhamento médico. É uma ferramenta de apoio emocional e organizacional.</p>
            </div>
            <div>
              <h3 className="font-semibold flex items-center"><HelpCircle className="mr-2" /> Funciona para qualquer tipo de bebê?</h3>
              <p>Sim, é adequado para bebês de 0 a 12 meses, independente de serem amamentados, com fórmula ou com necessidades especiais.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Chamada Emocional Final */}
      <section className="py-16 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">Você merece paz no pós-parto</h2>
          <p className="text-lg mb-6">
            Seu bebê muda todo dia, e você não precisa passar por isso sozinha. Com o Mãe em Paz, você pode ter mais paz, mais controle e parar de se sentir culpada. Recupere sua tranquilidade emocional.
          </p>
          <button className="bg-pink-600 hover:bg-pink-700 text-white font-semibold py-3 px-8 rounded-full text-lg transition-colors">
            Quero ser Mãe Fundadora
          </button>
        </div>
      </section>
    </div>
  );
}