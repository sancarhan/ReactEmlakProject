import {useState,useEffect} from 'react';
import {api,setAuthLostHandler} from './api.js';
const fmt=n=>Number(n).toLocaleString('tr-TR');
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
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
const ag=l.agentInfo;const loan=l.price*(1-down/100),i=rate/100,n=yrs*12,pmt=i>0?loan*i/(1-Math.pow(1+i,-n)):loan/n;
const send=async()=>{if(!f.name.trim()||!f.phone.trim())return c.toast('Ad ve telefon gerekli');const ok=await c.addInq({...f,listing:l.id,email:c.me?c.me.email:''});if(ok){setF({...f,msg:''});c.toast('Talebiniz alındı')}};
return(<main className="wrap sec"><div className="crumb"><a href="#ilanlar">İlanlar</a> / {l.cat} / {l.title}</div>
<div className="sheet" style={{maxHeight:'none'}}><div className="pic" style={bg(l.hue)}><House/><span className="tag">{l.mode} · {l.type}</span>
<button className="fav" onClick={()=>c.toggleFav(l.id)}><Heart on={c.favs.includes(l.id)}/></button></div><div className="pad">
<div className="big">{fmt(l.price)} ₺{l.mode==='Kiralık'?' / ay':''}</div><h1 style={{margin:'4px 0',fontSize:28}}>{l.title}</h1><div className="loc">{l.district}, {l.city} · {l.m2} m²{l.beds>0&&' · '+l.beds+' yatak'}</div>
<div className="chips">{l.feat.map(x=><span key={x}>{x}</span>)}</div>
<div className="two">{l.mode==='Satılık'?<div className="box"><h4>Kredi hesaplayıcı</h4><div className="f"><label>Peşinat: %{down}</label><input type="range" min="10" max="80" value={down} onChange={e=>setDown(+e.target.value)}/><label>Aylık faiz: %{rate}</label><input type="range" min="0.5" max="5" step="0.1" value={rate} onChange={e=>setRate(+e.target.value)}/><label>Vade: {yrs} yıl</label><input type="range" min="1" max="20" value={yrs} onChange={e=>setYrs(+e.target.value)}/></div><div style={{marginTop:12}}>Aylık taksit</div><div className="big">{fmt(Math.round(pmt))} ₺</div></div>
:<div className="box"><h4>Kiralama bilgisi</h4><p className="loc">Depozito genellikle 1–2 aylık kira bedelidir.</p><div className="big">{fmt(l.price*12)} ₺ / yıl</div></div>}
<div className="box"><h4>Danışman: {ag?ag.name:'—'}</h4>{ag&&<p className="loc" style={{margin:'0 0 10px'}}>{ag.phone}</p>}<div className="f"><input placeholder="Ad Soyad" value={f.name} onChange={e=>setF({...f,name:e.target.value})}/><input placeholder="Telefon" value={f.phone} onChange={e=>setF({...f,phone:e.target.value})}/><textarea rows="2" placeholder="Mesajınız" value={f.msg} onChange={e=>setF({...f,msg:e.target.value})}/><button className="btn" onClick={send}>Bilgi talep et</button></div></div></div></div></div></main>)}

function Agents({c}){const ags=c.agents;return(<main className="wrap sec"><h1>Danışmanlarımız</h1><div className="ppl">{ags.map(a=><div className="box" key={a.id}><Avatar u={a}/><h3 style={{margin:'10px 0 2px'}}>{a.name}</h3><div className="loc">{a.phone}</div><p>{a.bio}</p><b>{a.listing_count} aktif ilan</b></div>)}</div></main>)}
const About=()=><main className="wrap sec narrow" style={{maxWidth:720}}><h1>Hakkımızda</h1><p className="sub">Kökler Emlak, güvenilir ve şeffaf gayrimenkul deneyimi sunmak için kuruldu.</p><div className="kpi"><div><b>12+</b>yıllık deneyim</div><div><b>850</b>mutlu müşteri</div><div><b>4</b>şehirde ofis</div></div><p>Konut, arsa ve ticari mülk alım, satım ve kiralama süreçlerinde yanınızdayız. Her ilan danışmanlarımızca doğrulanır; kredi ve vergi süreçlerinde rehberlik sağlarız.</p></main>;
function Blog(){const [o,setO]=useState(0);return(<main className="wrap sec" style={{maxWidth:760}}><h1>Blog</h1>{POSTS.map(p=><div className="box" key={p.id} style={{marginBottom:14,background:'var(--surface)',cursor:'pointer'}} onClick={()=>setO(o===p.id?0:p.id)}><small className="loc">{p.d}</small><h3 style={{margin:'4px 0'}}>{p.t}</h3>{o===p.id?<p>{p.x}</p>:<span style={{color:'var(--brand)',fontWeight:600}}>Oku →</span>}</div>)}</main>)}
function Contact({c}){const [f,setF]=useState({name:'',phone:'',msg:''});return(<main className="wrap sec narrow"><h1>İletişim</h1><p className="loc">Atatürk Cad. No:12, Manisa · 0236 000 00 00 · info@kokleremlak.example</p><div className="box f"><input placeholder="Ad Soyad" value={f.name} onChange={e=>setF({...f,name:e.target.value})}/><input placeholder="Telefon" value={f.phone} onChange={e=>setF({...f,phone:e.target.value})}/><textarea rows="4" placeholder="Mesajınız" value={f.msg} onChange={e=>setF({...f,msg:e.target.value})}/><button className="btn" onClick={async()=>{if(!f.name||!f.phone||!f.msg)return c.toast('Ad, telefon ve mesaj gerekli');const ok=await c.addInq({...f,listing:null,email:c.me?c.me.email:''});if(ok){setF({name:'',phone:'',msg:''});c.toast('Mesajınız iletildi')}}}>Gönder</button></div></main>)}

