import Swiper from "swiper";
import {Autoplay, EffectCards, EffectCoverflow, Navigation, Pagination, Thumbs} from "swiper/modules";
import {SwiperSlide} from "swiper/swiper-element";

class Slider {
    el;
    sliderType;
    buttonPrev;
    buttonNext;
    slidesCount;
    pagination;
    desktopOnly;
    mobileOnly;
    media;
    isAuto;
    isDoubleControl;
    offset;
    
    constructor(el: Element) {
        this.el = el as HTMLElement;
        this.sliderType = this.el.getAttribute('data-slider');
        this.slidesCount = this.el.getAttribute('data-slides')
        this.offset = this.el.getAttribute('data-offset');
        this.isAuto = this.el.hasAttribute('data-auto');
        this.isDoubleControl = this.el.hasAttribute('data-double')
        
        this.buttonPrev = this.el.querySelector('.swiper-btn--prev');
        this.buttonNext = this.el.querySelector('.swiper-btn--next');
        this.pagination = this.el.querySelector('.swiper-pagination');
        
        this.media = matchMedia('(max-width: 1199px)');
        this.desktopOnly = this.el.hasAttribute('data-desktop-only');
        this.mobileOnly = this.el.hasAttribute('data-mobile-only');
        
        this.init();
    }
    
    init() {
        switch (this.sliderType) {
        case 'intro':
            this.initIntroSlider();
            break;
        case 'default':
            this.initDefaultSlider();
            break;
        case 'thumbs':
            this.initThumbsSlider();
            break;
        case 'reviews':
            this.initReviewsSlider();
            break;
        case 'members':
            this.initMembersSlider();
            break;
        case 'cards':
            this.initCardsSlider();
            break;
        }
    }
    
    initCardsSlider() {
        const slider = this.el.querySelector('.swiper');
        new Swiper(slider, {
            modules: [Navigation, EffectCards],
            slidesPerView: 1,
            spaceBetween: 35,
            watchSlidesProgress: true,
            effect: "cards",
            cardsEffect: {
                perSlideOffset: 12,
                perSlideRotate: 0,
                rotate: false,
            },
            navigation: {
                prevEl: this.buttonPrev,
                nextEl: this.buttonNext,
                disabledClass: 'swiper-btn--disabled'
            },
        })
    }
    
    initIntroSlider() {
        const slider = this.el.querySelector('.swiper');
        new Swiper(slider, {
            modules: [Navigation, Pagination, Autoplay],
            slidesPerView: this.slidesCount ? this.slidesCount : 1,
            spaceBetween: 35,
            watchSlidesProgress: true,
            navigation: {
                prevEl: this.buttonPrev,
                nextEl: this.buttonNext,
                disabledClass: 'swiper-btn--disabled'
            },
            autoplay: {
                delay: 6000,
            },
            loop: true,
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            on: {
                slideChangeTransitionStart: () => {
                    const wrapper = slider.querySelector('.swiper-wrapper') as HTMLElement;
                    
                    wrapper.style.transitionTimingFunction = 'ease';
                    wrapper.style.transitionDuration = '0.95s';
                }
            }
        })
    }
    
    initDefaultSlider() {
        const slider = this.el.querySelector('.swiper');
        new Swiper(slider, {
            modules: [Navigation, Pagination, Autoplay],
            slidesPerView: 'auto',
            spaceBetween: this.offset || 30,
            navigation: {
                prevEl: this.buttonPrev,
                nextEl: this.buttonNext,
                disabledClass: 'swiper-btn--disabled'
            },
            autoplay: this.isAuto ? {delay: 3000} : undefined,
            loop: this.isAuto ? this.isAuto : false,
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            breakpoints: {
                1200: {
                    slidesPerView: this.slidesCount || 'auto',
                }
            },
            on: {
                init: (swiper: Swiper) => {
                    swiper.update()
                }
            },
        })
    }
    
    initReviewsSlider() {
        const slider = this.el.querySelector('.swiper');
        new Swiper(slider, {
            modules: [Navigation, EffectCoverflow],
            slidesPerView: 'auto',
            centeredSlides: true,
            spaceBetween: 25,
            effect: "coverflow",
            loop: true,
            coverflowEffect: {
                rotate: 0,
                stretch: -100,
                depth: 300,
                modifier: 1,
                slideShadows: false,
            },
            navigation: {
                prevEl: this.buttonPrev,
                nextEl: this.buttonNext,
                disabledClass: 'swiper-btn--disabled'
            },
        })
    }
    
    initMembersSlider() {
        const slider = this.el.querySelector('.swiper');
        new Swiper(slider, {
            modules: [Navigation, EffectCoverflow],
            slidesPerView: 'auto',
            centeredSlides: true,
            spaceBetween: 25,
            effect: "coverflow",
            initialSlide: 1,
            coverflowEffect: {
                rotate: 0,
                stretch: -50,
                depth: 100,
                modifier: 1,
                slideShadows: false,
            },
            navigation: {
                prevEl: this.buttonPrev,
                nextEl: this.buttonNext,
                disabledClass: 'swiper-btn--disabled'
            },
        })
    }
    
    initThumbsSlider() {
        const slider = this.el.querySelector('.swiper');
        const thumb = document.querySelector('[data-slider="thumb"]');
        const thumbSwiper = thumb.querySelector('.swiper');
        
        const updateActiveSlideHeight = (swiper: Swiper) => {
            swiper.slides.forEach((slide: SwiperSlide) => {
                slide.style.height = '';
            });
            
            if (swiper.activeIndex >= 0 && swiper.activeIndex < swiper.slides.length) {
                swiper.slides[swiper.activeIndex].style.height = '281px'; // или другая высота
            }
        }
        
        const thumbSlider = new Swiper(thumbSwiper, {
            modules: [Navigation],
            slidesPerView: 3,
            spaceBetween: 10,
            direction: "vertical",
            watchSlidesProgress: true,
            autoHeight: true,
            breakpoints: {
                1199: {
                    spaceBetween: 34,
                }
            },
        })
        
        new Swiper(slider, {
            modules: [Navigation, Thumbs],
            slidesPerView: 1,
            spaceBetween: 10,
            navigation: {
                prevEl: this.buttonPrev,
                nextEl: this.buttonNext,
                disabledClass: 'swiper-btn--disabled'
            },
            thumbs: {
                swiper: thumbSlider,
            },
        })
    }
}

export default Slider
