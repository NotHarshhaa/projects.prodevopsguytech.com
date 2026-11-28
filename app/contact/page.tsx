'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/components/ui/button';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    setIsSent(false);

    try {
      const response = await fetch('https://formspree.io/f/xbllvzwv', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ name, email, message }),
      });

      if (response.ok) {
        setIsSent(true);
        setName('');
        setEmail('');
        setMessage('');
      } else {
        const data = await response.json();
        setError(data?.errors?.[0]?.message || 'Failed to send message. Please try again.');
      }
    } catch {
      setError('An unexpected network error occurred. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative divide-y divide-ash max-w-4xl mx-auto">
      <div className="space-y-2 pb-8 pt-6 md:space-y-5">
        <h1 className="text-3xl sm:text-4xl font-serif font-normal tracking-tight text-off-black">
          <span className="text-lake-blue">Contact Me</span>
        </h1>
        <p className="text-sm text-graphite leading-relaxed">
          Have an inquiry, collaboration opportunity, or feedback? Drop a message and I&apos;ll get back to you promptly.
        </p>
      </div>

      <div className="py-8">
        <div className="relative rounded-3xl border border-ash bg-parchment p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-xs font-medium uppercase tracking-wider text-off-black mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Your name"
                className="w-full rounded-3xl border border-ash bg-background px-4 py-3 text-base sm:text-sm text-off-black shadow-sm transition-colors placeholder:text-smoke focus:border-lake-blue focus:outline-none focus:ring-2 focus:ring-lake-blue/20"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-medium uppercase tracking-wider text-off-black mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
                className="w-full rounded-3xl border border-ash bg-background px-4 py-3 text-base sm:text-sm text-off-black shadow-sm transition-colors placeholder:text-smoke focus:border-lake-blue focus:outline-none focus:ring-2 focus:ring-lake-blue/20"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-xs font-medium uppercase tracking-wider text-off-black mb-1.5">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows={5}
                placeholder="What's on your mind? Tell me about your project or inquiry..."
                className="w-full rounded-3xl border border-ash bg-background px-4 py-3 text-base sm:text-sm text-off-black shadow-sm transition-colors placeholder:text-smoke focus:border-lake-blue focus:outline-none focus:ring-2 focus:ring-lake-blue/20"
              />
            </div>

            <div>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 rounded-pill bg-lake-blue px-6 py-3 text-sm font-medium uppercase tracking-tight text-white shadow-md shadow-lake-blue/20 transition-all hover:shadow-lg hover:shadow-lake-blue/30 active:scale-95 disabled:opacity-50 disabled:pointer-events-none"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </>
                )}
              </Button>
            </div>

            {isSent && (
              <motion.div
                initial={{ opacity: 0, y: 11 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2.5 rounded-3xl border border-mint/40 bg-mint/20 p-4 text-sm text-off-black"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700 dark:text-mint" />
                <span>Thank you! Your message has been sent successfully. I will get back to you soon.</span>
              </motion.div>
            )}

            {error && (
              <motion.div
                initial={{ opacity: 0, y: 11 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2.5 rounded-3xl border border-coral/40 bg-coral/20 p-4 text-sm text-off-black"
              >
                <AlertCircle className="h-5 w-5 shrink-0 text-crimson dark:text-coral" />
                <span>{error}</span>
              </motion.div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}