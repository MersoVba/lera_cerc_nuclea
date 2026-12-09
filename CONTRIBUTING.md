# Guia de Contribuição - LERA Regulatório 360

Obrigado por considerar contribuir para LERA Regulatório 360! Este documento fornece diretrizes e instruções para contribuir.

## 📋 Código de Conduta

Esperamos que todos os contribuidores respeitem nosso código de conduta:
- Seja respeitoso e inclusivo
- Respeite diferentes opiniões e experiências
- Reporte comportamentos abusivos

## 🚀 Como Começar

### Fork e Clone

```bash
# Fork o repositório no GitHub
# Clone seu fork
git clone https://github.com/seu-usuario/lera-regulatorio-360.git
cd lera-regulatorio-360

# Adicione o repositório original como upstream
git remote add upstream https://github.com/owner/lera-regulatorio-360.git
```

### Setup Desenvolvimento

```bash
# Instale dependências
pnpm install

# Configure variáveis de ambiente
cp apps/api/.env.example apps/api/.env

# Teste que tudo funciona
pnpm build
pnpm test
```

## 📝 Workflow de Contribuição

### 1. Crie uma Branch

Use nomes descritivos:

```bash
# Features
git checkout -b feature/descricao-da-feature

# Bug fixes
git checkout -b fix/descricao-do-bug

# Documentação
git checkout -b docs/descricao

# Refactor
git checkout -b refactor/descricao
```

### 2. Faça suas Mudanças

```bash
# Edite os arquivos
# Teste suas mudanças
pnpm test
pnpm lint
pnpm type-check

# Formate o código
pnpm format
```

### 3. Commits

Use **Conventional Commits**:

```
<tipo>(<escopo>): <assunto>

<corpo>

<rodapé>
```

#### Tipos válidos:
- `feat`: Nova funcionalidade
- `fix`: Correção de bug
- `docs`: Mudanças em documentação
- `style`: Formatação, sem mudanças de lógica
- `refactor`: Refatoração sem mudança de funcionalidade
- `perf`: Melhorias de performance
- `test`: Testes adicionados ou modificados
- `chore`: Build, deps, etc

#### Escopos (backend):
- `auth`: Autenticação
- `users`: Gestão de usuários
- `database`: TypeORM, migrations
- `config`: Configuração
- `common`: Código compartilhado

#### Exemplos:

```bash
git commit -m "feat(auth): implementar renovação de token com refresh token"

git commit -m "fix(users): corrigir validação de email duplicado"

git commit -m "docs(readme): atualizar instruções de instalação"

git commit -m "test(auth): adicionar testes de JWT expiration"

git commit -m "refactor(common): simplificar guard de roles"
```

### 4. Push e Pull Request

```bash
# Keep branch atualizada
git fetch upstream
git rebase upstream/main

# Push
git push origin feature/sua-feature

# Abra PR no GitHub
```

#### Template de PR:

```markdown
## 📝 Descrição
Descreva brevemente as mudanças.

## 🎯 Tipo de Mudança
- [ ] Bug fix
- [ ] Nova funcionalidade
- [ ] Breaking change
- [ ] Mudança em documentação

## ✅ Checklist
- [ ] Meu código segue o style guide do projeto
- [ ] Executei `pnpm lint` e `pnpm format`
- [ ] Adicionei testes para minhas mudanças
- [ ] Meus testes passam: `pnpm test`
- [ ] Atualizei a documentação se necessário
- [ ] Removi dados sensíveis (secrets, tokens, etc)

## 🔗 Issues Relacionadas
Closes #123
```

## 🧪 Testes

### Backend (Jest)
```bash
# Testes unitários
pnpm test:api

# Com coverage
pnpm test:api -- --coverage

# Watch mode
pnpm test:api -- --watch
```

### Frontend (Vitest)
```bash
# Testes
pnpm test:web

# Com coverage
pnpm test:web:coverage

# Watch mode
pnpm test:web -- --watch
```

