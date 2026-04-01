# ProjetoGoTask

  ![Projeto GoTask](/public/thumbnail.png "Projeto GoTask")

  O projeto é um aplicativo responsivo de gerenciar tarefas baseado na metodologia Kanban onde apresentamos um quadro de sinalização que controla o fluxo de tarefas em 3 status: `a fazer`, `fazendo` e `concluído`.

  O design no projeto se encontra neste [link](https://www.figma.com/community/file/1514619920111470475) e é necessário ter uma conta na plataforma [Figma](https://www.figma.com/) para visualizar.

  ## Criando o projeto inicial

  Criamos o projeto com o comando `npx @angular/cli@19.2.9 new projeto-go-task --style=css --ssr=false`.

  Instalamos o Tailwind com o comando `npm i tailwindcss@4.1.4 @tailwindcss/postcss@4.1.4 postcss@8.5.3 --force` para as estilizações.
  Criamos o arquivo de configuração `.postcssrc.json` adicionando a propriedade plugin com o `tailwindcss/postcss`.
  Importamos o `tailwindcss` no arquivo styles.css global e testamos.

  Instalamos alguns componentes do Angular Material, focando apenas nas funcionalidadesd de drag and drop e dialog. Em vez de usar todos os componentes estilizados, optamos pelo Component Dev Kit (CDK), que nos permite importar componentes sem estilização, ideal para projetos com layouts únicos.

  Instalamos a versão `19.2.11` com o comando `npm i @angular/cdk@19.2.11` ou `ng add @angular/cdk`.

  Para a instalação completa do angular material, utilizamos o comando `ng add @angular/material` que envolve a instalação dos estilos, temas e todos os componentes. 
  
  Como estamos utilizando apenas o CDK, precisamos incluir estilos maanualmente e devemos fazer algumas configurações, no caso, fazer o import dos estilos predefinidos na folha de estilos global com `@import '@angular/cdk/overlay-prebuilt.css';`

  ```js
    import {CdkDialogContainer} from '@angular/cdk/dialog';
    import {CdkDrag} from '@angular/cdk/drag-drop';
  ```

  O Prettier é uma extensão para formatação de código, corrige aspectos como espaçamento e identação, a extensão dele foi instalado e habilitado no VS Code. E usamos o comando `npm i --save-dev prettier@3.1.0` e `npm i --save-dev eslint-plugin-prettier@5.0.1` para instalar bibliotecas adicionais para adaptar o Prettier às particularidades do Angular.

  ## Criando o layout dos componentes

  Componentes: criamos os componentes header, main-content, welcome-section, task-list-section, task-card, task-form-modal, task-comments-modal.

  Aplicação de fonte: Archivo do Google Fonts, usamos o @import da fonte e adicionamos no html da folha de estilo global.

  Adição dos ícones e a pasta Assets: usamos as imagens do arquivo zipado na pasta `public/images`, mas outra opção é a importação manual pelo Figma.

  Definição da largura máxima da aplicação: definimos a largura máxima de 1280 pixels para que o layout não quebre em telas grandes, como tvs. Além disso, centralizamos a div principal usando Tailwind com a classe `mx-auto` na folha de estilo do componente `app`.

  Criando o layout do componente de cabeçalho: estruturamos o header com logo e ícones, mantendo a responsividade, alinhamento e abordagem Mobile First.

  Definindo a sessão de conteúdo principal: limitamos a largura do main-content.

  Criando o layout da sessão de boas vindas: usamos os breakpoints do Tailwind para garantir resposividade, estruturamos duas divs principais, uma para o ícone e outra para o texto com o botão.

  Criando o layout das colunas de tarefas: desenvolvemos o layout das colunas de status para nossas tarefas `a fazer`, `fazendo` e `concluído`. Implementamos um scroll e removemos a barra de rolagem.

  Criando o layout do card das tarefas: incluímos o título, a descrição e os ícones de ação (excluir e editar).

  Criando o layout da mensagem de tarefas indisponíveis: inserimos uma nova div no componente de lista de tarefas, contendo um parágrafo e aplicamos as classes de estilização.

  Criando o layout do modal de criação e edição de tarefa: implementamos o modal, com o cabeçalho com ícone, campos para nome e descrição, e os botões para cancelar e criar a tarefa.
 
  Criando o layout do modal ded comentários da tarefa: dividimos a estrutura em 3 partes, o cabeçalho, a seção do meio com as informações da tarefa e a área dos comentários. Adicionamos um scroll para a área de comentários e definimos estilos e ocultamos a borda do último comentário e exibimos os outros, isso será modificado futuramente, de forma dinâmica.

  ## Definindo o fluxo de dados

  ### Visão Macro
    - AppComponent   
      - HeaderComponent
      - MainContentComponent
        - WelcomeSectionComponent
          - TaskFormModalComponent (create task)
        - TaskListSectionComponent
          - TaskCardComponent
            - TaskFormModalComponent (edit task)
            - TaskCommentsModalComponent (create and list comments)

  ### Definindo a estrutura do objeto da tarefa
    Como é a estrutura do objeto que representa a tarefa?
    Através da análise do layout, definimos algumas propriedades:
    Task
      id: string
      name: string
      description: string
      status: Status
      comments: Comment[]

    type Status = "to-do" | "doing" | "done"

    Comment
      id: string
      datetime: Date
      description: string
  
  ### Definindo a estrutura da lista de tarefas
    Como será o gerenciamento das tarefas? Elas estarão em uma única lista ou serão divididas em listas diferentes? Quais são os pontos positivos e negativos de cada opção?

    O gerenciamento de tarefas pode ser feito em 1 única lista ou em 3 listas (por status).

    Prós e contras de lista única: menos consumo de memória com 1 lista mas exige mais para fazer a manipulação de cada tarefa e teríamos que filtrar e renderizar essa lista 3 vezes.

    Prós e contras com as 3 lista: teria mais consumo de memória mas a quantidade de tarefas em cada lista diminuiria, facilitaria para encontrar a tarefa e renderizar essas tarefas.

    No caso, optamos por dispor em 3 listas, de acordo com o status. 

  ### Definido o local de gerenciamento das tarefas
  
  Qual componente ou serviço da aplicação será designado como a fonte única de verdade (lista/contexto) para as tarefas, servindo como referênia central para todas as consultas?

  Acoplamento e dificulta a manutenção e o serviço permite gerenciar listas de forma centralizada e acessível a todos os componentes. 
  
  Retornar cópias das listas evita mutações indesejadas.

  ### Definindo os métodos de gerenciamento das tarefas

  Revisamos as funcionalidades do nosso projeto, vamos criar, excluir, mover, editar e adicionar comentários às tarefas. Devemos manter a lógica centralizada no service, promovendo uma separação clara de responsabilidades entre o service e os componentes.

  createTask(name, description)
  removeTask(id, currentStatus)
  updateStatus(id, currentStatus, status)
  updateNameAndDescription(id, currentStatus, name, description)
  updateComments(id, currentStatus, newCommentList)

  ### Definindo o local de abertura dos modais
  
  Em qual local da aplicação estará a implementação da lógica de abertura dos modais?
  
  Faremos isso de forma centralizada, utilizando um service para gerenciar essa lógica, em vez de deixá-la espalhada pelos componentes. Isso facilita a manutenção e evita duplicação de código.

```
  appComponent 
    -> HeaderComponent
    -> MainComponent
      -> WelcomeSectionComponent
        - TaskService (create task)
        - ModalControllerService (open modal)
          -> TaskFormModalComponent
          -> TaskCommentsModalComponent
      -> TaskListSectionComponent
          - TaskService (change task status)
        -> TaskCardComponent
          - TaskService (edit and remove task)
          - ModalControllerService (open modal)
```
          
  ## Criando a lógica dos componentes

  ### Criando o service para abertura dos modais

  Criamos um serviço chamado ModalControllerService para abrir o modal de criação, edição de tarefas e criação de comentários, configuramos o tamanho do modal.

  ### Dinamizando o modal de criação e edição com flags de modo
  
  Nosso modal precisa receber a informação de qual modo ele irá renderizar (criação ou edição de tarefas). Então, no serviço, configuramos a propriedade `data` para passar o modo "create" ou "edit" aos componentes de diálogo de acordo com o método chamado.
  Adicionamos no componente de modal, o dialog_data que é o token para injetar os dados (modo) no TaskFormModal e criamos uma interface para tipar os dados que o modal irá receber. A interface ficou em uma pasta separada, chamada `interfaces` para ser usada no `TaskFormModalComponent` através da importação dele.
  No template do modal, temos textos diferentes para criar e editar as tarefas, usamos a condicional ternária para exibir o texto correto de acordo com a flag de modo.
  Nos componentes WelcomeSection e no TaskCard adicionamos a injeção de dependência para chamar os métodos do serviço (de criar e editar as tarefas), respectivamente. 

  ### Configurando o formulário do modal de criação e edição
  
  No serviço, adicionamos os parâmetros de nome e descrição da tarefa no método de edição de tarefa e tipamos com a interface `ITaskFormControls`, adicionamos o formValues na propriedade data com o mesmo nome `formValues` e no método de criação adicionamos strings vazias para representar o nome e descrição que deverão ser inseridos.
  Adicionamos o formValues e importamos a interface `ITaskFormControls` na `TaskFormModalData`.
  Na classe do componente do formulário, adicionamos o importe `ReactiveFormsModule` que é o módulo Angular que fornece a infraestrutura e as diretrizes necessárias para trabalhar com formulários reativos, instanciamos o `FormGroup`, passando os valores do serviço e as validações de nome e descrição das tarefas.
  O `FormGroup` é um  contêiner que rastreia o valor e o statis de validação de uma coleção de instâncias de FormControl como uma única unidade. 
  No template do componente de formulário, declaramos o formGroup atribuindo ele à instância criada na classe `taskForm` e usamos a diretiva `ngSubmit` para executar a função de submissão do formulário `onFormSubmit`, além disso desabilitamos o botão de acordo com as validações.
  No botão de submissão do formulário usamos interpolação de classe para tornar o botão dinâmico e mudar seu estilo de acordo com o estado (inválido ou válido) do formulário.
  Modificamos os inputs para conectar aos form controls com a diretiva `formControlName`.
  FormControlName é utilizado para sincronizar um elemento específico de formulário com uma instância FormControl.
  `FormControl` é uma classe que gerencia o valor, o status de validação e o status de interação do usuário de um campo de formulário.

  ### Configurando mensagens de erro para formulário inválido

  Vamos exibir as mensagens de erro de forma dinâmica para os campos do formulário, o aviso de erro só é exibido quando o campo for tocado e estiver inválido.
  
  Usamos a sintaxe `@if` com as propriedades do FormControl. Com o método `get`, acessamos as referências de nome e descrição e as propriedades `touched` e `invalid` delas para condicionar a exibição da mensagem de erro.

  ### Retornando dados ao fechar o modal de criação e edição

  Implementamos o dialogRef com injeção de dependências para fechar o modal no arquivo `TaskFormModalComponent` enquanto enviamos os valores do formulário como argumento no método `onFormSubmit` para o método `closeModal`, este método por sua vez, chama o método `close` de dialogRef.
  Passamos um resultado para retornar ao componente que abriu o modal, como as informações de tarefa ou um valor indefinido no método `close`. Também podemos passar opções adicionais para personalizar o comportamento de fechamento.

  Adicionamos a tipagem do retorno do modal como ITaskFormControls ao abrir o modal com os valores de nome e descrição das tarefas. 

  Desabilitamos o fechamento ao clicar fora do modal com a propriedade disableClose do método `open` do modal no arquivo de serviço `ModalControllerService`. 

  ### Recebendo os valores enviados pelo modal no componente pai
  
  Os valores de um modal serão capturados no componente pai através do método que chamamos os modais.
  Ao chamarmos o método openNewTaskModal, por exemplo, recebemos um dialogRef com os valores do formulário de tarefas. Quando o modal é fechado temos a propriedade `closed` em que podemos nos inscrever para obter valores quando uma caixa de diálogo é fechada. Neste caso, não precisamos fazer o unsubscribe.

  Fizemos logs diferentes para receber valores da criação e da edição de tarefas nos componentes pais dos modais.

  ### Analisando os próximos passos do desenvolvimento
  
  Vamos implementar a criação, edição e exclusão de tarefas, além de adicionar e remover comentários.
  Precisamos renderizar as tarefas criadas, e por fim movê-las entre as colunas. Mas primeiro, vamos estruturar nossas listas com os status to do, doing e done. Criaremos o Task Service que será a fonte de verdade para gerenciar as tarefas.

  ### Criando o service de gerenciamento das tarefas

  Criamos o Task Service, criamos 3 listas e utilizamos o BehaviorSubject para gerenciar as listas.

  ### Criando a interface da tarefa

  Criamos a interface da tarefa com as propriedades id, name, description, status e uma lista de comentários.
  Criamos a interface de comentário para representar um único comentário.
  Para o status da tarefa, optamos por usar um enum chamado TaskStatusEnum que facilita aa reutilização de valores e criamos o tipo de status com as opções do enum. Por fim, organizamos tudo em arquivos separados para manter o código limpo.

  ### Criando a função geradora de IDs

  Criamos uma função que gera um Id único para as nossas tarefas com o nome `generateUniqueIdWithTimestamp`, utilizando o timestamp atual e uma parte randômica. Isso facilita a identificação de cada tarefa, permitindo operações como exclusão ou comentário.  

  ### Criando o método de adicionar tarefa

  Implementamos o método `AddTask` que recebe as informações da tarefa e cria um objeto com as propriedades necessárias.
  Usamos o BehaviorSubject para emitir a lista de to-do com a tarefa adicionada sem substituir os itens existentes.
  E inscrevemos o componente de `TaskListSectionComponent` para receber as atualizações da lista to-do no método ngOnInit.

  ### Analisando o problema de mutação da lista de tarefas

  Na inscrição de tarefas no componente TaskListSection podemos alterar a lista pois estamos recebendo a instância atual armazenada no BehaviorSubject.

  ### Corrigindo o problema de mutação da lista de tarefas

  Vamos garantir que ao se inscrever em uma lista de to-dos, recebamos a cópia dela e não uma referência. 
  Após criar o `todoTasks` e expor o `BehaviorSubject` como um observable, utilizamos o `pipe` com o operador `map` para transformar os dados antes de chegarem ao `subscribe`, além de aplicar a função `structuredClone` para garantir a cópia da lista de tarefas.

  Outra técnica de clonagem de objetos em Javascript envolve o uso do JSON.parse/JSON.stringify.

  ### Entendendo o funcionamento do Drag and Drop

  Analisamos a documentação e visualizamos um exemplo com a funcionalidade de drag and drop do Angular Material.

  Lista de elementos arrastáveis e reordenáveis:

  Adicionamos a diretiva `cdkDropList` a um elemento pai para agrupar elementos arrastáveis em uma coleção reordenável.
  Os elementos arrastáveis no grupo da lista suspensa se reorganiza automaticamente conforme o elemento se move.
  Para atualizar modedlos de dados, use o evento `cdkDropListDropped` (assim que o usuário terminar d arrastar) e atualize o modelo de dados manualmente.

  Transferir elementos arrastáveis entre listas

  A diretiva `cdkDropList` permite transferir elementos entre listas suspensas conectadas. Existem 2 maneiras de conectar uma ou mais `cdkDropList`.
    - Defina a propriedade `cdkDropListConnectedTo` para outra lista.
    - Envolva os elementos em um elemento com o atributo `cdkDropListGroup`.
  A diretiva `cdkDropListConnectedTo` funciona com uma referência direta a outra `cdkDropList` ou referenciando o Id de outro contêiner de arrastar e soltar.
  A diretiva `cdkDropListGroup` é usadaa se tiver um número desconhecido de listas suspensas conectadas para configurar a conexão automaticamente. Os `cdkDropList`novos se conectam automaticamente a todas as outras listas.

  ### Configuração do drag and drop nas colunas dos status da tarefa

  Para cada coluna do template usamos:
  ```js
    cdkDropList
    #todoListCdkDropList="cdkDropList"
    [cdkDropListData]="todoTasks"
    [cdkDropListConnectedTo]="[doingListCdkDropList, doneListCdkDropList]"
    (cdkDropListDropped)="drop($event)"
  ```
  Adicionamos o `cdkDropList` para permitir a transferência e elementos arrastáveis.
  Adicionamos o `#todoListCdkDropList` como o nome da lista.
  Vinculamos a lista matriz `todoTasks` no `cdkDropListData`.
  Referenciamos o `doingListCdkDropList` e o `doneListCdkDropList` que são os outros contêineres para arrastar e soltar.
  Usamos a sintaxe `@for` para listar as tarefas a fazer, adicionando o `cdkDrag` para indicar que o item é um elemento arrastável.
  Criamos o método drop no componente para verificar onde o item foi solta e decidir como atualizar os arrays.

  ### Renderizando as tarefas com AsyncPipe e @let

  No estilo do componente Task List Section, modificamos a opacidade da classe `.cdk-drag-placeholder` para não ocorrer o efeito de duplicação do elemento ao mover as tarefas.

  Simplificamos a inscrição em observables diretamente no template do componente utilizando o async pipe, importamos o `AsyncPipe` para usar a pipe async, adicionamos o @let para criar a lista e se inscrever nas listas do TaskService, facilitando a atualização das listas e eliminando a necessidade de gerenciar subscriptions manualmente.

  ### Atualizando o status da tarefa movimentada no componente

  Para identificar a coluna de destino da tarefa em que arrastamos, usamos o log nos eventos e usamos a propriedade id do elemento.
  Para identificar a tarefa em movimento usamos o `[cdkDragData]=todoTask`.

  Trocamos o nome do método `drop` para `moveCardToColumn`.
  Criamos o método `onCardDrop` para receber o evento de drop e dentro dele chamamos o método moveCardToColumn.

  Por fim, criamos um método `updateTaskStatus` para converter os nomes das colunas em status compatíveis usando switch/case.

  ### Atualizando o status da tarefa no service

  Geramos a lógica para atualizar o status de uma tarefa ao movê-la, 
  no `TaskService`, criamos o método `updateTaskStatus` recebendo os parâmetros,
  de id, status da coluna atual, status da próxima coluna.
  Para não ter que procurar o id nas 3 listas, vamos mapear o status da tarefa para a lista correspondente. Criamos o método `getTaskListByStatus`, recebendo o status da tarefa como parâmetro, dentro dele, criamos um objeto onde a chave é o status da tarefa e o valor é a lista de tarefa correspondente, assim acessamos o objeto usando o parâmetro recebido.
  De volta ao método de atualização, agora podemos pegar a lista atual e a lista pra onde a tarefa vai e encontramos a tarefa com o método `find` na lista atual e o parâmetro de id.
  Atualizamos o status da tarefa com o status da próxima coluna, removemos a tarefa da lista antiga e adicionamos à nova.

  ### Mostrando mensagem de tarefas não disponíveis

  Vamos exibir a mensagem de 'nenhuma tarefa disponível' apenas quando não há tarefas criadas. Para isso, criamos a propriedade `noTasksCreated` com a sintaxe `@let` recebendo o resultado da verificação do comprimento das listas de tarefas, depois adicionamos à sintaxe `@if` no bloco com a mensagem. 

  ### Mostrando a quantidade de tarefas por coluna

   Atualizamos a quantidade de tarefas em cada coluna de forma dinâmica, usamos a propriedade `length` das listas de tarefas.

  ### Dinamizando o card de tarefa com @Input

  Usamos o @Input para enviar valores das tarefas da lista para o card, permitindo que o card exiba informações como nome, descrição e comentários de forma dinâmica.

  ### Atualizando o nome e a descrição da tarefa

  No modal de edição da tarefa, estamos com os valores fixos, vamos mostrar informações dinâmicas atualizando o nome e descrição no componente do Task Card.
  Pegamos as informações de id, status, nome e descrição e passamos para o método
  `updateTaskNameAndDescription` que criamos no Task Service.
  No método de atualização do nome e descrição, encontramos a lista da tarefa com o método `getTaskListByStatus`, localizamos o index da tarefa com o método `findIndex`, criamos uma nova lista, trocamos a tarefa com as informações recebidas por parâmetro e emitimos ela com o método `next`.

  ### Criando lógica de atualização de comentários no TaskService

  Vamos atualizar os comentários da tarefa. Primeiro, criamos o método `updateTaskComments`, recebemos os parâmetros de id da tarefa, o seus status atual e a nova lista de comentários.
  Dentro do método, pegamos a lista de tarefa, e o index da tarefa, criamos uma cópia da lista, adicionamos os comentários na tarefa correspondente e emitimos a atualização.

  ### Renderizando os comentários da tarefa no modal

  Vamos exibir a lista de comentários em um modal dentro do nosso componente TaskCard, para isso, criamos o método `openTaskCommentsModal` e vinculamos com o clique na quantidade de comentários do template. 
  Por enquanto não temos comentários criados então vamos criar dentro do método no TaskCard mesmo, neste método vamos chamar o método `openTaskCommentsModal` serviço que controla o modal, passando a tarefa com os comentários.
  Modificamos o método no serviço para receber a tarefa, adicionamos o `disabledClose` para impedir o fechamento do modal caso o usuário clique fora e adicionamos a injeção dos dados de tarefa. 
  Recebemos a injeção de dados de `DIALOG_DATA` no componente do modal de comentários e alteramos o template para renderizar a lista de comentários da tarefa.
  Usamos a sintaxe `@for` para iterar os comentários, e usamos a `variável contextual $last` que é um valor booleano verdadeiro se o item atual for o último da lista.
  A variável contextual é usada para condicionar o estilo do comentário, caso seja o último item, não teremos uma borda e nem uma margem base de `12px`.
  
  ### Criando e validando o FormControl de novo comentário

  Instanciamos um form control com `commentControl` para gerenciar um input de comentários. Usamos o `[formControl]="commentControl"` no template para vincular o formControl e habilitamos/desabilitamos o botão de submit de acordo com a propriedade `invalid` do input,
  usamos um form control isolado, pois temos apenas um input. 
  Também configuramos das classes do botão para que ele mude visualmente quando estiver desabilitado.

  ### Adicionando comentários no modal e atualizando a fonte de verdade

  Vamos adicionar o comentário na tarefa e verificar se houve alterações na lista de comentários.
  No método `onAddComment` do componente TaskCommentsModal, criamos um comentário com um id único e o adicionamos ao início da lista de comentários de tarefa com o método `unshift`. Resetamos o formulário e definimos uma flag booleana `taskCommentsChanged` para indicar que houve mudanças.
  Fechamos a modal com a injeção do DialogRef e sua utilização no método `onCloseModal` e enviamos a flag ao componente pai.
  No TaskCard utilizamos o dialogRef retornado na abertura do modal e nos inscrevemos na propriedade `closed` para verificar se houve mudança no modal de comentários e chamar o método `updateTaskComments` do TaskService.

  ### Bug Analisando logs da nossa fonte de verdade com o JsonPipe 

  Quando estamos registrando logs da nossa fonte de verdade no template usando JSON Pipe, ela é modificada internamente no drag and drop, dessa forma, os logs não refletem a fonte de verdade é apenas uma cópia alterada.
  Solução: fazer um novo subscribe na fonte de verdade para garantir que os logs sejam precisos, usamos o pipe `async` e o `json`.
  
  ```html
  <p>TODO: {{ this._taskService.todoTasks | async | json }}</p>
  
  ```

  ### Adicionando foco no input de comentário com @ViewChild

  Vamos aprimorar a experiência do usuário ao adicionar comentários, garantindo que o campo de input receba foco automaticamente após um comentário ser enviado.
  Usamos a diretiva `ViewChild` do Angular para acessar a instância do input, e adicionamos a variável de template e referenciá-la no ViewChild.
  No método `onAddComment` adicionamos o método `focus` na propriedade `nativeElement` do commentInputRef.
  
  ### Removendo comentários da tarefa

  Vamos remover um comentário de uma tarefa, para isso, criamos o método `onRemoveModal` no componente TaskCommentsModal e filtramos a tarefa que recebemos pelo dialogData para remover o comentário através do id, ao final, mudamos a flag de `taskCommentsChanged` para verdadeiro, assim o componente pai vai detectar a mudança e atualizar a lista de comentários.

  ### Deletando a tarefa

  Vamos deletar uma tarefa ao clicar no ícone de lixeira, então criamos um método no TaskService chamado `deleteTask` onde recebemos o id e o status da tarefa a ser excluída. Pegamos a lista de tarefas pelo status, filtramos ela para excluir a tarefa e atualizamos o BehaviorSubject.
  Criamos o método `deleteTask` no componente TaskCard para chamar o serviço de remoção da tarefa e vinculamos o método com o evento de clique do ícone da lixeira contido no template.

  ### Limitando o nome e a descrição da tarefa com o pipe Slice

  Limitamos o tamanho da descrição e do nome da tarefa
  no nosso card. Importamos o pipe `slice` com o `SlicePipe` com componente, e utilizamos um ternário para verificar o comprimento do texto, adicionamos o pipe que possui os parâmetros de início e fim de index da lista de strings. Limitado a 20 caracteres temos `task.name | slice:0:20`.
  Adicionamos também um recurso que exibe o texto completo ao passar o mouse que é a propriedade `title` para melhorar a experiência do usuário.

  ### Adicionando funcionalidade extra

  Os comentários listados apresentam o tempo de criação com o texto chumbado `Comentado há 10 min atrás` e o instrutor deixou por isso mesmo.
  Então o modifiquei, criando um pipe que transforma a data e hora de criação do comentário para retornar o tempo que passou, comparei o tempo atual com o de criação para tornar o texto mais dinâmico. 
  
  A atualização tempo ocorre a cada 1 minuto. Isso ocorre com a injeção do serviço para gerenciar o tempo e fazer a detecção de mudanças sem a subscrição pois usamos o Angular Signals.

  ## Persistindo as tarefas no LocalStorage

  ### Salvando tarefas no LocalStorage
  Vamos armazenar dados no local Storage, iniciamos criando o método `saveTasksOnLocalStorage` que salva as tarefas no serviço Task Service, passando uma chave e a lista como parâmetro. 
  Usamos o operador rxjs `tap` para chamar o método criado e atualizar automaticamente o local storage nas variáveis que expoem o Behavior Subject como Observable. O tap é um operador de utilidade usado para executar efeitos colaterais em um pipeline observável sem modificar os valores emitidos. É uma ferramenta poderosa para tarefas como registro de logs, depuração e execução de ações não intrusivas que não devem alterar o fluxo de dados.

  ### Recuperando as tarefas do LocalStorage

  Vamos inicializar nossa fonte de verdade com dados do local storage, garantindo que as tarefas criadas não se percam ao recarregar a aplicação.
  Dentro de Task Service, criamos o método `loadTasksFromLocalStorage` para recuperar as tarefas de acordo com a chave (status da tarefa), e o chamamos como valor inicial ao instanciar o Behavior Subject.

  ## Finalizando o projeto

  Concluímos o projeto com as implementações de:
  - Criação de tarefas
  - Remoção de tarefas
  - Edição de tarefas (título e descrição)
  - Movimento de arrastar e soltar as tarefas para atualizar status da tarefa.
  - Criação de comentários
  - Remoção de comentários
  - Persistência de dados no LocalStorage.
