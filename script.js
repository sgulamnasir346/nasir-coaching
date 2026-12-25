// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = hamburger.querySelector('i');
    if(navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
    } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = hamburger.querySelector('i');
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    });
});

// AJAX Form submission for Formspree (Responsive email & data wise)
const form = document.getElementById('inquiryForm');
const successMsg = document.getElementById('formSuccess');

if(form) {
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        const formData = new FormData(form);
        
        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if(response.ok) {
                form.style.display = 'none';
                successMsg.style.display = 'flex';
            } else {
                alert('Oops! There was a problem submitting your form. Please call us directly at 8898495080.');
            }
        } catch(error) {
            alert('Network error. Please check your connection or WhatsApp us directly.');
        }
    });
}

// ===== Physics Lab demos =====
function css(v){return getComputedStyle(document.documentElement).getPropertyValue(v).trim()}
const LC=document.getElementById('lc'),lx=LC.getContext('2d'),CT=document.getElementById('ctls'),RD=document.getElementById('rd'),LQ=document.getElementById('lq');
const PL=['Moon','Mars','Earth','Jupiter'],GP=[1.6,3.7,9.8,24.8];
const demos={
pendulum:{q:'Does a heavier bob swing faster? Change the length and see what really matters.',
 ctl:[['L','Length',.5,3,1.5,.1,' m'],['a','Start angle',5,60,30,1,'°']],
 info:v=>{const T=2*Math.PI*Math.sqrt(v.L/9.8);return 'Period <b>'+T.toFixed(2)+' s</b> Frequency <b>'+(1/T).toFixed(2)+' Hz</b>'},
 draw:(t,v,w,h)=>{const T=2*Math.PI*Math.sqrt(v.L/9.8),th=v.a*Math.PI/180*Math.cos(2*Math.PI*t/T),sc=(h-60)/3,px=w/2,py=16,L=v.L*sc,bx=px+L*Math.sin(th),by=py+L*Math.cos(th);
  lx.strokeStyle=css('--ink');lx.lineWidth=2;lx.beginPath();lx.moveTo(px-30,py);lx.lineTo(px+30,py);lx.stroke();
  lx.lineWidth=1.5;lx.beginPath();lx.moveTo(px,py);lx.lineTo(bx,by);lx.stroke();
  lx.fillStyle=css('--blue');lx.beginPath();lx.arc(bx,by,14,0,7);lx.fill()}},
wave:{q:'What happens to the wavelength when you raise the frequency? Check that v = f × λ.',
 ctl:[['f','Frequency',1,6,2,1,' Hz'],['A','Amplitude',10,60,40,1,' px']],
 info:v=>'Wave speed <b>12 m/s</b> Wavelength <b>'+(12/v.f).toFixed(1)+' m</b> f × λ = <b>12</b>',
 draw:(t,v,w,h)=>{lx.strokeStyle=css('--line');lx.lineWidth=1;lx.beginPath();lx.moveTo(0,h/2);lx.lineTo(w,h/2);lx.stroke();
  lx.strokeStyle=css('--blue');lx.lineWidth=3;lx.beginPath();
  for(let x=0;x<=w;x+=3){const y=h/2-v.A*Math.sin(2*Math.PI*v.f*(x/w-t*.25));x?lx.lineTo(x,y):lx.moveTo(x,y)}lx.stroke()}},
gravity:{q:'Drop two balls from 20 m. Which planet makes the ball fall slowest? Why does mass not matter?',
 ctl:[['p','Planet',0,3,0,1,'']],
 info:v=>{const g=GP[v.p];return PL[v.p]+': g = <b>'+g+' m/s²</b> Fall time <b>'+Math.sqrt(40/g).toFixed(1)+' s</b> (Earth: 2.0 s)'},
 draw:(t,v,w,h)=>{const H=20,g=GP[v.p],tm=Math.sqrt(2*H/GP[0]),tt=(t*.5)%(tm+1),gy=h-24,sc=(gy-20)/H;
  const cols=[[w*.3,g,PL[v.p],css('--amber')],[w*.7,9.8,'Earth',css('--blue')]];
  lx.strokeStyle=css('--ink');lx.lineWidth=2;lx.beginPath();lx.moveTo(10,gy);lx.lineTo(w-10,gy);lx.stroke();
  lx.font='600 14px "IBM Plex Sans",sans-serif';lx.textAlign='center';
  cols.forEach(c=>{const d=Math.min(.5*c[1]*tt*tt,H);lx.fillStyle=c[3];lx.beginPath();lx.arc(c[0],gy-(H-d)*sc-12,12,0,7);lx.fill();lx.fillStyle=css('--ink');lx.fillText(c[2],c[0],h-6)})}},
ohm:{q:'Double the voltage. What happens to the current and the brightness? Now double the resistance.',
 ctl:[['V','Voltage',1,12,6,1,' V'],['R','Resistance',1,20,6,1,' Ω']],
 info:v=>{const I=v.V/v.R;return 'Current <b>'+I.toFixed(2)+' A</b> Power <b>'+(v.V*I).toFixed(1)+' W</b> V = I × R'},
 draw:(t,v,w,h)=>{const I=v.V/v.R,x1=w*.15,x2=w*.85,y1=h*.2,y2=h*.8,W=x2-x1,Hh=y2-y1,P=2*(W+Hh),b=Math.min(1,Math.sqrt(v.V*I/60));
  lx.strokeStyle=css('--ink');lx.lineWidth=2;lx.strokeRect(x1,y1,W,Hh);
  lx.fillStyle=css('--card');lx.fillRect(w/2-30,y1-11,60,22);lx.strokeRect(w/2-30,y1-11,60,22);lx.fillRect(x1-14,h/2-20,28,40);lx.strokeRect(x1-14,h/2-20,28,40);
  lx.fillStyle='rgba(255,180,0,'+(.12+.88*b)+')';lx.beginPath();lx.arc(x2,h/2,16+10*b,0,7);lx.fill();lx.stroke();
  lx.fillStyle=css('--ink');lx.font='600 13px "IBM Plex Sans",sans-serif';lx.textAlign='center';lx.fillText('R',w/2,y1-18);lx.fillText('Battery',x1,y2+22);lx.fillText('Bulb',x2,y2+22);
  const pt=s=>{if(s<W)return[x1+s,y1];s-=W;if(s<Hh)return[x2,y1+s];s-=Hh;if(s<W)return[x2-s,y2];s-=W;return[x1,y2-s]};
  lx.fillStyle=css('--blue');for(let i=0;i<18;i++){const q=pt((((i/18)+t*I*.06)%1)*P);lx.beginPath();lx.arc(q[0],q[1],3.5,0,7);lx.fill()}}},
refraction:{q:'Why does a straw look bent in water? Try water (1.3), glass (1.5) and diamond (2.4).',
 ctl:[['a','Angle of incidence',0,80,45,1,'°'],['n','Refractive index below',1,2.4,1.5,.1,'']],
 info:v=>{const r=Math.asin(Math.sin(v.a*Math.PI/180)/v.n)*180/Math.PI;return 'Refracted angle <b>'+r.toFixed(1)+'°</b> Light speed <b>'+(3/v.n).toFixed(2)+' ×10⁸ m/s</b>'},
 draw:(t,v,w,h)=>{const i=v.a*Math.PI/180,r=Math.asin(Math.sin(i)/v.n),cx=w/2,cy=h/2,L=Math.min(w,h)*.42;
  lx.fillStyle=css('--blue');lx.globalAlpha=.12;lx.fillRect(0,cy,w,h/2);lx.globalAlpha=1;
  lx.strokeStyle=css('--ink');lx.lineWidth=1.5;lx.beginPath();lx.moveTo(0,cy);lx.lineTo(w,cy);lx.stroke();
  lx.setLineDash([5,5]);lx.beginPath();lx.moveTo(cx,cy-L-10);lx.lineTo(cx,cy+L+10);lx.stroke();lx.setLineDash([]);
  lx.strokeStyle=css('--amber');lx.lineWidth=3;lx.beginPath();lx.moveTo(cx-L*Math.sin(i),cy-L*Math.cos(i));lx.lineTo(cx,cy);lx.lineTo(cx+L*Math.sin(r),cy+L*Math.cos(r));lx.stroke();
  const s=(t*.6)%2,px=s<1?cx-L*Math.sin(i)*(1-s):cx+L*Math.sin(r)*(s-1),py=s<1?cy-L*Math.cos(i)*(1-s):cy+L*Math.cos(r)*(s-1);
  lx.fillStyle=css('--ink');lx.beginPath();lx.arc(px,py,5,0,7);lx.fill();
  lx.font='600 13px "IBM Plex Sans",sans-serif';lx.textAlign='left';lx.fillText('Air  n = 1',10,cy-8);lx.fillText('Medium  n = '+v.n.toFixed(1),10,cy+20)}},
doppler:{q:'Why does an ambulance siren sound higher as it comes toward you and lower as it leaves?',
 ctl:[['s','Source speed',0,300,120,10,' m/s']],
 info:v=>'Siren 500 Hz. Ahead <b>'+(500*340/(340-v.s)).toFixed(0)+' Hz</b> Behind <b>'+(500*340/(340+v.s)).toFixed(0)+' Hz</b>',
 draw:(t,v,w,h)=>{const c=w*.2,u=v.s/340*c,Tl=Math.min(8,.75*w/Math.max(u,1)),tl=t%Tl,x0=w*.1,cy=h/2;
  lx.strokeStyle=css('--blue');lx.lineWidth=1.5;
  for(let k=0;k<=tl;k+=.25){const r=c*(tl-k);if(r<2)continue;lx.beginPath();lx.arc(x0+u*k,cy,r,0,7);lx.stroke()}
  lx.fillStyle=css('--amber');lx.beginPath();lx.arc(x0+u*tl,cy,9,0,7);lx.fill();
  lx.fillStyle=css('--ink');lx.font='600 13px "IBM Plex Sans",sans-serif';lx.textAlign='center';lx.fillText('behind: lower pitch',w*.25,h-8);lx.fillText('ahead: higher pitch',w*.75,h-8)}},
efield:{q:'Make both charges positive. What happens to the field lines between them? Now make them opposite.',
 ctl:[['a','Left charge',-3,3,2,1,''],['b','Right charge',-3,3,-2,1,'']],
 info:v=>v.a*v.b<0?'Opposite charges <b>attract</b>':v.a*v.b>0?'Like charges <b>repel</b>':'One charge is zero: a single-charge field',
 draw:(t,v,w,h)=>{const C=[[w*.3,h/2,v.a],[w*.7,h/2,v.b]];
  const E=(x,y)=>{let ex=0,ey=0;C.forEach(c=>{const dx=x-c[0],dy=y-c[1],d=Math.hypot(dx,dy)||1,k=c[2]/(d*d*d);ex+=k*dx;ey+=k*dy});return[ex,ey]};
  lx.lineWidth=1.3;
  C.forEach(c=>{if(!c[2])return;const sg=Math.sign(c[2]),n=8*Math.abs(c[2]);lx.strokeStyle=css(sg>0?'--amber':'--blue');
   for(let i=0;i<n;i++){const an=2*Math.PI*i/n+.1;let x=c[0]+12*Math.cos(an),y=c[1]+12*Math.sin(an);lx.beginPath();lx.moveTo(x,y);
    for(let j=0;j<500;j++){const e=E(x,y),m=Math.hypot(e[0],e[1])||1;x+=sg*e[0]/m*3;y+=sg*e[1]/m*3;lx.lineTo(x,y);if(x<0||x>w||y<0||y>h||C.some(q=>q[2]&&Math.hypot(x-q[0],y-q[1])<11))break}lx.stroke()}});
  C.forEach(c=>{if(!c[2])return;lx.fillStyle=css(c[2]>0?'--amber':'--blue');lx.beginPath();lx.arc(c[0],c[1],11,0,7);lx.fill();lx.fillStyle=css('--paper');lx.font='700 16px sans-serif';lx.textAlign='center';lx.fillText(c[2]>0?'+':'−',c[0],c[1]+5)})}},
quad:{q:'What do a, b and c do to the parabola? When does it cross the x-axis?',
 ctl:[['a','a',-3,3,1,.5,''],['b','b',-6,6,0,1,''],['c','c',-6,6,-4,1,'']],
 info:v=>{if(!v.a)return 'a = 0, so this is a straight line';const D=v.b*v.b-4*v.a*v.c;return 'y = '+v.a+'x² '+(v.b<0?'− ':'+ ')+Math.abs(v.b)+'x '+(v.c<0?'− ':'+ ')+Math.abs(v.c)+' Discriminant <b>'+D+'</b> '+(D>0?'2 real roots':D===0?'1 real root':'no real roots')+' Vertex x = <b>'+(-v.b/(2*v.a)).toFixed(2)+'</b>'},
 draw:(t,v,w,h)=>{const X=p=>w/2+p*w/16,Y=p=>h/2-p*h/20;lx.strokeStyle=css('--line');lx.lineWidth=1;
  for(let i=-8;i<=8;i+=2){lx.beginPath();lx.moveTo(X(i),0);lx.lineTo(X(i),h);lx.stroke()}
  for(let j=-10;j<=10;j+=2){lx.beginPath();lx.moveTo(0,Y(j));lx.lineTo(w,Y(j));lx.stroke()}
  lx.strokeStyle=css('--ink');lx.lineWidth=1.5;lx.beginPath();lx.moveTo(0,Y(0));lx.lineTo(w,Y(0));lx.moveTo(X(0),0);lx.lineTo(X(0),h);lx.stroke();
  lx.strokeStyle=css('--blue');lx.lineWidth=3;lx.beginPath();let on=false;
  for(let p=0;p<=w;p+=2){const x=(p-w/2)*16/w,y=v.a*x*x+v.b*x+v.c;if(Math.abs(y)>14){on=false;continue}on?lx.lineTo(p,Y(y)):lx.moveTo(p,Y(y));on=true}lx.stroke();
  if(v.a){const D=v.b*v.b-4*v.a*v.c;if(D>=0)[(-v.b+Math.sqrt(D))/(2*v.a),(-v.b-Math.sqrt(D))/(2*v.a)].forEach(r=>{lx.fillStyle=css('--amber');lx.beginPath();lx.arc(X(r),Y(0),6,0,7);lx.fill()})}}},
circle:{q:'At which angles are sin and cos equal? What does sin² + cos² always equal?',
 ctl:[['t','Angle',0,360,45,5,'°']],
 info:v=>{const r=v.t*Math.PI/180;return 'sin '+v.t+'° = <b>'+Math.sin(r).toFixed(2)+'</b> cos '+v.t+'° = <b>'+Math.cos(r).toFixed(2)+'</b> sin² + cos² = <b>1</b>'},
 draw:(t,v,w,h)=>{const r=v.t*Math.PI/180,cx=w*.27,cy=h/2,R=Math.min(h*.38,w*.2),gx=w*.58,gw=w*.37;
  lx.strokeStyle=css('--line');lx.lineWidth=1;lx.beginPath();lx.moveTo(cx-R-12,cy);lx.lineTo(cx+R+12,cy);lx.moveTo(cx,cy-R-12);lx.lineTo(cx,cy+R+12);lx.moveTo(gx,cy);lx.lineTo(gx+gw,cy);lx.stroke();
  lx.strokeStyle=css('--ink');lx.lineWidth=2;lx.beginPath();lx.arc(cx,cy,R,0,7);lx.stroke();
  const px=cx+R*Math.cos(r),py=cy-R*Math.sin(r);
  lx.strokeStyle=css('--blue');lx.lineWidth=3;lx.beginPath();lx.moveTo(cx,cy);lx.lineTo(px,cy);lx.stroke();
  lx.strokeStyle=css('--amber');lx.beginPath();lx.moveTo(px,cy);lx.lineTo(px,py);lx.stroke();
  lx.strokeStyle=css('--ink');lx.lineWidth=2;lx.beginPath();lx.moveTo(cx,cy);lx.lineTo(px,py);lx.stroke();
  lx.strokeStyle=css('--amber');lx.lineWidth=2.5;lx.beginPath();for(let a=0;a<=r;a+=.05){const X=gx+a/(2*Math.PI)*gw,Y=cy-R*Math.sin(a);a?lx.lineTo(X,Y):lx.moveTo(X,Y)}lx.stroke();
  const gX=gx+r/(2*Math.PI)*gw;lx.setLineDash([4,4]);lx.strokeStyle=css('--line');lx.lineWidth=1.5;lx.beginPath();lx.moveTo(px,py);lx.lineTo(gX,py);lx.stroke();lx.setLineDash([]);
  lx.fillStyle=css('--amber');lx.beginPath();lx.arc(gX,py,5,0,7);lx.fill();lx.beginPath();lx.arc(px,py,6,0,7);lx.fill()}},
gas:{q:'Heat the gas or shrink the box. What happens to the pressure? (Boyle’s and Charles’s laws)',
 ctl:[['T','Temperature',200,600,300,10,' K'],['V','Volume',2,10,6,1,' L']],
 info:v=>'1 mole of gas: P = nRT/V = <b>'+(0.0821*v.T/v.V).toFixed(2)+' atm</b>',
 draw:(t,v,w,h)=>{const bx=20,by=20,bw=(w-40)*v.V/10,bh=h-40,sp=Math.sqrt(v.T/300)*90;
  const tri=(x,L)=>{const m=((x%(2*L))+2*L)%(2*L);return m<L?m:2*L-m};
  lx.strokeStyle=css('--ink');lx.lineWidth=2.5;lx.strokeRect(bx,by,bw,bh);lx.fillStyle=css(v.T>450?'--amber':'--blue');
  for(let i=0;i<30;i++){const a=i*2.399,r1=Math.sin(i*12.9)*.5+.5,r2=Math.cos(i*7.7)*.5+.5;
   const x=bx+6+tri(r1*(bw-12)+Math.cos(a)*sp*t,bw-12),y=by+6+tri(r2*(bh-12)+Math.sin(a)*sp*t,bh-12);lx.beginPath();lx.arc(x,y,4,0,7);lx.fill()}}},
ph:{q:'Which has more H⁺ ions, lemon juice or milk? Each step on the scale is 10 times.',
 ctl:[['h','pH',0,14,7,.5,'']],
 info:v=>{const E=['Battery acid','Stomach acid','Lemon juice','Vinegar','Tomato','Black coffee','Milk','Pure water','Sea water','Baking soda','Antacid','Ammonia','Soap','Bleach','Drain cleaner'];return (v.h<7?'Acidic':v.h>7?'Basic':'Neutral')+' [H⁺] = <b>'+Math.pow(10,-v.h).toExponential(1)+' mol/L</b> Like: <b>'+E[Math.round(v.h)]+'</b>'},
 draw:(t,v,w,h)=>{const hue=p=>'hsl('+(p/14*270)+',75%,55%)',bw=w-60,by=h-60;
  for(let i=0;i<bw;i++){lx.fillStyle=hue(i/bw*14);lx.fillRect(30+i,by,2,26)}
  const mx=30+v.h/14*bw;lx.fillStyle=css('--ink');lx.beginPath();lx.moveTo(mx,by-2);lx.lineTo(mx-8,by-16);lx.lineTo(mx+8,by-16);lx.fill();
  lx.font='600 13px "Poppins",sans-serif';lx.textAlign='center';lx.fillText('0 acid',45,h-12);lx.fillText('7 neutral',w/2,h-12);lx.fillText('14 base',w-45,h-12);
  const bxx=w/2-55;lx.fillStyle=hue(v.h);lx.fillRect(bxx+3,50,104,76);lx.strokeStyle=css('--ink');lx.lineWidth=3;lx.beginPath();lx.moveTo(bxx,20);lx.lineTo(bxx,130);lx.lineTo(bxx+110,130);lx.lineTo(bxx+110,20);lx.stroke()}},
punnett:{q:'Cross two Aa parents. What fraction of offspring show the dominant trait? Try other crosses.',
 ctl:[['g1','Parent 1',0,2,1,1,''],['g2','Parent 2',0,2,1,1,'']],
 info:v=>{const A=[['a','a'],['A','a'],['A','A']];let d=0;A[v.g1].forEach(x=>A[v.g2].forEach(y=>{if(x==='A'||y==='A')d++}));return 'Dominant <b>'+d+'/4 ('+d*25+'%)</b> Recessive <b>'+(4-d)+'/4 ('+(4-d)*25+'%)</b>'},
 draw:(t,v,w,h)=>{const A=[['a','a'],['A','a'],['A','A']],p1=A[v.g1],p2=A[v.g2],cs=Math.min(w/4.5,h/3.3),x0=w/2-cs*1.5,y0=h/2-cs*1.5;
  lx.font='700 22px "Poppins",sans-serif';lx.textAlign='center';lx.textBaseline='middle';
  for(let i=0;i<2;i++){lx.fillStyle=css('--ink');lx.fillText(p1[i],x0+cs*(i+1.5),y0+cs*.5);lx.fillText(p2[i],x0+cs*.5,y0+cs*(i+1.5));
   for(let j=0;j<2;j++){const g=[p1[i],p2[j]].sort().join(''),dom=g.indexOf('A')>=0;
    lx.fillStyle=dom?'rgba(2,132,199,.22)':'rgba(245,158,11,.3)';lx.fillRect(x0+cs*(i+1),y0+cs*(j+1),cs,cs);lx.strokeStyle=css('--ink');lx.lineWidth=1.5;lx.strokeRect(x0+cs*(i+1),y0+cs*(j+1),cs,cs);
    lx.fillStyle=css('--ink');lx.fillText(g,x0+cs*(i+1.5),y0+cs*(j+1.5))}}
  lx.textBaseline='alphabetic'}},
pop:{q:'Why does growth slow down? Change the growth rate r and the carrying capacity K.',
 ctl:[['r','Growth rate r',.2,1.2,.6,.1,''],['K','Carrying capacity K',50,200,100,10,'']],
 info:v=>'Starts exponential, then levels off near K = <b>'+v.K+'</b>',
 draw:(t,v,w,h)=>{const X=x=>20+x/15*(w-40),Y=n=>h-20-Math.min(n,230)/230*(h-40),N=x=>v.K/(1+((v.K-5)/5)*Math.exp(-v.r*x));
  lx.strokeStyle=css('--ink');lx.lineWidth=1.5;lx.beginPath();lx.moveTo(20,10);lx.lineTo(20,h-20);lx.lineTo(w-10,h-20);lx.stroke();
  lx.setLineDash([6,5]);lx.strokeStyle=css('--line');lx.beginPath();lx.moveTo(20,Y(v.K));lx.lineTo(w-10,Y(v.K));lx.stroke();lx.setLineDash([]);
  lx.strokeStyle=css('--amber');lx.lineWidth=2;lx.beginPath();for(let x=0;x<=15;x+=.1){const n=5*Math.exp(v.r*x);if(n>230)break;x?lx.lineTo(X(x),Y(n)):lx.moveTo(X(x),Y(n))}lx.stroke();
  lx.strokeStyle=css('--blue');lx.lineWidth=3;lx.beginPath();for(let x=0;x<=15;x+=.1){x?lx.lineTo(X(x),Y(N(x))):lx.moveTo(X(x),Y(N(x)))}lx.stroke();
  const m=(t*.8)%15;lx.fillStyle=css('--blue');lx.beginPath();lx.arc(X(m),Y(N(m)),6,0,7);lx.fill();
  lx.fillStyle=css('--ink');lx.font='600 12px "Poppins",sans-serif';lx.textAlign='left';lx.fillText('K',24,Y(v.K)-6);lx.fillText('Logistic (blue) vs exponential (amber)',w-250,22)}},
linear:{q:'What does the slope m change? What does c change? Where does the line cross the axes?',
 ctl:[['m','Slope m',-4,4,1,.5,''],['c','Intercept c',-6,6,1,1,'']],
 info:v=>'y = '+v.m+'x '+(v.c<0?'− ':'+ ')+Math.abs(v.c)+' y-intercept <b>'+v.c+'</b> '+(v.m?'x-intercept <b>'+(-v.c/v.m).toFixed(2)+'</b>':'(horizontal line)'),
 draw:(t,v,w,h)=>{grid(w,h);const X=p=>w/2+p*w/16,Y=p=>h/2-p*h/20;lx.strokeStyle=css('--blue');lx.lineWidth=3;ln(X(-8),Y(-8*v.m+v.c),X(8),Y(8*v.m+v.c));lx.fillStyle=css('--amber');dot(X(0),Y(v.c),6)}},
pyth:{q:'Make a = 3 and b = 4. What is c? Compare the area of the big square with the two small squares.',
 ctl:[['a','Side a',1,6,3,1,''],['b','Side b',1,6,4,1,'']],
 info:v=>{const c=Math.hypot(v.a,v.b);return 'a² + b² = <b>'+(v.a*v.a+v.b*v.b)+'</b> c = <b>'+c.toFixed(2)+'</b> c² = <b>'+(c*c).toFixed(1)+'</b>'},
 draw:(t,v,w,h)=>{const s=Math.min(w,h)/19,a=v.a*s,b=v.b*s,x0=w/2-b/2,y0=h/2+a/2,A=[x0,y0-a],B=[x0+b,y0],P=[x0,y0],n=[a,-b];
  poly([P,B,A],'rgba(16,185,129,.25)');poly([P,B,[x0+b,y0+b],[x0,y0+b]],'rgba(2,132,199,.25)');poly([P,A,[x0-a,y0-a],[x0-a,y0]],'rgba(245,158,11,.3)');poly([B,A,[A[0]+n[0],A[1]+n[1]],[B[0]+n[0],B[1]+n[1]]],'rgba(124,58,237,.2)');
  lx.fillStyle=css('--ink');lx.font='700 14px "Poppins",sans-serif';lx.textAlign='center';
  lx.fillText('b² = '+v.b*v.b,x0+b/2,y0+b/2+5);lx.fillText('a² = '+v.a*v.a,x0-a/2,y0-a/2+5);lx.fillText('c² = '+(v.a*v.a+v.b*v.b),(A[0]+B[0]+n[0])/2,(A[1]+B[1]+n[1])/2+5)}},
trig:{q:'How do amplitude A and frequency B change the wave? Try the phase shift C.',
 ctl:[['A','Amplitude A',.5,3,1,.5,''],['B','Frequency B',.5,4,1,.5,''],['ph','Phase shift C',0,6,0,.5,'']],
 info:v=>'y = '+v.A+' sin('+v.B+'x + '+v.ph+') Period = <b>'+(2*Math.PI/v.B).toFixed(2)+'</b>',
 draw:(t,v,w,h)=>{grid(w,h);const Y=p=>h/2-p*h/20;lx.lineWidth=2;lx.strokeStyle=css('--line');lx.beginPath();for(let p=0;p<=w;p+=2){const x=(p-w/2)*16/w;p?lx.lineTo(p,Y(3*Math.sin(x))):lx.moveTo(p,Y(3*Math.sin(x)))}lx.stroke();
  lx.lineWidth=3;lx.strokeStyle=css('--blue');lx.beginPath();for(let p=0;p<=w;p+=2){const x=(p-w/2)*16/w,y=3*v.A*Math.sin(v.B*x+v.ph);p?lx.lineTo(p,Y(y)):lx.moveTo(p,Y(y))}lx.stroke()}},
dist:{q:'What happens to the bell curve when you change the mean and the spread? How much data lies within 1 SD?',
 ctl:[['mu','Mean',-3,3,0,.5,''],['sd','Standard deviation',.5,3,1,.5,'']],
 info:v=>'About <b>68%</b> of data lies between '+(v.mu-v.sd)+' and '+(v.mu+v.sd)+', and <b>95%</b> between '+(v.mu-2*v.sd)+' and '+(v.mu+2*v.sd),
 draw:(t,v,w,h)=>{const X=x=>w/2+x*w/16,f=x=>Math.exp(-Math.pow(x-v.mu,2)/(2*v.sd*v.sd))/(v.sd*2.5066),Y=y=>h-24-y/.85*(h-50);
  lx.fillStyle='rgba(2,132,199,.22)';lx.beginPath();lx.moveTo(X(v.mu-v.sd),Y(0));for(let x=v.mu-v.sd;x<=v.mu+v.sd;x+=.05)lx.lineTo(X(x),Y(f(x)));lx.lineTo(X(v.mu+v.sd),Y(0));lx.fill();
  lx.strokeStyle=css('--ink');lx.lineWidth=1.5;ln(10,h-24,w-10,h-24);lx.setLineDash([5,5]);ln(X(v.mu),Y(0),X(v.mu),Y(f(v.mu)));lx.setLineDash([]);
  lx.strokeStyle=css('--blue');lx.lineWidth=3;lx.beginPath();for(let x=-8;x<=8;x+=.1)x>-8?lx.lineTo(X(x),Y(f(x))):lx.moveTo(X(x),Y(f(x)));lx.stroke()}},
riemann:{q:'Increase the number of rectangles. How close does the total get to the exact area, 9?',
 ctl:[['n','Rectangles',1,40,4,1,'']],
 info:v=>{const d=3/v.n;let s=0;for(let i=0;i<v.n;i++)s+=Math.pow(i*d,2)*d;return 'Area under y = x² from 0 to 3. Rectangles: <b>'+s.toFixed(2)+'</b> Exact: <b>9</b> Error: <b>'+(9-s).toFixed(2)+'</b>'},
 draw:(t,v,w,h)=>{const X=x=>40+x/3*(w-80),Y=y=>h-30-y/9*(h-60),d=3/v.n;
  lx.fillStyle='rgba(245,158,11,.35)';lx.strokeStyle=css('--amber');lx.lineWidth=1;for(let i=0;i<v.n;i++){const x=i*d,y=x*x;lx.fillRect(X(x),Y(y),X(x+d)-X(x),Y(0)-Y(y));lx.strokeRect(X(x),Y(y),X(x+d)-X(x),Y(0)-Y(y))}
  lx.strokeStyle=css('--ink');lx.lineWidth=1.5;ln(40,10,40,h-30);ln(40,h-30,w-20,h-30);
  lx.strokeStyle=css('--blue');lx.lineWidth=3;lx.beginPath();for(let x=0;x<=3;x+=.05)x?lx.lineTo(X(x),Y(x*x)):lx.moveTo(X(x),Y(x*x));lx.stroke()}},
atom:{q:'How do electrons fill the shells (2, 8, 8)? Which atoms have a full outer shell?',
 ctl:[['Z','Atomic number',1,18,6,1,'']],
 info:v=>{const N=['','Hydrogen','Helium','Lithium','Beryllium','Boron','Carbon','Nitrogen','Oxygen','Fluorine','Neon','Sodium','Magnesium','Aluminium','Silicon','Phosphorus','Sulfur','Chlorine','Argon'];const s=[Math.min(2,v.Z),Math.min(8,Math.max(0,v.Z-2)),Math.max(0,v.Z-10)];return N[v.Z]+': <b>'+v.Z+'</b> protons. Electrons per shell: <b>'+s.filter(x=>x).join(', ')+'</b>'},
 draw:(t,v,w,h)=>{const s=[Math.min(2,v.Z),Math.min(8,Math.max(0,v.Z-2)),Math.max(0,v.Z-10)],cx=w/2,cy=h/2,R=(h/2-12)/3;
  lx.strokeStyle=css('--line');lx.lineWidth=1.5;for(let i=1;i<=3;i++){lx.beginPath();lx.arc(cx,cy,R*i,0,7);lx.stroke()}
  lx.fillStyle=css('--amber');dot(cx,cy,16);lx.fillStyle=css('--ink');lx.font='700 13px "Poppins",sans-serif';lx.textAlign='center';lx.fillText(v.Z+'p',cx,cy+5);
  lx.fillStyle=css('--blue');for(let i=0;i<3;i++)for(let k=0;k<s[i];k++){const a=2*Math.PI*k/s[i]+t*(1.3-.3*i);dot(cx+R*(i+1)*Math.cos(a),cy+R*(i+1)*Math.sin(a),6)}}},
rate:{q:'Raise the temperature or the concentration. Why do reactions speed up?',
 ctl:[['T','Temperature',280,360,300,5,' K'],['C','Concentration',1,10,4,1,'']],
 info:v=>'Relative rate: <b>'+(v.C*Math.exp(-6000*(1/v.T-1/300))).toFixed(1)+'×</b> (compared with C = 1 at 300 K). Faster, more crowded particles collide more often.',
 draw:(t,v,w,h)=>{const bw=w-40,bh=h-40,sp=Math.sqrt(v.T/300)*80;lx.strokeStyle=css('--ink');lx.lineWidth=2.5;lx.strokeRect(20,20,bw,bh);
  for(let i=0;i<v.C*4;i++){const a=i*2.399,r1=Math.sin(i*12.9)*.5+.5,r2=Math.cos(i*7.7)*.5+.5;lx.fillStyle=css(i%3?'--blue':'--amber');dot(26+tri(r1*(bw-12)+Math.cos(a)*sp*t,bw-12),26+tri(r2*(bh-12)+Math.sin(a)*sp*t,bh-12),5)}}},
titr:{q:'Add NaOH to HCl. Why does the pH jump suddenly near 25 mL (the equivalence point)?',
 ctl:[['V','NaOH added',0,50,0,1,' mL']],
 info:v=>'pH = <b>'+phT(v.V).toFixed(2)+'</b> '+(v.V<25?'(acid in excess)':v.V===25?'(equivalence point, neutral)':'(base in excess)'),
 draw:(t,v,w,h)=>{const M=36,X=x=>M+x/50*(w-M-16),Y=p=>h-30-p/14*(h-44);
  lx.strokeStyle=css('--ink');lx.lineWidth=1.5;ln(M,10,M,h-30);ln(M,h-30,w-12,h-30);lx.setLineDash([5,5]);lx.strokeStyle=css('--line');ln(M,Y(7),w-12,Y(7));lx.setLineDash([]);
  lx.strokeStyle=css('--blue');lx.lineWidth=3;lx.beginPath();for(let x=0;x<=50;x+=.5)x?lx.lineTo(X(x),Y(phT(x))):lx.moveTo(X(x),Y(phT(x)));lx.stroke();
  lx.fillStyle=css('--amber');dot(X(v.V),Y(phT(v.V)),7);lx.fillStyle=css('--ink');lx.font='600 12px "Poppins",sans-serif';lx.textAlign='center';lx.fillText('0',M,h-12);lx.fillText('25',X(25),h-12);lx.fillText('50 mL',X(50),h-12);lx.fillText('pH 7',M+22,Y(7)-6)}},
states:{q:'Heat water from ice to steam. How does the movement of the particles change?',
 ctl:[['T','Temperature',-40,140,20,5,' °C']],
 info:v=>v.T<=0?'Solid (ice): particles vibrate in fixed positions':v.T<100?'Liquid water: particles slide past each other':'Gas (steam): particles move freely and fast',
 draw:(t,v,w,h)=>{const bw=w-40,bh=h-40,s=v.T<=0?0:v.T<100?1:2,amp=[3,16,90][s],pk=[.5,.75,1][s],f=1+Math.max(0,v.T+40)/60*3;
  lx.strokeStyle=css('--ink');lx.lineWidth=2.5;lx.strokeRect(20,20,bw,bh);lx.fillStyle=css(s==2?'--amber':'--blue');
  for(let i=0;i<24;i++){const c=i%6,r=(i/6|0),bx=(c+.5)/6*bw*pk+bw*(1-pk)/2,by=(r+.5)/4*bh*[.5,.7,1][s]+bh*[.5,.3,0][s];dot(20+tri(bx+amp*Math.sin(t*f+i*1.7),bw),20+tri(by+amp*Math.cos(t*f*1.3+i*2.3),bh),9)}}},
decay:{q:'After one half-life how much is left? After two? Change the half-life.',
 ctl:[['H','Half-life',1,5,2,1,' s']],
 info:v=>'N = N₀ × (½)^(t / '+v.H+'). Every <b>'+v.H+' s</b> half of the remaining atoms decay.',
 draw:(t,v,w,h)=>{const M=34,X=x=>M+x/10*(w-M-14),Y=f=>h-28-f*(h-60),N=x=>Math.pow(.5,x/v.H),tt=(t*.7)%10;
  lx.strokeStyle=css('--ink');lx.lineWidth=1.5;ln(M,10,M,h-28);ln(M,h-28,w-10,h-28);lx.setLineDash([5,5]);lx.strokeStyle=css('--line');ln(M,Y(.5),w-10,Y(.5));ln(M,Y(.25),w-10,Y(.25));lx.setLineDash([]);
  lx.strokeStyle=css('--blue');lx.lineWidth=3;lx.beginPath();for(let x=0;x<=10;x+=.1)x?lx.lineTo(X(x),Y(N(x))):lx.moveTo(X(x),Y(N(x)));lx.stroke();
  lx.fillStyle=css('--amber');dot(X(tt),Y(N(tt)),6);
  for(let i=0;i<50;i++){lx.fillStyle=((i*37)%50)/50<N(tt)?css('--blue'):css('--line');dot(w-124+(i%10)*11,16+(i/10|0)*11,4)}
  lx.fillStyle=css('--ink');lx.font='700 14px "Poppins",sans-serif';lx.textAlign='left';lx.fillText(Math.round(N(tt)*100)+'% left',M+10,26);lx.fillText('0',M-4,h-10);lx.fillText('10 s',w-40,h-10)}},
photo:{q:'Why does photosynthesis level off even when light keeps increasing? What changes with more CO₂?',
 ctl:[['I','Light intensity',0,100,40,5,'%'],['Q','CO₂ level',1,3,1,1,'']],
 info:v=>'Rate: <b>'+phr(v.I,v.Q).toFixed(0)+'%</b> '+(v.I>=60?'(light is no longer the limiting factor)':'(light is the limiting factor)'),
 draw:(t,v,w,h)=>{const M=36,X=x=>M+x/100*(w-M-16),Y=r=>h-30-r/105*(h-50);
  lx.strokeStyle=css('--ink');lx.lineWidth=1.5;ln(M,10,M,h-30);ln(M,h-30,w-12,h-30);
  for(let q=1;q<=3;q++){lx.strokeStyle=q===v.Q?css('--blue'):css('--line');lx.lineWidth=q===v.Q?3.5:1.5;lx.beginPath();for(let x=0;x<=100;x+=2)x?lx.lineTo(X(x),Y(phr(x,q))):lx.moveTo(X(x),Y(phr(x,q)));lx.stroke()}
  lx.fillStyle=css('--amber');dot(X(v.I),Y(phr(v.I,v.Q)),7);lx.fillStyle=css('--ink');lx.font='600 12px "Poppins",sans-serif';lx.textAlign='center';lx.fillText('Light intensity →',w/2,h-10)}},
enzyme:{q:'Why does an enzyme stop working when it is too hot or the pH is wrong?',
 ctl:[['T','Temperature',0,70,37,1,' °C'],['H','pH',1,13,7,.5,'']],
 info:v=>'Enzyme activity: <b>'+enz(v.T,v.H).toFixed(0)+'%</b> '+(v.T>55?'(denatured, the active site has lost its shape)':''),
 draw:(t,v,w,h)=>{const M=36,X=x=>M+x/70*(w-M-16),Y=a=>h-30-a/105*(h-50);
  lx.strokeStyle=css('--ink');lx.lineWidth=1.5;ln(M,10,M,h-30);ln(M,h-30,w-12,h-30);
  lx.strokeStyle=css('--blue');lx.lineWidth=3;lx.beginPath();for(let x=0;x<=70;x+=1)x?lx.lineTo(X(x),Y(enz(x,v.H))):lx.moveTo(X(x),Y(enz(x,v.H)));lx.stroke();
  lx.fillStyle=css('--amber');dot(X(v.T),Y(enz(v.T,v.H)),7);lx.fillStyle=css('--ink');lx.font='600 12px "Poppins",sans-serif';lx.textAlign='center';lx.fillText('Temperature (°C) →',w/2,h-10)}},
ecg:{q:'How does the ECG change at 60 bpm and at 150 bpm? What does each spike represent?',
 ctl:[['B','Heart rate',40,180,70,5,' bpm']],
 info:v=>'Heart rate <b>'+v.B+' bpm</b>: one beat every <b>'+(60/v.B).toFixed(2)+' s</b> '+(v.B<60?'(slow)':v.B>100?'(fast)':'(normal resting range)'),
 draw:(t,v,w,h)=>{lx.strokeStyle=css('--line');lx.lineWidth=1;for(let x=0;x<w;x+=30)ln(x,0,x,h);for(let y=0;y<h;y+=30)ln(0,y,w,y);
  lx.strokeStyle=css('--blue');lx.lineWidth=2.5;lx.beginPath();for(let p=0;p<=w;p+=2){const tm=t-(w-p)/110,ph=((tm*v.B/60)%1+1)%1,y=h/2-ecgw(ph)*h*.34;p?lx.lineTo(p,y):lx.moveTo(p,y)}lx.stroke()}},
osmosis:{q:'What happens to a cell in very salty water? And in pure water?',
 ctl:[['S','Salt outside',0,10,5,1,'%']],
 info:v=>v.S<5?'Hypotonic outside: water moves <b>into</b> the cell and it swells':v.S>5?'Hypertonic outside: water moves <b>out</b> and the cell shrinks':'Isotonic: no net movement of water',
 draw:(t,v,w,h)=>{const cx=w/2,cy=h/2,r=Math.max(26,Math.min(h*.42,h*.22*(1+(5-v.S)*.09)));
  lx.fillStyle=css('--amber');for(let i=0;i<v.S*7;i++)dot(((Math.sin(i*91.7)*.5+.5)*(w-20))+10,((Math.cos(i*53.3)*.5+.5)*(h-20))+10,3);
  lx.fillStyle='rgba(2,132,199,.25)';lx.strokeStyle=css('--blue');lx.lineWidth=3;lx.beginPath();lx.arc(cx,cy,r,0,7);lx.fill();lx.stroke();lx.fillStyle=css('--blue');dot(cx,cy,r*.22);
  if(v.S!==5){const d=v.S<5?1:-1,o=(t*30)%24;lx.strokeStyle=css('--blue');lx.lineWidth=2;for(let k=0;k<8;k++){const a=k*Math.PI/4,rr=r+34-o*d*(d>0?1:-1)-(d>0?0:0);const q=d>0?r+36-o:r+12+o;ln(cx+Math.cos(a)*(q+8),cy+Math.sin(a)*(q+8),cx+Math.cos(a)*q,cy+Math.sin(a)*q)}}}},
lv:{q:'Why do predator and prey numbers rise and fall in cycles? Change the rates.',
 ctl:[['a','Prey growth',.5,1.5,1,.1,''],['d','Predation',.5,1.5,1,.1,'']],
 info:v=>'Prey (blue) peak first, then predators (amber) follow and the cycle repeats.',
 draw:(t,v,w,h)=>{let x=20,y=10;const P=[];for(let i=0;i<1500;i++){x+=(v.a*x-.1*v.d*x*y)*.01;y+=(-y+.05*x*y)*.01;if(i%10===0)P.push([x,y])}
  const M=30,mx=Math.max(20,...P.map(p=>Math.max(p[0],p[1])))*1.05,X=i=>M+i/149*(w-M-12),Y=n=>h-26-n/mx*(h-46);
  lx.strokeStyle=css('--ink');lx.lineWidth=1.5;ln(M,10,M,h-26);ln(M,h-26,w-10,h-26);
  [[0,'--blue'],[1,'--amber']].forEach(s=>{lx.strokeStyle=css(s[1]);lx.lineWidth=3;lx.beginPath();P.forEach((p,i)=>i?lx.lineTo(X(i),Y(p[s[0]])):lx.moveTo(X(i),Y(p[s[0]])));lx.stroke()});
  const c=Math.floor(((t*.8)%15)/15*149);lx.strokeStyle=css('--line');lx.lineWidth=1.5;ln(X(c),10,X(c),h-26)}}
};
let cur='pendulum',vals={};
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function build(k){cur=k;const d=demos[k];CT.innerHTML='';
 d.ctl.forEach(c=>{const l=document.createElement('div');l.innerHTML='<label for="lc_'+c[0]+'">'+c[1]+' <output id="lo_'+c[0]+'"></output></label><input type="range" id="lc_'+c[0]+'" min="'+c[2]+'" max="'+c[3]+'" step="'+c[5]+'" value="'+c[4]+'">';CT.appendChild(l);l.querySelector('input').oninput=()=>{read();if(rm)frame(0)}});
 LQ.textContent=d.q;
 document.querySelectorAll('.tab').forEach(b=>b.setAttribute('aria-selected',b.dataset.d===k));read();if(rm)frame(0)}
