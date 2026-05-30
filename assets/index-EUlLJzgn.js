(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=n(s);fetch(s.href,o)}})();const at=[{id:"seed-1",title:"K-Glow Cyberbeat",creator:"Haneul_AI",wallet:"0x71C...8e9A",type:"music",genre:"K-pop",prompt:"Futuristic fast-paced K-pop anthem with traditional Gayageum strings and heavy neon sub-bass synth drops.",mediaUrl:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",thumbnail:"https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&auto=format&fit=crop&q=80",votes:245,timestamp:Date.now()-36e5*24},{id:"seed-2",title:"Neo Seoul Nights",creator:"MinJi_Dream",wallet:"0x3Fa...2b1C",type:"video",style:"Cinematic",prompt:"Breathtaking cinematic drone sweep over a futuristic neo-Seoul glowing in purple and neon mint, hovering skycars darting between skyscrapers.",mediaUrl:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",thumbnail:"https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=600&auto=format&fit=crop&q=80",votes:412,timestamp:Date.now()-36e5*18},{id:"seed-3",title:"Hanbok Sonata",creator:"JeongWoo_Music",wallet:"0x9dE...44fA",type:"music",genre:"Ballad",prompt:"Emotional piano-led K-ballad backed by deep sweeping Haegeum violins and atmospheric vocal pads.",mediaUrl:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",thumbnail:"https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=600&auto=format&fit=crop&q=80",votes:128,timestamp:Date.now()-36e5*12},{id:"seed-4",title:"Gwanghwamun Gateways",creator:"K-Toonist",wallet:"0x8B3...e215",type:"video",style:"Anime",prompt:"Gorgeously animated K-anime scene of Gwanghwamun palace gate slowly rippling into a glowing digital portal under a cherry blossom breeze.",mediaUrl:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",thumbnail:"https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80",votes:319,timestamp:Date.now()-36e5*4}];let r=[],u=[],d=null,C="latest",v=null,p=null,y=null,M=null;const U=document.getElementById("homePage"),D=document.getElementById("aiStudioPage"),N=document.getElementById("faqPage"),z=document.getElementById("navHome"),W=document.getElementById("navFaq"),F=document.getElementById("navStudio"),K=document.getElementById("homeTotalVotes"),Z=document.getElementById("studioMusicPrompt"),nt=document.getElementById("studioMusicGenre"),k=document.getElementById("btnGenerateMusicStudio"),w=document.getElementById("studioMusicOutputCard"),Q=document.getElementById("studioVideoPrompt"),dt=document.getElementById("studioVideoStyle"),$=document.getElementById("btnGenerateVideoStudio"),S=document.getElementById("studioVideoOutputCard"),lt=document.getElementById("homeSubmissionsGrid"),rt=document.getElementById("studioSubmissionsGrid"),T=document.getElementById("homeSortLatestBtn"),V=document.getElementById("homeSortVotedBtn"),H=document.getElementById("studioSortLatestBtn"),P=document.getElementById("studioSortVotedBtn"),E=document.getElementById("uploadModal"),ct=document.getElementById("uploadModalClose"),ut=document.getElementById("uploadForm"),X=document.getElementById("uploadTitle"),Y=document.getElementById("uploadNickname"),tt=document.getElementById("uploadWallet"),mt=document.getElementById("btnCancelUpload"),x=document.getElementById("detailModal"),pt=document.getElementById("detailModalClose"),vt=document.getElementById("detailModalContent");function gt(){const e=localStorage.getItem("woori_submissions");e?r=JSON.parse(e):(r=[...at],localStorage.setItem("woori_submissions",JSON.stringify(r)));const t=localStorage.getItem("woori_voted");t&&(u=JSON.parse(t)),window.addEventListener("hashchange",_),_(),ht(),A()}function _(){const e=window.location.hash||"#/";m(),U.classList.remove("active"),D.classList.remove("active"),N.classList.remove("active"),z.classList.remove("active"),W.classList.remove("active"),F.classList.remove("active"),e==="#/ai-studio"?(D.classList.add("active"),F.classList.add("active"),f("studio")):e==="#/faq"?(N.classList.add("active"),W.classList.add("active")):(U.classList.add("active"),z.classList.add("active"),f("home")),window.scrollTo({top:0,behavior:"instant"})}function ht(){k.addEventListener("click",()=>j("music")),$.addEventListener("click",()=>j("video")),T.addEventListener("click",()=>B("latest","home")),V.addEventListener("click",()=>B("voted","home")),H.addEventListener("click",()=>B("latest","studio")),P.addEventListener("click",()=>B("voted","studio")),ct.addEventListener("click",b),mt.addEventListener("click",b),ut.addEventListener("submit",wt),pt.addEventListener("click",I),E.addEventListener("click",e=>{e.target===E&&b()}),x.addEventListener("click",e=>{e.target===x&&I()}),window.addEventListener("keydown",e=>{e.key==="Escape"&&(b(),I())})}const J={"K-pop":{url:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",thumb:"https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&auto=format&fit=crop&q=80",titleSuffix:"Neon Idol Synthbeat"},Ballad:{url:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",thumb:"https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=600&auto=format&fit=crop&q=80",titleSuffix:"Autumn Sonata Plucks"},"Hip-hop":{url:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",thumb:"https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=600&auto=format&fit=crop&q=80",titleSuffix:"Hongdae Cypher Beat"},OST:{url:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",thumb:"https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&auto=format&fit=crop&q=80",titleSuffix:"Historical Dynasty Pluck"},"R&B":{url:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",thumb:"https://images.unsplash.com/photo-1487180142328-054b783fc471?w=600&auto=format&fit=crop&q=80",titleSuffix:"Midnight Soul Chillout"}},R={Cinematic:{url:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",thumb:"https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=600&auto=format&fit=crop&q=80",titleSuffix:"Seoul Skyline Glow"},Anime:{url:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",thumb:"https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80",titleSuffix:"Blossom Petals Portal"},Realistic:{url:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",thumb:"https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&auto=format&fit=crop&q=80",titleSuffix:"Hanok Alleyway Drift"},"Retro Korean":{url:"https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",thumb:"https://images.unsplash.com/photo-1542204172-e7052809f85e?w=600&auto=format&fit=crop&q=80",titleSuffix:"Vintage Seoul VHS"}};function j(e){if(m(),e==="music"){const t=Z.value.trim();if(!t){alert("Please enter a description for your K-Culture music first.");return}k.disabled=!0,w.innerHTML=`
      <div class="loader-wrapper">
        <div class="spinner-neon"></div>
        <div class="loader-status">Composing your track...</div>
      </div>
    `,setTimeout(()=>{k.disabled=!1;const n=nt.value,i=J[n]||J["K-pop"];d={type:"music",prompt:t,genreOrStyle:n,mediaUrl:i.url,thumbnail:i.thumb,titleSuffix:i.titleSuffix},ft()},2200)}else{const t=Q.value.trim();if(!t){alert("Please enter a description for your K-Culture video first.");return}$.disabled=!0,S.innerHTML=`
      <div class="loader-wrapper">
        <div class="spinner-neon"></div>
        <div class="loader-status">Rendering your video...</div>
      </div>
    `,setTimeout(()=>{$.disabled=!1;const n=dt.value,i=R[n]||R.Cinematic;d={type:"video",prompt:t,genreOrStyle:n,mediaUrl:i.url,thumbnail:i.thumb,titleSuffix:i.titleSuffix},yt()},2200)}}function ft(){w.classList.add("active-result"),w.innerHTML=`
    <div class="custom-audio-player" style="animation: fadeIn 0.4s ease;">
      <div class="player-header">
        <img class="mini-thumb" src="${d.thumbnail}" alt="Audio Cover">
        <div class="track-meta">
          <div class="track-title-mini">${d.genreOrStyle} - ${d.titleSuffix}</div>
          <div class="track-creator-mini">Generative AI Music Track</div>
        </div>
      </div>
      
      <!-- Audio Waveform lines -->
      <div class="waveform-container" id="studioWaveformGen">
        ${Array.from({length:24},()=>'<div class="wave-bar"></div>').join("")}
      </div>

      <div class="player-controls">
        <button class="btn-play-pause" id="btnPlayPauseStudio">
          <svg viewBox="0 0 24 24" id="playIconStudio"><path d="M8 5v14l11-7z"/></svg>
        </button>
        <div class="timeline-wrap">
          <span id="curTimeStudio">0:00</span>
          <input type="range" class="custom-range" id="timelineStudio" min="0" max="100" value="0">
          <span id="durTimeStudio">0:00</span>
        </div>
      </div>
    </div>
    
    <audio id="audioElementStudio" src="${d.mediaUrl}"></audio>

    <div class="generator-actions">
      <button class="btn-neon btn-mint" style="width: 100%;" id="btnUploadStudioTrigger">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>
        <span>Submit to Competition</span>
      </button>
    </div>
  `,bt(),document.getElementById("btnUploadStudioTrigger").addEventListener("click",ot)}function yt(){S.classList.add("active-result"),S.innerHTML=`
    <div class="custom-video-player-wrap" style="animation: fadeIn 0.4s ease;">
      <video id="videoElementStudio" src="${d.mediaUrl}" loop controls playsinline autoplay></video>
    </div>
    <div class="generator-actions">
      <button class="btn-neon btn-mint" style="width: 100%;" id="btnUploadStudioTrigger">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>
        <span>Submit to Competition</span>
      </button>
    </div>
  `,document.getElementById("btnUploadStudioTrigger").addEventListener("click",ot)}function bt(){const e=document.getElementById("audioElementStudio"),t=document.getElementById("btnPlayPauseStudio"),n=document.getElementById("playIconStudio"),i=document.getElementById("timelineStudio"),s=document.getElementById("curTimeStudio"),o=document.getElementById("durTimeStudio"),a=document.getElementById("studioWaveformGen");e.addEventListener("loadedmetadata",()=>{o.textContent=g(e.duration)}),e.readyState>=1&&(o.textContent=g(e.duration)),t.addEventListener("click",()=>{et(e,t,n,a,i,s)}),i.addEventListener("input",()=>{const l=i.value/100*e.duration;e.currentTime=l,s.textContent=g(l)}),e.addEventListener("ended",m)}function et(e,t,n,i,s,o){v&&v!==e&&m(),v=e,p=t,y=i,e.paused?(e.play(),t.classList.add("playing"),t.style.background="#6d28d9",t.style.boxShadow="var(--shadow-neon-purple)",n.innerHTML='<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>',i.classList.add("playing"),q(i,!0),M=setInterval(()=>{if(!e.paused){const a=e.currentTime/e.duration*100;s.value=a||0,o.textContent=g(e.currentTime)}},250)):(e.pause(),t.classList.remove("playing"),t.style.background="var(--color-mint)",t.style.boxShadow="var(--shadow-neon-mint)",n.innerHTML='<path d="M8 5v14l11-7z"/>',i.classList.remove("playing"),q(i,!1),clearInterval(M))}function m(){if(v&&(v.pause(),v.currentTime=0),p){p.classList.remove("playing"),p.style.background="var(--color-mint)",p.style.boxShadow="var(--shadow-neon-mint)";const e=p.querySelector("svg");e&&(e.innerHTML='<path d="M8 5v14l11-7z"/>')}y&&(y.classList.remove("playing"),q(y,!1)),clearInterval(M),v=null,p=null,y=null}function q(e,t){e.querySelectorAll(".wave-bar").forEach((i,s)=>{if(t){const o=Math.sin(s*.5)*20+40;i.style.height=`${o}%`,i.style.animationDelay=`${s*.04}s`}else i.style.height="15%",i.style.animationDelay="0s"})}function g(e){if(isNaN(e))return"0:00";const t=Math.floor(e/60),n=Math.floor(e%60);return`${t}:${n<10?"0":""}${n}`}function ot(){d&&(X.value=`${d.genreOrStyle} ${d.titleSuffix}`,Y.value="",tt.value="",E.classList.add("open"))}function b(){E.classList.remove("open")}function wt(e){e.preventDefault();const t=X.value.trim(),n=Y.value.trim(),i=tt.value.trim()||"No Wallet";if(!t||!n){alert("Please enter a valid title and creator nickname.");return}const s={id:`submission-${Date.now()}`,title:t,creator:n,wallet:i.length>10?`${i.substring(0,5)}...${i.substring(i.length-4)}`:i,type:d.type,genre:d.type==="music"?d.genreOrStyle:void 0,style:d.type==="video"?d.genreOrStyle:void 0,prompt:d.prompt,mediaUrl:d.mediaUrl,thumbnail:d.thumbnail,votes:1,timestamp:Date.now()};r.unshift(s),u.push(s.id),localStorage.setItem("woori_submissions",JSON.stringify(r)),localStorage.setItem("woori_voted",JSON.stringify(u)),St(),b(),A(),(window.location.hash||"#/")==="#/ai-studio"?(f("studio"),document.querySelector("#aiStudioPage .board-section").scrollIntoView({behavior:"smooth"})):(f("home"),document.querySelector("#homePage .board-section").scrollIntoView({behavior:"smooth"}))}function St(){d=null,m(),w.classList.remove("active-result"),w.innerHTML=`
    <div class="empty-state-visual">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
      <p>Configure parameters and click generate to synthesize your K-Culture track.</p>
    </div>
  `,Z.value="",S.classList.remove("active-result"),S.innerHTML=`
    <div class="empty-state-visual">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="2" width="20" height="20" rx="2" ry="2"/><path d="M12 18V6M6 12h12"/></svg>
      <p>Configure parameters and click generate to render your K-Culture video.</p>
    </div>
  `,Q.value=""}function B(e,t){C!==e&&(C=e,t==="home"?e==="latest"?(T.classList.add("active"),V.classList.remove("active")):(T.classList.remove("active"),V.classList.add("active")):e==="latest"?(H.classList.add("active"),P.classList.remove("active")):(H.classList.remove("active"),P.classList.add("active")),f(t))}function f(e="home"){const t=e==="home"?lt:rt;if(!t)return;const n=[...r];if(C==="latest"?n.sort((o,a)=>a.timestamp-o.timestamp):n.sort((o,a)=>a.votes-o.votes||a.timestamp-o.timestamp),n.length===0){t.innerHTML=`
      <div style="grid-column: 1 / -1; text-align: center; padding: 48px; color: var(--text-muted);">
        <p>No submissions uploaded yet. Be the first to create and submit!</p>
      </div>
    `;return}t.innerHTML=n.map(o=>{const a=u.includes(o.id),l=o.type==="music"?`🎵 ${o.genre}`:`🎬 ${o.style}`,c=o.type==="music"?"badge-music":"badge-video";return`
      <div class="submission-card" data-id="${o.id}">
        <div class="card-media-preview">
          <span class="card-badge ${c}">${l}</span>
          <img class="card-thumbnail" src="${o.thumbnail}" alt="${o.title}">
          <div class="card-play-overlay">
            <button class="btn-play-circle">
              <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            </button>
          </div>
        </div>
        <div class="card-body">
          <div class="card-title">${o.title}</div>
          <div class="card-creator">by ${o.creator}</div>
          <div class="card-footer">
            <div class="vote-tally-wrap">
              <span class="vote-number" id="voteCount-${e}-${o.id}">${o.votes}</span>
              <span class="vote-lbl">votes</span>
            </div>
            
            <!-- Heart icon upvote button -->
            <button class="btn-vote ${a?"voted":""}" data-id="${o.id}">
              <svg class="heart-icon" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
              <span>${a?"Liked":"Like"}</span>
            </button>
          </div>
        </div>
      </div>
    `}).join(""),t.querySelectorAll(".submission-card").forEach(o=>{o.addEventListener("click",a=>{if(a.target.closest(".btn-vote"))return;const l=o.getAttribute("data-id");Lt(l)})}),t.querySelectorAll(".btn-vote").forEach(o=>{o.addEventListener("click",a=>{a.stopPropagation();const l=o.getAttribute("data-id");it(l,o)})})}function it(e,t,n){const i=r.find(L=>L.id===e);if(!i)return;const s=u.indexOf(e),o=s===-1;o?(u.push(e),i.votes++):(u.splice(s,1),i.votes--),localStorage.setItem("woori_submissions",JSON.stringify(r)),localStorage.setItem("woori_voted",JSON.stringify(u));const a=document.getElementById(`voteCount-home-${e}`),l=document.getElementById(`voteCount-studio-${e}`);a&&(a.textContent=i.votes),l&&(l.textContent=i.votes),t&&(o?(t.classList.add("voted"),t.querySelector("span").textContent="Liked"):(t.classList.remove("voted"),t.querySelector("span").textContent="Like"));const c=document.getElementById(`modalVoteBtn-${e}`),h=document.getElementById(`modalVoteCount-${e}`);c&&h&&(h.textContent=i.votes,o?(c.classList.add("voted"),c.querySelector("span").textContent="Liked"):(c.classList.remove("voted"),c.querySelector("span").textContent="Like")),A()}function A(){const e=r.reduce((t,n)=>t+n.votes,0);K&&(K.textContent=e.toLocaleString())}function Lt(e){const t=r.find(a=>a.id===e);if(!t)return;m();const n=u.includes(t.id),i=t.type==="music"?`🎵 ${t.genre}`:`🎬 ${t.style}`;let s="";t.type==="music"?s=`
      <div class="custom-audio-player">
        <div class="player-header">
          <img class="mini-thumb" src="${t.thumbnail}" alt="Audio Cover">
          <div class="track-meta">
            <div class="track-title-mini">${t.title}</div>
            <div class="track-creator-mini">by ${t.creator}</div>
          </div>
        </div>
        
        <!-- Waveform lines visualizer -->
        <div class="waveform-container" id="modalWaveform">
          ${Array.from({length:24},()=>'<div class="wave-bar"></div>').join("")}
        </div>

        <div class="player-controls">
          <button class="btn-play-pause" id="modalPlayBtn">
            <svg viewBox="0 0 24 24" id="modalPlayIcon"><path d="M8 5v14l11-7z"/></svg>
          </button>
          <div class="timeline-wrap">
            <span id="currentTimeModal">0:00</span>
            <input type="range" class="custom-range" id="timelineModal" min="0" max="100" value="0">
            <span id="durationTimeModal">0:00</span>
          </div>
        </div>
      </div>
      <audio id="audioElementModal" src="${t.mediaUrl}"></audio>
    `:s=`
      <div class="custom-video-player-wrap">
        <video id="videoElementModal" src="${t.mediaUrl}" loop controls playsinline autoplay></video>
      </div>
    `,vt.innerHTML=`
    <div class="detail-media-wrap">
      ${s}
    </div>
    <div class="detail-content-wrap">
      <div class="detail-tag-row">
        <span class="detail-meta-pill" style="color: var(--color-mint); border-color: rgba(0, 245, 196, 0.25); background: rgba(0, 245, 196, 0.05);">${i}</span>
        <span class="detail-meta-pill">Submission ID: ${t.id.substring(11)}</span>
      </div>
      
      <h2 class="detail-title">${t.title}</h2>
      <div class="detail-creator">Created by <strong>${t.creator}</strong></div>
      
      <div class="detail-wallet-row">
        <svg viewBox="0 0 24 24" width="14" height="14"><path d="M21 18V19C21 20.1 20.1 21 19 21H5C3.89 21 3 20.1 3 19V5C3 3.9 3.89 3 5 3H19C20.1 3 21 3.9 21 5V6H12C10.9 6 10 6.9 10 8V16C10 17.1 10.9 18 12 18H21ZM12 16H22V8H12V16ZM16 13.5C15.17 13.5 14.5 12.83 14.5 12C14.5 11.17 15.17 10.5 16 10.5C16.83 10.5 17.5 11.17 17.5 12C17.5 12.83 16.83 13.5 16 13.5Z"/></svg>
        <span>Airdrop Wallet Address: ${t.wallet}</span>
      </div>
      
      <div class="detail-prompt-box">
        <span class="prompt-tag">AI Studio Prompt Details</span>
        ${t.prompt}
      </div>
      
      <div class="detail-footer-row">
        <div class="vote-tally-wrap">
          <span class="vote-number" style="font-size: 20px;" id="modalVoteCount-${t.id}">${t.votes}</span>
          <span class="vote-lbl" style="font-size: 10px;">total votes</span>
        </div>
        <button class="btn-vote ${n?"voted":""}" style="padding: 10px 20px; font-size: 13px;" id="modalVoteBtn-${t.id}">
          <svg class="heart-icon" viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
          <span>${n?"Liked":"Like Work"}</span>
        </button>
      </div>
    </div>
  `,x.classList.add("open");const o=document.getElementById(`modalVoteBtn-${t.id}`);if(o.addEventListener("click",()=>{const l=(window.location.hash||"#/")==="#/ai-studio"?"studio":"home";it(t.id,o),f(l)}),t.type==="music"){const a=document.getElementById("audioElementModal"),l=document.getElementById("modalPlayBtn"),c=document.getElementById("modalPlayIcon"),h=document.getElementById("timelineModal"),L=document.getElementById("currentTimeModal"),O=document.getElementById("durationTimeModal"),st=document.getElementById("modalWaveform");a.addEventListener("loadedmetadata",()=>{O.textContent=g(a.duration)}),a.readyState>=1&&(O.textContent=g(a.duration)),l.addEventListener("click",()=>{et(a,l,c,st,h,L)}),h.addEventListener("input",()=>{const G=h.value/100*a.duration;a.currentTime=G,L.textContent=g(G)}),a.addEventListener("ended",m)}}function I(){x.classList.remove("open"),m()}window.addEventListener("DOMContentLoaded",gt);