function Auth({c,reg}){const [f,setF]=useState({name:'',email:'',pw:'',role:'user'}),[err,setErr]=useState('');
const set=k=>e=>setF({...f,[k]:e.target.value});
const submit=async()=>{setErr('');const e=await (reg?c.register(f):c.login(f.email,f.pw));if(e)setErr(e)};
return(<main className="wrap sec narrow"><h1>{reg?'Kayıt Ol':'Giriş Yap'}</h1><div className="box f">{reg&&<input placeholder="Ad Soyad" value={f.name} onChange={set('name')}/>}<input placeholder="E-posta" value={f.email} onChange={set('email')}/><input type="password" placeholder="Şifre" value={f.pw} onChange={set('pw')}/>
{reg&&<select value={f.role} onChange={set('role')}><option value="user">Kullanıcı</option><option value="agent">Danışman</option></select>}{err&&<div className="err">{err}</div>}<button className="btn" onClick={submit}>{reg?'Hesap oluştur':'Giriş yap'}</button>
{!reg&&<div className="loc">Demo hesaplar (şifre Demo1234!):<div className="chips">{[['kullanici@demo.com','Kullanıcı'],['danisman@demo.com','Danışman'],['admin@demo.com','Admin']].map(([e,n])=><span key={e} style={{cursor:'pointer'}} onClick={()=>setF({...f,email:e,pw:'Demo1234!'})}>{n}</span>)}</div></div>}</div></main>)}

function Guard({c,role,children}){if(!c.me||c.me.role!==role)return <main className="wrap sec narrow"><h2>Bu sayfaya erişim için uygun hesapla giriş yapın.</h2><a className="btn" style={{textDecoration:'none'}} href="#giris">Giriş Yap</a></main>;return children}
const Kpi=({items})=><div className="kpi">{items.map(([a,b])=><div key={a}><b>{b}</b>{a}</div>)}</div>;
const lt=(c,id)=>{const l=c.L.find(x=>x.id===id);return l?<a href={'#ilan-'+id}>{l.title}</a>:'Genel'};

function UserPanel({c}){const m=c.me;const favL=c.L.filter(l=>c.favs.includes(l.id));const mine=c.I;
return(<main className="wrap sec"><h1>Kullanıcı Paneli</h1><p className="loc">{m.name} · {m.email}</p><Kpi items={[['Favori',favL.length],['Taleplerim',mine.length]]}/>
<h2>Favorilerim</h2><div className="grid" style={{paddingBottom:10}}>{favL.length?favL.map(l=><Card key={l.id} l={l} c={c}/>):<div className="empty">Henüz favori yok.</div>}</div>
<h2>Taleplerim</h2><Table head={['İlan','Mesaj','Tarih']} rows={mine.map(i=>[lt(c,i.listing),i.msg||'—',i.at.slice(0,10)])}/></main>)}

