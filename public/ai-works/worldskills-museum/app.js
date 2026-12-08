(() => {
  const {rooms, photos, closeups, zones = [], chronology = [], chronologyNote = ''} = window.MUSEUM;
  const all = rooms.flatMap(room => room.items);
  const roomByKey = new Map(rooms.map(r => [r.key, r]));
  const byId = new Map(all.map(p => [String(p.id),p]));
  const $ = name => document.getElementById(name);
  const pad = n => String(n).padStart(2,'0');
  const glyph = {
    pin:'<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 0 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
    cube:'<path d="m12 2 9 5v10l-9 5-9-5V7l9-5Zm0 10 9-5M3 7l9 5v10"/>',
    grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    photos:'<rect x="6" y="4" width="15" height="13" rx="1.5"/><path d="M17 20H3V8m3 6 4-4 4 3 2-2 5 4"/><circle cx="16" cy="8" r="1"/>',
    search:'<circle cx="10" cy="10" r="6.5"/><path d="m15 15 5 5"/>',
    home:'<path d="m3 11 9-8 9 8m-3-2v11h-5v-6h-3v6H6V9"/>',
    expand:'<path d="M3 9V3h6m6 0h6v6M3 15v6h6m12-6v6h-6"/>',
    close:'<path d="m5 5 14 14M19 5 5 19"/>'
  };
  document.querySelectorAll('[data-icon]').forEach(el => {
    el.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">'+glyph[el.dataset.icon]+'</svg>';
  });
  const make = (tag, cls, text) => {const el=document.createElement(tag);if(cls)el.className=cls;if(text!=null)el.textContent=text;return el;};
  const photoImg = (item,alt) => { const img=make('img');img.src=item.thumb;img.alt=alt??item.title;img.loading='lazy';img.decoding='async';return img; };
  const reader = window.createPhotoViewer({getSeries(item){return groupsBySeries.get(seriesKey(item)) || [];},onClose(){ if(!$('space').hidden) focusStage(); }});
  function read(items, item){scene?.stop();reader.open(items,Math.max(0,items.indexOf(item)));}
  let scene = null, currentRoom = rooms[0], page='home', noteTimer, heroIdx=-1, archiveToken=null, lastPos;
  const focusStage = () => $('sceneHost').querySelector('.wsm-scene')?.focus({preventScroll:true});
  const heroSlides = ['transport', 'construction', 'bionics']
    .map(key => roomByKey.get(key)).filter(Boolean)
    .map(room => ({item: byId.get(String(room.cover)) || room.items[0], room})).filter(slide => slide.item);
  function showHero(index) {
    const slide = heroSlides[index];
    if (!slide) return;
    heroIdx = index;
    $('heroImage').style.backgroundImage = 'url("' + slide.item.src + '")';
    $('heroImage').setAttribute('aria-label', slide.item.title);
    $('heroCaption').textContent = slide.item.title;
    [...$('slides').children].forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  }
  heroSlides.forEach(({item}, index) => {
    const button = make('button','slide-dot');
    button.setAttribute('aria-label','显示封面照片：'+item.title);
    button.title = item.title;
    button.onclick = () => showHero(index);
    $('slides').append(button);
  });
  $('roomCount').textContent = rooms.length;
  $('photoCount').textContent = photos;

  const chapters = [
    {key:'arrival', title:'入馆与赛事历史', rooms:['museum','history','competition']},
    {key:'skills', title:'走进技能赛项', rooms:['transport','manufacturing','mechatronics','construction','creative','services','digital']},
    {key:'learning', title:'技术变迁与技能学习', rooms:['sustainable','future','bionics','education']},
    {key:'riverside', title:'参访纪念与滨江', rooms:['souvenirs','riverside']}
  ];
  const chapterByRoom = new Map(chapters.flatMap(chapter => chapter.rooms.map(key => [key,chapter])));
  const remaining = rooms.filter(room => !chapterByRoom.has(room.key));
  if (remaining.length) {
    const additional = {key:'more', title:'更多展区', rooms:remaining.map(room => room.key)};
    chapters.push(additional);
    remaining.forEach(room => chapterByRoom.set(room.key,additional));
  }
  for (const chapter of chapters) {
    const members = chapter.rooms.map(key => roomByKey.get(key)).filter(Boolean);
    if (!members.length) continue;
    const nav = make('a', 'directory-jump', chapter.title);
    nav.href = '#rooms/'+chapter.key;
    nav.addEventListener('click', event => {
      if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && location.hash === nav.hash) {
        event.preventDefault();
        route();
      }
    });
    $('directoryNav').append(nav);
    const section = make('section','directory-group');
    section.id = 'chapter-'+chapter.key;
    const heading = make('h3','directory-title',chapter.title);
    heading.tabIndex = -1;
    const grid = make('div','room-grid');
    grid.dataset.size = members.length;
    for (const room of members) {
      const index = rooms.indexOf(room);
      const cover = byId.get(String(room.cover)) || room.items[0];
      const link = make('a','room-card');
      link.href = '#room/'+room.key;
      link.setAttribute('aria-label','进入'+room.title+'三维展厅');
      const picture = make('div','room-image');
      picture.append(photoImg(cover,''),make('span','room-tag','展厅 '+pad(index+1)));
      const title = make('div','room-card-title');
      title.append(make('h4','',room.title),make('span','room-size',room.items.filter(isOriginal).length+' 张实拍'));
      link.append(picture,title);
      grid.append(link);
      const button = make('button');
      button.dataset.room = room.key;
      button.append(photoImg(cover,''),make('strong','',room.title),make('small','',pad(index+1)));
      button.onclick = () => {
        closeDirectory();
        if (currentRoom.key === room.key && page === 'space') focusStage();
        else location.hash = 'room/'+room.key;
      };
      $('roomLinks').append(button);
    }
    section.append(heading,grid);
    $('roomGrid').append(section);
  }
  const parsedCloseups=closeups.map(id=>byId.get(String(id))).filter(Boolean);
  parsedCloseups.forEach(p=>{const b=make('button','read-row');b.append(make('span','',p.title),make('small','','展牌原文 ⊕'));b.onclick=()=>read(parsedCloseups,p);$('readList').append(b);});
  const zoneMap = new Map(zones.map(zone => [zone.key, zone]));
  const eventTerms = new Map();
  const events = chronology
    .filter(event => Number.isFinite(Number(event.year)) && byId.has(String(event.photoId)))
    .slice().sort((a,b) => a.year-b.year);
  for (const event of events) {
    const ids=[event.photoId,...(event.relatedPhotoIds||[])];
    for(const id of ids) eventTerms.set(String(id), (eventTerms.get(String(id))||'') + ' ' + event.year+'年 '+event.label+' '+(event.note||''));
  }
  function isOriginal(item) {
    return item.kind ? item.kind === 'photo' : !item.contextSrc;
  }
  function normalized(value) {
    return String(value ?? '').normalize('NFKC').toLowerCase();
  }
  function byShot(a,b) {
    return (a.shotAt || '9999').localeCompare(b.shotAt || '9999')
      || String(a.source).localeCompare(String(b.source),'en',{numeric:true})
      || String(a.id).localeCompare(String(b.id),'en',{numeric:true});
  }
  function summarize(list) {
    const originals = list.filter(isOriginal).length;
    const frames = list.filter(item => item.kind === 'video-frame').length;
    const crops = list.length - originals - frames;
    return [originals && originals+' 张实拍照片', crops && crops+' 幅展牌局部', frames && frames+' 帧录像画面'].filter(Boolean).join(' · ') || '0 张照片';
  }
  const originals = all.filter(isOriginal).sort(byShot);
  const zoneOrder = new Map(zones.flatMap(zone => zone.ids.map((id,i) => [String(id),i])));
  const searchText = new Map(all.map(p => {
    const fields = [p.title,p.detail,p.source,p.roomTitle,p.zoneTitle,p.series,p.shotAt,
      ...(p.years || []).map(year=>year+'年'),eventTerms.get(String(p.id))];
    return [p.id,fields.filter(Boolean).map(field=>normalized(field).replace(/\s+/g,'')).join(' ')];
  }));
  const groupsBySeries = new Map();
  const seriesKey = p => p.series ? p.zoneKey+'|'+p.series : '';
  for (const p of originals) {
    const key = seriesKey(p);
    if (!key) continue;
    if (!groupsBySeries.has(key)) groupsBySeries.set(key,[]);
    groupsBySeries.get(key).push(p);
  }
  $('filter').append(new Option('全部技能主题',''), ...rooms.map(r => new Option(r.title,r.key)));
  $('zoneFilter').append(new Option('全部参观区域',''), ...zones.map(z => new Option(z.title,z.key)));
  const modeHints = {
    time:'按相机记录的拍摄时间先后排列。同一秒内的照片按原文件编号排列。',
    area:'按当天的参观路线排列区域，每一区内依次展开沿途拍摄的照片。',
    theme:'按展厅主题和展墙顺序浏览。展牌局部保留了返回整面展墙的入口。'
  };
  let archiveMode = 'time';
  function renderIndex() {
    const terms = normalized($('search').value).trim().split(/\s+/).filter(Boolean);
    const zoneKey = $('zoneFilter').value;
    const roomKey = $('filter').value;
    const pool = archiveMode === 'theme' ? all : originals;
    const list = pool.filter(p => (!zoneKey || p.zoneKey===zoneKey) && (!roomKey || p.roomKey===roomKey)
      && terms.every(term => searchText.get(p.id).includes(term)));
    const groups = new Map();
    const addGroup = (key,title,description='') => groups.set(key,{title,description,items:[]});
    if (archiveMode === 'area') zones.forEach(z => addGroup(z.key,z.title,z.description));
    if (archiveMode === 'theme') rooms.forEach(r => addGroup(r.key,r.title,r.description));
    for (const p of list) {
      let key;
      if (archiveMode === 'time') {
        key = p.shotAt ? p.shotAt.slice(0,13) : '时间未记录';
        if (!groups.has(key)) addGroup(key,p.shotAt ? key.slice(0,10)+' · '+key.slice(11)+':00–'+key.slice(11)+':59' : key);
      } else {
        key = archiveMode==='area' ? p.zoneKey : p.roomKey;
        if (!groups.has(key)) addGroup(key,archiveMode==='area' ? p.zoneTitle : p.roomTitle);
      }
      groups.get(key).items.push(p);
    }
    const populated = [...groups.values()].filter(group => group.items.length);
    if (archiveMode === 'area') {
      populated.forEach(g => g.items.sort((a,b) => (zoneOrder.get(String(a.id)) ?? Infinity)-(zoneOrder.get(String(b.id)) ?? Infinity) || byShot(a,b)));
    }
    const viewingList = populated.flatMap(group=>group.items);
    const fragment = document.createDocumentFragment();
    const jumpBar = make('nav','archive-jump');
    jumpBar.setAttribute('aria-label','跳到组别');
    for (const group of populated) {
      const section = make('section','photo-group');
      const heading = make('div','photo-group-heading');
      const title = make('h2','',group.title);
      title.tabIndex = -1;
      heading.append(title,make('span','group-total',summarize(group.items)));
      section.append(heading);
      if (group.description) section.append(make('p','group-description',group.description));
      const grid = make('div','photo-grid');
      for (const p of group.items) {
        const entry = make('article','index-entry');
        const b = make('button','photo-card');
        const clock = p.shotAt?.slice(11,19);
        const sub = [archiveMode==='theme' ? p.zoneTitle : p.roomTitle, clock, p.kind === 'video-frame' ? '录像画面' : !isOriginal(p) ? '展牌局部' : ''].filter(Boolean);
        b.append(photoImg(p,''),make('b','',p.title),make('small','',sub.join(' · ')));
        b.onclick=()=>read(viewingList,p);
        entry.append(b);
        const sequence = groupsBySeries.get(seriesKey(p));
        if (sequence?.length>1 && isOriginal(p)) {
          const seriesButton=make('button','series-link', '同组连看 · '+sequence.length+' 张');
          seriesButton.setAttribute('aria-label','连续查看'+p.series+'的'+sequence.length+'张照片，从'+p.title+'开始');
          seriesButton.onclick=()=>read(sequence,p);
          entry.append(seriesButton);
        }
        grid.append(entry);
      }
      section.append(grid);
      fragment.append(section);
      if (archiveMode!=='time' && populated.length>1) {
        const jump=make('button','',group.title);
        jump.onclick=()=>{title.focus({preventScroll:true});title.scrollIntoView({block:'start'});};
        jumpBar.append(jump);
      }
    }
    $('photoGrid').replaceChildren(fragment);
    if (jumpBar.childElementCount) {
      const jumps = make('details','archive-contents');
      jumps.append(make('summary','',archiveMode==='area' ? '跳到参观区域' : '跳到技能主题'),jumpBar);
      $('photoGrid').prepend(jumps);
    }
    $('archiveHint').textContent=modeHints[archiveMode];
    $('resultCount').textContent=summarize(viewingList);
    $('empty').hidden=list.length>0;
    document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===archiveMode)));
  }
  $('archiveModes').addEventListener('click', e => {
    const b=e.target.closest('[data-mode]');
    if (!b) return;
    archiveMode=b.dataset.mode;
    renderIndex();
  });
  $('search').oninput=renderIndex;
  $('filter').onchange=$('zoneFilter').onchange=renderIndex;
  $('clearSearch').onclick=()=>{$('search').value='';$('filter').value='';$('zoneFilter').value='';renderIndex();};

  let timelineReady = false;
  function renderTimeline() {
    if (timelineReady) return;
    timelineReady=true;
    if (!events.length) {
      $('timelineRows').append(make('p','empty','暂未收录可核对的年表照片。'));
      return;
    }
    if (chronologyNote) {
      const note = make('p','chron-reading-note',chronologyNote);
      $('decades').before(note);
    }
    const firstPhoto = byId.get(String(events[0].photoId));
    const latestYear = events[events.length-1].year;
    $('timelineRange').textContent=events[0].year+' — '+latestYear;
    if (roomByKey.has(firstPhoto.roomKey)) {
      const hallLink = make('a','chron-hall-link','进入年表照片所在展厅');
      hallLink.href='#room/'+firstPhoto.roomKey;
      $('timelineFoot').append(hallLink);
    }
    const byDecade = new Map();
    for (const event of events) {
      const decade = Math.floor(event.year/10)*10;
      if (!byDecade.has(decade)) byDecade.set(decade,[]);
      byDecade.get(decade).push(event);
    }
    // Keep the event's own year and caption visible when several entries share a source.
    const plates = events.map(event => {
      const photo = byId.get(String(event.photoId));
      const plate = Object.create(photo);
      plate.title = event.year+' · '+event.label;
      plate.detail = [event.note,photo.detail].filter(Boolean).join(' ');
      return plate;
    });
    const index = new Map(events.map((event,i)=>[event,i]));
    const showEvent = event => read(plates, plates[index.get(event)]);
    const recent = events.find(e => Number(e.year)>=2005);
    if (recent) {
      const jump=make('button','recent-jump','自 2005 年起');
      jump.onclick=()=>$('chrono-year-'+recent.year)?.scrollIntoView({block:'start'});
      $('decades').append(jump);
    }
    const usedYears = new Set();
    for (const [decade,entries] of byDecade) {
      const period=make('section','chron-period');
      period.id='chrono-decade-'+decade;
      const heading=make('h2','chron-heading',decade+' 年代');
      period.append(heading);
      const columns=make('div','chron-columns');
      const lead=entries[0];
      const leadPhoto=byId.get(String(lead.photoId));
      const figure=make('button','chron-figure');
      figure.setAttribute('aria-label','放大查看'+leadPhoto.title);
      figure.append(photoImg(leadPhoto,''),make('span','',leadPhoto.title));
      figure.onclick=()=>showEvent(lead);
      const list=make('ol','chron-events');
      for (const event of entries) {
        const item=make('li','chron-event');
        const year=Number(event.year);
        if (!usedYears.has(year)) {item.id='chrono-year-'+year;usedYears.add(year);}
        item.append(make('span','chron-year',String(year)));
        const body=make('div','chron-body');
        body.append(make('h3','',event.label));
        if (event.note) body.append(make('p','',event.note));
        const photo=byId.get(String(event.photoId));
        if (event.sourceUrl) {
          const source = make('a','chron-source','WorldSkills 官方赛事档案');
          source.href = event.sourceUrl;
          source.target = '_blank';
          source.rel = 'noopener noreferrer';
          body.append(source);
        }
        const ref=make('button','chron-source',(event.photoLabel || '查看展签')+' · '+photo.source);
        ref.onclick=()=>showEvent(event);
        body.append(ref);
        const related = [...new Set((event.relatedPhotoIds || []).map(String))]
          .filter(id=>id!==String(event.photoId)).map(id=>byId.get(id)).filter(Boolean);
        if (related.length) {
          const extra = make('button','chron-related','同年相关照片 · '+related.length+' 张');
          extra.title = related.map(p=>p.title).join('、');
          extra.onclick = ()=>read(related,related[0]);
          body.append(extra);
        }
        item.append(body);
        list.append(item);
      }
      columns.append(figure,list);period.append(columns);
      $('timelineRows').append(period);
      const jump=make('button','',decade+' 年代');
      jump.onclick=()=>period.scrollIntoView({block:'start'});
      $('decades').append(jump);
    }
  }
  function closeDirectory(){if($('roomDialog').open)$('roomDialog').close();$('roomsMenu').setAttribute('aria-expanded','false');}
  $('roomsMenu').onclick=()=>{scene?.stop();$('roomsMenu').setAttribute('aria-expanded','true');$('roomDialog').showModal();};
  $('roomDialog').addEventListener('close',()=>{$('roomsMenu').setAttribute('aria-expanded','false');});
  $('closeRoomDialog').onclick=closeDirectory;$('roomDialog').addEventListener('click',e=>{if(e.target===$('roomDialog')){const box=$('roomDialog').getBoundingClientRect();if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)closeDirectory();}});
  $('roomPhotos').onclick=()=>location.hash='archive/'+currentRoom.key;
  $('homePos').onclick=()=>{scene?.home();markExhibit('');focusStage();};
  function setFullLabel(){const full=Boolean(document.fullscreenElement)||$('stageWrap').classList.contains('css-full');const text=full?'退出全屏':'全屏漫游';$('expand').setAttribute('aria-label',text);$('expand').title=text;scene?.resize();}
  $('expand').onclick=async()=>{const wrap=$('stageWrap');if(document.fullscreenElement)await document.exitFullscreen();else if(wrap.classList.contains('css-full'))wrap.classList.remove('css-full');else{try{if(!wrap.requestFullscreen)throw Error();await wrap.requestFullscreen();}catch{wrap.classList.add('css-full');}}setFullLabel();focusStage();};
  document.addEventListener('fullscreenchange',setFullLabel);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.querySelector('dialog[open]')&&$('stageWrap').classList.contains('css-full')){$('stageWrap').classList.remove('css-full');setFullLabel();}});
  const moves={up:[1,0],down:[-1,0],sideleft:[0,-1],sideright:[0,1]};
  document.querySelectorAll('[data-step]').forEach(b=>{
    let frame=0,t0=0,down=false;
    const step=d=>{const k=b.dataset.step;if(k==='right'||k==='left')scene?.turn((k==='right'?1:-1)*d*.57);else scene?.move(moves[k][0]*d,moves[k][1]*d);};
    const loop=t=>{if(!down)return;if(t0)step(Math.min(.06,(t-t0)/1000)*2.6);t0=t;frame=requestAnimationFrame(loop);};
    const stop=()=>{down=false;cancelAnimationFrame(frame);t0=0;};
    b.onpointerdown=e=>{if(e.button!==0)return;e.preventDefault();b.setPointerCapture(e.pointerId);step(.24);down=true;frame=requestAnimationFrame(loop);};
    b.onpointerup=b.onpointercancel=b.onlostpointercapture=stop;b.onclick=e=>{if(e.detail===0)step(.55);focusStage();};
    window.addEventListener('blur',stop);
  });
  // A plan of the actual room shows the viewer's current position and sight line.
  const mapWrap=make('div','map-wrap'), mapToggle=make('button','map-toggle','展厅平面图'), mapPanel=make('div','map-panel'), mapCanvas=make('canvas');
  mapCanvas.width=270;mapCanvas.height=346;mapCanvas.setAttribute('aria-label','展室示意图，橙色标记为当前位置');mapToggle.setAttribute('aria-expanded','false');
  mapPanel.hidden=true;mapPanel.append(mapCanvas);mapWrap.append(mapPanel,mapToggle);$('stageWrap').append(mapWrap);
  mapToggle.onclick=()=>{mapPanel.hidden=!mapPanel.hidden;mapToggle.setAttribute('aria-expanded',String(!mapPanel.hidden));if(!mapPanel.hidden)drawPlan();};
  function drawPlan(){if(mapPanel.hidden||!scene||!lastPos)return;const m=scene.getMap(),ctx=mapCanvas.getContext('2d'),W=270,H=346;
    const scale=Math.min((W-30)/(2*m.half),(H-30)/(m.entrance-m.end)),left=(W-2*m.half*scale)/2,top=(H-(m.entrance-m.end)*scale)/2;
    const X=x=>left+(x+m.half)*scale,Y=z=>top+(z-m.end)*scale;
    ctx.clearRect(0,0,W,H);ctx.fillStyle='#e5e2d7';ctx.fillRect(left,top,2*m.half*scale,(m.entrance-m.end)*scale);ctx.lineWidth=3;ctx.strokeStyle='#92988a';ctx.strokeRect(left,top,2*m.half*scale,(m.entrance-m.end)*scale);
    ctx.fillStyle='#a0a595';for(const a of m.walls)ctx.fillRect(X(a.x1),Y(a.z1),(a.x2-a.x1)*scale,(a.z2-a.z1)*scale);
    ctx.fillStyle='#48564b';for(const p of m.positions){ctx.beginPath();ctx.arc(X(p.cx),Y(p.cz),3.5,0,2*Math.PI);ctx.fill();}
    ctx.save();ctx.translate(X(lastPos.x),Y(lastPos.z));ctx.rotate(lastPos.yaw);ctx.fillStyle='#e35426';ctx.beginPath();ctx.moveTo(0,-11);ctx.lineTo(6,6);ctx.lineTo(0,3);ctx.lineTo(-6,6);ctx.closePath();ctx.fill();ctx.restore();
  }
  const locate = make('select');
  locate.setAttribute('aria-labelledby','guideTitle');
  const locateWrap = make('label','select-wrap locate');
  locateWrap.append(locate);
  $('nearby').append(locateWrap);
  function markExhibit(id) {
    locate.value = id;
    const wallItems = window.getMuseumWallItems(currentRoom);
    const selected = id ? wallItems.findIndex(item => String(item.id) === id) : -1;
    for (const frame of $('sceneHost').querySelectorAll('.wsm-work')) {
      frame.classList.toggle('is-located',Number(frame.dataset.exhibit) === selected);
    }
    for (const button of $('guideList').children) button.setAttribute('aria-pressed',String(button.dataset.photo === id));
  }
  function locateExhibit(id) {
    if (id) scene?.goTo(id);
    else scene?.home();
    markExhibit(id);
    focusStage();
  }
  locate.onchange = () => locateExhibit(locate.value);
  function showSpace(r){
    const wallItems = window.getMuseumWallItems(r);
    currentRoom=r;
    if(!scene)scene=window.createMuseumScene({host:$('sceneHost'),onSelect:item=>{markExhibit(String(item.id));read(window.getMuseumWallItems(currentRoom),item);},onMove:p=>{lastPos=p;drawPlan();},onError:()=>{$('sceneNote').textContent='可从“本厅照片”继续参观';}});
    const i = rooms.indexOf(r);
    const chapter = chapterByRoom.get(r.key);
    $('spaceTitle').textContent = r.title;
    $('spaceNumber').textContent = pad(i+1)+' / '+pad(rooms.length);
    $('roomChapter').href = '#rooms/'+chapter.key;
    $('roomChapter').textContent = chapter.title;
    $('roomDescription').textContent = r.description;
    $('roomTimeline').hidden = !['history','competition'].includes(r.key);
    const previous = rooms[i-1], next = rooms[i+1];
    $('prevRoom').href = previous ? '#room/'+previous.key : '#rooms';
    $('prevRoom').textContent = previous ? '← 上一厅' : '← 展区目录';
    $('prevRoom').title = previous ? previous.title : '展区目录';
    $('nextRoom').href = next ? '#room/'+next.key : '#rooms';
    $('nextRoom').textContent = next ? '下一厅 · '+next.title+' →' : '回到展区目录 →';
    locate.replaceChildren(new Option('本厅入口 · 选择展品…',''),...wallItems.map((p,index)=>new Option(pad(index+1)+' · '+p.title,p.id)));
    const guide = wallItems.map((p,index) => {
      const button = make('button','guide-item');
      button.dataset.photo = String(p.id);
      button.setAttribute('aria-pressed','false');
      button.setAttribute('aria-label','在展厅中定位到'+p.title);
      button.append(make('span','guide-order',pad(index+1)),photoImg(p,''),make('span','guide-item-title',p.title));
      button.onclick = () => locateExhibit(button.dataset.photo);
      return button;
    });
    $('guideList').replaceChildren(...guide);
    $('guideList').scrollTop = 0;
    document.querySelectorAll('#roomLinks button').forEach(b=>b.classList.toggle('active',b.dataset.room===r.key));
    mapPanel.hidden=true;mapToggle.setAttribute('aria-expanded','false');$('sceneNote').classList.remove('fade');$('sceneNote').textContent='拖动画面环顾，点照片看大图';scene.showRoom(r);clearTimeout(noteTimer);noteTimer=setTimeout(()=>$('sceneNote').classList.add('fade'),5600);
    requestAnimationFrame(()=>{scene.resize();focusStage();});
  }
  function route(){
    const [type,slug]=location.hash.slice(1).split('/');
    page=type==='room'?'space':type==='archive'?'archive':type==='timeline'?'timeline':'home';
    if(document.querySelector('.wsm-reader[open]'))reader.close();closeDirectory();scene?.stop();
    for(const k of ['home','space','archive','timeline'])$(k).hidden=k!==page;
    document.querySelectorAll('[data-page]').forEach(a=>{if(a.dataset.page===page)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
    if(page==='space'){showSpace(roomByKey.get(slug)||rooms[0]);}
    if(page==='archive'){
      if(archiveToken!==location.hash){
        const roomLink=roomByKey.has(slug);
        archiveMode=roomLink?'theme':'time';$('filter').value=roomLink?slug:'';
        $('zoneFilter').value='';$('search').value='';archiveToken=location.hash;
      }
      renderIndex();
    }else archiveToken=null;
    if(page==='timeline')renderTimeline();
    if(page==='home'&&heroIdx===-1)showHero(0);
    document.title=(page==='space'?currentRoom.title+' · ':page==='archive'?'照片索引 · ':page==='timeline'?'世界技能大赛大事年表 · ':'')+'技能现场 · 世界技能博物馆摄影展';
    if (type === 'rooms') {
      const chapter = $('chapter-'+slug);
      requestAnimationFrame(() => {
        const target = chapter || $('rooms');
        const focus = chapter?.querySelector('.directory-title') || target;
        focus.focus({preventScroll:true});
        target.scrollIntoView({behavior:'instant'});
      });
    } else window.scrollTo({top:0,behavior:'instant'});
  }
  window.addEventListener('hashchange',route);route();
})();
