/* First-person photographic gallery. Coordinates are in centimetres. */
(function () {
  'use strict';
  const styles = `
  .wsm-scene {position:absolute;inset:0;overflow:hidden;background:#dedbd2;isolation:isolate;touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none;outline:none;}
  .wsm-scene.is-dragging,.wsm-scene.is-dragging * {cursor:grabbing!important;}
  .wsm-scene:focus-visible {outline:2px solid #a3b73d;outline-offset:-3px;}
  .wsm-projection {position:absolute;inset:0;pointer-events:none;perspective-origin:50% 50%;}
  .wsm-world {position:absolute;left:50%;top:50%;width:0;height:0;transform-origin:0 0;transform-style:preserve-3d;}
  .wsm-plane {position:absolute;top:0;left:0;box-sizing:border-box;transform-origin:center center;backface-visibility:hidden;-webkit-backface-visibility:hidden;pointer-events:none;}
  .wsm-work {display:flex;align-items:center;justify-content:center;background:#f9f7ef;border:2px solid #5b5951;box-shadow:1px 3px 2px #605b4a70,3px 8px 9px #50473739;pointer-events:auto;cursor:zoom-in;padding:4px;border-radius:0;outline-offset:3px;}
  .wsm-work:focus-visible {outline:3px solid #819527;}
  .wsm-work img {width:100%;height:100%;display:block;object-fit:contain;pointer-events:none;-webkit-user-drag:none;}
  .wsm-label {display:flex;align-items:center;overflow:hidden;gap:5px;padding:2px 5px;color:#373832;background:#f8f6ee;box-shadow:1px 1px 1.5px #272b272b;font:600 6.8px/1.25 -apple-system,BlinkMacSystemFont,'PingFang SC','Microsoft YaHei',sans-serif;text-align:left;}
  .wsm-label::before {content:attr(data-number);color:#98502e;border-right:1px solid #d5cabc;padding-right:4px;font:600 6.8px/1.3 ui-monospace,monospace;}
  .wsm-signage {font:650 21px/1.18 -apple-system,BlinkMacSystemFont,'PingFang SC','Microsoft YaHei',sans-serif;color:#4c4c41;display:flex;justify-content:center;flex-direction:column;overflow:hidden;letter-spacing:.01em;}
  .wsm-signage small {margin-top:5px;font:500 5.3px/1.3 Arial,sans-serif;letter-spacing:.13em;text-transform:uppercase;color:#66695a;}
  `;
  if (!document.getElementById('wsm-scene-style')) {
    const style = document.createElement('style'); style.id = 'wsm-scene-style'; style.textContent = styles; document.head.appendChild(style);
  }
  function grain() {
    const canvas = document.createElement('canvas'); canvas.width = canvas.height = 112;
    const ctx = canvas.getContext('2d'); if (!ctx) return '';
    const d = ctx.createImageData(112,112); let seed=9207;
    for (let i=0;i<d.data.length;i+=4) { seed=(1664525*seed+1013904223)>>>0; const v=seed>>>24; d.data[i]=d.data[i+1]=d.data[i+2]=v; d.data[i+3]=16; }
    ctx.putImageData(d,0,0); return `url(${canvas.toDataURL()})`;
  }
  let surfaceNoise;
  const rad = Math.PI / 180;
  const clamp=(v,lo,hi)=>Math.max(lo, Math.min(hi,v));
  // A close reading remains available in the index and chronology beside its source.
  function getMuseumWallItems(room) {
    const rooms = window.MUSEUM?.rooms || [room];
    const originals = new Set(rooms.flatMap(r => r.items || [])
      .filter(item => item.kind !== 'crop').map(item => item.sourceId || item.source));
    return (room.items || []).filter(item => item.kind !== 'crop' || !originals.has(item.sourceId || item.source));
  }
  window.getMuseumWallItems = getMuseumWallItems;
  function createMuseumScene({host,onSelect,onMove,onError}) {
    if (!host) throw new Error('Missing gallery mount');
    if (getComputedStyle(host).position === 'static') host.style.position='relative';
    const stage=document.createElement('div'); stage.className='wsm-scene'; stage.tabIndex=0;
    stage.setAttribute('role','group'); stage.setAttribute('aria-label','三维展厅。W A S D 移动，左右方向键转身，拖动画面环顾，点击展品细看。');
    const projection=document.createElement('div'); projection.className='wsm-projection';
    const world=document.createElement('div'); world.className='wsm-world'; projection.appendChild(world);stage.appendChild(projection);host.appendChild(stage);
    if (surfaceNoise===undefined) surfaceNoise=grain();
    const noise = surfaceNoise || 'linear-gradient(transparent,transparent)';
    const half=459, entrance=495, high=335;
    let end=-660, currentRoom=null, walls=[],positions=[],focal=600;
    let x=0,z=390,yaw=-.54,pitch=0,raf=0,previous=0,disposed=false,drag=null,lastMove=0;
    const keys=new Set(); const cleanup=[];
    const listen=(target,type,fn,opts)=>{target.addEventListener(type,fn,opts);cleanup.push(()=>target.removeEventListener(type,fn,opts));};
    function plane(width,height,px,py,pz,rotY=0,rotX=0,background='',cls='',element='div') {
      const p=document.createElement(element);p.className='wsm-plane '+cls;
      Object.assign(p.style,{width:width+'px',height:height+'px',marginLeft:(-width/2)+'px',marginTop:(-height/2)+'px',transform:`translate3d(${px}px,${py}px,${pz}px) rotateY(${rotY}deg) rotateX(${rotX}deg)`});
      if(background)p.style.background=background;
      world.appendChild(p);return p;
    }
    function box(w,h,d,cx,cy,cz,colors) {
      const [front,side,top,base] = colors;
      plane(w,h,cx,cy,cz+d/2,0,0,front);plane(w,h,cx,cy,cz-d/2,180,0,side);
      plane(d,h,cx+w/2,cy,cz,90,0,side);plane(d,h,cx-w/2,cy,cz,-90,0,side);
      plane(w,d,cx,cy-h/2,cz,0,90,top);plane(w,d,cx,cy+h/2,cz,0,-90,base||side);
    }
    function architecturalWall(w,cx,cz,ry,light) {
      const paint=light ? 'radial-gradient(ellipse at 48% 20%,#fffdf6 0%,#eeeae0 62%,#d3cfc2 100%)' : 'radial-gradient(ellipse at 27% 15%,#f3f0e6 4%,#e3e0d4 65%,#cbc8bb)';
      const wall=plane(w,high,cx,-high/2,cz,ry,0,`${noise} 0 0 / 104px 104px repeat, ${paint}`);
      wall.style.boxShadow='inset 0 -5px 4px -4px #6b685b,inset 0 6px 13px -11px #625f52';
      const nx=Math.sin(ry*rad),nz=Math.cos(ry*rad);
      plane(w,4.5,cx+nx*.6,-2.25,cz+nz*.6,ry,0,'linear-gradient(#9c998c 0%,#b6b2a4 35%,#bbb7a9)');
    }
    function wallWash(cx,cz,ry,width) {
      const p=plane(width,high-4,cx,-high/2-1,cz,ry,0,'radial-gradient(ellipse at 50% -5%,rgba(255,253,239,.88) 0%,rgba(255,253,240,.53) 21%,rgba(255,252,239,.08) 60%,transparent 75%)');
      p.setAttribute('aria-hidden','true');
    }
    function art(item,index,cx,cz,ry,maxW,maxH) {
      let ratio=(Number(item.w)||4)/(Number(item.h)||3);
      const h=Math.min(maxH,maxW/ratio),w=h*ratio;const centerY=-173;
      const nx=Math.sin(ry*rad),nz=Math.cos(ry*rad),tx=Math.cos(ry*rad),tz=-Math.sin(ry*rad);
      const offset=(d,local=0)=>[cx+nx*d+tx*local,cz+nz*d+tz*local];
      const [ax,az]=offset(2.3);
      const btn=plane(w+12,h+12,ax,centerY,az,ry,0,'','wsm-work','button');btn.type='button';btn.dataset.exhibit=String(index);btn.setAttribute('aria-label',`本厅第 ${index+1} 张，${item.title}`);btn.title=item.title;
      const img=new Image();img.alt=item.title;img.decoding='async';img.draggable=false;img.src=item.thumb||item.src;
      if(!item.w||!item.h)img.onload=()=>{ratio=img.naturalWidth/img.naturalHeight; const realH=Math.min(maxH,maxW/ratio),realW=realH*ratio; Object.assign(btn.style,{width:realW+12+'px',height:realH+12+'px',marginLeft:-(realW+12)/2+'px',marginTop:-(realH+12)/2+'px'});};
      btn.appendChild(img);
      const labelW=Math.min(Math.max(w+12,100),Math.max(90,Array.from(item.title).length*7.6+28));
      const [lx,lz]=offset(1.6,-w/2+labelW/2-6);
      const label=plane(labelW,23,lx,centerY+maxH/2+24,lz,ry,0,'','wsm-label');label.textContent=item.title;
      label.dataset.number=String(index+1).padStart(2,'0');label.setAttribute('aria-hidden','true');
      positions.push({item,cx,cz,normalX:nx,normalZ:nz,width:w+12,height:h+12,index});
    }
    function skylight(cz, length) {
      const glazing=plane(151,length,62,-high+1,cz,0,-90,
        'repeating-linear-gradient(0deg,transparent 0 80px,#cad0c7 80px 82px,#aab4ac 82px 84px,transparent 84px 119px),linear-gradient(90deg,#ccd4cb 0%,#eeeee6 4%,#fefff7 8%,#fffff9 49%,#c9d0c5 49.7%,#fcfff8 51%,#f2f5ec 96%,#d3d7cc)');
      glazing.style.border='3px solid #c9ccbd';glazing.style.boxShadow='inset 0 0 8px #8e968766,0 0 5px #faf7ec';
    }
    function ceilingBeam(cz) {
      box(half*2,14,17,0,-high+7,cz,['#e1ded1','#d8d5c7','#f3f1e8','#e9e6dc']);
    }
    function spotTrack(cx,mid,len) {
      box(3,3,len,cx,-high+7,mid,['#3d403b','#484b43','#151a17','#40453e']);
      for(let p=entrance-205;p>end+85;p-=222){
        box(3.8,7,4,cx,-high+11,p,['#45463f','#44483f','#44483f','#50544b']);
        box(9,9,11,cx,-high+17,p,['#3d423a','#53554c','#44483f','#fff4cd']);
      }
    }
    function floorShadow(w,d,cx,cz,opacity) {
      plane(w,d,cx,-.8,cz,0,90,`radial-gradient(ellipse at center,rgba(68,66,55,${opacity}) 0%,rgba(79,78,64,${opacity*.7}) 26%,transparent 70%)`);
    }
    function bench(cx,cz) {
      floorShadow(220,120,cx,cz,.26);
      const wood='repeating-linear-gradient(88deg,#8e6d49 0px,#aa8662 1.4px,#9b7854 3px,#a58059 4px)';
      box(127,7,41,cx,-45,cz,['#a17c55','#876b4e',wood,'#775737']);
      for(const off of [-43,43])box(6,41,31,cx+off,-20.5,cz,['#55564c','#47483f','#55564c','#47483f']);
      walls.push({x1:cx-82,x2:cx+82,z1:cz-38,z2:cz+38});
    }
    function build(room) {
      world.replaceChildren();walls=[];positions=[];
      const items=getMuseumWallItems(room);
      const sideCount=Math.max(0,items.length-2), leftCount=Math.ceil(sideCount/2);
      end=-Math.max(620,250+leftCount*360);
      const len=entrance-end,mid=(entrance+end)/2;
      const floor=plane(half*2,len,0,0,mid,0,90,
        `${noise} 0 0/72px 72px repeat, repeating-linear-gradient(0deg,transparent 0 116px,#97998e66 116px 116.9px,#f2f0df77 117px 117.9px,transparent 118px 119px),repeating-linear-gradient(90deg,transparent 0 116px,#97998a77 116px 117px,#eeeede80 117px 117.9px,transparent 118px 119px),linear-gradient(88deg,#b8b8ab 0%,#d5d3c4 20%,#c6c7b9 52%,#d6d4c3 71%,#bfc0b1)`);
      floor.style.boxShadow='inset 0 0 33px 8px #5f60513d';
      const sun=plane(337,len*.87,190,-.35,mid,0,90,'repeating-linear-gradient(17deg,transparent 0 62px,rgba(245,242,213,.3) 63px 88px,transparent 90px 120px)');
      sun.style.maskImage='linear-gradient(90deg,transparent,#000 18%,#000 75%,transparent)';
      plane(half*2,len,0,-high,mid,0,-90,`${noise} 0 0/115px 115px repeat,linear-gradient(90deg,#dfdfd4,#f5f3e9 30%,#efeee2 72%,#e1e0d3)`);
      architecturalWall(len,-half,mid,90,true);architecturalWall(len,half,mid,-90,false);architecturalWall(half*2,0,end,0,false);architecturalWall(half*2,0,entrance,180,true);
      skylight(mid,len-35);
      for(let cz=entrance-326;cz>end+90;cz-=440)ceilingBeam(cz);
      spotTrack(-half+99,mid,len-25);spotTrack(half-89,mid,len-25);
      // A freestanding gallery wall draws a second sight line beyond the first print.
      const px=-163,pz=-311,pw=357,ph=278;
      floorShadow(435,80,px,pz,.26);
      box(pw,ph,24,px,-ph/2,pz,['linear-gradient(116deg,#f7f4e8,#e0dfd2)','#cecec0','#eeeee1','#c2c1b2']);
      walls.push({x1:px-pw/2-19,x2:px+pw/2+19,z1:pz-34,z2:pz+34});
      const signage=plane(290,80,-40,-193,end+1,0,0,'','wsm-signage'); const title=document.createElement('span');title.textContent=room.title;const sub=document.createElement('small');sub.textContent=room.en||'';signage.append(title,sub);
      const rear=plane(360,175,-130,-174,entrance-1,180,0,'','wsm-signage');const rt=document.createElement('span');rt.textContent=room.title;const rs=document.createElement('small');rs.textContent=room.en||'';rear.append(rt,rs);
      for(let i=0;i<items.length;i++){
        if(i===0){wallWash(-half+.5,111,90,445);art(items[i],i,-half,111,90,380,213);}
        else if(i===1){art(items[i],i,px,pz+12,0,263,174);}
        else {
          // Follow the left wall inwards, then return along the opposite wall.
          const idx=i-2, left=idx<leftCount;
          const bay=left ? idx : leftCount-1-(idx-leftCount);
          const cz=-395-bay*360, wx=left?-half:half, r=left?90:-90;
          wallWash(wx+(left?.45:-.45),cz,r,351);
          art(items[i],i,wx,cz,r,279,182);
        }
      }
      if(items.length===1){const sign=plane(285,75,px,-171,pz+12.7,0,0,'','wsm-signage');sign.textContent=room.title;}
      bench(-125,38);
    }
    function update(force=false){
      world.style.transform=`translateZ(${focal}px) rotateX(${pitch}rad) rotateY(${yaw}rad) translate3d(${-x}px,158px,${-z}px)`;
      const now=performance.now();if(typeof onMove==='function'&&(force||now-lastMove>75)){lastMove=now;onMove({x,z,yaw,pitch,room:currentRoom});}
    }
    function resize(){const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;focal=Math.min(Math.max(w*.64,Math.min(w,h)*.88),h*1.04);projection.style.perspective=focal+'px';update();}
    function home(){x=-9;z=409;yaw=stage.clientWidth<stage.clientHeight?-.84:-.65;pitch=0;update(true);}
    function allowed(px,pz){return !walls.some(a=>px>a.x1&&px<a.x2&&pz>a.z1&&pz<a.z2);}
    function walk(dx,dz){const step=Math.ceil(Math.max(Math.abs(dx),Math.abs(dz))/15)||1;for(let i=0;i<step;i++){
      const xx=clamp(x+dx/step,-half+21,half-21);if(allowed(xx,z))x=xx;
      const zz=clamp(z+dz/step,end+21,entrance-21);if(allowed(x,zz))z=zz;
    }}
    function move(f=0,s=0){if(!Number.isFinite(f)||!Number.isFinite(s))return;walk(100*(Math.sin(yaw)*f+Math.cos(yaw)*s),100*(-Math.cos(yaw)*f+Math.sin(yaw)*s));update(true);}
    function turn(r){if(!Number.isFinite(r))return;yaw+=r;update(true);}
    function halt(){keys.clear();if(raf)cancelAnimationFrame(raf);raf=0;previous=0;}
    function tick(now){raf=0;if(!keys.size||disposed){previous=0;return;}const dt=previous?Math.min((now-previous)/1000,.05):.016;previous=now;
      let f=(keys.has('KeyW')||keys.has('ArrowUp')?1:0)-(keys.has('KeyS')||keys.has('ArrowDown')?1:0),s=(keys.has('KeyD')?1:0)-(keys.has('KeyA')?1:0);
      const r=(keys.has('ArrowRight')||keys.has('KeyE')?1:0)-(keys.has('ArrowLeft')||keys.has('KeyQ')?1:0);yaw+=r*1.45*dt;
      const rate=dt*(keys.has('ShiftLeft')||keys.has('ShiftRight')?380:235)/(Math.hypot(f,s)||1);
      walk((Math.sin(yaw)*f+Math.cos(yaw)*s)*rate,(-Math.cos(yaw)*f+Math.sin(yaw)*s)*rate);update();raf=requestAnimationFrame(tick);
    }
    const accepted=new Set(['KeyW','KeyA','KeyS','KeyD','KeyQ','KeyE','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ShiftLeft','ShiftRight']);
    listen(window,'keydown',e=>{if(!currentRoom||!accepted.has(e.code)||e.metaKey||e.altKey||e.ctrlKey||!stage.offsetWidth)return;
      const active=document.activeElement;if(active!==document.body&&!stage.contains(active))return;
      if(document.querySelector('dialog[open], [aria-modal="true"]:not(dialog):not([hidden]):not([aria-hidden="true"])'))return;
      e.preventDefault();keys.add(e.code);if(!raf)raf=requestAnimationFrame(tick);
    });
    listen(window,'keyup',e=>keys.delete(e.code));listen(window,'blur',halt);listen(stage,'focusout',e=>{if(!stage.contains(e.relatedTarget))halt();});
    function selected(btn){if(!btn||!currentRoom)return;const item=positions[Number(btn.dataset.exhibit)]?.item;if(item&&onSelect){halt();onSelect(item);}}
    function facePrint(p){
      const width=Math.max(1,stage.clientWidth),height=Math.max(1,stage.clientHeight);
      const distance=Math.max(178,p.width*focal/(width*.77),(p.height+65)*focal/(height*.85))+3;
      x=clamp(p.cx+p.normalX*distance,-half+21,half-21);
      z=clamp(p.cz+p.normalZ*distance,end+21,entrance-21);
      yaw=Math.atan2(-p.normalX,p.normalZ);pitch=0;update(true);
    }
    listen(stage,'focusin',e=>{
      const btn=e.target.closest('.wsm-work:focus-visible');
      if(btn)facePrint(positions[Number(btn.dataset.exhibit)]);
    });
    function pickPhoto(clientX,clientY){
      const rect=stage.getBoundingClientRect();
      const sx=(clientX-rect.left-rect.width/2)/focal, sy=(clientY-rect.top-rect.height/2)/focal;
      const localZ=-Math.sin(pitch)*sy-Math.cos(pitch);
      const dx=Math.cos(yaw)*sx-Math.sin(yaw)*localZ, dz=Math.sin(yaw)*sx+Math.cos(yaw)*localZ;
      const dy=Math.cos(pitch)*sy-Math.sin(pitch);
      let match=null,nearest=Infinity;
      for(const p of positions){
        const nx=p.normalX,nz=p.normalZ,normal=dx*nx+dz*nz;
        if(normal>=-.0001)continue;
        const t=((p.cx-x)*nx+(p.cz-z)*nz+2.3)/normal;
        if(t<=0||t>=nearest)continue;
        const along=(x+dx*t-p.cx)*nz-(z+dz*t-p.cz)*nx;
        if(Math.abs(along)<=p.width/2 && Math.abs(15+dy*t)<=p.height/2){nearest=t;match=p;}
      }
      if(!match)return null;
      // The solid gallery partition can hide a photograph on the wall behind it.
      const frontZ=-299;
      if(Math.abs(dz)>.001){const hit=(frontZ-z)/dz;
        if(hit>0 && hit<nearest-7 && Math.abs(x+dx*hit+163)<178.5 && -158+dy*hit>=-278 && -158+dy*hit<=0)return null;}
      return world.querySelector('[data-exhibit="'+match.index+'"]');
    }
    listen(stage,'pointerdown',e=>{if(e.button!==0||drag)return;const btn=e.target.closest('.wsm-work')||pickPhoto(e.clientX,e.clientY);drag={id:e.pointerId,x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,btn,moved:false};stage.focus({preventScroll:true});stage.setPointerCapture(e.pointerId);});
    listen(stage,'pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      if(!drag.moved&&Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)<4)return;drag.moved=true;stage.classList.add('is-dragging');drag.x=e.clientX;drag.y=e.clientY;
      const scale=1.02/Math.max(230,focal);yaw-=dx*scale;pitch=clamp(pitch+dy*scale,-.81,.81);update();
    });
    listen(stage,'pointerup',e=>{if(!drag||e.pointerId!==drag.id)return;const chosen=drag.moved?null:drag.btn;drag=null;stage.classList.remove('is-dragging');if(stage.hasPointerCapture(e.pointerId))stage.releasePointerCapture(e.pointerId);selected(chosen);});
    listen(stage,'pointercancel',()=>{drag=null;stage.classList.remove('is-dragging');});
    listen(stage,'click',e=>{if(e.detail===0)selected(e.target.closest('.wsm-work'));});
    const observer=window.ResizeObserver?new ResizeObserver(resize):null;if(observer)observer.observe(stage);else listen(window,'resize',resize);
    resize();
    return {showRoom(room){if(!room||!Array.isArray(room.items))return;try{halt();currentRoom=room;build(room);resize();home();}catch(err){if(onError)onError(err);else throw err;}},home,move,turn,resize,
      getMap(){return {half,entrance,end,walls,positions};},
      goTo(id){const p=positions.find(p=>String(p.item.id)===String(id));if(p)facePrint(p);},
      stop:halt,destroy(){disposed=true;halt();observer?.disconnect();cleanup.forEach(f=>f());stage.remove();}};
  }
  window.createMuseumScene=createMuseumScene;
})();
