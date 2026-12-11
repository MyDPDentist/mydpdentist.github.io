/* Shawn O'Berry DDS — site styles */
:root{
    --deep:#0E6352; --teal:#4F8A7E; --mint:#AAD8CF; --mist:#EEF6F4; --paper:#FBFCFB;
    --ink:#1D2725; --muted:#5C6966; --line:#D7E6E2; --problem:#B4474A;
    --radius:18px; --shadow:0 10px 30px -14px rgba(14,99,82,.35);
    --serif:"Source Serif 4", Georgia, "Times New Roman", serif; --sans:"Lato", system-ui, -apple-system, "Segoe UI", sans-serif;
  }
  *{box-sizing:border-box}
  html{scroll-behavior:smooth; -webkit-text-size-adjust:100%}
  body{margin:0; font-family:var(--sans); font-size:17px; line-height:1.6; color:var(--ink); background:var(--paper)}
  @media (max-width:640px){ body{font-size:18px; line-height:1.55} }
  img{max-width:100%; display:block}
  a{color:var(--deep)}
  .skip{position:absolute; left:-999px; top:0; background:#fff; padding:.6rem 1rem; z-index:100}
  .skip:focus{left:.5rem; top:.5rem}
  .wrap{max-width:1040px; margin:0 auto; padding:0 20px}
  @media (max-width:640px){ .wrap{padding:0 16px} }

  /* Header */
  header{position:sticky; top:0; z-index:50; background:rgba(251,252,251,.94); backdrop-filter:saturate(1.4) blur(8px); border-bottom:1px solid var(--line)}
  .bar{display:flex; align-items:center; justify-content:space-between; gap:12px; height:60px}
  .brand{font-family:var(--serif); font-weight:600; font-size:1.15rem; color:var(--deep); text-decoration:none; white-space:nowrap}
  nav ul{list-style:none; display:flex; gap:4px; margin:0; padding:0}
  nav a{display:block; padding:8px 12px; border-radius:999px; text-decoration:none; color:var(--ink); font-size:.95rem}
  nav a:hover{background:var(--mist)}
  nav .cta{background:var(--deep); color:#fff}
  nav .cta:hover{background:var(--teal)}
  .menu-btn{display:none}
  nav a[aria-current="page"]{background:var(--mist); font-weight:700}
  @media (max-width:640px){
    .bar{height:32px; justify-content:center; position:relative} .brand{font-size:.98rem} section{scroll-margin-top:40px}
    nav{display:none}
    .menu-btn{display:grid; place-items:center; position:absolute; right:4px; top:0; width:40px; height:32px; background:none; border:0; color:var(--deep); cursor:pointer; padding:0}
    .menu-btn svg{width:20px; height:20px}
    header.open nav{display:block; position:absolute; top:32px; left:0; right:0; background:#fff; border-bottom:1px solid var(--line); box-shadow:0 12px 24px -16px rgba(0,0,0,.3)}
    header.open nav ul{flex-direction:column; padding:6px 12px 12px; gap:2px}
    header.open nav a{padding:12px 14px; border-radius:10px; font-size:1rem}
    header.open nav .cta{text-align:center; margin-top:6px}
  }

  /* Hero */
  .hero{background:linear-gradient(160deg,var(--deep) 0%, #17755F 55%, var(--teal) 100%); color:#fff; padding:40px 0 56px; position:relative; overflow:hidden}
  .hero::after{content:""; position:absolute; right:-140px; top:-140px; width:420px; height:420px; border-radius:50%; background:rgba(170,216,207,.14); pointer-events:none}
  .hero-grid{position:relative; z-index:1; display:grid; gap:22px; grid-template-columns:1fr; grid-template-areas:"title" "photo" "copy"}
  @media (min-width:820px){ .hero{padding:56px 0 64px} .hero-grid{grid-template-columns:1.1fr .9fr; grid-template-areas:"title photo" "copy photo"; column-gap:48px; align-items:end} }
  .hero-title{grid-area:title} .hero-copy{grid-area:copy; align-self:start} .hero-photo{grid-area:photo; margin:0}
  .eyebrow{text-transform:uppercase; letter-spacing:.14em; font-size:.78rem; font-weight:700; opacity:.85; margin:0 0 14px}
  .hero h1{font-family:var(--serif); font-weight:500; font-size:clamp(2rem,6vw,3.2rem); line-height:1.12; margin:0; max-width:18ch}
  .hero p.lead{font-size:clamp(1.05rem,2.6vw,1.25rem); font-weight:300; max-width:36ch; margin:0 0 26px; opacity:.95}
  .hero-photo{position:relative}
  .hero-photo img{width:100%; aspect-ratio:4/5; object-fit:cover; object-position:top center; border-radius:24px; box-shadow:0 30px 60px -24px rgba(0,0,0,.45); background:rgba(255,255,255,.1)}
  @media (min-width:820px){ .hero-photo img{aspect-ratio:3/4; max-height:640px} }
  .hero-photo figcaption{position:absolute; left:14px; bottom:14px; right:14px; background:rgba(255,255,255,.95); color:var(--ink); border-radius:14px; padding:10px 14px; font-size:.9rem; box-shadow:0 8px 20px -10px rgba(0,0,0,.4)}
  .hero-photo figcaption b{display:block; font-family:var(--serif); font-weight:600; font-size:1.05rem; color:var(--deep)}
  .btns{display:flex; flex-wrap:wrap; gap:12px}
  .btn{display:inline-flex; align-items:center; justify-content:center; gap:8px; min-height:48px; padding:12px 22px; border-radius:999px; font-weight:700; text-decoration:none; font-size:1rem; border:2px solid transparent; cursor:pointer; font-family:var(--sans)}
  .btn-light{background:#fff; color:var(--deep)}
  .btn-ghost{border-color:rgba(255,255,255,.7); color:#fff}
  .btn-ghost:hover{background:rgba(255,255,255,.12)}
  .btn-deep{background:var(--deep); color:#fff}
  .btn-deep:hover{background:var(--teal)}
  .btn-line{border-color:var(--deep); color:var(--deep)}

  /* Learn intro */
  section{scroll-margin-top:70px}
  .learn-intro{padding:52px 0 4px; text-align:center}
  .learn-intro h2, .sec-title{font-family:var(--serif); font-weight:500; font-size:clamp(1.7rem,4.5vw,2.4rem); line-height:1.2; margin:0 0 10px}
  .learn-intro p{color:var(--muted); margin:0 auto; max-width:40ch}
  .chapters{display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:10px; margin:24px auto 0; max-width:640px}
  .chapters a{display:block; padding:14px 8px; border:1px solid var(--line); border-radius:14px; text-decoration:none; color:var(--ink); background:#fff; font-weight:700; font-size:.95rem}
  .chapters a span{display:block; font-weight:400; font-size:.78rem; line-height:1.35; color:var(--muted); margin-top:2px; white-space:normal}
  @media (max-width:640px){ .chapters{gap:8px} .chapters a{padding:12px 6px; font-size:.88rem; line-height:1.25} .chapters a span{font-size:.74rem} }
  .chapters a:hover{border-color:var(--teal)}

  /* Deck */
  .deck-section{padding:44px 0 16px}
  .deck-head{display:flex; align-items:flex-end; justify-content:space-between; gap:16px; margin-bottom:12px}
  .deck-label{text-transform:uppercase; letter-spacing:.14em; font-size:.75rem; font-weight:700; color:var(--teal); margin:0 0 4px}
  .deck-section.problem .deck-label{color:var(--problem)}
  .deck-head h2{font-family:var(--serif); font-weight:500; font-size:clamp(1.6rem,4.4vw,2.2rem); margin:0; line-height:1.15}
  .readtime{margin:4px 0 0; font-size:.82rem; color:var(--muted); display:flex; align-items:center; gap:6px}
  .readtime svg{width:14px; height:14px}
  .head-right{display:flex; align-items:center; gap:10px; flex-shrink:0}
  .count{font-size:.85rem; color:var(--muted); white-space:nowrap; font-variant-numeric:tabular-nums}
  .count b{color:var(--ink)}
  .arrows{display:flex; gap:8px}
  .arrow{width:42px; height:42px; border-radius:50%; border:1px solid var(--line); background:#fff; color:var(--deep); font-size:1.15rem; cursor:pointer; display:grid; place-items:center}
  .arrow:hover:not(:disabled){border-color:var(--teal); background:var(--mist)}
  .arrow:disabled{opacity:.35; cursor:default}
  @media (max-width:640px){ .arrows{display:none} }

  .dots{display:flex; flex-wrap:wrap; gap:5px; row-gap:6px; align-items:center; padding:0; margin:0 0 12px; list-style:none}
  .dots li{display:flex}
  .dots button{width:9px; height:9px; padding:0; border-radius:999px; border:1.5px solid var(--teal); background:transparent; cursor:pointer; transition:width .15s ease, background-color .1s linear}
  .dots button.seen{background:var(--teal)}
  .dots button.current{background:var(--deep); border-color:var(--deep); width:22px}
  .problem .dots button{border-color:var(--problem)}
  .problem .dots button.seen{background:var(--problem)}
  .problem .dots button.current{background:#8E3033; border-color:#8E3033}
  @media (max-width:640px){ .dots{gap:4px} .dots button{width:7px; height:7px; border-width:1.3px} .dots button.current{width:18px} }

  .track{display:flex; align-items:flex-start; gap:12px; overflow-x:auto; overflow-y:hidden; scroll-snap-type:x mandatory; -webkit-overflow-scrolling:touch; scrollbar-width:none; padding:4px 2px 10px; transition:height .25s ease; overscroll-behavior-x:contain; outline:none}
  .track::-webkit-scrollbar{display:none}
  .card{flex:0 0 100%; max-width:640px; scroll-snap-align:start; scroll-snap-stop:always; background:#fff; border:1px solid var(--line); border-radius:var(--radius); box-shadow:var(--shadow); padding:20px 18px 16px; position:relative}
  @media (min-width:641px){ .card{flex-basis:600px; padding:32px 34px 26px} }
  @media (max-width:640px){
    .dots{gap:3px} .dots button{width:7px; height:7px; border-width:1.3px} .dots button.current{width:16px}
    .track{margin:0 -16px; padding:4px 16px 10px; gap:32px; scroll-padding:0 16px}
    .card{flex:0 0 100%; max-width:none; padding:22px 20px 16px; scroll-snap-align:center}
    .card h3{font-size:1.5rem}
    .card .part{font-size:.72rem}
    .card blockquote{font-size:1.1rem}
  }
  .card .part{display:inline-block; max-width:calc(100% - 34px); font-size:.7rem; letter-spacing:.1em; text-transform:uppercase; font-weight:700; color:var(--deep); background:var(--mist); border-radius:999px; padding:4px 10px; margin-bottom:10px}
  .problem .card .part{color:var(--problem); background:#F8ECEC}
  .card h3{font-family:var(--serif); font-weight:500; font-size:1.3rem; line-height:1.2; margin:0 0 8px}
  @media (min-width:641px){ .card h3{font-size:1.45rem} }
  .card .cont{font-family:var(--serif); color:var(--muted); font-size:1rem; margin:0 0 10px}
  .card .cont::after{content:" · continued"; font-family:var(--sans); font-size:.8rem}
  .card h4{font-family:var(--serif); font-weight:500; font-size:1.1rem; margin:18px 0 4px; color:var(--deep)}
  .card h4:first-of-type{margin-top:6px}
  .card .sub{color:var(--muted); font-style:italic; margin:0 0 12px}
  .card p{margin:0 0 .6em}
  .card ul, .card ol{margin:.2em 0 .8em; padding-left:1.25em}
  .card li{margin:.2em 0}
  .card blockquote{margin:12px 0; padding:10px 14px; border-left:3px solid var(--teal); background:var(--mist); border-radius:0 10px 10px 0; font-family:var(--serif); font-size:1.03rem}
  .card hr.split{display:none}
  .callout{background:var(--mist); border-radius:12px; padding:12px 14px; margin:12px 0}
  .callout dt{font-weight:700; color:var(--deep); font-size:.78rem; text-transform:uppercase; letter-spacing:.08em}
  .callout dd{margin:0 0 8px}
  .callout dd:last-child{margin-bottom:0}
  .cycle{list-style:none; padding:0 !important; margin:10px 0; counter-reset:c}
  .cycle li{position:relative; padding:7px 12px 7px 40px; margin:6px 0; background:#F8ECEC; border-radius:10px}
  .cycle li::before{counter-increment:c; content:counter(c); position:absolute; left:10px; top:50%; transform:translateY(-50%); width:22px; height:22px; border-radius:50%; background:var(--problem); color:#fff; font-size:.75rem; font-weight:700; display:grid; place-items:center}
  .values{display:grid; gap:8px; margin:10px 0}
  .values div{padding:10px 12px; border:1px solid var(--line); border-radius:12px}
  .values b{color:var(--deep)}
  .big{font-family:var(--serif); font-size:1.15rem; color:var(--deep); margin-top:12px !important}
  .card-foot{display:flex; justify-content:space-between; align-items:center; gap:10px; margin-top:16px; padding-top:12px; border-top:1px solid var(--line); font-size:.85rem; color:var(--muted)}
  .next-link{font-weight:700; color:var(--deep); background:none; border:0; cursor:pointer; font-size:.95rem; padding:8px 0; font-family:var(--sans); text-decoration:none}
  .swipe-hint{font-size:.85rem; color:var(--muted); text-align:center; margin:2px 0 0; min-height:1.4em}
  .swipe-hint span{display:inline-block; animation:nudge 1.6s ease-in-out infinite}
  @keyframes nudge{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}

  /* Share */
  .share{position:absolute; top:12px; right:12px; width:30px; height:30px; border-radius:50%; border:0; background:transparent; color:var(--muted); opacity:.35; cursor:pointer; display:grid; place-items:center; transition:opacity .2s, background-color .2s}
  .share:hover, .share:focus-visible{opacity:1; background:var(--mist)}
  .share svg{width:17px; height:17px}
  .toast{position:fixed; left:50%; bottom:28px; transform:translate(-50%,20px); background:var(--ink); color:#fff; padding:10px 16px; border-radius:999px; font-size:.9rem; opacity:0; pointer-events:none; transition:all .25s ease; z-index:80}
  .toast.show{opacity:1; transform:translate(-50%,0)}

  /* Pyramid: gum-pink base fading to tooth white, with a tooth for a tip */
  .pyr{margin:16px 0 14px; display:grid; gap:4px}
  .tier{display:grid; grid-template-columns:24px 1fr; column-gap:10px; align-items:center}
  @media (min-width:641px){ .tier{grid-template-columns:28px 1fr; column-gap:14px} }
  .tier .num{width:24px; height:24px; border-radius:50%; border:2px solid #C9707F; color:#9C4555; font-weight:700; font-size:.8rem; display:grid; place-items:center; background:#fff}
  .band{height:64px; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; color:#4A2830; line-height:1.15; padding:0 14%}
  .band b{font-size:.86rem}
  .band small{font-size:.72rem; opacity:.8; margin-top:2px}
  @media (min-width:641px){ .band b{font-size:.95rem} .band small{font-size:.8rem} }
  .t1 .band{background:linear-gradient(to top,#E07F90,#E89AA7); clip-path:polygon(7% 0,93% 0,100% 100%,0 100%)}
  .t2 .band{background:linear-gradient(to top,#E89AA7,#EFB8BF); clip-path:polygon(14% 0,86% 0,93% 100%,7% 100%); padding:0 17%}
  .t3 .band{background:linear-gradient(to top,#EFB8BF,#F4D6D2); clip-path:polygon(21% 0,79% 0,86% 100%,14% 100%); padding:0 23%}
  .t4 .band{background:linear-gradient(to top,#F4D6D2,#F7EEE4); clip-path:polygon(28% 0,72% 0,79% 100%,21% 100%); padding:0 25% 8px; height:108px; justify-content:flex-end}
  @media (min-width:641px){ .t4 .band{height:96px} }
  .t5{position:relative; z-index:2; margin-bottom:-46px}
  .t5 .num{align-self:start; margin-top:30%}
  .tooth{position:relative; width:52%; max-width:200px; margin:0 auto; aspect-ratio:732/833; filter:drop-shadow(0 4px 6px rgba(120,80,60,.18))}
  .tooth-art, .tooth-art svg, .tooth-art img{position:absolute; inset:0; width:100%; height:100%; display:block}
  .tooth-text{position:absolute; left:12%; right:12%; top:21%; height:38%; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; color:#4A3A28; line-height:1.1}
  .tooth-text b{font-size:.72rem}
  .tooth-text{font-size:.62rem}
  @media (min-width:641px){ .tooth{width:40%} .tooth-text b{font-size:.9rem} .tooth-text{font-size:.74rem} }

  /* First visit */
  .visit{padding:52px 0 20px}
  .visit .intro{color:var(--muted); max-width:52ch; margin:0 0 22px}
  .steps-list{list-style:none; padding:0; margin:0; display:grid; gap:12px; counter-reset:s}
  @media (min-width:760px){ .steps-list{grid-template-columns:1fr 1fr} }
  .steps-list li{background:#fff; border:1px solid var(--line); border-radius:16px; padding:16px 16px 14px 60px; position:relative; box-shadow:0 6px 18px -14px rgba(14,99,82,.4)}
  .steps-list li::before{counter-increment:s; content:counter(s); position:absolute; left:16px; top:16px; width:30px; height:30px; border-radius:50%; background:var(--mist); color:var(--deep); font-weight:700; display:grid; place-items:center}
  .steps-list b{display:block; font-family:var(--serif); font-weight:500; font-size:1.08rem; margin-bottom:2px}
  .steps-list p{margin:0; color:var(--muted); font-size:.95rem}

  /* Contact */
  .contact{background:var(--mist); padding:52px 0 56px; margin-top:36px}
  .contact-grid{display:grid; gap:28px; grid-template-columns:1fr}
  @media (min-width:820px){ .contact-grid{grid-template-columns:1fr 1.2fr; align-items:start} }
  .contact h2{font-family:var(--serif); font-weight:500; font-size:clamp(1.7rem,4.5vw,2.3rem); margin:0 0 10px; line-height:1.15}
  .steps{padding-left:1.2em; color:var(--muted)}
  .info{list-style:none; padding:0; margin:20px 0 0}
  .info li{margin:0 0 10px}
  .info a{text-decoration:none; font-weight:700}
  .info small{display:block; color:var(--muted); font-size:.8rem; text-transform:uppercase; letter-spacing:.08em}
  .socials{display:flex; flex-wrap:wrap; gap:8px; margin:18px 0 0; padding:0; list-style:none}
  .socials a{display:inline-flex; align-items:center; gap:7px; padding:8px 12px; border-radius:999px; background:#fff; border:1px solid var(--line); text-decoration:none; color:var(--ink); font-size:.88rem; font-weight:700}
  .socials a:hover{border-color:var(--teal)}
  .socials svg{width:18px; height:18px; fill:var(--deep)}
  form{background:#fff; border-radius:var(--radius); padding:22px; box-shadow:var(--shadow); border:1px solid var(--line)}
  .row{display:grid; gap:12px; grid-template-columns:1fr 1fr}
  @media (max-width:480px){ .row{grid-template-columns:1fr} }
  label{display:block; font-size:.88rem; font-weight:700; margin:0 0 4px}
  .field{margin-bottom:14px}
  input, textarea, select{width:100%; font:inherit; font-size:16px; padding:12px 14px; border:1px solid #C9D9D5; border-radius:10px; background:#fff; color:var(--ink)}
  input:focus, textarea:focus, select:focus{outline:2px solid var(--teal); outline-offset:1px; border-color:var(--teal)}
  textarea{min-height:110px; resize:vertical}
  .note{font-size:.8rem; color:var(--muted); margin:0 0 14px}
  form .btn{width:100%}
  form .btn[disabled]{opacity:.6; cursor:wait}
  .captcha{margin:0 0 12px; min-height:65px}
  .form-msg{margin:0 0 12px; font-size:.92rem; font-weight:700; min-height:0}
  .form-msg.ok{color:var(--deep)} .form-msg.err{color:#B4474A}
  input:invalid.touched, select:invalid.touched{border-color:#B4474A}
  .form-done{text-align:center; padding:28px 10px}
  .form-done b{display:block; font-family:var(--serif); font-size:1.4rem; color:var(--deep); margin-bottom:6px}
  .hp{position:absolute; left:-9999px}

  footer{background:var(--deep); color:#DCEDE8; padding:26px 0; font-size:.9rem}
  footer .wrap{display:flex; flex-wrap:wrap; gap:14px 24px; justify-content:space-between; align-items:center}
  footer a{color:#fff}
  footer .socials{margin:0}
  footer .socials a{background:transparent; border-color:rgba(255,255,255,.3); color:#fff; padding:8px}
  footer .socials svg{fill:#fff}

  /* Mobile action bar */
  .actionbar{display:grid; grid-template-columns:1fr 1fr 1.3fr; gap:8px; padding:16px; background:var(--paper); border-top:1px solid var(--line)}
  .actionbar a{min-height:44px; display:flex; align-items:center; justify-content:center; border-radius:999px; text-decoration:none; font-weight:700; font-size:.92rem; border:1.5px solid var(--deep); color:var(--deep)}
  .actionbar a.primary{background:var(--deep); color:#fff}
  @media (min-width:700px){ .actionbar{display:none} }
  @media (prefers-reduced-motion:reduce){ .swipe-hint span{animation:none} html{scroll-behavior:auto} .track{transition:none} }

  /* Sub-page heading */
  .page-head{padding:44px 0 6px}
  .page-head h1{font-family:var(--serif); font-weight:500; font-size:clamp(1.9rem,5vw,2.7rem); line-height:1.15; margin:0 0 10px}
  .page-head p{color:var(--muted); max-width:52ch; margin:0}
  @media (max-width:640px){ .page-head{padding:28px 0 4px} }

  /* Home: next-step tiles */
  .next-steps{padding:40px 0 10px}
  .tiles{display:grid; gap:12px; grid-template-columns:1fr}
  @media (min-width:760px){ .tiles{grid-template-columns:repeat(3,1fr)} }
  .tile{display:block; background:#fff; border:1px solid var(--line); border-radius:16px; padding:18px 18px 16px; text-decoration:none; color:var(--ink); box-shadow:0 6px 18px -14px rgba(14,99,82,.4)}
  .tile:hover{border-color:var(--teal)}
  .tile b{display:block; font-family:var(--serif); font-weight:500; font-size:1.2rem; color:var(--deep); margin-bottom:4px}
  .tile span{color:var(--muted); font-size:.95rem}
  .tile i{font-style:normal; font-weight:700; color:var(--deep); display:block; margin-top:8px; font-size:.95rem}
  .cta-band{margin:28px 0 0; padding:22px; border-radius:18px; background:var(--mist); display:flex; flex-wrap:wrap; gap:12px; align-items:center; justify-content:space-between}
  .cta-band p{margin:0; font-family:var(--serif); font-size:1.2rem; color:var(--deep)}

  /* Testimonials */
  .t-wrap{padding:24px 0 10px}
  .t-list{display:grid; gap:14px; grid-template-columns:1fr; margin:0 0 10px}
  @media (min-width:760px){ .t-list{grid-template-columns:1fr 1fr} }
  .t-card{margin:0; background:#fff; border:1px solid var(--line); border-radius:16px; padding:18px 18px 14px; box-shadow:0 6px 18px -14px rgba(14,99,82,.4)}
  .t-card blockquote{white-space:pre-line; margin:6px 0 12px; font-size:1rem; line-height:1.55}
  .t-card figcaption{display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px 12px; font-size:.88rem; color:var(--muted)}
  .t-card figcaption > div:first-child{display:flex; flex-direction:column}
  .t-card figcaption b{color:var(--ink)}
  .t-meta{display:flex; align-items:center; gap:10px; flex-wrap:wrap}
  .t-src{font-size:.72rem; font-weight:700; text-transform:uppercase; letter-spacing:.06em; padding:3px 8px; border-radius:999px; background:var(--mist); color:var(--deep)}
  .t-src.t-google{background:#E8F0FE; color:#1A56C4} .t-src.t-yelp{background:#FDECEC; color:#B3261E}
  .t-meta a{font-weight:700; font-size:.85rem; color:var(--deep); text-decoration:none}
  .t-meta a:hover{text-decoration:underline}
  .stars{color:#E0A23A; letter-spacing:2px; font-size:1.05rem}
  .t-empty{color:var(--muted); padding:18px; text-align:center; background:#fff; border:1px dashed var(--line); border-radius:16px; margin:0; grid-column:1/-1}
  .t-share{background:var(--mist); padding:44px 0 52px; margin-top:30px}
  .t-share .contact-grid{align-items:start}
  .rate{border:0; padding:0; margin:0 0 14px}
  .rate legend{font-size:.88rem; font-weight:700; margin-bottom:4px; padding:0}
  .rate .opts{display:inline-flex; flex-direction:row-reverse; gap:2px}
  .rate input{position:absolute; opacity:0; width:1px; height:1px}
  .rate label{font-size:1.9rem; line-height:1; color:#D7D2C6; cursor:pointer; margin:0; padding:2px}
  .rate input:checked ~ label, .rate label:hover, .rate label:hover ~ label{color:#E0A23A}
  .rate input:focus-visible + label{outline:2px solid var(--teal); border-radius:4px}
  .check{display:flex; gap:10px; align-items:flex-start; font-weight:400; font-size:.9rem; margin:0 0 14px}
  .check input{width:20px; height:20px; margin-top:2px; flex-shrink:0}
  .count-note{font-size:.78rem; color:var(--muted); text-align:right; margin-top:4px}
  .footer-links{display:flex; flex-wrap:wrap; gap:6px 16px; list-style:none; padding:0; margin:0}
  .footer-links a{color:#fff; text-decoration:none; font-weight:700}

  /* Cliffhanger pause + reveal */
  .pause{display:flex; justify-content:center; gap:14px; margin:34px 0 6px !important; font-size:2.4rem; line-height:1; color:var(--teal)}
  .problem .pause{color:var(--problem)}
  .pause span{animation:beat 1.6s ease-in-out infinite}
  .pause span:nth-child(2){animation-delay:.2s} .pause span:nth-child(3){animation-delay:.4s}
  @keyframes beat{0%,100%{opacity:.45; transform:translateY(0)} 40%{opacity:1; transform:translateY(-5px)}}
  .reveal{font-family:var(--serif); font-weight:500; font-size:2rem; line-height:1.2; color:var(--deep); text-align:center; margin:22px 0 22px !important}
  .problem .reveal{color:#8E3033}
  .moment-center{display:flex; flex-direction:column; min-height:min(64vh, 520px)}
  .moment-center .reveal{margin-top:auto !important}
  .moment-center .reveal:last-of-type:not(:has(+ .poll)){margin-bottom:auto !important}
  .moment-center .poll{margin-bottom:auto}
  .moment-center .card-foot{margin-top:auto}
  @media (prefers-reduced-motion:reduce){ .pause span{animation:none; opacity:.7} }

  /* Yes / No poll */
  .poll{margin:18px 0 6px; padding:18px 16px; border-radius:14px; background:var(--mist); text-align:center}
  .problem .poll{background:#F8ECEC}
  .poll-q{font-size:1.08rem; margin:0 0 14px !important}
  .poll-btns{display:flex; gap:12px; justify-content:center}
  .poll-btns button{min-width:110px; min-height:48px; padding:10px 22px; border-radius:999px; border:2px solid var(--deep); background:#fff; color:var(--deep); font:inherit; font-weight:700; cursor:pointer; transition:background .15s, color .15s}
  .poll-btns button:hover{background:var(--mist)}
  .poll-btns button.chosen{background:var(--deep); color:#fff}
  .problem .poll-btns button{border-color:#8E3033; color:#8E3033}
  .problem .poll-btns button:hover{background:#fff4f4}
  .problem .poll-btns button.chosen{background:#8E3033; color:#fff}
  .poll-thanks{margin:12px 0 0 !important; font-size:.9rem; color:var(--muted)}

  .captcha-quiet{display:flex; justify-content:center; margin:8px 0}
  .captcha-quiet:empty{margin:0}

  /* ===== Pyramid pulse (made with pyramid-pulse-demo.html) =====
     Settings: repeat 4s; tiers start 0 / 0.5 / 0.75 / 0.9 / 1s; glow 2.40s, 2.40s, 2.40s, 2.40s, 2.40s;
     plateaus 42% / 30%, rest 5%, smoothness 0.15s; brightness +20%, color +25%,
     sweep 35% over 0.4s (tiles and tooth), number pop 16%, tooth halo 10px at 95%  */
  .pyr{--pyr-cycle:4s; --pyr-glint:0.35; --d2:0.5s; --d3:0.75s; --d4:0.9s; --d5:1s}
  .tier .band, .tier .num, .t5 .tooth{animation-duration:var(--pyr-cycle); animation-timing-function:linear; animation-iteration-count:infinite}
  .tier .band{position:relative}
  .tier .band::after{content:""; position:absolute; inset:-2px 0; pointer-events:none; transform:translateX(-130%);
    background:linear-gradient(100deg, transparent 8%, rgba(255,255,255,calc(var(--pyr-glint) * .5)) 30%, rgba(255,255,255,var(--pyr-glint)) 50%, rgba(255,255,255,calc(var(--pyr-glint) * .5)) 70%, transparent 92%);
    animation:pyrSweep var(--pyr-cycle) cubic-bezier(.45,0,.55,1) infinite}
  .t1 .band{animation-name:pyrPulse1}
  .t1 .num{animation-name:pyrNum1}
  .t2 .band{animation-name:pyrPulse1}
  .t2 .num{animation-name:pyrNum1}
  .t3 .band{animation-name:pyrPulse1}
  .t3 .num{animation-name:pyrNum1}
  .t4 .band{animation-name:pyrPulse1}
  .t4 .num{animation-name:pyrNum1}
  .t5 .num{animation-name:pyrNum1}
  .t5 .tooth{animation-name:toothGlow}
  .t5 .tooth-sweep{transform-box:fill-box; transform:translateX(-130%); animation:pyrSweep var(--pyr-cycle) cubic-bezier(.45,0,.55,1) var(--d5) infinite}
  .t1 .band, .t1 .band::after, .t1 .num{animation-delay:0s}
  .t2 .band, .t2 .band::after, .t2 .num{animation-delay:var(--d2)}
  .t3 .band, .t3 .band::after, .t3 .num{animation-delay:var(--d3)}
  .t4 .band, .t4 .band::after, .t4 .num{animation-delay:var(--d4)}
  .t5 .tooth, .t5 .num{animation-delay:var(--d5)}
  @keyframes pyrSweep{0%{transform:translateX(-130%)} 10.0%, 100%{transform:translateX(130%)}}
  @keyframes pyrPulse1{
    0.0%{filter:brightness(1.081) saturate(1.102)}
    2.0%{filter:brightness(1.126) saturate(1.158)}
    4.0%{filter:brightness(1.168) saturate(1.210)}
    6.0%{filter:brightness(1.193) saturate(1.242)}
    8.0%{filter:brightness(1.197) saturate(1.246)}
    10.0%{filter:brightness(1.184) saturate(1.230)}
    12.0%{filter:brightness(1.164) saturate(1.205)}
    14.0%{filter:brightness(1.145) saturate(1.181)}
    16.0%{filter:brightness(1.131) saturate(1.163)}
    18.0%{filter:brightness(1.122) saturate(1.153)}
    20.0%{filter:brightness(1.118) saturate(1.148)}
    22.0%{filter:brightness(1.117) saturate(1.146)}
    24.0%{filter:brightness(1.116) saturate(1.145)}
    26.0%{filter:brightness(1.115) saturate(1.143)}
    28.0%{filter:brightness(1.112) saturate(1.140)}
    30.0%{filter:brightness(1.108) saturate(1.135)}
    32.0%{filter:brightness(1.102) saturate(1.128)}
    34.0%{filter:brightness(1.096) saturate(1.120)}
    36.0%{filter:brightness(1.090) saturate(1.112)}
    38.0%{filter:brightness(1.086) saturate(1.107)}
    40.0%{filter:brightness(1.083) saturate(1.104)}
    42.0%{filter:brightness(1.082) saturate(1.103)}
    44.0%{filter:brightness(1.081) saturate(1.102)}
    46.0%{filter:brightness(1.080) saturate(1.100)}
    48.0%{filter:brightness(1.077) saturate(1.097)}
    50.0%{filter:brightness(1.072) saturate(1.090)}
    52.0%{filter:brightness(1.064) saturate(1.080)}
    54.0%{filter:brightness(1.053) saturate(1.066)}
    56.0%{filter:brightness(1.041) saturate(1.051)}
    58.0%{filter:brightness(1.030) saturate(1.037)}
    60.0%{filter:brightness(1.021) saturate(1.026)}
    62.0%{filter:brightness(1.015) saturate(1.019)}
    64.0%{filter:brightness(1.012) saturate(1.015)}
    66.0%{filter:brightness(1.011) saturate(1.013)}
    68.0%{filter:brightness(1.010) saturate(1.013)}
    70.0%{filter:brightness(1.010) saturate(1.013)}
    72.0%{filter:brightness(1.010) saturate(1.012)}
    74.0%{filter:brightness(1.010) saturate(1.012)}
    76.0%{filter:brightness(1.010) saturate(1.012)}
    78.0%{filter:brightness(1.010) saturate(1.012)}
    80.0%{filter:brightness(1.010) saturate(1.012)}
    82.0%{filter:brightness(1.010) saturate(1.012)}
    84.0%{filter:brightness(1.010) saturate(1.012)}
    86.0%{filter:brightness(1.010) saturate(1.012)}
    88.0%{filter:brightness(1.010) saturate(1.012)}
    90.0%{filter:brightness(1.010) saturate(1.013)}
    92.0%{filter:brightness(1.011) saturate(1.014)}
    94.0%{filter:brightness(1.014) saturate(1.018)}
    96.0%{filter:brightness(1.024) saturate(1.030)}
    98.0%{filter:brightness(1.046) saturate(1.057)}
    100%{filter:brightness(1.081) saturate(1.102)}
  }
  @keyframes pyrNum1{
    0.0%{transform:scale(1.065); box-shadow:0 0 0 1.6px rgba(224,127,144,0.102)}
    2.0%{transform:scale(1.101); box-shadow:0 0 0 2.5px rgba(224,127,144,0.158)}
    4.0%{transform:scale(1.134); box-shadow:0 0 0 3.4px rgba(224,127,144,0.210)}
    6.0%{transform:scale(1.155); box-shadow:0 0 0 3.9px rgba(224,127,144,0.242)}
    8.0%{transform:scale(1.158); box-shadow:0 0 0 3.9px rgba(224,127,144,0.246)}
    10.0%{transform:scale(1.147); box-shadow:0 0 0 3.7px rgba(224,127,144,0.230)}
    12.0%{transform:scale(1.131); box-shadow:0 0 0 3.3px rgba(224,127,144,0.205)}
    14.0%{transform:scale(1.116); box-shadow:0 0 0 2.9px rgba(224,127,144,0.181)}
    16.0%{transform:scale(1.105); box-shadow:0 0 0 2.6px rgba(224,127,144,0.163)}
    18.0%{transform:scale(1.098); box-shadow:0 0 0 2.4px rgba(224,127,144,0.153)}
    20.0%{transform:scale(1.095); box-shadow:0 0 0 2.4px rgba(224,127,144,0.148)}
    22.0%{transform:scale(1.093); box-shadow:0 0 0 2.3px rgba(224,127,144,0.146)}
    24.0%{transform:scale(1.093); box-shadow:0 0 0 2.3px rgba(224,127,144,0.145)}
    26.0%{transform:scale(1.092); box-shadow:0 0 0 2.3px rgba(224,127,144,0.143)}
    28.0%{transform:scale(1.090); box-shadow:0 0 0 2.2px rgba(224,127,144,0.140)}
    30.0%{transform:scale(1.087); box-shadow:0 0 0 2.2px rgba(224,127,144,0.135)}
    32.0%{transform:scale(1.082); box-shadow:0 0 0 2.0px rgba(224,127,144,0.128)}
    34.0%{transform:scale(1.077); box-shadow:0 0 0 1.9px rgba(224,127,144,0.120)}
    36.0%{transform:scale(1.072); box-shadow:0 0 0 1.8px rgba(224,127,144,0.112)}
    38.0%{transform:scale(1.069); box-shadow:0 0 0 1.7px rgba(224,127,144,0.107)}
    40.0%{transform:scale(1.067); box-shadow:0 0 0 1.7px rgba(224,127,144,0.104)}
    42.0%{transform:scale(1.066); box-shadow:0 0 0 1.6px rgba(224,127,144,0.103)}
    44.0%{transform:scale(1.065); box-shadow:0 0 0 1.6px rgba(224,127,144,0.102)}
    46.0%{transform:scale(1.064); box-shadow:0 0 0 1.6px rgba(224,127,144,0.100)}
    48.0%{transform:scale(1.062); box-shadow:0 0 0 1.5px rgba(224,127,144,0.097)}
    50.0%{transform:scale(1.058); box-shadow:0 0 0 1.4px rgba(224,127,144,0.090)}
    52.0%{transform:scale(1.051); box-shadow:0 0 0 1.3px rgba(224,127,144,0.080)}
    54.0%{transform:scale(1.042); box-shadow:0 0 0 1.1px rgba(224,127,144,0.066)}
    56.0%{transform:scale(1.033); box-shadow:0 0 0 0.8px rgba(224,127,144,0.051)}
    58.0%{transform:scale(1.024); box-shadow:0 0 0 0.6px rgba(224,127,144,0.037)}
    60.0%{transform:scale(1.017); box-shadow:0 0 0 0.4px rgba(224,127,144,0.026)}
    62.0%{transform:scale(1.012); box-shadow:0 0 0 0.3px rgba(224,127,144,0.019)}
    64.0%{transform:scale(1.010); box-shadow:0 0 0 0.2px rgba(224,127,144,0.015)}
    66.0%{transform:scale(1.008); box-shadow:0 0 0 0.2px rgba(224,127,144,0.013)}
    68.0%{transform:scale(1.008); box-shadow:0 0 0 0.2px rgba(224,127,144,0.013)}
    70.0%{transform:scale(1.008); box-shadow:0 0 0 0.2px rgba(224,127,144,0.013)}
    72.0%{transform:scale(1.008); box-shadow:0 0 0 0.2px rgba(224,127,144,0.013)}
    74.0%{transform:scale(1.008); box-shadow:0 0 0 0.2px rgba(224,127,144,0.013)}
    76.0%{transform:scale(1.008); box-shadow:0 0 0 0.2px rgba(224,127,144,0.013)}
    78.0%{transform:scale(1.008); box-shadow:0 0 0 0.2px rgba(224,127,144,0.013)}
    80.0%{transform:scale(1.008); box-shadow:0 0 0 0.2px rgba(224,127,144,0.013)}
    82.0%{transform:scale(1.008); box-shadow:0 0 0 0.2px rgba(224,127,144,0.013)}
    84.0%{transform:scale(1.008); box-shadow:0 0 0 0.2px rgba(224,127,144,0.013)}
    86.0%{transform:scale(1.008); box-shadow:0 0 0 0.2px rgba(224,127,144,0.013)}
    88.0%{transform:scale(1.008); box-shadow:0 0 0 0.2px rgba(224,127,144,0.013)}
    90.0%{transform:scale(1.008); box-shadow:0 0 0 0.2px rgba(224,127,144,0.013)}
    92.0%{transform:scale(1.009); box-shadow:0 0 0 0.2px rgba(224,127,144,0.014)}
    94.0%{transform:scale(1.012); box-shadow:0 0 0 0.3px rgba(224,127,144,0.018)}
    96.0%{transform:scale(1.019); box-shadow:0 0 0 0.5px rgba(224,127,144,0.030)}
    98.0%{transform:scale(1.037); box-shadow:0 0 0 0.9px rgba(224,127,144,0.057)}
    100%{transform:scale(1.065); box-shadow:0 0 0 1.6px rgba(224,127,144,0.102)}
  }
  @keyframes toothGlow{
    0.0%{filter:brightness(1.081) saturate(1.102) drop-shadow(0 0 6.1px rgba(255,236,200,0.386)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    2.0%{filter:brightness(1.126) saturate(1.158) drop-shadow(0 0 8.3px rgba(255,236,200,0.600)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    4.0%{filter:brightness(1.168) saturate(1.210) drop-shadow(0 0 10.4px rgba(255,236,200,0.798)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    6.0%{filter:brightness(1.193) saturate(1.242) drop-shadow(0 0 11.7px rgba(255,236,200,0.918)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    8.0%{filter:brightness(1.197) saturate(1.246) drop-shadow(0 0 11.8px rgba(255,236,200,0.936)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    10.0%{filter:brightness(1.184) saturate(1.230) drop-shadow(0 0 11.2px rgba(255,236,200,0.874)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    12.0%{filter:brightness(1.164) saturate(1.205) drop-shadow(0 0 10.2px rgba(255,236,200,0.778)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    14.0%{filter:brightness(1.145) saturate(1.181) drop-shadow(0 0 9.2px rgba(255,236,200,0.687)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    16.0%{filter:brightness(1.131) saturate(1.163) drop-shadow(0 0 8.5px rgba(255,236,200,0.621)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    18.0%{filter:brightness(1.122) saturate(1.153) drop-shadow(0 0 8.1px rgba(255,236,200,0.581)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    20.0%{filter:brightness(1.118) saturate(1.148) drop-shadow(0 0 7.9px rgba(255,236,200,0.562)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    22.0%{filter:brightness(1.117) saturate(1.146) drop-shadow(0 0 7.8px rgba(255,236,200,0.554)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    24.0%{filter:brightness(1.116) saturate(1.145) drop-shadow(0 0 7.8px rgba(255,236,200,0.550)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    26.0%{filter:brightness(1.115) saturate(1.143) drop-shadow(0 0 7.7px rgba(255,236,200,0.545)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    28.0%{filter:brightness(1.112) saturate(1.140) drop-shadow(0 0 7.6px rgba(255,236,200,0.534)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    30.0%{filter:brightness(1.108) saturate(1.135) drop-shadow(0 0 7.4px rgba(255,236,200,0.514)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    32.0%{filter:brightness(1.102) saturate(1.128) drop-shadow(0 0 7.1px rgba(255,236,200,0.486)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    34.0%{filter:brightness(1.096) saturate(1.120) drop-shadow(0 0 6.8px rgba(255,236,200,0.455)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    36.0%{filter:brightness(1.090) saturate(1.112) drop-shadow(0 0 6.5px rgba(255,236,200,0.427)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    38.0%{filter:brightness(1.086) saturate(1.107) drop-shadow(0 0 6.3px rgba(255,236,200,0.407)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    40.0%{filter:brightness(1.083) saturate(1.104) drop-shadow(0 0 6.2px rgba(255,236,200,0.396)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    42.0%{filter:brightness(1.082) saturate(1.103) drop-shadow(0 0 6.1px rgba(255,236,200,0.390)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    44.0%{filter:brightness(1.081) saturate(1.102) drop-shadow(0 0 6.1px rgba(255,236,200,0.387)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    46.0%{filter:brightness(1.080) saturate(1.100) drop-shadow(0 0 6.0px rgba(255,236,200,0.381)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    48.0%{filter:brightness(1.077) saturate(1.097) drop-shadow(0 0 5.9px rgba(255,236,200,0.368)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    50.0%{filter:brightness(1.072) saturate(1.090) drop-shadow(0 0 5.6px rgba(255,236,200,0.343)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    52.0%{filter:brightness(1.064) saturate(1.080) drop-shadow(0 0 5.2px rgba(255,236,200,0.303)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    54.0%{filter:brightness(1.053) saturate(1.066) drop-shadow(0 0 4.7px rgba(255,236,200,0.252)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    56.0%{filter:brightness(1.041) saturate(1.051) drop-shadow(0 0 4.1px rgba(255,236,200,0.195)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    58.0%{filter:brightness(1.030) saturate(1.037) drop-shadow(0 0 3.5px rgba(255,236,200,0.142)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    60.0%{filter:brightness(1.021) saturate(1.026) drop-shadow(0 0 3.1px rgba(255,236,200,0.100)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    62.0%{filter:brightness(1.015) saturate(1.019) drop-shadow(0 0 2.8px rgba(255,236,200,0.072)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    64.0%{filter:brightness(1.012) saturate(1.015) drop-shadow(0 0 2.6px rgba(255,236,200,0.057)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    66.0%{filter:brightness(1.011) saturate(1.013) drop-shadow(0 0 2.5px rgba(255,236,200,0.050)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    68.0%{filter:brightness(1.010) saturate(1.013) drop-shadow(0 0 2.5px rgba(255,236,200,0.048)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    70.0%{filter:brightness(1.010) saturate(1.013) drop-shadow(0 0 2.5px rgba(255,236,200,0.048)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    72.0%{filter:brightness(1.010) saturate(1.012) drop-shadow(0 0 2.5px rgba(255,236,200,0.048)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    74.0%{filter:brightness(1.010) saturate(1.012) drop-shadow(0 0 2.5px rgba(255,236,200,0.048)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    76.0%{filter:brightness(1.010) saturate(1.012) drop-shadow(0 0 2.5px rgba(255,236,200,0.048)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    78.0%{filter:brightness(1.010) saturate(1.012) drop-shadow(0 0 2.5px rgba(255,236,200,0.048)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    80.0%{filter:brightness(1.010) saturate(1.012) drop-shadow(0 0 2.5px rgba(255,236,200,0.048)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    82.0%{filter:brightness(1.010) saturate(1.012) drop-shadow(0 0 2.5px rgba(255,236,200,0.048)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    84.0%{filter:brightness(1.010) saturate(1.012) drop-shadow(0 0 2.5px rgba(255,236,200,0.048)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    86.0%{filter:brightness(1.010) saturate(1.012) drop-shadow(0 0 2.5px rgba(255,236,200,0.048)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    88.0%{filter:brightness(1.010) saturate(1.012) drop-shadow(0 0 2.5px rgba(255,236,200,0.048)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    90.0%{filter:brightness(1.010) saturate(1.013) drop-shadow(0 0 2.5px rgba(255,236,200,0.048)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    92.0%{filter:brightness(1.011) saturate(1.014) drop-shadow(0 0 2.5px rgba(255,236,200,0.052)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    94.0%{filter:brightness(1.014) saturate(1.018) drop-shadow(0 0 2.7px rgba(255,236,200,0.069)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    96.0%{filter:brightness(1.024) saturate(1.030) drop-shadow(0 0 3.2px rgba(255,236,200,0.116)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    98.0%{filter:brightness(1.046) saturate(1.057) drop-shadow(0 0 4.3px rgba(255,236,200,0.217)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
    100%{filter:brightness(1.081) saturate(1.102) drop-shadow(0 0 6.1px rgba(255,236,200,0.386)) drop-shadow(0 4px 6px rgba(120,80,60,.18))}
  }
  @media (prefers-reduced-motion:reduce){ .tier .band, .tier .band::after, .tier .num, .t5 .tooth, .t5 .tooth-sweep{animation:none} }

  /* "Hear it" speaker button */
  .say{display:inline-grid; place-items:center; vertical-align:super; width:.62em; height:.62em; margin:0 .08em 0 .06em; padding:.08em; border:0; border-radius:50%;
    background:var(--mist); color:var(--deep); cursor:pointer; line-height:1; font-size:1em; box-sizing:content-box; transition:background .15s, transform .15s}
  .say svg{width:100%; height:100%; display:block}
  .say:hover{background:#DDEEE9} .say:active{transform:scale(.92)}
  .say:focus-visible{outline:2px solid var(--teal); outline-offset:2px}
  @media (max-width:640px){ .say{width:.9em; height:.9em; vertical-align:.35em} }
  .say.playing .w1{animation:sayWave .9s ease-in-out infinite} .say.playing .w2{animation:sayWave .9s ease-in-out .15s infinite}
  @keyframes sayWave{0%,100%{opacity:.25} 50%{opacity:1}}
  .poll-btns .say-round{min-width:48px; width:48px; height:48px; padding:12px; vertical-align:middle; margin:0; border:2px solid currentColor; background:#fff; font-size:1rem; box-sizing:border-box}
  .problem .poll-btns .say-round{color:#8E3033}
  .poll-btns .say-round:hover{background:#fff4f4}
  @media (prefers-reduced-motion:reduce){ .say.playing .w1, .say.playing .w2{animation:none} }
  .nowrap{white-space:nowrap}
  /* Yelp row without pasted text: compact link card */
  .t-yelp-link{padding:0}
  .t-yelp-link a{display:flex; align-items:center; gap:12px; padding:16px 18px; text-decoration:none; color:var(--ink)}
  .t-yelp-link svg{width:28px; height:28px; flex-shrink:0; fill:#D32323}
  .t-yelp-link b{display:block}
  .t-yelp-link small{display:block; color:#B3261E; font-weight:700; font-size:.85rem; margin-top:2px}
  .t-yelp-link a:hover b{text-decoration:underline}
  .t-jump{margin:10px 0 0 !important}
  .t-jump a{font-weight:700; text-decoration:none}
  .t-cta{display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:14px 18px; margin:22px 0 6px; padding:20px; border-radius:18px; background:#fff; border:1px solid var(--line); box-shadow:0 6px 18px -14px rgba(14,99,82,.4)}
  .t-cta b{display:block; font-family:var(--serif); font-weight:500; font-size:1.3rem; color:var(--deep)}
  .t-cta span{display:block; color:var(--muted); font-size:.95rem; max-width:44ch}
  @media (max-width:640px){ .t-cta .btn{width:100%} }
  .t-src.t-yelp{display:inline-flex; align-items:center; gap:4px}
  .t-src.t-yelp svg{width:13px; height:13px; fill:#D32323}
  .t-badges{margin:14px 0 0 !important}
  .yelp-badge{display:inline-flex; align-items:center; gap:8px; padding:8px 14px; border-radius:999px; background:#fff; border:1px solid var(--line); text-decoration:none; color:var(--ink); font-size:.9rem; font-weight:700}
  .yelp-badge svg{width:18px; height:18px; fill:#D32323}
  .yelp-badge .yb-stars{color:#D32323; letter-spacing:1px}
  .yelp-badge:hover{border-color:#D32323}

  /* Testimonials: three swipe rows */
  .t-rows{display:grid; grid-template-columns:minmax(0,1fr); gap:34px}
  .t-row{min-width:0}
  .t-row-head{display:flex; align-items:flex-end; justify-content:space-between; gap:12px; margin:0 0 10px}
  .t-row-head h2{font-family:var(--serif); font-weight:500; font-size:clamp(1.4rem,4vw,1.8rem); margin:0; line-height:1.15}
  .t-row-sub{margin:2px 0 0 !important; color:var(--muted); font-size:.88rem}
  .rating-badge{display:inline-flex; align-items:center; gap:7px; margin-top:8px; padding:6px 12px; border-radius:999px; background:#fff; border:1px solid var(--line); text-decoration:none; color:var(--ink); font-size:.85rem; font-weight:700}
  .rating-badge svg{width:16px; height:16px}
  .rb-yelp svg{fill:#D32323} .rb-yelp .rb-stars{color:#D32323}
  .rb-google svg{fill:#1A56C4} .rb-google .rb-stars{color:#E0A23A}
  .rating-badge .rb-stars{letter-spacing:1px}
  .rating-badge:hover{border-color:currentColor}
  .t-track{display:flex; align-items:stretch; gap:14px; overflow-x:auto; overflow-y:hidden; scroll-snap-type:x mandatory; scrollbar-width:none; -webkit-overflow-scrolling:touch; overscroll-behavior-x:contain; padding:4px 2px 12px; outline:none}
  .t-track::-webkit-scrollbar{display:none}
  .t-track > .t-card{flex:0 0 100%; scroll-snap-align:start; scroll-snap-stop:always; display:flex; flex-direction:column}
  .t-track > .t-card blockquote{flex:1}
  @media (min-width:760px){ .t-track > .t-card{flex-basis:calc(50% - 7px)} }
  @media (max-width:640px){ .t-track{margin:0 -16px; padding:4px 16px 12px; gap:32px; scroll-padding:0 16px} .t-track > .t-card{scroll-snap-align:center} }
  .t-row .dots{margin:2px 0 4px}
  .t-row-yelp .dots button{border-color:#D32323} .t-row-yelp .dots button.seen{background:#D32323} .t-row-yelp .dots button.current{background:#9E1B1B; border-color:#9E1B1B}
  .t-row-google .dots button{border-color:#1A56C4} .t-row-google .dots button.seen{background:#1A56C4} .t-row-google .dots button.current{background:#123E8E; border-color:#123E8E}
  .t-invite{justify-content:center; gap:6px; text-align:center; padding:26px 18px}
  .t-invite b{font-family:var(--serif); font-weight:500; font-size:1.25rem; color:var(--deep)}
  .t-invite span{color:var(--muted)}
