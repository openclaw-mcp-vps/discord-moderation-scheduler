export default function Home() {
  const faqs = [
    {
      q: 'Which Discord actions can I schedule?',
      a: 'Role assignments/removals, channel locks/unlocks, and server announcements — all with timezone-aware execution.'
    },
    {
      q: 'How does timezone scheduling work?',
      a: 'Pick any IANA timezone and a local time. The job queue converts it to UTC and fires the action at exactly the right moment, no matter where your members are.'
    },
    {
      q: 'Is my Discord token safe?',
      a: 'Actions run via OAuth2 with the minimum required scopes. We never store your bot token in plaintext.'
    }
  ]

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Discord Community Tools
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Schedule Mod Actions<br />
          <span className="text-[#58a6ff]">Across Every Timezone</span>
        </h1>
        <p className="text-[#8b949e] text-lg max-w-xl mx-auto mb-8">
          Queue role changes, channel locks, and announcements to fire at the perfect local time for your global Discord community — automatically.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Get Started — $15/mo
        </a>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-20">
        {[
          { icon: '🕐', title: 'Timezone-Aware', desc: 'Schedule in any IANA timezone. UTC conversion is automatic.' },
          { icon: '⚙️', title: 'Job Queue', desc: 'Reliable background processing ensures actions fire on time.' },
          { icon: '🔒', title: 'OAuth2 Secure', desc: 'Connects via Discord OAuth with minimum required scopes.' }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">{f.icon}</div>
            <div className="font-semibold text-white mb-1">{f.title}</div>
            <div className="text-[#8b949e] text-sm">{f.desc}</div>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-extrabold text-white mb-1">$15</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left space-y-2 mb-8 text-sm">
            {[
              'Unlimited scheduled actions',
              'All action types (roles, locks, announcements)',
              'Any timezone support',
              'Discord OAuth2 integration',
              'Job queue with retry logic',
              'Email support'
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Subscribe Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="font-semibold text-white mb-2">{faq.q}</div>
              <div className="text-[#8b949e] text-sm">{faq.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#484f58] text-xs mt-20">
        &copy; {new Date().getFullYear()} Discord Moderation Scheduler. All rights reserved.
      </footer>
    </main>
  )
}
