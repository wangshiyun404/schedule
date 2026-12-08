(() => {
  const iconPaths = {
    photo: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m5 17 4-5 4 4 3-4 3 4"/><circle cx="15.5" cy="8.5" r="1"/>',
    minus: '<path d="M5 12h14"/>', plus: '<path d="M5 12h14M12 5v14"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>', prev: '<path d="m14.5 5.5-6 6.5 6 6.5"/>', next: '<path d="m9.5 5.5 6 6.5-6 6.5"/>'
  };
  const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${iconPaths[name]}</svg>`;
  const button = (name, label) => `<button type="button" class="wsm-reader-btn" data-wsm-reader="${name}" aria-label="${label}" title="${label}">${icon(name)}</button>`;
  let serial = 0;
  window.createPhotoViewer = function createPhotoViewer({onClose,getSeries} = {}) {
    const dialog = document.createElement('dialog');
    const titleId = `wsm-reader-title-${++serial}`;
    dialog.className = 'wsm-reader';
    dialog.setAttribute('aria-labelledby', titleId);
    dialog.setAttribute('aria-modal', 'true');
    dialog.innerHTML = `<div class="wsm-reader-bar"><div class="wsm-reader-room">${icon('photo')}<span></span></div><div class="wsm-reader-actions">
      ${button('minus','缩小照片')}<button type="button" class="wsm-reader-scale" data-wsm-reader="fit" title="恢复适合窗口大小" aria-label="恢复适合窗口大小">100%</button>${button('plus','放大照片')}<i class="wsm-reader-sep" aria-hidden="true"></i>${button('close','关闭照片')}</div></div>
      <div class="wsm-reader-main"><div class="wsm-reader-stage" tabindex="0" aria-label="照片。左右滑动或按方向键翻页，双指或加减键缩放。"><div class="wsm-reader-track"><img class="wsm-reader-picture" draggable="false" alt=""></div></div><div class="wsm-reader-status" aria-live="polite"></div></div>
      <div class="wsm-reader-caption"><div class="wsm-reader-fileline"><span class="wsm-reader-source"></span><span class="wsm-reader-place"></span><button type="button" class="wsm-reader-context" data-wsm-reader="series" hidden>同组连看</button><button type="button" class="wsm-reader-context" data-wsm-reader="context" hidden>看整面展墙</button></div><h2 class="wsm-reader-title" id="${titleId}"></h2><p class="wsm-reader-detail"></p><div class="wsm-reader-pager">${button('prev','上一张照片')}<span class="wsm-reader-counter" aria-live="polite" aria-atomic="true"></span>${button('next','下一张照片')}</div></div>`;
    document.body.append(dialog);
    const find = selector => dialog.querySelector(selector);
    const control = name => find(`[data-wsm-reader="${name}"]`);
    const stage = find('.wsm-reader-stage');
    const track = find('.wsm-reader-track');
    const img = find('.wsm-reader-picture');
    const status = find('.wsm-reader-status');
    let items = [], current = 0, context = false, zoom = 1, dimensions = null;
    let previousList = null;
    let active = false, focusBefore = null, previousOverflow = '', loading = 0;
    let pictureW = 0, pictureH = 0;
    const pointers = new Map();
    let gesture = null;
    const maxZoom = 10;
    const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
    const position = (clientX, clientY) => {
      const r = stage.getBoundingClientRect();
      return {x:clientX-r.left, y:clientY-r.top};
    };
    function imagePoint(p) {
      return {x:(stage.scrollLeft+p.x-(track.offsetWidth-pictureW)/2)/Math.max(1,pictureW), y:(stage.scrollTop+p.y-(track.offsetHeight-pictureH)/2)/Math.max(1,pictureH)};
    }
    function anchorAt(imagePos, p) {
      stage.scrollLeft = (track.offsetWidth-pictureW)/2 + imagePos.x*pictureW-p.x;
      stage.scrollTop = (track.offsetHeight-pictureH)/2 + imagePos.y*pictureH-p.y;
    }
    function layout() {
      if (!active || !dimensions) return;
      const w = stage.parentElement.clientWidth, h = stage.parentElement.clientHeight;
      const margin = w < 600 ? 8 : 22;
      const factor = Math.min(Math.max(1,w-margin*2)/dimensions.w,Math.max(1,h-margin*2)/dimensions.h);
      pictureW = Math.max(1,Math.round(dimensions.w*factor*zoom));
      pictureH = Math.max(1,Math.round(dimensions.h*factor*zoom));
      track.style.width = `${pictureW}px`; track.style.height = `${pictureH}px`;
      img.style.width = `${pictureW}px`; img.style.height = `${pictureH}px`;
      stage.classList.toggle('wsm-enlarged',zoom>1.01);
      control('fit').textContent = `${Math.round(zoom*100)}%`;
      control('minus').disabled = zoom<=1.001; control('plus').disabled = zoom>=maxZoom-.001;
    }
    function changeZoom(target, p = {x:stage.clientWidth/2,y:stage.clientHeight/2}, anchor) {
      if (!dimensions) return;
      const point = anchor || imagePoint(p);
      zoom = clamp(target,1,maxZoom); layout(); anchorAt(point,p);
    }
    function restoreFit(){zoom=1;layout();stage.scrollLeft=0;stage.scrollTop=0;}
    function clearGesture(){pointers.clear();gesture=null;stage.classList.remove('wsm-grabbing');}
    function srcName(item) {
      const raw = String(item.sourceFile || item.filename || item.source || item.id || '');
      const id = raw.match(/(?:IMG[_-]?)?(\d{4,})/i);
      return id ? `IMG_${id[1]}.JPG` : (/\.(?:jpe?g|png|heic|webp)$/i.test(raw) ? raw : '');
    }
    function render() {
      if(!active || !items.length) return;
      const item = items[current];
      const seq = ++loading;
      clearGesture(); dimensions=null; zoom=1; img.style.visibility='hidden';
      const title = item.title || '展览照片';
      find('.wsm-reader-title').textContent=title;
      find('.wsm-reader-room span').textContent=item.roomTitle || '现场摄影';
      find('.wsm-reader-detail').textContent=item.detail || '';
      find('.wsm-reader-source').textContent=item.source || srcName(item);
      find('.wsm-reader-place').textContent = [item.shotAt?.slice(11,19),item.zoneTitle].filter(Boolean).join(' · ');
      const series = getSeries?.(item) || [];
      const sameOrder = series.length===items.length && series.every((p,i)=>p.id===items[i].id);
      control('series').hidden = !previousList && (series.length<2 || sameOrder);
      control('series').textContent = previousList ? '返回原浏览顺序' : '同组连看 · '+series.length+' 张';
      find('.wsm-reader-counter').textContent=`${String(current+1).padStart(2,'0')} / ${String(items.length).padStart(2,'0')}`;
      control('context').hidden=!item.contextSrc;
      control('context').textContent = item.rectified
        ? (context ? '看校正展墙' : '看现场原图')
        : (context ? '回到展牌细节' : '看整面展墙');
      control('context').setAttribute('aria-pressed', String(context));
      control('prev').disabled=current===0; control('next').disabled=current===items.length-1;
      control('fit').textContent='100%';control('plus').disabled=true;control('minus').disabled=true;
      status.textContent='正在载入照片…';
      img.alt = context ? `${title}所在展墙的完整照片` : title;
      const url=context ? item.contextSrc : (item.src || item.thumb);
      const loader = new Image();
      loader.onload=()=>{
        if(!active || seq!==loading) return;
        img.src=loader.src; dimensions={w:loader.naturalWidth,h:loader.naturalHeight};
        img.style.visibility='visible';status.textContent='';restoreFit();
      };
      loader.onerror=()=>{
        if(!active || seq!==loading) return;
        status.textContent='照片未能载入'; img.removeAttribute('src');
      };
      if(url) loader.src=url; else loader.onerror();
    }
    function step(increment) {
      const next=clamp(current+increment,0,items.length-1);
      if(next===current) return;
      current=next;context=false;render();
    }
    function close() {
      if(!active) return;
      active=false;++loading;clearGesture();
      if(dialog.open && typeof dialog.close==='function')dialog.close();else dialog.removeAttribute('open');
      document.body.style.overflow=previousOverflow; img.removeAttribute('src'); dimensions=null;
      if(focusBefore?.isConnected)focusBefore.focus({preventScroll:true});
      if(typeof onClose==='function')onClose();
    }
    function open(list,index = 0) {
      if(!Array.isArray(list)||!list.length) return;
      previousList=null;items=list;current=clamp(Number.isInteger(index)?index:0,0,list.length-1);context=false;
      if(!active){
        focusBefore=document.activeElement;previousOverflow=document.body.style.overflow;active=true;
        document.body.style.overflow='hidden';
        if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');
      }
      render();control('close').focus({preventScroll:true});
    }
    dialog.addEventListener('cancel',e=>{e.preventDefault();close();});
    control('close').onclick=close;control('next').onclick=()=>step(1);control('prev').onclick=()=>step(-1);
    control('series').onclick=()=>{
      const item=items[current];
      if(previousList){
        items=previousList.items;current=previousList.index;previousList=null;
      }else{
        const series=getSeries?.(item)||[];
        if(!series.length)return;
        previousList={items,index:current};items=series;
        current=Math.max(0,series.findIndex(photo=>photo.id===item.id));
      }
      context=false;render();
    };
    control('context').onclick=()=>{context=!context;render();};
    control('plus').onclick=()=>changeZoom(zoom*1.6);control('minus').onclick=()=>changeZoom(zoom/1.6);control('fit').onclick=restoreFit;
    function keyboard(e){
      if(!active)return;
      if(e.type==='keyup'){e.stopImmediatePropagation();return;}
      if(e.key==='Tab'){
        const controls = [...dialog.querySelectorAll('button:not(:disabled):not([hidden]),[tabindex="0"]')];
        const first=controls[0],last=controls[controls.length-1];
        if(e.shiftKey && document.activeElement===first){e.preventDefault();last.focus();}
        if(!e.shiftKey && document.activeElement===last){e.preventDefault();first.focus();}
        return;
      }
      if(e.ctrlKey||e.metaKey||e.altKey) return;
      const actions={Escape:close, ArrowLeft:()=>step(-1),ArrowRight:()=>step(1),'+':()=>changeZoom(zoom*1.6),'=':()=>changeZoom(zoom*1.6),'-':()=>changeZoom(zoom/1.6),'0':restoreFit};
      if(actions[e.key]){e.preventDefault();e.stopImmediatePropagation();actions[e.key]();}
      else if(/^[wasdqef]$/i.test(e.key)||['ArrowUp','ArrowDown'].includes(e.key)){e.stopImmediatePropagation();}
    }
    window.addEventListener('keydown',keyboard,true);window.addEventListener('keyup',keyboard,true);
    function setGesture(allowSwipe=false){
      const list=[...pointers.values()];
      if(list.length>=2){
        const [a,b]=list,mid={x:(a.x+b.x)/2,y:(a.y+b.y)/2};
        gesture={kind:'pinch',dist:Math.hypot(a.x-b.x,a.y-b.y)||1,zoom,anchor:imagePoint(mid)};
      }else if(list.length===1){gesture={kind:'pan',start:list[0],left:stage.scrollLeft,top:stage.scrollTop,swipe:allowSwipe && zoom<=1.001};}
      else gesture=null;
      stage.classList.toggle('wsm-grabbing',Boolean(gesture)&&zoom>1.01);
    }
    stage.addEventListener('pointerdown',e=>{
      if(!dimensions||e.button!==0)return;
      pointers.set(e.pointerId,position(e.clientX,e.clientY));stage.setPointerCapture(e.pointerId);setGesture(e.pointerType==='touch');
    });
    stage.addEventListener('pointermove',e=>{
      if(!pointers.has(e.pointerId)||!gesture)return;
      const p=position(e.clientX,e.clientY);pointers.set(e.pointerId,p);
      if(gesture.kind==='pan'){stage.scrollLeft=gesture.left-(p.x-gesture.start.x);stage.scrollTop=gesture.top-(p.y-gesture.start.y);}
      else {
        const [a,b]=pointers.values();const mid={x:(a.x+b.x)/2,y:(a.y+b.y)/2};
        changeZoom(gesture.zoom*Math.hypot(a.x-b.x,a.y-b.y)/gesture.dist,mid,gesture.anchor);
      }
    });
    function endPointer(e){
      if(!pointers.delete(e.pointerId))return;
      if(e.type==='pointerup' && gesture?.swipe){
        const end=position(e.clientX,e.clientY),dx=end.x-gesture.start.x,dy=end.y-gesture.start.y;
        if(Math.abs(dx)>Math.max(44,stage.clientWidth*.09) && Math.abs(dx)>1.6*Math.abs(dy))step(dx<0?1:-1);
      }
      setGesture();
    }
    stage.addEventListener('pointerup',endPointer);stage.addEventListener('pointercancel',endPointer);stage.addEventListener('lostpointercapture',endPointer);
    stage.addEventListener('dblclick',e=>changeZoom(zoom>1.01?1:2.5,position(e.clientX,e.clientY)));
    stage.addEventListener('wheel',e=>{if(e.ctrlKey){e.preventDefault();changeZoom(zoom*Math.exp(-e.deltaY*.01),position(e.clientX,e.clientY));}},{passive:false});
    if(window.ResizeObserver)new ResizeObserver(layout).observe(stage.parentElement);else window.addEventListener('resize',layout);
    return {open,close};
  };
})();
