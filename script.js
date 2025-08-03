document.addEventListener('DOMContentLoaded', function() {
            const counterDisplay = document.getElementById('counter');
            const incrementBtn = document.getElementById('increment');
            const decrementBtn = document.getElementById('decrement');
            const resetBtn = document.getElementById('reset');
            let count = 0;

            function updateCounter() {
                counterDisplay.textContent = count;
                counterDisplay.className = 'counter-display ' + 
                    (count > 0 ? 'counter-positive' : 
                     count < 0 ? 'counter-negative' : 'counter-zero');
            }

            incrementBtn.addEventListener('click', function() {
                count++;
                updateCounter();
            });

            decrementBtn.addEventListener('click', function() {
                count--;
                updateCounter();
            });

            resetBtn.addEventListener('click', function() {
                count = 0;
                updateCounter();
            });

            // Keyboard support
            document.addEventListener('keydown', function(e) {
                if (e.key === 'ArrowUp') {
                    count++;
                    updateCounter();
                } else if (e.key === 'ArrowDown') {
                    count--;
                    updateCounter();
                } else if (e.key === 'r' || e.key === 'R') {
                    count = 0;
                    updateCounter();
                }
            });
        });