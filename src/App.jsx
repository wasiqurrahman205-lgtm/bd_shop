import { useEffect, useMemo, useState } from 'react'
import {
  ArrowDown, ArrowLeft, ArrowRight, BadgeCheck, Bell, Check, ChevronDown, ChevronRight,
  Clock3, Headphones, Heart, HelpCircle, Home, LogIn, Menu, Minus, PackageCheck,
  Plus, Search, ShieldCheck, ShoppingBag, ShoppingCart, SlidersHorizontal, Sparkles,
  Star, Tag, Truck, UserRound, X, Zap,
} from 'lucide-react'
import { supabase } from './supabase'

const CATEGORIES = [
  { name: 'Electronics', icon: '⌁', tint: 'peach' },
  { name: 'Mobiles & Tablets', icon: '▯', tint: 'blue' },
  { name: 'Fashion', icon: '◉', tint: 'rose' },
  { name: "Men's Clothing", icon: '♧', tint: 'mint' },
  { name: "Women's Clothing", icon: '✿', tint: 'lilac' },
  { name: 'Home & Living', icon: '⌂', tint: 'sand' },
  { name: 'Beauty & Health', icon: '✧', tint: 'pink' },
  { name: 'Groceries', icon: '♧', tint: 'green' },
  { name: 'Sports & Outdoors', icon: '◈', tint: 'sky' },
  { name: 'Toys & Games', icon: '♙', tint: 'yellow' },
]

const PRODUCTS = [
  { id: 1, name: 'Wireless Noise-Cancelling Headphones', category: 'Electronics', price: 2490, oldPrice: 3990, rating: 4.8, reviews: 124, photo: 'photo-1505740420928-5e560c06d30e', badge: 'BEST SELLER', color: 'Black', stock: 18 },
  { id: 2, name: 'Everyday Carry Crossbody Bag', category: 'Fashion', price: 1290, oldPrice: 1890, rating: 4.7, reviews: 89, photo: 'photo-1553062407-98eeb64c6a62', badge: 'TRENDING', color: 'Tan', stock: 24 },
  { id: 3, name: 'Smart Watch Series 8', category: 'Mobiles & Tablets', price: 3290, oldPrice: 4990, rating: 4.9, reviews: 206, photo: 'photo-1523275335684-37898b6baf30', badge: 'FLASH SALE', color: 'Midnight', stock: 11 },
  { id: 4, name: 'Minimal Ceramic Table Lamp', category: 'Home & Living', price: 1790, oldPrice: 2490, rating: 4.6, reviews: 63, photo: 'photo-1507473885765-e6ed057f782c', color: 'Cream', stock: 30 },
  { id: 5, name: 'Hydrating Skincare Essentials Set', category: 'Beauty & Health', price: 990, oldPrice: 1490, rating: 4.8, reviews: 148, photo: 'photo-1608248543803-ba4f8c70ae0b', badge: 'TOP RATED', color: 'Rose', stock: 36 },
  { id: 6, name: 'Classic Everyday Sneakers', category: "Men's Clothing", price: 2190, oldPrice: 3190, rating: 4.5, reviews: 95, photo: 'photo-1542291026-7eec264c27ff', color: 'White', stock: 15 },
  { id: 7, name: 'Linen Blend Relaxed Shirt', category: "Women's Clothing", price: 1450, oldPrice: 1990, rating: 4.7, reviews: 77, photo: 'photo-1598033129183-c4f50c736f10', badge: 'NEW', color: 'Sage', stock: 22 },
  { id: 8, name: 'Portable Bluetooth Speaker', category: 'Electronics', price: 1890, oldPrice: 2790, rating: 4.6, reviews: 112, photo: 'photo-1608043152269-423dbba4e7e1', color: 'Blue', stock: 19 },
  { id: 9, name: 'Premium Daily Tote', category: 'Fashion', price: 1590, oldPrice: 2290, rating: 4.8, reviews: 54, photo: 'photo-1590874103328-eac38a683ce7', color: 'Natural', stock: 14 },
  { id: 10, name: 'Stainless Steel Water Bottle', category: 'Sports & Outdoors', price: 790, oldPrice: 1190, rating: 4.6, reviews: 193, photo: 'photo-1602143407151-7111542de6e8', color: 'Green', stock: 42 },
  { id: 11, name: 'Soft Knit Everyday Cardigan', category: "Women's Clothing", price: 1890, oldPrice: 2690, rating: 4.7, reviews: 66, photo: 'photo-1576566588028-4147f3842f27', badge: 'POPULAR', color: 'Beige', stock: 16 },
  { id: 12, name: 'Wooden Learning Blocks Set', category: 'Toys & Games', price: 890, oldPrice: 1290, rating: 4.9, reviews: 81, photo: 'photo-1596461404969-9ae70f2830c1', color: 'Multi', stock: 28 },
  { id: 13, name: 'Fresh Daily Grocery Box', category: 'Groceries', price: 650, oldPrice: 800, rating: 4.6, reviews: 43, photo: 'photo-1542838132-92c53300491e', color: 'Fresh', stock: 50 },
  { id: 14, name: 'Men’s Essential Cotton Tee', category: "Men's Clothing", price: 690, oldPrice: 990, rating: 4.4, reviews: 122, photo: 'photo-1521572163474-6864f9cf17ab', color: 'Navy', stock: 32 },
  { id: 15, name: 'Slim Protective Phone Case', category: 'Mobiles & Tablets', price: 490, oldPrice: 790, rating: 4.5, reviews: 87, photo: 'photo-1601593346740-925612772716', color: 'Clear', stock: 60 },
]

const taka = (value) => `৳${Number(value).toLocaleString('en-BD')}`
const imageUrl = (photo, width = 560) => `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=${width}&q=85`
const readStored = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
}

