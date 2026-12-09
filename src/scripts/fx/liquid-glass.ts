/**
 * Pricing → Liquid Glass: the navigation bar refracts the page scrolling beneath it.
 * Chromium gets a real SVG displacement through backdrop-filter; every other browser
 * keeps the frosted glass with a specular edge (CSS only, see fx.css).
 */
export default function liquidGlass() {
  const header = document.querySelector<HTMLElement>('.site-header');
  if (!header) return;
  const brands: { brand: string }[] = (navigator as any).userAgentData?.brands ?? [];
  const chromium = brands.some((b) => /Chromium|Google Chrome|Microsoft Edge/.test(b.brand));
  const svgNS = 'http://www.w3.org/2000/svg';
  if (chromium && !document.getElementById('fx-lg-filter')) {
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('width', '0'); svg.setAttribute('height', '0'); svg.setAttribute('aria-hidden', 'true');
    svg.style.position = 'absolute';
    svg.innerHTML = `
      <filter id="fx-lg-filter" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.008 0.03" numOctaves="2" seed="7" result="n"/>
        <feGaussianBlur in="n" stdDeviation="2" result="nb"/>
        <feDisplacementMap in="SourceGraphic" in2="nb" scale="18" xChannelSelector="R" yChannelSelector="G"/>
      </filter>`;
    document.body.appendChild(svg);
    header.classList.add('fx-lg--refract');
  }
  header.classList.add('fx-lg');
  const shine = document.createElement('span');
  shine.className = 'fx-lg__shine'; shine.setAttribute('aria-hidden', 'true');
  header.prepend(shine);
}
