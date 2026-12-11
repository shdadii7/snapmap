'use client';

import { useMemo, useState } from 'react';
import { Camera, MapPin, Search, SlidersHorizontal, Globe2, Instagram, ArrowUpLeft, Menu } from 'lucide-react';

const photographers = [
  { name: 'عدسة عدن', type: 'تصوير مناسبات', city: 'عدن', rating: '4.9', color: 'coral', initials: 'ع' },
  { name: 'محمد المصوّر', type: 'تصوير سينمائي', city: 'صنعاء', rating: '4.8', color: 'blue', initials: 'م' },
  { name: 'استوديو ضوء', type: 'منتجات وبورتريه', city: 'تعز', rating: '4.7', color: 'gold', initials: 'ض' },
];

export default function Home() {
  const [query, setQuery] = useState('');
  const [city, setCity] = useState('الكل');
  const [lang, setLang] = useState('AR');
  const filtered = useMemo(() => photographers.filter(p =>
    (city === 'الكل' || p.city === city) &&
    (p.name + p.type + p.city).includes(query)
  ), [query, city]);
  const english = lang === 'EN';
  return (
    <main className="shell" dir={english ? 'ltr' : 'rtl'}>
      <nav className="nav">
        <a className="brand" href="#"><span className="brand-mark"><Camera size={20}/></span> SNAP<span>MAP</span></a>
        <div className="nav-links"><a href="#discover">{english ? 'Discover' : 'اكتشف'}</a><a href="#map">{english ? 'Map' : 'الخريطة'}</a><a href="#join">{english ? 'Join us' : 'انضم إلينا'}</a></div>
        <button className="lang" onClick={() => setLang(english ? 'AR' : 'EN')}><Globe2 size={16}/>{lang}</button>
        <button className="login">{english ? 'Sign in' : 'تسجيل الدخول'}</button>
        <button className="mobile-menu" aria-label="القائمة"><Menu/></button>
      </nav>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span/> {english ? 'THE CREATIVE MAP OF YEMEN' : 'الخريطة الإبداعية لليمن'}</div>
          <h1>{english ? <>Find your<br/><em>perfect frame.</em></> : <>كل لقطة لها<br/><em>مكان وحكاية.</em></>}</h1>
          <p>{english ? 'Discover talented photographers and inspiring photography spots around you.' : 'اكتشف المصورين المبدعين وأجمل مواقع التصوير من حولك، وابدأ حكايتك بصورة.'}</p>
          <div className="searchbar"><Search size={19}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={english ? 'Photographer, specialty, or city...' : 'ابحث عن مصور أو تخصص أو مدينة...'} /><button onClick={()=>document.getElementById('discover').scrollIntoView({behavior:'smooth'})}>{english ? 'Explore' : 'استكشف'}</button></div>
          <div className="hero-meta"><span><MapPin size={15}/> {english ? 'Starting in Yemen' : 'نبدأ من اليمن'}</span><span>•</span><span>{english ? 'Expanding worldwide' : 'ونتوسع إلى العالم'}</span></div>
        </div>
        <div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="lens"><div className="lens-inner"><Camera size={58}/></div></div><div className="floating-tag tag-top"><MapPin size={15}/> ADEN, YEMEN</div><div className="floating-tag tag-bottom"><span className="live-dot"/> {english ? 'CREATIVITY NEAR YOU' : 'الإبداع بالقرب منك'}</div><div className="art-caption">01 / 26</div></div>
      </section>

      <section className="stats"><div><strong>01</strong><span>{english ? 'Starting country' : 'بلد الانطلاق'}</span></div><div><strong>02</strong><span>{english ? 'Languages' : 'لغتان'}</span></div><div><strong>∞</strong><span>{english ? 'Creative possibilities' : 'احتمالات إبداعية'}</span></div></section>

      <section className="discover" id="discover">
        <div className="section-head"><div><div className="eyebrow"><span/>{english ? 'MEET THE CREATORS' : 'اكتشف المبدعين'}</div><h2>{english ? 'Photographers to know.' : 'مصورون يستحقون الاكتشاف.'}</h2></div><button className="filter"><SlidersHorizontal size={16}/>{english ? 'Filters' : 'تصفية'}</button></div>
        <div className="city-pills">{['الكل','عدن','صنعاء','تعز'].map(c=><button key={c} className={city===c?'active':''} onClick={()=>setCity(c)}>{english && c==='الكل'?'All':c}</button>)}</div>
        <div className="cards">{filtered.map((p,i)=><article className="person-card" key={p.name}><div className={'portrait '+p.color}><span>{p.initials}</span><small>SNAPMAP / 0{i+1}</small></div><div className="person-info"><div><h3>{p.name}</h3><p>{p.type}</p></div><span className="rating">★ {p.rating}</span></div><div className="person-foot"><span><MapPin size={14}/>{p.city}</span><a href="#join" aria-label="عرض الملف"><ArrowUpLeft size={18}/></a></div></article>)}</div>
        {filtered.length===0 && <p className="empty">لا توجد نتائج مطابقة. جرّب مدينة أو كلمة أخرى.</p>}
      </section>

      <section className="map-section" id="map"><div><div className="eyebrow"><span/>{english ? 'EXPLORE THE MAP' : 'استكشف الخريطة'}</div><h2>{english ? 'Your next frame is closer than you think.' : 'موقعك القادم أقرب مما تتخيل.'}</h2><p>{english ? 'A preview of the SnapMap experience. Real maps and verified locations will be connected in the next stage.' : 'هذه معاينة لتجربة SnapMap. سنربط الخرائط الحقيقية والمواقع الموثوقة في المرحلة التالية.'}</p></div><div className="map-preview"><div className="map-grid"/><div className="map-label label-a"><MapPin size={16}/> عدن</div><div className="map-label label-b"><MapPin size={16}/> صنعاء</div><div className="map-label label-c"><MapPin size={16}/> تعز</div><div className="map-center"><Camera size={23}/></div><span className="map-note">YEMEN · 15°N 48°E</span></div></section>

      <footer id="join"><a className="brand" href="#"><span className="brand-mark"><Camera size={20}/></span> SNAP<span>MAP</span></a><p>{english ? 'A place for every photographer and every story.' : 'مساحة تجمع المصورين، وتقرّب الحكايات.'}</p><span>© 2026 SNAPMAP · YEMEN FIRST</span></footer>
    </main>
  );
}
