# Arquitetura Hexagonal com TypeScript

> **⚠️ POC (Proof of Concept)**: Este é um projeto de demonstração para explorar e validar conceitos de Arquitetura Hexagonal e testes arquiteturais com ArchUnit.

Projeto demonstrando a implementação de Arquitetura Hexagonal (Ports & Adapters) com TypeScript e testes de arquitetura usando ArchUnit.

## Estrutura do Projeto

```
src/
└── users/
    ├── domain/              # Entidades e regras de negócio
    │   └── user.entity.ts
    ├── application/         # Casos de uso / Serviços de aplicação
    │   └── user.service.ts
    ├── ports/               # Interfaces (contratos)
    │   ├── inbound/        # Portas de entrada (driving)
    │   │   └── user-service.port.ts
    │   └── outbound/       # Portas de saída (driven)
    │       └── user-repository.port.ts
    └── adapters/            # Implementações concretas
        ├── inbound/        # Adaptadores de entrada (controllers, CLI, etc)
        │   └── user.controller.ts
        └── outbound/       # Adaptadores de saída (repositories, APIs, etc)
            └── user-repository.adapter.ts
```

## Princípios da Arquitetura Hexagonal

1. **Domain (Centro)**: Lógica de negócio pura, sem dependências externas
2. **Ports**: Interfaces que definem contratos
   - **Inbound**: Como o mundo externo interage com a aplicação
   - **Outbound**: Como a aplicação interage com o mundo externo
3. **Adapters**: Implementações concretas das ports
   - **Inbound**: Controllers, APIs REST, GraphQL, CLI
   - **Outbound**: Repositories, APIs externas, Bancos de dados

## Testes Arquiteturais

Este projeto utiliza **ArchUnit** para validar regras arquiteturais:

```bash
# Executar testes de arquitetura
yarn test
```

### Regras Implementadas

- ✅ Detecção de dependências circulares
- ✅ Adapters não devem importar da camada Application
- ✅ Domain não deve depender de Application ou Adapters
- ✅ Validação da separação de camadas (Hexagonal Architecture)

## Instalação

```bash
yarn install
```

## Scripts

```bash
# Compilar TypeScript
yarn build

# Executar em desenvolvimento
yarn dev

# Executar versão compilada
yarn start

# Executar testes arquiteturais
yarn test
```

## Benefícios da Arquitetura Hexagonal

- ✅ **Testabilidade**: Fácil criar mocks das ports
- ✅ **Independência de Framework**: Domain não conhece infraestrutura
- ✅ **Flexibilidade**: Trocar adapters sem afetar o core
- ✅ **Manutenibilidade**: Separação clara de responsabilidades
- ✅ **Validação Automatizada**: Testes garantem conformidade arquitetural

## Objetivo da POC

Este projeto serve como laboratório para:
- Experimentar padrões de Arquitetura Hexagonal em TypeScript
- Validar o uso de ArchUnit para testes arquiteturais
- Demonstrar boas práticas de separação de camadas
- Explorar detecção de violações arquiteturais (ex: dependências circulares)
