# Minhas Tarefas

Aplicativo mobile em React Native (Expo Snack) para gerenciar uma lista de
tarefas. Usa **SQLite** (`expo-sqlite`) para guardar as tarefas no próprio
dispositivo.

## Funcionalidades
- Cadastrar tarefas
- Listar tarefas
- Marcar como concluída
- Excluir tarefas

## Telas
- **Tarefas:** lista as tarefas salvas no banco.
- **Nova Tarefa:** cadastro de uma nova tarefa.

## Tecnologias
React Native, Expo (SDK 54), expo-sqlite, React Navigation (native-stack).

## Observações
- O projeto foi desenvolvido no SDK 54 do Expo Snack. O Expo Go precisa ser
  compatível com esse SDK para abrir o app no celular.
- No celular, as tarefas são gravadas em SQLite. Na prévia web do Snack, o
  `expo-sqlite` (suporte em alpha) não inicializa, então a web usa uma lista
  em memória apenas para demonstração.
- Não foi possível validar o SQLite em um dispositivo real durante o
  desenvolvimento, por incompatibilidade de versão do Expo Go.
- O recurso SQLite não solicita permissões ao usuário, então não há tratamento
  de permissão negada.

## Link do Snack
https://snack.expo.dev/@ericlyss/minhas-tarefas

## Autor
Ericlys Severino
