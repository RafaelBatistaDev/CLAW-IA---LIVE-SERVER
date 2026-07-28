# Changelog

Todas as mudanças notáveis neste projeto serão documentadas aqui.

O formato é baseado no [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/),
e este projeto adere ao [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.2.0] - 2025-07-28

### Adicionado
- Configuração ESLint para linting moderno (TSLint substituído)
- Arquivos `.vscode/launch.json`, `tasks.json` e `extensions.json` para desenvolvimento padronizado
- Arquivo `.editorconfig` para consistência entre editores
- Arquivo `.vscodeignore` para empacotamento correto
- Scripts `lint` e `lint:fix` no package.json

### Modificado
- `tsconfig.json` atualizado com strict mode, target ES2020 e opções modernas
- TypeScript atualizado de v4.7 para v5.7
- README.md reformulado com tabelas, badges e documentação completa
- CHANGELOG.md seguindo padrão Keep a Changelog
- Categorias da extensão expandidas no marketplace
- Ativação simplificada para apenas `"*"`

### Corrigido
- Mensagem de erro "porta não está em uso" → "porta já está em uso"
- Validação duplicada de path traversal removida
- Código morto (`openInternalPanel`) removido
- Header deprecado `X-XSS-Protection` removido
- Dependência não utilizada `express-rate-limit` removida
- Métodos não utilizados (`sanitizeForHTML`, `validateFileExtension`) removidos

## [1.1.4] - 2025-04-11

### Adicionado
- Ativação automática em qualquer workspace (`"*"` no `activationEvents`)
- Detecção dinâmica de caminhos com normalização para Windows/Mac/Linux
- StatusBar integrada com indicadores visuais de status
- Logger profissional com timestamps e categorias (Info/Warn/Error)
- Build via Podman/Distrobox (zero dependências locais)
- Security headers automáticos (CSP, X-Content-Type-Options)
- Proteção contra path traversal
- Validação de porta e host
- Suporte para multi-root workspaces
- Rota de fallback para favicon (evita erro 404)

### Modificado
- Host normalizado automaticamente: `0.0.0.0` → `127.0.0.1`
- Script de reload com reconexão automática (até 30 tentativas)
- Mensagens de erro mais claras e acionáveis
- `claw.openExternal` agora usa a URL ativa do servidor

### Corrigido
- Compatibilidade com WebExtension para páginas dinâmicas (PHP, etc.)

## [1.1.3] - 2025-03-15

### Adicionado
- Comando `claw.showSettings` para acesso rápido às configurações
- Comando `claw.forceStop` para reset de emergência

### Modificado
- Melhorias no sistema de logs e debug

## [1.1.2] - 2025-02-20

### Adicionado
- Suporte a HTTPS com certificado auto-assinado
- Proxy reverso configurável
- Sistema de mounts para diretórios customizados

### Corrigido
- Tratamento de erros no WebSocket
- Delay configurável para reload (`liveServer.settings.wait`)

## [1.1.1] - 2025-01-10

### Adicionado
- Suporte a CORS configurável
- Opção `useLocalIp` para acesso na rede local
- Opção `fullReload` para reload completo em vez de injeção CSS

## [1.1.0] - 2024-12-01

### Adicionado
- Live reload via WebSocket com injeção de script em HTML
- Comando `claw.changeWorkspace` para ambientes multi-root
- Configuração de navegador customizado (`CustomBrowser`)

## [1.0.0] - 2024-11-01

### Adicionado
- Servidor HTTP local com Express
- Comandos básicos: start, stop, toggle
- Preview no painel do VS Code
- Abrir no navegador externo
- Recurso de `AdvanceCustomBrowserCmdLine`
