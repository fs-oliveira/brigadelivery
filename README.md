# Brigadelivery

## Descrição do projeto

O Brigadelivery é um aplicativo móvel de demonstração para explorar e montar pedidos de brigadeiros. Ele apresenta os produtos, categorias e ofertas especiais em uma interface simples.

## Objetivo

O projeto demonstra como um cliente pode consultar brigadeiros e ofertas, adicionar itens ao carrinho e conferir o valor do pedido antes de uma compra simulada. A aplicação busca facilitar a visualização dos produtos e a composição de pedidos em um só lugar.

> A finalização é apenas uma simulação: nenhum pedido é enviado e nenhum pagamento é processado.

## Tecnologias utilizadas

- React Native
- Expo
- TypeScript
- Expo Router
- NativeWind
- Git e GitHub

## Funcionalidades

- Visualização de brigadeiros com imagens e preços.
- Filtro de produtos por categoria.
- Busca por nome ou categoria, sem diferenciar acentos.
- Visualização de ofertas especiais.
- Adição de produtos e ofertas ao carrinho.
- Acúmulo de produtos iguais e conversão automática de quantidades elegíveis em kits promocionais.
- Exibição das quantidades, composição das ofertas e contagem de unidades no carrinho.
- Remoção de uma unidade ou de um kit por vez.
- Cálculo do total do pedido.
- Simulação de finalização da compra, sem processamento de pagamento.

## Estrutura do projeto

```text
assets/
  images/
    ofertas/       Imagens das ofertas
    produtos/      Imagens dos brigadeiros
scripts/           Scripts auxiliares do projeto
src/
  app/             Telas e rotas do aplicativo
  components/      Componentes reutilizáveis da interface
  constants/       Catálogo de produtos, categorias e tema
  hooks/           Hooks compartilhados
```

## Como executar

É necessário ter Node.js e npm instalados.

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Inicie o Expo:

   ```bash
   npx expo start
   ```

3. Use as opções exibidas no terminal para abrir o app em um dispositivo, emulador ou navegador.

## Desenvolvedor

Nome do estudante: Felipe Sousa de Oliveira
IFPB - Guarabira
Linguagens de Script
22/11/2026