const TYPES={Konut:['Daire','Villa','Müstakil'],Arsa:['Arsa'],İşyeri:['Dükkan','Ofis']};
function AddForm({onSave}){const [f,setF]=useState({title:'',city:'Manisa',district:'',cat:'Konut',type:'Daire',mode:'Satılık',price:'',m2:'',beds:2,baths:1});const set=k=>e=>setF({...f,[k]:e.target.value});
const setCat=e=>setF({...f,cat:e.target.value,type:TYPES[e.target.value][0]});
return(<div className="box f" style={{marginBottom:24}}><h4>Yeni ilan ekle</h4><input placeholder="Başlık" value={f.title} onChange={set('title')}/><div className="two" style={{gap:10}}><input placeholder="Şehir" value={f.city} onChange={set('city')}/><input placeholder="İlçe" value={f.district} onChange={set('district')}/></div>
<div className="two" style={{gap:10}}><select value={f.cat} onChange={setCat}>{Object.keys(TYPES).map(x=><option key={x}>{x}</option>)}</select><select value={f.type} onChange={set('type')}>{TYPES[f.cat].map(x=><option key={x}>{x}</option>)}</select></div>
<div className="two" style={{gap:10}}><select value={f.mode} onChange={set('mode')}><option>Satılık</option><option>Kiralık</option></select><input type="number" placeholder="Fiyat ₺" value={f.price} onChange={set('price')}/></div>
<div className="two" style={{gap:10}}><input type="number" placeholder="m²" value={f.m2} onChange={set('m2')}/><input type="number" placeholder="Yatak odası" value={f.beds} onChange={set('beds')}/></div>
<button className="btn" onClick={async()=>{if(!f.title||!f.price||!f.m2)return;await onSave({...f,price:+f.price,m2:+f.m2,beds:+f.beds,baths:+f.baths,feat:['Yeni ilan']});setF({...f,title:'',price:'',m2:''})}}>Kaydet</button></div>)}

function AgentPanel({c}){const m=c.me;const mine=c.L.filter(l=>l.agent===m.id);const inq=c.I;
return(<main className="wrap sec"><h1>Danışman Paneli</h1><Kpi items={[['İlanlarım',mine.length],['Gelen talep',inq.length],['Okunmamış talep',inq.filter(i=>!i.is_read).length]]}/>
<AddForm onSave={l=>c.addL(l)}/>
<h2>İlanlarım</h2><Table head={['Başlık','Tür','Fiyat','']} rows={mine.map(l=>[<a href={'#ilan-'+l.id}>{l.title}</a>,l.mode+' · '+l.cat,fmt(l.price)+' ₺',<button className="btn ghost sm" onClick={()=>c.delL(l.id)}>Sil</button>])}/>
<h2>Gelen talepler</h2><Table head={['Ad','Telefon','İlan','Mesaj','']} rows={inq.map(i=>[i.name,i.phone,lt(c,i.listing),i.msg||'—',i.is_read?'Okundu':<button className="btn ghost sm" onClick={()=>c.markRead(i.id)}>Okundu işaretle</button>])}/></main>)}

function AdminPanel({c}){return(<main className="wrap sec"><h1>Admin Paneli</h1><Kpi items={[['İlan',c.stats?c.stats.listings:c.L.length],['Kullanıcı',c.U.length],['Danışman',c.U.filter(u=>u.role==='agent').length],['Talep',c.stats?c.stats.inquiries:c.I.length]]}/>
<h2>Kullanıcılar</h2><Table head={['Ad','E-posta','Rol']} rows={c.U.map(u=>[u.name,u.email,<select value={u.role} disabled={u.role==='admin'} onChange={e=>c.setRole(u.id,e.target.value)}><option value="user">Kullanıcı</option><option value="agent">Danışman</option>{u.role==='admin'&&<option value="admin">Admin</option>}</select>])}/>
<h2>Tüm ilanlar</h2><Table head={['Başlık','Danışman','Fiyat','']} rows={c.L.map(l=>[<a href={'#ilan-'+l.id}>{l.title}</a>,l.agentInfo?l.agentInfo.name:'—',fmt(l.price)+' ₺',<button className="btn ghost sm" onClick={()=>c.delL(l.id)}>Sil</button>])}/>
<h2>Talepler</h2><Table head={['Ad','Telefon','İlan','Mesaj']} rows={c.I.map(i=>[i.name,i.phone,lt(c,i.listing),i.msg||'—'])}/></main>)}

