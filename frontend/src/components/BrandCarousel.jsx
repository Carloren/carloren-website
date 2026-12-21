import { useEffect, useRef } from 'react';
import { t } from '../utils/translations.js';
import Icon from './Icon.jsx';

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
    { name: 'Weird Beluga', img: getImagePath('weird-beluga.webp'), imgDark: getImagePath('weird-beluga-dark.webp'), invertible: false, wide: true },
    { name: 'BBVA', img: getImagePath('bbva.svg'), invertible: false, wide: true },
    { name: 'Samsung', img: getImagePath('Samsung.svg'), invertible: true, wide: true },
    { name: 'Repsol', img: getImagePath('repsol.svg'), invertible: false, wide: true },
    { name: 'Betis', img: getImagePath('betis.svg'), invertible: false, wide: true },
    { name: 'Schweppes', img: getImagePath('Schweppes.svg'), invertible: false, wide: true },
    { name: 'RIBS', img: getImagePath('ribs.png'), invertible: false, wide: true },
    { name: 'Estrella Damm', img: getImagePath('estrella-damm.svg'), invertible: true, wide: false },
    { name: 'Barceló', img: getImagePath('barcelo.png'), invertible: true, wide: true },
    { name: 'Mercadona', img: getImagePath('Mercadona.svg'), invertible: false, wide: true },
    { name: 'Unión Europea', img: getImagePath('union-europea.svg'), invertible: false, wide: true },
    { name: 'Ministerio de Hacienda', img: getImagePath('ministerio-hacienda.svg'), invertible: false, wide: true },
    { name: 'Junta de Andalucía', img: getImagePath('junta-andalucia.svg'), invertible: 'hue', wide: false },
    { name: 'Movistar Plus', img: getImagePath('movistar-plus.svg'), invertible: true, wide: false },
    { name: 'SkyShowtime', img: getImagePath('sky.svg'), invertible: true, wide: false },
    { name: 'AMC+', img: getImagePath('amc.svg'), invertible: true, wide: false },
    { name: 'ACORN TV', img: getImagePath('acorn-tv.png'), invertible: 'hue-light', wide: true },
    { name: 'Animebox', img: getImagePath('animebox.png'), invertible: 'hue-light', wide: false },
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
    { name: 'SIMA', img: getImagePath('sima.svg'), invertible: 'hue-light', wide: false },
    { name: 'Lodgerin', img: getImagePath('lodgerin.png'), invertible: false, wide: true },
    { name: 'Everak', img: getImagePath('everak.png'), invertible: false, wide: true },
    { name: 'Bookavivo', img: getImagePath('bookavivo.png'), invertible: 'hue-light', wide: true },
    { name: 'MTV', img: getImagePath('MTV.svg'), invertible: false, wide: false },
    { name: 'Bechtle', img: getImagePath('bechtle.svg'), invertible: false, wide: true },
    { name: 'Bliss', img: getImagePath('bliss.png'), invertible: true, wide: true },
    { name: 'Desalia', img: getImagePath('desalia.png'), invertible: 'hue-light', wide: true },
    { name: 'Farma Leaders Talento', img: getImagePath('farma-leaders-talento.png'), invertible: false, wide: true },
    { name: 'Cervezas Alhambra', img: getImagePath('alhambra.svg'), invertible: true, wide: true },
    { name: 'Viña Albali', img: getImagePath('vina-albali.svg'), invertible: true, wide: true },
    { name: 'Ring', img: getImagePath('ring.svg'), invertible: 'hue', wide: true },
    { name: 'ONCE', img: getImagePath('once.svg'), invertible: false, wide: true },
];

// The logos scroll smoothly and continuously, in a loop (two copies of the
// list side by side). They stop while the mouse is over the carousel or the
// keyboard focus is in it; on touch screens, touching or swiping it stops it
// until the next touch somewhere else (like a sticky hover). With "reduce
// motion" on in the system it doesn't move on its own. The arrows move it by
// STEP logos, and it can be dragged or swiped.
const SPEED = 0.25; // logos per second
const STEP = 3; // logos per arrow click
const STEP_MS = 500; // arrow animation
const FLING_MS = 325; // how long a swipe keeps gliding after letting go

