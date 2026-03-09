Vue.createApp({
    data() {
        return {
            number1: null,
            number2: null,
            operator: '+',
            result: null
        }
    },
    methods: {
        calculate() {
            const a = Number(this.number1);
            const b = Number(this.number2);
            switch (this.operator) {
                case '+':
                    this.result = a + b;
                    break;
                case '-':
                    this.result = a - b;
                    break;
                case '*':
                    this.result = a * b;
                    break;
                case '/':
                    this.result = b !== 0 ? a / b : '∞';
                    break;
                default:
                    this.result = null;
            }
        }
    }
}).mount("#app")