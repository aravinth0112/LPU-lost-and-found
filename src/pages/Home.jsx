import { Link } from 'react-router-dom';
import { Search, PlusCircle, MinusCircle, Layout, List, Handshake } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <header className="bg-gradient-to-br from-primary/10 to-background py-24 border-b border-border">
        <div className="container mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-extrabold text-secondary mb-6 tracking-tight"
          >
            Lost something? <br />
            <span className="text-primary">We help you find it.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-secondary max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            LPU Lost & Found: The premium student hub to reclaim belongings. Fast, Direct, and Connected within the campus community.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col md:flex-row justify-center gap-4"
          >
            <Link to="/report-lost" className="btn btn-primary">
              <MinusCircle className="w-5 h-5" /> I Lost Something
            </Link>
            <Link to="/report-found" className="btn btn-outline">
              <PlusCircle className="w-5 h-5" /> I Found Something
            </Link>
          </motion.div>
        </div>
      </header>

      {/* How It Works */}
      <section className="py-20 bg-surface">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-extrabold text-center mb-16 text-secondary">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
                <Layout className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold mb-4">1. Report</h3>
              <p className="text-secondary leading-relaxed">Fill out a simple form with details about the item. Add photos to help quick identification.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
                <List className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold mb-4">2. Browse</h3>
              <p className="text-secondary leading-relaxed">Explore our categorized listings to find matches. We use AI to suggest potential pairings.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
                <Handshake className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold mb-4">3. Connect</h3>
              <p className="text-secondary leading-relaxed">Reach out directly and arrange a secure meet-up on campus to retrieve your belonging.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Items Preview (Coming soon in full migration) */}
      <section className="py-20 bg-background border-y border-border">
        <div className="container mx-auto px-4 flex flex-col items-center">
            <h2 className="text-3xl font-bold mb-8">Ready to start searching?</h2>
            <Link to="/browse" className="btn btn-primary px-8">Browse All Listings</Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
