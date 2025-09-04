class Tabs {
    container;
    elements;
    
    constructor(el: Element) {
        this.container = el;
        this.elements = this.container.querySelectorAll('[data-tabs-item]');
        
        this.init();
    }
    
    init() {
        this.elements.forEach(el => {
            const header = el.querySelector('[data-tabs-header]');
            
            header.addEventListener('click', () => {
                el.classList.toggle('active');
            })
        })
    }
}

export default Tabs;
