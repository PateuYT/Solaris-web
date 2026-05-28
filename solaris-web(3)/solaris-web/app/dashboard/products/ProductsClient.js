'use client'
import { useState } from 'react'

export default function ProductsClient({ products }) {
  const [modal, setModal]     = useState(null)  // { product, dur, price }
  const [copied, setCopied]   = useState('')
  const [selected, setSelected] = useState({}) // { [productId]: { dur, price } }

  function selectDur(productId, dur, price) {
    setSelected(s => ({ ...s, [productId]: { dur, price } }))
  }

  function openModal(product) {
    const sel = selected[product.id]
    const dur   = sel?.dur   || '31day'
    const price = sel?.price || product.price_31day
    setModal({ product, dur, price })
  }

  async function copy(text, key) {
    await navigator.clipboard.writeText(text)
    setCopied(key)
    setTimeout(() => setCopied(''), 1500)
  }

  const durLabel = { '7day':'7 Days', '31day':'31 Days', 'lifetime':'Lifetime' }

  return (
    <div className="animate-fade-up">
      <div className="text-[11px] tracking-[2.5px] text-muted font-mono uppercase mb-4">available products</div>

      <div className="grid grid-cols-2 gap-3.5">
        {products.map(p => {
          const sel = selected[p.id]
          const prices = [
            { dur:'7day',    price:p.price_7day,    label:'7 days'   },
            { dur:'31day',   price:p.price_31day,   label:'31 days'  },
            { dur:'lifetime',price:p.price_lifetime,label:'lifetime' },
          ]
          return (
            <div key={p.id}
              className="bg-s1 border rounded-2xl p-5 transition-all hover:-translate-y-0.5 relative overflow-hidden"
              style={{ borderColor: p.id % 2 === 1 ? 'rgba(155,126,248,.3)' : '#251f45' }}>
              {p.id % 2 === 1 && (
                <div className="absolute top-3.5 right-3.5 px-2.5 py-0.5 rounded-full text-[9px] font-bold tracking-widest font-mono"
                  style={{ background:'rgba(155,126,248,.15)', border:'1px solid rgba(155,126,248,.3)', color:'#b69fff' }}>
                  POPULAR
                </div>
              )}
              <div className="text-base font-bold mb-1.5">{p.name}</div>
              <div className="text-xs text-muted2 font-mono leading-relaxed mb-4">{p.description || 'No description.'}</div>
              <div className="flex gap-2 mb-3.5">
                {prices.map(opt => (
                  <button key={opt.dur} onClick={() => selectDur(p.id, opt.dur, opt.price)}
                    className="flex-1 rounded-xl py-2 px-1 text-center transition-all"
                    style={{
                      background: sel?.dur === opt.dur ? 'rgba(155,126,248,.1)' : '#141228',
                      border: sel?.dur === opt.dur ? '1px solid rgba(155,126,248,.35)' : '1px solid #251f45',
                    }}>
                    <div className="text-[9px] text-muted font-mono uppercase tracking-wide mb-1">{opt.label}</div>
                    <div className="text-sm font-extrabold text-p1">${opt.price}</div>
                  </button>
                ))}
              </div>
              <button onClick={() => openModal(p)}
                className="w-full py-2.5 rounded-xl font-bold text-sm text-white flex items-center justify-center gap-2 transition-all hover:opacity-88"
                style={{ background:'linear-gradient(135deg,#5b3fb5,#7c5cdb)', boxShadow:'0 4px 14px rgba(92,63,181,.3)' }}>
                <i className="ti ti-shopping-cart text-base" /> Purchase
              </button>
            </div>
          )
        })}
      </div>

      {/* BUY MODAL */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ background:'rgba(7,6,15,.88)', backdropFilter:'blur(12px)' }}
          onClick={e => e.target === e.currentTarget && setModal(null)}>
          <div className="relative w-[480px] max-w-[95vw] rounded-2xl p-8 border animate-fade-up"
            style={{ background:'#0e0c1a', borderColor:'#3d3470',
              boxShadow:'0 0 80px rgba(124,92,219,.2),0 20px 60px rgba(0,0,0,.5)' }}>

            {/* Close */}
            <button onClick={() => setModal(null)}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-lg text-muted hover:text-red-400 transition-colors"
              style={{ background:'#141228', border:'1px solid #251f45' }}>
              <i className="ti ti-x text-sm" />
            </button>

            <div className="text-xl font-extrabold mb-1">{modal.product.name}</div>
            <div className="text-xs text-muted2 font-mono mb-6">
              // {durLabel[modal.dur]} · ${modal.price} — select payment method
            </div>

            <div className="flex flex-col gap-3 mb-5">
              {/* PayPal */}
              <PayMethod
                icon="ti-brand-paypal" iconBg="rgba(0,112,186,.15)" iconColor="#009cde"
                name="PayPal" tag="// instant · recommended">
                <CopyRow
                  value={process.env.NEXT_PUBLIC_PAYPAL_LINK || 'paypal.me/yourusername'}
                  copied={copied} copyKey="paypal" onCopy={copy} />
              </PayMethod>

              {/* Bank */}
              <PayMethod
                icon="ti-building-bank" iconBg="rgba(74,222,128,.1)" iconColor="#4ade80"
                name="Bank Transfer" tag="// 1-24h processing">
                <div className="rounded-xl p-3 font-mono text-xs flex flex-col gap-2"
                  style={{ background:'rgba(7,6,15,.7)', border:'1px solid #251f45' }}>
                  <div className="flex justify-between items-center">
                    <span className="text-muted2">IBAN</span>
                    <button onClick={() => copy(process.env.NEXT_PUBLIC_BANK_IBAN || 'RO49 AAAA 0000 0000', 'iban')}
                      className="text-muted hover:text-p1 transition-colors">
                      <i className={`ti ${copied==='iban' ? 'ti-check text-green-400' : 'ti-copy'}`} />
                    </button>
                  </div>
                  <span className="text-p1 tracking-wide">{process.env.NEXT_PUBLIC_BANK_IBAN || 'RO49 AAAA 0000 0000 0000 0000'}</span>
                  <span className="text-muted">{process.env.NEXT_PUBLIC_BANK_NAME} · {process.env.NEXT_PUBLIC_BANK_DETAILS}</span>
                </div>
              </PayMethod>
            </div>

            {/* Note */}
            <div className="rounded-xl p-4 text-xs font-mono leading-7"
              style={{ background:'rgba(155,126,248,.06)', border:'1px solid rgba(155,126,248,.15)' }}>
              <span className="text-p1 font-bold">📌 Important:</span>
              <span className="text-muted2"> After paying, send proof in a Discord ticket or DM an admin.</span><br/>
              <span className="text-muted2">Description: </span>
              <span className="text-p1 font-bold">SOLARIS · {modal.product.name} · {modal.dur}</span><br/>
              <span className="text-muted2">Key delivered via DM within </span>
              <span className="text-white font-bold">1–12 hours</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function PayMethod({ icon, iconBg, iconColor, name, tag, children }) {
  return (
    <div className="rounded-xl p-4 transition-all hover:border-border2"
      style={{ background:'#141228', border:'1px solid #251f45' }}>
      <div className="flex items-center gap-3 mb-3">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
          style={{ background:iconBg, color:iconColor }}>
          <i className={`ti ${icon}`} />
        </div>
        <div>
          <div className="text-sm font-bold">{name}</div>
          <div className="text-[10px] text-muted font-mono mt-0.5">{tag}</div>
        </div>
      </div>
      {children}
    </div>
  )
}

function CopyRow({ value, copied, copyKey, onCopy }) {
  return (
    <div className="flex items-center justify-between rounded-xl px-3 py-2.5 font-mono text-xs"
      style={{ background:'rgba(7,6,15,.7)', border:'1px solid #251f45' }}>
      <span className="text-p1">{value}</span>
      <button onClick={() => onCopy(value, copyKey)} className="text-muted hover:text-p1 transition-colors ml-2">
        <i className={`ti ${copied===copyKey ? 'ti-check text-green-400' : 'ti-copy'}`} />
      </button>
    </div>
  )
}
