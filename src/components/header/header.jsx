import { ShoppingCart } from 'lucide-react'; // lucide-react ikonkalarini o'rnatish kerak: npm i lucide-react

const Header = () => {
  return (
    <header style={{
      backgroundColor: '#0d1b4c',
      color: 'white',
      padding: '12px 0',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      boxShadow: '0 2px 10px rgba(0,0,0,0.2)'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{ fontSize: '26px', fontWeight: 'bold' }}>
          GADGET-SHOP
        </div>

        <nav style={{ display: 'flex', gap: '32px' }}>
          <a href="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>Home</a>
          <a href="/products" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>Products</a>
          <a href="/about" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>About</a>
          <a href="/contact" style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>Contact</a>
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <button style={{ background: 'none', border: 'none', color: 'white', fontSize: '24px', cursor: 'pointer' }}>
            <ShoppingCart />
          </button>
          <button style={{
            backgroundColor: '#8a2be2',
            color: 'white',
            border: 'none',
            padding: '8px 18px',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}>
            KIRISH
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;