### Requisitos de Cobertura
- Mínimo 70% de cobertura de código novo
- Máximo aceitável < 80% = comentário solicitado
- Funcionalidades críticas: 100% esperado

## 🎨 Padrões de Código

### TypeScript

```typescript
// ✅ BOM: tipos explícitos, nomes descritivos
interface User {
  id: string;
  email: string;
  name: string;
}

function getUserById(userId: string): Promise<User | null> {
  // ...
}

// ❌ RUIM: tipos implícitos, nomes genéricos
function getUser(id) {
  // ...
}
```

### NestJS

```typescript
// ✅ BOM: módulo bem estruturado
@Module({
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}

// ✅ BOM: serviço com lógica clara
@Injectable()
export class UsersService {
  constructor(private usersRepository: Repository<User>) {}

  async findById(id: string): Promise<User> {
    return this.usersRepository.findOne({ where: { id } });
  }
}

// ✅ BOM: controller com validação
@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  async findOne(@Param('id') id: string): Promise<User> {
    return this.usersService.findById(id);
  }
}
```

### React

```typescript
// ✅ BOM: componentes pequenos e reutilizáveis
interface ButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
}

export function Button({ onClick, children, variant = 'primary' }: ButtonProps) {
  return (
    <button onClick={onClick} className={`btn-${variant}`}>
      {children}
    </button>
  );
}

// ✅ BOM: hooks customizados
function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  // ...
  return { user, loading };
}
```

## 🔐 Segurança

### Checklist de Segurança

```bash
# Nunca commit secrets
git diff --cached | grep -i "password\|token\|secret\|key"

# Remova dados sensíveis antes de commit
# .env, credenciais, tokens, etc
```

### Padrões de Segurança

✅ **Deve-se fazer**:
- Validar entrada com DTO + class-validator
- Usar HTTPS em produção
- Sanitizar dados antes de exibir
- Usar prepared statements (TypeORM faz automaticamente)
- Implementar rate-limiting
- Hash de passwords com bcrypt

❌ **Não faça**:
- Commit de `.env` com valores reais
- Exposição de stack traces em produção
- SQL injection (use TypeORM)
- Hardcode de secrets
- Transmissão de senhas em plain text

## 📚 Documentação

### Adicionar Docs

Crie arquivos `.md` em:
- `/docs` - Documentação geral
- `/docs/architecture` - Arquitetura
- `/docs/guides` - Guias específicos

### Padrão de Markdown

```markdown
# Título (H1)

Introdução breve.

## Subtítulo (H2)

Conteúdo.

### Código

\`\`\`typescript
// Exemplo
\`\`\`

### Listas

- Item 1
- Item 2
```

## 🐛 Reportar Bugs

Abra uma issue com:

```markdown
## Descrição
Descreva o problema.

## Passos para Reproduzir
1. Faça isso
2. Depois isso
3. Resultado: X

## Comportamento Esperado
Deveria fazer Y

## Ambiente
- Node: 22
- OS: Linux/Mac/Windows
- Navegador (se aplicável): Chrome

## Screenshots
Se aplicável.
```

## 🚀 Sugestões de Funcionalidades

Abra uma issue com:

```markdown
## Descrição
O que você gostaria?

## Caso de Uso
Por que isso seria útil?

## Solução Proposta
Como poderia ser implementado?

## Alternativas
Outras soluções?
```

## 📋 Review de PR

### Como Revisor:

1. Verifique se passa nos testes
2. Revise a lógica e qualidade do código
3. Verifique segurança
4. Sugerira melhorias construtivas
5. Aprove ou solicite mudanças

### Como Contribuidor:

1. Responda aos comentários
2. Faça as mudanças solicitadas
3. Marque como resolvido quando pronto
4. Re-request review

## ✨ Agradecimentos

Suas contribuições fazem este projeto melhor! Obrigado por participar.

---

**Dúvidas?** Abra uma issue ou discussion!
