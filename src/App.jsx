import {useState,useEffect} from 'react';
const fmt=n=>Number(n).toLocaleString('tr-TR');
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const L0=[
{id:1,title:'Deniz Manzaralı Lüks Daire',city:'İzmir',district:'Karşıyaka',cat:'Konut',type:'Daire',mode:'Satılık',price:6850000,beds:3,baths:2,m2:145,hue:178,agent:2,feat:['Deniz manzarası','Otopark','Güvenlik']},
{id:2,title:'Bahçeli Müstakil Ev',city:'Manisa',district:'Yunusemre',cat:'Konut',type:'Müstakil',mode:'Satılık',price:4200000,beds:4,baths:2,m2:210,hue:150,agent:2,feat:['Bahçe','Şömine','Garaj']},
{id:3,title:'Merkezi Konumda 2+1',city:'Manisa',district:'Şehzadeler',cat:'Konut',type:'Daire',mode:'Kiralık',price:18000,beds:2,baths:1,m2:95,hue:200,agent:3,feat:['Eşyalı','Asansör']},
{id:4,title:'Boğaz Hattı Rezidans',city:'İstanbul',district:'Beşiktaş',cat:'Konut',type:'Daire',mode:'Satılık',price:21500000,beds:3,baths:3,m2:180,hue:215,agent:3,feat:['Havuz','Spor salonu','Concierge']},
{id:5,title:'Havuzlu Modern Villa',city:'Antalya',district:'Kaş',cat:'Konut',type:'Villa',mode:'Satılık',price:14900000,beds:5,baths:4,m2:320,hue:35,agent:2,feat:['Özel havuz','Akıllı ev']},
{id:6,title:'Yatırımlık İmarlı Arsa',city:'Manisa',district:'Turgutlu',cat:'Arsa',type:'Arsa',mode:'Satılık',price:2350000,beds:0,baths:0,m2:600,hue:95,agent:3,feat:['İmarlı','Yola cephe','Tapulu']},
{id:7,title:'Cadde Üstü Dükkan',city:'Ankara',district:'Çankaya',cat:'İşyeri',type:'Dükkan',mode:'Kiralık',price:85000,beds:0,baths:1,m2:120,hue:260,agent:3,feat:['Yüksek tavan','Vitrin']},
{id:8,title:'Plaza Katı Ofis',city:'İstanbul',district:'Levent',cat:'İşyeri',type:'Ofis',mode:'Satılık',price:12400000,beds:0,baths:2,m2:260,hue:300,agent:2,feat:['Otopark','Toplantı salonu']},
{id:9,title:'Taş Ev, Tarihi Doku',city:'İzmir',district:'Urla',cat:'Konut',type:'Müstakil',mode:'Satılık',price:9700000,beds:3,baths:2,m2:175,hue:20,agent:2,feat:['Taş mimari','Avlu']},
{id:10,title:'Organize Sanayi Arsası',city:'Manisa',district:'Saruhanlı',cat:'Arsa',type:'Arsa',mode:'Kiralık',price:45000,beds:0,baths:0,m2:2400,hue:60,agent:3,feat:['Sanayi imarlı','Elektrik']}];
const U0=[
{id:1,name:'Yönetici',email:'admin@demo.com',pw:'1234',role:'admin'},
{id:2,name:'Elif Kaya',email:'danisman@demo.com',pw:'1234',role:'agent',phone:'0555 111 22 33',bio:'12 yıllık deneyim, İzmir ve Manisa konut uzmanı.'},
{id:3,name:'Murat Demir',email:'murat@demo.com',pw:'1234',role:'agent',phone:'0555 444 55 66',bio:'Arsa ve ticari gayrimenkul danışmanı.'},
{id:4,name:'Ayşe Yılmaz',email:'kullanici@demo.com',pw:'1234',role:'user'}];
const POSTS=[
{id:1,t:'İlk evini alacaklar için 5 kontrol maddesi',d:'12 Kas 2026',x:'Tapu durumu, iskan belgesi, aidat, deprem yönetmeliğine uygunluk ve ulaşım. Bu beş başlığı kontrol etmeden teklif vermeyin; küçük bir ön araştırma büyük masrafları önler.'},
{id:2,t:'Kira artış oranı nasıl hesaplanır?',d:'3 Kas 2026',x:'Yıllık artış, yasal sınırlar içinde kalarak sözleşmedeki hükme göre belirlenir. Sözleşmenizi imzalamadan önce artış maddesini mutlaka okuyun.'},
{id:3,t:'Arsa yatırımında imar durumu neden her şeydir?',d:'20 Eki 2026',x:'İmar planı değeri belirler. Yatırım yapmadan önce belediyeden güncel imar durumu belgesi alın ve çevresel gelişim planlarını inceleyin.'}];
const NAV=[['','Ana Sayfa'],['ilanlar','İlanlar'],['danismanlar','Danışmanlarımız'],['hakkimizda','Hakkımızda'],['blog','Blog'],['iletisim','İletişim']];
const SUB=[['satilik','Satılık'],['kiralik','Kiralık'],['konut','Konut'],['arsa','Arsa'],['isyeri','İşyeri']];
const bg=h=>({background:`linear-gradient(140deg,hsl(${h} 55% 38%),hsl(${(h+40)%360} 60% 24%))`});
const go=h=>{location.hash=h};
const House=()=><svg viewBox="0 0 200 90" fill="none"><path d="M10 90V50l40-24 40 24v40M90 90V36l45-26 55 30v50" stroke="#fff" strokeOpacity=".55" strokeWidth="2.5"/><rect x="40" y="62" width="14" height="28" fill="#fff" fillOpacity=".35"/><rect x="120" y="44" width="16" height="16" fill="#fff" fillOpacity=".35"/><rect x="150" y="44" width="16" height="16" fill="#fff" fillOpacity=".35"/></svg>;
const Heart=({on})=><svg width="18" height="18" viewBox="0 0 24 24" fill={on?'#e11d48':'none'} stroke={on?'#e11d48':'currentColor'} strokeWidth="2"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z"/></svg>;
const Avatar=({u})=><div className="av" style={bg((u.id*70)%360)}>{u.name[0]}</div>;
const Table=({head,rows})=><div className="tbl"><table><thead><tr>{head.map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>{rows.length?rows.map((r,i)=><tr key={i}>{r.map((c,j)=><td key={j}>{c}</td>)}</tr>):<tr><td colSpan={head.length}>Kayıt yok</td></tr>}</tbody></table></div>;

function Card({l,c}){const fav=c.favs.includes(l.id);return(
<div className="card" onClick={()=>go('ilan-'+l.id)}><div className="pic" style={bg(l.hue)}><House/><span className={'tag '+(l.mode==='Kiralık'?'k':'')}>{l.mode} · {l.cat}</span>
<button className="fav" aria-label="Favori" onClick={e=>{e.stopPropagation();c.toggleFav(l.id)}}><Heart on={fav}/></button></div>
<div className="body"><div className="price">{fmt(l.price)} ₺{l.mode==='Kiralık'?' / ay':''}</div><h3>{l.title}</h3><div className="loc">{l.district}, {l.city}</div>
<div className="meta"><span>{l.m2} m²</span>{l.beds>0&&<span>{l.beds} yatak</span>}<span>{l.type}</span></div></div></div>)}

function Nav({c}){const [o,setO]=useState(false);const h=c.route;const u=c.me;
const panel=u&&({admin:['admin-paneli','Admin Paneli'],agent:['danisman-paneli','Danışman Paneli'],user:['panel','Kullanıcı Paneli']})[u.role];
return(<header><div className="wrap nav"><a href="#" className="logo" style={{textDecoration:'none',color:'inherit'}}><i><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4"><path d="M3 11l9-7 9 7v9H3z"/></svg></i>Kökler Emlak</a>
<nav className={'links '+(o?'open':'')} onClick={()=>setO(false)}>
{NAV.map(([k,n])=>k==='ilanlar'?<div className="dd" key={k}><span onClick={()=>go('ilanlar')}>{n} ▾</span><div className="m">{SUB.map(([a,b])=><a key={a} href={'#'+a} className={h===a?'on':''}>{b}</a>)}</div></div>:<a key={k} href={'#'+k} className={h===k?'on':''}>{n}</a>)}</nav>
<div style={{display:'flex',gap:6,alignItems:'center'}}>
<button className="btn ghost sm" onClick={c.toggleTheme}>{c.dark?'Açık':'Koyu'}</button>
{u?<><a className="btn sm" style={{textDecoration:'none'}} href={'#'+panel[0]}>{panel[1]}</a><button className="btn ghost sm" onClick={c.logout}>Çıkış</button></>:<><a className="btn ghost sm" style={{textDecoration:'none'}} href="#giris">Giriş Yap</a><a className="btn sm" style={{textDecoration:'none'}} href="#kayit">Kayıt Ol</a></>}
<button className="btn ghost sm burger" onClick={()=>setO(!o)}>Menü</button></div></div></header>)}

function Home({c}){const feat=c.L.slice(0,6);return(<>
<section className="hero"><div className="wrap"><h1>Hayalinizdeki mülkü <span>kolayca</span> bulun.</h1><p className="sub">Konut, arsa ve işyeri ilanları; uzman danışmanlar, kredi hesaplama ve tek tıkla bilgi talebi.</p>
<div className="cats">{SUB.map(([a,b])=><a key={a} href={'#'+a}>{b}<small>{c.L.filter(l=>[l.mode,l.cat].includes(b)).length} ilan</small></a>)}</div></div></section>
<main className="wrap"><div className="bar"><h2>Öne çıkan ilanlar</h2><a className="btn ghost sm" style={{textDecoration:'none'}} href="#ilanlar">Tümünü gör</a></div><div className="grid">{feat.map(l=><Card key={l.id} l={l} c={c}/>)}</div></main></>)}

function Listings({c}){const r=c.route;const [q,setQ]=useState({city:'',max:''}),[sort,setSort]=useState('new');
const base=l=>r==='satilik'?l.mode==='Satılık':r==='kiralik'?l.mode==='Kiralık':r==='konut'?l.cat==='Konut':r==='arsa'?l.cat==='Arsa':r==='isyeri'?l.cat==='İşyeri':true;
const cities=[...new Set(c.L.map(x=>x.city))];
let list=c.L.filter(l=>base(l)&&(!q.city||l.city===q.city)&&(!q.max||l.price<=+q.max));
if(sort==='lo')list=[...list].sort((a,b)=>a.price-b.price);if(sort==='hi')list=[...list].sort((a,b)=>b.price-a.price);
return(<main className="wrap sec"><h1 style={{margin:'0 0 14px'}}>İlanlar{r!=='ilanlar'&&' · '+SUB.find(s=>s[0]===r)[1]}</h1>
<div className="tabs" style={{flexWrap:'wrap'}}><button className={r==='ilanlar'?'on':''} onClick={()=>go('ilanlar')}>Tümü</button>{SUB.map(([a,b])=><button key={a} className={r===a?'on':''} onClick={()=>go(a)}>{b}</button>)}</div>
<div className="search"><div><label>Şehir</label><select value={q.city} onChange={e=>setQ({...q,city:e.target.value})}><option value="">Tümü</option>{cities.map(x=><option key={x}>{x}</option>)}</select></div>
<div><label>Maks. fiyat (₺)</label><input type="number" value={q.max} onChange={e=>setQ({...q,max:e.target.value})}/></div>
<div><label>Sırala</label><select value={sort} onChange={e=>setSort(e.target.value)}><option value="new">En yeni</option><option value="lo">Fiyat: artan</option><option value="hi">Fiyat: azalan</option></select></div></div>
<div className="bar"><h2>{list.length} ilan</h2></div><div className="grid">{list.length?list.map(l=><Card key={l.id} l={l} c={c}/>):<div className="empty">Bu kriterlere uygun ilan yok.</div>}</div></main>)}

function Detail({id,c}){const l=c.L.find(x=>x.id===id);const [down,setDown]=useState(30),[rate,setRate]=useState(3.1),[yrs,setYrs]=useState(10);
const [f,setF]=useState({name:c.me?c.me.name:'',phone:'',msg:''});
if(!l)return <main className="wrap sec"><h2>İlan bulunamadı</h2><a href="#ilanlar">İlanlara dön</a></main>;
const ag=c.U.find(u=>u.id===l.agent);const loan=l.price*(1-down/100),i=rate/100,n=yrs*12,pmt=i>0?loan*i/(1-Math.pow(1+i,-n)):loan/n;
const send=()=>{if(!f.name.trim()||!f.phone.trim())return c.toast('Ad ve telefon gerekli');c.addInq({...f,listing:l.id,agent:l.agent,email:c.me?c.me.email:''});setF({...f,msg:''});c.toast('Talebiniz alındı')};
return(<main className="wrap sec"><div className="crumb"><a href="#ilanlar">İlanlar</a> / {l.cat} / {l.title}</div>
<div className="sheet" style={{maxHeight:'none'}}><div className="pic" style={bg(l.hue)}><House/><span className="tag">{l.mode} · {l.type}</span>
<button className="fav" onClick={()=>c.toggleFav(l.id)}><Heart on={c.favs.includes(l.id)}/></button></div><div className="pad">
<div className="big">{fmt(l.price)} ₺{l.mode==='Kiralık'?' / ay':''}</div><h1 style={{margin:'4px 0',fontSize:28}}>{l.title}</h1><div className="loc">{l.district}, {l.city} · {l.m2} m²{l.beds>0&&' · '+l.beds+' yatak'}</div>
<div className="chips">{l.feat.map(x=><span key={x}>{x}</span>)}</div>
<div className="two">{l.mode==='Satılık'?<div className="box"><h4>Kredi hesaplayıcı</h4><div className="f"><label>Peşinat: %{down}</label><input type="range" min="10" max="80" value={down} onChange={e=>setDown(+e.target.value)}/><label>Aylık faiz: %{rate}</label><input type="range" min="0.5" max="5" step="0.1" value={rate} onChange={e=>setRate(+e.target.value)}/><label>Vade: {yrs} yıl</label><input type="range" min="1" max="20" value={yrs} onChange={e=>setYrs(+e.target.value)}/></div><div style={{marginTop:12}}>Aylık taksit</div><div className="big">{fmt(Math.round(pmt))} ₺</div></div>
:<div className="box"><h4>Kiralama bilgisi</h4><p className="loc">Depozito genellikle 1–2 aylık kira bedelidir.</p><div className="big">{fmt(l.price*12)} ₺ / yıl</div></div>}
<div className="box"><h4>Danışman: {ag?ag.name:'—'}</h4>{ag&&<p className="loc" style={{margin:'0 0 10px'}}>{ag.phone}</p>}<div className="f"><input placeholder="Ad Soyad" value={f.name} onChange={e=>setF({...f,name:e.target.value})}/><input placeholder="Telefon" value={f.phone} onChange={e=>setF({...f,phone:e.target.value})}/><textarea rows="2" placeholder="Mesajınız" value={f.msg} onChange={e=>setF({...f,msg:e.target.value})}/><button className="btn" onClick={send}>Bilgi talep et</button></div></div></div></div></div></main>)}

function Agents({c}){const ags=c.U.filter(u=>u.role==='agent');return(<main className="wrap sec"><h1>Danışmanlarımız</h1><div className="ppl">{ags.map(a=><div className="box" key={a.id}><Avatar u={a}/><h3 style={{margin:'10px 0 2px'}}>{a.name}</h3><div className="loc">{a.phone}</div><p>{a.bio}</p><b>{c.L.filter(l=>l.agent===a.id).length} aktif ilan</b></div>)}</div></main>)}
const About=()=><main className="wrap sec narrow" style={{maxWidth:720}}><h1>Hakkımızda</h1><p className="sub">Kökler Emlak, güvenilir ve şeffaf gayrimenkul deneyimi sunmak için kuruldu.</p><div className="kpi"><div><b>12+</b>yıllık deneyim</div><div><b>850</b>mutlu müşteri</div><div><b>4</b>şehirde ofis</div></div><p>Konut, arsa ve ticari mülk alım, satım ve kiralama süreçlerinde yanınızdayız. Her ilan danışmanlarımızca doğrulanır; kredi ve vergi süreçlerinde rehberlik sağlarız.</p></main>;
function Blog(){const [o,setO]=useState(0);return(<main className="wrap sec" style={{maxWidth:760}}><h1>Blog</h1>{POSTS.map(p=><div className="box" key={p.id} style={{marginBottom:14,background:'var(--surface)',cursor:'pointer'}} onClick={()=>setO(o===p.id?0:p.id)}><small className="loc">{p.d}</small><h3 style={{margin:'4px 0'}}>{p.t}</h3>{o===p.id?<p>{p.x}</p>:<span style={{color:'var(--brand)',fontWeight:600}}>Oku →</span>}</div>)}</main>)}
function Contact({c}){const [f,setF]=useState({name:'',phone:'',msg:''});return(<main className="wrap sec narrow"><h1>İletişim</h1><p className="loc">Atatürk Cad. No:12, Manisa · 0236 000 00 00 · info@kokleremlak.example</p><div className="box f"><input placeholder="Ad Soyad" value={f.name} onChange={e=>setF({...f,name:e.target.value})}/><input placeholder="Telefon" value={f.phone} onChange={e=>setF({...f,phone:e.target.value})}/><textarea rows="4" placeholder="Mesajınız" value={f.msg} onChange={e=>setF({...f,msg:e.target.value})}/><button className="btn" onClick={()=>{if(!f.name||!f.msg)return c.toast('Ad ve mesaj gerekli');c.addInq({...f,listing:null,agent:null,email:c.me?c.me.email:''});setF({name:'',phone:'',msg:''});c.toast('Mesajınız iletildi')}}>Gönder</button></div></main>)}

function Auth({c,reg}){const [f,setF]=useState({name:'',email:'',pw:'',role:'user'}),[err,setErr]=useState('');
const set=k=>e=>setF({...f,[k]:e.target.value});
const submit=()=>{const e=reg?c.register(f):c.login(f.email,f.pw);if(e)setErr(e)};
return(<main className="wrap sec narrow"><h1>{reg?'Kayıt Ol':'Giriş Yap'}</h1><div className="box f">{reg&&<input placeholder="Ad Soyad" value={f.name} onChange={set('name')}/>}<input placeholder="E-posta" value={f.email} onChange={set('email')}/><input type="password" placeholder="Şifre" value={f.pw} onChange={set('pw')}/>
{reg&&<select value={f.role} onChange={set('role')}><option value="user">Kullanıcı</option><option value="agent">Danışman</option></select>}{err&&<div className="err">{err}</div>}<button className="btn" onClick={submit}>{reg?'Hesap oluştur':'Giriş yap'}</button>
{!reg&&<div className="loc">Demo hesaplar (şifre 1234):<div className="chips">{[['kullanici@demo.com','Kullanıcı'],['danisman@demo.com','Danışman'],['admin@demo.com','Admin']].map(([e,n])=><span key={e} style={{cursor:'pointer'}} onClick={()=>setF({...f,email:e,pw:'1234'})}>{n}</span>)}</div></div>}</div></main>)}

function Guard({c,role,children}){if(!c.me||c.me.role!==role)return <main className="wrap sec narrow"><h2>Bu sayfaya erişim için uygun hesapla giriş yapın.</h2><a className="btn" style={{textDecoration:'none'}} href="#giris">Giriş Yap</a></main>;return children}
const Kpi=({items})=><div className="kpi">{items.map(([a,b])=><div key={a}><b>{b}</b>{a}</div>)}</div>;
const lt=(c,id)=>{const l=c.L.find(x=>x.id===id);return l?<a href={'#ilan-'+id}>{l.title}</a>:'Genel'};

function UserPanel({c}){const m=c.me;const favL=c.L.filter(l=>c.favs.includes(l.id));const mine=c.I.filter(i=>i.email===m.email);
return(<main className="wrap sec"><h1>Kullanıcı Paneli</h1><p className="loc">{m.name} · {m.email}</p><Kpi items={[['Favori',favL.length],['Taleplerim',mine.length]]}/>
<h2>Favorilerim</h2><div className="grid" style={{paddingBottom:10}}>{favL.length?favL.map(l=><Card key={l.id} l={l} c={c}/>):<div className="empty">Henüz favori yok.</div>}</div>
<h2>Taleplerim</h2><Table head={['İlan','Mesaj','Tarih']} rows={mine.map(i=>[lt(c,i.listing),i.msg||'—',i.at.slice(0,10)])}/></main>)}

function AddForm({onSave}){const [f,setF]=useState({title:'',city:'Manisa',district:'',cat:'Konut',type:'Daire',mode:'Satılık',price:'',m2:'',beds:2});const set=k=>e=>setF({...f,[k]:e.target.value});
return(<div className="box f" style={{marginBottom:24}}><h4>Yeni ilan ekle</h4><input placeholder="Başlık" value={f.title} onChange={set('title')}/><div className="two" style={{gap:10}}><input placeholder="Şehir" value={f.city} onChange={set('city')}/><input placeholder="İlçe" value={f.district} onChange={set('district')}/></div>
<div className="two" style={{gap:10}}><select value={f.cat} onChange={set('cat')}>{['Konut','Arsa','İşyeri'].map(x=><option key={x}>{x}</option>)}</select><select value={f.mode} onChange={set('mode')}><option>Satılık</option><option>Kiralık</option></select></div>
<div className="two" style={{gap:10}}><input type="number" placeholder="Fiyat ₺" value={f.price} onChange={set('price')}/><input type="number" placeholder="m²" value={f.m2} onChange={set('m2')}/></div>
<button className="btn" onClick={()=>{if(!f.title||!f.price||!f.m2)return;onSave({...f,type:f.cat,price:+f.price,m2:+f.m2,beds:+f.beds,baths:1,hue:Math.floor(Math.random()*360),feat:['Yeni ilan']});setF({...f,title:'',price:'',m2:''})}}>Kaydet</button></div>)}

function AgentPanel({c}){const m=c.me;const mine=c.L.filter(l=>l.agent===m.id);const inq=c.I.filter(i=>i.agent===m.id);
return(<main className="wrap sec"><h1>Danışman Paneli</h1><Kpi items={[['İlanlarım',mine.length],['Gelen talep',inq.length],['Favoriye alınma',c.favs.filter(f=>mine.some(l=>l.id===f)).length]]}/>
<AddForm onSave={l=>{c.addL({...l,agent:m.id});c.toast('İlan eklendi')}}/>
<h2>İlanlarım</h2><Table head={['Başlık','Tür','Fiyat','']} rows={mine.map(l=>[<a href={'#ilan-'+l.id}>{l.title}</a>,l.mode+' · '+l.cat,fmt(l.price)+' ₺',<button className="btn ghost sm" onClick={()=>c.delL(l.id)}>Sil</button>])}/>
<h2>Gelen talepler</h2><Table head={['Ad','Telefon','İlan','Mesaj']} rows={inq.map(i=>[i.name,i.phone,lt(c,i.listing),i.msg||'—'])}/></main>)}

function AdminPanel({c}){return(<main className="wrap sec"><h1>Admin Paneli</h1><Kpi items={[['İlan',c.L.length],['Kullanıcı',c.U.length],['Danışman',c.U.filter(u=>u.role==='agent').length],['Talep',c.I.length]]}/>
<h2>Kullanıcılar</h2><Table head={['Ad','E-posta','Rol']} rows={c.U.map(u=>[u.name,u.email,<select value={u.role} disabled={u.role==='admin'} onChange={e=>c.setRole(u.id,e.target.value)}><option value="user">Kullanıcı</option><option value="agent">Danışman</option>{u.role==='admin'&&<option value="admin">Admin</option>}</select>])}/>
<h2>Tüm ilanlar</h2><Table head={['Başlık','Danışman','Fiyat','']} rows={c.L.map(l=>[<a href={'#ilan-'+l.id}>{l.title}</a>,(c.U.find(u=>u.id===l.agent)||{}).name||'—',fmt(l.price)+' ₺',<button className="btn ghost sm" onClick={()=>c.delL(l.id)}>Sil</button>])}/>
<h2>Talepler</h2><Table head={['Ad','Telefon','İlan','Mesaj']} rows={c.I.map(i=>[i.name,i.phone,lt(c,i.listing),i.msg||'—'])}/></main>)}

function App(){const [L,setL]=useState(()=>store.get('ke2_L',L0)),[U,setU]=useState(()=>store.get('ke2_U',U0)),[I,setI]=useState(()=>store.get('ke2_I',[]));
const [favs,setFavs]=useState(()=>store.get('ke2_F',[])),[sid,setSid]=useState(()=>store.get('ke2_S',null)),[theme,setTheme]=useState(()=>store.get('ke2_T','')),[msg,setMsg]=useState('');
const [route,setRoute]=useState(location.hash.slice(1));
useEffect(()=>{const f=()=>{setRoute(location.hash.slice(1));scrollTo(0,0)};addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[]);
useEffect(()=>{if(theme)document.documentElement.setAttribute('data-theme',theme);store.set('ke2_T',theme)},[theme]);
const toast=t=>{setMsg(t);setTimeout(()=>setMsg(''),2600)};
const me=U.find(u=>u.id===sid)||null;const dark=theme==='dark'||(!theme&&matchMedia('(prefers-color-scheme: dark)').matches);
// Sahte API katmanı: gerçek projede bu fonksiyonlar fetch('/api/...') çağrıları olur
const c={L,U,I,favs,me,route,dark,toast,toggleTheme:()=>setTheme(dark?'light':'dark'),
toggleFav:id=>{const n=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id];setFavs(n);store.set('ke2_F',n)},
addL:l=>{const n=[{...l,id:Date.now()},...L];setL(n);store.set('ke2_L',n)},
delL:id=>{const n=L.filter(l=>l.id!==id);setL(n);store.set('ke2_L',n)},
addInq:q=>{const n=[{...q,id:Date.now(),at:new Date().toISOString()},...I];setI(n);store.set('ke2_I',n)},
setRole:(id,r)=>{const n=U.map(u=>u.id===id?{...u,role:r}:u);setU(n);store.set('ke2_U',n)},
login:(e,p)=>{const u=U.find(x=>x.email===e.trim()&&x.pw===p);if(!u)return 'E-posta veya şifre hatalı';setSid(u.id);store.set('ke2_S',u.id);go({admin:'admin-paneli',agent:'danisman-paneli',user:'panel'}[u.role])},
register:f=>{if(!f.name||!f.email||f.pw.length<4)return 'Tüm alanları doldurun (şifre en az 4 karakter)';if(U.some(u=>u.email===f.email))return 'Bu e-posta kayıtlı';const u={id:Date.now(),name:f.name,email:f.email,pw:f.pw,role:f.role,phone:'',bio:''};const n=[...U,u];setU(n);store.set('ke2_U',n);setSid(u.id);store.set('ke2_S',u.id);go(f.role==='agent'?'danisman-paneli':'panel')},
logout:()=>{setSid(null);store.set('ke2_S',null);go('')}};
let page;const r=route;
if(r==='')page=<Home c={c}/>;else if(['ilanlar',...SUB.map(s=>s[0])].includes(r))page=<Listings c={c} key={r}/>;else if(r.startsWith('ilan-'))page=<Detail id={+r.slice(5)} c={c} key={r}/>;
else if(r==='danismanlar')page=<Agents c={c}/>;else if(r==='hakkimizda')page=<About/>;else if(r==='blog')page=<Blog/>;else if(r==='iletisim')page=<Contact c={c}/>;
else if(r==='giris')page=<Auth c={c}/>;else if(r==='kayit')page=<Auth c={c} reg/>;
else if(r==='panel')page=<Guard c={c} role="user"><UserPanel c={c}/></Guard>;else if(r==='danisman-paneli')page=<Guard c={c} role="agent"><AgentPanel c={c}/></Guard>;else if(r==='admin-paneli')page=<Guard c={c} role="admin"><AdminPanel c={c}/></Guard>;
else page=<main className="wrap sec"><h2>Sayfa bulunamadı</h2><a href="#">Ana sayfaya dön</a></main>;
return(<><Nav c={c}/>{page}<footer><div className="wrap">© Kökler Emlak · Demo: veriler tarayıcıda saklanır.</div></footer>{msg&&<div className="toast">{msg}</div>}</>)}
export default App;
