
import React, { useState, useEffect, useMemo } from 'react';
import { 
  Cat, 
  Bike, 
  Briefcase, 
  GraduationCap, 
  Car, 
  Loader2, 
  ArrowLeft, 
  CheckCircle2, 
  ShieldCheck, 
  Zap, 
  Clock,
  User,
  Mail,
  MapPin,
  FileText,
  Calendar,
  DollarSign,
  Phone,
  Lock,
  LogOut,
  XCircle,
  ChevronRight,
  Trash2
} from 'lucide-react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { Screen, ServiceCardData, FormData, LoanRequest } from './types';

// --- Utils ---

const calculateProgress = (data: FormData) => {
  const fields = Object.values(data);
  const filledFields = fields.filter(value => value.trim() !== '').length;
  return (filledFields / fields.length) * 100;
};

// --- Components ---

const MouseGlow = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.07 }}
    >
      <motion.div
        className="absolute h-[600px] w-[600px] rounded-full bg-orange-600 blur-[150px]"
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />
    </motion.div>
  );
};

// Typed as React.FC to properly handle React attributes like key and avoid TS errors
const Header: React.FC<{ onReset: () => void }> = ({ onReset }) => (
  <motion.header 
    onClick={onReset}
    whileHover="animate"
    initial="initial"
    className="relative z-10 flex flex-col items-center py-6 md:py-14 cursor-pointer group select-none"
  >
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-br from-orange-600 to-orange-400 p-3 md:p-5 rounded-full shadow-2xl shadow-orange-600/20 group-hover:scale-110 transition-transform flex items-center justify-center"
    >
      <motion.div
        variants={{
          initial: { rotate: 0, scaleY: 1 },
          animate: {
            rotate: [-4, 4, -4],
            scaleY: [1, 1, 1, 0.1, 1, 1, 1, 0.1, 1],
            transition: {
              rotate: { duration: 4, repeat: Infinity, ease: "easeInOut" },
              scaleY: { duration: 3, repeat: Infinity, times: [0, 0.45, 0.48, 0.5, 0.52, 0.85, 0.88, 0.9, 1], ease: "easeInOut" }
            }
          }
        }}
      >
        <Cat size={32} className="text-black md:w-14 md:h-14" />
      </motion.div>
    </motion.div>
    <motion.h1 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2, duration: 0.5 }}
      className="mt-3 md:mt-4 text-2xl md:text-5xl font-black tracking-tighter text-white group-hover:text-orange-500 transition-colors uppercase text-center"
    >
      Gato <span className="bg-gradient-to-r from-orange-500 to-amber-400 bg-clip-text text-transparent">Laranja</span>
    </motion.h1>
    <p className="text-gray-500 text-[8px] md:text-sm font-bold tracking-[0.3em] md:tracking-[0.4em] mt-1 md:mt-2 uppercase">Crédito na Velocidade da Luz</p>
  </motion.header>
);