const easeOut = (progress) => 1 - (1 - progress) ** 3;
const prefersReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
// invertible: true, inverted in the dark theme (black logos); 'hue', the same
// but keeping the colors (Ring's blue dot, the Junta's greens); 'hue-light',
// logos in white with colors, inverted in the light theme keeping the colors.
// Not with white that must stay white (Betis' stripes, Canal Cocina's egg).
// imgDark: the brand's own version for the dark theme, instead of inverting it
// (Weird Beluga: its whale stays white); style.css shows the one of each theme.
const logoClass = (brand) => `brand-logo${
    brand.invertible === 'hue-light' ? ' invertible-hue-light'
        : brand.invertible === 'hue' ? ' invertible-hue'
            : brand.invertible ? ' invertible' : ''}`;
const logoVersions = (brand) => (brand.imgDark
    ? [{ src: brand.img, className: 'brand-logo only-light' }, { src: brand.imgDark, className: 'brand-logo only-dark' }]
    : [{ src: brand.img, className: logoClass(brand) }]);

function BrandCarousel({ language }) {
    const rootRef = useRef(null);
    const stripRef = useRef(null);
    // Position and state of the motion, read on every animation frame
    const motion = useRef({ x: 0, period: 0, item: 0, hovered: false, held: false, focused: false, drag: null, fling: 0, tween: null });

    useEffect(() => {
        const root = rootRef.current;
        const strip = stripRef.current;
        const m = motion.current;

        // period: width of one copy of the list; item: one logo plus the gap
        const measure = () => {
            const items = strip.children;
            const ratio = m.period ? m.x / m.period : 0;
            m.period = items[brands.length].offsetLeft - items[0].offsetLeft;
            m.item = items[1].offsetLeft - items[0].offsetLeft;
            m.x = ratio * m.period;
        };
        // Keep x in (-period, 0]: past one copy, the other one looks the same
        const wrap = (x) => (m.period ? ((x % m.period) - m.period) % m.period : x);

        let raf = 0;
        let last = 0;
        let applied = null;
        const frame = (now) => {
            const dt = last ? Math.min(now - last, 100) : 0;
            last = now;
            if (!m.drag) {
                if (m.tween) {
                    const done = easeOut(Math.min((now - m.tween.start) / STEP_MS, 1));
                    m.x += m.tween.delta * (done - m.tween.done);
                    m.tween.done = done;
                    if (done === 1) m.tween = null;
                }
                if (m.fling) {
                    m.x += m.fling * dt;
                    m.fling *= Math.exp(-dt / FLING_MS);
                    if (Math.abs(m.fling) < 0.01) m.fling = 0;
                }
                const stopped = m.hovered || m.held || m.focused || prefersReducedMotion();
                if (!stopped) m.x -= (SPEED * m.item * dt) / 1000;
            }
            m.x = wrap(m.x);
            if (m.x !== applied) {
                strip.style.transform = `translate3d(${m.x}px, 0, 0)`;
                applied = m.x;
            }
            raf = requestAnimationFrame(frame);
        };

        // Only animate while the carousel is on screen
        const visibility = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting && !raf) {
                last = 0;
                raf = requestAnimationFrame(frame);
            } else if (!entry.isIntersecting) {
                cancelAnimationFrame(raf);
                raf = 0;
            }
        });
        const resize = new ResizeObserver(measure);
        measure();
        visibility.observe(root);
        resize.observe(root);

        // A touch anywhere else lets it move again
        const onDocumentPointerDown = (event) => {
            if (event.pointerType !== 'mouse' && !root.contains(event.target)) m.held = false;
        };
        document.addEventListener('pointerdown', onDocumentPointerDown, true);

        return () => {
            cancelAnimationFrame(raf);
            visibility.disconnect();
            resize.disconnect();
            document.removeEventListener('pointerdown', onDocumentPointerDown, true);
        };
    }, []);

    const m = motion.current;

    // Arrows: glide by STEP logos (at once with "reduce motion")
    const moveBy = (logos) => {
        if (m.tween) m.x += m.tween.delta * (1 - m.tween.done); // finish the previous glide
        m.tween = null;
        m.fling = 0;
        const delta = logos * m.item;
        if (prefersReducedMotion()) m.x += delta;
        else m.tween = { start: performance.now(), delta, done: 0 };
    };

    const onPointerEnter = (event) => {
        if (event.pointerType === 'mouse') m.hovered = true;
    };
    const onPointerLeave = (event) => {
        if (event.pointerType === 'mouse') m.hovered = false;
    };
    const onPointerDown = (event) => {
        if (event.pointerType !== 'mouse') m.held = true;
    };
    // Keyboard focus only: a mouse click on an arrow focuses it too
    const onFocus = (event) => {
        m.focused = event.target.matches(':focus-visible');
    };
    const onBlur = (event) => {
        if (!rootRef.current.contains(event.relatedTarget)) m.focused = false;
    };

    // Drag (mouse) or swipe (touch) the logos
    const onDragStart = (event) => {
        if (event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        m.tween = null;
        m.fling = 0;
        m.drag = { id: event.pointerId, startX: event.clientX, startOffset: m.x, lastX: event.clientX, lastTime: event.timeStamp, speed: 0 };
    };
    const onDragMove = (event) => {
        const drag = m.drag;
        if (!drag || drag.id !== event.pointerId) return;
        const dt = event.timeStamp - drag.lastTime;
        if (dt > 0) drag.speed = 0.8 * ((event.clientX - drag.lastX) / dt) + 0.2 * drag.speed;
        drag.lastX = event.clientX;
        drag.lastTime = event.timeStamp;
        m.x = drag.startOffset + (event.clientX - drag.startX);
    };
    const onDragEnd = (event) => {
        const drag = m.drag;
        if (!drag || drag.id !== event.pointerId) return;
        m.drag = null;
        // A quick swipe keeps gliding for a moment
        if (event.type === 'pointerup' && event.timeStamp - drag.lastTime < 100) m.fling = drag.speed;
    };

    return (
        <div
            ref={rootRef}
            className="container d-flex align-items-center"
            onPointerEnter={onPointerEnter}
            onPointerLeave={onPointerLeave}
            onPointerDown={onPointerDown}
            onFocus={onFocus}
            onBlur={onBlur}
        >
            <button type="button" className="carousel-btn" onClick={() => moveBy(STEP)} aria-label={t(language, 'carousel.previous')}><Icon name="chevron-left" /></button>
            <div
                className="brand-carousel-track"
                onPointerDown={onDragStart}
                onPointerMove={onDragMove}
                onPointerUp={onDragEnd}
                onPointerCancel={onDragEnd}
            >
                <div ref={stripRef} className="brand-carousel-strip">
                    {[0, 1].map((copy) => brands.map((brand, i) => (
                        // The second copy is only there for the loop: hidden from screen readers
                        <div className="brand-item" key={`${copy}-${i}`} aria-hidden={copy ? 'true' : undefined}>
                            {logoVersions(brand).map(({ src, className }) => (
                                <img key={src} style={{ width: brand.wide ? '100%' : '' }} src={src} alt={copy ? '' : brand.name} loading="lazy" draggable={false} className={className} />
                            ))}
                        </div>
                    )))}
                </div>
            </div>
            <button type="button" className="carousel-btn" onClick={() => moveBy(-STEP)} aria-label={t(language, 'carousel.next')}><Icon name="chevron-right" /></button>
        </div>
    );
}

export default BrandCarousel;
