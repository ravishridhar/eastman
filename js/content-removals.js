// Entries intentionally excluded from the public resources listings.
export const removedResourceTitles = [
  'Eastman Auto Makes Digital Leap With Amazon Tie-Up For Products',
  'Powering a Greener Tomorrow: Eastman Brings Solar Energy Solutions to Amazon India',
  'Redington Partners with Eastman to Expand Access to Made-in-India Solar Solutions',
  'Eastman Auto & Power Ltd and Vande Bharat E-Vehicles Sign MoU for ₹50 Crore Lithium-Ion',
  'Vice President Marketing and Product Strategy at Eastman Auto and Power',
  'Eastman launches largest inverter battery range in India',
  "Eastman Launches India's Largest Inverter Battery Range",
  'Driving the Future: Eastman Auto & Power Ltd.’s EV Innovations and Strategic Plans for 2025',
  'Eastman powers ahead with affordable solar solutions for Middle East',
  'Eastman Auto and Power to invest up to ₹1,000 cr in capex over next three FYs: Shekhar Singal, Managing Director',
  'We plan to set up 34 GW capacity by FY28, hit Rs 3,000 cr solar revenue this year itself: Shekhar Singal, MD, Eastman Auto and Power',
  'दुबई में मिडिल ईस्ट एनर्जी एक्सपो की शुरुआत, ईस्टमैन ऑटो एंड पावर का एक्सपोर्ट पर फोकस ईस्टमैन के MD शेखर सिंगल से एक्सक्लूसिव बातचीत',
  "Eastman Auto & Power showcases ‘Made in India’ and ‘End to End Solar Energy Products’ at Middle East Energy 2025",
  'Eastman Strengthens India’s Solar Manufacturing with 800 MW Facility in Sonipat',
  'Eastman Auto & Power Accelerates Its Global Energy Portfolio with New Telecom Battery & Hybrid Inverter Range',
  'Eastman Launches ‘Solar Access LIB – All-in-One Inverter Cum Lithium-ion Battery Plug & Play Solution’ on Amazon',
  'Eastman Launches Next-Gen LithTec Combo on Amazon for Smarter Power Backup',
  'Eastman Partners with Industrybuying for Wider Access to Clean Energy Products',
  'Eastman Auto & Power showcases "Made in India" and “End to End Solar Energy Products” at  Middle East Energy 2025',
  'Eastman powers up India with launch of largest inverter battery range'
];

const normalizeResourceTitle = (value) => value.replace(/\s+/g, ' ').trim();
const isRemovedResourceTitle = (value) => removedResourceTitles.some((title) => normalizeResourceTitle(title) === normalizeResourceTitle(value));
const removeMarkedResources = () => {
  document.querySelectorAll('[data-media-card], .media-highlight, .resources-news-card').forEach((card) => {
    const title = card.querySelector('h3, .press-title-link')?.textContent;
    if (title && isRemovedResourceTitle(title)) card.remove();
  });
};

removeMarkedResources();
new MutationObserver(() => {
  removeMarkedResources();
}).observe(document.body, { childList: true, subtree: true });

const resourceCard = ({ title, href, image, meta, publisher }) => {
  const card = document.createElement('a');
  card.className = 'resources-news-card';
  card.dataset.resourceFallback = 'true';
  card.href = href;
  card.target = '_blank';
  card.rel = 'noopener noreferrer';
  card.innerHTML = `<img src="${image}" alt="${title}" loading="lazy" /><div><p class="resources-meta">${publisher ? `<b>${publisher}</b><i></i>` : ''}<span>${meta}</span></p><h3>${title}</h3><span class="resources-card-arrow">↗</span></div>`;
  return card;
};

const resourceGrids = document.querySelectorAll('.resources-news-grid');
if (resourceGrids.length >= 2) {
  resourceGrids.forEach((grid) => {
    grid.querySelectorAll('[data-resource-fallback]').forEach((card) => card.remove());
  });
  resourceGrids[0].append(resourceCard({
    title: 'Eastman Auto and Power Limited Showcases Advanced Solar Innovations at RE-NXT 2025, Vijayawada',
    href: '/documents/media/Eastman%20Auto%20and%20Power%20Ltd.%20Showcases%20Advanced%20Solar%20Innovations%20at%20RE-NXT%202025%2C%20Vijayawada.pdf',
    image: '/images/media-news/live/20a44698518826.jpg',
    meta: '27 Dec 2025'
  }));
  resourceGrids[1].replaceChildren(
    resourceCard({
      title: 'Eastman Auto & Power Wins Best Inverter Brand Award at MAHA Expo 2026',
      href: 'https://www.energetica-india.net/news/eastman-auto--power-wins-best-inverter-brand-award-at-maha-expo-2026',
      image: '/images/media-news/live/maha-expo-2026.jpg',
      publisher: 'Energetica India',
      meta: '08 Dec 2026'
    }),
    resourceCard({
      title: 'Eastman Wins Best Inverter Brand Award, Putting Its Solar Inverter Range in the Spotlight',
      href: 'https://solarquarter.com/2026/12/10/eastman-wins-best-inverter-brand-award-putting-its-solar-inverter-range-in-the-spotlight/',
      image: '/images/media-news/live/maha-expo-2026.jpg',
      publisher: 'SolarQuarter',
      meta: '10 Dec 2026'
    }),
    resourceCard({
      title: 'Eastman Auto & Power Wins Best Inverter Brand Award',
      href: 'https://www.manufacturingtodayindia.com/eastman-auto-power-wins',
      image: '/images/media-news/live/maha-expo-2026.jpg',
      publisher: 'Manufacturing Today India',
      meta: '10 Dec 2026'
    }),
  );
}
