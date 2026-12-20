class Fish {
    constructor(element) {
        this.element = element;
        this.sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
        this.shown = true;
    }
    async hide() {
        if (this.shown==true) {
            for(let i = 0.9;i >= 0.1; i-= 0.1) {
                this.element.style.opacity= i;
                await this.sleep(10);
            }
            this.shown=false;
        } else {
            for(let i = 0.1;i <= 1; i+=0.1) {
                this.element.style.opacity= i;
                await this.sleep(10);
            }
            this.shown=true;
        }
    };
    init() {
        this.element.addEventListener('click', () => this.hide());
    }
}

document.querySelectorAll('.item').forEach((el) => new Fish(el).init());
