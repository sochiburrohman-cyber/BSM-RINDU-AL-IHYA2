import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Leaf, ShoppingBag, BookOpen, User, Menu, X, LogIn, Trash2, Home as HomeIcon } from 'lucide-react';
import { useState, useEffect } from 'react';
import { auth, db } from './lib/firebase';
import { onAuthStateChanged, signInWithPopup, GoogleAuthProvider, signOut } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { UserProfile } from './types';
import { cn } from './lib/utils';

// Pages
const Home = () => (
  <div className="space-y-12">
    <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-emerald-900 text-white rounded-3xl mx-4 mt-4">
      <div className="absolute inset-0 opacity-40">
        <img 
          src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=2000" 
          alt="Eco Pesantren" 
          className="w-full h-full object-cover"
        />
      </div>
      <div className="relative z-10 text-center max-w-3xl px-6">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-bold mb-6 tracking-tight"
        >
          Pesantren <span className="text-emerald-400">Eco Hub</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl md:text-2xl text-emerald-50 mb-8"
        >
          Mengubah Sampah Menjadi Berkah. Dikelola Sepenuh Hati oleh Para Santri.
        </motion.p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/marketplace" className="px-8 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full font-medium transition-colors">
            Belanja Produk Daur Ulang
          </Link>
          <Link to="/education" className="px-8 py-3 bg-white text-emerald-900 hover:bg-emerald-50 rounded-full font-medium transition-colors">
            Ikuti Kelas Edukasi
          </Link>
        </div>
      </div>
    </section>

    <section className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center py-12">
      <div>
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Misi Kami</h2>
        <p className="text-lg text-gray-600 leading-relaxed mb-6">
          Pesantren Eco Hub adalah inisiatif Bank Sampah yang berbasis di lingkungan Pondok Pesantren. Program ini dikelola langsung oleh para Santri sebagai bagian dari dakwah lingkungan (Fiqh al-Bi’ah).
        </p>
        <p className="text-lg text-gray-600 leading-relaxed">
          Para Santri bertugas mengambil sampah dari seluruh area pesantren, memilahnya, dan mengolahnya menjadi produk bernilai guna tinggi seperti kerajinan daur ulang dan pakan ternak dari Maggot BSF.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-emerald-50 p-6 rounded-2xl">
          <Trash2 className="w-8 h-8 text-emerald-600 mb-4" />
          <h3 className="font-bold text-xl mb-2">Pilah Sampah</h3>
          <p className="text-sm text-gray-600">Edukasi pemilahan langsung dari sumbernya di asrama.</p>
        </div>
        <div className="bg-amber-50 p-6 rounded-2xl">
          <Leaf className="w-8 h-8 text-amber-600 mb-4" />
          <h3 className="font-bold text-xl mb-2">Budidaya Maggot</h3>
          <p className="text-sm text-gray-600">Solusi sampah organik menjadi pakan protein tinggi.</p>
        </div>
        <div className="bg-blue-50 p-6 rounded-2xl">
          <ShoppingBag className="w-8 h-8 text-blue-600 mb-4" />
          <h3 className="font-bold text-xl mb-2">Marketplace</h3>
          <p className="text-sm text-gray-600">Menjual hasil karya santri & hasil alam pesantren.</p>
        </div>
        <div className="bg-purple-50 p-6 rounded-2xl">
          <BookOpen className="w-8 h-8 text-purple-600 mb-4" />
          <h3 className="font-bold text-xl mb-2">Edukasi</h3>
          <p className="text-sm text-gray-600">Kelas lingkungan untuk kemandirian ekonomi pesantren.</p>
        </div>
      </div>
    </section>
  </div>
);

