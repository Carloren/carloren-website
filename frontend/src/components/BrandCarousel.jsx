import React, { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import { t } from '../utils/translations.js';

// Dynamically import all logo images
const logoModules = import.meta.glob('../assets/logos/*', { eager: true });

// Helper function to get image path from filename
const getImagePath = (filename) => {
    const imagePath = `../assets/logos/${filename}`;
    return logoModules[imagePath]?.default || null;
};

const brands = [
    { name: 'Netflix', img: getImagePath('netflix.svg'), invertible: false, wide: true },
    { name: 'HBO', img: getImagePath('hbo.svg'), invertible: true, wide: false },
    { name: 'Crunchyroll', img: getImagePath('crunchyroll.svg'), invertible: false, wide: true },
    { name: 'Prime Video', img: getImagePath('prime-video.svg'), invertible: false, wide: true },
    { name: 'Ubisoft', img: getImagePath('Ubisoft.svg'), invertible: true, wide: false },
    { name: 'Bethesda', img: getImagePath('Bethesda.svg'), invertible: true, wide: true },
    { name: 'BBVA', img: getImagePath('bbva.svg'), invertible: false, wide: true },
    { name: 'Samsung', img: getImagePath('Samsung.svg'), invertible: true, wide: true },
    { name: 'Repsol', img: getImagePath('repsol.svg'), invertible: false, wide: true },
    { name: 'Betis', img: getImagePath('betis.svg'), invertible: false, wide: true },
    { name: 'Schweppes', img: getImagePath('Schweppes.svg'), invertible: false, wide: true },
    { name: 'Estrella Damm', img: getImagePath('estrella-damm.svg'), invertible: true, wide: false },
    { name: 'Barceló', img: getImagePath('barcelo.png'), invertible: true, wide: true },
    { name: 'Mercadona', img: getImagePath('Mercadona.svg'), invertible: false, wide: true },
    { name: 'Unión Europea', img: getImagePath('union-europea.svg'), invertible: false, wide: true },
    { name: 'Ministerio de Hacienda', img: getImagePath('ministerio-hacienda.svg'), invertible: false, wide: true },
    { name: 'Junta de Andalucía', img: getImagePath('junta-andalucia.svg'), invertible: false, wide: false },
    { name: 'Movistar Plus', img: getImagePath('movistar-plus.svg'), invertible: true, wide: false },
    { name: 'SkyShowtime', img: getImagePath('sky.svg'), invertible: true, wide: false },
    { name: 'AMC+', img: getImagePath('amc.svg'), invertible: true, wide: false },
    { name: 'ACORN TV', img: getImagePath('acorn-tv.png'), invertible: false, wide: true },
    { name: 'Animebox', img: getImagePath('animebox.png'), invertible: false, wide: false },
    { name: 'Antena 3', img: getImagePath('antena3.svg'), invertible: false, wide: false },
    { name: 'Nova', img: getImagePath('Nova.svg'), invertible: false, wide: false },
    { name: 'Nickelodeon', img: getImagePath('Nickelodeon.svg'), invertible: false, wide: true },
    { name: 'EAE Business School', img: getImagePath('eae-business-school.png'), invertible: false, wide: true },
    { name: 'Finanzas para todos', img: getImagePath('finanzas-para-todos.png'), invertible: false, wide: true },
    { name: 'Numericco', img: getImagePath('Numericco.png'), invertible: false, wide: true },
    { name: 'Canal Cocina', img: getImagePath('canal-cocina.png'), invertible: false, wide: true },
    { name: 'Dark', img: getImagePath('dark.png'), invertible: true, wide: false },
    { name: 'DMAX', img: getImagePath('dmax.svg'), invertible: true, wide: false },
    { name: 'Discovery+', img: getImagePath('discovery-plus.png'), invertible: false, wide: true },
    { name: 'Beon Entertainment', img: getImagePath('beon-entertainment.svg'), invertible: false, wide: false },
    { name: 'SIMA', img: getImagePath('sima.svg'), invertible: false, wide: false },
    { name: 'Lodgerin', img: getImagePath('lodgerin.png'), invertible: false, wide: true },
    { name: 'Everak', img: getImagePath('everak.png'), invertible: false, wide: true },
    { name: 'Bookavivo', img: getImagePath('bookavivo.png'), invertible: false, wide: true },
    { name: 'MTV', img: getImagePath('MTV.svg'), invertible: false, wide: false },
    { name: 'Bechtle', img: getImagePath('bechtle.svg'), invertible: false, wide: true },
    { name: 'Bliss', img: getImagePath('bliss.png'), invertible: true, wide: true },
    { name: 'Desalia', img: getImagePath('desalia.png'), invertible: false, wide: true },
    { name: 'Farma Leaders Talento', img: getImagePath('farma-leaders-talento.png'), invertible: false, wide: true },
    { name: 'Cervezas Alhambra', img: getImagePath('alhambra.svg'), invertible: true, wide: true },
    { name: 'Viña Albali', img: getImagePath('vina-albali.svg'), invertible: true, wide: true },
    // 'hue': invert in dark mode but keep the colors (Ring's blue dot)
    { name: 'Ring', img: getImagePath('ring.svg'), invertible: 'hue', wide: true },
    { name: 'ONCE', img: getImagePath('once.svg'), invertible: false, wide: true },
];

// With "reduce motion" on in the system, the carousel doesn't move on its own
// (it can still be started with the play button).
const prefersReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function BrandCarousel({ language }) {
    const swiperRef = useRef(null);
    const [playing, setPlaying] = useState(() => !prefersReducedMotion());

    const onSwiper = (swiper) => {
        swiperRef.current = swiper;
        if (!playing) swiper.autoplay.stop();
    };

    // Moving content needs a way to stop it (WCAG 2.2.2)
    const togglePlaying = () => {
        const autoplay = swiperRef.current?.autoplay;
        if (!autoplay) return;
        if (playing) autoplay.stop();
        else autoplay.start();
        setPlaying(!playing);
    };

    return (
        <div className="container d-flex align-items-center">
            <button className="carousel-btn" onClick={() => swiperRef.current?.slidePrev()} aria-label={t(language, 'carousel.previous')}><i className="bi bi-chevron-left" aria-hidden="true"></i></button>
            <Swiper
                modules={[Autoplay]}
                onSwiper={onSwiper}
                loop={true}
                autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
                spaceBetween={12}
                slidesPerGroup={3}
                breakpoints={{
                    0: { slidesPerView: 3 },
                    576: { slidesPerView: 4 },
                    768: { slidesPerView: 5 },
                    1200: { slidesPerView: 7 },
                }}
                className="brand-carousel-track"
            >
                {brands.map((brand, i) => (
                    <SwiperSlide className="brand-item" key={brand.name + i}>
                        <img style={{ width: brand.wide ? '100%' : '' }} src={brand.img} alt={brand.name} loading="lazy" className={`brand-logo${brand.invertible === 'hue' ? ' invertible-hue' : brand.invertible ? ' invertible' : ''}`} />
                    </SwiperSlide>
                ))}
            </Swiper>
            <button className="carousel-btn" onClick={() => swiperRef.current?.slideNext()} aria-label={t(language, 'carousel.next')}><i className="bi bi-chevron-right" aria-hidden="true"></i></button>
            <button className="carousel-btn carousel-btn-pause" onClick={togglePlaying} aria-label={t(language, playing ? 'carousel.pause' : 'carousel.play')}>
                <i className={`bi ${playing ? 'bi-pause-fill' : 'bi-play-fill'}`} aria-hidden="true"></i>
            </button>
        </div>
    );
}

export default BrandCarousel;
