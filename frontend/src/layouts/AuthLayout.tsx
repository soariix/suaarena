import { Outlet } from 'react-router-dom'

/* Estrelas decorativas para o fundo */
const stars = [
  { top: '8%',  left: '6%',  size: 22, rotate: 12,  opacity: 0.55 },
  { top: '15%', left: '88%', size: 16, rotate: -20, opacity: 0.45 },
  { top: '32%', left: '3%',  size: 12, rotate: 5,   opacity: 0.35 },
  { top: '55%', left: '92%', size: 20, rotate: 30,  opacity: 0.5  },
  { top: '72%', left: '7%',  size: 18, rotate: -8,  opacity: 0.4  },
  { top: '85%', left: '82%', size: 14, rotate: 15,  opacity: 0.45 },
  { top: '20%', left: '50%', size: 10, rotate: 0,   opacity: 0.25 },
  { top: '68%', left: '45%', size: 8,  rotate: 22,  opacity: 0.2  },
]

function StarSVG({ size, rotate, opacity, style }: { size: number; rotate: number; opacity: number; style?: React.CSSProperties }) {
  return (
    <svg
      width={size} height={size}
      viewBox="0 0 24 24" fill="currentColor"
      style={{ position: 'absolute', color: '#F5C842', opacity, transform: `rotate(${rotate}deg)`, ...style }}
    >
      <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
    </svg>
  )
}

export default function AuthLayout() {
  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
      style={{ background: 'linear-gradient(145deg, #0D1B2A 0%, #3B1000 40%, #7A2800 70%, #C0521F 100%)' }}
    >
      {/* Manchas de luz ambiente */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(192,82,31,0.35) 0%, transparent 70%)', transform: 'translateY(-30%)' }} />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(245,200,66,0.2) 0%, transparent 70%)', transform: 'translateY(30%)' }} />

      {/* Estrelas decorativas */}
      {stars.map((s, i) => (
        <StarSVG key={i} size={s.size} rotate={s.rotate} opacity={s.opacity}
          style={{ top: s.top, left: s.left }} />
      ))}

      {/* Confete / pingos decorativos */}
      {[
        { top: '12%', left: '18%', w: 6, h: 14, color: '#F5C842', rotate: 25 },
        { top: '25%', left: '78%', w: 5, h: 12, color: '#C0521F', rotate: -15 },
        { top: '60%', left: '12%', w: 4, h: 10, color: '#F5C842', rotate: 40 },
        { top: '78%', left: '72%', w: 6, h: 14, color: '#fff',    rotate: -30 },
        { top: '42%', left: '85%', w: 4, h: 8,  color: '#F5C842', rotate: 10 },
      ].map((c, i) => (
        <div key={i} className="absolute rounded-full pointer-events-none"
          style={{ top: c.top, left: c.left, width: c.w, height: c.h,
            backgroundColor: c.color, opacity: 0.4, transform: `rotate(${c.rotate}deg)` }} />
      ))}

      {/* Card central */}
      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          {/* chapéu SVG */}
          <div className="flex justify-center mb-3">
            <svg width="52" height="36" viewBox="0 0 52 36" fill="none">
              <ellipse cx="26" cy="30" rx="22" ry="5" fill="rgba(255,255,255,0.15)" />
              <path d="M8 28 C8 28 10 12 26 12 C42 12 44 28 44 28 Z" fill="#C0521F" />
              <path d="M2 28 Q26 22 50 28" stroke="#8B4513" strokeWidth="3.5" strokeLinecap="round" fill="none" />
              <path d="M14 28 C14 28 16 14 26 14 C36 14 38 28 38 28" fill="#9a4119" />
              <ellipse cx="26" cy="13" rx="8" ry="3" fill="#7A2800" />
            </svg>
          </div>
          <h1 className="text-4xl font-display font-extrabold text-white tracking-tight drop-shadow-lg">
            Sua<span style={{ color: '#F5C842' }}>Arena</span>
          </h1>
          <p className="text-white/65 mt-1.5 text-sm font-medium tracking-wide">
            🤠 &nbsp;O ingresso da festa começa aqui
          </p>
        </div>

        {/* Formulário */}
        <div className="rounded-3xl shadow-2xl p-8"
          style={{ backgroundColor: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(12px)' }}>
          <Outlet />
        </div>

        {/* Rodapé */}
        <p className="text-center text-white/40 text-xs mt-6 tracking-wide">
          © {new Date().getFullYear()} SuaArena · Todos os direitos reservados
        </p>
      </div>
    </div>
  )
}
