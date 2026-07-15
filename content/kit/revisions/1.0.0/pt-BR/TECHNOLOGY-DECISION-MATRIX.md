# Matriz de decisão tecnológica

| Cenário | Padrões fortes |
|---|---|
| Frontend web | TypeScript com React/Next.js ou SvelteKit |
| API geral | TypeScript/NestJS, Go, Java/Kotlin ou C# |
| Backend seguro de alto desempenho | Rust |
| Mobile nativo | Kotlin e Swift |
| Mobile multiplataforma | Flutter ou React Native |
| Desktop multiplataforma | Rust/Tauri, Flutter ou Electron |
| Desktop corporativo Windows | C#/.NET ou Delphi |
| IA e ML | Python, com C++ ou Rust para desempenho de runtime |
| Engenharia de dados | SQL com Python, Go ou Rust |
| CLI | Rust ou Go |
| SO, kernels e drivers | C e Rust |
| Embarcado bare-metal | C, Rust, C++ ou Ada/SPARK |
| Linux embarcado | C, C++, Rust, mais Go para serviços em user space |
| Protótipos IoT | MicroPython ou C++ |
| Jogos | C++, C#, GDScript ou stacks Rust selecionadas |
| Computação científica | Python, Julia, R e kernels nativos |
| Automação | Python, Bash e PowerShell |

## Delphi

Delphi não é a escolha padrão para embarcados bare-metal.

Ele é forte para software corporativo nativo do Windows, aplicações VCL e FireMonkey, ferramentas industriais, aplicações de banco de dados, equipes Pascal existentes e integração legada.

Free Pascal pode atingir algumas plataformas embarcadas, mas C, C++, Rust e Ada/SPARK geralmente têm melhor suporte de hardware, ferramentas de fornecedores, debuggers e ecossistemas de tempo real.

## PostgreSQL

Use PostgreSQL como padrão geral, incluindo pgvector quando a busca vetorial pertencer aos dados transacionais.

Escolha outro armazenamento apenas para um requisito durável, como SQLite local, escala analítica especializada, armazenamento hard real-time ou uma carga de grafo que PostgreSQL não consiga atender adequadamente.