function App() {
  const [cart, setCart] = useState(() => readStored('shopbd-cart', []))
  const [wishlist, setWishlist] = useState(() => readStored('shopbd-wishlist', []))
  const [orders, setOrders] = useState(() => readStored('shopbd-orders', []))
  const [user, setUser] = useState(() => readStored('shopbd-user', null))
  const [products, setProducts] = useState(() => readStored('shopbd-products', PRODUCTS))
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [panel, setPanel] = useState('')
  const [activeProduct, setActiveProduct] = useState(null)
  const [toast, setToast] = useState('')
  const [coupon, setCoupon] = useState('')
  const [couponApplied, setCouponApplied] = useState(false)
  const [seconds, setSeconds] = useState(4 * 3600 + 27 * 60 + 15)
  const [slide, setSlide] = useState(0)
  const [sort, setSort] = useState('featured')
  const [mobileMenu, setMobileMenu] = useState(false)

  useEffect(() => localStorage.setItem('shopbd-cart', JSON.stringify(cart)), [cart])
  useEffect(() => localStorage.setItem('shopbd-wishlist', JSON.stringify(wishlist)), [wishlist])
  useEffect(() => localStorage.setItem('shopbd-orders', JSON.stringify(orders)), [orders])
  useEffect(() => localStorage.setItem('shopbd-user', JSON.stringify(user)), [user])
  useEffect(() => localStorage.setItem('shopbd-products', JSON.stringify(products)), [products])
  useEffect(() => {
    const timer = setInterval(() => setSeconds((value) => (value <= 0 ? 4 * 3600 + 27 * 60 + 15 : value - 1)), 1000)
    return () => clearInterval(timer)
  }, [])
  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(''), 2600)
    return () => clearTimeout(timer)
  }, [toast])
  useEffect(() => {
    const checkout = () => setPanel('checkout')
    const showOrders = () => setPanel('orders')
    const showWishlist = () => setPanel('wishlist')
    window.addEventListener('shopbd-checkout', checkout)
    window.addEventListener('shopbd-show-orders', showOrders)
    window.addEventListener('shopbd-show-wishlist', showWishlist)
    return () => {
      window.removeEventListener('shopbd-checkout', checkout)
      window.removeEventListener('shopbd-show-orders', showOrders)
      window.removeEventListener('shopbd-show-wishlist', showWishlist)
    }
  }, [])
  useEffect(() => {
    if (!supabase) return
    const updateSessionUser = (session) => setUser(session?.user ? {
      name: session.user.user_metadata?.name || session.user.email.split('@')[0],
      email: session.user.email,
      role: session.user.app_metadata?.role,
    } : null)
    supabase.auth.getSession().then(({ data, error }) => {
      if (error) { setToast(error.message); return }
      updateSessionUser(data.session)
    })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => updateSessionUser(session))
    return () => subscription.unsubscribe()
  }, [])

  const filteredProducts = useMemo(() => {
    let items = products.filter((p) => (category === 'All' || p.category === category) && p.name.toLowerCase().includes(query.toLowerCase()))
    if (sort === 'price-low') items = [...items].sort((a, b) => a.price - b.price)
    if (sort === 'price-high') items = [...items].sort((a, b) => b.price - a.price)
    if (sort === 'top-rated') items = [...items].sort((a, b) => b.rating - a.rating)
    return items
  }, [products, category, query, sort])
  const count = cart.reduce((total, item) => total + item.quantity, 0)
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0)
  const delivery = subtotal === 0 || subtotal >= 2500 ? 0 : 80
  const discount = couponApplied ? Math.round(subtotal * 0.1) : 0
  const total = subtotal + delivery - discount
  const time = `${String(Math.floor(seconds / 3600)).padStart(2, '0')}:${String(Math.floor((seconds % 3600) / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`

  function addToCart(product, quantity = 1) {
    setCart((items) => {
      const current = items.find((item) => item.id === product.id)
      return current
        ? items.map((item) => item.id === product.id ? { ...item, quantity: Math.min(item.quantity + quantity, product.stock) } : item)
        : [...items, { ...product, quantity }]
    })
    setToast(`${product.name} added to your bag`)
  }
  function setQuantity(id, amount) {
    setCart((items) => items.map((item) => item.id === id ? { ...item, quantity: Math.max(1, Math.min(item.stock, item.quantity + amount)) } : item))
  }
  function toggleWishlist(product) {
    setWishlist((items) => items.some((item) => item.id === product.id) ? items.filter((item) => item.id !== product.id) : [...items, product])
    setToast(wishlist.some((item) => item.id === product.id) ? 'Removed from wishlist' : 'Saved to your wishlist')
  }
  function goToProducts(nextCategory = 'All') {
    setCategory(nextCategory)
    setPanel('')
    setMobileMenu(false)
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
  }
  function placeOrder(form) {
    const order = { id: `SB${Date.now().toString().slice(-7)}`, items: cart, total, status: 'Pending', date: new Date().toLocaleDateString('en-BD'), ...form }
    setOrders((items) => [order, ...items])
    setCart([])
    setCouponApplied(false)
    setCoupon('')
    setPanel('confirmation')
  }
  async function handleAuth(form, mode) {
    if (supabase && mode === 'login') {
      const { data, error } = await supabase.auth.signInWithPassword({ email: form.email, password: form.password })
      if (error) { setToast(error.message); return }
      const nextUser = { name: data.user.user_metadata?.name || form.email.split('@')[0], email: data.user.email, role: data.user.app_metadata?.role }
      setUser(nextUser)
      setPanel('')
      setToast('Welcome back!')
      return
    }
    if (supabase && mode === 'register') {
      const { data, error } = await supabase.auth.signUp({ email: form.email, password: form.password, options: { data: { name: form.name } } })
      if (error) { setToast(error.message); return }
      if (!data.session) {
        setPanel('')
        setToast('Check your email to confirm your new account.')
        return
      }
    }
    const nextUser = { name: form.name || form.email.split('@')[0], email: form.email }
    setUser(nextUser)
    setPanel('')
    setToast(mode === 'register' ? 'Your account is ready!' : 'Welcome back!')
  }
  function openAdmin() {
    if (supabase && user?.role !== 'admin') {
      setToast(user ? 'Your account does not have admin access.' : 'Please sign in with an admin account.')
      if (!user) setPanel('auth')
      return
    }
    setPanel('admin')
  }

  return (
    <div className="app-shell" onClick={() => searchOpen && setSearchOpen(false)}>
      <div className="topline">
        <div className="page-width topline-inner">
          <span>✨ Your neighborhood, now online</span>
          <div className="topline-links">
            <button onClick={() => setPanel('track')}>Track your order</button><i />
            <button onClick={() => setPanel('help')}>Help & support</button><i />
            <span>🇧🇩 &nbsp;Bangladesh <ChevronDown size={12} /></span>
          </div>
        </div>
      </div>
      <header className="site-header">
        <div className="page-width header-main">
          <button className="mobile-menu icon-button" aria-label="Open menu" onClick={() => setMobileMenu(!mobileMenu)}><Menu size={21} /></button>
          <a className="brand" href="#" onClick={(event) => { event.preventDefault(); goToProducts('All'); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
            <span className="brand-mark"><ShoppingBag size={20} strokeWidth={2.8} /></span>
            <span>shop<span>bd</span><small>great finds, closer to home</small></span>
          </a>
          <div className="search-wrap" onClick={(event) => event.stopPropagation()}>
            <div className={`search-box ${searchOpen ? 'is-focused' : ''}`}>
              <Search size={19} />
              <input value={query} onFocus={() => setSearchOpen(true)} onKeyDown={(event) => { if (event.key === 'Enter') { goToProducts('All'); setSearchOpen(false) } }} onChange={(event) => { setQuery(event.target.value); setSearchOpen(true) }} placeholder="Search for products, brands and more..." aria-label="Search products" />
              {query && <button className="clear-search" onClick={() => setQuery('')} aria-label="Clear search"><X size={15} /></button>}
              <button className="search-submit" onClick={() => { goToProducts('All'); setSearchOpen(false) }}>Search</button>
            </div>
            {searchOpen && query && <div className="suggestions">
              <span className="suggest-label">PRODUCTS</span>
              {filteredProducts.slice(0, 4).map((product) => <button key={product.id} className="suggestion" onClick={() => { setActiveProduct(product); setSearchOpen(false) }}><Search size={14} /><span>{product.name}</span><small>{taka(product.price)}</small></button>)}
              {!filteredProducts.length && <div className="suggestion empty">No matching products yet. Try another search.</div>}
            </div>}
          </div>
          <div className="header-actions">
            <button className="header-action account-action" onClick={() => setPanel(user ? 'account' : 'auth')}>
              <UserRound size={20} /><span>{user ? user.name.split(' ')[0] : 'Account'}<small>{user ? 'My profile' : 'Sign in'}</small></span>
            </button>
            <button className="header-action wishlist-action" onClick={() => setPanel('wishlist')} aria-label="Wishlist">
              <Heart size={21} /><span>Wishlist</span>{wishlist.length > 0 && <b className="action-count">{wishlist.length}</b>}
            </button>
            <button className="header-action cart-action" onClick={() => setPanel('cart')} aria-label="Shopping cart">
              <span className="cart-icon"><ShoppingCart size={21} />{count > 0 && <b className="cart-count">{count}</b>}</span><span>Cart</span>
            </button>
          </div>
        </div>
        <div className={`category-nav ${mobileMenu ? 'mobile-open' : ''}`}>
          <div className="page-width nav-inner">
            <button className={category === 'All' ? 'nav-active' : ''} onClick={() => goToProducts('All')}>All categories <ChevronDown size={13} /></button>
            {['Electronics', 'Mobiles & Tablets', 'Fashion', 'Home & Living', 'Beauty & Health', 'Groceries'].map((name) => <button key={name} onClick={() => goToProducts(name)} className={category === name ? 'nav-active' : ''}>{name}</button>)}
            <button className="nav-deal" onClick={() => goToProducts('All')}><Zap size={14} fill="currentColor" /> Deals of the day</button>
          </div>
        </div>
      </header>

      <main>
        <section className="page-width hero-area">
          <aside className="category-rail">
            <div className="rail-heading"><SlidersHorizontal size={15} /> Shop by category</div>
            {CATEGORIES.map((item) => <button key={item.name} className="rail-item" onClick={() => goToProducts(item.name)}><span className={`rail-icon ${item.tint}`}>{item.icon}</span><span>{item.name}</span><ChevronRight size={14} /></button>)}
            <div className="rail-promise"><ShieldCheck size={17} /><span>Shop with confidence<small>Verified sellers, every day</small></span></div>
          </aside>
          <div className="hero-content">
            <div className={`hero-banner banner-${slide}`}>
              <div className="hero-copy">
                <div className="hero-kicker"><span className="kicker-line" /> THE GOOD FINDS EDIT</div>
                <h1>{slide === 1 ? <>Little upgrades.<br /><em>Big difference.</em></> : slide === 2 ? <>Make room for<br /><em>better living.</em></> : <>A little joy,<br /><em>delivered.</em></>}</h1>
                <p>{slide === 1 ? 'Your everyday essentials, with a little extra magic.' : slide === 2 ? 'Thoughtful picks for the place you call home.' : 'The things you love, at prices you’ll love even more.'}</p>
                <button className="hero-cta" onClick={() => goToProducts('All')}>Explore the edit <ArrowRight size={16} /></button>
                <div className="hero-dots">{[0, 1, 2].map((n) => <button key={n} className={slide === n ? 'active' : ''} aria-label={`Go to slide ${n + 1}`} onClick={() => setSlide(n)} />)}</div>
              </div>
              <div className="hero-photo">
                <div className="hero-shape" />
                <img src={imageUrl(slide === 1 ? 'photo-1523275335684-37898b6baf30' : slide === 2 ? 'photo-1507473885765-e6ed057f782c' : 'photo-1505740420928-5e560c06d30e', 760)} alt="Shop our curated collection" />
                <div className="hero-price"><span>FROM</span><strong>৳990</strong><small>good things, great prices</small></div>
              </div>
              <button className="hero-arrow" aria-label="Next banner" onClick={() => setSlide((slide + 1) % 3)}><ArrowRight size={17} /></button>
            </div>
            <div className="benefit-row">
              <div><span className="benefit-icon orange"><Truck size={17} /></span><span>Free delivery<small>on orders over ৳2,500</small></span></div>
              <div><span className="benefit-icon lilac-bg"><ShieldCheck size={17} /></span><span>Secure payments<small>your details stay safe</small></span></div>
              <div><span className="benefit-icon green-bg"><PackageCheck size={17} /></span><span>Easy returns<small>7-day return window</small></span></div>
            </div>
          </div>
        </section>

        <section className="page-width category-section">
          <div className="section-heading"><div><span className="eyebrow">FIND YOUR NEXT FAVORITE</span><h2>Shop by category</h2></div><button className="text-link" onClick={() => goToProducts('All')}>View all categories <ArrowRight size={15} /></button></div>
          <div className="category-grid">{CATEGORIES.map((item) => <button key={item.name} className="category-tile" onClick={() => goToProducts(item.name)}><span className={`category-art ${item.tint}`}><span>{item.icon}</span></span><strong>{item.name}</strong></button>)}</div>
        </section>

        <section className="page-width sale-section">
          <div className="sale-head">
            <div className="sale-title"><span className="sale-bolt"><Zap size={18} fill="currentColor" /></span><div><span className="eyebrow">GOOD THINGS GO QUICK</span><h2>Flash sale</h2></div><span className="sale-divider" /><span className="ends-label">Ends in</span><div className="countdown">{time.split(':').map((part, i) => <span key={i}>{part}{i < 2 && <b>:</b>}</span>)}</div></div>
            <button className="text-link" onClick={() => goToProducts('All')}>Shop all deals <ArrowRight size={15} /></button>
          </div>
          <div className="sale-products">{products.filter((product) => product.badge === 'FLASH SALE' || product.id === 1 || product.id === 5 || product.id === 8).map((product) => <ProductCard key={product.id} product={product} onOpen={setActiveProduct} onAdd={addToCart} onWishlist={toggleWishlist} wished={wishlist.some((item) => item.id === product.id)} compact />)}</div>
        </section>

        <section className="page-width spotlight">
          <div className="spotlight-icon"><Sparkles size={19} /></div><div><span className="eyebrow">A LITTLE SOMETHING EXTRA</span><h3>Good taste. Even better prices.</h3><p>Find your new favorite, with up to 40% off selected picks.</p></div><button onClick={() => goToProducts('All')}>Shop special offers <ArrowRight size={15} /></button>
          <div className="spotlight-decoration">✳</div>
        </section>

        <ProductShelf kicker="THE ONES EVERYONE LOVES" title="Best sellers, for a reason" products={products.filter((product) => [1, 3, 5, 8].includes(product.id))} wishlist={wishlist} onOpen={setActiveProduct} onAdd={addToCart} onWishlist={toggleWishlist} onViewAll={() => goToProducts('All')} />
        <ProductShelf kicker="PICKS THAT FEEL LIKE YOU" title="A few things you might love" products={products.filter((product) => [2, 4, 7, 9].includes(product.id))} wishlist={wishlist} onOpen={setActiveProduct} onAdd={addToCart} onWishlist={toggleWishlist} onViewAll={() => goToProducts('All')} />
        <ProductShelf kicker="FRESH OFF THE SHELF" title="New finds, just arrived" products={products.filter((product) => ['NEW', 'POPULAR'].includes(product.badge)).slice(0, 4)} wishlist={wishlist} onOpen={setActiveProduct} onAdd={addToCart} onWishlist={toggleWishlist} onViewAll={() => goToProducts('All')} />

        <section className="page-width product-section" id="products">
          <div className="section-heading product-heading">
            <div><span className="eyebrow">{category === 'All' ? 'CURATED FOR YOUR EVERYDAY' : 'YOUR PICKS, ALL IN ONE PLACE'}</span><h2>{category === 'All' ? 'A little bit of everything' : category}<span className="product-total">{filteredProducts.length} finds</span></h2></div>
            <div className="product-controls">
              <label className="sort-control"><SlidersHorizontal size={14} /><select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort products"><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="top-rated">Top rated</option></select><ChevronDown size={13} /></label>
            </div>
          </div>
          {filteredProducts.length ? <div className="product-grid">{filteredProducts.map((product) => <ProductCard key={product.id} product={product} onOpen={setActiveProduct} onAdd={addToCart} onWishlist={toggleWishlist} wished={wishlist.some((item) => item.id === product.id)} />)}</div> : <div className="empty-products"><Search size={25} /><h3>No finds just yet</h3><p>Try a different search or browse all of our picks.</p><button className="primary-button" onClick={() => { setQuery(''); setCategory('All') }}>Show me everything</button></div>}
          {category === 'All' && <button className="load-more" onClick={() => setToast('You’re all caught up — more finds are on the way!')}>You’re all caught up <Check size={15} /></button>}
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width footer-main">
          <div className="footer-brand"><a className="brand" href="#"><span className="brand-mark"><ShoppingBag size={20} strokeWidth={2.8} /></span><span>shop<span>bd</span><small>great finds, closer to home</small></span></a><p>Thoughtful finds for everyday life, delivered with care across Bangladesh.</p><div className="socials"><button aria-label="Facebook">f</button><button aria-label="Instagram">◎</button><button aria-label="YouTube">▶</button></div></div>
          <div className="footer-column"><strong>Get to know us</strong><button onClick={() => setPanel('about')}>About ShopBD</button><button onClick={() => setPanel('help')}>How it works</button><button onClick={() => setPanel('help')}>Careers</button></div>
          <div className="footer-column"><strong>Customer care</strong><button onClick={() => setPanel('help')}>Help center</button><button onClick={() => setPanel('track')}>Track your order</button><button onClick={() => setPanel('help')}>Returns & refunds</button></div>
          <div className="footer-column"><strong>Let’s keep in touch</strong><p>Little notes about new finds and good deals. No spam, ever.</p><form className="newsletter" onSubmit={(event) => { event.preventDefault(); setToast('You’re on the list — see you in your inbox!'); event.currentTarget.reset() }}><input type="email" placeholder="Your email address" required aria-label="Email address" /><button aria-label="Subscribe"><ArrowRight size={17} /></button></form></div>
        </div>
        <div className="footer-bottom"><div className="page-width footer-bottom-inner"><span>© {new Date().getFullYear()} ShopBD. Made with care in Bangladesh.</span><div><span>Pay safely with</span><b>bKash</b><b>Nagad</b><b>VISA</b><b>COD</b></div><button onClick={openAdmin} className="admin-link">Admin access</button></div></div>
      </footer>

      {activeProduct && <ProductModal product={activeProduct} onClose={() => setActiveProduct(null)} onAdd={addToCart} onBuy={(product, quantity) => { addToCart(product, quantity); setActiveProduct(null); setPanel('cart') }} onWishlist={toggleWishlist} wished={wishlist.some((item) => item.id === activeProduct.id)} products={products} onOpen={setActiveProduct} />}
      {panel && <Panel panel={panel} onClose={() => setPanel('')} user={user} onAuth={handleAuth} onLogout={async () => { if (supabase) await supabase.auth.signOut(); setUser(null); setPanel(''); setToast('You’re signed out') }} cart={cart} setQuantity={setQuantity} setCart={setCart} subtotal={subtotal} delivery={delivery} total={total} discount={discount} coupon={coupon} setCoupon={setCoupon} couponApplied={couponApplied} setCouponApplied={setCouponApplied} placeOrder={placeOrder} wishlist={wishlist} setWishlist={setWishlist} onOpenProduct={setActiveProduct} orders={orders} setOrders={setOrders} products={products} setProducts={setProducts} toast={setToast} />}
      {toast && <div className="toast"><span className="toast-check"><Check size={14} /></span>{toast}<button onClick={() => setToast('')} aria-label="Dismiss"><X size={15} /></button></div>}
    </div>
  )
}

function ProductCard({ product, onOpen, onAdd, onWishlist, wished, compact = false }) {
  const percent = Math.round((1 - product.price / product.oldPrice) * 100)
  return <article className={`product-card ${compact ? 'compact-card' : ''}`}>
    <button className="product-image" onClick={() => onOpen(product)} aria-label={`View ${product.name}`}>
      <img src={imageUrl(product.photo)} alt={product.name} loading="lazy" />
      {product.badge && <span className={`product-badge ${product.badge === 'FLASH SALE' ? 'badge-orange' : ''}`}>{product.badge}</span>}
      <span className="discount-tag">-{percent}%</span>
    </button>
    <button className={`wish-button ${wished ? 'wished' : ''}`} onClick={() => onWishlist(product)} aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}><Heart size={16} fill={wished ? 'currentColor' : 'none'} /></button>
    <div className="product-info">
      <button className="product-name" onClick={() => onOpen(product)}>{product.name}</button>
      <div className="rating"><Star size={12} fill="currentColor" /><b>{product.rating}</b><span>({product.reviews})</span></div>
      <div className="product-price"><strong>{taka(product.price)}</strong><del>{taka(product.oldPrice)}</del></div>
      <div className="product-card-bottom"><span>Free delivery</span><button onClick={() => onAdd(product)} aria-label={`Add ${product.name} to cart`}><Plus size={16} /></button></div>
    </div>
  </article>
}

