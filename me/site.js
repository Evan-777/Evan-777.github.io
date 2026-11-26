const plots = {
  access: {
    title: 'Residential cooling access',
    image: 'assets/cooling-access.webp',
    description: 'Estimated share of households with air conditioning on a 0.1° grid.',
    alt: 'World map of household air-conditioning prevalence in 2025. Darker blue denotes higher prevalence, including in the United States, China, and Japan.'
  },
  heat: {
    title: 'Heat exposure on the hottest days',
    image: 'assets/heat-exposure.webp',
    description: 'Population-experienced minus outdoor apparent temperature on the ten hottest days of 2025. Blue indicates cooler experienced conditions.',
    alt: 'World map of population-experienced minus outdoor apparent temperature in 2025, in degrees Celsius. Blue denotes cooler experienced conditions and red denotes warmer experienced conditions.'
  }
};
const chooser = document.querySelector('.switch');
const buttons = [...chooser.querySelectorAll('button')];
const title = document.querySelector('#map-title');
const image = document.querySelector('#map-image');
const caption = document.querySelector('#map-caption');
const full = document.querySelector('#map-full');
const link = document.querySelector('#map-link');
function showPlot(key) {
  const plot = plots[key];
  title.textContent = plot.title;
  caption.textContent = plot.description;
  image.src = plot.image;
  image.alt = plot.alt;
  full.href = plot.image;
  link.href = plot.image;
  link.setAttribute('aria-label', 'View larger map: ' + plot.title);
  for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.map === key));
  document.querySelector('#map-status').textContent = plot.title + '. ' + plot.description;
}
for (const button of buttons) button.addEventListener('click', () => showPlot(button.dataset.map));
chooser.hidden = false;
