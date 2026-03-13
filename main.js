class LottoBall extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        const number = this.getAttribute('number');
        const isBonus = this.hasAttribute('bonus');
        const color = this.getColor(number);

        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: inline-block;
                    width: 60px;
                    height: 60px;
                    border-radius: 50%;
                    background-color: ${color};
                    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    font-size: 1.5rem;
                    font-weight: 700;
                    color: #fff;
                    animation: appear 0.5s ease-out forwards;
                    margin: 5px;
                }

                :host([bonus]) {
                    margin-left: 10px;
                }

                @keyframes appear {
                    from {
                        transform: scale(0);
                        opacity: 0;
                    }
                    to {
                        transform: scale(1);
                        opacity: 1;
                    }
                }
            </style>
            <span>${number}</span>
        `;
    }

    getColor(number) {
        const num = parseInt(number, 10);
        if (num <= 10) {
            return '#fbc400'; // Yellow
        } else if (num <= 20) {
            return '#69c8f2'; // Blue
        } else if (num <= 30) {
            return '#ff7272'; // Red
        } else if (num <= 40) {
            return '#aaa'; // Gray
        } else {
            return '#b0d840'; // Green
        }
    }
}

customElements.define('lotto-ball', LottoBall);

document.getElementById('generate-btn').addEventListener('click', () => {
    const lottoNumbersContainer = document.getElementById('lotto-numbers');
    lottoNumbersContainer.innerHTML = '';
    const numbers = new Set();
    while (numbers.size < 6) {
        numbers.add(Math.floor(Math.random() * 45) + 1);
    }

    const sortedNumbers = Array.from(numbers).sort((a, b) => a - b);

    sortedNumbers.forEach(number => {
        const lottoBall = document.createElement('lotto-ball');
        lottoBall.setAttribute('number', number);
        lottoNumbersContainer.appendChild(lottoBall);
    });

    let bonusNumber;
    do {
        bonusNumber = Math.floor(Math.random() * 45) + 1;
    } while (numbers.has(bonusNumber));

    const plusSign = document.createElement('span');
    plusSign.textContent = '+';
    plusSign.style.fontSize = '2rem';
    plusSign.style.margin = '0 10px';
    plusSign.style.lineHeight = '60px';
    lottoNumbersContainer.appendChild(plusSign);

    const bonusBall = document.createElement('lotto-ball');
    bonusBall.setAttribute('number', bonusNumber);
    bonusBall.setAttribute('bonus', '');
    lottoNumbersContainer.appendChild(bonusBall);
});
