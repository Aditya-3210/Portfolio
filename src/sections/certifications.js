/**
 * Certifications section — renders real user certification cards.
 */

const CERTIFICATIONS = [
  {
    name: 'Data Structures and Algorithms',
    issuer: 'Lovely Professional University',
    date: '2025',
    image: 'dsa.png',
    link: 'https://drive.google.com/file/d/1iVnT6ERlDf3BkfRjJ40zA9Cvk2m_Lf2x/view?usp=sharing'
  },
  {
    name: 'Cloud Computing',
    issuer: 'NPTEL',
    date: '2025',
    image: 'nptel.png',
    link: 'https://drive.google.com/file/d/12L8bk9tJhgEUsC0xzG5ce-aCzCjjiV_E/view?usp=sharing'
  },
  {
    name: 'Object Oriented Programming',
    issuer: 'Neocolab (LPU)',
    date: '2024',
    image: 'oops.png',
    link: 'https://drive.google.com/file/d/1vjwO_jdSPSsPsoA-2dn6vE18VEYBhNQG/view?usp=sharing'
  },
  {
    name: 'Java Programming',
    issuer: 'Neocolab (LPU)',
    date: '2025',
    image: 'java.png',
    link: 'https://drive.google.com/file/d/1H5_EwS4yvEJYyi6BiLjJHxDoWSENQgMp/view?usp=sharing'
  },
  {
    name: 'Computer Networking',
    issuer: 'Google',
    date: '2024',
    image: 'google.png',
    link: 'https://drive.google.com/file/d/1dkBtWgyrrEAnGwIctEcuHqwUPBfj9Hi9/view?usp=sharing'
  },
  /* {
    name: 'Object Oriented Programming',
    issuer: 'Neocolab (LPU)',
    date: '2024',
    image: 'lpu.png',
    link: 'https://drive.google.com/file/d/1xPpswuOk3jAjMKL27Q6Jig6maityiKaj/view'
  } */
];

export function initCertifications() {
  const grid = document.getElementById('certifications-grid');
  if (!grid) return;

  CERTIFICATIONS.forEach((cert, i) => {
    const card = document.createElement('div');
    card.className = 'cert-card';
    card.style.transitionDelay = `${i * 0.1}s`;

    card.innerHTML = `
      <div class="cert-preview">
        <img src="${cert.image}" alt="${cert.name}" loading="lazy">
      </div>
      <div class="cert-content">
        <p class="cert-issuer">${cert.issuer}</p>
        <h3 class="cert-name">${cert.name}</h3>
        <p class="cert-date">${cert.date}</p>
        <a href="${cert.link}" target="_blank" class="cert-link">View Certificate ↗</a>
      </div>
    `;

    grid.appendChild(card);
  });
}
