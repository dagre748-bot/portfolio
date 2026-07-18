import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { uploadVideoFile, isSupabaseConfigured, isLocalVideo, supabase } from '../lib/supabase';
import { 
  LogOut, Save, RotateCcw, Plus, Trash2, Edit3, Check, 
  ArrowLeft, ShieldCheck, Settings, Calendar, MapPin,
  Home, Film, Video, Briefcase, Mail, MessageSquare,
  Camera, Sliders, User, Star, X, Eye, EyeOff
} from 'lucide-react';
import GlassCard from './ui/GlassCard';
import GradientText from './ui/GradientText';

const inputCls = "w-full p-3 bg-background border border-white/5 rounded-xl outline-none focus:border-primary/50 text-white text-sm font-medium transition-all placeholder:text-white/20";
const labelCls = "text-[10px] font-black uppercase tracking-widest text-muted mb-1 block";

const AdminDashboard = () => {
  const { portfolioData, updateSectionData, updateProfileData, resetToDefaults } = usePortfolio();
  
  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');
  
  // Tab navigation — matches navbar
  const [activeTab, setActiveTab] = useState('Profile');
  
  // Toast notifications
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  
  // Modal states for CRUD
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('');
  const [modalSection, setModalSection] = useState('');
  const [currentEditIndex, setCurrentEditIndex] = useState(-1);
  const [modalData, setModalData] = useState({});
  const [uploading, setUploading] = useState(false);
  const [uploadMode, setUploadMode] = useState('url');
  const [uploadError, setUploadError] = useState('');

  // Biography video upload state
  const [biographyVideoUrl, setBiographyVideoUrl] = useState('');
  const [bioUploading, setBioUploading] = useState(false);
  const [bioUploadError, setBioUploadError] = useState('');
  const [bioUploadMode, setBioUploadMode] = useState('url');
  const [hasInitializedBioVideo, setHasInitializedBioVideo] = useState(false);


  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (loginId.toLowerCase() === 'omghogare@gmail.com' && password === 'om123') {
      setIsAuthenticated(true);
      setAuthError('');
      localStorage.setItem('admin_session', 'true');
      showToast('Welcome back, Om!');
    } else {
      setAuthError('Invalid credentials. Check Login ID and Password.');
    }
  };

  const handleReset = () => {
    if (window.confirm('Reset all data to defaults? This will erase your local updates.')) {
      resetToDefaults();
      showToast('Portfolio reset to default!', 'warning');
      setTimeout(() => window.location.reload(), 800);
    }
  };

  // ─── Inquiries State & CRUD ───────────────────────────────────────────────
  const [inquiries, setInquiries] = useState([]);
  const [loadingInquiries, setLoadingInquiries] = useState(false);

  const loadInquiries = async () => {
    setLoadingInquiries(true);
    let dbMsgs = [];
    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase
          .from('portfolio_messages')
          .select('*')
          .order('created_at', { ascending: false });
        if (!error && data) {
          dbMsgs = data;
        }
      } catch (err) {
        // silent fallback
      }
    }

    let localMsgs = [];
    try {
      const stored = localStorage.getItem('portfolio_inquiries');
      if (stored) {
        localMsgs = JSON.parse(stored);
      }
    } catch (e) {}

    const all = [...dbMsgs];
    localMsgs.forEach(lm => {
      if (!all.some(dm => dm.email === lm.email && dm.message === lm.message)) {
        all.push(lm);
      }
    });

    all.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    setInquiries(all);
    setLoadingInquiries(false);
  };

  React.useEffect(() => {
    if (activeTab === 'Inquiries') {
      loadInquiries();
    }
  }, [activeTab]);

  React.useEffect(() => {
    if (portfolioData?.profile?.about?.video_url && !hasInitializedBioVideo) {
      setBiographyVideoUrl(portfolioData.profile.about.video_url);
      setHasInitializedBioVideo(true);
    }
  }, [portfolioData, hasInitializedBioVideo]);

  const handleDeleteInquiry = async (id, email, message) => {
    if (window.confirm('Are you sure you want to delete this message?')) {
      if (isSupabaseConfigured && supabase) {
        try {
          const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id);
          if (isUuid) {
            await supabase.from('portfolio_messages').delete().eq('id', id);
          } else {
            await supabase.from('portfolio_messages').delete().eq('email', email).eq('message', message);
          }
        } catch (e) {}
      }

      try {
        const stored = localStorage.getItem('portfolio_inquiries') || '[]';
        const list = JSON.parse(stored).filter(m => m.id !== id && !(m.email === email && m.message === message));
        localStorage.setItem('portfolio_inquiries', JSON.stringify(list));
      } catch (e) {}

      loadInquiries();
      showToast('Message deleted!', 'warning');
    }
  };

  const openModal = (type, section, index = -1) => {
    setModalType(type);
    setModalSection(section);
    setCurrentEditIndex(index);
    setUploadError('');
    setUploadMode('url');
    if (type === 'edit' && index > -1) {
      setModalData({ ...portfolioData[section][index] });
    } else {
      const defaults = {
        reels: { title: '', description: '', video_url: '', platform: 'Instagram', category: '', thumbnail_url: '' },
        experiences: { company: '', location: '', role: '', period: '', description: '', points: [], tags: [], isCurrent: false },
        services: { icon: 'Film', title: '', description: '', accent: 'from-pink-500/20 to-rose-500/20' },
        contacts: { email: '', phone: '', location: '', linkedin: '', instagram: '', youtube: '', facebook: '', availability: '' }
      };
      setModalData(defaults[section] || {});
    }
    setIsModalOpen(true);
  };

  const saveItem = () => {
    const list = [...(portfolioData[modalSection] || [])];
    if (modalType === 'edit') {
      list[currentEditIndex] = modalData;
      showToast('Item updated!');
    } else {
      list.push(modalData);
      showToast('Item added!');
    }
    updateSectionData(modalSection, list);
    setIsModalOpen(false);
  };

  const deleteItem = (section, index) => {
    if (window.confirm('Delete this item?')) {
      const list = (portfolioData[section] || []).filter((_, i) => i !== index);
      updateSectionData(section, list);
      showToast('Item removed.', 'warning');
    }
  };

  const handleVideoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadError('');
    if (!isSupabaseConfigured) {
      setUploadError('Supabase not configured — check your .env file.');
      return;
    }
    try {
      setUploading(true);
      const publicUrl = await uploadVideoFile(file);
      setModalData(prev => ({ ...prev, video_url: publicUrl }));
      if (isLocalVideo(publicUrl)) {
        showToast('Saved locally (Supabase offline)', 'warning');
      } else {
        showToast('Video uploaded to Supabase!');
      }
    } catch (err) {
      setUploadError(err.message || 'Unknown upload error');
    } finally {
      setUploading(false);
    }
  };

  const handleBiographyVideoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setBioUploadError('');
    try {
      setBioUploading(true);
      const publicUrl = await uploadVideoFile(file);
      setBiographyVideoUrl(publicUrl);
      if (isLocalVideo(publicUrl)) {
        showToast('Saved locally (Supabase offline)', 'warning');
      } else {
        showToast('Biography video uploaded successfully!');
      }
    } catch (err) {
      setBioUploadError(err.message || 'Unknown upload error');
    } finally {
      setBioUploading(false);
    }
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    updateProfileData('name', fd.get('name'));
    updateProfileData('title', fd.get('title'));
    updateProfileData('bio_summary', fd.get('bio_summary'));
    updateProfileData('about', {
      tagline: fd.get('tagline'),
      bioParagraphs: [fd.get('para1'), fd.get('para2'), fd.get('para3')].filter(Boolean),
      stats: [
        { label: 'Reels Created', value: fd.get('stat0'), icon: 'Film' },
        { label: 'Years Active', value: fd.get('stat1'), icon: 'Star' },
        { label: 'Platforms', value: fd.get('stat2'), icon: 'Globe' },
        { label: 'Clients', value: fd.get('stat3'), icon: 'Users' }
      ],
      video_url: biographyVideoUrl
    });
    showToast('Profile saved!');
  };

  const handleSaveContact = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const contactInfo = {
      email: fd.get('email'),
      phone: fd.get('phone'),
      location: fd.get('location'),
      linkedin: fd.get('linkedin'),
      instagram: fd.get('instagram'),
      youtube: fd.get('youtube'),
      facebook: fd.get('facebook'),
      availability: fd.get('availability')
    };
    updateSectionData('contacts', [contactInfo]);
    showToast('Contact info saved!');
  };

  // ─── Login Screen ──────────────────────────────────────────────────────────
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(99,102,241,0.08),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(236,72,153,0.05),transparent_50%)]" />
        
        <GlassCard className="max-w-md w-full p-10 border-white/10 relative z-10">
          <div className="flex flex-col items-center mb-10">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center text-white mb-5 shadow-2xl shadow-primary/30">
              <ShieldCheck size={40} />
            </div>
            <h1 className="text-3xl font-black tracking-tight text-white">Admin Panel</h1>
            <p className="text-muted text-xs uppercase tracking-widest mt-2">Om Ghogare Portfolio</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className={labelCls}>Login ID</label>
              <input 
                type="text"
                placeholder="Enter your email"
                value={loginId}
                onChange={(e) => setLoginId(e.target.value)}
                className={inputCls}
                required
              />
            </div>

            <div>
              <label className={labelCls}>Password</label>
              <div className="relative">
                <input 
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={inputCls + ' pr-12'}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {authError && <p className="text-red-400 text-xs mt-2 font-semibold">{authError}</p>}
            </div>

            <button 
              type="submit"
              className="w-full py-4 mt-2 rounded-2xl bg-gradient-to-r from-primary to-secondary text-white font-black tracking-wide hover:opacity-95 transition-all active:scale-[0.98] shadow-lg shadow-primary/20"
            >
              Access Dashboard
            </button>
          </form>
        </GlassCard>
      </div>
    );
  }

  // ─── Tab definitions ───────────────────────────────────────────────────────
  const TABS = [
    { id: 'Profile', label: 'Profile', icon: <User size={14} /> },
    { id: 'Work',    label: 'Work / Reels', icon: <Film size={14} /> },
    { id: 'Services',label: 'Services', icon: <Star size={14} /> },
    { id: 'Experience', label: 'Experience', icon: <Briefcase size={14} /> },
    { id: 'Contact', label: 'Contact', icon: <Mail size={14} /> },
    { id: 'Inquiries', label: 'Inquiries', icon: <MessageSquare size={14} /> },
  ];

  const serviceAccents = [
    { name: 'Pink/Rose', class: 'from-pink-500/20 to-rose-500/20' },
    { name: 'Purple/Indigo', class: 'from-purple-500/20 to-indigo-500/20' },
    { name: 'Blue/Cyan', class: 'from-blue-500/20 to-cyan-500/20' },
    { name: 'Teal/Green', class: 'from-teal-500/20 to-green-500/20' },
    { name: 'Orange/Amber', class: 'from-orange-500/20 to-amber-500/20' },
    { name: 'Violet/Purple', class: 'from-violet-500/20 to-purple-500/20' },
  ];

  const stats = portfolioData.profile?.about?.stats || [];
  const contact = (portfolioData.contacts || [])[0] || {};

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Toast */}
      {toast.show && (
        <div className={`fixed top-6 right-6 z-50 px-6 py-4 rounded-2xl border flex items-center gap-3 shadow-2xl transition-all duration-300 ${
          toast.type === 'success' ? 'bg-green-500/10 border-green-500/20 text-green-400'
          : toast.type === 'warning' ? 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400'
          : 'bg-primary/10 border-primary/20 text-primary'
        }`}>
          <Check size={16} />
          <span className="text-sm font-bold">{toast.message}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6 py-10 space-y-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-6 border-b border-white/5">
          <div>
            <div className="flex items-center gap-3">
              <span className="p-2 rounded-xl bg-primary/10 text-primary"><Settings size={18} /></span>
              <h1 className="text-2xl font-black tracking-tight">Portfolio <GradientText>Admin Panel</GradientText></h1>
            </div>
            <p className="text-muted text-xs mt-1">Manage all content across your portfolio.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button onClick={handleReset} className="px-4 py-2 rounded-full border border-white/5 bg-white/5 text-muted hover:text-white text-xs font-black uppercase tracking-widest flex items-center gap-2 transition-all">
              <RotateCcw size={12} /> Reset
            </button>
            <a href="#/" className="px-4 py-2 rounded-full bg-white text-black font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:opacity-95 transition-all">
              <ArrowLeft size={12} /> View Portfolio
            </a>
            <button onClick={() => { setIsAuthenticated(false); localStorage.removeItem('admin_session'); }} className="px-4 py-2 rounded-full border border-red-500/10 bg-red-500/5 text-red-400 text-xs font-black uppercase tracking-widest flex items-center gap-2 transition-all hover:bg-red-500/10">
              <LogOut size={12} /> Sign Out
            </button>
          </div>
        </div>

        {/* Tab Bar */}
        <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-white/[0.02] border border-white/5 w-fit">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 transition-all ${
                activeTab === tab.id
                  ? 'bg-primary text-white shadow-lg shadow-primary/20'
                  : 'text-muted hover:text-white hover:bg-white/5'
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* ══ PROFILE TAB ══════════════════════════════════════════════════════ */}
        {activeTab === 'Profile' && (
          <GlassCard className="p-8 border-white/10">
            <div className="flex items-center gap-2 mb-8 pb-4 border-b border-white/5">
              <User size={18} className="text-primary" />
              <h2 className="text-lg font-black text-white">Profile & About Info</h2>
            </div>
            <form onSubmit={handleSaveProfile} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                {/* Column 1: Identity */}
                <div className="space-y-5">
                  <h3 className="text-sm font-black text-white/50 uppercase tracking-widest">Basic Identity</h3>
                  <div>
                    <label className={labelCls}>Full Name</label>
                    <input name="name" type="text" defaultValue={portfolioData.profile?.name} className={inputCls} required />
                  </div>
                  <div>
                    <label className={labelCls}>Hero Title / Typing Headline</label>
                    <input name="title" type="text" defaultValue={portfolioData.profile?.title} className={inputCls} placeholder="Content Creator, Video Editor..." required />
                  </div>
                  <div>
                    <label className={labelCls}>Hero Bio Summary</label>
                    <textarea name="bio_summary" rows="4" defaultValue={portfolioData.profile?.bio_summary} className={inputCls + ' resize-none'} />
                  </div>
                  <div>
                    <label className={labelCls}>About Tagline</label>
                    <input name="tagline" type="text" defaultValue={portfolioData.profile?.about?.tagline} className={inputCls} />
                  </div>
                </div>

                {/* Column 2: Bio Paragraphs */}
                <div className="space-y-5">
                  <h3 className="text-sm font-black text-white/50 uppercase tracking-widest">About Bio Paragraphs</h3>
                  <div>
                    <label className={labelCls}>Paragraph 1</label>
                    <textarea name="para1" rows="3" defaultValue={portfolioData.profile?.about?.bioParagraphs?.[0]} className={inputCls + ' resize-none'} />
                  </div>
                  <div>
                    <label className={labelCls}>Paragraph 2</label>
                    <textarea name="para2" rows="3" defaultValue={portfolioData.profile?.about?.bioParagraphs?.[1]} className={inputCls + ' resize-none'} />
                  </div>
                  <div>
                    <label className={labelCls}>Paragraph 3</label>
                    <textarea name="para3" rows="3" defaultValue={portfolioData.profile?.about?.bioParagraphs?.[2]} className={inputCls + ' resize-none'} />
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="pt-6 border-t border-white/5">
                <h3 className="text-sm font-black text-white/50 uppercase tracking-widest mb-4">Profile Stats</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { name: 'stat0', label: 'Reels Created', val: stats[0]?.value || '' },
                    { name: 'stat1', label: 'Years Active', val: stats[1]?.value || '' },
                    { name: 'stat2', label: 'Platforms', val: stats[2]?.value || '' },
                    { name: 'stat3', label: 'Clients', val: stats[3]?.value || '' },
                  ].map(s => (
                    <div key={s.name} className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2">
                      <label className={labelCls}>{s.label}</label>
                      <input name={s.name} type="text" defaultValue={s.val} placeholder="e.g. 50+" className={inputCls} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Biography Video Uploader */}
              <div className="pt-6 border-t border-white/5 space-y-4">
                <div>
                  <h3 className="text-sm font-black text-white/50 uppercase tracking-widest">Biography Video (Optional)</h3>
                  <p className="text-muted text-[10px] mt-1 font-semibold leading-relaxed">If uploaded or linked, a looping cinematic video will replace your biography picture on the Home page and About page.</p>
                </div>
                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-4">
                  <div className="flex justify-between items-center mb-1">
                    <label className={labelCls + ' mb-0'}>Video Source</label>
                    <div className="flex gap-2">
                      {['url', 'file'].map(m => (
                        <button key={m} type="button" onClick={() => setBioUploadMode(m)} className={`px-3 py-1 rounded text-[10px] font-black uppercase tracking-wider transition-all ${bioUploadMode === m ? 'bg-primary text-white' : 'bg-white/5 text-muted hover:text-white'}`}>
                          {m === 'url' ? 'Paste URL' : 'Upload File'}
                        </button>
                      ))}
                    </div>
                  </div>

                  {bioUploadMode === 'url' ? (
                    <input 
                      type="text" 
                      value={biographyVideoUrl} 
                      onChange={e => setBiographyVideoUrl(e.target.value)} 
                      className={inputCls} 
                      placeholder="Instagram/YouTube/MP4 URL" 
                    />
                  ) : (
                    <div className="space-y-2">
                      <input
                        type="file"
                        accept="video/*,video/mp4,video/webm,video/quicktime"
                        onChange={handleBiographyVideoUpload}
                        disabled={bioUploading}
                        className="w-full p-2.5 bg-background border border-white/5 rounded-xl text-xs text-white file:mr-3 file:py-1 file:px-3 file:rounded file:border-0 file:text-[10px] file:font-black file:uppercase file:bg-white file:text-black cursor-pointer disabled:opacity-50"
                      />
                      {bioUploading && (
                        <div className="flex items-center gap-2 text-primary text-xs font-bold animate-pulse">
                          <div className="w-3 h-3 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                          Uploading to storage...
                        </div>
                      )}
                      {bioUploadError && (
                        <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold">
                          ❌ {bioUploadError}
                        </div>
                      )}
                      {!bioUploading && !bioUploadError && biographyVideoUrl && (
                        isLocalVideo(biographyVideoUrl) ? (
                          <div className="p-3 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-xs font-semibold flex items-center gap-2">
                            ⚠️ Saved locally (Supabase offline). Video plays in this browser.
                          </div>
                        ) : (
                          <div className="p-3 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-semibold flex items-center gap-2">
                            ✅ Linked: <span className="font-mono text-[10px] truncate max-w-xs">{biographyVideoUrl}</span>
                          </div>
                        )
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex justify-end">
                <button type="submit" className="px-8 py-3 rounded-2xl bg-primary text-white font-black flex items-center gap-2 hover:opacity-90 transition-all shadow-lg shadow-primary/20">
                  <Save size={16} /> Save Profile
                </button>
              </div>
            </form>
          </GlassCard>
        )}

        {/* ══ WORK / REELS TAB ══════════════════════════════════════════════════ */}
        {activeTab === 'Work' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Film size={20} className="text-secondary" />
                <h2 className="text-xl font-black">Work / Reels Showcase</h2>
              </div>
              <button onClick={() => openModal('add', 'reels')} className="px-5 py-2.5 rounded-full bg-primary text-white font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:opacity-90 transition-all">
                <Plus size={14} /> Add Reel
              </button>
            </div>

            {(portfolioData.reels || []).length === 0 && (
              <GlassCard className="p-12 border-white/5 text-center text-muted">
                <Film size={40} className="mx-auto mb-4 opacity-20" />
                <p className="font-semibold">No reels added yet. Click "Add Reel" to get started.</p>
              </GlassCard>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(portfolioData.reels || []).map((reel, i) => {
                const isSupabaseOrMp4 = reel.video_url && (
                  reel.video_url.toLowerCase().includes('.mp4') ||
                  reel.video_url.toLowerCase().includes('.webm') ||
                  reel.video_url.toLowerCase().includes('.mov') ||
                  reel.video_url.includes('supabase') ||
                  reel.video_url.includes('/storage/v1/object/')
                );

                const getEmbedUrl = (url, platform) => {
                  if (!url) return '';
                  if (platform === 'Instagram') {
                    const match = url.match(/(?:reel|p)\/([^/?#&]+)/);
                    if (match?.[1]) return `https://www.instagram.com/p/${match[1]}/embed/`;
                  } else if (platform === 'YouTube') {
                    const shortMatch = url.match(/shorts\/([^/?#&]+)/);
                    if (shortMatch?.[1]) return `https://www.youtube.com/embed/${shortMatch[1]}?rel=0&mute=1`;
                    const watchMatch = url.match(/(?:v=|\/)([^/?#&]{11})/);
                    if (watchMatch?.[1]) return `https://www.youtube.com/embed/${watchMatch[1]}?rel=0&mute=1`;
                  }
                  return '';
                };

                const embedUrl = getEmbedUrl(reel.video_url, reel.platform);
                const canEmbed = (reel.platform === 'Instagram' || reel.platform === 'YouTube') && embedUrl !== '';

                return (
                  <GlassCard key={i} className="border-white/5 hover:border-white/10 transition-all overflow-hidden flex flex-col">
                    {/* Video Preview Area */}
                    <div className="relative aspect-[9/16] bg-black/60 overflow-hidden flex items-center justify-center max-h-[320px]">
                      {canEmbed ? (
                        <iframe
                          src={embedUrl}
                          className="w-full h-full border-0 absolute inset-0"
                          allowFullScreen
                          scrolling="no"
                          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                          title={reel.title}
                        />
                      ) : isSupabaseOrMp4 ? (
                        <video
                          src={reel.video_url}
                          controls
                          playsInline
                          preload="metadata"
                          poster={reel.thumbnail_url || undefined}
                          className="w-full h-full object-cover absolute inset-0"
                          style={{ background: '#000' }}
                        >
                          <source src={reel.video_url} type="video/mp4" />
                        </video>
                      ) : (
                        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                          <Film size={36} className="text-white/10" />
                          <span className="text-[10px] font-black uppercase tracking-widest text-white/20">No Preview</span>
                          <span className="text-[9px] text-white/10">Add a URL or upload an MP4</span>
                        </div>
                      )}

                      {/* Platform badge overlay */}
                      <div className="absolute top-3 left-3 z-20 px-2.5 py-1 rounded-full bg-black/70 border border-white/10 backdrop-blur-md text-[9px] font-bold uppercase tracking-wider text-white select-none">
                        {reel.platform || 'Upload'}
                      </div>

                      {/* Edit / Delete overlay buttons */}
                      <div className="absolute top-3 right-3 z-20 flex gap-1">
                        <button onClick={() => openModal('edit', 'reels', i)} className="p-2 bg-black/70 backdrop-blur-md text-white rounded-lg border border-white/10 hover:bg-white/20 transition-all"><Edit3 size={12} /></button>
                        <button onClick={() => deleteItem('reels', i)} className="p-2 bg-black/70 backdrop-blur-md text-red-400 rounded-lg border border-red-500/20 hover:bg-red-500/20 transition-all"><Trash2 size={12} /></button>
                      </div>
                    </div>

                    {/* Reel Info */}
                    <div className="p-5 space-y-2 flex-grow">
                      <span className="text-[9px] font-black uppercase tracking-widest text-primary">{reel.category}</span>
                      <h4 className="text-sm font-black text-white leading-tight">{reel.title}</h4>
                      <p className="text-muted text-xs leading-relaxed line-clamp-2">{reel.description}</p>
                      {reel.video_url && (
                        <div className="text-[9px] text-muted/40 truncate bg-black/20 px-2 py-1.5 rounded border border-white/5 mt-2 font-mono">
                          {reel.video_url}
                        </div>
                      )}
                    </div>
                  </GlassCard>
                );
              })}
            </div>
          </div>
        )}

        {/* ══ SERVICES TAB ═════════════════════════════════════════════════════ */}
        {activeTab === 'Services' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Star size={20} className="text-accent" />
                <h2 className="text-xl font-black">Services Offered</h2>
              </div>
              <button onClick={() => openModal('add', 'services')} className="px-5 py-2.5 rounded-full bg-primary text-white font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:opacity-90 transition-all">
                <Plus size={14} /> Add Service
              </button>
            </div>

            <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-2xl p-4 text-yellow-300 text-xs font-semibold flex items-start gap-3">
              <Star size={14} className="shrink-0 mt-0.5" />
              <span>Services are pre-configured in the portfolio. Use this section to override or add custom services. Default services (Reel Creation, Video Editing, etc.) are always shown if no custom ones are added.</span>
            </div>

            {(portfolioData.services || []).length === 0 && (
              <GlassCard className="p-12 border-white/5 text-center text-muted">
                <Star size={40} className="mx-auto mb-4 opacity-20" />
                <p className="font-semibold">Using default services. Add custom ones to override.</p>
              </GlassCard>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(portfolioData.services || []).map((svc, i) => (
                <GlassCard key={i} className="p-6 border-white/5 hover:border-white/10 transition-all space-y-4">
                  <div className="flex justify-between items-start">
                    <div className={`px-3 py-1 rounded-lg bg-gradient-to-r ${svc.accent || 'from-primary/20 to-secondary/20'} text-xs font-black text-white/80`}>{svc.icon}</div>
                    <div className="flex gap-1">
                      <button onClick={() => openModal('edit', 'services', i)} className="p-2 text-muted hover:text-white rounded-lg hover:bg-white/5 transition-all"><Edit3 size={13} /></button>
                      <button onClick={() => deleteItem('services', i)} className="p-2 text-red-400 hover:text-red-500 rounded-lg hover:bg-red-500/5 transition-all"><Trash2 size={13} /></button>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-base font-black text-white">{svc.title}</h4>
                    <p className="text-muted text-xs leading-relaxed mt-2 line-clamp-3">{svc.description}</p>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        )}

        {/* ══ EXPERIENCE TAB ══════════════════════════════════════════════════ */}
        {activeTab === 'Experience' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Briefcase size={20} className="text-primary" />
                <h2 className="text-xl font-black">Work Experience</h2>
              </div>
              <button onClick={() => openModal('add', 'experiences')} className="px-5 py-2.5 rounded-full bg-primary text-white font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:opacity-90 transition-all">
                <Plus size={14} /> Add Experience
              </button>
            </div>

            {(portfolioData.experiences || []).length === 0 && (
              <GlassCard className="p-12 border-white/5 text-center text-muted">
                <Briefcase size={40} className="mx-auto mb-4 opacity-20" />
                <p className="font-semibold">No experiences added yet.</p>
              </GlassCard>
            )}

            <div className="space-y-4">
              {(portfolioData.experiences || []).map((exp, i) => (
                <GlassCard key={i} className="p-6 border-white/5 hover:border-white/10 transition-all">
                  <div className="flex flex-col md:flex-row justify-between gap-4">
                    <div className="space-y-2 flex-grow">
                      <div className="flex flex-wrap items-center gap-3">
                        <h4 className="text-base font-black text-white">{exp.role}</h4>
                        <span className="text-muted text-xs">@</span>
                        <span className="text-sm font-bold text-primary">{exp.company}</span>
                        {exp.isCurrent && (
                          <span className="px-2 py-0.5 rounded bg-green-500/10 border border-green-500/20 text-green-400 font-bold text-[9px] uppercase tracking-wider">Current</span>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-4 text-xs text-muted/60 font-semibold">
                        <span className="flex items-center gap-1"><Calendar size={11} /> {exp.period}</span>
                        <span className="flex items-center gap-1"><MapPin size={11} /> {exp.location}</span>
                      </div>
                      <p className="text-muted text-sm leading-relaxed max-w-3xl">{exp.description}</p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {(exp.tags || []).map((t, idx) => (
                          <span key={idx} className="px-2 py-0.5 bg-white/5 border border-white/5 rounded text-[9px] font-black uppercase tracking-wider text-muted">{t}</span>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-2 items-start">
                      <button onClick={() => openModal('edit', 'experiences', i)} className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5"><Edit3 size={11} /> Edit</button>
                      <button onClick={() => deleteItem('experiences', i)} className="p-1.5 text-red-400 hover:text-red-500 rounded-xl hover:bg-red-500/5 transition-all"><Trash2 size={14} /></button>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        )}

        {/* ══ CONTACT TAB ══════════════════════════════════════════════════════ */}
        {activeTab === 'Contact' && (
          <GlassCard className="p-8 border-white/10">
            <div className="flex items-center gap-2 mb-8 pb-4 border-b border-white/5">
              <Mail size={18} className="text-green-400" />
              <h2 className="text-lg font-black text-white">Contact Info & Social Links</h2>
            </div>
            <form onSubmit={handleSaveContact} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className={labelCls}>Email Address</label>
                  <input name="email" type="email" defaultValue={contact.email || 'omghogare125@gmail.com'} className={inputCls} placeholder="omghogare125@gmail.com" />
                </div>
                <div>
                  <label className={labelCls}>Phone Number</label>
                  <input name="phone" type="text" defaultValue={contact.phone || '8459708393'} className={inputCls} placeholder="8459708393" />
                </div>
                <div>
                  <label className={labelCls}>Location / City</label>
                  <input name="location" type="text" defaultValue={contact.location || 'Pune, Maharashtra, India'} className={inputCls} placeholder="Pune, Maharashtra, India" />
                </div>
                <div>
                  <label className={labelCls}>Availability Note</label>
                  <input name="availability" type="text" defaultValue={contact.availability || 'Available for freelance & full-time'} className={inputCls} placeholder="Available for freelance..." />
                </div>
              </div>

              <div className="pt-4 border-t border-white/5">
                <h3 className="text-sm font-black text-white/50 uppercase tracking-widest mb-4">Social Media Links</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className={labelCls}>LinkedIn URL</label>
                    <input name="linkedin" type="url" defaultValue={contact.linkedin || ''} className={inputCls} placeholder="https://linkedin.com/in/..." />
                  </div>
                  <div>
                    <label className={labelCls}>Instagram URL</label>
                    <input name="instagram" type="url" defaultValue={contact.instagram || ''} className={inputCls} placeholder="https://instagram.com/..." />
                  </div>
                  <div>
                    <label className={labelCls}>YouTube Channel URL</label>
                    <input name="youtube" type="url" defaultValue={contact.youtube || ''} className={inputCls} placeholder="https://youtube.com/@..." />
                  </div>
                  <div>
                    <label className={labelCls}>Facebook URL</label>
                    <input name="facebook" type="url" defaultValue={contact.facebook || ''} className={inputCls} placeholder="https://facebook.com/..." />
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button type="submit" className="px-8 py-3 rounded-2xl bg-green-500 text-white font-black flex items-center gap-2 hover:opacity-90 transition-all shadow-lg shadow-green-500/20">
                  <Save size={16} /> Save Contact Info
                </button>
              </div>
            </form>
          </GlassCard>
        )}

        {/* ══ INQUIRIES TAB ════════════════════════════════════════════════════ */}
        {activeTab === 'Inquiries' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center pb-4 border-b border-white/5">
              <div className="flex items-center gap-2">
                <MessageSquare size={20} className="text-primary" />
                <h2 className="text-xl font-black">Customer Inquiries</h2>
              </div>
              <button onClick={loadInquiries} className="px-4 py-2 rounded-full border border-white/5 bg-white/5 text-muted hover:text-white text-xs font-black uppercase tracking-widest flex items-center gap-2 transition-all">
                Refresh list
              </button>
            </div>

            {loadingInquiries ? (
              <div className="py-20 text-center text-muted">
                <div className="w-8 h-8 border-2 border-primary/20 border-t-primary rounded-full animate-spin mx-auto mb-4" />
                <p className="font-semibold text-sm">Fetching inquiries...</p>
              </div>
            ) : inquiries.length === 0 ? (
              <GlassCard className="p-12 border-white/5 text-center text-muted">
                <MessageSquare size={40} className="mx-auto mb-4 opacity-20" />
                <p className="font-semibold">No inquiries received yet.</p>
              </GlassCard>
            ) : (
              <div className="space-y-4">
                {inquiries.map((inq, idx) => (
                  <GlassCard key={inq.id || idx} className="p-6 border-white/5 hover:border-white/10 transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div className="space-y-2 flex-grow">
                      <div className="flex items-center gap-3 flex-wrap">
                        <h4 className="text-base font-bold text-white">{inq.name}</h4>
                        <span className="px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-[9px] font-black text-primary uppercase tracking-wider">
                          {inq.type}
                        </span>
                        <span className="text-[10px] text-muted font-mono">
                          {new Date(inq.created_at).toLocaleString()}
                        </span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-xs text-muted font-semibold">Email: <a href={`mailto:${inq.email}`} className="text-primary hover:underline">{inq.email}</a></span>
                        <p className="text-white/80 text-sm leading-relaxed mt-2 italic bg-black/20 p-4 rounded-xl border border-white/5">
                          "{inq.message}"
                        </p>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleDeleteInquiry(inq.id, inq.email, inq.message)}
                      className="p-2.5 bg-red-500/5 hover:bg-red-500/10 border border-red-500/10 text-red-400 rounded-xl transition-all self-end md:self-center"
                      title="Delete Inquiry"
                    >
                      <Trash2 size={14} />
                    </button>
                  </GlassCard>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* ══ MODAL ═════════════════════════════════════════════════════════════ */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-background/80 backdrop-blur-lg">
          <GlassCard className="max-w-2xl w-full p-8 border-white/10 max-h-[90vh] overflow-y-auto space-y-6">
            <div className="flex justify-between items-center border-b border-white/5 pb-4">
              <h3 className="text-lg font-black text-white capitalize">
                {modalType === 'edit' ? `Edit ${modalSection.slice(0, -1)}` : `Add New ${modalSection.slice(0, -1)}`}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-muted hover:text-white rounded-lg hover:bg-white/5 transition-all"><X size={16} /></button>
            </div>

            {/* REELS FORM */}
            {modalSection === 'reels' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>Reel Title</label>
                    <input type="text" value={modalData.title || ''} onChange={e => setModalData({...modalData, title: e.target.value})} className={inputCls} placeholder="e.g. Viral Brand Reel" />
                  </div>
                  <div>
                    <label className={labelCls}>Category</label>
                    <input type="text" value={modalData.category || ''} onChange={e => setModalData({...modalData, category: e.target.value})} className={inputCls} placeholder="e.g. Brand, Event, Tutorial" />
                  </div>
                </div>
                <div>
                  <label className={labelCls}>Description</label>
                  <textarea value={modalData.description || ''} onChange={e => setModalData({...modalData, description: e.target.value})} rows="3" className={inputCls + ' resize-none'} placeholder="Brief description..." />
                </div>
                <div>
                  <label className={labelCls}>Platform</label>
                  <select value={modalData.platform || 'Instagram'} onChange={e => setModalData({...modalData, platform: e.target.value})} className={inputCls}>
                    <option>Instagram</option>
                    <option>YouTube</option>
                    <option>Facebook</option>
                    <option>Upload</option>
                    <option>Custom</option>
                  </select>
                </div>
                <div className="border-t border-white/5 pt-4">
                  <div className="flex justify-between items-center mb-3">
                    <label className={labelCls + ' mb-0'}>Video Source</label>
                    <div className="flex gap-2">
                      {['url', 'file'].map(m => (
                        <button key={m} type="button" onClick={() => setUploadMode(m)} className={`px-3 py-1 rounded text-[10px] font-black uppercase tracking-wider transition-all ${uploadMode === m ? 'bg-primary text-white' : 'bg-white/5 text-muted hover:text-white'}`}>
                          {m === 'url' ? 'Paste URL' : 'Upload File'}
                        </button>
                      ))}
                    </div>
                  </div>
                  {uploadMode === 'url' ? (
                    <input type="text" value={modalData.video_url || ''} onChange={e => setModalData({...modalData, video_url: e.target.value})} className={inputCls} placeholder="Instagram/YouTube/MP4 URL" />
                  ) : (
                    <div className="space-y-2">
                      <input
                        type="file"
                        accept="video/*,video/mp4,video/webm,video/quicktime"
                        onChange={handleVideoUpload}
                        disabled={uploading}
                        className="w-full p-2.5 bg-background border border-white/5 rounded-xl text-xs text-white file:mr-3 file:py-1 file:px-3 file:rounded file:border-0 file:text-[10px] file:font-black file:uppercase file:bg-white file:text-black cursor-pointer disabled:opacity-50"
                      />
                      {uploading && (
                        <div className="flex items-center gap-2 text-primary text-xs font-bold animate-pulse">
                          <div className="w-3 h-3 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                          Uploading to Supabase Storage...
                        </div>
                      )}
                      {uploadError && (
                        <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold">
                          ❌ {uploadError}
                        </div>
                      )}
                      {!uploading && !uploadError && modalData.video_url && (
                        isLocalVideo(modalData.video_url)
                          ? (
                            <div className="p-3 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-xs font-semibold flex items-center gap-2">
                              ⚠️ Saved locally (Supabase offline). Video plays in this browser. Re-upload when Supabase is back online.
                            </div>
                          ) : modalData.video_url.includes('supabase') ? (
                            <div className="p-3 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-semibold flex items-center gap-2">
                              ✅ Uploaded to Supabase! Click Save to add this reel.
                            </div>
                          ) : null
                      )}
                    </div>
                  )}
                </div>
                <div>
                  <label className={labelCls}>Thumbnail URL (optional)</label>
                  <input type="text" value={modalData.thumbnail_url || ''} onChange={e => setModalData({...modalData, thumbnail_url: e.target.value})} className={inputCls} placeholder="https://..." />
                </div>
              </div>
            )}

            {/* SERVICES FORM */}
            {modalSection === 'services' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>Service Title</label>
                    <input type="text" value={modalData.title || ''} onChange={e => setModalData({...modalData, title: e.target.value})} className={inputCls} placeholder="e.g. Reel Creation" />
                  </div>
                  <div>
                    <label className={labelCls}>Icon Emoji / Name</label>
                    <input type="text" value={modalData.icon || ''} onChange={e => setModalData({...modalData, icon: e.target.value})} className={inputCls} placeholder="🎬 or Film" />
                  </div>
                </div>
                <div>
                  <label className={labelCls}>Description</label>
                  <textarea value={modalData.description || ''} onChange={e => setModalData({...modalData, description: e.target.value})} rows="4" className={inputCls + ' resize-none'} placeholder="Describe this service offering..." />
                </div>
                <div>
                  <label className={labelCls}>Accent Color Theme</label>
                  <select value={modalData.accent || ''} onChange={e => setModalData({...modalData, accent: e.target.value})} className={inputCls}>
                    {serviceAccents.map(a => <option key={a.class} value={a.class}>{a.name}</option>)}
                  </select>
                </div>
              </div>
            )}

            {/* EXPERIENCE FORM */}
            {modalSection === 'experiences' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>Company Name</label>
                    <input type="text" value={modalData.company || ''} onChange={e => setModalData({...modalData, company: e.target.value})} className={inputCls} placeholder="e.g. Terrasun Media Hub" />
                  </div>
                  <div>
                    <label className={labelCls}>Role Title</label>
                    <input type="text" value={modalData.role || ''} onChange={e => setModalData({...modalData, role: e.target.value})} className={inputCls} placeholder="e.g. Content Creator Intern" />
                  </div>
                  <div>
                    <label className={labelCls}>Location</label>
                    <input type="text" value={modalData.location || ''} onChange={e => setModalData({...modalData, location: e.target.value})} className={inputCls} placeholder="Pune, Maharashtra" />
                  </div>
                  <div>
                    <label className={labelCls}>Period</label>
                    <input type="text" value={modalData.period || ''} onChange={e => setModalData({...modalData, period: e.target.value})} className={inputCls} placeholder="Feb 2026 – Present" />
                  </div>
                </div>
                <div>
                  <label className={labelCls}>Description</label>
                  <input type="text" value={modalData.description || ''} onChange={e => setModalData({...modalData, description: e.target.value})} className={inputCls} placeholder="High-level description..." />
                </div>
                <div>
                  <label className={labelCls}>Key Achievements (one per line)</label>
                  <textarea value={(modalData.points || []).join('\n')} onChange={e => setModalData({...modalData, points: e.target.value.split('\n').filter(Boolean)})} rows="4" className={inputCls + ' resize-none'} placeholder="Produced 20+ Instagram Reels..." />
                </div>
                <div>
                  <label className={labelCls}>Tags / Skills (comma-separated)</label>
                  <input type="text" value={(modalData.tags || []).join(', ')} onChange={e => setModalData({...modalData, tags: e.target.value.split(',').map(t => t.trim()).filter(Boolean)})} className={inputCls} placeholder="Video Editing, Premiere Pro..." />
                </div>
                <label className="flex items-center gap-3 cursor-pointer select-none">
                  <input type="checkbox" checked={modalData.isCurrent || false} onChange={e => setModalData({...modalData, isCurrent: e.target.checked})} className="w-4 h-4 accent-primary bg-background rounded border-white/5 cursor-pointer" />
                  <span className="text-sm font-bold text-white">Current Position</span>
                </label>
              </div>
            )}

            <div className="flex gap-4 pt-4 border-t border-white/5 justify-end">
              <button onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 rounded-xl border border-white/5 text-muted hover:text-white bg-white/5 hover:bg-white/10 text-xs font-black uppercase tracking-widest transition-all">Cancel</button>
              <button onClick={saveItem} className="px-5 py-2.5 rounded-xl bg-primary text-white text-xs font-black uppercase tracking-widest flex items-center gap-2 hover:opacity-90 transition-all">
                <Save size={14} /> {modalType === 'edit' ? 'Save Changes' : 'Add Item'}
              </button>
            </div>
          </GlassCard>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
