export type ServiceActivity = {
  title: string;
  arabic: string;
  image: string;
  imageAlt: string;
  category: string;
};

const serviceActivityOrder = [
  "Tanks & Containers Cleaning Services",
  "Sewage & Drainage Contracting",
  "Swimming Pools Installation Works",
];

export const serviceActivities: ServiceActivity[] = [
  {
    title: "Plumbing & Sanitary Installation",
    arabic: "تركيب الأدوات والتمديدات الصحية",
    image: "/images/serpentine/plumbing.webp",
    imageAlt: "Illustrative plumbing and sanitary installation at a Dubai property",
    category: "Plumbing & Sanitary",
  },
  {
    title: "Tanks & Containers Cleaning Services",
    arabic: "خدمات تنظيف الخزانات والحاويات",
    image: "/images/serpentine/tank-cleaning.webp",
    imageAlt: "Illustrative worker pressure-washing the interior of a GRP tank",
    category: "Tanks & Containers",
  },
  {
    title: "Sewage & Drainage Contracting",
    arabic: "مقاولات إنشاء شبكات ومحطات الصرف الصحي وإصلاحها",
    image: "/images/serpentine/drainage.webp",
    imageAlt: "Illustrative sump pit cleaning with a vacuum hose and safety barricades",
    category: "Sewage & Drainage",
  },
  {
    title:
      "Air-Conditioning, Ventilations & Air Filtration Systems Installation & Maintenance",
    arabic: "تركيب أنظمة التكييف والتهوية وتنقية الهواء وصيانتها",
    image: "/images/serpentine/hvac.webp",
    imageAlt: "Illustrative technician servicing an air filtration system",
    category: "Air-Conditioning & Filtration",
  },
  {
    title: "Floor & Wall Tiling Works",
    arabic: "أعمال تبليط الأرضيات والجدران",
    image: "/images/serpentine/tiling.webp",
    imageAlt: "Illustrative technician setting blue-gray wall tiles",
    category: "Floor & Wall Tiling",
  },
  {
    title: "Building Cleaning Services",
    arabic: "خدمات تنظيف المباني والمساكن",
    image: "/images/serpentine/building-cleaning.webp",
    imageAlt: "Illustrative facade cleaning at a modern Dubai building",
    category: "Building Cleaning",
  },
  {
    title: "Electromechanical Equipment Installation & Maintenance",
    arabic: "أعمال تركيب المعدات الكهروميكانيكية وصيانتها",
    image: "/images/serpentine/electromechanical.webp",
    imageAlt: "Illustrative technician inspecting a pump motor and control equipment",
    category: "Electromechanical Equipment",
  },
  {
    title: "Swimming Pools Installation Works",
    arabic: "أعمال تركيب أحواض السباحة",
    image: "/images/serpentine/pool-installation.webp",
    imageAlt: "Illustrative pool installation work at a UAE villa",
    category: "Swimming Pool Installation",
  },
  {
    title: "Plaster Works",
    arabic: "أعمال البلاستر",
    image: "/images/serpentine/plaster.webp",
    imageAlt: "Illustrative plastering work on an interior wall",
    category: "Plaster Works",
  },
  {
    title: "Painting Contracting",
    arabic: "أعمال الأصباغ والدهانات",
    image: "/images/serpentine/painting.webp",
    imageAlt: "Illustrative interior painting work at a UAE property",
    category: "Painting Contracting",
  },
].sort((left, right) => {
  const leftPriority = serviceActivityOrder.indexOf(left.title);
  const rightPriority = serviceActivityOrder.indexOf(right.title);
  const leftOrder = leftPriority === -1 ? serviceActivityOrder.length : leftPriority;
  const rightOrder = rightPriority === -1 ? serviceActivityOrder.length : rightPriority;

  return leftOrder - rightOrder;
});

export const additionalGalleryActivities = [
  {
    title: "High Pressure Jetting",
    category: "Drain jetting and blockage clearing",
    image: "/images/serpentine/high-pressure-jetting.webp",
    imageAlt: "Illustrative jetting nozzle clearing a drain pipe",
  },
  {
    title: "Swimming Pool Tiles & Maintenance",
    category: "Mosaic tiles, epoxy grouting, waterproofing and renovation",
    image: "/images/serpentine/pool-tiles.webp",
    imageAlt: "Illustrative blue mosaic tile installation in a swimming pool",
  },
  {
    title: "Swimming Pool System & Maintenance",
    category: "Pump, filters, chlorination, lights, piping and controls",
    image: "/images/serpentine/pool-system.webp",
    imageAlt: "Illustrative technician servicing a pool pump and filter system",
  },
];

const galleryActivityOrder = [
  "Tanks & Containers Cleaning Services",
  "Sewage & Drainage Contracting",
  "Swimming Pools Installation Works",
  "Swimming Pool Tiles & Maintenance",
  "Swimming Pool System & Maintenance",
  "Plumbing & Sanitary Installation",
  "Electromechanical Equipment Installation & Maintenance",
  "Air-Conditioning, Ventilations & Air Filtration Systems Installation & Maintenance",
  "High Pressure Jetting",
  "Building Cleaning Services",
  "Floor & Wall Tiling Works",
  "Plaster Works",
  "Painting Contracting",
];

export const galleryActivities = [
  ...serviceActivities.map(({ title, category, image, imageAlt }) => ({
    title,
    category,
    image,
    imageAlt,
  })),
  ...additionalGalleryActivities,
].sort((left, right) => {
  const leftPriority = galleryActivityOrder.indexOf(left.title);
  const rightPriority = galleryActivityOrder.indexOf(right.title);
  const leftOrder = leftPriority === -1 ? galleryActivityOrder.length : leftPriority;
  const rightOrder = rightPriority === -1 ? galleryActivityOrder.length : rightPriority;

  return leftOrder - rightOrder;
});