const Marketplace = () => (
  <div className="max-w-7xl mx-auto px-6 py-12">
    <h2 className="text-4xl font-bold text-gray-900 mb-2">Marketplace Santri</h2>
    <p className="text-gray-600 mb-10">Produk unggulan hasil kreativitas dan pengolahan limbah pesantren.</p>
    
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
      {[
        { id: 1, name: 'Pupuk Kompos Organik', price: 15000, img: 'https://images.unsplash.com/photo-1594904351111-a072f80b1a71?auto=format&fit=crop&q=80&w=600', cat: 'Maggot' },
        { id: 2, name: 'Tas Daur Ulang Plastik', price: 45000, img: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&q=80&w=600', cat: 'Recycle' },
        { id: 3, name: 'Maggot Kering (Super)', price: 35000, img: 'https://images.unsplash.com/photo-1596272875727-ed297ad609ac?auto=format&fit=crop&q=80&w=600', cat: 'Maggot' },
        { id: 4, name: 'Lampu Hias Paralon', price: 85000, img: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&q=80&w=600', cat: 'Recycle' },
      ].map(p => (
        <motion.div 
          key={p.id}
          whileHover={{ y: -5 }}
          className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 group"
        >
          <div className="h-48 overflow-hidden">
            <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="p-5">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600 mb-2 block">{p.cat}</span>
            <h3 className="font-bold text-lg mb-1">{p.name}</h3>
            <p className="text-emerald-700 font-bold mb-4">Rp {p.price.toLocaleString()}</p>
            <button className="w-full py-2 bg-gray-900 text-white rounded-lg hover:bg-emerald-600 transition-colors">
              Tambah ke Keranjang
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

const Education = () => (
  <div className="max-w-7xl mx-auto px-6 py-12">
    <h2 className="text-4xl font-bold text-gray-900 mb-2">Kelas Edukasi Lingkungan</h2>
    <p className="text-gray-600 mb-10">Dukung kemandirian pesantren dengan mengikuti pelatihan berbayar kami.</p>
    
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[
        { id: 1, title: 'Pelatihan Budidaya Maggot BSF', price: 150000, instructor: 'Ust. Ahmad & Tim Santri', img: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=600' },
        { id: 2, title: 'Workshop Daur Ulang Limbah Kreatif', price: 100000, instructor: 'Mbak Siti (Komunitas Kreatif)', img: 'https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&q=80&w=600' },
        { id: 3, title: 'Manajemen Bank Sampah Pesantren', price: 200000, instructor: 'Pengurus Eco Hub', img: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=600' },
      ].map(c => (
        <div key={c.id} className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100">
          <div className="h-56">
            <img src={c.img} alt={c.title} className="w-full h-full object-cover" />
          </div>
          <div className="p-8">
            <h3 className="text-2xl font-bold mb-2">{c.title}</h3>
            <p className="text-gray-500 mb-4 italic">Bersama {c.instructor}</p>
            <div className="flex items-center justify-between mt-6">
              <span className="text-2xl font-bold text-emerald-600">Rp {c.price.toLocaleString()}</span>
              <button className="px-6 py-2 bg-emerald-600 text-white rounded-full font-medium hover:bg-emerald-700 transition-colors">
                Daftar Kelas
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const Profile = ({ user }: { user: UserProfile | null }) => (
  <div className="max-w-4xl mx-auto px-6 py-12">
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
      {user ? (
        <div className="text-center">
          <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <User size={48} />
          </div>
          <h2 className="text-3xl font-bold mb-2">{user.displayName}</h2>
          <p className="text-gray-500 mb-4">{user.email}</p>
          <div className="inline-block px-4 py-1 bg-emerald-50 text-emerald-700 rounded-full text-sm font-semibold uppercase tracking-wider mb-8">
            Level: {user.role}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            <div className="bg-gray-50 p-6 rounded-2xl">
              <p className="text-xs text-gray-500 uppercase mb-1">Total Belanja</p>
              <p className="font-bold text-2xl">Rp 0</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-2xl">
              <p className="text-xs text-gray-500 uppercase mb-1">Kelas Diikuti</p>
              <p className="font-bold text-2xl">0 Kelas</p>
            </div>
          </div>

          {(user.role === 'santri' || user.role === 'admin') && (
            <div className="mt-8">
              <Link 
                to="/santri-dashboard" 
                className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-full font-medium hover:bg-emerald-600 transition-colors"
              >
                <Trash2 size={20} />
                <span>Masuk Dashboard Santri</span>
              </Link>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center">
          <p className="text-gray-500">Silakan login untuk melihat profil Anda.</p>
        </div>
      )}
    </div>
  </div>
);

const SantriDashboard = () => {
  const [logs, setLogs] = useState([
    { id: '1', location: 'Asrama Al-Ikhlas', weight: 12.5, type: 'Anorganik', date: '2026-05-01 08:30' },
    { id: '2', location: 'Dapur Umum', weight: 45.2, type: 'Organik', date: '2026-05-01 09:15' },
    { id: '3', location: 'Gedung Sekolah', weight: 8.7, type: 'Anorganik', date: '2026-05-01 10:00' },
  ]);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-4xl font-bold text-gray-900 mb-2">Dashboard Pengelolaan Sampah</h2>
          <p className="text-gray-600">Khusus Santri Petugas Bank Sampah Eco Hub.</p>
        </div>
        <button className="px-6 py-2 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700 transition-colors">
          Tambah Log Baru
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <p className="text-gray-500 text-sm uppercase mb-2">Total Organik</p>
          <p className="text-3xl font-bold text-emerald-600">45.2 Kg</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <p className="text-gray-500 text-sm uppercase mb-2">Total Anorganik</p>
          <p className="text-3xl font-bold text-blue-600">21.2 Kg</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <p className="text-gray-500 text-sm uppercase mb-2">Poin Keberkahan</p>
          <p className="text-3xl font-bold text-amber-600">1,240</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-6 py-4 font-semibold text-gray-600">Lokasi Penjemputan</th>
              <th className="px-6 py-4 font-semibold text-gray-600">Berat (Kg)</th>
              <th className="px-6 py-4 font-semibold text-gray-600">Jenis</th>
              <th className="px-6 py-4 font-semibold text-gray-600">Waktu</th>
              <th className="px-6 py-4 font-semibold text-gray-600">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {logs.map(log => (
              <tr key={log.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-medium">{log.location}</td>
                <td className="px-6 py-4">{log.weight} Kg</td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "px-3 py-1 rounded-full text-xs font-bold",
                    log.type === 'Organik' ? "bg-emerald-50 text-emerald-700" : "bg-blue-50 text-blue-700"
                  )}>
                    {log.type}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-500 text-sm">{log.date}</td>
                <td className="px-6 py-4">
                  <button className="text-gray-400 hover:text-red-500 transition-colors">
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default function App() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const userRef = doc(db, 'users', firebaseUser.uid);
        const userSnap = await getDoc(userRef);
        
        if (userSnap.exists()) {
          setUser(userSnap.data() as UserProfile);
        } else {
          const isAdminEmail = firebaseUser.email === 'sochiburrohman@gmail.com';
          const newUser: UserProfile = {
            uid: firebaseUser.uid,
            email: firebaseUser.email || '',
            displayName: firebaseUser.displayName || 'Guest',
            role: isAdminEmail ? 'admin' : 'customer',
            createdAt: new Date().toISOString()
          };
          await setDoc(userRef, newUser);
          setUser(newUser);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login Error:", error);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  const NavContent = () => {
    const location = useLocation();
    const navItems = [
      { path: '/', icon: <HomeIcon size={20} />, label: 'Beranda' },
      { path: '/marketplace', icon: <ShoppingBag size={20} />, label: 'Marketplace' },
      { path: '/education', icon: <BookOpen size={20} />, label: 'Edukasi' },
      { path: '/profile', icon: <User size={20} />, label: 'Profil' },
    ];

    return (
      <>
        {navItems.map(item => (
          <Link
            key={item.path}
            to={item.path}
            onClick={() => setMobileMenuOpen(false)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-200",
              location.pathname === item.path 
                ? "bg-emerald-600 text-white font-medium shadow-md shadow-emerald-200" 
                : "text-gray-600 hover:bg-gray-100"
            )}
          >
            {item.icon}
            <span>{item.label}</span>
          </Link>
        ))}
        {user ? (
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-full text-red-600 hover:bg-red-50 transition-colors"
          >
            <X size={20} />
            <span>Keluar</span>
          </button>
        ) : (
          <button 
            onClick={handleLogin}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-full font-medium hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-200"
          >
            <LogIn size={20} />
            <span>Masuk</span>
          </button>
        )}
      </>
    );
  };

  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-gray-50">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="w-12 h-12 border-4 border-emerald-600 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                <Leaf size={24} />
              </div>
              <span className="font-bold text-xl tracking-tight">Eco Hub</span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-4">
              <NavContent />
            </div>

            {/* Mobile Toggle */}
            <button 
              className="md:hidden p-2 text-gray-600"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>

        {/* Mobile menu overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              className="fixed inset-0 z-40 bg-white flex flex-col items-center justify-center gap-8 md:hidden"
            >
              <NavContent />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <main className="pt-16 pb-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/education" element={<Education />} />
            <Route path="/profile" element={<Profile user={user} />} />
            <Route path="/santri-dashboard" element={<SantriDashboard />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-gray-100 py-12 border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <Leaf className="text-emerald-600" />
              <span className="font-bold text-lg">Pesantren Eco Hub</span>
            </div>
            <div className="flex gap-8 text-sm text-gray-500">
              <Link to="/" className="hover:text-emerald-600">Kebijakan Privasi</Link>
              <Link to="/" className="hover:text-emerald-600">Syarat & Ketentuan</Link>
              <Link to="/" className="hover:text-emerald-600">Kontak Santri</Link>
            </div>
            <p className="text-xs text-gray-400">© 2026 Pengelola Bank Sampah Santri. Semua Hak Dilindungi.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}
