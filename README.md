# Burger House — site para lanchonete

Site demonstrativo de uma hamburgueria/lanchonete, criado com React, Vite, CSS e Three.js.

## Recursos
- Layout responsivo para computador e celular.
- Hero com hambúrguer 3D flutuante (Three.js + React Three Fiber).
- Cardápio com filtros por categoria.
- Carrinho com quantidade, remoção e total.
- Botão de finalização que prepara a mensagem do pedido para WhatsApp.
- Seções de apresentação, história, contato e rodapé.

## Como executar
Instale Node.js (versão LTS) e, dentro desta pasta, execute:

```bash
npm install
npm run dev
```

Abra o endereço local mostrado pelo Vite no terminal.

Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

## Personalização obrigatória antes de publicar
1. Em `src/App.jsx`, procure `https://wa.me/5500000000000` e troque pelo WhatsApp real no formato internacional, somente números (55 + DDD + número).
2. Atualize endereço, horário, Instagram e nome da lanchonete na seção Contato e no cabeçalho.
3. Revise produtos, descrições e preços no array `products`, no início de `src/App.jsx`.
4. Substitua as fotos ilustrativas por fotos reais dos produtos, se disponíveis.

## Publicar no GitHub
Crie um repositório vazio no GitHub. Depois, no terminal dentro da pasta do projeto:

```bash
git init
git add .
git commit -m "Cria site Burger House"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
git push -u origin main
```

## Observações
- O pedido é montado no navegador e encaminhado ao WhatsApp; não existe pagamento online nem banco de dados neste protótipo.
- O número do WhatsApp está como placeholder e precisa ser configurado.
- As avaliações e elementos de divulgação são demonstrativos; não publique depoimentos fictícios como avaliações reais.
- O modelo 3D é construído em código com formas geométricas. Para uma aparência ainda mais fotorealista, pode-se substituir por um modelo 3D próprio (`.glb`).