function ProductShelf({ kicker, title, products, wishlist, onOpen, onAdd, onWishlist, onViewAll }) {
  return <section className="page-width shelf-section">
    <div className="section-heading"><div><span className="eyebrow">{kicker}</span><h2>{title}</h2></div><button className="text-link" onClick={onViewAll}>See all finds <ArrowRight size={15} /></button></div>
    <div className="shelf-grid">{products.map((product) => <ProductCard key={product.id} product={product} onOpen={onOpen} onAdd={onAdd} onWishlist={onWishlist} wished={wishlist.some((item) => item.id === product.id)} />)}</div>
  </section>
}

function ProductModal({ product, onClose, onAdd, onBuy, onWishlist, wished, products, onOpen }) {
  const [quantity, setQuantity] = useState(1)
  const [size, setSize] = useState('M')
  const percent = Math.round((1 - product.price / product.oldPrice) * 100)
  const similar = products.filter((item) => item.id !== product.id && item.category === product.category).slice(0, 3)
  return <div className="overlay" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
    <div className="product-modal modal-card">
      <button className="modal-close" onClick={onClose} aria-label="Close"><X size={19} /></button>
      <div className="modal-product-layout">
        <div className="detail-image"><img src={imageUrl(product.photo, 800)} alt={product.name} /><span className="detail-image-badge">A GOOD FIND</span></div>
        <div className="detail-content">
          <div className="detail-category">{product.category} <ChevronRight size={12} /> ShopBD picks</div>
          <h2>{product.name}</h2><div className="detail-rating"><span><Star size={14} fill="currentColor" /> {product.rating}</span><span>{product.reviews} verified reviews</span><BadgeCheck size={15} /></div>
          <p className="detail-description">Thoughtfully selected for quality, comfort and everyday ease. A little upgrade you’ll reach for again and again.</p>
          <div className="detail-price"><strong>{taka(product.price)}</strong><del>{taka(product.oldPrice)}</del><span>{percent}% off</span></div>
          <div className="stock-status"><span /> In stock — only {product.stock} left</div>
          <div className="variant-group"><strong>Color</strong><button className="color-choice"><i />{product.color}<Check size={13} /></button></div>
          <div className="variant-group"><strong>Size <span>(standard)</span></strong><div className="size-options">{['S', 'M', 'L', 'XL'].map((item) => <button key={item} className={size === item ? 'selected' : ''} onClick={() => setSize(item)}>{item}</button>)}</div></div>
          <div className="detail-quantity"><strong>Quantity</strong><div className="quantity-control"><button onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus size={13} /></button><span>{quantity}</span><button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}><Plus size={13} /></button></div><span className="stock-left">{product.stock} available</span></div>
          <div className="detail-actions"><button className="primary-button" onClick={() => { onAdd(product, quantity); onClose() }}>Add to bag <ShoppingBag size={16} /></button><button className="buy-button" onClick={() => onBuy(product, quantity)}>Buy now <ArrowRight size={16} /></button><button className={`detail-wish ${wished ? 'wished' : ''}`} onClick={() => onWishlist(product)} aria-label="Wishlist"><Heart size={18} fill={wished ? 'currentColor' : 'none'} /></button></div>
          <div className="detail-promise"><Truck size={15} /> Delivery in 2–4 days <span>·</span> <ShieldCheck size={15} /> Secure checkout</div>
        </div>
      </div>
      {similar.length > 0 && <div className="related-row"><strong>You might also like</strong>{similar.map((item) => <button key={item.id} onClick={() => onOpen(item)}><img src={imageUrl(item.photo, 100)} alt="" /><span>{item.name}<small>{taka(item.price)}</small></span><ChevronRight size={14} /></button>)}</div>}
    </div>
  </div>
}