function read(){const d=demos[cur];d.ctl.forEach(c=>{const v=+document.getElementById('lc_'+c[0]).value;vals[c[0]]=v;document.getElementById('lo_'+c[0]).textContent=c[0]==='p'?PL[v]:c[0][0]==='g'?['aa','Aa','AA'][v]:v+c[6]});RD.innerHTML='<span>'+d.info(vals)+'</span>'}
function frame(ms){const w=LC.clientWidth,h=LC.clientHeight,r=window.devicePixelRatio||1;
 if(LC.width!==Math.round(w*r)){LC.width=Math.round(w*r);LC.height=Math.round(h*r)}
 lx.setTransform(r,0,0,r,0,0);lx.clearRect(0,0,w,h);demos[cur].draw(ms/1000,vals,w,h)}
function loop(ms){frame(ms);requestAnimationFrame(loop)}
document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>build(b.dataset.d));
build('pendulum');if(rm)addEventListener('resize',()=>frame(0));else requestAnimationFrame(loop);

(function(){const qz=document.getElementById('qz'),qa=document.getElementById('qa');
['The hammer','The feather','Both together','It depends on the mass'].forEach((o,i)=>{const b=document.createElement('button');b.className='btn btn-outline';b.textContent=o;
 b.onclick=()=>{qa.textContent=i===2?'Correct! With no air, everything falls with the same acceleration (1.6 m/s² on the Moon). Astronaut David Scott showed this on Apollo 15.':'Not quite. Mass does not appear in the fall-time formula. Try the Gravity demo, then answer again.'};qz.appendChild(b)})})();

