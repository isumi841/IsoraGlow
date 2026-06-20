import { FiSearch, FiHeart, FiShoppingBag, FiUser, FiShield, FiCheckCircle, FiLock } from 'react-icons/fi';

function App() {
  const categories = [
    'Skin Care',
    'Hair Care',
    'Body Care',
    'Makeup',
    'Fragrance',
    "Men's Care",
  ];

  const categoryCards = [
    { name: 'Skin Care', emoji: '🧴' },
    { name: 'Hair Care', emoji: '💇‍♀️' },
    { name: 'Body Care', emoji: '🛁' },
    { name: 'Makeup', emoji: '💄' },
    { name: 'Fragrance', emoji: '🌸' },
    { name: "Men's Care", emoji: '👨' },
  ];

  const skinTypes = [
    {
      name: 'Dry Skin',
      description: 'Deep hydration with nourishing ingredients to restore softness and comfort.',
    },
    {
      name: 'Oily Skin',
      description: 'Lightweight mattifying care that balances shine while preserving glow.',
    },
    {
      name: 'Combination Skin',
      description: 'Targeted dual-action formulas for even tone and balanced texture.',
    },
    {
      name: 'Sensitive Skin',
      description: 'Gentle, calming botanicals that soothe and strengthen delicate skin.',
    },
    {
      name: 'Acne-Prone Skin',
      description: 'Purifying treatments that clarify pores while supporting skin resilience.',
    },
    {
      name: 'Normal Skin',
      description: 'Everyday luxury essentials that maintain radiance and smooth texture.',
    },
  ];

  const discountProducts = [
    {
      name: 'Luxe Radiance Serum',
      oldPrice: '₹3,200',
      price: '₹2,560',
      discount: '20%',
    },
    {
      name: 'Velvet Nourish Cream',
      oldPrice: '₹2,800',
      price: '₹2,240',
      discount: '20%',
    },
    {
      name: 'Silk Glow Toner',
      oldPrice: '₹1,900',
      price: '₹1,520',
      discount: '20%',
    },
  ];

  const specialOffers = [
    {
      name: 'Moonlit Renewal Cream',
      oldPrice: '₹4,100',
      price: '₹3,120',
      discount: '30%',
    },
    {
      name: 'Velvet Glow Elixir',
      oldPrice: '₹3,400',
      price: '₹2,720',
      discount: '20%',
    },
    {
      name: 'Silk Radiance Mask',
      oldPrice: '₹3,000',
      price: '₹2,250',
      discount: '25%',
    },
    {
      name: 'Botanical Dew Serum',
      oldPrice: '₹2,700',
      price: '₹2,025',
      discount: '25%',
    },
  ];

  const bestSellers = [
    {
      name: 'Renewal Eye Balm',
      category: 'Eye Care',
      rating: '★★★★★',
      price: '₹2,900',
    },
    {
      name: 'Luxe Glow Serum',
      category: 'Face Care',
      rating: '★★★★★',
      price: '₹3,200',
    },
    {
      name: 'Velvet Dew Cream',
      category: 'Moisturizer',
      rating: '★★★★★',
      price: '₹3,050',
    },
    {
      name: 'Botanical Cleansing Oil',
      category: 'Cleanser',
      rating: '★★★★★',
      price: '₹2,450',
    },
    {
      name: 'Silk Radiance Mask',
      category: 'Mask',
      rating: '★★★★★',
      price: '₹2,650',
    },
    {
      name: 'Glow Ritual Set',
      category: 'Ritual Kit',
      rating: '★★★★★',
      price: '₹4,800',
    },
    {
      name: 'Pure Calm Essence',
      category: 'Toner',
      rating: '★★★★★',
      price: '₹2,350',
    },
    {
      name: 'Midnight Recovery Mist',
      category: 'Mist',
      rating: '★★★★★',
      price: '₹2,150',
    },
  ];

  const newArrivals = [
    { name: 'Nourish Elixir', price: '₹2,900' },
    { name: 'Midnight Recovery Mist', price: '₹2,150' },
    { name: 'Radiant Day Cream', price: '₹3,300' },
    { name: 'Satin Lip Serum', price: '₹2,650' },
  ];

  const testimonials = [
    {
      name: 'Mira Patel',
      text: 'The texture feels luxurious and my skin looks radiant every morning.',
    },
    {
      name: 'Aarav Singh',
      text: 'Beautiful packaging, soft scent and easy on sensitive skin.',
    },
    {
      name: 'Ananya Roy',
      text: 'IsoraGlow brought the spa experience home. My favorite skincare brand.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5EFE8] text-[#4A3428]">
      <div className="bg-[#4A3428] text-white text-xs uppercase tracking-[0.24em] overflow-hidden">
        <div className="marquee whitespace-nowrap py-2 text-center">
          <span className="mx-8">Authentic Beauty Products</span>
          <span className="mx-8">Islandwide Delivery Available</span>
          <span className="mx-8">Premium Skincare & Beauty Collection</span>
          <span className="mx-8">Cash On Delivery Available</span>
          <span className="mx-8">Authentic Beauty Products</span>
          <span className="mx-8">Islandwide Delivery Available</span>
          <span className="mx-8">Premium Skincare & Beauty Collection</span>
          <span className="mx-8">Cash On Delivery Available</span>
        </div>
      </div>

      <header className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="text-2xl luxury-heading tracking-[0.24em]">IsoraGlow</div>
        <nav className="flex flex-wrap items-center justify-center gap-4 text-sm uppercase tracking-[0.18em] text-[#4A3428]/80">
          {['Home', 'Shop', 'Categories', 'Skin Types', 'About', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} className="transition hover:text-[#8B6B52]">
              {item}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-4 text-[#4A3428] text-xl">
          <button aria-label="Search" className="transition-colors duration-300 hover:text-[#8B6B52]">
            <FiSearch size={22} />
          </button>
          <button aria-label="Wishlist" className="transition-colors duration-300 hover:text-[#8B6B52]">
            <FiHeart size={22} />
          </button>
          <button aria-label="Cart" className="transition-colors duration-300 hover:text-[#8B6B52]">
            <FiShoppingBag size={22} />
          </button>
          <button aria-label="Account" className="transition-colors duration-300 hover:text-[#8B6B52]">
            <FiUser size={22} />
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 pb-16 space-y-20">
        <section className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-3 rounded-full bg-[#D8C2AF] px-4 py-2 text-sm uppercase tracking-[0.2em] text-[#4A3428]/90 shadow-sm">
              Luxury Skincare Collection
            </div>
            <div className="space-y-6">
              <h1 className="modern-heading text-5xl md:text-6xl font-bold leading-tight text-[#4A3428]">Glow Naturally. Feel Beautiful.</h1>
              <p className="max-w-xl text-base leading-8 text-[#4A3428]/80">Discover premium skincare essentials crafted to nourish, brighten, and restore your skin. Every formula blends modern science with soothing botanicals for a luminous, elegant glow.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[24px] border border-[#D8C2AF]/70 bg-[#FFF8F0] p-5 shadow-sm">
                <p className="text-sm uppercase tracking-[0.22em] text-[#8B6B52]">Botanical Radiance</p>
                <p className="mt-3 text-sm leading-7 text-[#4A3428]/70">Skin-loving formulas with restorative moisture and softening glow.</p>
              </div>
              <div className="rounded-[24px] border border-[#D8C2AF]/70 bg-[#FFF8F0] p-5 shadow-sm">
                <p className="text-sm uppercase tracking-[0.22em] text-[#8B6B52]">Refined Luxury</p>
                <p className="mt-3 text-sm leading-7 text-[#4A3428]/70">A premium ritual that feels elegant, gentle, and distinctly sophisticated.</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-4">
              <button className="inline-flex items-center justify-center rounded-full bg-[#8B6B52] px-8 py-3 text-sm uppercase tracking-[0.2em] text-white shadow-lg transition hover:bg-[#4A3428]">Shop Now</button>
              <button className="inline-flex items-center justify-center rounded-full border border-[#4A3428] bg-white/90 px-8 py-3 text-sm uppercase tracking-[0.2em] text-[#4A3428] transition hover:border-[#8B6B52]">Explore Rituals</button>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-[#F5EFE8] via-[#E9D8C8] to-[#D8C2AF] p-8 shadow-[0_30px_80px_rgba(138,100,73,0.16)]">
            <div className="absolute left-0 top-0 h-40 w-40 -translate-x-1/3 -translate-y-1/3 rounded-full bg-[#FFF4EA]/80 blur-3xl"></div>
            <div className="absolute right-0 bottom-0 h-44 w-44 translate-x-1/4 translate-y-1/4 rounded-full bg-[#8B6B52]/10 blur-3xl"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.85),transparent_40%)]"></div>
            <div className="relative grid gap-6 rounded-[34px] border border-white/70 bg-[#F9F1E8]/90 p-6 shadow-[0_25px_55px_rgba(138,100,73,0.12)]">
              <div className="absolute -left-8 top-10 flex flex-col items-center gap-4">
                <div className="flex h-32 w-24 flex-col items-center justify-center rounded-[32px] bg-[#E9D8C8] shadow-[0_20px_45px_rgba(138,100,73,0.12)]">
                  <div className="h-24 w-12 rounded-full bg-[#F5EFE8] shadow-inner"></div>
                </div>
                <div className="h-20 w-16 rounded-[26px] bg-[#D8C2AF]/90 shadow-[0_15px_30px_rgba(138,100,73,0.12)]"></div>
              </div>
              <div className="absolute right-0 top-24 flex flex-col items-center gap-4">
                <div className="h-28 w-16 rounded-[26px] bg-[#F5EFE8] shadow-[0_15px_30px_rgba(138,100,73,0.12)]"></div>
                <div className="h-24 w-24 rounded-full bg-[#C9A27D]/80 shadow-[0_18px_35px_rgba(138,100,73,0.14)]"></div>
              </div>
              <div className="relative flex flex-col items-center justify-center gap-6 py-10 text-center">
                <div className="h-20 w-20 rounded-full border border-[#D8C2AF]/60 bg-[#fffaf3] shadow-[0_20px_40px_rgba(138,100,73,0.08)]"></div>
                <div className="space-y-3 px-6">
                  <p className="text-sm uppercase tracking-[0.22em] text-[#8B6B52]">Featured set</p>
                  <h3 className="modern-heading text-3xl font-bold text-[#4A3428]">Luminous Serum Trio</h3>
                  <p className="text-sm leading-7 text-[#4A3428]/70">A sculptural skincare reveal with radiance-boosting serum, dew mist, and restorative lotion.</p>
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-[24px] border border-[#D8C2AF]/70 bg-[#FFF4EA] p-4 text-center shadow-sm">
                  <div className="mx-auto mb-4 h-28 w-20 rounded-[28px] bg-[#E9D8C8]"></div>
                  <p className="text-sm font-semibold text-[#4A3428]">Glow Elixir</p>
                </div>
                <div className="rounded-[24px] border border-[#D8C2AF]/70 bg-[#FFF4EA] p-4 text-center shadow-sm">
                  <div className="mx-auto mb-4 h-24 w-24 rounded-full bg-[#C9A27D]/80"></div>
                  <p className="text-sm font-semibold text-[#4A3428]">Velvet Dew Cream</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="categories" className="space-y-8 bg-[#F5EFE8] px-0 py-0">
          <div className="rounded-[32px] bg-[#F5EFE8] p-6 md:p-8">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-[#8B6B52]">Categories</p>
                <h2 className="modern-heading text-3xl text-[#4A3428]">Shop By Category</h2>
              </div>
              <p className="max-w-2xl text-sm leading-7 text-[#4A3428]/75">Discover premium beauty essentials curated for every need.</p>
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categoryCards.map((item) => (
              <div key={item.name} className="group overflow-hidden rounded-[28px] border border-transparent bg-white p-6 shadow-[0_20px_40px_rgba(74,52,40,0.08)] transition duration-300 ease-out hover:-translate-y-1 hover:shadow-2xl hover:border-[#C9A27D]">
                <div className="mb-6 overflow-hidden rounded-[24px] bg-[#F5EFE8] p-5">
                  <div className="relative flex h-48 items-center justify-center rounded-[24px] bg-gradient-to-br from-[#fffaf1] to-[#f4e7dc]">
                    <div className="absolute left-0 top-0 h-20 w-20 rounded-full bg-[#D8C2AF]/70 blur-3xl"></div>
                    <div className="absolute right-0 bottom-8 h-24 w-24 rounded-full bg-[#C9A27D]/20 blur-3xl"></div>
                    <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-[20px] bg-white shadow-[0_15px_30px_rgba(138,100,73,0.12)]">
                      <span className="text-4xl">{item.emoji}</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <h3 className="modern-heading text-xl font-bold text-[#4A3428]">{item.name}</h3>
                  <p className="text-sm leading-7 text-[#4A3428]/75">Shop the finest essentials that elevate your ritual with luxurious care.</p>
                  <button className="inline-flex items-center rounded-full bg-[#FFF8F0] px-4 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#4A3428] transition duration-300 ease-out hover:bg-[#F5EFE8] hover:text-[#8B6B52]">
                    Explore Collection <span className="ml-2">→</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="skin-types" className="space-y-8 bg-[#F5EFE8] px-0 py-0">
          <div className="rounded-[32px] bg-[#F5EFE8] p-6 md:p-8">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-[#8B6B52]">Skin Types</p>
                <h2 className="modern-heading text-3xl text-[#4A3428]">Shop By Skin Type</h2>
              </div>
              <p className="max-w-2xl text-sm leading-7 text-[#4A3428]/75">Find products tailored to your skin's unique needs.</p>
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {skinTypes.map((type) => (
              <div key={type.name} className="group overflow-hidden rounded-[32px] border border-transparent bg-white p-6 shadow-[0_20px_40px_rgba(74,52,40,0.08)] transition duration-300 ease-out hover:-translate-y-1 hover:shadow-2xl hover:border-[#C9A27D]">
                <div className="mb-6 flex justify-center">
                  <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-[#F5EFE8] shadow-[0_20px_40px_rgba(74,52,40,0.08)]">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#fffaf1] to-[#d8c2af] opacity-90"></div>
                    <div className="relative h-20 w-20 rounded-full bg-white shadow-[0_10px_25px_rgba(74,52,40,0.08)]"></div>
                  </div>
                </div>
                <h3 className="modern-heading text-xl font-bold text-[#4A3428]">{type.name}</h3>
                <p className="mt-3 text-sm leading-7 text-[#4A3428]/75">{type.description}</p>
                <button className="mt-6 inline-flex items-center justify-center rounded-full bg-[#FFF8F0] px-4 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#4A3428] transition duration-300 ease-out hover:bg-[#F5EFE8] hover:text-[#8B6B52]">
                  Shop Now
                </button>
              </div>
            ))}
          </div>
        </section>

        <section id="special-offers" className="space-y-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-[#8B6B52]">Special Offers</p>
              <h2 className="modern-heading text-3xl text-[#4A3428]">Limited-time deals on your favourite beauty essentials.</h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-[#4A3428]/75">Discover premium skincare offers crafted for every ritual and skin goal.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {specialOffers.map((item) => (
              <div key={item.name} className="group relative overflow-hidden rounded-[32px] border border-[#D8C2AF]/60 bg-white p-6 shadow-[0_20px_40px_rgba(74,52,40,0.08)] transition duration-300 ease-out hover:-translate-y-1 hover:shadow-2xl">
                <div className="relative mb-6 h-64 overflow-hidden rounded-[28px] bg-[#F5EFE8]">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(201,162,125,0.2),transparent_40%)]"></div>
                  <div className="absolute right-4 top-4 rounded-full bg-[#8B6B52] px-3 py-1 text-xs uppercase tracking-[0.2em] text-white">{item.discount} OFF</div>
                  <div className="absolute inset-x-8 bottom-8 h-32 rounded-[28px] bg-[#FFF8F0] shadow-inner"></div>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-lg font-semibold text-[#4A3428]">{item.name}</h3>
                  <button aria-label="Add to wishlist" className="text-[#8B6B52] transition hover:text-[#4A3428]">
                    <FiHeart size={20} />
                  </button>
                </div>
                <div className="mt-4 flex items-center gap-3 text-sm text-[#4A3428]/70">
                  <span className="line-through">{item.oldPrice}</span>
                  <span className="text-lg font-semibold text-[#4A3428]">{item.price}</span>
                </div>
                <button className="mt-6 w-full rounded-full bg-[#8B6B52] px-4 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#4A3428]">Add to Cart</button>
              </div>
            ))}
          </div>
        </section>

        <section id="best-sellers" className="space-y-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-[#8B6B52]">Best Sellers</p>
              <h2 className="modern-heading text-3xl text-[#4A3428]">Most loved products by our customers.</h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-[#4A3428]/75">Shop the most cherished premium essentials, beautifully curated for every ritual.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {bestSellers.map((product) => (
              <div key={product.name} className="group relative overflow-hidden rounded-[32px] border border-[#D8C2AF]/60 bg-white p-6 shadow-[0_20px_40px_rgba(74,52,40,0.08)] transition duration-300 ease-out hover:-translate-y-1 hover:shadow-2xl">
                <div className="relative mb-6 h-64 overflow-hidden rounded-[28px] bg-[#F5EFE8]">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(201,162,125,0.2),transparent_40%)]"></div>
                  <div className="absolute left-6 top-6 rounded-full bg-[#8B6B52] px-3 py-1 text-xs uppercase tracking-[0.2em] text-white">{product.category}</div>
                  <div className="absolute inset-x-6 bottom-6 h-32 rounded-[28px] bg-[#FFF8F0] shadow-inner"></div>
                  <button className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4A3428] px-4 py-2 text-xs uppercase tracking-[0.16em] text-white shadow-lg transition group-hover:flex">Quick View</button>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-[#4A3428]">{product.name}</h3>
                    <p className="mt-2 text-sm uppercase tracking-[0.16em] text-[#8B6B52]">{product.category}</p>
                    <p className="mt-3 text-sm text-[#C9A27D]">{product.rating}</p>
                  </div>
                  <button aria-label="Add to wishlist" className="text-[#8B6B52] transition hover:text-[#4A3428]">
                    <FiHeart size={20} />
                  </button>
                </div>
                <div className="mt-6 text-lg font-semibold text-[#4A3428]">{product.price}</div>
                <button className="mt-6 w-full rounded-full bg-[#8B6B52] px-4 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#4A3428]">Add to Cart</button>
              </div>
            ))}
          </div>
        </section>

        <section id="new-arrivals" className="space-y-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-[#8B6B52]">New Arrivals</p>
              <h2 className="modern-heading text-3xl text-[#4A3428]">Fresh additions to our beauty collection.</h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-[#4A3428]/75">Discover the latest premium arrivals designed for luminous skin and modern rituals.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {newArrivals.map((product) => (
              <div key={product.name} className="group relative overflow-hidden rounded-[32px] border border-[#D8C2AF]/60 bg-white p-6 shadow-[0_20px_40px_rgba(74,52,40,0.08)] transition duration-300 ease-out hover:-translate-y-1 hover:shadow-2xl">
                <div className="relative mb-6 h-64 overflow-hidden rounded-[28px] bg-[#F5EFE8]">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(201,162,125,0.2),transparent_40%)]"></div>
                  <div className="absolute left-4 top-4 rounded-full bg-[#D8C2AF] px-3 py-1 text-xs uppercase tracking-[0.2em] text-[#4A3428]">NEW</div>
                  <div className="absolute inset-x-6 bottom-6 h-32 rounded-[28px] bg-[#FFF8F0] shadow-inner"></div>
                </div>
                <h3 className="text-lg font-semibold text-[#4A3428]">{product.name}</h3>
                <div className="mt-4 text-lg font-semibold text-[#4A3428]">{product.price}</div>
                <button className="mt-6 w-full rounded-full bg-[#8B6B52] px-4 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#4A3428]">Add to Cart</button>
              </div>
            ))}
          </div>
        </section>

        <section id="why-choose-isoraglow" className="space-y-8 bg-[#F5EFE8] rounded-[32px] border border-[#D8C2AF]/60 p-8 shadow-sm">
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.24em] text-[#8B6B52]">Why Choose IsoraGlow</p>
            <h2 className="modern-heading text-3xl text-[#4A3428]">Why Choose IsoraGlow</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            <div className="group rounded-[28px] border border-[#E7D6C3] bg-white p-6 text-center transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#F5EFE8] text-2xl text-[#8B6B52]"><FiShield size={28} /></div>
              <h3 className="text-lg font-semibold text-[#4A3428]">100% Authentic Products</h3>
              <p className="mt-3 text-sm leading-7 text-[#4A3428]/75">Every item is sourced with care to ensure premium quality and genuine luxury.</p>
            </div>
            <div className="group rounded-[28px] border border-[#E7D6C3] bg-white p-6 text-center transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#F5EFE8] text-2xl text-[#8B6B52]"><FiCheckCircle size={28} /></div>
              <h3 className="text-lg font-semibold text-[#4A3428]">Dermatologist Tested</h3>
              <p className="mt-3 text-sm leading-7 text-[#4A3428]/75">Formulas are carefully vetted for comfort, effectiveness, and skin-loving results.</p>
            </div>
            <div className="group rounded-[28px] border border-[#E7D6C3] bg-white p-6 text-center transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#F5EFE8] text-2xl text-[#8B6B52]"><FiHeart size={28} /></div>
              <h3 className="text-lg font-semibold text-[#4A3428]">Cruelty Free</h3>
              <p className="mt-3 text-sm leading-7 text-[#4A3428]/75">We believe beauty should be kind, with products never tested on animals.</p>
            </div>
            <div className="group rounded-[28px] border border-[#E7D6C3] bg-white p-6 text-center transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#F5EFE8] text-2xl text-[#8B6B52]"><FiLock size={28} /></div>
              <h3 className="text-lg font-semibold text-[#4A3428]">Secure Payments</h3>
              <p className="mt-3 text-sm leading-7 text-[#4A3428]/75">Checkout with confidence using trusted, secure payment methods.</p>
            </div>
          </div>
        </section>

        <section id="discount-products" className="space-y-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-[#8B6B52]">Limited Time</p>
              <h2 className="modern-heading text-3xl text-[#4A3428]">Discounted Favorites</h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-[#4A3428]/75">Save on curated essentials that deliver radiant results, now with exclusive savings.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {discountProducts.map((item) => (
              <div key={item.name} className="group relative overflow-hidden rounded-[32px] border border-[#D8C2AF]/60 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <div className="absolute right-6 top-6 rounded-full bg-[#8B6B52] px-3 py-1 text-xs uppercase tracking-[0.2em] text-white">{item.discount} OFF</div>
                <div className="mb-6 h-56 rounded-[28px] bg-[#F0E6DA] p-4">
                  <div className="h-full rounded-[28px] border border-[#D8C2AF] bg-[#D8C2AF]/10"></div>
                </div>
                <h3 className="text-xl font-semibold text-[#4A3428]">{item.name}</h3>
                <div className="mt-4 flex items-center gap-3 text-sm text-[#4A3428]/70">
                  <span className="line-through">{item.oldPrice}</span>
                  <span className="text-[#4A3428] font-semibold">{item.price}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="features" className="rounded-[32px] border border-[#D8C2AF]/70 bg-[#D8C2AF]/10 p-8 shadow-sm">
          <div className="grid gap-8 md:grid-cols-4">
            {['Authentic Products', 'Dermatologist Tested', 'Cruelty Free', 'Secure Payments'].map((feature) => (
              <div key={feature} className="flex flex-col gap-4 rounded-[28px] bg-white/90 p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#8B6B52]/10 text-2xl text-[#8B6B52]">?</div>
                <h3 className="text-lg font-semibold text-[#4A3428]">{feature}</h3>
                <p className="text-sm leading-7 text-[#4A3428]/70">Enhancing your ritual with premium care, confidence, and responsible luxury.</p>
              </div>
            ))}
          </div>
        </section>

        <section id="reviews" className="space-y-8">
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.24em] text-[#8B6B52]">Testimonials</p>
            <h2 className="modern-heading text-3xl text-[#4A3428]">Loved by Customers</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <div key={item.name} className="rounded-[28px] border border-[#D8C2AF]/60 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <p className="text-sm leading-7 text-[#4A3428]/80">“{item.text}”</p>
                <div className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-[#8B6B52]">{item.name}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="newsletter" className="rounded-[32px] border border-[#D8C2AF]/70 bg-[#8B6B52] p-10 text-white shadow-xl">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-[#F5EFE8]/90">Newsletter</p>
              <h2 className="mt-3 text-3xl modern-heading">Subscribe & Save 10%</h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-[#F5EFE8]/80">Join the IsoraGlow family for early access to launches, exclusive offers, and beauty rituals crafted for glowing skin.</p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <input type="email" placeholder="Enter your email" className="w-full rounded-full border border-white/30 bg-white/15 px-5 py-4 text-sm text-white outline-none placeholder:text-white/70" />
              <button className="rounded-full bg-[#F5EFE8] px-6 py-4 text-sm font-semibold text-[#4A3428] transition hover:bg-[#D8C2AF]">Subscribe</button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#D8C2AF]/60 bg-[#F5EFE8] py-16">
        <div className="max-w-7xl mx-auto px-6 grid gap-10 md:grid-cols-2 xl:grid-cols-5">
          <div className="space-y-4">
            <div className="text-2xl modern-heading tracking-[0.24em]">IsoraGlow</div>
            <p className="max-w-sm text-sm leading-7 text-[#4A3428]/75">Luxury skincare made for modern beauty rituals. Crafted with premium ingredients and curated for luminous skin.</p>
            <div className="space-y-2 text-sm leading-7 text-[#4A3428]/75">
              <div>Phone: +91 98765 43210</div>
              <div>WhatsApp: +91 98765 43210</div>
              <div>Email: hello@isoraglow.com</div>
              <div>Address: 121 Luxe Avenue, Mumbai</div>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm uppercase tracking-[0.24em] text-[#8B6B52]">Categories</h3>
            <ul className="space-y-2 text-sm text-[#4A3428]/75">
              {categories.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm uppercase tracking-[0.24em] text-[#8B6B52]">Customer Service</h3>
            <ul className="space-y-2 text-sm text-[#4A3428]/75">
              <li>Help Center</li>
              <li>Track Order</li>
              <li>Returns</li>
              <li>Gift Cards</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm uppercase tracking-[0.24em] text-[#8B6B52]">Policies</h3>
            <ul className="space-y-2 text-sm text-[#4A3428]/75">
              <li>Privacy Policy</li>
              <li>Shipping Policy</li>
              <li>Terms of Service</li>
              <li>Payment Security</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm uppercase tracking-[0.24em] text-[#8B6B52]">Follow Us</h3>
            <div className="flex flex-wrap gap-3 text-[#4A3428]/75">
              <span className="rounded-full border border-[#4A3428]/20 bg-white/80 px-4 py-2">Instagram</span>
              <span className="rounded-full border border-[#4A3428]/20 bg-white/80 px-4 py-2">Facebook</span>
              <span className="rounded-full border border-[#4A3428]/20 bg-white/80 px-4 py-2">Pinterest</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
