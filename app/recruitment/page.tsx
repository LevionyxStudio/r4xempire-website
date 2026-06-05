'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Target, Swords, Activity, ArrowRight } from 'lucide-react';

export default function RecruitmentPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    ign: '',
    uid: '',
    level: '',
    kd: '',
    role: 'Rusher',
    reason: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log('Application Submitted:', formData);
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setIsSuccess(false);
        setFormData({
          fullName: '',
          ign: '',
          uid: '',
          level: '',
          kd: '',
          role: 'Rusher',
          reason: '',
        });
      }, 3000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="container mx-auto px-4 pt-32 pb-12 md:pt-40 md:pb-20">
      <div className="text-center mb-16">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-heading text-5xl md:text-7xl font-bold text-white mb-4 tracking-wider uppercase drop-shadow-[0_0_15px_rgba(245,158,11,0.5)]"
        >
          JOIN <span className="text-primary">R4X EMPIRE</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-muted-foreground max-w-2xl mx-auto text-lg"
        >
          Do you have what it takes to fight among the best? Review our requirements and submit your application below.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Requirements Section */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-[#111111] border border-white/10 rounded-2xl p-8 sticky top-32 shadow-xl">
            <h3 className="font-heading text-3xl font-bold text-white mb-8 border-b border-white/10 pb-4">
              Requirements
            </h3>
            
            <ul className="space-y-8">
              <li className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-lg mb-1">Level Requirement</h4>
                  <p className="text-muted-foreground text-sm">Minimum level 40 is strictly required to join our ranks.</p>
                </div>
              </li>
              
              <li className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0">
                  <Swords className="w-6 h-6 text-red-500" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-lg mb-1">Combat Skill (K/D)</h4>
                  <p className="text-muted-foreground text-sm">Lifetime Kill/Death Ratio must be strictly greater than 2.0.</p>
                </div>
              </li>
              
              <li className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
                  <Activity className="w-6 h-6 text-blue-500" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-lg mb-1">Activity Level</h4>
                  <p className="text-muted-foreground text-sm">Must be active daily and participate in weekly guild tournaments.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Application Form */}
        <div className="lg:col-span-2">
          <div className="bg-[#111111] border border-white/10 rounded-2xl p-8 md:p-10 shadow-2xl relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

            <h3 className="font-heading text-3xl font-bold text-white mb-8">
              Application Form
            </h3>

            {isSuccess ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-500/10 border border-green-500/30 rounded-xl p-8 text-center"
              >
                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-green-500" />
                </div>
                <h4 className="text-2xl font-bold text-white mb-2">Application Received!</h4>
                <p className="text-green-400">Your application has been submitted to the guild leaders. We will contact you in-game soon.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-white/80">Full Name</label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-white/80">In-Game Name (IGN)</label>
                    <input
                      type="text"
                      name="ign"
                      required
                      value={formData.ign}
                      onChange={handleChange}
                      className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                      placeholder="R4X_Shadow"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-white/80">Free Fire UID</label>
                    <input
                      type="text"
                      name="uid"
                      required
                      value={formData.uid}
                      onChange={handleChange}
                      className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                      placeholder="1234567890"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-white/80">Preferred Role</label>
                    <select
                      name="role"
                      value={formData.role}
                      onChange={handleChange}
                      className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none"
                    >
                      <option value="Rusher">Rusher</option>
                      <option value="Sniper">Sniper</option>
                      <option value="Support">Support</option>
                      <option value="IGL">IGL</option>
                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-white/80">Current Level</label>
                    <input
                      type="number"
                      name="level"
                      required
                      min="40"
                      value={formData.level}
                      onChange={handleChange}
                      className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                      placeholder="40+"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-white/80">K/D Ratio</label>
                    <input
                      type="number"
                      name="kd"
                      required
                      step="0.01"
                      min="2.0"
                      value={formData.kd}
                      onChange={handleChange}
                      className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                      placeholder="2.0+"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-white/80">Why do you want to join R4X EMPIRE?</label>
                  <textarea
                    name="reason"
                    required
                    rows={4}
                    value={formData.reason}
                    onChange={handleChange}
                    className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
                    placeholder="Tell us about your experience and what you bring to the guild..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full md:w-auto bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg px-8 py-4 rounded-xl flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(245,158,11,0.5)] transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed group"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Application'}
                  {!isSubmitting && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
