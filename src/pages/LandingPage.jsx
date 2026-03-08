import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Heart, Activity, Shield, Users, ArrowRight, CheckCircle, Smartphone, Globe } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();

  const fadeIn = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  return (
    <div className="overflow-x-hidden pt-16 bg-slate-50">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100 via-slate-50 to-white overflow-hidden">
        {/* Animated Background Blobs */}
        <motion.div 
          animate={{ scale: [1, 1.1, 1], x: [0, 20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 right-0 -mr-24 -mt-24 w-[500px] h-[500px] bg-blue-400 opacity-20 rounded-full blur-[100px]"
        ></motion.div>
        <motion.div 
          animate={{ scale: [1, 1.2, 1], x: [0, -30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 left-0 -ml-24 -mb-24 w-[600px] h-[600px] bg-green-400 opacity-10 rounded-full blur-[100px]"
        ></motion.div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div variants={staggerContainer} initial="initial" animate="animate">
              <motion.div variants={fadeIn} className="inline-flex items-center px-4 py-2 rounded-full bg-white border border-blue-100 text-blue-700 font-bold text-sm mb-8 shadow-sm">
                <Shield className="w-4 h-4 mr-2 text-blue-500" />
                Next-Gen Healthcare Management
              </motion.div>
              <motion.h1 variants={fadeIn} className="text-6xl lg:text-8xl font-extrabold tracking-tight mb-8 leading-[1.1]">
                Health <span className="text-blue-600 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">Simplified</span> For Everyone
              </motion.h1>
              <motion.p variants={fadeIn} className="text-xl text-slate-600 mb-10 max-w-lg leading-relaxed">
                Streamlining clinical workflows and patient care through intelligent automation, directly supporting 
                <span className="font-bold text-healthcare-green"> SDG 3: Good Health and Well-being</span>.
              </motion.p>
              <motion.div variants={fadeIn} className="flex flex-wrap gap-5">
                <button 
                  onClick={() => navigate('/login')}
                  className="btn-primary flex items-center gap-2 group"
                >
                  Get Started 
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="px-8 py-4 bg-white border border-slate-200 hover:border-blue-600 text-slate-700 rounded-2xl font-bold text-lg transition-all hover:shadow-md">
                  View Demo
                </button>
              </motion.div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative hidden lg:block"
            >
              <div className="glass-card p-10 rounded-[2.5rem] relative z-20 border-white/40">
                <div className="flex items-center justify-between mb-10">
                  <div className="flex items-center space-x-4">
                    <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-200 animate-float">
                      <Activity className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="font-bold text-xl">Hospital Dynamics</h3>
                      <p className="text-sm text-slate-500">Live operational status</p>
                    </div>
                  </div>
                  <div className="bg-green-100 text-green-600 px-3 py-1 rounded-full font-bold text-sm">+24% Optimal</div>
                </div>
                <div className="space-y-6">
                  {[
                    { label: 'Wait Time Reduction', val: 85, color: 'bg-blue-500' },
                    { label: 'Patient Satisfaction', val: 98, color: 'bg-green-500' },
                    { label: 'Data Accuracy', val: 100, color: 'bg-blue-400' }
                  ].map((item, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex justify-between text-sm font-bold text-slate-600">
                        <span>{item.label}</span>
                        <span>{item.val}%</span>
                      </div>
                      <div className="h-3 bg-slate-200/50 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${item.val}%` }}
                          transition={{ delay: 0.5 + (i * 0.2), duration: 1.5, ease: "anticipate" }}
                          className={`h-full ${item.color} shadow-[0_0_10px_rgba(37,99,235,0.3)]`}
                        ></motion.div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {/* Floating UI Elements */}
              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-12 -right-8 glass-card p-5 rounded-2xl z-30 flex items-center gap-4 border-blue-100"
              >
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400">Success</p>
                  <p className="text-sm font-bold">Record Digitalized</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Modern Features Section */}
      <section className="py-32 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-24"
          >
            <motion.span variants={fadeIn} className="text-blue-600 font-bold uppercase tracking-widest text-sm">Our Mission</motion.span>
            <motion.h2 variants={fadeIn} className="text-5xl font-extrabold mt-4 mb-6">Alignment with SDG 3</motion.h2>
            <motion.p variants={fadeIn} className="text-xl text-slate-500 max-w-3xl mx-auto leading-relaxed">
              We leverage cutting-edge technology to ensure healthy lives and promote well-being for all at all ages, 
              focusing on access, efficiency, and security.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                title: "Efficiency First",
                description: "Our adaptive scheduling system significantly reduces patient waiting times, ensuring timely medical attention.",
                icon: <Activity className="w-10 h-10 text-blue-600" />,
                gradient: "from-blue-50 to-white"
              },
              {
                title: "Secure Records",
                description: "Blockchain-inspired security ensures that patient records are immutable, secure, and instantly accessible to authorized users.",
                icon: <Shield className="w-10 h-10 text-green-600" />,
                gradient: "from-green-50 to-white"
              },
              {
                title: "Universal Access",
                description: "Breaking geographical barriers by providing a centralized platform for healthcare management and telemedicine integration.",
                icon: <Globe className="w-10 h-10 text-blue-500" />,
                gradient: "from-blue-50 to-white"
              }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2, duration: 0.8 }}
                whileHover={{ y: -10 }}
                className={`p-10 rounded-[2.5rem] bg-gradient-to-br ${feature.gradient} border border-slate-100 shadow-sm hover:shadow-2xl transition-all group`}
              >
                <div className={`w-20 h-20 rounded-3xl bg-white shadow-xl flex items-center justify-center mb-8 group-hover:rotate-6 transition-transform`}>
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold mb-5">{feature.title}</h3>
                <p className="text-slate-500 leading-relaxed text-lg">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Performance Bar Section */}
      <section className="py-24 bg-slate-900 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            {[
              { label: "Active Users", value: "25k+" },
              { label: "Providers", value: "850+" },
              { label: "Data Uptime", value: "99.9%" },
              { label: "Wait Reduced", value: "60%" }
            ].map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="text-5xl lg:text-6xl font-extrabold text-white mb-3 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-blue-200">{stat.value}</div>
                <div className="text-blue-200/60 font-bold uppercase tracking-widest text-xs">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-600 rounded-[3rem] p-12 lg:p-20 relative overflow-hidden shadow-2xl shadow-blue-200">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl lg:text-6xl font-extrabold text-white mb-8 leading-tight">Ready to Transform Your Clinic?</h2>
                <p className="text-blue-100 text-xl mb-10 max-w-lg">
                  Join 850+ healthcare providers already optimizing their services with our platform.
                </p>
                <button 
                  onClick={() => navigate('/login')}
                  className="px-10 py-5 bg-white text-blue-600 rounded-2xl font-bold text-xl hover:bg-blue-50 transition-all shadow-xl"
                >
                  Create Account Now
                </button>
              </div>
              <div className="hidden lg:block">
                <div className="p-8 bg-blue-500/30 rounded-3xl border border-white/20 backdrop-blur-md">
                   <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-blue-600">
                        <Smartphone className="w-7 h-7" />
                      </div>
                      <p className="text-white font-bold">Mobile First Access</p>
                   </div>
                   <div className="space-y-3">
                      <div className="h-2 bg-white/20 rounded-full w-full"></div>
                      <div className="h-2 bg-white/20 rounded-full w-3/4"></div>
                      <div className="h-2 bg-white/20 rounded-full w-1/2"></div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-slate-200 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-8">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                  <Heart className="w-6 h-6 fill-current" />
                </div>
                <span className="text-2xl font-extrabold tracking-tight text-slate-900">
                  Health<span className="text-blue-600">Care</span>
                </span>
              </div>
              <p className="text-slate-500 text-lg max-w-sm leading-relaxed mb-8">
                Advancing global healthcare through technology, empathy, and innovation. Fully committed to Sustainable Development Goal 3.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-6">Product</h4>
              <ul className="space-y-4 text-slate-500 font-medium">
                <li><a href="#" className="hover:text-blue-600 transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Solutions</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Security</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-6">Company</h4>
              <ul className="space-y-4 text-slate-500 font-medium">
                <li><a href="#" className="hover:text-blue-600 transition-colors">About</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">SDG Impact</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center text-slate-400 font-medium">
            <p>© 2026 HealthCare Management System. All rights reserved.</p>
            <div className="flex space-x-8 mt-6 md:mt-0">
              <a href="#" className="hover:text-slate-900 transition-colors">Privacy</a>
              <a href="#" className="hover:text-slate-900 transition-colors">Terms</a>
              <a href="#" className="hover:text-slate-900 transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
