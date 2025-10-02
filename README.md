# 🪙 Conversor de Moedas - Extensão para Navegador

Esta é uma extensão simples e eficiente para navegadores que permite converter valores entre diferentes moedas de forma rápida.  
Perfeita para quem precisa de cotações atualizadas sem sair da página atual.

A extensão utiliza a **ExchangeRate-API** para obter as taxas de conversão em tempo real.

---

### ✨ Funcionalidades
- Conversão de valores com taxas de câmbio atualizadas.  
- Interface limpa, rápida e fácil de usar.  
- Suporte para as seguintes moedas:
  - **USD** (Dólar Americano)  
  - **EUR** (Euro)  
  - **BRL** (Real Brasileiro)  
  - **CAD** (Dólar Canadense)  
  - **GBP** (Libra Esterlina)  

---

## 🚀 Instalação e Configuração

Para utilizar esta extensão, você precisará de uma chave de API gratuita.  
Siga os passos abaixo:

### 1. Obtenha sua Chave de API (API Key)
1. Acesse o site [ExchangeRate-API](https://www.exchangerate-api.com/) e crie uma conta gratuita.  
2. Após o login, copie sua chave de API exibida no **dashboard**.  
3. Abra o arquivo `exchange.js` (ou o nome do seu arquivo principal de JavaScript).  
4. Encontre a linha de código que declara a variável `apiKey` e cole a sua chave no lugar de `"YOUR API KEY"`.  

```javascript
// Cole sua chave de API aqui
const apiKey = "YOUR API KEY";
```

### 1. Instale a Extensão no Navegador (Exemplo para Chrome/Edge)
1. Abra seu navegador.
2. Acesse a página de extensões:
    - Chrome: chrome://extensions
    - Edge: edge://extensions
3. Habilite o Modo de desenvolvedor (interruptor no canto superior direito).
4. Clique no botão Carregar sem compactação (Load unpacked).
5. Selecione a pasta onde estão os arquivos do seu projeto.

✅ Pronto! O ícone da extensão deverá aparecer na barra de ferramentas do seu navegador.

---
### 🎮 Como Usar

1. Clique no ícone da extensão na barra do navegador para abrir o pop-up.
2. Insira o valor que deseja converter.
3. Selecione a moeda de origem e a moeda de destino.
4. O valor convertido será exibido instantaneamente.

---
### 🛠️ Tecnologias Utilizadas
 - HTML5
 - JavaScript (Vanilla)
