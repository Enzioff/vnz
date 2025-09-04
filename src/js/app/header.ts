class Header {
    header;
    openMenuBtn;
    menu;
    menuInner;
    closeBtn;
    
    constructor(header: Element) {
        this.header = header;
        this.openMenuBtn = header.querySelector('[data-open-menu]');
        this.menu = header.querySelector('[data-menu]');
        this.menuInner = this.menu.querySelector('[data-menu-inner]');
        this.closeBtn = this.menu.querySelector('[data-menu-close]');
        
        this.init()
    }
    
    init() {
        this.openMenuBtn.addEventListener('click', () => {
            if (!this.menu.classList.contains('active')) {
                this.menu.classList.add('active');
            } else {
                this.menu.classList.remove('active');
            }
        })
        
        this.menu.addEventListener('click', () => {
            this.menu.classList.remove('active');
        })
        
        this.closeBtn.addEventListener('click', () => {
            this.menu.classList.remove('active');
        })
        
        this.menuInner.addEventListener('click', (evt) => {
            evt.stopPropagation();
        })
    }
}

export default Header;
