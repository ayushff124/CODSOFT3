    (function(){
      const previousEl = document.getElementById('previous');
      const currentEl = document.getElementById('current');
      const buttons = document.getElementById('buttons');

      let current = '';
      let previous = '';
      let operator = null;

      function updateDisplay(){
        previousEl.textContent = previous ? `${previous} ${displayOperator(operator)}` : '';
        currentEl.textContent = current || '0';
      }
      function displayOperator(op){
        if(!op) return '';
        if(op === '*') return '×';
        if(op === '/') return '÷';
        return op;
      }
      function clearAll(){ current = ''; previous = ''; operator = null; updateDisplay(); }
      function backspace(){
        if(current.length > 0){
          current = current.slice(0, -1);
        } else if(operator){
          operator = null;
        } else if(previous.length > 0){
          previous = previous.slice(0, -1);
        }
        updateDisplay();
      }

      function appendNumber(n){
        if(n === '.' ){
          if(current.includes('.')) return;           
          if(current === '') current = '0.';         
          else current += '.';
        } else {
          
          if(current === '0') current = n;
          else current += n;
        }
        updateDisplay();
      }

      function chooseOperator(op){
        if(current === '' && previous === '') return; 
        if(current === '' && previous !== ''){
          operator = op;
          updateDisplay();
          return;
        }
        if(previous === ''){
          previous = current || previous;
          operator = op;
          current = '';
        } else {
          
          const res = compute();
          previous = String(res);
          operator = op;
          current = '';
        }
        updateDisplay();
      }

      function compute(){
        const a = parseFloat(previous);
        const b = parseFloat(current);
        if(isNaN(a) || isNaN(b)) return current || previous || '0';
        let result = 0;
        if(operator === '+') result = a + b;
        else if(operator === '-') result = a - b;
        else if(operator === '*') result = a * b;
        else if(operator === '/') {
          if(b === 0) return 'Error';
          result = a / b;
        }
       
        if(!Number.isInteger(result)) {
          
          result = parseFloat(result.toFixed(10));
        }
        return result;
      }

      function applyPercent(){
        if(current !== ''){
          current = String(parseFloat(current) / 100);
        } else if(previous !== ''){
          previous = String(parseFloat(previous) / 100);
        }
        updateDisplay();
      }

      function equals(){
        if(previous === '' || current === '' || !operator) return;
        const res = compute();
        current = String(res);
        previous = '';
        operator = null;
        updateDisplay();
      }

     
      buttons.addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if(!btn) return;
        const num = btn.getAttribute('data-number');
        const action = btn.getAttribute('data-action');
        const op = btn.getAttribute('data-op');

        if(num !== null){
          appendNumber(num);
          return;
        }
        if(action === 'clear'){ clearAll(); return; }
        if(action === 'back'){ backspace(); return; }
        if(action === 'percent'){ applyPercent(); return; }
        if(action === 'operator'){ chooseOperator(op); return; }
        if(action === 'equals'){ equals(); return; }
      });

      
      window.addEventListener('keydown', (e) => {
        const key = e.key;

        
        if(/^[0-9]$/.test(key)){ appendNumber(key); e.preventDefault(); return; }
        if(key === '.') { appendNumber('.'); e.preventDefault(); return; }

      
        if(key === 'Backspace'){ backspace(); e.preventDefault(); return; }
        if(key === 'Escape'){ clearAll(); e.preventDefault(); return; }

       
        if(key === 'Enter' || key === '='){ equals(); e.preventDefault(); return; }

        
        if(key === '+' || key === '-') { chooseOperator(key); e.preventDefault(); return; }
        if(key === '*' || key === 'x' || key === 'X') { chooseOperator('*'); e.preventDefault(); return; }
        if(key === '/' ) { chooseOperator('/'); e.preventDefault(); return; }

        
        if(key === '%'){ applyPercent(); e.preventDefault(); return; }
      });

      
      clearAll();
    })();