const HOME={admin:'admin-paneli',agent:'danisman-paneli',user:'panel'};
function App(){
const [L,setL]=useState([]),[agents,setAgents]=useState([]),[U,setU]=useState([]),[I,setI]=useState([]),[stats,setStats]=useState(null);
const [favs,setFavs]=useState([]),[me,setMe]=useState(null),[ready,setReady]=useState(false);
const [theme,setTheme]=useState(()=>store.get('ke2_T','')),[msg,setMsg]=useState('');
const [route,setRoute]=useState(location.hash.slice(1));
useEffect(()=>{const f=()=>{setRoute(location.hash.slice(1));scrollTo(0,0)};addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[]);
useEffect(()=>{if(theme)document.documentElement.setAttribute('data-theme',theme);store.set('ke2_T',theme)},[theme]);
const toast=t=>{setMsg(t);setTimeout(()=>setMsg(''),2600)};
const fail=e=>toast(e.message||'Bir hata oluştu');
const clearPrivate=()=>{setFavs([]);setI([]);setU([]);setStats(null)};
const loadPrivate=async u=>{try{setFavs(await api.favorites());setI(await api.inquiries());if(u.role==='admin'){setU(await api.adminUsers());setStats(await api.stats())}}catch(e){fail(e)}};
const loadPublic=async()=>{try{const [l,a]=await Promise.all([api.listings(),api.agents()]);setL(l);setAgents(a)}catch(e){fail(e)}};
const enter=async u=>{setMe(u);await loadPrivate(u);await loadPublic()};
useEffect(()=>{setAuthLostHandler(()=>{setMe(null);clearPrivate()});(async()=>{if(api.hasToken()){try{const u=await api.me();setMe(u);await loadPrivate(u)}catch(e){api.logout()}}await loadPublic();setReady(true)})()},[]);
const dark=theme==='dark'||(!theme&&matchMedia('(prefers-color-scheme: dark)').matches);
const c={L,U,I,agents,stats,favs,me,route,dark,toast,toggleTheme:()=>setTheme(dark?'light':'dark'),
toggleFav:async id=>{if(!me){toast('Favori eklemek için giriş yapın');return}try{const r=await api.toggleFav(id);setFavs(f=>r.is_favorite?[...f,id]:f.filter(x=>x!==id))}catch(e){fail(e)}},
addL:async l=>{try{await api.addListing(l);setL(await api.listings());toast('İlan eklendi')}catch(e){fail(e)}},
delL:async id=>{try{await api.deleteListing(id);setL(x=>x.filter(l=>l.id!==id));toast('İlan silindi')}catch(e){fail(e)}},
addInq:async q=>{try{await api.sendInquiry(q);if(me)setI(await api.inquiries());return true}catch(e){fail(e);return false}},
markRead:async id=>{try{await api.markRead(id);setI(x=>x.map(i=>i.id===id?{...i,is_read:true}:i))}catch(e){fail(e)}},
setRole:async(id,r)=>{try{await api.setRole(id,r);setU(await api.adminUsers())}catch(e){fail(e)}},
login:async(e,p)=>{try{const u=await api.login(e.trim(),p);await enter(u);go(HOME[u.role]);return ''}catch(err){return err.status===401?'E-posta veya şifre hatalı':err.message}},
register:async f=>{if(!f.name||!f.email||f.pw.length<8)return 'Tüm alanları doldurun (şifre en az 8 karakter)';try{const u=await api.register(f);await enter(u);go(HOME[u.role]);return ''}catch(err){return err.message}},
logout:()=>{api.logout();setMe(null);clearPrivate();loadPublic();go('')}};
if(!ready)return <div className="empty" style={{padding:80}}>Yükleniyor…</div>;
let page;const r=route;
if(r==='')page=<Home c={c}/>;else if(['ilanlar',...SUB.map(s=>s[0])].includes(r))page=<Listings c={c} key={r}/>;else if(r.startsWith('ilan-'))page=<Detail id={+r.slice(5)} c={c} key={r}/>;
else if(r==='danismanlar')page=<Agents c={c}/>;else if(r==='hakkimizda')page=<About/>;else if(r==='blog')page=<Blog/>;else if(r==='iletisim')page=<Contact c={c}/>;
else if(r==='giris')page=<Auth c={c}/>;else if(r==='kayit')page=<Auth c={c} reg/>;
else if(r==='panel')page=<Guard c={c} role="user"><UserPanel c={c}/></Guard>;else if(r==='danisman-paneli')page=<Guard c={c} role="agent"><AgentPanel c={c}/></Guard>;else if(r==='admin-paneli')page=<Guard c={c} role="admin"><AdminPanel c={c}/></Guard>;
else page=<main className="wrap sec"><h2>Sayfa bulunamadı</h2><a href="#">Ana sayfaya dön</a></main>;
return(<><Nav c={c}/>{page}<footer><div className="wrap">© Kökler Emlak</div></footer>{msg&&<div className="toast">{msg}</div>}</>)}
export default App;
