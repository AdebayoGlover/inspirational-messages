import './style.css';
import javascriptLogo from './javascript.svg';
import viteLogo from '/vite.svg';
import { generateMessage } from './generateMessage';

const app = document.getElementById('app');
app.innerHTML = `
  <div>
    <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank">
      <img src="${javascriptLogo}" class="logo vanilla" alt="JavaScript logo" />
    </a>
    <h1>Welcome User!</h1>
    <div class="card">
      <button type="button">Next Message</button>
    </div>
  </div>
`;

const messageElement = app.querySelector('h1');
const nextButton = app.querySelector('button');

function displayNextMessage() {
  messageElement.textContent = generateMessage();
}

nextButton.addEventListener('click', displayNextMessage);
setInterval(displayNextMessage, 3000);