// Typed as React.FC to properly handle the 'key' prop when used in lists, fixing the TS error at usage site
const ServiceCard: React.FC<{ service: ServiceCardData; onClick: () => void; index: number }> = ({ service, onClick, index }) => {
  const Icon = service.icon;
  return (
    <motion.div
      variants={{
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0, transition: { delay: index * 0.1 } }
      }}
      whileHover={{ scale: 1.03, translateY: -5 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="relative overflow-hidden bg-white/5 backdrop-blur-xl border border-white/10 p-6 md:p-9 rounded-[2rem] md:rounded-[2.5rem] cursor-pointer hover:border-orange-500/50 transition-all group flex flex-col items-center text-center h-full shadow-2xl active:bg-white/10 touch-manipulation"
    >
      <div className="absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-orange-600/10 blur-[40px] md:blur-[50px] -mr-10 -mt-10 group-hover:bg-orange-600/20 transition-colors" />
      
      <div className="relative z-10 bg-gradient-to-br from-orange-600/20 to-orange-400/5 p-4 md:p-5 rounded-2xl group-hover:from-orange-600 group-hover:to-orange-400 transition-all duration-500 mb-4 md:mb-6 group-hover:shadow-lg group-hover:shadow-orange-600/30">
        <Icon size={28} className="text-orange-500 group-hover:text-black md:w-10 md:h-10 transition-colors duration-500" />
      </div>
      
      <h3 className="relative z-10 text-lg md:text-2xl font-black mb-2 md:mb-3 text-white leading-tight group-hover:text-orange-500 transition-colors">
        {service.title}
      </h3>
      <p className="relative z-10 text-gray-400 text-xs md:text-base leading-relaxed font-medium">
        {service.description}
      </p>
    </motion.div>
  );
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [selectedService, setSelectedService] = useState<ServiceCardData | null>(null);
  const [formData, setFormData] = useState<FormData>({
    fullName: '', email: '', address: '', cpf: '', age: '', amount: '', whatsapp: ''
  });
  const [adminCreds, setAdminCreds] = useState({ username: '', password: '' });
  const [loanRequests, setLoanRequests] = useState<LoanRequest[]>(() => {
    try {
      const saved = localStorage.getItem('gato_laranja_requests');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });
  const [error, setError] = useState('');

  const progress = useMemo(() => calculateProgress(formData), [formData]);

  useEffect(() => {
    localStorage.setItem('gato_laranja_requests', JSON.stringify(loanRequests));
  }, [loanRequests]);

  const services: ServiceCardData[] = [
    { id: 'moto', title: 'Motoboys e Motoristas', description: 'Crédito rápido para quem vive nas ruas. Dinheiro na conta sem enrolação.', icon: Bike },
    { id: 'mei', title: 'Autônomos e MEI', description: 'Capital de giro inteligente para o seu negócio decolar agora.', icon: Briefcase },
    { id: 'student', title: 'Estudantes', description: 'Invista no seu diploma com taxas reduzidas e fôlego para pagar.', icon: GraduationCap },
    { id: 'personal', title: 'Crédito Pessoal', description: 'Dinheiro extra para qualquer hora. Simples, direto e seguro.', icon: Car },
  ];

  const handleServiceSelect = (service: ServiceCardData) => {
    setSelectedService(service);
    setCurrentScreen('form');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentScreen('loading');
    
    const uniqueId = `REQ-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    
    const newRequest: LoanRequest = {
      ...formData,
      id: uniqueId,
      status: 'pending',
      timestamp: new Date().toLocaleString('pt-BR'),
      serviceTitle: selectedService?.title || 'Crédito Geral'
    };

    setTimeout(() => {
      setLoanRequests(prev => {
        if (prev.find(r => r.id === newRequest.id)) return prev;
        return [newRequest, ...prev];
      });
      setCurrentScreen('success');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 2500);
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminCreds.username === 'brunin65' && adminCreds.password === 'meupinto') {
      setCurrentScreen('adminDashboard');
      setError('');
    } else {
      setError('Credenciais inválidas.');
    }
  };

  const updateRequestStatus = (id: string, status: 'pending' | 'approved' | 'rejected') => {
    setLoanRequests(prev => prev.map(req => req.id === id ? { ...req, status } : req));
  };

  const deleteRequest = (id: string) => {
    if (window.confirm("Deseja realmente remover esta solicitação?")) {
      setLoanRequests(prev => prev.filter(req => req.id !== id));
    }
  };

  const resetToHome = () => {
    setCurrentScreen('home');
    setSelectedService(null);
    setFormData({ fullName: '', email: '', address: '', cpf: '', age: '', amount: '', whatsapp: '' });
    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const updateForm = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col px-3 sm:px-6 md:px-8 selection:bg-orange-500/30 overflow-x-hidden">
      <MouseGlow />
      <Header onReset={resetToHome} />

      <main className="relative z-10 flex-grow max-w-6xl mx-auto w-full py-4 md:py-8 lg:py-12">
        <AnimatePresence mode="wait">
          {currentScreen === 'home' && (
            <motion.div
              key="home"
              initial="initial"
              animate="animate"
              exit={{ opacity: 0, y: -20 }}
              className="space-y-10 md:space-y-24"
            >
              <section className="text-center space-y-4 md:space-y-6 px-2 md:px-4">
                <motion.h2 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8 }}
                  className="text-3xl sm:text-5xl md:text-7xl font-black text-white max-w-4xl mx-auto leading-tight md:leading-none tracking-tighter"
                >
                  O crédito que <span className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 bg-clip-text text-transparent">acelera</span> sua vida.
                </motion.h2>
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-gray-400 text-sm sm:text-lg md:text-2xl max-w-2xl mx-auto font-medium"
                >
                  Sem pegadinhas, sem burocracia. O Gato Laranja resolve seu problema financeiro em minutos.
                </motion.p>
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex flex-wrap justify-center gap-2 sm:gap-6 md:gap-8 pt-4"
                >
                   <div className="flex items-center gap-1.5 md:gap-2 text-white/50 text-[9px] sm:text-xs md:text-sm font-black uppercase tracking-[0.15em] md:tracking-[0.2em] bg-white/5 px-3 md:px-4 py-1.5 md:py-2 rounded-full border border-white/10 backdrop-blur-sm">
                     <Zap size={14} className="text-orange-500 md:w-4 md:h-4" /> Aprovação Instantânea
                   </div>
                   <div className="flex items-center gap-1.5 md:gap-2 text-white/50 text-[9px] sm:text-xs md:text-sm font-black uppercase tracking-[0.15em] md:tracking-[0.2em] bg-white/5 px-3 md:px-4 py-1.5 md:py-2 rounded-full border border-white/10 backdrop-blur-sm">
                     <ShieldCheck size={14} className="text-orange-500 md:w-4 md:h-4" /> Proteção Total
                   </div>
                   <div className="flex items-center gap-1.5 md:gap-2 text-white/50 text-[9px] sm:text-xs md:text-sm font-black uppercase tracking-[0.15em] md:tracking-[0.2em] bg-white/5 px-3 md:px-4 py-1.5 md:py-2 rounded-full border border-white/10 backdrop-blur-sm">
                     <Clock size={14} className="text-orange-500 md:w-4 md:h-4" /> 24 Horas Online
                   </div>
                </motion.div>
              </section>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 px-2">
                {services.map((s, idx) => (
                  <ServiceCard key={s.id} service={s} onClick={() => handleServiceSelect(s)} index={idx} />
                ))}
              </div>
            </motion.div>
          )}

          {currentScreen === 'form' && (
            <motion.div
              key="form"
              initial={{ opacity: 0, scale: 0.98, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="max-w-2xl mx-auto w-full px-2"
            >
              <button 
                onClick={() => setCurrentScreen('home')} 
                className="flex items-center gap-2 text-gray-500 hover:text-white mb-6 md:mb-8 transition-colors group text-xs md:text-base font-black uppercase tracking-[0.2em] active:scale-95 touch-manipulation"
              >
                <ArrowLeft size={16} className="md:w-[18px] group-hover:-translate-x-1 transition-transform" /> Voltar
              </button>
              
              <div className="relative overflow-hidden bg-white/5 backdrop-blur-2xl border border-white/10 p-5 sm:p-10 md:p-14 rounded-[2rem] md:rounded-[3rem] shadow-2xl">
                <div className="absolute top-0 left-0 w-full h-1.5 bg-white/5">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    className="h-full bg-gradient-to-r from-orange-600 to-amber-400 shadow-[0_0_15px_rgba(249,115,22,0.5)]"
                  />
                </div>

                <div className="mb-8 md:mb-14 flex items-center gap-4 md:gap-5">
                  <div className="bg-gradient-to-br from-orange-600 to-orange-400 p-2.5 md:p-4 rounded-xl md:rounded-2xl text-black shadow-xl shadow-orange-600/20">
                    {selectedService && <selectedService.icon size={20} className="md:w-8 md:h-8" />}
                  </div>
                  <div>
                    <h2 className="text-lg md:text-3xl font-black text-white leading-none">Solicitação</h2>
                    <p className="text-orange-500 text-[10px] md:text-sm font-black uppercase tracking-widest mt-1">{selectedService?.title}</p>
                  </div>
                </div>
                
                <form onSubmit={handleFormSubmit} className="space-y-4 md:space-y-8">
                  <div className="space-y-1.5 md:space-y-2">
                    <label className="text-[9px] md:text-xs font-black text-gray-500 uppercase tracking-[0.3em]">Nome Completo</label>
                    <input required type="text" placeholder="Ex: João da Silva Santos" className="w-full bg-white/5 border border-white/10 rounded-xl md:rounded-2xl px-4 md:px-5 py-3.5 md:py-5 text-white focus:outline-none focus:border-orange-500/50 focus:bg-white/10 transition-all text-base md:text-lg appearance-none placeholder:text-gray-700" value={formData.fullName} onChange={(e) => updateForm('fullName', e.target.value)} />
                  </div>
                  <div className="space-y-1.5 md:space-y-2">
                    <label className="text-[9px] md:text-xs font-black text-gray-500 uppercase tracking-[0.3em]">E-mail para Contato</label>
                    <input required type="email" placeholder="joao@exemplo.com" className="w-full bg-white/5 border border-white/10 rounded-xl md:rounded-2xl px-4 md:px-5 py-3.5 md:py-5 text-white focus:outline-none focus:border-orange-500/50 focus:bg-white/10 transition-all text-base md:text-lg appearance-none placeholder:text-gray-700" value={formData.email} onChange={(e) => updateForm('email', e.target.value)} />
                  </div>
                  <div className="space-y-1.5 md:space-y-2">
                    <label className="text-[9px] md:text-xs font-black text-gray-500 uppercase tracking-[0.3em]">Endereço Completo</label>
                    <textarea required rows={2} placeholder="Rua, Número, Complemento, Cidade/UF" className="w-full bg-white/5 border border-white/10 rounded-xl md:rounded-2xl px-4 md:px-5 py-3.5 md:py-5 text-white focus:outline-none focus:border-orange-500/50 focus:bg-white/10 transition-all resize-none text-base md:text-lg appearance-none placeholder:text-gray-700" value={formData.address} onChange={(e) => updateForm('address', e.target.value)} />
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                    <div className="space-y-1.5 md:space-y-2">
                      <label className="text-[9px] md:text-xs font-black text-gray-500 uppercase tracking-[0.3em]">CPF</label>
                      <input required type="text" placeholder="000.000.000-00" className="w-full bg-white/5 border border-white/10 rounded-xl md:rounded-2xl px-4 md:px-5 py-3.5 md:py-5 text-white focus:outline-none focus:border-orange-500/50 focus:bg-white/10 transition-all text-base md:text-lg appearance-none placeholder:text-gray-700" value={formData.cpf} onChange={(e) => updateForm('cpf', e.target.value)} />
                    </div>
                    <div className="space-y-1.5 md:space-y-2">
                      <label className="text-[9px] md:text-xs font-black text-gray-500 uppercase tracking-[0.3em]">Idade</label>
                      <input required type="number" placeholder="Sua idade" className="w-full bg-white/5 border border-white/10 rounded-xl md:rounded-2xl px-4 md:px-5 py-3.5 md:py-5 text-white focus:outline-none focus:border-orange-500/50 focus:bg-white/10 transition-all text-base md:text-lg appearance-none placeholder:text-gray-700" value={formData.age} onChange={(e) => updateForm('age', e.target.value)} />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                    <div className="space-y-1.5 md:space-y-2">
                      <label className="text-[9px] md:text-xs font-black text-gray-500 uppercase tracking-[0.3em]">Valor Desejado (R$)</label>
                      <input required type="number" placeholder="Ex: 2500" className="w-full bg-white/5 border border-white/10 rounded-xl md:rounded-2xl px-4 md:px-5 py-3.5 md:py-5 text-green-500 font-black focus:outline-none focus:border-orange-500/50 focus:bg-white/10 transition-all text-base md:text-2xl appearance-none placeholder:text-gray-700" value={formData.amount} onChange={(e) => updateForm('amount', e.target.value)} />
                    </div>
                    <div className="space-y-1.5 md:space-y-2">
                      <label className="text-[9px] md:text-xs font-black text-gray-500 uppercase tracking-[0.3em]">WhatsApp</label>
                      <input required type="tel" placeholder="(00) 00000-0000" className="w-full bg-white/5 border border-white/10 rounded-xl md:rounded-2xl px-4 md:px-5 py-3.5 md:py-5 text-white focus:outline-none focus:border-orange-500/50 focus:bg-white/10 transition-all text-base md:text-lg appearance-none placeholder:text-gray-700" value={formData.whatsapp} onChange={(e) => updateForm('whatsapp', e.target.value)} />
                    </div>
                  </div>
                  
                  <motion.button 
                    whileHover={{ scale: 1.02 }} 
                    whileTap={{ scale: 0.98 }} 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-orange-600 to-orange-400 hover:from-orange-500 hover:to-orange-300 text-black font-black text-sm md:text-xl py-4 md:py-6 rounded-xl md:rounded-[1.5rem] shadow-2xl shadow-orange-600/30 transition-all mt-4 md:mt-6 uppercase tracking-[0.1em] touch-manipulation"
                  >
                    Enviar Solicitação
                  </motion.button>
                </form>
              </div>
            </motion.div>
          )}

          {currentScreen === 'loading' && (
            <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center justify-center py-24 md:py-32 text-center">
              <div className="relative mb-8 md:mb-10">
                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}>
                  <Loader2 size={60} className="text-orange-500 md:w-32 md:h-32 opacity-20" />
                </motion.div>
                <motion.div 
                  animate={{ scale: [1, 1.2, 1] }} 
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                >
                  <Cat size={24} className="text-orange-500 md:w-10 md:h-10" />
                </motion.div>
              </div>
              <h2 className="text-2xl md:text-5xl font-black mb-2 bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent">Analizando Perfil...</h2>
              <p className="text-gray-500 text-sm md:text-xl animate-pulse font-medium">Processamento de dados em tempo real.</p>
            </motion.div>
          )}

          {currentScreen === 'success' && (
            <motion.div key="success" initial={{ opacity: 0, scale: 0.9, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} className="max-w-2xl mx-auto text-center py-4 md:py-12 px-2">
              <div className="bg-white/5 backdrop-blur-2xl border border-white/10 p-6 md:p-16 rounded-[2.5rem] md:rounded-[4rem] shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1.5 md:h-2 bg-green-500 shadow-[0_0_20px_rgba(34,197,94,0.5)]" />
                
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 12 }} className="bg-gradient-to-br from-green-500 to-emerald-400 w-16 h-16 md:w-32 md:h-32 rounded-full flex items-center justify-center mx-auto mb-6 md:mb-10 shadow-2xl shadow-green-500/20">
                  <CheckCircle2 size={28} className="text-black md:w-16 md:h-16" />
                </motion.div>
                
                <h2 className="text-2xl md:text-6xl font-black mb-4 md:mb-6 uppercase text-white tracking-tighter">Tudo Certo!</h2>
                <p className="text-gray-400 text-sm md:text-2xl mb-8 md:mb-12 px-2 md:px-4 font-medium leading-relaxed">
                  Fala, <span className="text-orange-500 font-black">{formData.fullName.split(' ')[0]}</span>! Seu pedido entrou na fila de análise prioritária.
                </p>
                
                <div className="bg-white/5 p-4 md:p-8 rounded-2xl md:rounded-[2rem] mb-8 md:mb-12 text-left space-y-3 md:space-y-4 border border-white/5">
                  <h4 className="text-gray-500 text-[8px] md:text-[10px] font-black uppercase tracking-[0.4em] mb-2 md:mb-4 text-center">Resumo da Operação</h4>
                  <div className="flex justify-between items-center border-b border-white/5 pb-2 md:pb-3">
                    <span className="text-gray-500 text-[10px] md:text-base font-bold">Solicitado</span>
                    <span className="text-green-500 font-black text-sm md:text-2xl">R$ {parseFloat(formData.amount).toLocaleString('pt-BR')}</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-white/5 pb-2 md:pb-3">
                    <span className="text-gray-500 text-[10px] md:text-base font-bold">WhatsApp</span>
                    <span className="text-white font-black text-[10px] md:text-base">{formData.whatsapp}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 text-[10px] md:text-base font-bold">Previsão</span>
                    <span className="bg-orange-600/20 text-orange-500 px-3 md:px-4 py-1 rounded-full font-black text-[8px] md:text-xs uppercase tracking-widest border border-orange-500/20">Até 15 Min</span>
                  </div>
                </div>
                
                <motion.button 
                  whileHover={{ scale: 1.03 }} 
                  whileTap={{ scale: 0.97 }} 
                  onClick={resetToHome} 
                  className="w-full bg-white text-black px-8 md:px-10 py-4 md:py-5 rounded-xl md:rounded-[1.5rem] font-black transition-all shadow-2xl uppercase text-xs md:text-base tracking-widest active:scale-95 touch-manipulation"
                >
                  Voltar ao Início
                </motion.button>
              </div>
            </motion.div>
          )}

          {currentScreen === 'adminLogin' && (
            <motion.div key="adminLogin" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="max-w-md mx-auto w-full pt-4 md:pt-12 px-2">
              <div className="bg-white/5 backdrop-blur-2xl border border-white/10 p-8 md:p-14 rounded-[2rem] md:rounded-[3rem] shadow-2xl">
                <div className="text-center mb-8 md:mb-10">
                  <div className="bg-gradient-to-br from-orange-600 to-orange-400 w-12 h-12 md:w-20 md:h-20 rounded-2xl md:rounded-3xl flex items-center justify-center mx-auto mb-4 md:mb-6 shadow-2xl shadow-orange-600/30 rotate-12">
                    <Lock size={24} className="text-black md:w-10 md:h-10" />
                  </div>
                  <h2 className="text-xl md:text-3xl font-black text-white">Central ADM</h2>
                  <p className="text-gray-500 text-[10px] md:text-sm font-bold uppercase tracking-widest mt-1 md:mt-2">Acesso Restrito</p>
                </div>
                <form onSubmit={handleAdminLogin} className="space-y-4 md:space-y-6">
                  <div className="space-y-1.5 md:space-y-2">
                    <label className="text-[8px] md:text-[10px] font-black text-gray-500 uppercase tracking-widest">Identificação</label>
                    <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-xl md:rounded-2xl px-4 md:px-5 py-3.5 md:py-4 text-white focus:border-orange-500 outline-none text-base appearance-none" value={adminCreds.username} onChange={e => setAdminCreds(p => ({ ...p, username: e.target.value }))} />
                  </div>
                  <div className="space-y-1.5 md:space-y-2">
                    <label className="text-[8px] md:text-[10px] font-black text-gray-500 uppercase tracking-widest">Senha Mestra</label>
                    <input required type="password" className="w-full bg-white/5 border border-white/10 rounded-xl md:rounded-2xl px-4 md:px-5 py-3.5 md:py-4 text-white focus:border-orange-500 outline-none text-base appearance-none" value={adminCreds.password} onChange={e => setAdminCreds(p => ({ ...p, password: e.target.value }))} />
                  </div>
                  {error && <p className="text-red-500 text-[10px] md:text-xs text-center font-black uppercase italic animate-pulse">{error}</p>}
                  <button type="submit" className="w-full bg-orange-600 text-black py-4 md:py-5 rounded-xl md:rounded-2xl font-black hover:bg-orange-500 transition-colors uppercase text-xs md:text-sm tracking-widest shadow-2xl active:scale-95 touch-manipulation">Autenticar</button>
                  <button type="button" onClick={() => setCurrentScreen('home')} className="w-full text-gray-600 text-[10px] py-2 hover:text-white transition-colors uppercase font-black tracking-widest">Cancelar</button>
                </form>
              </div>
            </motion.div>
          )}

          {currentScreen === 'adminDashboard' && (
            <motion.div key="adminDashboard" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6 md:space-y-12 px-2">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/10 pb-6 md:pb-10">
                <div className="flex items-center gap-4 md:gap-5">
                  <div className="bg-gradient-to-br from-orange-600 to-orange-400 p-3 md:p-4 rounded-xl md:rounded-2xl shadow-2xl shadow-orange-600/20">
                    <ShieldCheck size={24} className="text-black md:w-8 md:h-8" />
                  </div>
                  <div>
                    <h2 className="text-xl md:text-5xl font-black uppercase leading-tight md:leading-none tracking-tighter text-white">Controle</h2>
                    <p className="text-orange-500 text-[10px] md:text-sm mt-1 uppercase font-black tracking-widest">{loanRequests.length} Requisições</p>
                  </div>
                </div>
                <button onClick={() => setCurrentScreen('home')} className="flex items-center justify-center gap-2 bg-white/5 border border-white/10 hover:bg-red-900/40 hover:text-red-500 px-6 md:px-8 py-3.5 md:py-4 rounded-xl md:rounded-2xl transition-all font-black text-[10px] md:text-xs uppercase tracking-widest active:scale-95 shadow-xl touch-manipulation">
                  <LogOut size={16} /> Sair
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 md:gap-6 pb-20">
                {loanRequests.length === 0 ? (
                  <div className="bg-white/5 backdrop-blur-xl border border-white/10 py-16 md:py-32 rounded-[2rem] md:rounded-[3rem] text-center shadow-2xl">
                    <Cat size={48} className="mx-auto text-white/5 mb-4 md:mb-6" />
                    <h3 className="text-lg md:text-3xl font-black text-gray-700 uppercase tracking-tighter">Sem solicitações no momento.</h3>
                  </div>
                ) : (
                  loanRequests.map((req) => (
                    <motion.div 
                      layout 
                      key={req.id} 
                      className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl md:rounded-[2.5rem] overflow-hidden hover:border-orange-500/30 transition-all shadow-2xl group"
                    >
                      <div className="p-5 md:p-10 flex flex-col lg:flex-row gap-6 md:gap-12">
                        <div className="flex-grow space-y-6 md:space-y-8">
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-white/5 pb-4 md:pb-6">
                            <div>
                              <h3 className="text-lg md:text-3xl font-black text-white leading-tight break-words group-hover:text-orange-500 transition-colors">{req.fullName}</h3>
                              <div className="flex items-center gap-2 md:gap-3 mt-2">
                                <span className="text-orange-500 font-black text-[8px] md:text-xs uppercase tracking-widest bg-orange-500/10 px-2 md:px-3 py-1 rounded-full">{req.serviceTitle}</span>
                                <span className="text-[8px] md:text-[10px] text-gray-600 font-mono tracking-tighter uppercase shrink-0">ID: {req.id}</span>
                              </div>
                            </div>
                            <div className={`shrink-0 px-4 md:px-5 py-1.5 md:py-2 rounded-xl md:rounded-2xl text-[10px] md:text-sm font-black uppercase tracking-widest border-2 w-fit ${
                              req.status === 'pending' ? 'bg-orange-500/10 text-orange-500 border-orange-500/20 animate-pulse' : 
                              req.status === 'approved' ? 'bg-green-500/10 text-green-500 border-green-500/20' : 'bg-red-500/10 text-red-500 border-red-500/20'
                            }`}>
                              {req.status === 'pending' ? 'Pendente' : req.status === 'approved' ? 'Aprovado' : 'Recusado'}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-8">
                            <div className="space-y-2 md:space-y-3 bg-black/40 p-4 md:p-5 rounded-2xl md:rounded-3xl border border-white/5">
                              <p className="text-gray-600 text-[8px] md:text-[10px] font-black uppercase tracking-widest mb-1">Contato</p>
                              <a href={`mailto:${req.email}`} className="text-white flex items-center gap-2 md:gap-3 truncate font-bold text-xs md:text-base hover:text-orange-500 transition-colors">
                                <Mail size={16} className="text-orange-500/50 shrink-0" /> {req.email}
                              </a>
                              <a href={`https://wa.me/${req.whatsapp.replace(/\D/g,'')}`} target="_blank" rel="noreferrer" className="text-white flex items-center gap-2 md:gap-3 truncate font-bold text-xs md:text-base hover:text-green-500 transition-colors">
                                <Phone size={16} className="text-orange-500/50 shrink-0" /> {req.whatsapp}
                              </a>
                            </div>
                            
                            <div className="space-y-2 md:space-y-3 bg-black/40 p-4 md:p-5 rounded-2xl md:rounded-3xl border border-white/5">
                              <p className="text-gray-600 text-[8px] md:text-[10px] font-black uppercase tracking-widest mb-1">Documentos</p>
                              <p className="text-white flex items-center gap-2 md:gap-3 font-bold text-xs md:text-base">
                                <FileText size={16} className="text-orange-500/50 shrink-0" /> {req.cpf}
                              </p>
                              <p className="text-white flex items-center gap-2 md:gap-3 font-bold text-xs md:text-base">
                                <Calendar size={16} className="text-orange-500/50 shrink-0" /> {req.age} Anos
                              </p>
                            </div>

                            <div className="space-y-2 md:space-y-3 bg-black/40 p-4 md:p-5 rounded-2xl md:rounded-3xl border border-white/5">
                              <p className="text-gray-600 text-[8px] md:text-[10px] font-black uppercase tracking-widest mb-1">Crédito</p>
                              <p className="text-green-500 font-black text-xl md:text-4xl leading-none">R$ {parseFloat(req.amount).toLocaleString('pt-BR')}</p>
                              <p className="text-gray-500 text-[8px] md:text-[10px] font-bold uppercase mt-1 md:mt-2">{req.timestamp}</p>
                            </div>
                          </div>

                          <div className="p-4 md:p-6 bg-black/40 rounded-2xl md:rounded-3xl border border-white/5">
                            <p className="text-gray-600 text-[8px] md:text-[10px] font-black uppercase mb-1 md:mb-2 flex items-center gap-2">
                              <MapPin size={10} className="text-orange-500 md:w-3 md:h-3" /> Localização
                            </p>
                            <p className="text-gray-300 text-xs md:text-base leading-relaxed italic break-words font-medium">{req.address}</p>
                          </div>
                        </div>

                        <div className="lg:w-56 flex flex-row lg:flex-col gap-2 md:gap-3 justify-stretch lg:justify-center border-t lg:border-t-0 lg:border-l border-white/5 pt-6 md:pt-8 lg:pt-0 lg:pl-10">
                          {req.status === 'pending' ? (
                            <>
                              <button 
                                onClick={() => updateRequestStatus(req.id, 'approved')} 
                                className="flex-1 lg:w-full bg-gradient-to-br from-green-500 to-emerald-400 text-black py-4 md:py-5 rounded-xl md:rounded-2xl font-black text-[10px] md:text-xs transition-all flex items-center justify-center gap-2 uppercase shadow-xl active:scale-95 touch-manipulation"
                              >
                                <CheckCircle2 size={16} className="md:w-5 md:h-5" /> Aprovar
                              </button>
                              <button 
                                onClick={() => updateRequestStatus(req.id, 'rejected')} 
                                className="flex-1 lg:w-full bg-gradient-to-br from-red-500 to-rose-400 text-black py-4 md:py-5 rounded-xl md:rounded-2xl font-black text-[10px] md:text-xs transition-all flex items-center justify-center gap-2 uppercase shadow-xl active:scale-95 touch-manipulation"
                              >
                                <XCircle size={16} className="md:w-5 md:h-5" /> Recusar
                              </button>
                            </>
                          ) : (
                            <div className="flex flex-col gap-2 md:gap-3 w-full">
                              <button 
                                onClick={() => updateRequestStatus(req.id, 'pending')} 
                                className="w-full bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 text-[9px] md:text-xs py-3 md:py-4 font-black uppercase transition-all tracking-widest flex items-center justify-center gap-2 md:gap-3 rounded-xl md:rounded-2xl active:scale-95 shadow-xl touch-manipulation"
                              >
                                <ChevronRight size={14} className="rotate-180 md:w-4 md:h-4" /> Resetar
                              </button>
                              <button 
                                onClick={() => deleteRequest(req.id)} 
                                className="w-full text-red-900 hover:text-red-500 text-[8px] md:text-[10px] py-1 md:py-2 font-black uppercase transition-colors tracking-widest flex items-center justify-center gap-2 active:scale-95 touch-manipulation"
                              >
                                <Trash2 size={12} className="md:w-[14px]" /> Excluir
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="relative z-10 py-10 md:py-20 border-t border-white/10 text-center space-y-6 md:space-y-8">
        <div className="flex justify-center items-center gap-2 md:gap-3 opacity-50">
          <Cat size={18} className="text-orange-500 md:w-5 md:h-5" />
          <span className="font-black text-xs md:text-lg tracking-[0.4em] md:tracking-[0.5em] uppercase text-white">Gato Laranja</span>
        </div>
        <p className="text-gray-600 text-[8px] md:text-xs max-w-2xl mx-auto uppercase tracking-[0.15em] md:tracking-[0.2em] leading-relaxed px-6 md:px-8 text-white/30 font-bold">
          Gato Laranja S.A. - Tecnologia em Crédito Pessoal. <br className="hidden sm:block" />
          Libertando o seu potencial financeiro em qualquer lugar.
        </p>
        <div className="flex justify-center pt-2">
          <button 
            onClick={() => setCurrentScreen('adminLogin')} 
            className="text-[8px] md:text-xs text-gray-700 hover:text-orange-500 transition-all uppercase font-black tracking-[0.4em] md:tracking-[0.5em] py-3 md:py-4 px-8 md:px-10 border border-white/5 bg-white/2 hover:bg-white/5 rounded-full select-none active:scale-95 touch-manipulation"
          >
            Acesso Administrativo
          </button>
        </div>
      </footer>
    </div>
  );
}
