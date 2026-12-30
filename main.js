import {getBalancedFactors as factorize} from './factor.js';
import {nameFactors} from './naming.js';
import {evaluateMath} from './parser.js';

const numberInput = document.getElementById('numberInput');
const factorOutput = document.getElementById('factorOutput');
const nameOutput = document.getElementById('nameOutput');
const codeOutput = document.getElementById('codeOutput');

numberInput.addEventListener("input", (event => {
  const n = (() => { try { return evaluateMath(event.target.value); } catch { return null; } })() || '';
  const factor = n < 36 ? [n] : factorize(n);
  factorOutput.textContent = factor.join("×");
  nameOutput.textContent = nameFactors(factor) || '';
}));

numberInput.addEventListener("change", (event => {
  const n = (() => { try { return evaluateMath(event.target.value); } catch { return null; } })();
  numberInput.value = n || '';
}));