// ===== Subject switcher =====
(function(){const first={physics:'pendulum',maths:'quad',chem:'gas',bio:'punnett'};
document.querySelectorAll('.subj').forEach(b=>b.onclick=()=>{
 document.querySelectorAll('.subj').forEach(x=>x.setAttribute('aria-selected',x===b));
 document.querySelectorAll('.tab').forEach(t=>t.hidden=t.dataset.s!==b.dataset.s);
 build(first[b.dataset.s])})})();

// ===== helpers for extra demos =====
function ln(a,b,c,d){lx.beginPath();lx.moveTo(a,b);lx.lineTo(c,d);lx.stroke()}
function dot(x,y,r){lx.beginPath();lx.arc(x,y,r,0,7);lx.fill()}
function tri(x,L){const m=((x%(2*L))+2*L)%(2*L);return m<L?m:2*L-m}
function grid(w,h){const X=p=>w/2+p*w/16,Y=p=>h/2-p*h/20;lx.strokeStyle=css('--line');lx.lineWidth=1;for(let i=-8;i<=8;i+=2)ln(X(i),0,X(i),h);for(let j=-10;j<=10;j+=2)ln(0,Y(j),w,Y(j));lx.strokeStyle=css('--ink');lx.lineWidth=1.5;ln(0,Y(0),w,Y(0));ln(X(0),0,X(0),h)}
function poly(p,f){lx.fillStyle=f;lx.strokeStyle=css('--ink');lx.lineWidth=1.5;lx.beginPath();p.forEach((q,i)=>i?lx.lineTo(q[0],q[1]):lx.moveTo(q[0],q[1]));lx.closePath();lx.fill();lx.stroke()}
function phT(V){const n=2.5-.1*V,vt=25+V;if(Math.abs(n)<1e-9)return 7;return n>0?-Math.log10(n/vt):14+Math.log10(-n/vt)}
function phr(I,Q){return 35*Q*I/(20+I)}
function enz(T,H){const a=T<=37?Math.exp(-Math.pow((37-T)/16,2)):T<=55?Math.exp(-Math.pow((T-37)/9,2)):0;return a*Math.exp(-Math.pow((H-7)/2.2,2))*100}
function ecgw(p){const g=(m,s)=>Math.exp(-Math.pow((p-m)/s,2)/2);return .12*g(.15,.025)-.1*g(.27,.008)+g(.30,.01)-.2*g(.33,.01)+.25*g(.55,.05)}

// ===== Mobile polish: reveal on scroll, open profile on desktop =====
(function(){document.documentElement.classList.add('js');
 const wide=matchMedia('(min-width:769px)').matches;
 document.querySelectorAll('.fac-more').forEach(d=>{if(wide)d.open=true});
 if(matchMedia('(prefers-reduced-motion:reduce)').matches||!('IntersectionObserver' in window))return;
 const sel='.section-title,.fac-feature,.lab-card,.about-text,.about-img,.contact-info,.contact-form-wrapper'+(wide?',.course-card,.feature-item,.testimonial-card,.fac-card,.highlight-box':'');
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
 document.querySelectorAll(sel).forEach(el=>{el.classList.add('reveal');io.observe(el)});
})();