function Panel({ panel, onClose, user, onAuth, onLogout, cart, setQuantity, setCart, subtotal, delivery, total, discount, coupon, setCoupon, couponApplied, setCouponApplied, placeOrder, wishlist, setWishlist, onOpenProduct, orders, setOrders, products, setProducts, toast }) {
  const [authMode, setAuthMode] = useState('login')
  const [payment, setPayment] = useState('Cash on Delivery')
  const [adminTab, setAdminTab] = useState('Overview')
  const [formError, setFormError] = useState('')
  const [newProduct, setNewProduct] = useState({ name: '', price: '', category: 'Electronics' })
  const [orderForm, setOrderForm] = useState({ name: user?.name || '', phone: '', address: '', city: 'Dhaka' })
  const isDrawer = ['cart', 'wishlist'].includes(panel)
  const isAdmin = panel === 'admin'
  function submitAuth(event) {
    event.preventDefault()
    const form = Object.fromEntries(new FormData(event.currentTarget).entries())
    if (form.password.length < 6) { setFormError('Please use a password with at least 6 characters.'); return }
    if (!form.email.includes('@')) { setFormError('Please enter a valid email address.'); return }
    setFormError('')
    onAuth(form, authMode)
  }
  function submitOrder(event) {
    event.preventDefault()
    if (!/^(?:\+?88)?01[3-9]\d{8}$/.test(orderForm.phone.replace(/[\s-]/g, ''))) { setFormError('Enter a valid Bangladesh mobile number, e.g. 01712345678.'); return }
    if (orderForm.address.trim().length < 8) { setFormError('Please add a complete delivery address.'); return }
    setFormError('')
    placeOrder({ ...orderForm, payment })
  }
  function addProduct(event) {
    event.preventDefault()
    if (!newProduct.name.trim() || Number(newProduct.price) <= 0) { toast('Enter a product name and a valid price'); return }
    const product = { id: Date.now(), name: newProduct.name, category: newProduct.category, price: Number(newProduct.price), oldPrice: Math.round(Number(newProduct.price) * 1.25), rating: 5, reviews: 0, photo: 'photo-1542291026-7eec264c27ff', badge: 'NEW', color: 'Original', stock: 20 }
    setProducts((items) => [product, ...items])
    setNewProduct({ name: '', price: '', category: 'Electronics' })
    toast('Product added to your catalog')
  }
  return <div className={`overlay ${isDrawer ? 'drawer-overlay' : ''}`} onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
    <div className={`${isDrawer ? 'side-drawer' : isAdmin ? 'admin-modal modal-card' : 'content-modal modal-card'}`}>
      {isDrawer ? <>
        <div className="drawer-header"><div><span className="eyebrow">{panel === 'cart' ? 'YOUR LITTLE FINDS' : 'SAVED FOR LATER'}</span><h2>{panel === 'cart' ? `Your bag${cart.length ? ` (${cart.reduce((n, item) => n + item.quantity, 0)})` : ''}` : `Your wishlist${wishlist.length ? ` (${wishlist.length})` : ''}`}</h2></div><button className="modal-close" onClick={onClose}><X size={19} /></button></div>
        {panel === 'cart' ? cart.length ? <><div className="drawer-items">{cart.map((item) => <div className="cart-line" key={item.id}><button className="cart-thumb" onClick={() => { onClose(); onOpenProduct(item) }}><img src={imageUrl(item.photo, 180)} alt={item.name} /></button><div className="cart-line-info"><button className="cart-item-name" onClick={() => { onClose(); onOpenProduct(item) }}>{item.name}</button><span>{item.color} · In stock</span><strong>{taka(item.price)}</strong><div className="quantity-control"><button onClick={() => setQuantity(item.id, -1)}><Minus size={12} /></button><span>{item.quantity}</span><button onClick={() => setQuantity(item.id, 1)}><Plus size={12} /></button></div></div><button className="remove-item" onClick={() => setCart((items) => items.filter((p) => p.id !== item.id))} aria-label="Remove item"><X size={15} /></button></div>)}</div>
          <div className="coupon-box"><Tag size={15} /><input value={coupon} onChange={(event) => setCoupon(event.target.value.toUpperCase())} placeholder="Have a promo code?" disabled={couponApplied} /><button onClick={() => { if (coupon.trim() === 'SHOPBD10') { setCouponApplied(true); toast('Nice! 10% off applied.') } else toast('Try SHOPBD10 for 10% off your order') }}>{couponApplied ? 'APPLIED' : 'APPLY'}</button></div>
          <div className="cart-summary"><div><span>Subtotal</span><strong>{taka(subtotal)}</strong></div><div><span>Delivery</span><strong>{delivery ? taka(delivery) : 'FREE'}</strong></div>{discount > 0 && <div className="discount-row"><span>Promo discount</span><strong>−{taka(discount)}</strong></div>}<div className="summary-total"><span>Total</span><strong>{taka(total)}</strong></div><small>{subtotal >= 2500 ? 'You’ve unlocked free delivery!' : `Add ${taka(2500 - subtotal)} more for free delivery`}</small></div>
          <button className="checkout-button" onClick={() => { if (cart.length) { if (user) window.shopbdUser = user; else window.shopbdUser = null; window.dispatchEvent(new CustomEvent('shopbd-checkout')) } }}>Continue to checkout <ArrowRight size={17} /></button>
          <div className="payment-strip"><ShieldCheck size={14} /> Safe checkout <span>·</span> bKash <span>·</span> Nagad <span>·</span> COD</div>
        </> : <div className="empty-drawer"><span className="empty-icon"><ShoppingBag size={25} /></span><h3>Your bag is taking a breather</h3><p>Those good finds aren’t going to shop themselves.</p><button className="primary-button" onClick={onClose}>Find something lovely</button></div> : wishlist.length ? <div className="wishlist-list">{wishlist.map((item) => <div className="wishlist-line" key={item.id}><img src={imageUrl(item.photo, 180)} alt={item.name} /><div><button className="cart-item-name" onClick={() => { onClose(); onOpenProduct(item) }}>{item.name}</button><strong>{taka(item.price)}</strong><button className="wishlist-add" onClick={() => { setCart((items) => items.find((entry) => entry.id === item.id) ? items : [...items, { ...item, quantity: 1 }]); toast('Added to your bag') }}>Move to bag <ArrowRight size={13} /></button></div><button className="remove-item" onClick={() => setWishlist((items) => items.filter((product) => product.id !== item.id))} aria-label="Remove"><Heart size={15} fill="currentColor" /></button></div>)}</div> : <div className="empty-drawer"><span className="empty-icon"><Heart size={25} /></span><h3>Nothing saved just yet</h3><p>Tap the little heart on anything you love.</p><button className="primary-button" onClick={onClose}>Explore the good finds</button></div>}
      </> : panel === 'checkout' ? <><button className="modal-close" onClick={onClose}><X size={19} /></button><div className="checkout-modal"><div className="checkout-head"><span className="eyebrow">ALMOST YOURS</span><h2>Let’s get it to your door.</h2><p>A few details, then your good finds are on their way.</p></div><div className="checkout-columns"><form className="checkout-form" onSubmit={submitOrder}><h3>Delivery details</h3><label>Full name<input value={orderForm.name} onChange={(event) => setOrderForm({ ...orderForm, name: event.target.value })} placeholder="Your name" required /></label><label>Mobile number<input value={orderForm.phone} onChange={(event) => setOrderForm({ ...orderForm, phone: event.target.value })} placeholder="01XXXXXXXXX" inputMode="tel" required /></label><label>Delivery address<textarea value={orderForm.address} onChange={(event) => setOrderForm({ ...orderForm, address: event.target.value })} placeholder="House, road, area" rows="2" required /></label><label>City / district<select value={orderForm.city} onChange={(event) => setOrderForm({ ...orderForm, city: event.target.value })}>{['Dhaka', 'Chattogram', 'Sylhet', 'Rajshahi', 'Khulna', 'Barishal', 'Rangpur', 'Mymensingh', 'Other'].map((city) => <option key={city}>{city}</option>)}</select></label><h3 className="payment-title">How would you like to pay?</h3><div className="payment-options">{['Cash on Delivery', 'bKash', 'Nagad', 'Rocket', 'SSLCommerz'].map((method) => <button type="button" className={payment === method ? 'selected' : ''} key={method} onClick={() => setPayment(method)}><span className="radio-dot" />{method}{method === 'SSLCommerz' && <small>Integration-ready</small>}</button>)}</div>{payment !== 'Cash on Delivery' && <div className="payment-notice"><ShieldCheck size={15} /> Demo checkout: connect your payment gateway to collect {payment} payments securely.</div>}{formError && <p className="form-error">{formError}</p>}<button className="primary-button full-button" disabled={!cart.length}>Place order · {taka(total)} <ArrowRight size={16} /></button><div className="secure-note"><ShieldCheck size={14} /> Your delivery details are only used to fulfill this order.</div></form><aside className="checkout-summary"><h3>Your order <span>{cart.reduce((n, item) => n + item.quantity, 0)} items</span></h3>{cart.map((item) => <div className="checkout-item" key={item.id}><img src={imageUrl(item.photo, 100)} alt="" /><span>{item.name}<small>Qty: {item.quantity}</small></span><strong>{taka(item.price * item.quantity)}</strong></div>)}<div className="checkout-total-lines"><div><span>Subtotal</span><strong>{taka(subtotal)}</strong></div><div><span>Delivery</span><strong>{delivery ? taka(delivery) : 'FREE'}</strong></div>{discount > 0 && <div><span>Discount</span><strong>−{taka(discount)}</strong></div>}<div className="checkout-grand-total"><span>Total</span><strong>{taka(total)}</strong></div></div></aside></div></div></>
        : panel === 'auth' ? <><button className="modal-close" onClick={onClose}><X size={19} /></button><div className="auth-modal"><span className="modal-brand-icon"><UserRound size={23} /></span><span className="eyebrow">A WARM WELCOME</span><h2>{authMode === 'login' ? 'Good to see you again.' : authMode === 'register' ? 'Let’s get you started.' : 'Reset your password.'}</h2><p>{authMode === 'login' ? 'Sign in to pick up right where you left off.' : authMode === 'register' ? 'Create an account to save your favorite finds.' : 'We’ll send a reset link to your inbox.'}</p>
          <div className="auth-tabs"><button className={authMode === 'login' ? 'selected' : ''} onClick={() => { setAuthMode('login'); setFormError('') }}>Sign in</button><button className={authMode === 'register' ? 'selected' : ''} onClick={() => { setAuthMode('register'); setFormError('') }}>Create account</button></div>
          {authMode === 'forgot' ? <form className="form-stack" onSubmit={async (event) => { event.preventDefault(); const email = new FormData(event.currentTarget).get('email'); if (supabase) { const { error } = await supabase.auth.resetPasswordForEmail(email); if (error) { toast(error.message); return } } toast('If that email is registered, a reset link is on its way.'); onClose() }}><label>Email address<input name="email" type="email" placeholder="you@example.com" required /></label><button className="primary-button full-button">Send reset link <ArrowRight size={15} /></button></form> : <form className="form-stack" onSubmit={submitAuth}>{authMode === 'register' && <label>Your name<input name="name" placeholder="What should we call you?" required /></label>}<label>Email address<input name="email" type="email" placeholder="you@example.com" required /></label><label>Password<input name="password" type="password" placeholder="At least 6 characters" required minLength={6} /></label>{formError && <p className="form-error">{formError}</p>}<button className="primary-button full-button">{authMode === 'login' ? 'Sign in' : 'Create my account'} <ArrowRight size={15} /></button>{authMode === 'login' && <button type="button" className="forgot-link" onClick={() => setAuthMode('forgot')}>Forgot password?</button>}</form>}
          <div className="auth-safe"><ShieldCheck size={14} /> Your details are kept safe and sound.</div></div></>
        : panel === 'account' ? <><button className="modal-close" onClick={onClose}><X size={19} /></button><div className="account-panel"><span className="modal-brand-icon"><UserRound size={23} /></span><span className="eyebrow">YOUR SHOPBD</span><h2>Hey, {user?.name || 'friend'}!</h2><p>{user?.email}</p><div className="account-links"><button onClick={() => { onClose(); window.dispatchEvent(new CustomEvent('shopbd-show-orders')) }}><PackageCheck size={17} />My orders<ChevronRight size={15} /></button><button onClick={() => { onClose(); window.dispatchEvent(new CustomEvent('shopbd-show-wishlist')) }}><Heart size={17} />My wishlist<ChevronRight size={15} /></button><button onClick={() => toast('Profile settings are coming soon')}><UserRound size={17} />Profile & addresses<ChevronRight size={15} /></button></div><button className="signout-button" onClick={onLogout}>Sign out</button></div></>
        : panel === 'confirmation' ? <><button className="modal-close" onClick={onClose}><X size={19} /></button><div className="confirmation-content"><span className="success-icon"><Check size={27} /></span><span className="eyebrow">ORDER RECEIVED</span><h2>That’s a good choice.</h2><p>Your order has been placed. We’ll be in touch with the next steps.</p><div className="confirmation-order"><span>Order number</span><strong>{orders[0]?.id}</strong><span>Payment</span><strong>{orders[0]?.payment}</strong><span>Total</span><strong>{taka(orders[0]?.total || 0)}</strong></div><button className="primary-button full-button" onClick={onClose}>Back to shopping <ArrowRight size={15} /></button><p className="confirmation-foot">Your order is now in your <button onClick={() => { onClose(); window.dispatchEvent(new CustomEvent('shopbd-show-orders')) }}>order history</button>.</p></div></>
        : panel === 'track' ? <><button className="modal-close" onClick={onClose}><X size={19} /></button><div className="simple-panel"><span className="modal-brand-icon"><Truck size={23} /></span><span className="eyebrow">DELIVERY, WITHOUT THE GUESSWORK</span><h2>Track an order</h2><p>Sign in to see every update, from our door to yours.</p>{orders.length ? <div className="track-orders">{orders.slice(0, 3).map((order) => <div key={order.id}><span className="order-status-dot" /><span><strong>Order {order.id}</strong><small>{order.status} · {order.date}</small></span><strong>{taka(order.total)}</strong></div>)}</div> : <div className="soft-note">No orders to track yet. Your next good find is just around the corner.</div>}<button className="primary-button full-button" onClick={() => { if (!orders.length) onClose(); else onClose() }}>{orders.length ? 'Got it' : 'Start exploring'}</button></div></>
        : panel === 'help' || panel === 'about' ? <><button className="modal-close" onClick={onClose}><X size={19} /></button><div className="simple-panel"><span className="modal-brand-icon"><Headphones size={23} /></span><span className="eyebrow">{panel === 'help' ? 'HERE WHEN YOU NEED US' : 'MADE FOR EVERYDAY GOOD FINDS'}</span><h2>{panel === 'help' ? 'How can we help?' : 'A little about ShopBD.'}</h2><p>{panel === 'help' ? 'We’re here to make the little things easy. Reach our friendly team any day, 9am–9pm.' : 'ShopBD brings thoughtful everyday picks closer to home, with honest prices and care at every step.'}</p><div className="help-options"><a href="tel:+8809612345678"><Headphones size={17} /><span>Call our care team<small>+880 9612 345 678</small></span><ChevronRight size={15} /></a><a href="mailto:hello@shopbd.example"><HelpCircle size={17} /><span>Email us<small>hello@shopbd.example</small></span><ChevronRight size={15} /></a></div><button className="primary-button full-button" onClick={onClose}>Sounds good</button></div></>
        : panel === 'orders' ? <><button className="modal-close" onClick={onClose}><X size={19} /></button><div className="orders-panel"><span className="eyebrow">THE GOOD THINGS YOU ORDERED</span><h2>Your orders</h2>{orders.length ? orders.map((order) => <div className="order-card" key={order.id}><div><strong>Order {order.id}</strong><span>{order.date} · {order.status}</span></div><strong>{taka(order.total)}</strong><button onClick={() => setOrders((items) => items.map((entry) => entry.id === order.id ? { ...entry, status: 'Cancelled' } : entry))} disabled={['Delivered', 'Cancelled'].includes(order.status)}>{order.status === 'Pending' ? 'Cancel' : order.status}</button></div>) : <div className="soft-note">Your order history will live here. You haven’t placed an order yet.</div>}<button className="primary-button full-button" onClick={onClose}>Close</button></div></>
        : isAdmin ? <><button className="modal-close" onClick={onClose}><X size={19} /></button><div className="admin-layout"><aside className="admin-sidebar"><div className="admin-brand"><span className="brand-mark"><ShoppingBag size={17} /></span> ShopBD <small>ADMIN</small></div>{['Overview', 'Products', 'Orders', 'Customers', 'Coupons', 'Banners', 'Analytics'].map((tab) => <button key={tab} onClick={() => setAdminTab(tab)} className={adminTab === tab ? 'active' : ''}>{tab === 'Overview' ? <Home size={15} /> : tab === 'Products' ? <ShoppingBag size={15} /> : tab === 'Orders' ? <PackageCheck size={15} /> : tab === 'Customers' ? <UserRound size={15} /> : tab === 'Analytics' ? <ArrowDown size={15} /> : <Tag size={15} />}{tab}</button>)}<div className="admin-demo-note"><ShieldCheck size={14} />Demo dashboard<br /><small>Set up Supabase roles for production.</small></div></aside><div className="admin-main"><div className="admin-top"><div><span className="eyebrow">SHOPBD STORE</span><h2>{adminTab}</h2></div><span className="admin-date">Today, {new Date().toLocaleDateString('en-BD', { day: 'numeric', month: 'short' })}</span></div>
          {adminTab === 'Overview' && <><div className="admin-stats"><div><span>Total sales</span><strong>{taka(orders.reduce((sum, order) => sum + order.total, 0))}</strong><small>All time</small></div><div><span>Total orders</span><strong>{orders.length.toLocaleString()}</strong><small>Across all statuses</small></div><div><span>Customers</span><strong>{user ? '1' : '0'}</strong><small>Registered accounts</small></div><div><span>Products</span><strong>{products.length}</strong><small>In your catalog</small></div></div><div className="admin-section"><h3>Recent orders</h3>{orders.length ? orders.slice(0, 5).map((order) => <AdminOrder key={order.id} order={order} setOrders={setOrders} />) : <div className="admin-empty">Your recent orders will show up here.</div>}</div><div className="admin-section"><h3>Quick actions</h3><div className="quick-actions"><button onClick={() => setAdminTab('Products')}><Plus size={15} /> Add product</button><button onClick={() => setAdminTab('Orders')}><PackageCheck size={15} /> Manage orders</button><button onClick={() => setAdminTab('Coupons')}><Tag size={15} /> Create coupon</button></div></div></>}
          {adminTab === 'Products' && <div className="admin-section"><h3>Add a product</h3><form className="admin-add-form" onSubmit={addProduct}><input value={newProduct.name} onChange={(event) => setNewProduct({ ...newProduct, name: event.target.value })} placeholder="Product name" /><input value={newProduct.price} onChange={(event) => setNewProduct({ ...newProduct, price: event.target.value })} placeholder="Price (৳)" type="number" min="1" /><select value={newProduct.category} onChange={(event) => setNewProduct({ ...newProduct, category: event.target.value })}>{CATEGORIES.map((item) => <option key={item.name}>{item.name}</option>)}</select><button className="primary-button"><Plus size={15} /> Add product</button></form><div className="admin-product-list">{products.map((product) => <div key={product.id}><img src={imageUrl(product.photo, 90)} alt="" /><span>{product.name}<small>{product.category} · {taka(product.price)}</small></span><button onClick={() => setProducts((items) => items.filter((item) => item.id !== product.id))}>Remove</button></div>)}</div></div>}
          {adminTab === 'Orders' && <div className="admin-section"><h3>All orders · {orders.length}</h3>{orders.length ? orders.map((order) => <AdminOrder key={order.id} order={order} setOrders={setOrders} />) : <div className="admin-empty">Orders will appear here as soon as a customer checks out.</div>}</div>}
          {['Customers', 'Coupons', 'Banners', 'Analytics'].includes(adminTab) && <div className="admin-section admin-placeholder"><span className="empty-icon"><Sparkles size={22} /></span><h3>{adminTab === 'Coupons' ? 'Coupon: SHOPBD10' : `${adminTab} tools`}</h3><p>{adminTab === 'Coupons' ? '10% off a customer’s order. Share SHOPBD10 at checkout.' : `Connect Supabase to manage ${adminTab.toLowerCase()} data from your store.`}</p></div>}
        </div></div></>
        : null}
    </div>
  </div>
}

function AdminOrder({ order, setOrders }) {
  const statuses = ['Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled']
  return <div className="admin-order"><span><strong>{order.id}</strong><small>{order.name} · {order.date}</small></span><strong>{taka(order.total)}</strong><select value={order.status} onChange={(event) => setOrders((items) => items.map((item) => item.id === order.id ? { ...item, status: event.target.value } : item))}>{statuses.map((status) => <option key={status}>{status}</option>)}</select></div>
}

export default App
