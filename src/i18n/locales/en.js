export default {
  ui: {
    about: 'About', contacts: 'Contacts', categories: 'Categories',
    themeDark: 'Dark theme', themeLight: 'Light theme',
    viewCatalog: 'View the range', city: 'City', phone: 'Phone', email: 'Email', focus: 'Focus',
    benefits: 'Benefits', usage: 'Application', method: 'Method', dosage: 'Dosage', effect: 'Effect',
  },
  hero: {
    title: 'Natural ingredients for pet food and treats',
    tagline: 'Natural. Tasty. Healthy.',
    lead: 'We produce hydrolysates, fats and meal from quality animal raw materials, as well as ready-made supplements and treats for pets.',
    city: 'Dnipro, Ukraine',
    focus: 'Ingredients for pet food and the food industry',
  },
  categories: [
    {
      id: 'hydrolysates',
      title: 'Hydrolysates',
      intro: 'A fermented hydrolysate is made by the controlled breakdown of meat, liver or fish with food-grade enzymes. Complex proteins turn into short peptides, amino acids and nucleotides that are highly digestible and have strong taste and aroma. Form: liquid hydrolysate (thick syrup).',
      highlights: [
        { title: 'Benefits for pet food', items: [
          'Powerful attractant that encourages eating even in picky animals.',
          'Easily digestible protein, suitable for kittens, puppies, senior pets and animals with sensitive digestion.',
          'Natural source of taurine, methionine and lysine.',
          'Clean label ("beef hydrolysate / chicken liver hydrolysate" instead of synthetic additives).',
        ] },
        { title: 'Benefits for the food industry', items: [
          'Flavour enhancer (umami / meat broth).',
          'Higher protein value.',
          'Use in sauces, broths, pâtés, snack seasonings, marinades and functional food.',
        ] },
      ],
      products: [
        {
          name: 'Liver hydrolysate',
          description: 'Liquid chicken liver hydrolysate for wet and dry pet food, sauces and pastes.',
          benefits: [
            'High digestibility (90–98%) and easy digestion.',
            'Strong natural taste and aroma attractant, especially effective for picky cats.',
            'Source of taurine, lysine and methionine: heart, vision, muscle growth, coat, liver detoxification.',
            'Retains vitamins A, D, the B group and folic acid.',
          ],
          usageRows: [
            ['In wet food / pâtés', '2–12%', 'Nutrition + taste'],
            ['In dry food (during mixing)', '1–3%', 'Protein boost'],
            ['Coating on kibble', '0.5–3%', 'Instant increase in palatability'],
            ['In sauces, gravies, pastes', '5–15%', 'Natural liver flavour'],
          ],
        },
        {
          name: 'Fish hydrolysate',
          description: 'Liquid fish hydrolysate with pronounced umami taste and highly digestible protein.',
          benefits: [
            'Protein digestibility of 95–98%.',
            'Strong attractant (umami from glutamic acid, inosinates and nucleotides), especially well accepted by cats.',
            'Source of taurine, lysine and methionine.',
            'Omega-3 (EPA + DHA) when natural fat is present: skin, coat, joints, brain.',
            'Bioavailable minerals: phosphorus, magnesium, selenium, zinc.',
          ],
          usageRows: [
            ['In wet food / pâtés', '2–10%', 'Stronger taste + protein support'],
            ['In dry food (during extrusion)', '1–3%', 'Protein enrichment'],
            ['Coating / palatant on kibble', '0.5–3%', 'Higher food intake'],
            ['In sauces / gravies / treats', '5–15%', 'Natural taste and aroma'],
          ],
        },
      ],
    },
    {
      id: 'fats',
      title: 'Fats',
      products: [
        {
          name: 'Chicken fat for feed',
          description: 'An energy source made from chicken raw material. It melts easily and has a light natural aroma that stimulates appetite. Supports healthy skin, a shiny coat and immunity, and helps absorb the fat-soluble vitamins A, D, E and K: the fat works as a carrier of useful substances.',
        },
        {
          name: 'Fish fat, refined',
          description: 'A highly concentrated source of natural Omega-3 (EPA + DHA) from cold-water ocean fish (sprat, mackerel, herring). Purified from odour, heavy metals and impurities, stable in storage and safe for animals.',
          benefits: [
            'High Omega-3 content: heart, brain, joints.',
            'Improves skin and coat (reduces itching, dandruff, dryness).',
            'Anti-inflammatory action (allergies, dermatitis).',
            'Makes feed more palatable.',
            'Strengthens immunity and metabolism.',
          ],
          usageList: [
            'Coating on kibble: 2–6%',
            'Additive in wet food and pâtés: 1–5%',
            'Production of veterinary complexes and pastes',
          ],
        },
      ],
    },
    {
      id: 'meal',
      title: 'Meat and bone meal',
      products: [
        {
          name: 'Meat and bone meal',
          description: 'High content of digestible protein, amino acids, fats, B vitamins and minerals (calcium, phosphorus, magnesium). Strengthens bones and muscles, improves metabolism and immunity, especially in young animals. Ensures full growth and development.',
        },
      ],
    },
    {
      id: 'pets',
      title: 'Pet products',
      products: [
        {
          name: 'Fish Oil Omega-3',
          description: 'Refined fish oil is the most common form of fish fat for pets. It goes through degumming, neutralisation, deodorisation and molecular distillation to concentrate EPA and DHA and remove toxins. The result is a clear or light-yellow liquid with almost no fishy smell, low contaminant levels (heavy metals, dioxins, PCBs) and better resistance to oxidation.',
          benefits: [
            'Source of Omega-3 (EPA + DHA): anti-inflammatory action, joint support.',
            'Improves skin and coat: less itching, dryness, dandruff and allergic reactions.',
            'Supports immunity, heart and brain, especially for puppies, kittens and older pets.',
            'Easy to dose, well absorbed, almost no fishy taste.',
          ],
        },
        {
          name: 'Krill tincture',
          description: 'A functional Omega-3 concentrate: krill lipid extract combined with refined fish oil. It joins phospholipid Omega-3 from Euphausia superba with triglyceride Omega-3 from marine fish (including Atlantic salmon).',
          benefits: [
            'Dual Omega-3 form (phospholipids + triglycerides): higher bioavailability.',
            'Natural astaxanthin: antioxidant support for cells.',
            'Supports skin, coat, joints and heart.',
            'Gentle extraction technology without organic solvents.',
            'Supports brain development in puppies and kittens (DHA).',
          ],
        },
        {
          name: 'Dog Crunch: chicken mix with liver',
          description: 'Natural treats for dogs. Ingredients: dehydrated chicken meat (easily digestible animal protein for strong muscles), dehydrated chicken liver (B and A vitamins for energy and vision), cereals (long-lasting fullness and healthy digestion), tocopherol (vitamin E) as an antioxidant. Only gently dried ingredients, no unnecessary chemistry.',
          benefits: [
            'Meat duo: high content of natural protein and iron.',
            'Crunchy texture mechanically cleans teeth of plaque.',
            'Natural support for skin, coat and immunity.',
            'Clean composition.',
          ],
          usageList: [
            'During training, as a reward for a completed command.',
            'As a sign of love during the day.',
            'To distract your dog when you need to get on with other things.',
          ],
        },
      ],
    },
  ],
};
