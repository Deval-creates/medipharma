
const randomImages = [
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReHieQwdc4b_KxSybXoRz7x0ujjqjmgdeyM0aBQsdtJzRA7n0wWO7Rl9p1&s=10",
  "https://m.media-amazon.com/images/I/71A455WteQL._AC_UF1000,1000_QL80_.jpg",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQU83-ijmEnIyzGmzPYgpflOvC6UGgetYjMPM89hxVDAI6fMnOfqoJ5irQ&s=10",
  "https://pim-resources.coleparmer.com/item/xl/cole-parmer-0794532-clear-disposable-syringe-luer-lock-tip-non-sterile-3-ml-350-bag-0794532.jpg",
  "https://m.media-amazon.com/images/I/61vEZfc4ezL.jpg",
  "https://html.romsons.net.in/domestic/products/images_product/intra_cath.png",
  "https://m.media-amazon.com/images/I/51Kkw3KQ1CL._AC_UY1100_.jpg",
  "https://m.media-amazon.com/images/I/71ldZfchNpL._AC_UF1000,1000_QL80_.jpg",
  "https://html.romsons.net.in/international/products/images_product/oxy_lock.png"
];

const generateProducts = (brandName) => {
  return Array.from({ length: 9 }).map((_, index) => ({
    id: index + 1,
    name: `${brandName} Product ${index + 1}`,
    image: randomImages[index % randomImages.length]
  }));
};

export const brandsData = {
  "romson": {
    title: "Romson",
    subtitle: "Sustaining the life force",
    description: "Details for Romson.",
    heroImage: "https://images.pexels.com/photos/40767415/pexels-photo-40767415.jpeg",
    products: generateProducts("Romson")
  },
  "cmz-surgical-instruments": {
    title: "CMZ Surgical Instruments",
    subtitle: "Surgical Instruments",
    description: "Details for CMZ.",
    heroImage: "https://images.pexels.com/photos/40767415/pexels-photo-40767415.jpeg",
    products: generateProducts("CMZ")
  },
  "avi-healthcare-pvt-ltd": {
    title: "AVI Healthcare Pvt Ltd",
    subtitle: "Manufacturing Medical Equipments Globally",
    description: "Details for AVI Healthcare.",
    heroImage: "https://images.pexels.com/photos/40767415/pexels-photo-40767415.jpeg",
    products: [
      { id: 1, name: "AVINA Bubble CPAP | HFNC", image: randomImages[0] },
      { id: 2, name: "IW4000 Infant Warmer", image: randomImages[1] },
      { id: 3, name: "IW4000A Infant Warmer", image: randomImages[2] },
      { id: 4, name: "IW4000S Infant Warmer", image: randomImages[3] },
      { id: 5, name: "IW5000 Infant Warmer", image: randomImages[4] },
      { id: 6, name: "IW6000 Advanced Infant Warmer", image: randomImages[5] },
      { id: 7, name: "Viha DV10 ICU Ventilator", image: randomImages[6] },
      { id: 8, name: "Viha DV10 Neonatal Ventilator", image: randomImages[7] },
      { id: 9, name: "Viha DV10+ ICU Ventilator", image: randomImages[8] },
    ]
  },
  "anand-suction-machines": {
    title: "Anand Suction Machines",
    subtitle: "Anand",
    description: "Details for Anand.",
    heroImage: "https://images.pexels.com/photos/40767415/pexels-photo-40767415.jpeg",
    products: generateProducts("Anand")
  },
  "delta-medical-corporation": {
    title: "Delta Medical Corporation",
    subtitle: "Delta",
    description: "Details for Delta.",
    heroImage: "https://images.pexels.com/photos/40767415/pexels-photo-40767415.jpeg",
    products: generateProducts("Delta")
  },
  "asemp-hospital-furniture-and-ot-lights": {
    title: "ASEMP Hospital Furniture and OT Lights",
    subtitle: "ASEMP",
    description: "Details for ASEMP Furniture.",
    heroImage: "https://images.pexels.com/photos/40767415/pexels-photo-40767415.jpeg",
    products: generateProducts("ASEMP Furniture")
  },
  "asemp-hospital-clothing": {
    title: "ASEMP Hospital Clothing",
    subtitle: "ASEMP",
    description: "Details for ASEMP Clothing.",
    heroImage: "https://images.pexels.com/photos/40767415/pexels-photo-40767415.jpeg",
    products: generateProducts("ASEMP Clothing")
  },
  "paul-breathing-anesthesia-machines": {
    title: "Paul Breathing Anesthesia Machines",
    subtitle: "brego",
    description: "Details for Paul Breathing.",
    heroImage: "https://images.pexels.com/photos/40767415/pexels-photo-40767415.jpeg",
    products: generateProducts("Paul Breathing")
  },
  "soclean": {
    title: "SoClean",
    subtitle: "Biomedical Waste Solutions",
    description: "Details for SoClean.",
    heroImage: "https://images.pexels.com/photos/40767415/pexels-photo-40767415.jpeg",
    products: generateProducts("SoClean")
  },
  "diamond-bp-machine": {
    title: "Diamond BP Machine",
    subtitle: "Diamond",
    description: "Details for Diamond.",
    heroImage: "https://images.pexels.com/photos/40767415/pexels-photo-40767415.jpeg",
    products: generateProducts("Diamond")
  },
  "s.cure": {
    title: "S.cure",
    subtitle: "motion to your life",
    description: "Details for S.cure.",
    heroImage: "https://images.pexels.com/photos/40767415/pexels-photo-40767415.jpeg",
    products: generateProducts("S.cure")
  },
  "perfecxa": {
    title: "Perfecxa",
    subtitle: "Medical Equipments",
    description: "Details for Perfecxa.",
    heroImage: "https://images.pexels.com/photos/40767415/pexels-photo-40767415.jpeg",
    products: generateProducts("Perfecxa")
  }
};