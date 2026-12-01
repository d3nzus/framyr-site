import { Link } from 'react-router'
import { HERO_CODE, HERO_WORDS } from '../content/site'
import ArrowIcon from '../components/ArrowIcon'
import CodeCard from '../components/CodeCard'
import TypingWord from '../components/TypingWord'

function Hero() {
  return (
    <section className="hero shell" id="top">
      <svg
        className="hero-streak"
        viewBox="0 0 1000 700"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient
            id="hero-streak-fill"
            x1="40"
            y1="800"
            x2="1080"
            y2="80"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="#9e241c" stopOpacity="0" />
            <stop offset="0.14" stopColor="#a82b22" stopOpacity="0.6" />
            <stop offset="0.45" stopColor="#b52b22" stopOpacity="0.95" />
            <stop offset="0.75" stopColor="#bd3527" stopOpacity="0.9" />
            <stop offset="0.92" stopColor="#c95040" stopOpacity="0.45" />
            <stop offset="1" stopColor="#d97a63" stopOpacity="0" />
          </linearGradient>
          <filter
            id="hero-streak-rough"
            x="-15%"
            y="-15%"
            width="130%"
            height="130%"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.008 0.04"
              numOctaves="3"
              seed="9"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="16"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
        <path
          d="M -60 800 C 180 740 360 640 530 535 C 720 418 880 300 1080 120 L 1055 40 C 850 240 700 350 510 465 C 340 570 170 665 -40 720 Z"
          fill="url(#hero-streak-fill)"
          filter="url(#hero-streak-rough)"
        />
        <path
          d="M 760 520 C 880 445 980 360 1090 265"
          fill="none"
          stroke="#9e241c"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.28"
        />
        <path
          d="M 60 758 C 210 710 340 640 450 575"
          fill="none"
          stroke="#b52b22"
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.2"
        />
        <g fill="#b52b22">
          <circle cx="150" cy="746" r="3.2" opacity="0.35" />
          <circle cx="208" cy="778" r="1.8" opacity="0.26" />
          <circle cx="98" cy="775" r="2" opacity="0.22" />
          <circle cx="730" cy="448" r="2.2" opacity="0.22" />
        </g>
      </svg>

      <div className="hero-copy" data-reveal>
        <h1>
          Frame your<br /> <TypingWord words={HERO_WORDS} /><br /> with{' '}
          <span className="accent-word">Framyr</span>
        </h1>
        <p className="hero-lead">
          Framyr is an imperative DSL for constructing HTML from GUI components. Written in Rust.
        </p>
        <div className="hero-actions">
          <Link className="button" to="/playground">
            Try it out
            <ArrowIcon />
          </Link>
          <Link className="button button--outline" to="/docs">Explore the language</Link>
        </div>
      </div>

      <div className="hero-art hero-art--code" data-reveal>
        <div className="art-grid" aria-hidden="true" />
        <span className="art-blob art-blob--salmon" aria-hidden="true" />
        <span className="art-blob art-blob--blue" aria-hidden="true" />
        <div className="hero-code">
          <CodeCard
            code={HERO_CODE}
            file="hello.fmyr"
            footer={
              <>
                <span className="code-run">
                  <span className="prompt">$</span> ./run hello.fmyr
                </span>
                <span className="code-ok">
                  <i aria-hidden="true" />
                  Rendered hello.html
                </span>
              </>
            }
          />
        </div>
      </div>
    </section>
  )
}

export default Hero
